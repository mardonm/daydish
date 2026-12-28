// Мультиплеер: дополнительный слой поверх игры. Карта, машина, свет и физика общие и живут в index.html.
// Здесь только связь с сервером, другие игроки, ники, точки на карте, голос, чат и телепорт.
// Игра обращается сюда через CAR50.net() и только в режиме мультиплеера. В одиночном слой ничего не делает.
window.NET32=(()=>{
const C=window.CAR50;let on50=false;
const {sin,cos,abs,min,max,hypot,atan2,PI,round,random}=Math;
const wrap=a=>atan2(sin(a),cos(a)),clamp=(v,a,b)=>max(a,min(b,v)),now=()=>performance.now();
const NAME_KEY='tashkent-nick',DEAF_KEY='tashkent-voice';
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const raw=String(window.TASHKENT_SERVER||'').trim().replace(/\/+$/,'').replace(/\/(play|online)$/,'');
const base=raw&&(/^(https?|wss?):\/\//i.test(raw)?raw.replace(/^ws/i,'http'):'https://'+raw);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const ICON={mic:'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5 11.5a7 7 0 0 0 14 0M12 18.5V22',ear:'M4 10v4h3l5 4V6L7 10ZM16 9a4 4 0 0 1 0 6',pin:'M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0C18.500 15.300 12 21 12 21ZM12 7.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5Z',chat:'M4 5h16v11H11l-5 4v-4H4Z',deaf:'M4 10v4h3l5 4V6L7 10ZM16 9.5l5 5m0-5-5 5'};
// Язык берётся из самой игры: русский, английский или узбекский.
const WORDS={
 'Ник':['Name','Nik'],'Любое имя':['Any name','Istalgan ism'],'Гость':['Guest','Mehmon'],
 'Подключаюсь…':['Connecting…','Ulanmoqda…'],'Неверный адрес сервера':['Wrong server address','Server manzili noto‘g‘ri'],
 'Вы вышли: 10 минут без движения. Поезжайте, чтобы вернуться':['You left after 10 idle minutes. Drive to come back','10 daqiqa joyingizdan qo‘zg‘almadingiz. Qaytish uchun yuring'],
 'Игра открыта в другой вкладке':['The game is open in another tab','O‘yin boshqa oynada ochiq'],'Мир заполнен, жду место':['The city is full, waiting for a place','Shahar to‘la, joy kutilmoqda'],
 'Нет связи с миром. Езда продолжается':['No connection. You can keep driving','Aloqa yo‘q. Yurishda davom etishingiz mumkin'],'Связь прервалась, подключаюсь снова':['Connection lost, reconnecting','Aloqa uzildi, qayta ulanmoqda'],
 'Мультиплеер':['Multiplayer','Multipleyer'],'В городе':['In the city','Shaharda'],'Кто в городе':['Who is in the city','Shaharda kimlar bor'],'въехал в город':['joined the city','shaharga kirdi'],'уехал из города':['left the city','shahardan ketdi'],
 'вы':['you','siz'],'пауза':['paused','pauza'],'м':['m','m'],'км':['km','km'],'Нет соединения':['Not connected','Aloqa yo‘q'],'Вкл.':['On','Yoniq'],
 'Слышать голос':['Unmute','Ovozini yoqish'],'Заглушить голос':['Mute','Ovozini o‘chirish'],'Голоса включены':['Voices on','Ovozlar yoniq'],'Голоса выключены':['Voices off','Ovozlar o‘chiq'],
 'Голос':['Voice','Ovoz'],'Чат':['Chat','Chat'],'Enter — написать в чат':['Enter — write to chat','Enter — chatga yozish'],'Написать в чат':['Write to chat','Chatga yozish'],
 'Телепортироваться к игроку':['Teleport to the player','O‘yinchi yoniga teleport'],'Рядом с игроком нет свободного места на дороге':['No free road next to the player','O‘yinchi yonida bo‘sh yo‘l yo‘q'],
 'Сообщение не отправлено. Подождите пару секунд':['Message not sent. Wait a few seconds','Xabar yuborilmadi. Bir necha soniya kuting'],
 'Голос: удерживайте T или нажмите, чтобы оставить микрофон включённым':['Voice: hold T, or click to keep the microphone on','Ovoz: T ni bosib turing yoki mikrofonni yoqib qo‘yish uchun bosing'],
 'Микрофон доступен только на сайте https':['The microphone only works on an https site','Mikrofon faqat https saytda ishlaydi'],'Нет доступа к микрофону. Разрешите его в настройках браузера':['No microphone access. Allow it in the browser settings','Mikrofonga ruxsat yo‘q. Brauzer sozlamalarida ruxsat bering'],
 'Микрофон не найден':['No microphone found','Mikrofon topilmadi'],'Сначала подключитесь к общему миру':['Connect to the city first','Avval onlaynga ulaning'],
 'адрес сервера не указан':['no server address','server manzili yo‘q'],'город пока пуст':['the city is empty','shahar hozircha bo‘sh'],'сервер недоступен':['server unavailable','server ishlamayapti'],'онлайн':['online','onlayn']};
const lang=()=>document.documentElement.lang.slice(0,2),tr=s=>{const l=lang();return l==='en'?WORDS[s]?.[0]??s:l==='uz'?WORDS[s]?.[1]??s:s};
const svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICON[k]+'"/></svg>';
const F={brake:1,left:2,right:4,beam:8,horn:16,pause:32,back:128};

const others=new Map(),api={others:0,stall:1300};
let ws=null,me=null,want=false,tries=0,retryAt=0,joinedAt=0,away=null,lastHeard=0,sid=Array.from({length:4},()=>random().toString(36).slice(2,10)).join('');
let car=null,lastDraw=0,lastTick=0,lastSent=0,sentKey='',protectUntil=0,jump=null,stage='menu',view=0;

// ───────── Соединение
function connect(){
 if(!base||ws||!want)return;
 let s;try{s=new WebSocket(base.replace(/^http/i,'ws')+'/play')}catch{status('Неверный адрес сервера','bad');want=false;return}
 ws=s;s.binaryType='arraybuffer';status('Подключаюсь…','wait');
 const slow=setTimeout(()=>{if(s.readyState===0)s.close()},9000);
 s.onopen=()=>{s.send(JSON.stringify({t:'j',n:nick(),s:sid,c:me?.c}))};
 s.onmessage=e=>{if(ws===s){lastHeard=now();typeof e.data==='string'?text(e.data):packet(e.data)}};
 s.onclose=e=>{clearTimeout(slow);if(ws!==s)return;ws=null;clear();
  if(!want)return;
  if(e.code===4000){away={x:car?.x,y:car?.s};want=false;status('Вы вышли: 10 минут без движения. Поезжайте, чтобы вернуться','wait');return}
  if(e.code===4002){want=false;status('Игра открыта в другой вкладке','bad');return}
  tries++;const wait=e.code===4001?20000:min(30000,900*1.7**min(tries,8))*(.8+.4*random());
  retryAt=now()+wait;status(e.code===4001?'Мир заполнен, жду место':tries>2?'Нет связи с миром. Езда продолжается':'Связь прервалась, подключаюсь снова',tries>2?'bad':'wait')};
}
function leave(){want=false;away=null;const s=ws;ws=null;if(s)try{s.close(1000)}catch{}clear();me=null;stopTalk();voice.close()}
function clear(){for(const r of others.values())drop(r);others.clear();rows.clear();api.others=0;me&&(me.id=0);list()}
function text(t){
 if(t==='q')return;let m;try{m=JSON.parse(t)}catch{return}
 if(m.t==='w'){me={id:m.me.id,n:m.me.n,c:m.me.c};tries=0;joinedAt=now();protectUntil=now()+5000;sentKey='';
  for(const r of others.values())drop(r);others.clear();rows.clear();m.all.forEach(add);status('','ok');list();if(MAP51.own.length||MAP51.line.length)api.marked()}
 else if(m.t==='+'){const had=others.has(m.p.id);add(m.p);if(!had&&!m.back)say(m.p.n,m.p.c,'въехал в город');list()}
 else if(m.t==='c'){const mine=m.id===me?.id,r=mine?me:others.get(m.id);if(mine)clearTimeout(waiting);if(r)say(r.n,r.c,null,String(m.m).slice(0,400))}
 else if(m.t==='m'){const r=others.get(m.id);if(r)setMarks(r,m)}
 else if(m.t==='-'){const r=others.get(m.id);if(r){others.delete(m.id);rows.delete(m.id);drop(r);say(r.n,r.c,'уехал из города');api.others=others.size;list()}}
}
function add(p){
 if(p.id===me?.id)return;let r=others.get(p.id);
 if(!r)others.set(p.id,r={id:p.id,buf:[],off:null,jit:20,at:now(),muted:false,ghost:true,budget:3.2,apart:0,wheel:0,flags:0,talk:0});
 r.n=String(p.n).slice(0,32);r.c=/^#[0-9a-f]{6}$/i.test(p.c)?p.c:'#ffffff';r.rgb=parseInt(r.c.slice(1),16);api.others=others.size;if(p.p||p.r)setMarks(r,p);return r}
// Метки и маршруты: свои отправляются целиком после каждого изменения, чужие хранятся вместе с игроком.
const points=(v,n)=>Array.isArray(v)?v.slice(0,n*2).reduce((a,x,i,s)=>{if(i%2&&isFinite(x)&&isFinite(s[i-1]))a.push([+s[i-1],+x]);return a},[]):[];
function setMarks(r,m){api.fresh=true;r.pins=points(m.p,4);r.path=points(m.r,40)}
let marking=0;
api.marked=()=>{clearTimeout(marking);marking=setTimeout(()=>{if(on50&&ws?.readyState===1&&me?.id)ws.send(JSON.stringify({t:'m',p:MAP51.own.flat(),r:MAP51.line.flat()}))},250)};
api.marks=()=>[...others.values()].filter(r=>r.pins?.length||r.path?.length).map(r=>({n:r.n,c:r.c,p:r.pins||[],r:r.path||[]}));
api.color=()=>me?.c;
function drop(r){api.fresh=true;r.label?.kill();r.label=null;r.snd?.kill();r.snd=null;voice.forget(r.id)}

function packet(b){
 const v=new DataView(b),r=others.get(v.getUint8(1));if(!r)return;
 const type=v.getUint8(0);
 if(type===2){r.talk=now()+330;if(!r.muted&&!voice.deaf)voice.play(r.id,new Uint8Array(b,2));return}
 if(type!==1||b.byteLength!==29)return;
 const t=v.getUint32(2,true),s={t,x:v.getFloat32(6,true),y:v.getFloat32(10,true),z:v.getFloat32(14,true),a:v.getInt16(18,true)/1e4,p:v.getInt16(20,true)/1e4,r:v.getInt16(22,true)/1e4,u:v.getInt16(24,true)/100,d:v.getInt8(26)/100};
 r.flags=v.getUint8(27);
 // Разница часов: берём самые быстрые пакеты, медленно отпуская оценку.
 const o=now()-t,last=r.buf.at(-1);
 if(r.off==null||abs(o-r.off)>4000){r.off=o;r.buf.length=0}
 else{r.jit+=(clamp(o-r.off,0,260)-r.jit)*.08;r.off=min(r.off+.15,o)}
 if(last&&r.buf.length){if(t<=last.t)return;
  if(hypot(s.x-last.x,s.y-last.y)>45){r.buf.length=0;r.fresh=now()+5000;r.ghost=true}
  else if(t-last.t>260)last.t=t-120}
 else r.fresh=r.fresh||now()+5000;
 r.buf.push(s);if(r.buf.length>24)r.buf.shift();
}
const pose={};
function sample(r,at){
 const b=r.buf;if(!b.length)return null;
 const t=at-r.off-(95+min(190,r.jit*1.5));
 let i=b.length-1;while(i>0&&b[i].t>t)i--;
 const p=b[i],q=b[i+1];let o=r.pose||(r.pose={});
 if(!q||t<=p.t){
  const f=q?0:clamp((t-p.t)/1000,0,.28)*(abs(p.u)>.3&&!(r.flags&F.pause)?1:0);
  o.x=p.x+sin(p.a)*p.u*f;o.y=p.y+cos(p.a)*p.u*f;o.z=p.z;o.a=p.a;o.p=p.p;o.r=p.r;o.u=p.u;o.d=p.d;
 }else{
  const k=(t-p.t)/(q.t-p.t),m=(a,c)=>a+(c-a)*k;
  o.x=m(p.x,q.x);o.y=m(p.y,q.y);o.z=m(p.z,q.z);o.a=p.a+wrap(q.a-p.a)*k;o.p=m(p.p,q.p);o.r=m(p.r,q.r);o.u=m(p.u,q.u);o.d=m(p.d,q.d);
 }
 return o}

const out=new DataView(new ArrayBuffer(29));
function send(st,paused){
 if(!ws||ws.readyState!==1||!me?.id||!st)return;
 const t=now(),u=st.u||0;
 let f=(st.brake>.06||st.hand>.4?F.brake:0)|(C.dir===-1||C.dir===2?F.left:0)|(C.dir===1||C.dir===2?F.right:0)|(C.beam?F.beam:0)|(C.horn?F.horn:0)|(paused?F.pause:0)|(st.gear<0?F.back:0);
 const moving=!paused&&(abs(u)>.04||abs(st.v||0)>.04),key=f+'|'+(moving?'':round(st.x*50)+','+round(st.s*50)+','+round(st.body*200)+','+round((st.delta||0)*20));
 if(t-lastSent<(moving?97:key===sentKey?1e9:97))return;
 lastSent=t;sentKey=key;
 out.setUint8(0,1);out.setUint32(2,t>>>0,true);out.setFloat32(6,st.x,true);out.setFloat32(10,st.s,true);out.setFloat32(14,st.roadY||0,true);
 out.setInt16(18,wrap(st.body)*1e4,true);out.setInt16(20,clamp((st.roadPitch||0)+(st.bodyPitch||0)*.44,-1,1)*1e4,true);out.setInt16(22,clamp((st.roadRoll||0)+(st.bodyRoll||0)*.52,-1,1)*1e4,true);
 out.setInt16(24,clamp(paused?0:u,-90,90)*100,true);out.setInt8(26,clamp(st.delta||0,-1.2,1.2)*100);out.setUint8(27,f);
 ws.send(out.buffer)}

// ───────── Лёгкий толчок. Каждый игрок двигает только свою машину.
api.push=(c,dt)=>{
 lastTick=now();car=c;
 if(jump&&hypot(c.x-jump[0],c.s-jump[1])>30)protectUntil=now()+5000;jump=[c.x,c.s];
 if(away&&hypot(c.x-away.x,c.s-away.y)>1){away=null;want=true;retryAt=0}
 if(!others.size||!me?.id)return;
 const t=now(),dx=sin(c.body),dy=cos(c.body);
 for(const r of others.values()){
  const o=r.now;if(!o)continue;
  if(abs(c.x-o.x)>6||abs(c.s-o.y)>6||abs((c.roadY||0)-o.z)>1.3){r.ghost=false;r.budget=3.2;continue}
  const u=sin(o.a),v=cos(o.a);let deep=0,nx=0,ny=0;
  for(const i of [-1.32,0,1.32]){
   let x=c.x+i*dx-o.x,y=c.s+i*dy-o.y,h=clamp(x*u+y*v,-1.27,1.27);x-=u*h;y-=v*h;
   const d=hypot(x,y);if(d<1.814&&d>1e-4&&1.814-d>deep){deep=1.814-d;nx=x/d;ny=y/d}}
  if(!deep){r.apart+=dt;if(r.apart>.35){r.ghost=false;r.budget=3.2}continue}
  r.apart=0;
  // Только появился, на паузе или машины уже внутри друг друга: проезжаем насквозь.
  if(t<protectUntil||t<(r.fresh||0)||r.flags&F.pause||deep>1.25)r.ghost=true;
  if(r.ghost)continue;
  const f=dx*nx+dy*ny,g=dy*nx-dx*ny,close=c.u*f+c.v*g-(o.u*(u*nx+v*ny));
  if(close<0&&r.budget>0){const k=min(-close*.52,r.budget,34*dt+.35);r.budget-=k;c.u+=k*f;c.v+=k*g;c.yawRate*=.93;if(-close>1.2&&t>(r.thud||0)){r.thud=t+700;audio.thud(min(1,-close/9))}}
  const m=min(deep*.5,2.4*dt);c.x+=nx*m;c.s+=ny*m;
 }};

// ───────── Рисование
let G=null;
function build3d({T,world,batch,vehicle}){
 const near=batch(vehicle(0,true),14),far=batch(vehicle(0,false),40);
 // Блики фар и поворотники
 const N=260,quad=new T.InstancedBufferGeometry();
 quad.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));quad.setIndex([0,1,2,0,2,3]);
 const at=new T.InstancedBufferAttribute(new Float32Array(N*4),4),tint=new T.InstancedBufferAttribute(new Float32Array(N*3),3);
 quad.setAttribute('at',at);quad.setAttribute('tint',tint);quad.instanceCount=0;
 const glow=new T.Mesh(quad,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:'attribute vec4 at;attribute vec3 tint;varying vec2 q;varying vec3 c;void main(){q=position.xy;c=tint;vec4 p=viewMatrix*vec4(at.xyz,1.);p.xyz+=normalize(-p.xyz)*.12;p.xy+=position.xy*at.w;gl_Position=projectionMatrix*p;}',
  fragmentShader:'varying vec2 q;varying vec3 c;void main(){float d=length(q);if(d>1.)discard;float g=pow(1.-d,2.4)+.9*smoothstep(.2,.0,d);gl_FragColor=vec4(c*g,g);}'}));
 glow.frustumCulled=false;glow.renderOrder=40;world.add(glow);
 G={T,world,near,far,glow,at,tint,n:0};
}
function flare(x,z,y,size,r,g,b){if(G.n>=G.at.count)return;G.at.setXYZW(G.n,x,z,-y,size);G.tint.setXYZ(G.n++,r,g,b)}
function lamps(o,f,wc,t){
 const sa=sin(o.a),ca=cos(o.a),put=(lx,ly,fw,s,r,g,b)=>flare(o.x+lx*ca+fw*sa,o.z+ly+fw*(o.p||0),o.y+fw*ca-lx*sa,s,r,g,b);
 const ex=wc.position.x-o.x,ey=-wc.position.z-o.y,d=hypot(ex,ey)||1,face=(ex*sa+ey*ca)/d;
 if(face>.05){const k=face*face*(f&F.beam?1:.16),s=(f&F.beam?.8:.3)*(1+min(d,90)*.022);for(const x of [-.55,.55])put(x,.62,2.45,s,1.5*k,1.4*k,1.15*k)}
 if(t%780<419)for(const [bit,x]of [[F.left,-.72],[F.right,.72]])if(f&bit)for(const w of [2.38,-2.42])if((w>0)===(face>0)||abs(face)<.45)put(x,.62,w,.3,1.3,.47,.03)
}
// Ник: табличка в самом мире, поэтому дома её закрывают.
function makeLabel(r){
 const {T,world}=G,c=document.createElement('canvas');c.width=512;c.height=96;const tex=new T.CanvasTexture(c);tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.anisotropy=4;
 const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{map:{value:tex},size:{value:new T.Vector2(1,1)},fade:{value:1}},
  vertexShader:'uniform vec2 size;varying vec2 u;void main(){u=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*size;gl_Position=projectionMatrix*p;}',
  fragmentShader:'uniform sampler2D map;uniform float fade;varying vec2 u;void main(){vec4 t=texture2D(map,u);if(t.a*fade<.01)discard;gl_FragColor=vec4(t.rgb*t.rgb*2.1,t.a*fade);}'}));
 m.frustumCulled=false;m.renderOrder=50;world.add(m);
 const L={m,tex,key:'',kill(){world.remove(m);m.geometry.dispose();m.material.dispose();tex.dispose()},
  text(key,s,talk,pause){if(key===L.key)return;L.key=key;const q=c.getContext('2d');q.clearRect(0,0,512,96);
   let size=54;q.font='600 '+size+'px system-ui';const extra=talk?54:0;while(size>26&&q.measureText(s).width+extra>488)q.font='600 '+(size-=2)+'px system-ui';
   const w=q.measureText(s).width,x=256+extra/2;q.textAlign='center';q.textBaseline='middle';q.lineJoin='round';q.lineWidth=14;q.strokeStyle='rgba(6,9,14,.82)';q.strokeText(s,x,50);q.globalAlpha=pause?.6:1;q.fillStyle='#fff';q.fillText(s,x,50);q.globalAlpha=1;
   if(talk){const a=x-w/2-46;q.lineWidth=7;q.lineCap='round';for(const [k,h]of [[0,9],[13,19],[26,12]]){q.strokeStyle='rgba(6,9,14,.82)';q.lineWidth=13;q.beginPath();q.moveTo(a+k,50-h);q.lineTo(a+k,50+h);q.stroke()}for(const [k,h]of [[0,9],[13,19],[26,12]]){q.strokeStyle='#fff';q.lineWidth=7;q.beginPath();q.moveTo(a+k,50-h);q.lineTo(a+k,50+h);q.stroke()}}
   tex.needsUpdate=true}};
 return L}

