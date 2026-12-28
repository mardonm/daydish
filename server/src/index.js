// Общий мир «Ночного Ташкента». Один Durable Object = один город.
// Игроки присылают своё положение, сервер проверяет его и пересылает остальным.
// Голос и чат получают все в городе. Метки и маршруты на карте живут, пока игрок в городе.
// Ничего не записывается: ни ники, ни поездки, ни разговоры.
import { DurableObject } from "cloudflare:workers";

const MAX_PLAYERS = 32;          // верхняя граница; рассчитано на 10
const AFK_MS = 10 * 60 * 1000;   // убрать стоящего без движения
const LOST_MS = 150 * 1000;      // связь пропала, а сокет не закрылся
const CHAT_MAX = 200;            // длина сообщения в чате
const PINS = 4, ROUTE = 40;      // меток и точек маршрута у одного игрока
const STATE_BYTES = 29, VOICE_BYTES = 962;
const COLORS = ["#ff4d4d", "#ff9a2e", "#ffe23d", "#6fdc4a", "#1fd1a5", "#35c8ff", "#4f7dff", "#a66bff", "#ff6fcb", "#f4f4f4", "#c08850"];

const cors = { "access-control-allow-origin": "*", "cache-control": "no-store" };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const world = env.WORLD.get(env.WORLD.idFromName("tashkent"));
    if (url.pathname === "/online") return world.fetch(request);
    if (url.pathname === "/play") {
      if (request.headers.get("upgrade") !== "websocket") return new Response("Нужен WebSocket", { status: 426 });
      const only = (env.ALLOWED_ORIGIN || "").trim().replace(/\/$/, "");
      if (only && request.headers.get("origin") !== only) return new Response("Чужой сайт", { status: 403 });
      return world.fetch(request);
    }
    return new Response("Сервер «Ночного Ташкента» работает. Скопируйте адрес этой страницы в файл multiplayer.js.", {
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }
};

const clean = (v, n) => Array.from(String(v ?? "").normalize("NFC").replace(/\s+/g, " ").replace(/[\p{C}\p{Zl}\p{Zp}]/gu, "").trim()).slice(0, n).join("").trim();
// Точки приходят плоским списком x, y, x, y… в целых метрах.
const points = (v, n) => {
  if (!Array.isArray(v)) return [];
  const a = v.slice(0, n * 2).map(x => Math.round(+x));
  return a.length % 2 || a.some(x => !(Math.abs(x) <= 22000)) ? [] : a;
};
const cleanName = v => clean(v, 16) || "Гость";