api.draw=(st,wc,mode)=>{
 if(!on50||!G)return;
 const t=now();G.n=0;
 if(!window.isReady)return;
 if(st.titleShot){if(stage!=='menu'){stage='menu';leave();peek()}empty();return}
 if(stage!=='drive'){stage='drive';jump=null;if(base){want=true;tries=0;retryAt=0;ask.value=nick();store.set(NAME_KEY,ask.value);status('Подключаюсь…','wait')}}
 const dt=clamp((t-lastDraw)/1000,0,.1);lastDraw=t;car=st;view=mode;
 if(want&&!ws&&t>=retryAt)connect();
 G.near.begin();G.far.begin();
 const fov=2*Math.tan(wc.fov*PI/360);
 for(const r of others.values()){
  const o=sample(r,t);r.now=o;if(!o){if(r.label)r.label.m.visible=false;continue}
  const d=hypot(o.x-wc.position.x,o.y+wc.position.z);r.dist=hypot(o.x-st.x,o.y-st.s);
  r.wheel=(r.wheel-(r.flags&F.pause?0:o.u)*dt/.332)%(2*PI);
  if(d<320){const f=r.flags,lit=t%780<419,bits=(lit&&f&F.left?1:0)+(lit&&f&F.right?2:0)+(f&F.back?4:0)+(f&F.brake?8:0);
   (d<30&&G.near.mesh.count<14?G.near:G.far).add(o.x,o.y,o.z+.014,o.a,r.rgb,1.27,1,o.p,o.r,r.wheel,o.d||0,-1-bits);lamps(o,f,wc,t)}
  const seen=d<150&&d>1.2;
  if(seen){const L=r.label||(r.label=makeLabel(r)),talk=r.talk>t;L.text(r.n+talk+(r.flags&F.pause),r.n,talk,r.flags&F.pause);
   const h=max(.34,d*fov*.043);L.m.position.set(o.x,o.z+1.72+h*.55,-o.y);L.m.material.uniforms.size.value.set(h*512/96,h);L.m.material.uniforms.fade.value=clamp((150-d)/40,0,1);L.m.visible=true}
  else if(r.label)r.label.m.visible=false;
 }
 G.near.finish();G.far.finish();G.glow.visible=G.n>0;G.glow.geometry.instanceCount=G.n;G.at.needsUpdate=G.tint.needsUpdate=true;
 send(st,false);audio.update(st,t);
};
function empty(){if(G){for(const m of [G.near,G.far]){m.begin();m.finish()}G.glow.visible=false}}
api.paint=()=>me?.id&&stage==='drive'?parseInt(me.c.slice(1),16):undefined;

// ───────── Точки на карте
api.map=(q,px,py,heading,wide,W,H,st,S)=>{
 const dots=[];for(const r of others.values()){const o=r.now||r.buf.at(-1);if(o)dots.push([r,o])}
 const taken=[],R=wide?12:9,spots=[];
 for(const [r,o]of dots){
  if(!wide){const X=(o.x-st.x)*S,Y=(st.s-o.y)*S,a=X*cos(heading)+Y*sin(heading),b=Y*cos(heading)-X*sin(heading);if(abs(a)>W/2-9||b<-H*.64+9||b>H*.36-9)continue}
  spots.push([r,px(o.x),py(o.y)])}
 for(const pass of [0,1])for(const [r,x,y]of spots){
  q.save();q.translate(x,y);q.rotate(heading);
  if(pass){q.beginPath();q.arc(0,0,R,0,7);q.fillStyle=r.c;q.fill();q.lineWidth=wide?4:3;q.strokeStyle='#08111b';q.stroke()}
  else{
   const f=wide?25:19,n=wide||r.n.length<13?r.n:r.n.slice(0,11)+'…';q.font='700 '+f+'px system-ui';q.textAlign='center';
   const w=q.measureText(n).width/2+8;let dy=-(R+f*.62);while(taken.some(([a,b,l])=>abs(a-x)<l+w&&abs(b-(y+dy))<f+5)&&dy>-170)dy-=f+5;taken.push([x,y+dy,w]);
   q.fillStyle='#0a131ee0';q.beginPath();q.roundRect?q.roundRect(-w,dy-f*.62,w*2,f*1.2,7):q.rect(-w,dy-f*.62,w*2,f*1.2);q.fill();q.fillStyle=r.c;q.fillText(n,0,dy+f*.33)}
  q.restore()}
};