export class World extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.people = new Map();     // WebSocket -> игрок
    // После «засыпания» объекта соединения живы, восстанавливаем список из них.
    for (const ws of ctx.getWebSockets()) {
      const a = ws.deserializeAttachment();
      if (a?.id && ws.readyState === 1) this.people.set(ws, { ...a, state: a.state ? new Uint8Array(a.state) : null, tokens: 60, refill: Date.now(), saved: 0 });
    }
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("p", "q"));
  }

  async fetch(request) {
    if (new URL(request.url).pathname === "/online") return Response.json({ online: this.people.size }, { headers: cors });
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    if ((await this.ctx.storage.getAlarm()) == null) await this.ctx.storage.setAlarm(Date.now() + (+this.env.TICK_MS || 60000));
    return new Response(null, { status: 101, webSocket: client });
  }

  save(ws, p) {
    p.saved = Date.now();
    ws.serializeAttachment({ id: p.id, name: p.name, color: p.color, sid: p.sid, joined: p.joined, moved: p.moved, seen: p.seen, x: p.x, y: p.y, pins: p.pins, path: p.path, state: p.state ? Array.from(p.state) : null });
  }

  tell(data, except) {
    for (const [ws] of this.people) if (ws !== except) try { ws.send(data) } catch {}
  }

  join(ws, m) {
    if (this.people.has(ws)) return;
    const sid = String(m.s || "").slice(0, 40), now = Date.now();
    let old = null;
    if (sid) for (const [s, p] of this.people) if (p.sid === sid) old = [s, p];
    if (!old && this.people.size >= MAX_PLAYERS) return ws.close(4001, "full");
    let id, color, joined = now;
    if (old) {                   // тот же игрок вернулся после обрыва связи
      ({ id, color, joined } = old[1]);
      this.people.delete(old[0]);
      try { old[0].close(4002, "replaced") } catch {}
    } else {
      const ids = new Set(), busy = new Map(COLORS.map(c => [c, 0]));
      for (const p of this.people.values()) { ids.add(p.id); busy.set(p.color, (busy.get(p.color) || 0) + 1) }
      for (id = 1 + Math.floor(Math.random() * 250); ids.has(id); id = id % 250 + 1);
      const least = Math.min(...busy.values()), free = COLORS.filter(c => busy.get(c) === least);
      color = free.includes(m.c) ? m.c : free[Math.floor(Math.random() * free.length)];
    }
    const p = { id, name: cleanName(m.n), color, sid, joined, moved: now, seen: now, x: null, y: null, pins: old?.[1].pins || [], path: old?.[1].path || [], state: old?.[1].state || null, tokens: 60, refill: now, saved: 0 };
    this.people.set(ws, p);
    this.save(ws, p);
    const card = p => ({ id: p.id, n: p.name, c: p.color, p: p.pins, r: p.path });
    ws.send(JSON.stringify({ t: "w", me: card(p), all: [...this.people.values()].filter(o => o !== p).map(card) }));
    for (const o of this.people.values()) if (o !== p && o.state) ws.send(o.state);
    this.tell(JSON.stringify({ t: "+", p: card(p), back: !!old }), ws);
  }

  webSocketMessage(ws, data) {
    const now = Date.now();
    if (typeof data === "string") {
      if (data.length > 1200) return ws.close(1009, "too big");
      let m; try { m = JSON.parse(data) } catch { return }
      if (m?.t === "j") this.join(ws, m);
      else if (m?.t === "c") this.chat(ws, m, now);
      else if (m?.t === "m") this.mark(ws, m, now);
      return;
    }
    const p = this.people.get(ws);
    if (!p) return;
    p.seen = now;
    p.tokens = Math.min(80, p.tokens + (now - p.refill) * 0.045); p.refill = now;   // не больше 45 сообщений в секунду
    if (--p.tokens < 0) return;
    const b = new Uint8Array(data);
    if (b[0] === 1 && b.length === STATE_BYTES) {
      const v = new DataView(data), x = v.getFloat32(6, true), y = v.getFloat32(10, true), z = v.getFloat32(14, true);
      if (!(x >= -12000 && x <= 22000 && y >= -22000 && y <= 15000 && Math.abs(z) < 60)) return;
      if (p.x == null || Math.hypot(x - p.x, y - p.y) > 1) { p.x = x; p.y = y; p.moved = now }
      b[1] = p.id;
      p.state = b;
      this.tell(b, ws);
      if (Math.abs(v.getInt16(24, true)) < 40 || now - p.saved > 5000) this.save(ws, p);
    } else if (b[0] === 2 && b.length === VOICE_BYTES) {
      b[1] = p.id;
      p.moved = now;             // кто говорит, тот не отошёл от компьютера
      this.tell(b, ws);
    }
  }

  chat(ws, m, now) {
    const p = this.people.get(ws);
    if (!p) return;
    p.seen = now;
    // Пять сообщений подряд, дальше одно в две секунды.
    p.words = Math.min(5, (p.words ?? 5) + (now - (p.wordsAt || now)) / 2000); p.wordsAt = now;
    const text = clean(m.m, CHAT_MAX);
    if (!text || p.words < 1) return;
    p.words--; p.moved = now;
    this.tell(JSON.stringify({ t: "c", id: p.id, m: text }));
  }

  mark(ws, m, now) {
    const p = this.people.get(ws);
    if (!p) return;
    p.seen = p.moved = now;
    // Двенадцать изменений подряд, дальше не чаще пяти в секунду. Игра сама отправляет реже.
    p.edits = Math.min(12, (p.edits ?? 12) + (now - (p.editsAt || now)) / 200); p.editsAt = now;
    if (p.edits < 1) return;
    p.edits--;
    p.pins = points(m.p, PINS); p.path = points(m.r, ROUTE);
    this.save(ws, p);
    this.tell(JSON.stringify({ t: "m", id: p.id, p: p.pins, r: p.path }), ws);
  }

  drop(ws) {
    const p = this.people.get(ws);
    if (!p) return;
    this.people.delete(ws);
    this.tell(JSON.stringify({ t: "-", id: p.id }));
  }

  webSocketClose(ws) { this.drop(ws); try { ws.close(1000) } catch {} }
  webSocketError(ws) { this.drop(ws) }

  async alarm() {
    const now = Date.now();
    for (const ws of this.ctx.getWebSockets()) {
      const p = this.people.get(ws);
      if (!p) continue;
      const ping = this.ctx.getWebSocketAutoResponseTimestamp(ws)?.getTime() || 0;
      if (now - p.moved > (+this.env.AFK_MS || AFK_MS)) { this.drop(ws); try { ws.close(4000, "afk") } catch {} }
      else if (now - Math.max(ping, p.seen) > LOST_MS) { this.drop(ws); try { ws.close(4003, "lost") } catch {} }
    }
    if (this.ctx.getWebSockets().length) await this.ctx.storage.setAlarm(now + (+this.env.TICK_MS || 60000));
  }
}