// ───────── Звуки: чужой сигнал и глухой стук при касании. Свой сигнал звучит в самой игре. Моторы других игроков не звучат.
const audio=(()=>{
 let ac=null,master=null,noise=null;
 const silent=()=>document.getElementById('motor')?.getAttribute('aria-pressed')==='false';
 function wake(){if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ac=new C({latencyHint:'interactive'});master=ac.createGain();const lim=ac.createDynamicsCompressor();master.connect(lim);lim.connect(ac.destination);
   noise=ac.createBuffer(1,ac.sampleRate*.4,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=random()*2-1}
  if(ac.state==='suspended')ac.resume().catch(()=>{});return ac}
 const node=(type,set)=>{const n=ac['create'+type]();for(const k in set)if(n[k] instanceof AudioParam)n[k].value=set[k];else n[k]=set[k];return n};
 function build(){
  const pan=ac.createStereoPanner?node('StereoPanner',{}):node('Gain',{}),far=node('BiquadFilter',{type:'lowpass',frequency:2500});
  far.connect(pan);pan.connect(master);const h=C.hornNode(ac,far);
  return {pan,far,h,kill(){h.stop();pan.disconnect()}}}
 return {wake,silent,
  update(st,t){
   if(!ac||ac.state!=='running')return;const T0=ac.currentTime,off=silent()||document.hidden,inside=view===0||view===3;
   master.gain.setTargetAtTime(off?0:.75,T0,.05);
   for(const r of others.values()){
    const on=r.now&&r.flags&F.horn&&!(r.flags&F.pause)&&r.dist<170;
    if(on)r.beep=t;else if(!r.snd)continue;
    else if(!r.now||t-(r.beep||0)>1500){r.snd.kill();r.snd=null;continue}
    const s=r.snd||(r.snd=build()),d=r.dist,rel=atan2(r.now.x-st.x,r.now.y-st.s)-st.body;
    s.pan.pan?.setTargetAtTime(clamp(sin(rel)*min(1,d/6),-.85,.85),T0,.06);
    s.far.frequency.setTargetAtTime((inside?1100:3600)/(1+d/70),T0,.08);
    s.h.g.gain.setTargetAtTime(on?.62/(1+(d/22)**1.4):0,T0,.012)}
  },
  thud(k){if(!ac||silent())return;const s=node('BufferSource',{buffer:noise}),f=node('BiquadFilter',{type:'lowpass',frequency:240}),g=node('Gain',{gain:0}),t=ac.currentTime;g.gain.setValueAtTime(.55*k+.15,t);g.gain.exponentialRampToValueAtTime(.001,t+.28);s.connect(f);f.connect(g);g.connect(master);s.start();s.stop(t+.35)},
  quiet(){if(ac)master.gain.setTargetAtTime(0,ac.currentTime,.05)},
  stats:()=>({state:ac?.state,playing:[...others.values()].filter(r=>r.snd).length,horn:[...others.values()].map(r=>r.snd?.h.g.gain.value||0)})};
})();

// ───────── Голос на весь город: 16 кГц, μ-law, пересылает сервер. Напрямую игроки не соединяются.
const voice=(()=>{
 const code=`
const enc=s=>{s=Math.max(-1,Math.min(1,s))*32124|0;const g=s<0?128:0;if(g)s=-s;s+=132;let e=7;for(let m=16384;e>0&&!(s&m);m>>=1)e--;return ~(g|e<<4|s>>e+3&15)&255};
const dec=new Float32Array(256);for(let i=0;i<256;i++){const u=~i&255,e=u>>4&7,v=((u&15)<<3)+132<<e;dec[i]=(u&128?132-v:v-132)/32124}
registerProcessor('cap32',class extends AudioWorkletProcessor{constructor(){super();this.b=new Uint8Array(960);this.n=0;this.p=0;this.s=0;this.c=0;this.e=0}
process(i){const x=i[0][0];if(!x)return true;const st=16000/sampleRate;for(let k=0;k<x.length;k++){this.s+=x[k];this.c++;this.p+=st;if(this.p>=1){this.p-=1;const v=this.s/this.c;this.s=this.c=0;this.e+=v*v;this.b[this.n++]=enc(v);if(this.n===960){this.port.postMessage([this.b.slice(),Math.sqrt(this.e/960)]);this.n=0;this.e=0}}}return true}});
registerProcessor('play32',class extends AudioWorkletProcessor{constructor(){super();this.r=new Float32Array(16000);this.w=0;this.p=0;this.on=false;this.port.onmessage=e=>{if(this.w-this.p>9600)this.p=this.w-2400;for(const c of e.data)this.r[this.w++%16000]=dec[c]}}
process(i,o){const a=o[0][0],st=16000/sampleRate;if(!this.on&&this.w-this.p>=1900)this.on=true;for(let k=0;k<a.length;k++){if(!this.on){a[k]=0;continue}const f=Math.floor(this.p);if(f+1>=this.w){this.on=false;this.p=this.w;a[k]=0;continue}const t=this.p-f,u=this.r[f%16000],v=this.r[(f+1)%16000];a[k]=u+(v-u)*t;this.p+=st}return true}});`;
 let bus=null,ready=null,mic=null,seq=0,hang=0,opening=null;const ears=new Map();
 const V={deaf:store.get(DEAF_KEY)==='off',held:false,open:false,level:0,sent:0,got:0,
  load(){const ac=audio.wake();if(!ac)return Promise.reject(Error('нет звука'));return ready||(ready=ac.audioWorklet?ac.audioWorklet.addModule(URL.createObjectURL(new Blob([code],{type:'text/javascript'}))).then(()=>ac):Promise.reject(Error('браузер не поддерживает голос')))},
  get live(){return !!mic&&(V.held||V.open)},
  async start(){
   if(mic)return true;if(opening)return opening;
   if(!navigator.mediaDevices?.getUserMedia){flash('Микрофон доступен только на сайте https');return false}
   return opening=(async()=>{try{
    const ac=await V.load(),stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
    const src=ac.createMediaStreamSource(stream),f=ac.createBiquadFilter(),n=new AudioWorkletNode(ac,'cap32',{numberOfOutputs:0});f.type='lowpass';f.frequency.value=7000;src.connect(f);f.connect(n);
    n.port.onmessage=e=>{const [b,rms]=e.data;V.level=rms;if(!V.live)return;if(rms>.011)hang=9;else if(!V.held&&hang--<=0)return;
     if(ws?.readyState===1&&me?.id&&api.others){const p=new Uint8Array(962);p[0]=2;p.set(b,2);ws.send(p);V.sent++}};
    mic={stream,src,n};return true
   }catch(e){flash(e?.name==='NotAllowedError'?'Нет доступа к микрофону. Разрешите его в настройках браузера':'Микрофон не найден');return false}finally{opening=null}})()},
  close(){V.held=V.open=false;if(mic){mic.stream.getTracks().forEach(t=>t.stop());mic.src.disconnect();mic=null}for(const id of [...ears.keys()])V.forget(id);buttons()},
  play(id,b){V.got++;let e=ears.get(id);
   if(!e){ears.set(id,e={wait:true});V.load().then(ac=>{if(ears.get(id)!==e)return;e.n=new AudioWorkletNode(ac,'play32',{numberOfInputs:0,outputChannelCount:[1]});if(!bus){bus=ac.createDynamicsCompressor();bus.connect(ac.destination)}e.g=ac.createGain();e.g.gain.value=1.25;e.n.connect(e.g);e.g.connect(bus);e.ac=ac}).catch(()=>{})}
   if(!e.n)return;e.g.gain.setTargetAtTime(document.hidden?0:1.25,e.ac.currentTime,.05);
   e.n.port.postMessage(b.slice())},
  forget(id){const e=ears.get(id);if(e){ears.delete(id);e.n?.disconnect();e.g?.disconnect()}}};
 return V})();
async function hold(on){if(!on){voice.held=false;buttons();return}if(stage!=='drive'||!me?.id)return;voice.held=true;buttons();if(!await voice.start())voice.held=false;buttons()}
async function toggleMic(){if(voice.open){voice.open=false;return buttons()}if(!me?.id)return flash('Сначала подключитесь к общему миру');if(await voice.start())voice.open=true;buttons()}
function stopTalk(){voice.held=voice.open=false}

// ───────── Интерфейс
const css=document.createElement('style');css.textContent=`
#launch32 #nick32{pointer-events:auto;cursor:text;box-sizing:border-box;width:min(386px,90vw);height:44px;display:flex;align-items:center;gap:14px;padding:0 16px;background:linear-gradient(120deg,#202934dc,#11151bd9);border:1px solid #ffffff38;border-radius:13px;box-shadow:0 6px 24px #0004;backdrop-filter:blur(15px);color:#bec6cf;font:400 14px system-ui;letter-spacing:0;text-transform:none;white-space:nowrap}
#nick32:focus-within{border-color:#b1dff2ad}
#nick32 input{flex:1;min-width:0;height:100%;border:0;outline:0;background:transparent;color:#fff;font:500 16px system-ui;padding:0 0 0 14px;user-select:text;-webkit-user-select:text}
#nick32 input::placeholder{color:#8a95a1;font-weight:400}
#nick32 em{font-style:normal;font-size:13px;color:#9fe8bf}#nick32 em.off{color:#ffbf9a}
#net32{position:absolute;left:var(--gutter,22px);top:clamp(58px,10.5vh,92px);z-index:4;width:min(264px,46vw);font:500 13px/1.3 system-ui;letter-spacing:0;text-align:left;color:#fff;pointer-events:none;text-shadow:none}
#net32 button{pointer-events:auto}
#net32 .bar32{display:flex;gap:6px}
#net32 .bar32 button{height:32px;min-height:0;padding:0 11px;border-radius:16px;border:1px solid #ffffff30;background:#161f2ad9;font:600 12px system-ui;letter-spacing:0;color:#fff;gap:7px;display:flex;align-items:center}
#net32 .bar32 .mic32{width:auto;padding:0 10px}#net32 svg{width:16px;height:16px;position:static}
#net32 .mic32.on32{background:#d8433d;border-color:#ff9a8f}
#net32 .dot32{width:8px;height:8px;border-radius:50%;background:#58e08d;flex:none}#net32 .dot32.wait{background:#ffc35c}#net32 .dot32.bad{background:#ff6f61}
#net32 .note32{margin-top:6px;padding:7px 11px;border-radius:11px;background:#161f2ad9;color:#ffe0b8;font-size:12px}
#net32 ul{list-style:none;margin:6px 0 0;padding:5px;border-radius:13px;background:#131b25eb;border:1px solid #ffffff24;max-height:38vh;overflow:auto;pointer-events:auto}
#net32 li{display:flex;align-items:center;gap:8px;height:29px;padding:0 6px}#net32 li i{width:10px;height:10px;border-radius:50%;flex:none}
#net32 li span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#net32 li small{color:#a9b8c7;font-size:11px;font-variant-numeric:tabular-nums}
#net32 li button{all:unset;pointer-events:auto;cursor:pointer;width:24px;height:24px;display:grid;place-items:center;color:#c6d3df;border-radius:7px}#net32 li button:hover{background:#ffffff1c}#net32 li button.off32{color:#ff8b7e}
#net32 li .go32{color:#8fdcff;font:600 11px system-ui;font-variant-numeric:tabular-nums;text-align:center}#net32 li .go32:disabled{color:#8d99a5;cursor:default;background:none}
#net32 .talk32{display:flex;align-items:center;gap:7px;margin-top:6px;width:fit-content;max-width:100%;box-sizing:border-box;padding:5px 11px 5px 8px;border-radius:11px;background:#1d5c3bd9;font-size:12px;font-weight:600}#net32 .talk32[hidden]{display:none}#net32 .talk32 svg{flex:none}#net32 .talk32 span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#chat32{position:absolute;left:var(--gutter,22px);z-index:4;width:min(300px,46vw);display:flex;flex-direction:column;gap:6px;font:500 13px/1.35 system-ui;letter-spacing:0;text-align:left;text-shadow:none;color:#fff;pointer-events:none}#chat32[hidden]{display:none}
#chat32 .log32{display:flex;flex-direction:column;align-items:flex-start;gap:4px;overflow:hidden}
#chat32 .log32:before{content:'';flex:1}
#chat32 .log32 div{flex:none;max-width:100%;box-sizing:border-box;padding:5px 10px;border-radius:11px;background:#131b25c9;overflow-wrap:anywhere;transition:opacity .5s}
#chat32 .log32 i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:7px;vertical-align:1px}#chat32 .log32 b{font-weight:650;margin-right:6px}#chat32 .log32 .news32{font-size:12px;color:#b9c6d2}#chat32 .log32 .news32 b{color:#fff}
#chat32 .fade32{opacity:0}#chat32 .old32{display:none}
#chat32.open32 .log32{overflow:auto;pointer-events:auto;scrollbar-width:thin;scrollbar-color:#ffffff44 transparent}#chat32.open32 .log32 div{display:block;opacity:1;background:#131b25f0}
#chat32 input{pointer-events:auto;box-sizing:border-box;width:100%;height:32px;padding:0 12px;border-radius:11px;border:1px solid #ffffff26;outline:0;background:#131b2599;color:#fff;font:500 13px system-ui;user-select:text;-webkit-user-select:text}#chat32 input::placeholder{color:#a9b6c2}#chat32.open32 input{background:#131b25f2;border-color:#76d8ef}
#hud:has(.wide) #chat32{display:none}
.handheld #chat32 input{font-size:16px;height:30px}.handheld #chat32.open32{top:12px;bottom:auto!important;width:min(420px,60vw);z-index:20}.handheld #chat32.open32 .log32{max-height:26vh!important}
#hud:has(.wide) #net32{display:none}
#pad50 .mic32.on32{background:#d8433d}body:not(.multi50) :is(#net32,#chat32,#nick32,#pad50 .mic32){display:none!important}
.handheld #net32 .mic32{display:none}
@media(max-height:540px){#launch32 #nick32{height:36px}}
@media(max-height:510px),(max-width:690px){#net32{left:12px;top:50px;font-size:12px;width:190px}#net32 ul{max-height:30vh}#chat32{left:12px;width:200px;font-size:12px}}

`;document.head.append(css);

const box=el('label');box.id='nick32';const ask=document.createElement('input');ask.maxLength=16;ask.autocomplete='off';ask.spellcheck=false;
const nickText=el('span'),count=el('em','off','');box.append(nickText,ask,count);ask.value=store.get(NAME_KEY)||'';
const guest=100+random()*900|0,nick=()=>ask.value.trim().slice(0,16)||tr('Гость')+' '+guest;
for(const k of ['keydown','keyup','keypress'])ask.addEventListener(k,e=>{e.stopPropagation();if(k==='keydown'&&(e.key==='Enter'||e.key==='Escape')){ask.blur();if(e.key==='Enter')document.getElementById('go32')?.click()}});
for(const k of ['pointerdown','click','touchend'])box.addEventListener(k,e=>e.stopPropagation());
ask.onchange=()=>store.set(NAME_KEY,ask.value.trim());

const panel=el('div');panel.id='net32';
const bar=el('div','bar32'),chip=el('button'),dot=el('i','dot32 wait'),chipText=el('span'),mic=el('button','mic32'),note=el('div','note32'),people=el('ul'),talkers=el('div','talk32'),chat=el('div'),log=el('div','log32'),line=document.createElement('input');
chip.type=mic.type='button';chip.append(dot,chipText);mic.innerHTML=svg('mic')+'<span>T</span>';
bar.append(chip,mic);panel.append(bar,note,talkers,people);chat.id='chat32';chat.append(log,line);line.maxLength=200;line.autocomplete='off';line.enterKeyHint='send';people.hidden=true;note.hidden=true;
chip.onclick=()=>{people.hidden=!people.hidden;list();chip.blur()};mic.onclick=()=>{toggleMic();mic.blur()};
const padMic=el('button','mic32');padMic.type='button';padMic.innerHTML=svg('mic');padMic.onpointerdown=e=>{e.preventDefault();audio.wake();toggleMic()};
function buttons(){const on=voice.live;mic.classList.toggle('on32',on);mic.querySelector('span').textContent=voice.open?tr('Вкл.'):'T';padMic.classList.toggle('on32',on)}
let state=['','wait'],flashAt=0;
function status(s,kind){state=[s,kind];flashAt++;dot.className='dot32 '+(kind==='ok'?'':kind);note.textContent=tr(s);note.hidden=!s||kind==='ok';list()}
function flash(s){note.textContent=tr(s);note.hidden=false;const k=++flashAt;setTimeout(()=>{if(k===flashAt)status(...state)},4200)}
// Лента: кто вошёл и вышел, и сообщения чата. Старые строки гаснут, при открытом чате видны все.
function say(n,c,what,text){
 const d=el('div',text==null?'news32':''),i=el('i');i.style.background=c;d.append(i,el('b','',n),el('span','',text==null?tr(what):text));log.append(d);
 while(log.children.length>60)log.firstChild.remove();log.scrollTop=1e9;
 setTimeout(()=>d.classList.add('fade32'),text==null?6000:15000);setTimeout(()=>d.classList.add('old32'),text==null?6600:15600)}
let waiting=0;
function sendLine(){
 const s=line.value.replace(/\s+/g,' ').trim();line.value='';if(!s)return;
 if(ws?.readyState!==1||!me?.id)return flash('Нет соединения');
 ws.send(JSON.stringify({t:'c',m:s}));clearTimeout(waiting);waiting=setTimeout(()=>{if(!line.value)line.value=s;flash('Сообщение не отправлено. Подождите пару секунд')},4000)}
line.addEventListener('keydown',e=>{e.stopPropagation();if(e.isComposing)return;if(e.key==='Enter'){e.preventDefault();sendLine();line.blur()}else if(e.key==='Escape'){e.preventDefault();line.blur()}});
line.addEventListener('keypress',e=>e.stopPropagation());
line.onfocus=()=>{C.release();chat.classList.add('open32');log.scrollTop=1e9};
line.onblur=()=>{chat.classList.remove('open32');log.scrollTop=1e9};
addEventListener('pointerdown',e=>{if(e.target!==line&&!log.contains(e.target))line.blur()},true);
// Чат стоит прямо над плеером и растёт вверх, не заходя на список игроков.
function layout(){
 if(!chat.isConnected)return;chat.hidden=!me?.id;if(chat.hidden||!panel.offsetParent)return;
 const mini=document.getElementById('mini30'),queue=document.getElementById('queue33'),H=innerHeight;
 let top=mini?.getBoundingClientRect().height?mini.getBoundingClientRect().top:H*.7;
 if(queue?.getBoundingClientRect().height)top=min(top,queue.getBoundingClientRect().top);
 // Длинный список прокручивается. На низком экране открытый список на время закрывает чат.
 const small=H<520,open=chat.classList.contains('open32');
 if(!people.hidden)people.style.maxHeight=max(96,top-people.getBoundingClientRect().top-(small?22:100))+'px';
 const roof=panel.getBoundingClientRect().bottom;chat.style.visibility=!open&&!people.hidden&&top-roof<44?'hidden':'';
 chat.style.bottom=round(H-top+9)+'px';log.style.maxHeight=max(26,min(H*.34,top-roof-58))+'px'}

// Телепорт: на дорогу рядом с игроком, не чаще раза в 20 секунд.
const cooling=()=>C.wait65();
function jumpTo(id){
 const r=others.get(id),o=r?.buf.at(-1);if(!o||cooling())return;
 const busy=[...others.values()].filter(p=>p!==r&&p.buf.length).map(p=>p.buf.at(-1));
 if(!window.testCity?.jump?.({x:o.x,y:o.y,z:o.z,a:o.a},busy))return flash('Рядом с игроком нет свободного места на дороге');
 C.jumped65();protectUntil=now()+5000;list()}
// Телепорт на метку карты: места других машин и обновлённый счётчик в списке игроков.
api.near=()=>[...others.values()].filter(p=>p.buf.length).map(p=>p.buf.at(-1));
api.jumped=()=>{protectUntil=now()+5000;list()};

const rows=new Map(),put=(e,s)=>{if(e.textContent!==s)e.textContent=s};
function row(id,r,self){
 let x=rows.get(id);
 if(!x){rows.set(id,x={li:el('li'),dot:el('i'),name:el('span')});x.li.append(x.dot,x.name);
  if(!self){x.far=el('small');x.go=el('button','go32');x.ear=el('button');x.go.type=x.ear.type='button';x.li.append(x.far,x.go,x.ear);
   x.go.onclick=()=>{x.go.blur();jumpTo(id)};x.ear.onclick=()=>{x.ear.blur();const p=others.get(id);if(!p)return;p.muted=!p.muted;if(p.muted)voice.forget(id);list()}}}
 x.dot.style.background=r.c;put(x.name,r.n+(self?' ('+tr('вы')+')':''));
 if(!self){
  put(x.far,r.flags&F.pause?tr('пауза'):r.dist==null?'':r.dist<1000?round(r.dist/10)*10+' '+tr('м'):(r.dist/1000).toFixed(1)+' '+tr('км'));
  const wait=cooling(),face=wait?String(wait):'pin';if(x.face!==face){x.face=face;x.go.disabled=!!wait;if(wait)x.go.textContent=wait;else x.go.innerHTML=svg('pin')}
  x.go.title=tr('Телепортироваться к игроку');x.go.setAttribute('aria-label',x.go.title+' · '+r.n);
  if(x.muted!==r.muted){x.muted=r.muted;x.ear.innerHTML=svg(r.muted?'deaf':'ear');x.ear.className=r.muted?'off32':''}
  x.ear.title=tr(r.muted?'Слышать голос':'Заглушить голос');x.ear.setAttribute('aria-label',x.ear.title+' · '+r.n)}
 return x.li}
const allEars=el('li'),earText=el('span'),earButton=el('button');earText.style.color='#a9b8c7';earButton.type='button';allEars.append(earText,earButton);
earButton.onclick=()=>{earButton.blur();voice.deaf=!voice.deaf;store.set(DEAF_KEY,voice.deaf?'off':'on');list()};
const nobody=el('li');
function list(){
 put(chipText,me?.id?tr('В городе')+': '+(others.size+1):tr('Мультиплеер'));
 if(people.hidden)return;
 const all=me?.id?[row('me',me,true),...[...others.values()].map(r=>row(r.id,r)),allEars]:[nobody];
 put(nobody,tr('Нет соединения'));put(earText,tr(voice.deaf?'Голоса выключены':'Голоса включены'));
 if(earButton.dataset.off!==String(voice.deaf)){earButton.dataset.off=voice.deaf;earButton.innerHTML=svg(voice.deaf?'deaf':'ear');earButton.className=voice.deaf?'off32':''}
 earButton.setAttribute('aria-label',earText.textContent);
 // Порядок строк постоянный, а сами строки не пересоздаются: кнопка не уходит из-под курсора.
 if(all.length!==people.children.length||all.some((e,i)=>people.children[i]!==e))people.replaceChildren(...all)}
function speaking(){
 const names=voice.deaf?[]:[...others.values()].filter(r=>r.talk>now()&&!r.muted).map(r=>r.n),s=names.join(', ');
 if(talkers.dataset.s!==s){talkers.dataset.s=s;talkers.hidden=!s;talkers.innerHTML=svg('ear');talkers.append(el('span','',s))}}
let seen=['',''],again=0;
function counted(s,cls,n){seen=[s,cls,n];count.className=cls;count.textContent=s?tr(s)+(n?': '+n:''):''}
async function peek(){
 clearTimeout(again);if(!on50)return;
 if(!base)return counted('адрес сервера не указан','off');
 try{const r=await fetch(base+'/online',{signal:AbortSignal.timeout?.(8000)}),n=(await r.json()).online;if(on50)counted(n?'онлайн':'город пока пуст','',n)}
 catch{if(!on50)return;counted('сервер недоступен','off');clearTimeout(again);again=setTimeout(()=>{if(stage==='menu')peek()},8000)}}
function words(){
 nickText.textContent=tr('Ник');ask.placeholder=tr('Любое имя');ask.setAttribute('aria-label',tr('Ник'));counted(...seen);
 chip.title=tr('Кто в городе');mic.title=tr('Голос: удерживайте T или нажмите, чтобы оставить микрофон включённым');
 padMic.setAttribute('aria-label',tr('Голос'));
 line.placeholder=tr(document.documentElement.classList.contains('handheld')?'Написать в чат':'Enter — написать в чат');line.setAttribute('aria-label',tr('Чат'));
 note.textContent=tr(state[0]);buttons();list()}
// Включение и выключение режима на главном экране. До первого включения слой не создаёт ни машин, ни соединений.
let placed=false;
api.mode=(on,kit)=>{
 if(on&&!placed){placed=true;C.more.prepend(box);document.getElementById('hud').append(panel,chat);C.pad.prepend(padMic);new MutationObserver(words).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})}
 if(on&&!G&&kit)build3d(kit);
 on50=on;stage='menu';
 if(on){words();counted('','');peek()}else{clearTimeout(again);leave();empty()}};
setInterval(()=>{if(on50&&stage==='menu'&&!document.hidden)peek()},60000);

const typing=e=>e.target.closest?.('input:not([type=range]),textarea,select,dialog');
addEventListener('keydown',e=>{
 if(!on50)return;audio.wake();
 if(!base||stage!=='drive'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||typing(e)||document.getElementById('hud').hidden&&!document.getElementById('pause').hidden)return;
 if(e.code==='Enter'||e.code==='NumpadEnter'){if(chat.hidden||!line.offsetParent)return;line.focus()}
 else if(e.code==='KeyT')hold(true);else return;
 e.preventDefault();buttons()});
addEventListener('keyup',e=>{if(on50&&e.code==='KeyT')hold(false)});
addEventListener('blur',()=>{if(on50){voice.held=false;buttons()}});
addEventListener('pointerdown',()=>{if(on50)audio.wake()},{passive:true});
setInterval(()=>{if(on50&&stage==='drive'&&base){speaking();layout()}},150);
// Раз в полсекунды: пауза, список, проверка связи.
setInterval(()=>{
 if(!on50||stage!=='drive'||!base)return;const t=now();
 if(t-lastDraw>api.stall){audio.quiet();send(car,true)}
 if(want&&!ws&&t>=retryAt)connect();
 if(!people.hidden)list();
},500);
setInterval(()=>{if(ws?.readyState===1){if(now()-lastHeard>75000&&!document.hidden){ws.close();return}try{ws.send('p')}catch{}}},20000);
addEventListener('pagehide',()=>{if(ws)try{ws.close(1000)}catch{}});
addEventListener('online',()=>{retryAt=0});
api.debug=()=>({stage,want,me,ws:ws?.readyState,others:[...others.values()].map(r=>({id:r.id,n:r.n,c:r.c,now:r.now&&{...r.now},flags:r.flags,dist:r.dist,ghost:r.ghost,jit:r.jit,buf:r.buf.length,talk:r.talk>now()})),voice:{sent:voice.sent,got:voice.got,live:voice.live,level:voice.level},audio:audio.stats(),note:note.hidden?'':note.textContent});
return api})();
