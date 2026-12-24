// WIUT, its grounds, KFC, Anorbank and Hampton from the supplied HTML.
// Rendering primitives are shared with the separately designed City and C-1 facades.
window.makeQuarter=function({prop32=()=>{},register32=()=>{},park30,cuts30,T,world,WORLD_LIGHT,lightUniforms,townHash,homes,yards,ways,structs,wall,cells,indexEdge,collectAt,street,keyCell,lampGrid,closest,curbMap}){
const {PI,abs,sin,cos,max,min,round,pow}=Math,cityQ=2,PHK=1,releaseCanvas=t=>t;
const packs={real:[]};
function tileMesh(g,mat){const mesh=new T.Mesh(g,mat);
 g.computeBoundingBox();const bounds=g.boundingBox;
 mesh.onBeforeRender=(renderer,scene,camera)=>{
  const p=camera.position,dx=Math.max(0,bounds.min.x-p.x,p.x-bounds.max.x),dz=Math.max(0,bounds.min.z-p.z,p.z-bounds.max.z);
  const end=dx*dx+dz*dz>128*128?g.userData.core:g.userData.all;
  if(g.drawRange.count!==end)g.setDrawRange(0,end)
 };
 world.add(mesh);return ()=>{world.remove(mesh);g.dispose()}}
const toHalf=(()=>{const f=new Float32Array(1),i=new Uint32Array(f.buffer);return v=>{f[0]=v;const x=i[0],s=x>>>16&0x8000;let e=(x>>>23&255)-112,m=x&0x7fffff;if(e<=0){if(e<-10)return s;m|=0x800000;const k=14-e;return s|(m+(1<<k-1)>>k)}if(e>=31)return s|0x7bff;const r=(e<<10|m>>13)+(m>>12&1);return s|Math.min(r,0x7bff)}})();
function packer(kind){
 const o=packs[kind].pop()||{cap:0,ci:new Uint32Array(8192),di:new Uint32Array(8192)};
 o.n=o.c=o.d=0;
 o.room=()=>{if(o.n+4<=o.cap)return;const c=Math.max(4096,o.cap*2),g=(a,T2,k)=>{const b=new T2(c*k);if(a)b.set(a);return b};
  o.P=g(o.P,Float32Array,3);o.N=g(o.N,Int8Array,4);o.U=g(o.U,Float32Array,2);
  if(kind==='real'){o.A=g(o.A,Uint16Array,4);o.C=g(o.C,Uint16Array,4)}else{o.K=g(o.K,Uint8Array,4);o.G=g(o.G,Float32Array,1)}o.cap=c};
 o.quadIdx=(fine,tri)=>{const k=fine?'di':'ci',m=fine?'d':'c';if(o[m]+6>o[k].length){const b=new Uint32Array(o[k].length*2);b.set(o[k]);o[k]=b}const a=o[k],n=o.n;let i=o[m];a[i++]=n;a[i++]=n+1;a[i++]=n+2;if(!tri){a[i++]=n;a[i++]=n+2;a[i++]=n+3}o[m]=i};
 o.build=mat=>{const n=o.n,g=new T.BufferGeometry(),big=n>65535,idx=big?new Uint32Array(o.c+o.d):new Uint16Array(o.c+o.d);idx.set(o.ci.subarray(0,o.c));idx.set(o.di.subarray(0,o.d),o.c);
  const s=(name,a,k,norm)=>g.setAttribute(name,new T.BufferAttribute(a.slice(0,n*k),k,!!norm)),h=(name,a)=>{const b=new T.Float16BufferAttribute(0,4);b.array=a.slice(0,n*4);b.count=n;g.setAttribute(name,b)};
  s('position',o.P,3);s('normal',o.N,4,1);s('uv',o.U,2);if(kind==='real'){h('aA',o.A);h('aC',o.C)}else{s('ink',o.K,4,1);s('lamp',o.G,1)}
  g.setIndex(new T.BufferAttribute(idx,1));g.userData.core=o.c;g.userData.all=o.c+o.d;packs[kind].push(o);return tileMesh(g,mat)};
 return o}
let realLow=cityQ<2;
const M_={BRICK:0,GRANITE:1,PLASTER:2,STONE:3,METAL:4,SNOW:5,RUST:6,WOOD:7,GOLD:8,PANEL:9,BLUE:10,DARK:11,WIN:12,ARCH:13,LIGHT:14,SIGN:15,LATTICE:16,FLAT:17,GOTHIC:18,SHOP:19,TILE:20,WINB:21,WINM:22,PAVE:23,FRIEZE:24,STRIP:25,HEDGE:26};
// --- own sign atlas (only text, drawn at start)
const realSigns=(()=>{
 const c=document.createElement('canvas');c.width=2048*PHK;c.height=4096*PHK;const q=c.getContext('2d');q.scale(PHK,PHK);q.textAlign='center';q.textBaseline='middle';
 const map={};let X=0,Y=0,row=0;
 function add(id,w,h,bg,draw){if(X+w>2048){X=0;Y+=row;row=0}
  if(bg){q.fillStyle=bg;q.fillRect(X,Y,w,h)}q.save();q.translate(X,Y);q.beginPath();q.rect(0,0,w,h);q.clip();draw(w,h);q.restore();
  map[id]=[(X+2)/2048,1-(Y+h-2)/4096,(X+w-2)/2048,1-(Y+2)/4096];X+=w;row=Math.max(row,h)}
 const text=(t,x,y,f,c,w)=>{q.font=f;q.fillStyle=c;q.fillText(t,x,y,w)};
 const plate=(lines)=>(w,h)=>{q.strokeStyle='#c9b98a';q.lineWidth=3;q.strokeRect(9,9,w-18,h-18);lines.forEach((l,i)=>text(l,w/2,h*(i+1)/(lines.length+1)+2,'600 33px Georgia,serif','#f3ead0',w-46))};
 add('wiutEn',420,256,'#14161a',plate(['WESTMINSTER','INTERNATIONAL','UNIVERSITY','IN TASHKENT']));
 add('wiutUz',420,256,'#14161a',plate(['TOSHKENT SHAHRIDAGI','XALQARO','VESTMINSTER','UNIVERSITETI']));
 add('anor',860,200,null,(w,h)=>{q.fillStyle='#ff1f3a';q.beginPath();q.roundRect(14,26,148,148,36);q.fill();q.strokeStyle='#fff';q.lineWidth=17;q.beginPath();q.arc(88,102,38,0,7);q.stroke();q.fillStyle='#fff';q.fillRect(116,64,17,76);text('ANORBANK',515,106,'800 124px Arial','#ff2a44',660)});
 add('hampton',620,160,null,(w,h)=>{text('Hampton',w/2,76,'italic 700 118px Georgia,serif','#ff3344',560);text('BY HILTON',w/2,142,'600 24px Arial','#e8eefc')});
 add('kfc',330,160,'#d4061f',(w,h)=>text('KFC',w/2,86,'italic 900 128px Arial Black,Arial','#fff',300));
 add('lyceum',620,110,null,(w,h)=>text('ACADEMIC LYCEUM',w/2,58,'700 60px Georgia,serif','#ffe9c0',600));
 add('wiutBig',620,110,null,(w,h)=>text('WESTMINSTER',w/2,58,'700 74px Georgia,serif','#fff',590));
 add('wiutGold',420,110,null,(w,h)=>text('W I U T',w/2,58,'700 88px Georgia,serif','#ffd27a',400));
 add('shbName',620,120,null,(w,h)=>{text('WESTMINSTER',w/2,42,'700 66px Georgia,serif','#f4f6fa',590);text('INTERNATIONAL UNIVERSITY IN TASHKENT',w/2,96,'600 25px Georgia,serif','#f4f6fa',590)});
 add('enquiry',620,72,null,(w,h)=>text('WIUT · ENQUIRY OFFICE',w/2,38,'700 44px Arial','#ffffff',600));
 add('sportHall',620,72,null,(w,h)=>text('SPORTS HALL',w/2,38,'700 56px Arial','#ffffff',600));
 for(const [id,t,wd] of [['atb','ATB',330],['shb','SHB',330],['lrc','LRC',330],['sport','SPORTS HALL',860]])add(id,wd,130,null,(w,h)=>{q.shadowColor='#2f8dff';q.shadowBlur=14;text(t,w/2,70,'800 112px Arial','#eaf4ff',w-26);q.shadowBlur=0});
 // High street shop lettering and illuminated wayfinding
 for(const [id,name,sub,face,bg,fg,accent] of [
 ['fried','KFC','FRIED CHICKEN','italic 1000 96px Georgia','#b4001e','#fff','#fff'],
 ['mac','MacBro','PREMIUM STORE','700 86px Arial','#121212','#fff','#00bef7'],
 ['apex','apex pizza','PIZZERIA','italic 900 84px Arial','#ec3922','#fff','#ffca4f'],
 ['zoo','ZooPlaneta','ZOO MARKET','800 74px Arial','#116158','#ffda57','#fff'],
 ['rosse','R O S S E','B O U T I Q U E','64px Georgia','#211a1c','#ffedcf','#e7b780'],
 ['aqua','AKVALON +','D O R I X O N A','800 67px Arial','#065a59','#fff','#82ffcb'],
 ['bob',"bob’s",'S U P E R M A R K E T','900 97px Georgia','#74182b','#fff','#fcbc55'],
 ['wok','W O K','NOODLE BAR','900 84px Arial','#1a181b','#ff4929','#f5d77d'],
 ['bell','Bellissimo','P I Z Z A','italic 900 82px Arial','#036240','#fff','#ff3926'],
 ['chef','ШЕФ БУРГЕР','GRILL & BURGERS','900 69px Arial','#242224','#ffce52','#fff'],
 ['buzz','the buzz','C O F F E E','italic bold 94px Georgia','#412719','#fff2d6','#c4914a'],
 ['kap','KAPITAL',"S U G ‘ U R T A",'bold 78px Georgia','#123757','#fff','#f1ce7e'],
 ['saod','SAODAT','R E S T O R A N','bold 72px Georgia','#302423','#f8d68e','#fff'],
 ['kid',"Kid’s Plate",'FAMILY CAFÉ','bold 77px Georgia','#cd5261','#fff','#fec852'],
 ['bonte','Bonté','P Â T I S S E R I E','italic 86px Georgia','#073d42','#ffe7c5','#fff'],
 ['dink','Dinky','KIDS WEAR','bold 90px Arial','#474184','#fff','#f794a1'],
 ['triple','999','T O S H K E N T','700 94px Georgia','#271b18','#ffc572','#fff'],
 ['aa','AA5','C E N T R E','700 88px Arial','#191919','#fff','#54c7d0'],
 ['ramiz','Köfteci Ramiz','1 9 2 8','italic 76px Georgia','#9c1627','#fff','#f6c09e'],
 ['br','Baskin Robbins','I C E   C R E A M','bold 68px Arial','#263671','#fff','#fa518b'],
 ['planet','PLANETARIUM','T A S H K E N T   C I T Y','bold 64px Arial','#10223d','#fff','#76d7ff'],
 ['park','TASHKENT CITY','P   A   R   K','68px Georgia','#15312d','#fff3d4','#d9ba76'],
 ['lib','BOLALAR KUTUBXONASI','R E S P U B L I K A','bold 52px Georgia','#302023','#ffc080','#fbe0ab'],
 ['c1','O‘ZBEKISTON OVOZI','KO‘CHASI     /     C–1','bold 51px Arial','#133866','#fff','#fff']
 ])add(id,496,128,bg,(w,h)=>{
 if(id==='fried'){for(let x of [29,72,396,439]){q.fillStyle=fg;q.fillRect(x,0,24,h)}}
 else{q.fillStyle=accent;q.fillRect(24,100,61,3);q.fillRect(w-85,100,61,3)}
 text(name,248,53,face,fg,430);text(sub,248,104,'700 22px Arial',accent,302)
 });
 add('medallion',192,192,'#102e43',(w,h)=>{
 q.translate(96,96);for(let i=0;i<12;i++){q.rotate(Math.PI/6);q.beginPath();q.moveTo(0,94);q.lineTo(23,38);q.lineTo(0,5);q.lineTo(-23,38);q.closePath();q.fillStyle=i%2?'#19a29d':'#1c6093';q.fill();q.lineWidth=3;q.strokeStyle='#fdd890';q.stroke()}
 });
 for(let [key,name,tag,bg,fg] of [
 ['ecopark','EKO BOG‘','Z A H I R I D D I N   M.   B O B U R','#143834','#f5e8c2'],['run','EKO PARK','YUGURISH   •   SPORT','#13333c','#fff'],
 ['eco','ECO café','COFFEE   •   BAKERY','#214736','#ffdf99'],['blvd','B O U L E V A R D','T A S H K E N T   C I T Y','#191d24','#ffe5aa'],
 ['nest','N E S T    O N E','ISLOM KARIMOV','#192337','#f8dfaa'],['city','TASHKENT CITY','P A R K','#163735','#fff1c7'],
 ['yil','Yangi yilingiz bilan!','T O S H K E N T','#802335','#fff0bd'],['holiday','Holiday Inn','T A S H K E N T   C I T Y','#0a6742','#fff'],
 ['hotel','H I L T O N','T A S H K E N T   C I T Y','#0b213d','#fff'],
 ['coffee30','COFFEE','FRESHLY ROASTED','#593123','#ffe5b7'],['market30','MARKET','HAR KUNI','#225044','#fff'],
 ['beauty30','BEAUTY','S T U D I O','#3a202e','#ffceac'],['ap30','DORIXONA  +','A P T E K A','#12554a','#e1ffe8'],
 ['food30','O S H X O N A','M I L L I Y   T A O M L A R','#732622','#fff2cf'],['bake30','N O N V O Y X O N A','ISSIQ NON','#5a3425','#ffd996']
 ])add(key,512,116,bg,()=>{text(name,256,46,key==='yil'?'italic bold 52px Georgia':'bold 54px Georgia',fg,474);text(tag,256,92,'bold 17px Arial',fg,467);q.fillStyle=fg;q.fillRect(10,5,492,2);q.fillRect(10,109,492,2)});
 for(let [id,name,font]of [['zara','ZARA','88px Georgia'],['galm','G A L M A R T','bold 51px Arial'],['maje','maje','80px Georgia'],['bald','Baldinini','italic 72px Georgia'],['cinem','CINEMATICA','bold 50px Arial'],['nike','NIKE','italic 900 79px Arial']])add(id,478,96,'#17151a',()=>text(name,239,51,font,'#fff5d9',450));

 // vertical banner
 if(X+130>2048||Y+560>4096){X=0;Y+=row;row=0}
 add('banner',130,560,'#0f5fb4',(w,h)=>{'WESTMINSTER'.split('').forEach((l,i)=>text(l,w/2,50+i*46,'700 42px Georgia,serif','#fff'))});
 add('clock',128,128,'#e9e2cf',(w,h)=>{q.translate(64,64);q.strokeStyle='#3a2b1c';q.lineWidth=7;q.beginPath();q.arc(0,0,57,0,7);q.stroke();for(let i=0;i<12;i++){q.save();q.rotate(i*Math.PI/6);q.fillStyle='#2a2018';q.fillRect(-3,-51,6,i%3?8:15);q.restore()}q.lineCap='round';q.lineWidth=8;q.beginPath();q.moveTo(0,0);q.lineTo(-21,-20);q.stroke();q.lineWidth=5;q.beginPath();q.moveTo(0,0);q.lineTo(24,-36);q.stroke()});
// Hand-drawn geometric tiles, gate panels and signage share the facade texture.
add('opera32',808,84,'#422d23',(w,h)=>{text('ALISHER NAVOIY NOMIDAGI DAVLAT AKADEMIK KATTA TEATRI',w/2,45,'bold 35px Georgia','#ffdf94',w-26)});
add('bus32',128,156,'#265fa1',(w,h)=>{
 q.fillStyle='#f6f7f1';q.fillRect(12,12,104,132);q.fillStyle='#132a35';q.beginPath();q.roundRect(25,52,78,49,7);q.fill();
 q.fillRect(25,98,78,5);for(let i of [41,86]){q.beginPath();q.arc(i,105,8,0,7);q.fill()}
 q.fillStyle='#f6f7f1';for(let i=0;i<4;i++)q.fillRect(30+i*18,59,14,21)
});
for(let t=0;t<3;t++)add('tile32'+t,304,452,['#194755','#6a4530','#293a52'][t],(w,h)=>{
 const cols=[['#4c9497','#e3c396','#c6e3cd','#235870'],['#d69c54','#fcdea5','#9e553b','#50382c'],['#7d96b1','#bed3de','#e7b561','#425175']][t];
 for(let x=0;x<=4;x++)for(let y=0;y<=6;y++){
 q.save();q.translate(x*76,y*76);q.rotate((x+y)%2?PI/4:0);
 for(let j=0;j<4;j++){q.fillStyle=cols[j];q.beginPath();
 for(let i=0;i<16;i++){let a=PI*i/8,r=(46-j*10)*(i%2?.59:1);q.lineTo(r*Math.cos(a),r*Math.sin(a))}q.closePath();q.fill()}
 q.restore()}
 q.strokeStyle='#ffedcf';q.lineWidth=4;q.strokeRect(4,4,w-8,h-8);q.lineWidth=1;q.strokeStyle='#28190c49';
 for(let x=0;x<w;x+=8)q.strokeRect(x,0,8,h);for(let y=0;y<h;y+=8)q.strokeRect(0,y,w,8)
});
for(let n=0;n<4;n++)add('gate32'+n,410,348,['#28524f','#6d422b','#414b5b','#704138'][n],(w,h)=>{
 for(let x=0;x<w;x+=9){q.fillStyle=x%2?'#08090f2c':'#ffffff0b';q.fillRect(x,0,7,h)}
 for(let x of [0,205]){q.strokeStyle='#160f0b99';q.lineWidth=9;q.strokeRect(x,0,205,h);q.lineWidth=3;q.strokeStyle=n===2?'#b6b8ad':'#d6af73';q.strokeRect(x+15,15,175,h-30);
 for(let y of [89,259]){q.beginPath();for(let j=0;j<16;j++){let a=j*PI/8,r=j%2?36:62;q.lineTo(x+102+r*cos(a),y+r*sin(a))}q.closePath();q.stroke();
 q.beginPath();q.arc(x+102,y,27,0,7);q.stroke()}
 q.fillStyle='#b79156';q.fillRect(x?x+22:174,167,8,31)}
});

 if(Y+row>4096)console.warn("sign atlas overflow",Y+row);const t=releaseCanvas(new T.CanvasTexture(c));t.anisotropy=8;return {tex:t,map}})();
const realMat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...lightUniforms,realSign:{value:realSigns.tex},plain:{value:cityQ<1?1:0}},
vertexShader:`attribute vec4 aA,aC;varying vec4 A,C;varying vec3 P,N;varying vec2 U;
void main(){P=position;N=normal;A=aA;C=aC;U=uv;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
fragmentShader:WORLD_LIGHT+`
uniform sampler2D realSign;uniform float plain;
varying vec4 A,C;varying vec3 P,N;varying vec2 U;
float h1(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float ln(float x,float w,float fw){return (1.-smoothstep(w,w+fw,abs(x)))*clamp(w*2.2/max(fw,1e-4),0.,1.);} // antialiased joint
vec3 bricks(vec2 u,vec3 tone,float fw,out vec2 bump){
 vec2 s=u/vec2(.262,.077);float r=floor(s.y);s.x+=mod(r,2.)*.5;vec2 id=vec2(floor(s.x),r),f=fract(s);
 float fade=clamp(1.-fw*9.,0.,1.);float n=h1(id);
 vec3 c=tone*mix(.98,.74+.5*n,.35+.65*fade);c=mix(c,c*vec3(1.09,.86,.68),step(.83,n)*fade);
 float joint=max(1.-smoothstep(.0,.055,min(f.x,1.-f.x)*.9),1.-smoothstep(.0,.15,min(f.y,1.-f.y)));
 c=mix(c,tone*vec3(.6,.58,.56),joint*.8*fade);bump=(vec2(h1(id+7.),h1(id+3.))-.5)*.2*fade;
 return c*(.87+.2*vn(u*.6)+.07*vn(u*3.1));}
vec3 room(vec2 q,vec3 v,vec2 size,float seed,float dep){ // interior mapping; q in metres from lower left, v.z>0 goes in
 vec3 b=vec3(max(size.x,2.6),max(size.y,2.5),dep);vec3 o=vec3(q+vec2((b.x-size.x)*.5,(b.y-size.y)*.35),0.);
 vec3 iv=1./(v+vec3(1e-4));vec3 t3=max((vec3(0.)-o)*iv,(b-o)*iv);float t=min(min(t3.x,t3.y),t3.z);vec3 h=o+v*t;
 vec3 wall=mix(vec3(.93,.83,.68),mix(vec3(.75,.84,.9),vec3(.88,.72,.52),fract(seed*7.3)),fract(seed*3.7));
 vec3 c;if(t==t3.z){c=wall*.82;vec2 p=h.xy/b.xy;if(fract(seed*13.)>.35&&abs(p.x-.28-.4*fract(seed*5.))<.17&&abs(p.y-.55)<.15)c*=vec3(.5,.42,.38);if(p.y<.36)c*=mix(1.,.48,step(.28,h1(vec2(floor(p.x*5.),floor(seed*91.+.5)))));}
 else if(t==t3.y){c=v.y>0.?vec3(1.02):vec3(.4,.3,.22);if(v.y>0.){vec2 p=(h.xz/b.xz-.5)*vec2(1.,1.);c+=3.2*exp(-dot(p,p)*34.);}}
 else c=wall*.63;
 return c*(.42+.58*exp(-h.z*.3));}
void main(){
 vec3 n=normalize(gl_FrontFacing?N:-N);float m=floor(A.x+.5),smoothTrim=step(5.,A.y),seed=A.y-10.*smoothTrim;vec3 col=C.rgb,glow=vec3(0.);
 vec2 fw2=fwidth(U);float fw=max(fw2.x,fw2.y);vec3 tx=abs(n.y)>.9?vec3(1,0,0):normalize(cross(vec3(0,1,0),n));
 vec3 ray=normalize(P-cameraPosition);vec2 bump=vec2(0.);float up=C.w,spec=0.;
 if(m==0.||m==24.){col=bricks(U,col,fw,bump);
  if(m==24.){ // carved brick frieze: stepped lozenges with depth shading
   vec2 g=vec2(U.x/.42,(U.y-A.w)/max(A.z,.1));vec2 f=abs(fract(g)-.5);float d=f.x*1.25+f.y*.9;float w=fwidth(d)+.02;
   float rel=smoothstep(.42,.42+w,d);float edge=1.-smoothstep(0.,.07+w,abs(d-.42));col*=mix(.55,1.1,rel);col*=1.-.5*edge;col*=.75+.45*step(.5,fract(U.x/.105+.5*floor(U.y/.077)));}
 }
 else if(m==1.){float s=vn(U*28.)*.5+vn(U*61.)*.5;col*=.72+.55*s;col*=1.-.55*ln(fract(U.x/1.2+.5)-.5,.006,fw/1.2);spec=.35;}
 else if(m==2.){float s=vn(U*vec2(.7,.33)),t=vn(vec2(U.x*3.,U.y*.35));col*=.86+.16*s+.07*vn(U*9.);col*=1.-.16*smoothstep(.62,.95,t);col*=.8+.2*smoothstep(0.,1.6,U.y);}
 else if(m==3.){vec2 g=U/vec2(1.2,.72);g.x+=.5*mod(floor(g.y),2.);vec2 id=floor(g),f=fract(g)-.5;col*=.9+.13*h1(id)+.07*vn(U*4.);
  col*=1.-.42*max(ln(abs(f.x)-.5,.006,fw/1.2),ln(abs(f.y)-.5,.01,fw/.72));bump=(vec2(h1(id+4.),h1(id+9.))-.5)*.035;spec=.08;}
 else if(m==4.){col*=.8+.3*vn(U*5.);spec=.25;}
 else if(m==5.||m==26.){if(m==26.){float s=vn(U*7.)*.6+vn(U*17.)*.5;col*=.35+.9*s;col=mix(col,vec3(.7,.75,.83),smoothstep(.72,1.02,n.y*1.02+.3*vn(P.xz*5.)-.08));}else col*=.88+.14*vn(P.xz*1.7)+.05*vn(P.xz*14.);}
 else if(m==6.){float y=fract(U.y/.46);float x=fract(U.x/1.05+.5*floor(U.y/.46));col*=.83+.24*h1(vec2(floor(U.x/1.05+.5*floor(U.y/.46)),floor(U.y/.46)));col*=1.-.58*max(ln(min(y,1.-y),.045,fw/.46),ln(min(x,1.-x),.018,fw));col*=.93+.12*vn(U*6.);}
 else if(m==7.){float b=fract(U.x/.16);col*=.68+.34*h1(vec2(floor(U.x/.16),3.))+.13*vn(vec2(U.x*42.,U.y*2.2));col*=1.-.6*ln(min(b,1.-b),.05,fw/.16);}
 else if(m==8.){col*=.76+.32*abs(n.x*.6+.4)+.1*vn(vec2(U.x*20.,U.y));spec=.35;}
 else if(m==9.){vec2 g=U/vec2(max(A.z,1.),max(A.w,1.));vec2 id=floor(g),f=fract(g);col*=.84+.17*h1(id+seed)+.1*vn(U*2.4);
  col*=1.-.55*max(ln(min(f.x,1.-f.x)*A.z,.018,fw),ln(min(f.y,1.-f.y)*A.w,.02,fw));col*=1.-.2*smoothstep(.55,.95,vn(vec2(U.x*2.4,U.y*.27)));}
 else if(m==16.){ // Tashkent sun-screen relief
  vec2 g=U/max(A.z,.6);vec2 f=fract(g)-.5;float r=length(f),a=atan(f.y,f.x);float st=abs(r-(.34+.07*cos(8.*a)));float x=min(st,min(abs(abs(f.x)-.5),abs(abs(f.y)-.5)));x=min(x,abs(r-.15));
  float w=fwidth(x)+.012;float k=1.-smoothstep(.038,.038+w,x);col*=mix(.4,1.08,k);glow+=C.rgb*(1.-k)*vec3(.17,.1,.04)*A.w;}
 else if(m==20.){vec2 g=U/vec2(.42,.14);g.x+=.37*mod(floor(g.y),3.);vec2 id=floor(g),f=fract(g);float fd=clamp(1.-fw*4.,0.,1.);col*=mix(.96,.82+.28*h1(id),fd);col*=1.-.3*fd*max(1.-smoothstep(0.,.08,min(f.y,1.-f.y)),0.);}
 else if(m==23.){vec2 g=U/vec2(.4,.2);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g);float fd=clamp(1.-fw*4.,0.,1.);col*=mix(1.,.82+.25*h1(floor(g)),fd);col*=1.-.4*fd*max(1.-smoothstep(0.,.06,min(f.x,1.-f.x)),1.-smoothstep(0.,.1,min(f.y,1.-f.y)));col=mix(col,vec3(.75,.79,.86),smoothstep(.42,.78,vn(U*.55)+.35*vn(U*4.)-.12));}
 else if(m==27.){ // sports pitch in metres, seed 0 football, 1 basketball
  vec2 S=A.zw,p=U-S*.5;float w=fw+.05,L=1e3;L=min(abs(abs(p.x)-S.x*.5+.5),1e3);L=max(L,abs(p.y)-S.y*.5+.5);float L2=max(abs(abs(p.y)-S.y*.5+.5),abs(p.x)-S.x*.5+.5);L=min(L,L2);L=min(L,max(abs(p.x),abs(p.y)-S.y*.5+.5));
  float k=seed;L=min(L,abs(length(p)-(k<.5?3.6:1.8)));vec2 e=vec2(S.x*.5-.5-abs(p.x),abs(p.y));
  if(k<.5){L=min(L,max(abs(max(e.x-7.,e.y-6.)),-.1));col*=.8+.25*step(.5,fract(U.x/6.));col*=.8+.35*vn(U*9.);}
  else{L=min(L,abs(max(e.x-5.8,e.y-2.45)));L=min(L,abs(length(vec2(e.x-1.2,e.y))-6.2)+step(e.x,.0)*9.);vec3 red=vec3(.5,.09,.05);col=mix(col,red,step(length(p),1.8)+step(max(e.x-5.8,e.y-2.45),0.));}
  col=mix(col,vec3(.85),1.-smoothstep(.04,.04+w,L));col=mix(col,vec3(.72,.77,.84),smoothstep(.5,.85,vn(U*.35)+.3*vn(U*2.3)-.05)*.45);}
 else if(m==28.){ // monumental mosaics of the 1970s panel blocks
  vec2 c=(floor(U/.11)+.5)*.11;float W=A.z;vec2 p=vec2(c.x/W,(c.y-A.w*.5)/W);vec3 a=C.rgb,b=vec3(.78,.66,.42),d=vec3(.62,.2,.1),e=vec3(.05,.13,.26),wh=vec3(.8,.78,.68);float r=length(p),t=atan(p.y,p.x);
  if(seed<.5){float s=.33+.1*cos(8.*t);col=mix(e,a,step(r,.5));col=mix(col,wh,step(abs(r-s),.022));col=mix(col,b,step(r,.2+.03*cos(16.*t)));col=mix(col,d,step(r,.1));float v=fract(p.y*3.);col=mix(col,mix(a*.7,wh,step(.5,fract(p.x*4.+floor(p.y*3.)*.5))),step(.5,r)*step(abs(v-.5),.17));}
  else if(seed<1.5){vec2 g=fract(p*2.5+.5)-.5;float q=max(abs(g.x)+abs(g.y),max(abs(g.x),abs(g.y))*1.41);col=q<.2?b:q<.33?a:q<.44?wh:q<.52?d:e;}
  else if(seed<2.5){float v=p.y+.09*sin(p.x*9.+p.y*4.);float k=floor(v*7.);col=mod(k,4.)<1.?a:mod(k,4.)<2.?wh:mod(k,4.)<3.?b:e;col=mix(col,d,step(length(p-vec2(.12,A.w/W*.27)),.17));}
  else{float k=abs(p.x)*2.+.3*sin(p.y*11.);col=mix(e,a,step(k,.75));float pet=abs(fract(p.y*2.5)-.5);col=mix(col,d,step(length(vec2(p.x*1.5,pet*.55)),.13));col=mix(col,b,step(length(vec2(p.x*1.5,pet*.55)),.06));col=mix(col,wh,step(abs(k-.75),.05));}
  vec2 f=fract(U/.11);float fd=clamp(1.-fw*12.,0.,1.);col*=.82+.32*h1(floor(U/.11));col*=1.-.4*fd*max(1.-smoothstep(0.,.14,f.x),1.-smoothstep(0.,.14,f.y));}
 else if(m==29.){ // folded triangular cladding
  vec2 g=U/A.z;g.y*=1.1547;g.x-=g.y*.5;vec2 id=floor(g),f=fract(g);float up3=step(1.,f.x+f.y);vec3 bc=up3>.5?vec3(1.-f.x,1.-f.y,f.x+f.y-1.):vec3(f.x,f.y,1.-f.x-f.y);float e=min(bc.x,min(bc.y,bc.z));float rr=h1(id+up3*17.),fold=step(.45,h1(floor(id/3.)+3.));
  float face=bc.x<bc.y&&bc.x<bc.z?.62:bc.y<bc.z?1.12:.86;col*=mix(.97,face,fold);bump=(face-.87)*vec2(1.2,-.8)*fold;col*=1.-.4*ln(e,.012,fwidth(e));col*=.95+.07*rr;}
 else if(m==14.){glow=C.rgb*C.w;up=0.;col*=.2;}
 else if(m==15.){if(!gl_FrontFacing)discard;vec4 t=texture2D(realSign,U);if(t.a<.3)discard;col=t.rgb*t.rgb;glow=col*A.z;up=0.;}
 else if(m==17.){col*=.92+.1*vn(U*3.);spec=.12;}
 else{ // every kind of glazing
  vec3 v=vec3(dot(ray,tx),ray.y,-dot(ray,n));v.z=max(v.z,.06);
  vec2 S,q;float dep=m==18.?.75:.2,seedW=seed;bool wall=false;vec3 surround=C.rgb;float arch=0.;vec3 frame=vec3(.16,.095,.06);float cur=1.;
  if(m==10.||m==11.||m==19.||m==25.){ // curtain wall, strip glazing and shop windows, in metres
   vec2 cell=m==19.?vec2(1.9,A.w):m==25.?vec2(1.35,A.w):vec2(1.5,3.5);vec2 g=vec2(U.x,U.y-(m==19.||m==25.?A.z:0.))/cell;vec2 id=floor(g);q=fract(g)*cell;S=cell;dep=.05;
   seedW=h1(m==19.?vec2(floor(id.x/4.),seed*37.):m==25.?vec2(floor(id.x/3.),id.y+seed*37.):vec2(floor(id.x/3.)+seed*17.,id.y));frame=m==10.?vec3(.3,.36,.42):vec3(.07,.08,.09);
  }else{S=A.zw;q=U;}
  vec2 e;float inside;
  if(m==13.||m==18.){float hw=S.x*.5;float spring=m==13.?S.y-hw:S.y-S.x*1.05;vec2 k=vec2(abs(q.x-hw),max(q.y-spring,0.));
   float R=m==13.?hw:hw*2.;inside=q.y<spring?hw-k.x:(m==13.?hw-length(k):R-length(vec2(k.x+hw,k.y)));inside=min(inside,q.y);
  }else inside=min(min(q.x,S.x-q.x),min(q.y,S.y-q.y));
  if(inside<0.){ // trim around the opening, sits proud of the wall
   if(m==22.||-inside>.3)discard;float d=-inside;
   if(m==12.||smoothTrim>.5){if(q.y<-.13)discard;col=surround*1.13;col*=.8+.28*smoothstep(0.,.05,d)*(1.-.5*smoothstep(.2,.3,d));if(d>.27)col*=.6;if(q.y<0.)col*=1.12;}
   else{vec2 cc=vec2(S.x*.5,m==18.?S.y-S.x*1.05:S.y-S.x*(m==13.?.5:1.9));float a=atan(q.y-cc.y,q.x-cc.x);float side=step(q.y,m==21.?S.y:cc.y);
    if(m==21.&&side>.5&&q.y>0.)discard;if(q.y<0.&&d>.15)discard;
    float rr=length(q-cc);float vs=side>.5?q.y/.077:a*rr/.09;vec2 b2;col=C.rgb*(.8+.34*h1(vec2(floor(vs),seed)));col*=1.-.42*(1.-smoothstep(0.,.18+fw*9.,min(fract(vs),1.-fract(vs))))*clamp(1.-fw*9.,0.,1.);
    col*=.72+.42*smoothstep(0.,.07,d);if(d>.26)col*=.55;if(q.y<0.)col=vec3(.8,.84,.9);}
  }else{
   vec2 h=q+v.xy/v.z*dep;float ins2;
   if(m==13.||m==18.){float hw=S.x*.5,spring=m==13.?S.y-hw:S.y-S.x*1.05;vec2 k=vec2(abs(h.x-hw),max(h.y-spring,0.));ins2=h.y<spring?hw-k.x:(m==13.?hw-length(k):hw*2.-length(vec2(k.x+hw,k.y)));ins2=min(ins2,h.y);}
   else ins2=min(min(h.x,S.x-h.x),min(h.y,S.y-h.y));
   if(ins2<0.){col=C.rgb*(h.y<0.?vec3(.95,1.02,1.12):vec3(.5));if(m==11.||m==10.||m==19.||m==25.)col=frame*1.6;}
   else{
    float fr=m==10.||m==11.?.035:m==19.?.05:.075;float bar=1e3;
    if(m==12.||m==21.||m==22.||m==13.){bar=S.x>2.1?min(abs(h.x-S.x*.33),abs(h.x-S.x*.67)):abs(h.x-S.x*.5);bar=min(bar,abs(h.y-S.y*.7));}
    if(m==19.||m==25.)bar=abs(h.y-S.y*.78);
    float w=fw+.004;float isF=max(1.-smoothstep(fr,fr+w,ins2),1.-smoothstep(.028,.028+w,bar));
    if(m==18.){ // carved timber door in the deep portal
     vec2 d=h;col=vec3(.2,.105,.055)*(.75+.4*vn(vec2(d.x*30.,d.y*1.6)));vec2 pn=abs(fract(vec2(d.x/(S.x*.25),d.y/1.02))-.5);col*=.55+.6*smoothstep(.5,.38,max(pn.x,pn.y));col*=1.-.8*ln(d.x-S.x*.5,.012,fw);glow=col*vec3(.9,.66,.42)*.3;spec=.1;
    }else{
     float lit;vec3 warm;
     if(m==19.){lit=step(.16,seedW);warm=mix(vec3(1.,.71,.41),vec3(.9,.95,1.),step(.6,fract(seedW*9.)))*(1.13+.26*fract(seedW*41.));}
     else if(m==10.||m==11.){lit=step(.71,seedW);warm=mix(vec3(1.,.8,.55),vec3(.8,.92,1.),step(.45,fract(seedW*9.)))*.6;}
     else if(m==25.){lit=step(.66,seedW);warm=mix(vec3(1.,.82,.58),vec3(.86,.95,1.),step(.4,fract(seedW*9.)))*.75;}
     else{lit=step(.6,seedW);warm=mix(vec3(1.,.6,.27),vec3(1.,.8,.55),fract(seedW*11.));if(fract(seedW*23.)>.9)warm=vec3(.55,.72,1.);warm*=.65+.5*fract(seedW*5.);}
     vec3 g=vec3(.004,.006,.01);
     if(lit>.5){g=plain>.5?warm*(.42+.3*smoothstep(0.,S.y,h.y)):warm*room(h,v,S,fract(seedW*17.),m==19.?6.:3.8);
      if(m!=10.&&m!=11.&&m!=19.){float cw=.13+.27*fract(seedW*29.);float side=min(h.x,S.x-h.x)/S.x;if(fract(seedW*31.)>.4&&side<cw)g=warm*(.3+.13*cos(h.x*46.))*vec3(1.,.88,.72);if(fract(seedW*37.)>.72&&h.y>S.y*.42)g=warm*(.36+.05*cos(h.y*70.));}
     }else if(m!=10.&&m!=11.&&fract(seedW*41.)>.5)g+=vec3(.018,.016,.014)*(1.+.3*cos(h.x*40.));
     // Shallow display cases, shelves, pendant lighting and table tops behind the street glass
     if(m==19.&&A.z>.3&&A.z<.38){
      vec2 V=U+v.xy/max(.28,v.z)*.7;
      float H=V.y-.35, X=V.x, mode=fract(seed*4.381);
      vec3 tint=mode<.37?vec3(.49,.71,.81):mode>.72?vec3(.92,.68,.38):vec3(.91,.5,.23);
      g*=.38+.48*smoothstep(0.,2.1,H);
      float b=abs(fract(X*.6)-.5);
      if(H<.74)g*=.28;
      if(mode>.49){
       if(H<1.67&&H>.26&&b<.42){
        vec2 u=vec2(X*5.,H*3.);float r=h1(floor(u));
        vec2 m=fract(u);
        if(m.y<.1)g=tint*.83;
        else if(m.x>.15&&m.y<.61+.33*r)g=mix(vec3(.13,.06,.025),tint,fract(r*32.))*(m.y>.31&&m.y<.53?1.02:.53);
        else g*=.18;
       }
      }else{
       if(b<.38&&H>.69&&H<.79||b<.032&&H<.72||H<.56&&b>.35)g=vec3(.033,.016,.009);
      }
      if(H>2.03&&b<.009)g*=.11;
      if(H>1.92&&H<2.13&&b<(2.2-H)*.55)g=H<1.985?tint*2.85:vec3(.035,.021,.016);
      if(H>2.43)g=tint*(.31+step(.91,fract(X*.35))*.91);
     }
     // cheap sky and lamp reflection
     vec3 rf=reflect(ray,n);float fres=.05+.8*pow(1.-clamp(v.z,0.,1.),4.);
     vec3 sky=mix(vec3(.05,.031,.017),vec3(.008,.012,.022),smoothstep(0.,.5,rf.y))*(.7+.6*vn(rf.xz*9.+floor(U.x)));
     if(m==10.)g=g*vec3(.62,.86,1.)+vec3(.006,.025,.058)*(1.+.5*vn(vec2(P.x+P.z,P.y)*.08))+sky*(fres+.32)*vec3(.5,.9,1.5);
     else g+=sky*(fres+(m==11.?.28:.1));
     glow=g;col=vec3(.012,.016,.022);
     vec3 fc=frame;if(m==22.)fc=vec3(.1);if(m==12.)fc=mix(vec3(.7,.7,.68),vec3(.2,.12,.08),step(.5,fract(seed*3.1)));
     col=mix(col,fc,isF);glow*=1.-isF*.93;spec=.5*(1.-isF);
    }
   }
   up*=.25;
  }
 }
 n=normalize(n+tx*bump.x+vec3(0,1,0)*bump.y);
 vec3 light=winterLight(P,n);
 // warm architectural up-lighting, brightest near its fitting, plus faint city glow
 float z=max(P.y,0.);vec3 u2=vec3(1.,.74,.47)*up*(1.25*exp(-z*.17)+.16)*(.72+.28*vn(vec2(P.x+P.z,z)*.45));
 if(abs(n.y)>.7)u2*=n.y<0.?1.2:.12;
 light+=u2+vec3(.036,.037,.047);if(m==5.&&n.y>.6)light+=vec3(.05,.056,.07);
 vec3 o=glow+col*light;o+=spec*light*pow(clamp(1.+dot(ray,n),0.,1.),3.)*.5;
 gl_FragColor=vec4(winterFog(o,P),1.);
}`});
function realBatch(){
 const O=packer('real');
 const lin=c=>{const k=realBatch.k||(realBatch.k=new Map());let v=k.get(c);if(!v){const f=x=>toHalf(Math.pow(x/255,2.2));k.set(c,v=[f(c>>16),f((c>>8)&255),f(c&255)])}return v};
 function quad(a,b,c,d,ua,uc,m,col,up=0,seed=.5,p=0,q=0){ // a,b,c,d ccw in game space [x,y,z]; uv corners
  const ex=b[0]-a[0],ey=b[1]-a[1],ez=b[2]-a[2],fx=d[0]-a[0],fy=d[1]-a[1],fz=d[2]-a[2];
  let x=ey*fz-ez*fy,y=ez*fx-ex*fz,z=ex*fy-ey*fx;const l=Math.sqrt(x*x+y*y+z*z)||1;x/=l;y/=l;z/=l;
  O.room();const small=Math.min(ex*ex+ey*ey+ez*ez,fx*fx+fy*fy+fz*fz)<(l>6?.03:.12);O.quadIdx(small&&m!==14&&m!==15,false);
  const C=lin(col),hm=toHalf(m),hs=toHalf(seed),hp=toHalf(p),hq=toHalf(q),hu=toHalf(up),nx=x*127,ny=z*127,nz=-y*127;
  for(let i=0;i<4;i++){const v=i===0?a:i===1?b:i===2?c:d,n=O.n++,n3=3*n,n4=4*n;
   O.P[n3]=v[0];O.P[n3+1]=v[2];O.P[n3+2]=-v[1];O.N[n4]=nx;O.N[n4+1]=ny;O.N[n4+2]=nz;O.U[2*n]=i===1||i===2?uc[0]:ua[0];O.U[2*n+1]=i>1?uc[1]:ua[1];
   O.A[n4]=hm;O.A[n4+1]=hs;O.A[n4+2]=hp;O.A[n4+3]=hq;O.C[n4]=C[0];O.C[n4+1]=C[1];O.C[n4+2]=C[2];O.C[n4+3]=hu}}
 // u to the right seen from outside, d outwards, z up
 function frame(x,y,tx,ty){ // tangent; outward = right of tangent rotated: (ty,-tx) chosen by caller
  const at=(u,d,z)=>[x+tx*u+ty*d,y+ty*u-tx*d,z];
  const F={at,up:0,
   W(u,z,w,h,m,col,d=0,o={}){const a=u-w/2,b=u+w/2;quad(at(a,d,z),at(b,d,z),at(b,d,z+h),at(a,d,z+h),o.uv?o.uv.slice(0,2):[a+(F.off||0),z],o.uv?o.uv.slice(2):[b+(F.off||0),z+h],m,col,(o.up??F.up)*.5,o.seed??.5,o.p||0,o.q||0)},
   B(u,d,z,w,t,h,m,col,o={}){const a=u-w/2,b=u+w/2,e=d,f=d+t,Z=z+h,up=o.up??F.up,s=o.seed??.5,k=F.off||0,p=o.p||0,q=o.q||0;
    quad(at(a,f,z),at(b,f,z),at(b,f,Z),at(a,f,Z),[a+k,z],[b+k,Z],m,col,up,s,p,q);
    quad(at(b,f,z),at(b,e,z),at(b,e,Z),at(b,f,Z),[0,z],[t,Z],m,col,up*.4,s,p,q);
    quad(at(a,e,z),at(a,f,z),at(a,f,Z),at(a,e,Z),[0,z],[t,Z],m,col,up*.4,s,p,q);
    if(o.back)quad(at(b,e,z),at(a,e,z),at(a,e,Z),at(b,e,Z),[a+k,z],[b+k,Z],m,col,up,s,p,q);
    const c=o.snow===false?[m,col]:[M_.SNOW,0xdde4ee];
    quad(at(a,f,Z),at(b,f,Z),at(b,e,Z),at(a,e,Z),[a,0],[b,t],c[0],c[1],0,s);
    if(z>.25)quad(at(a,e,z),at(b,e,z),at(b,f,z),at(a,f,z),[a,0],[b,t],m,col,up*.8,s)},
   win(u,z,w,h,m,col,seed,d=.04){const g=.31;if(F.smooth&&m===M_.ARCH)seed+=10;quad(at(u-w/2-g,d,z-g),at(u+w/2+g,d,z-g),at(u+w/2+g,d,z+h+g),at(u-w/2-g,d,z+h+g),[-g,-g],[w+g,h+g],m,col,F.up,seed,w,h)},
   sign(id,u,z,w,h,d,g=1.6){d+=.05;const r=realSigns.map[id];quad(at(u-w/2,d,z),at(u+w/2,d,z),at(u+w/2,d,z+h),at(u-w/2,d,z+h),[r[0],r[1]],[r[2],r[3]],M_.SIGN,0xffffff,0,.5,g,0)},
   col(u,d,z,r,h,m,c,n=realLow?8:14,o={}){for(let i=0;i<n;i++){const a=i*2*PI/n,b=(i+1)*2*PI/n,R=o.R??r;quad(at(u+r*cos(a),d+r*sin(a),z),at(u+r*cos(b),d+r*sin(b),z),at(u+R*cos(b),d+R*sin(b),z+h),at(u+R*cos(a),d+R*sin(a),z+h),[a*r,z],[b*r,z+h],m,c,o.up??F.up,.5)}}
  };return F}
 function finish(){return O.build(realMat)}
 return {quad,frame,finish,get size(){return O.n}}}
function realEdges(ring,hole){
 let p=[];for(let i=0;i<ring.length-2;i+=2){const n=p.length;if(!n||Math.hypot(ring[i]-p[n-1][0],ring[i+1]-p[n-1][1])>.15)p.push([ring[i],ring[i+1]])}
 for(let i=0;i<p.length&&p.length>4;i++){const a=p[(i+p.length-1)%p.length],b=p[i],c=p[(i+1)%p.length];
  const u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]],l=Math.hypot(...u)*Math.hypot(...v);if(Math.abs(u[0]*v[1]-u[1]*v[0])/l<.035&&u[0]*v[0]+u[1]*v[1]>0){p.splice(i,1);i--}}
 let s=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]}
 if((s<0)!==!!hole)p.reverse();
 return p.map((a,i)=>{const b=p[(i+1)%p.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]);return {a,b,L,tx:(b[0]-a[0])/L,ty:(b[1]-a[1])/L,x:(a[0]+b[0])/2,y:(a[1]+b[1])/2}})}
const rnd1=(a,b=0)=>townHash(a*7.13+b*3.7,b*11.9+a*1.31);
function realRoof(R,ring,holes,H,m=M_.SNOW,c=0xdfe5ee){
 const P=r=>{const v=[];for(let i=0;i<r.length-2;i+=2)v.push(new T.Vector2(r[i],r[i+1]));return v};let a=P(ring),hs=(holes||[]).map(P);
 if(T.ShapeUtils.area(a)<0)a.reverse();hs.forEach(h=>{if(T.ShapeUtils.area(h)>0)h.reverse()});const all=a.concat(...hs);
 for(const f of T.ShapeUtils.triangulateShape(a,hs)){const [p,q,r]=f.map(i=>[all[i].x,all[i].y,H]);R.quad(p,q,r,r,[0,0],[1,1],m,c)}}
const FR=(R,e,up=0)=>{const F=R.frame(e.x,e.y,e.tx,e.ty);F.up=up;F.smooth=1;F.off=(e.x+e.y)%50;return F};
const bays=(L,w)=>{const n=Math.max(1,Math.round(L/w));return {n,w:L/n}};
// ---------- WIUT, the 1912 brick building
const WB=0xb09a76,WT=0xbfaa86;
function gothicWall(R,e,H,o={}){
 const F=FR(R,e,o.up??.5);F.smooth=0;const L=e.L,rich=o.rich&&!realLow,sd=e.x*.37+e.y;
 F.W(0,0,L,H,M_.BRICK,WB);F.B(0,0,0,L,.2,1.05,M_.GRANITE,0x5f4742);
 F.B(0,0,H-.95,L,.2,.42,M_.FRIEZE,WT,{p:.42,q:H-.95});F.B(0,0,H-.5,L,.42,.2,M_.BRICK,WT);F.B(0,0,H-.28,L,.3,.62,M_.BRICK,WB);
 if(L<2.2)return F;
 for(const z of [4.95,9.05]){F.B(0,0,z,L,.24,.17,M_.BRICK,WT);F.B(0,0,z+.17,L,.13,.62,M_.FRIEZE,WT,{p:.62,q:z+.17});F.B(0,0,z+.79,L,.26,.13,M_.BRICK,WT)}
 const {n,w}=bays(L,o.bay||3.55);
 for(let i=0;i<n;i++){const u=-L/2+w*(i+.5),s=k=>rnd1(sd+i*3.1,k);
  if(!(o.door&&i===(n>>1))){F.win(u,1.65,1.36,2.75,M_.ARCH,WB,s(1))}
  if(w>2.5||n===1){F.win(u,6.05,1.5,2.42,M_.WINB,WB,s(2));F.win(u,10.15,1.5,1.72,M_.WINB,WB,s(3))}
  if(rich)for(const k of [-1,0,1])F.B(u+k*.46,.1,8.72-.1*abs(k),.2,.14,.3,M_.BRICK,WT,{snow:false})}
 for(let i=0;i<=n;i++){let u=-L/2+w*i;if(i===0)u+=.36;if(i===n)u-=.36;
  F.B(u,0,0,.98,.68,1.2,M_.GRANITE,0x5f4742);F.B(u,0,1.2,.8,.55,3.6,M_.BRICK,WB);F.B(u,0,4.8,.96,.66,.22,M_.BRICK,WT);
  F.B(u,0,5.02,.66,.42,3.95,M_.BRICK,WB);F.B(u,0,8.97,.8,.52,.2,M_.BRICK,WT);F.B(u,0,9.17,.54,.33,H-9.4,M_.BRICK,WB);
  F.B(u,-.12,H-.25,.72,.62,1.15,M_.BRICK,WB);F.B(u,-.2,H+.9,.9,.78,.17,M_.BRICK,WT);
  if(rich){F.B(u,.42,6.3,.3,.12,1.7,M_.BRICK,WT);F.B(u,.68,.02,.34,.3,.14,M_.METAL,0x222222,{snow:false});F.B(u,.72,.16,.24,.2,.05,M_.LIGHT,0xffb060,{snow:false,up:7})}}
 if(!realLow)for(const z of [H+.42,H+.86])F.B(0,-.1,z,L,.04,.045,M_.METAL,0x2a2a2c,{snow:false});
 return F}
function wiutMain(R,j,p){
 const E=realEdges(p),H=13.1;
 for(const e of E){
  const front=e.x>775&&e.L>15&&e.y>-765&&e.tx*.6-e.ty*.8>0;// placeholder, sharpened below
  const nx=e.ty,ny=-e.tx,street=nx*.806+ny*.59>.8;const mid=street&&e.L>18&&e.L<21;
  const F=gothicWall(R,e,mid?14.7:H,{rich:street||e.L<10,up:street?.62:.4,door:mid,bay:street?3.6:3.7});
  if(mid){ // Istiqbol entrance: brick porch with a pointed portal
   const D=2.3,W=5.6;F.B(0,0,0,W+.3,D,.95,M_.GRANITE,0x5f4742);F.B(0,0,.95,W,D-.1,5.35,M_.BRICK,WT,{up:.8});
   F.B(0,0,6.3,W+.35,D+.12,.24,M_.BRICK,WT);F.B(0,D-.45,6.5,W,.4,.85,M_.BRICK,WB);
   for(const s of [-1,1]){F.B(s*(W/2-.32),D-.55,0,1.15,1.1,1.2,M_.GRANITE,0x5f4742);F.B(s*(W/2-.32),D-.5,1.2,.95,.92,4.1,M_.BRICK,WB);F.B(s*(W/2-.32),D-.45,5.3,.76,.7,2.5,M_.BRICK,WB);F.B(s*(W/2-.32),D-.52,7.8,.95,.85,.2,M_.BRICK,WT);F.B(s*1.05,D-.4,7.3,.6,.4,.6,M_.BRICK,WB)}
   F.win(0,.95,2.3,4.6,M_.GOTHIC,WT,.4,D-.05);
   for(let k=0;k<5;k++)F.B(0,D,0,3.6,.34*(5-k),.95*(k+1)/5,M_.GRANITE,0x70504a);
   for(const s of [-1,1]){F.B(s*1.62,D+.35,2.7,.22,.22,.5,M_.LIGHT,0xffb566,{up:6,snow:false});F.B(s*1.62,D-.1,2.62,.12,.5,.08,M_.METAL,0x1d1d1f,{snow:false});
    const u=s*6.9;F.B(u,2.55,0,3.3,.5,.55,M_.GRANITE,0x5f4742);F.B(u,2.7,.55,3.05,.2,1.9,M_.FLAT,0x15171b);F.sign(s<0?'wiutEn':'wiutUz',u,.6,2.95,1.8,2.915,1.15)}
   for(const s of [-1,1]){F.B(s*9.45,-.1,14.4,.9,.9,1.9,M_.BRICK,WB);F.B(s*9.45,-.18,16.3,1.08,1.06,.2,M_.BRICK,WT)}
  }
  if(street&&!mid&&!realLow)for(let u=-e.L/2+2.4;u<e.L/2-1.5;u+=3.6)hedge(R,F,u,2.3,.95+.35*rnd1(u,e.x))
 }
 // clock turret on the corner of Istiqbol and Shahrisabz
 {const F=R.frame(819.6,-758.9,.19,.98);F.up=.75;const z0=0;
  F.B(0,-1,z0,2.7,2,1.2,M_.GRANITE,0x5f4742);F.B(0,-.95,1.2,2.4,1.85,11.6,M_.BRICK,WB);F.B(0,-1,4.8,2.65,2,.24,M_.BRICK,WT);F.B(0,-1,8.97,2.6,1.98,.22,M_.BRICK,WT);
  F.B(0,-.9,12.8,2.15,1.7,2.7,M_.BRICK,WB);F.B(0,-.98,15.5,2.4,1.9,.24,M_.BRICK,WT);F.B(0,-.75,15.74,1.6,1.4,.85,M_.BRICK,WB);F.B(0,-.6,16.59,1,1.05,.75,M_.BRICK,WB);F.B(0,-.66,17.34,1.15,1.2,.16,M_.BRICK,WT);
  F.sign('clock',0,13.45,1.5,1.5,.83,1.1);for(const z of [6.1,10.1]){F.B(0,.9,z,.28,.14,2,M_.BRICK,WT);for(const s of [-1,1])F.B(s*.62,.9,z+.25,.2,.12,1.5,M_.BRICK,WT)}}
 realRoof(R,p,null,H+.05)}
function hedge(R,F,u,d,r){const n=9;for(let k=0;k<4;k++){const a=k/4*PI/2,b=(k+1)/4*PI/2;F.col(u,d,r*(.12+1.02*sin(a)),r*cos(a)*1.08,r*1.02*(sin(b)-sin(a)),M_.HEDGE,0x33402c,n,{R:Math.max(.02,r*cos(b)*1.08),up:.2})}}
function lyceum(R,j,p){
 const cream=0xd9cda8,H=7.3;for(const e of realEdges(p)){const F=FR(R,e,.45),L=e.L;F.W(0,0,L,H,M_.PLASTER,cream);F.B(0,0,0,L,.12,.95,M_.GRANITE,0x6b534d);F.B(0,0,H-.7,L,.75,.8,M_.PLASTER,0xe2d5ab);
  if(L<1.2)continue;const {n,w}=bays(L,5.1);for(let i=0;i<n;i++){const u=-L/2+w*(i+.5),W=max(.8,w-.75);F.win(u,1.1,W,2,M_.WINM,0x5c4a3a,rnd1(e.x,i));F.win(u,4.35,W,1.95,M_.WINM,0x5c4a3a,rnd1(e.x,i+9))}
  if(L>5)for(let i=0;i<=n;i++)F.B(-L/2+w*i+(i?i===n?-.25:0:.25),0,.95,.5,.24,H-1.6,M_.PLASTER,cream);
  if(L>40&&e.ty*.77-e.tx*-.0>-2){const nx=e.ty,ny=-e.tx;if(nx*.77-ny*.64>.8){const u=4;F.B(u,0,0,7.5,2.6,4.1,M_.TILE,0xb8705a);F.B(u,0,4.1,8.3,3,.35,M_.PLASTER,0xe2d5ab);F.W(u,.1,5.4,3.3,M_.SHOP,0x443a30,2.62,{seed:.3,p:0,q:3.3});F.sign('lyceum',u,3.35,6.3,.8,2.68,1.7)}}}
 realRoof(R,p,null,H+.1);
 // white nine-storey slab above the podium
 const a=[743.4,-793],b=[758.6,-810.2],c=[724.6,-850.2],d=[709.4,-837],ring=[...b,...a,...d,...c,...b],HT=31;
 for(const e of realEdges(ring)){const F=FR(R,e,.16),L=e.L;F.W(0,H,L,HT-H,M_.STONE,0xd9dadb);const {n,w}=bays(L,L>30?5.3:4);
  for(let z=H+.95;z<HT-2.4;z+=3.12)for(let i=0;i<n;i++)F.win(-L/2+w*(i+.5),z,w-.55,1.62,M_.WINM,0xb9babb,rnd1(z,i+e.x));
  if(!realLow)for(let i=0;i<=n;i++)F.B(-L/2+w*i+(i?i===n?-.2:0:.2),0,H,.4,.22,HT-H,M_.STONE,0xe2e3e4,{snow:false});F.B(0,-.3,HT,L,.55,.85,M_.STONE,0xe2e3e4);
  const nx=e.ty,ny=-e.tx;if(L>30&&nx*.77-ny*.64>.8){F.B(L/2-2.2,.2,11,3.05,.25,16.4,M_.FLAT,0x0f5fb4);F.sign('banner',L/2-2.2,11.4,2.9,15.6,.49,.95);}}
 realRoof(R,ring,null,HT)}
function anorbank(R,j,p,H){
 let best;for(const e of realEdges(p)){const F=FR(R,e,.25),L=e.L;F.W(0,0,L,H,M_.DARK,0x222222);F.B(0,-.3,H-.15,L,.55,.45,M_.METAL,0x25282c);F.B(0,0,4.3,L,1.5,.42,M_.STONE,0xe6e6e2);F.W(0,.1,L,4.1,M_.SHOP,0x303030,.06,{seed:.42,p:.1,q:4.1});
  const s=(-e.ty)*1;const face=e.ty*(838-e.x)-e.tx*(-751-e.y);if(face>0&&(e.x-838)<75&&(!best||L>best.L))best=e}
 {const F=R.frame(898.5,-763,.1,-.995);F.sign('anor',0,H+.8,21,4.9,.1,2.7);for(const u of [-8,-3,3,8])F.B(u,-.3,H-.1,.14,.14,1.2,M_.METAL,0x222222)}
 realRoof(R,p,null,H+.02)}
function hampton(R,j,p,H){let best;
 for(const e of realEdges(p)){const F=FR(R,e,.6),L=e.L;F.W(0,0,L,H,M_.TILE,0xd3c9ab);F.W(0,0,L,4.6,M_.SHOP,0x33343a,.05,{seed:rnd1(e.x,5),p:0,q:4.5});F.B(0,0,4.5,L,.9,.45,M_.METAL,0x31353b);F.B(0,-.3,H,L,.5,1.5,M_.METAL,0x2b3440);if(L<3)continue;
  const {n,w}=bays(L,3.7);for(let i=0;i<n;i++){const u=-L/2+w*(i+.5);F.W(u,5.6,1.9,H-7,M_.METAL,0x39414b,.04);for(let z=5.8,k=0;z<H-2.6;z+=3.1,k++){F.win(u-.32,z,1.2,2.15,M_.WINM,0x39414b,rnd1(z+e.x,i),.07);F.W(u+.62,z,.62,2.15,M_.FLAT,rnd1(i+e.x,k)>.45?0xc98524:0x6d7580,.08)}}
  if(L>12&&(e.ty*.55-e.tx*-.83>0)&&(!best||L>best.L))best=e}
 for(const e of realEdges(p)){if(e.L>9&&e.ty*(845-e.x)-e.tx*(-760-e.y)>4){FR(R,e).sign('hampton',0,H-2.1,min(11,e.L*.7),min(11,e.L*.7)*.258,.32,3)}}
 realRoof(R,p,null,H+.02)}
function kfc(R,j,p,H){
 for(const e of realEdges(p)){const F=FR(R,e,.35),L=e.L;F.W(0,0,L,H-.4,M_.WOOD,0xa8602c);F.W(0,.1,L-.2,3.5,M_.SHOP,0x2a2a2a,.06,{seed:.5,p:.1,q:3.5});F.B(0,0,4.1,L,.5,2.7,M_.FLAT,0xc40a20,{up:1.2});F.B(0,0,3.6,L,1.4,.2,M_.METAL,0x25282c);F.B(0,-.2,H-1.2,L,.45,1.2,M_.METAL,0x3a3d42);if(L>6)F.sign('kfc',0,4.4,4.5,2.18,.56,2)}
 realRoof(R,p,null,H-.1);
 const F=R.frame(836,-715,.8,-.6);F.B(0,-.4,0,.8,.8,13.5,M_.METAL,0x9aa0a6);for(const s of [0,1]){const G=R.frame(836,-715,s?-.8:.8,s?.6:-.6);G.B(0,-.35,12.6,3.6,.7,3.3,M_.FLAT,0xc40a20,{up:.8});G.sign('kfc',0,13.2,3.3,1.7,.4,2.4)}}
const SP=(px,py)=>[720.9+(px-1112)/4.458,-706.4-(py-130)/4.458]; // campus plan pixels -> game metres
function atbBuilding(R,j,p){ // Amir Temur Building: white, slim tall windows, columned portico
 const H=13.6,c=0xeceef0,E=realEdges(p);
 for(const e of E){const F=FR(R,e,.62),L=e.L;F.W(0,0,L,H,M_.STONE,c);F.B(0,0,0,L,.18,1,M_.GRANITE,0x8a5f55);F.B(0,0,H-1.5,L,.35,.28,M_.PLASTER,c);F.B(0,0,H-.4,L,.8,.36,M_.PLASTER,c);F.B(0,-.2,H-.05,L,.5,.55,M_.PLASTER,c);
  const nx=e.ty,ny=-e.tx,east=nx>.8&&L>10&&L<13,south=ny<-.8&&L>15;if(L<2.2)continue;
  const {n,w}=bays(L,2.35);for(let i=0;i<n;i++){const u=-L/2+w*(i+.5);if((east||south)&&abs(u)<5.6)continue;F.win(u,1.7,1.22,6.1,M_.WINM,0xdfe2e4,rnd1(e.x,i)*.8);F.win(u,9.1,1.1,1.25,M_.WINM,0xdfe2e4,rnd1(e.y,i))}
  if(!realLow)for(let i=0;i<=n;i++){const u=-L/2+w*i;if((east||south)&&abs(u)<5.6)continue;F.B(max(-L/2+.2,min(L/2-.2,u)),0,1,.34,.2,H-2.4,M_.PLASTER,0xf3f4f5,{snow:false})}
  if(east||south){const D=4.2,W=11.6;F.W(0,.9,W-.6,H-1.4,M_.DARK,0x3a2a22,.3);
   for(let k=0;k<6;k++)F.B(0,0,0,W+2.2,D+.34*(6-k)+.3,.95*(k+1)/6,M_.GRANITE,0x7d4f46);
   for(const s of [-1,1])for(const q of [.94,.62]){F.col(s*W/2*q,D-.6,.95,.36,H-1.2,M_.PLASTER,0xf4f5f6);F.B(s*W/2*q,D-1,.9,.95,.85,.4,M_.PLASTER,0xf4f5f6)}
   F.B(0,0,H-.25,W+.6,D,2.6,M_.PLASTER,0xf1f3f5);F.B(0,0,H+.2,W+1.2,D+.25,.25,M_.PLASTER,0xf6f7f8);F.B(0,0,H+2.3,W+1.3,D+.3,.3,M_.PLASTER,0xf6f7f8);
   const N=16;for(let k=0;k<N;k++){const f=t=>1.7*Math.pow(sin(PI*t),.8),u0=-W*.42+W*.84*k/N,u1=-W*.42+W*.84*(k+1)/N,z=H+2.6;R.quad(F.at(u0,D+.05,z),F.at(u1,D+.05,z),F.at(u1,D+.05,z+f((k+1)/N)),F.at(u0,D+.05,z+f(k/N)),[u0,z],[u1,z+1],M_.PLASTER,0xf1f3f5,.6);R.quad(F.at(u0,D+.05,z+f(k/N)),F.at(u1,D+.05,z+f((k+1)/N)),F.at(u1,D-1.2,z+f((k+1)/N)),F.at(u0,D-1.2,z+f(k/N)),[0,0],[1,1],M_.SNOW,0xe4eaf2)}
   F.sign('wiutGold',0,H+.75,6.4,1.5,D+.06,1.5);for(const s of [-1,1])F.B(s*3.2,D+.1,.96,.4,.3,.1,M_.LIGHT,0xffc88a,{up:7,snow:false});
   if(east){const G=F;const u=9.6,d=3.2;G.B(u,d,0,1.25,1.25,2.5,M_.FLAT,0xb80f18,{back:1,up:1});G.B(u,d-.08,2.5,1.4,1.4,.22,M_.FLAT,0xc4141e,{back:1,up:1});for(const [dd] of [[1.28]])G.W(u,.45,.95,1.75,M_.SHOP,0xb80f18,d+dd,{seed:.4,p:.45,q:1.75})}}}
 realRoof(R,p,null,H+.05);roofName(R,p,'atb',H,9)}
function shbBuilding(R,j,p){ // Shahrisabz Building: beige stone, dark granite frames, blue glass
 const H=20.6,c=0xd3c6ad,k=0x35383e;let done=0;
 for(const e of realEdges(p)){const F=FR(R,e,.4),L=e.L;F.W(0,0,L,H,M_.STONE,c);F.B(0,0,0,L,.14,4.15,M_.GRANITE,k);F.B(0,0,4.1,L,.3,.3,M_.GRANITE,k);F.B(0,0,H-.55,L,.55,.6,M_.GRANITE,k);F.B(0,0,H-1.35,L,.22,.35,M_.GRANITE,k);if(L<4)continue;
  const main=(-e.tx*0+-(-e.tx))*0+(e.ty*-.35+-e.tx*.94)>.8,{n,w}=bays(L,4.5),mid=n>>1;
  for(let i=0;i<n;i++){const u=-L/2+w*(i+.5),W=i%2?1.05:min(3,w-1.2);F.W(u,.45,w-.7,3.2,M_.SHOP,0x20252e,.16,{seed:rnd1(e.x,i),p:.45,q:3.2});for(let f=0;f<4;f++){const z=5.3+f*3.55;if(i%2)for(const s of [-1,1])F.win(u+s*.9,z,1.05,2.1,M_.WINM,0x2f5f8f,rnd1(z+e.x,i+s));else F.win(u,z,W,2.1,M_.WINM,0x2f5f8f,rnd1(z+e.x,i))}}
  if(L>20){const PW=min(11,L*.42),u=main?0:-L*.1;for(const s of [-1,1])F.B(u+s*PW/2,0,0,1.1,.75,H+1.6,M_.GRANITE,k,{snow:false});F.B(u,0,H-1.6,PW+1.1,.8,3.3,M_.GRANITE,k);F.sign('shbName',u,H-1.1,PW*.96,2,.82,1.5);F.B(u,0,3.9,PW,2.6,.4,M_.METAL,0x2a2d32);
   const v=-L/2+w*1;F.B(v-w*.95,0,4.2,.8,.6,11.4,M_.GRANITE,k,{snow:false});F.B(v+w*.8,0,4.2,.8,.6,11.4,M_.GRANITE,k,{snow:false});F.B(v-.3,0,15.2,w*1.95,.6,.8,M_.GRANITE,k)}}
 realRoof(R,p,null,H+.05);roofName(R,p,'shb',H+.4,8)}
function lrcBuilding(R,j,p){const H=10.2,c=0xd9cfb4;for(const e of realEdges(p)){const F=FR(R,e,.5),L=e.L;F.W(0,0,L,H,M_.PLASTER,c);F.B(0,0,0,L,.16,1,M_.GRANITE,0x6b534d);F.B(0,0,5.1,L,.2,.25,M_.PLASTER,0xeae2cc);F.B(0,0,H-.4,L,.7,.35,M_.PLASTER,0xeae2cc);F.B(0,-.2,H-.05,L,.5,.6,M_.PLASTER,0xeae2cc);const {n,w}=bays(L,3);for(let i=0;i<n;i++){const u=-L/2+w*(i+.5);F.win(u,1.6,1.9,2.4,M_.WIN,c,rnd1(e.x,i)*.6+.4);F.win(u,6.1,1.9,2.3,M_.WIN,c,rnd1(e.y,i)*.6+.4)}for(let i=0;i<=n;i++)F.B(max(-L/2+.25,min(L/2-.25,-L/2+w*i)),0,1,.45,.24,H-1.5,M_.PLASTER,0xeae2cc,{snow:false})}
 realRoof(R,p,null,H+.02);roofName(R,p,'lrc',H,9)}
function sportHall(R,j,p){const H=11.6,c=0xe4e2da;for(const e of realEdges(p)){const F=FR(R,e,.5),L=e.L;F.W(0,0,L,H,M_.STONE,c);F.B(0,0,0,L,.2,1.1,M_.GRANITE,0x74706b);F.B(0,0,H-1.7,L,.3,.3,M_.STONE,c);F.B(0,0,H-.4,L,.85,.36,M_.STONE,c);F.B(0,-.2,H-.05,L,.5,.7,M_.STONE,c);const {n,w}=bays(L,4.4),front=L>50&&-e.tx<-.8*0&&(e.ty*.4+-e.tx*-.9)*-1<0;
  for(let i=0;i<n;i++){const u=-L/2+w*(i+.5);F.win(u,1.8,2.1,4.4,M_.WINM,0xd5d6d3,rnd1(e.x,i)*.5+.5);F.win(u,7.3,2.1,1.7,M_.WINM,0xd5d6d3,rnd1(e.y,i))}for(let i=0;i<=n;i++)F.B(max(-L/2+.35,min(L/2-.35,-L/2+w*i)),0,1.1,.7,.4,H-2.8,M_.STONE,0xeeece4,{snow:false});
  if(L>50&&-e.tx<0){const W=12;F.B(0,0,0,W+2,5,.6,M_.GRANITE,0x7d4f46);for(let k=-2;k<=2;k++)F.col(k*2.7,4.1,.6,.32,6.1,M_.STONE,0xf0eee8);F.B(0,0,6.7,W+.8,4.8,1.5,M_.STONE,0xf0eee8);F.W(0,.6,W-2,5.6,M_.SHOP,0x333333,.3,{seed:.6,p:.6,q:5.6});F.sign('sportHall',0,6.95,9.6,1.05,4.86,1.6)}}
 realRoof(R,p,null,H+.02);roofName(R,p,'sport',H,19)}
// lit letters standing on the roof, readable from the south-east and from the opposite side
function roofName(R,p,id,H,W,off=0){let x=0,y=0,n=p.length/2-1,L=0,tx=1,ty=0;for(let i=0;i<n;i++){x+=p[2*i]/n;y+=p[2*i+1]/n;const a=p[2*i+2]-p[2*i],b=p[2*i+3]-p[2*i+1],l=Math.hypot(a,b);if(l>L){L=l;tx=a/l;ty=b/l}}
 if(ty*-.2+ -tx*-.98<0){tx=-tx;ty=-ty}const r=realSigns.map[id],asp=(r[2]-r[0])/(r[3]-r[1]),h=W/asp;for(const s of [1,-1]){const F=R.frame(x,y,tx*s,ty*s);F.sign(id,0,H+.75+off,W,h,.02,2.5);if(s>0){F.B(0,-.12,H,W+.6,.1,.12,M_.METAL,0x22262b,{snow:false,back:1});for(let u=-W/2+.4;u<=W/2;u+=max(1.6,W/6))F.B(u,-.1,H,.09,.09,.95+h*.5+off,M_.METAL,0x22262b,{back:1,snow:false})}}}
/* fence: the red contour of the plan, one closed line with two car gates */
const fenceBrick=[[[1562,388],[1545,430],[1480,490],[1386,577]],[[1344,625],[1280,710],[1200,795],[1160,833],[1134,832]]],
fenceSteel=[[[1090,820],[1070,825],[1062,790],[1010,715],[958,640],[915,640],[838,653]],[[668,703],[600,730],[450,790],[330,830],[310,812]],[[262,777],[240,735],[122,385],[100,330],[110,232],[175,205],[235,188],[305,188],[307,262],[322,288],[378,288],[470,253],[580,211],[600,206],[700,168],[780,155],[830,158],[880,178],[925,184],[1000,160],[1120,105],[1180,62],[1235,10],[1285,4]]];
const REALWALL=-7;
{const gone=e=>e.type===0&&e.lot===3080;for(const [k,l] of structs)if(l.some(gone))structs.set(k,l.filter(e=>!gone(e)));
 const w=(a,b,h=2.3)=>wall(...a,...b,h,0,0,.5,0,REALWALL);
 for(const line of [...fenceBrick,...fenceSteel])for(let i=1;i<line.length;i++)w(SP(...line[i-1]),SP(...line[i]));
 w(SP(310,812),SP(262,777)); // closed service gate on the west lane
 for(const [a,b] of [[[672,673],[707,660]],[[707,660],[717,689]],[[717,689],[682,702]],[[682,702],[672,673]],[[800,628],[824,619]],[[824,619],[835,649]],[[835,649],[810,658]],[[810,658],[800,628]]])w(SP(...a),SP(...b),4)}
// campus drives, so the car keeps its grip inside
const campusWays=[[5.5,[[740,768],[742,690],[737,620],[722,562]]],[5,[[722,562],[800,541],[880,520],[950,492],[1010,470],[1090,440],[1190,422],[1215,407]]],[5,[[722,562],[692,505],[662,462]]],[4.6,[[692,505],[640,490],[452,556]]],[4.6,[[340,332],[395,430],[452,556],[492,716],[600,690],[690,664],[737,640]]],[5.5,[[1412,640],[1364,600],[1300,548],[1239,470],[1215,407]]]];
{const i=2185;const old=ways[i];for(const [k,l] of cells)cells.set(k,l.filter(e=>e.roadId!==i));
 const put=(id,wd,pts)=>{for(let q=1;q<pts.length;q++){const [x,y]=pts[q-1],[X,Y]=pts[q],dx=X-x,dy=Y-y,d=Math.hypot(dx,dy);if(d)indexEdge(cells,{x,y,X,Y,w:wd,dx,dy,d,name:'Кампус WIUT',level:0,grade:0,lanes:1,one:0,roadId:id},x,y,X,Y,wd/2+9)}};
 for(const [wd0,pts] of campusWays){const wd=Math.max(wd0,4.6),v=pts.map(q=>SP(...q));ways.push([wd,'Кампус WIUT',v.flat(),0,0,1,0]);put(ways.length-1,wd,v)}
 const v=[[1215,407],[1208,391],[1143,228]].map(q=>SP(...q));old[0]=4.95;put(i,4.95,v);old[2]=v.flat()}
const campusLamps=[[722,540],[800,522],[880,503],[1010,452],[1100,425],[1235,455],[1320,545],[668,488],[560,540],[440,470],[410,420],[470,640],[560,722],[700,640]].map(q=>SP(...q));
for(const [x,y] of [...campusLamps])collectAt(lampGrid,x,y,new T.Vector4(x,3.6,-y,.45));
for(const q of [[795,290],[978,475],[935,255],[1010,315]]){const [x,y]=SP(...q);collectAt(lampGrid,x,y,new T.Vector4(x,8.6,-y,.05))}
function polyFence(R,line,brick){
 for(let i=1;i<line.length;i++){const a=SP(...line[i-1]),b=SP(...line[i]),L=Math.hypot(b[0]-a[0],b[1]-a[1]);let tx=(b[0]-a[0])/L,ty=(b[1]-a[1])/L;const n=Math.max(1,Math.round(L/(brick?4.1:3))),w=L/n;
  for(let k=0;k<=n;k++){if(k===n&&i<line.length-1)continue;const t=k*w,x=a[0]+tx*t,y=a[1]+ty*t,G=R.frame(x,y,tx,ty);G.up=brick?.55:.25;G.off=t;
   if(brick){G.B(0,-.36,0,.72,.72,.5,M_.GRANITE,0x6a4a42,{back:1});G.B(0,-.32,.5,.64,.64,1.85,M_.BRICK,0xae9871,{back:1});G.B(0,-.44,2.35,.88,.88,.2,M_.METAL,0x5a4d44,{back:1});G.col(0,0,2.55,.5,.3,M_.SNOW,0xe9eef6,4,{R:.05})}
   else{G.B(0,-.06,0,.12,.12,2.35,M_.METAL,0x2c3a38,{back:1});G.B(0,-.09,2.35,.18,.18,.06,M_.METAL,0x2c3a38,{back:1})}
   if(k===n)continue;const H=R.frame(x+tx*w/2,y+ty*w/2,tx,ty);H.up=G.up;H.off=t;const S=brick?.6:.1;
   H.B(0,-.2,0,w-S,.4,.35,brick?M_.GRANITE:M_.PANEL,brick?0x6a4a42:0xa39a8c,{back:1,p:9,q:9});if(brick)H.B(0,-.17,.35,w-S,.34,.6,M_.BRICK,0xae9871,{back:1});
   const z0=brick?1.08:.6;for(const z of [z0,1.98])H.B(0,-.02,z,w-S,.05,.06,M_.METAL,brick?0x18191b:0x2c3a38,{back:1,snow:z>1.5});
   const m=realLow?6:Math.round(w/.2);for(let q=0;q<m;q++)H.B((w-S-.1)*((q+.5)/m-.5),-.015,z0-.1,.032,.032,2.2-z0,M_.METAL,brick?0x18191b:0x2c3a38,{back:1,snow:false})}}}
function barrier(R,a,b){ // raised boom gate
 const A=SP(...a),B=SP(...b),L=Math.hypot(B[0]-A[0],B[1]-A[1]),tx=(B[0]-A[0])/L,ty=(B[1]-A[1])/L;for(const [q,s] of [[A,1],[B,-1]]){const F=R.frame(...q,tx*s,ty*s);F.up=.6;F.B(.7,-.18,0,.36,.36,1.1,M_.FLAT,0xd9822b,{back:1});for(let k=0;k<8;k++){const z=1.05+k*.5,u=.7+k*.07;F.B(u,-.06,z,.12,.1,.5,M_.FLAT,k%2?0xe8e8e8:0xc01818,{back:1,snow:false,up:1})}F.B(1.25,-.06,4.95,.14,.12,.12,M_.LIGHT,0xff3020,{back:1,up:3,snow:false})}}
function campusFir(R,x,y,h){prop32(x,y,.19,0,0,'tree');const G=R.frame(x,y,1,0);G.up=.12;G.col(0,0,0,.16,1.1,M_.WOOD,0x4a3524,6);const n=realLow?4:7;for(let k=0;k<n;k++){const t=k/n,r=(1-t)*h*.21+.22;G.col(0,0,.8+t*(h-1),r,h/n*1.55,M_.HEDGE,0x24382c,realLow?7:11,{R:.05})}}
function campusLamp(R,x,y){prop32(x,y,.107,0,0,'pole');const G=R.frame(x,y,1,0);G.col(0,0,0,.07,3.1,M_.METAL,0x202326,6);G.col(0,0,3.1,.22,.22,M_.LIGHT,0xffe0b0,10,{R:.27,up:5});G.col(0,0,3.32,.27,.2,M_.LIGHT,0xffe0b0,10,{R:.08,up:5})}
function bench(R,x,y,a){prop32(x,y,.34,1.6,a,'bench');const G=R.frame(x,y,cos(a),sin(a));G.up=.5;for(const s of [-1,1])G.B(s*.8,-.25,0,.08,.5,.45,M_.METAL,0x222222,{back:1});for(let k=0;k<4;k++)G.B(0,-.25+k*.13,.45,2,.11,.05,M_.WOOD,0xb0622c,{back:1});for(let k=0;k<3;k++)G.B(0,-.3,.62+k*.14,2,.05,.1,M_.WOOD,0xb0622c,{back:1,snow:false})}
function wiutGrounds(R){
 for(const [x,y,ux,uy,r] of parkSpots){const F=R.frame(x,y,ux,uy);R.quad(F.at(1.4,2.6,.04),F.at(1.5,2.6,.04),F.at(1.5,-2.4,.04),F.at(1.4,-2.4,.04),[0,0],[1,1],M_.FLAT,0xd8d8d4)}
 for(const l of fenceBrick)polyFence(R,l,true);for(const l of fenceSteel)polyFence(R,l,false);polyFence(R,[[310,812],[262,777]],false);
 barrier(R,[1386,577],[1344,625]);barrier(R,[717,689],[803,658]);
 // enquiry office: white pavilion, long blue-edged canopy over the drive
 {const a=SP(677,688),b=SP(830,634),L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,ty=(b[1]-a[1])/L,cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2;
  for(const s of [1,-1]){const F=R.frame(cx,cy,tx*s,ty*s);F.up=.6;for(const [u,w] of [[-(L/2-4.2)*s,8.4],[(L/2-3)*s,6]]){F.W(u,0,w,4,M_.PLASTER,0xe8e6e0,3.35);F.B(u,3.35,0,w,.1,.6,M_.GRANITE,0x6d6a68);F.win(u-w*.22,.7,1.5,2.4,M_.WINM,0x39414b,.9,3.4);F.win(u+w*.22,.2,1.4,2.9,M_.WINM,0x39414b,.8,3.4)}
   F.B(0,0,4,L+1.6,4.3,1,M_.METAL,0xaeb6bd);F.W(0,4.25,L+1.5,.4,M_.LIGHT,0x3f8ce0,4.33,{up:1.3});if(s>0)F.sign('enquiry',-L/2+7,4.95,9,1,4.1,2);F.B(-(L/2-10.5)*s,2.6,0,.18,.18,4,M_.METAL,0x4a5057,{back:1});F.B((L/2-8)*s,2.6,0,.18,.18,4,M_.METAL,0x4a5057,{back:1})
   for(let u=-L/2+11;u<L/2-7;u+=4)F.B(u*s,1.5,3.9,.9,.3,.08,M_.LIGHT,0xfff0d8,{up:6,snow:false})}
  for(const s of [1,-1])for(const u of [[-L/2,1],[-L/2+8.4,-1],[L/2-6,1],[L/2,-1]]){const F=R.frame(cx+tx*u[0],cy+ty*u[0],ty*-u[1]*-1,-tx*-u[1]*-1);if(s>0){F.up=.4;R.quad(F.at(-3.4,0,0),F.at(3.4,0,0),F.at(3.4,0,4),F.at(-3.4,0,4),[0,0],[6.8,4],M_.PLASTER,0xe0ded8,.4)}}}
 // pitches
 const field=(c,dir,len,wid,type)=>{const o=SP(...c),l=Math.hypot(...dir),tx=dir[0]/l,ty=-dir[1]/l,F=R.frame(o[0],o[1],tx,ty);R.quad(F.at(-len/2,wid/2,.05),F.at(len/2,wid/2,.05),F.at(len/2,-wid/2,.05),F.at(-len/2,-wid/2,.05),[0,0],[len,wid],27,type?0x2f5fae:0x2f7a3c,0,type?1:0,len,wid);return F};
 {const F=field([888,385],[80,203],48,22.5,0);for(const s of [-1,1]){const G=R.frame(...F.at(s*23.6,0,0).slice(0,2),-F.at(0,1,0)[0]+F.at(0,0,0)[0],-F.at(0,1,0)[1]+F.at(0,0,0)[1]);G.up=.8;for(const u of [-1.5,1.5])G.B(u,-.05,0,.1,.1,2,M_.FLAT,0xf0f0f0,{back:1});G.B(0,-.05,1.95,3.1,.1,.1,M_.FLAT,0xf0f0f0,{back:1})}
  const net=(u0,d0,u1,d1)=>{const a=F.at(u0,d0,0),b=F.at(u1,d1,0),L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/4);const G=R.frame((a[0]+b[0])/2,(a[1]+b[1])/2,(b[0]-a[0])/L,(b[1]-a[1])/L);for(let i=0;i<=n;i++)G.B(L*(i/n-.5),-.04,0,.08,.08,4,M_.METAL,0x2d6b46,{back:1});for(const z of [.05,1.3,2.6,3.95])G.B(0,-.02,z,L,.04,.04,M_.METAL,0x2d6b46,{back:1,snow:false});if(!realLow)for(let u=-L/2;u<L/2;u+=.5)G.B(u,-.01,0,.015,.015,3.95,M_.METAL,0x2d6b46,{back:1,snow:false})};
  net(-25,-12.2,25,-12.2);net(-25,12.2,-6,12.2);net(-1,12.2,25,12.2);net(25,-12.2,25,12.2);net(-25,-12.2,-25,12.2)}
 {const F=field([1040,360],[37,98],23.5,14,1);for(const s of [-1,1]){const q=F.at(s*11.2,0,0),G=R.frame(q[0],q[1],0,1);G.B(0,-.08,0,.16,.16,3,M_.METAL,0x23262b,{back:1});const K=R.frame(...F.at(s*10.3,0,0).slice(0,2),(F.at(0,1,0)[0]-F.at(0,0,0)[0])*s,(F.at(0,1,0)[1]-F.at(0,0,0)[1])*s);K.up=1;K.B(0,-.05,2.9,1.8,.06,1.05,M_.FLAT,0xf2f2f2,{back:1})}}
 for(const q of [[795,290],[978,475],[935,255],[1010,315]]){const [x,y]=SP(...q),G=R.frame(x,y,1,0);G.col(0,0,0,.13,8.6,M_.METAL,0x868d93,7,{R:.08});G.B(0,-.3,8.6,1.5,.5,.35,M_.LIGHT,0xf4f7ff,{back:1,up:7,snow:false})}
 // round garden, paths, lamps, planting
 const C=SP(1345,450),D=(a,b,w)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),F=R.frame((a[0]+b[0])/2,(a[1]+b[1])/2,(b[0]-a[0])/l,(b[1]-a[1])/l);R.quad(F.at(-l/2,w/2,.045),F.at(l/2,w/2,.045),F.at(l/2,-w/2,.045),F.at(-l/2,-w/2,.045),[0,0],[l,w],M_.PAVE,0x958a7e)};
 for(const a of [1.45,.05,-1.0,-2.0,-3.05,2.5])D([C[0]+3*cos(a),C[1]+3*sin(a)],[C[0]+19*cos(a),C[1]+19*sin(a)],2.1);
 for(let i=0;i<28;i++){const a=i*PI/14,b=(i+1)*PI/14;R.quad([C[0]+4.6*cos(a),C[1]+4.6*sin(a),.055],[C[0]+4.6*cos(b),C[1]+4.6*sin(b),.055],[C[0],C[1],.055],[C[0],C[1],.055],[a*4,0],[b*4,4.6],M_.PAVE,0xa0958a);R.quad([C[0]+21*cos(b),C[1]+21*sin(b),.05],[C[0]+21*cos(a),C[1]+21*sin(a),.05],[C[0]+19.2*cos(a),C[1]+19.2*sin(a),.05],[C[0]+19.2*cos(b),C[1]+19.2*sin(b),.05],[a*20,0],[b*20,1.8],M_.PAVE,0x958a7e)}
 {const F=R.frame(C[0],C[1],1,0);F.up=.5;F.col(0,0,0,1.9,.55,M_.GRANITE,0x7a5a4e,18);F.col(0,0,.55,1.7,.1,M_.SNOW,0xe9eef6,18,{R:.1});hedge(R,F,0,0,1)}
 for(let i=0;i<6;i++){const a=i*PI/3+.55;campusLamp(R,C[0]+8*cos(a),C[1]+8*sin(a));bench(R,C[0]+6.3*cos(a+.35),C[1]+6.3*sin(a+.35),a+.35+PI/2)}
 for(const [x,y] of campusLamps)campusLamp(R,x,y);
 const put=(px,py,h)=>{const [x,y]=SP(px,py);if(street(x,y).beyond<1.3||(structs.get(keyCell(x,y))||[]).some(e=>closest(x,y,e)[0]<1.6))return;campusFir(R,x,y,h)};
 for(const [a,b,n] of [[[480,745],[655,690],13],[[1345,665],[1190,792],13],[[1275,690],[1175,785],7],[[1230,395],[1270,360],3],[[1100,470],[1190,470],4],[[1105,530],[1205,530],4],[[425,405],[485,500],6],[[840,560],[915,610],4],[[985,300],[1000,440],6],[[1110,300],[1120,420],5],[[1280,520],[1300,400],5],[[1400,400],[1425,500],5],[[1330,525],[1390,540],3]])for(let i=0;i<n;i++)put(a[0]+(b[0]-a[0])*i/max(1,n-1),a[1]+(b[1]-a[1])*i/max(1,n-1),5+4*rnd1(a[0]+i,b[1]));
 for(let i=0;i<26;i++)put(490+220*rnd1(i,3),540+110*rnd1(i,8),4+4*rnd1(i,5));for(let i=0;i<14;i++)put(710+130*rnd1(i,13),400+110*rnd1(i,18),4+4*rnd1(i,15));
 // winter garland arches along the main alley (seen on the university's night photos)
 const A=SP(722,562),B=SP(664,466);for(let k=0;k<6;k++){const t=.12+k*.15,x=A[0]+(B[0]-A[0])*t,y=A[1]+(B[1]-A[1])*t,l=Math.hypot(B[0]-A[0],B[1]-A[1]),ax=(B[0]-A[0])/l,ay=(B[1]-A[1])/l,F=R.frame(x,y,-ay,ax);for(let q=0;q<14;q++){const f=g=>[3.1*cos(PI*g/14),3.9*sin(PI*g/14)],m=f(q+.5);F.B(m[0],-.05,m[1],.13,.13,.13,M_.LIGHT,0xffc070,{up:5,back:1,snow:false})}}
}
const parkSpots=[];
{for(const l of cells.values())for(const e of l)if((e.roadId===607||e.roadId===778)&&max(e.x,e.X)>SP(326,0)[0]&&min(e.x,e.X)<SP(1100,0)[0]){e.w=9;e.one=1;e.lanes=2;e.wide=1}
 const A=SP(332,901),B=SP(934,705),L=Math.hypot(B[0]-A[0],B[1]-A[1]),tx=(B[0]-A[0])/L,ty=(B[1]-A[1])/L;
 const row=(t0,t1)=>{for(let t=t0;t<t1;t+=2.9){const x=A[0]+tx*t-ty*7.5,y=A[1]+ty*t+tx*7.5,r=rnd1(t,3);parkSpots.push([x,y,tx,ty,r<.72?r:-1])}};row(12,66);row(107,130);
 for(const t of [20,55,90,122]){const x=A[0]+tx*t+ty*6,y=A[1]+ty*t-tx*6;collectAt(lampGrid,x,y,new T.Vector4(x,7,-y,1));wall(x-.1,y,x+.1,y,7,2)}}
{const [ax,ay]=SP(100,1000),[bx,by]=SP(1600,0);for(const [k,l] of curbMap)curbMap.set(k,l.filter(([u,v,U,V])=>{const x=(u+U)/2,y=(v+V)/2;return x<ax||x>bx||y<ay||y>by||street(x,y).beyond>-.45}))}

park30?.(parkSpots);
const models=new Map([[16022,()=>{}],[87,wiutMain],[88,lrcBuilding],[3028,lyceum],[3062,atbBuilding],[1668,shbBuilding],[3079,sportHall],[3080,()=>{}],[100,anorbank],[9922,hampton],[5046,kfc]]);
const extra=new Map(),put=(x,y,fn)=>collectAt(extra,x,y,fn);
put(...SP(1050,470),wiutGrounds);
// C-1. The same lot boundaries are used by rendering, collision and the minimap.
const M=M_,iron=0x242b33,brz=0xc89764,ivory=0xe1d9c8,ice=0xe4eff9;
function strip(F,x,z,w,d,c=0xffd398,h=.055,p=2.8){
 F.W(x,z,w,h,M.LIGHT,c,d,{up:p})
}
function rail(F,u,d,z,L){
 F.B(u,d,z+.92,L,.086,.073,M.METAL,brz,{back:1,snow:false});
 F.W(u,z+.23,L,.048,M.METAL,iron,d+.04);
 const n=Math.ceil(L/.4);
 for(let i=0;i<=n;i++)F.W(u+L*(i/n-.5),z,.035,.94,M.METAL,iron,d+.05)
}
function pot(R,F,u,d){
 {let [x,y]=F.at(u,d,0);prop32(x,y,.515,0,0,'planter')}
 F.B(u,d-.41,.09,1.05,.85,.52,M.GRANITE,0x645248,{back:1});
 F.B(u,d-.46,.57,1.16,.94,.094,M.GOLD,brz,{back:1});
 let [x,y]=F.at(u,d,.65);const G=R.frame(x,y,1,0);
 G.col(0,0,.62,.43,.51,M.HEDGE,0x285544,9,{R:.32});
 G.col(0,0,1.13,.32,.24,M.SNOW,ice,9,{R:.04})
}
function shopBay(R,F,id,u,w,k){
 const coffee=['buzz','bonte','saod','chef','wok','kid','bell','bob'].includes(id);
 const red=id==='fried'||id==='apex',accent=red?0xaf1726:id==='bell'?0x086342:id==='aqua'?0x155e60:coffee?0x60422d:iron;
 F.B(u,0,.01,w,1.6,.22,M.GRANITE,0x807b77,{snow:false});
 F.B(u,.07,.22,w,.1,4.2,coffee?M.WOOD:M.METAL,accent);
 F.W(u,.35,w-.74,2.74,M.SHOP,iron,.19,{p:.35,q:2.74,seed:.1207+k*.29});
 let x=u+w*(k%2?-.19:.18);
 for(let a of [-1,1]){
 F.B(u+a*(w-.4)/2,.16,.23,.37,.33,4.18,red?M.FLAT:M.STONE,red?ivory:accent);
 strip(F,u+a*(w-.4)/2,.63,.044,.51,0xffd5a9,2.07);
 F.B(x+a*.88,.205,.22,.112,.18,2.65,M.METAL,iron);
 F.B(x+a*.1,.21,1,.03,.11,.71,M.GOLD,brz,{snow:false});
 }
 F.B(x,.21,2.8,1.9,.13,.115,M.METAL,iron);
 F.B(u,.13,3.07,w-.18,.53,1.31,M.METAL,accent);
 F.sign(id,u,3.111,min(w*.82,id==='fried'?4.1:5.58),1.2,.66,1.31);
 if(coffee||red){
 const n=Math.ceil(w/.39),t=(w-.5)/n;
 for(let i=0;i<n;i++){
 let x=u-w/2+.25+i*t,col=i%2===0&&(red||id==='bonte'||id==='bell')?ivory:accent;
 R.quad(F.at(x,1.61,2.91),F.at(x+t,1.61,2.91),F.at(x+t,.56,3.14),F.at(x,.56,3.14),[0,0],[1,1],M.FLAT,col,.8);
 F.W(x+t/2,2.71,t,.2,M.FLAT,col,1.61,{up:1.2})
 }
 strip(F,u,2.695,w-.48,1.63);
 }else{F.B(u,.29,2.96,w-.51,1.04,.12,M.METAL,iron);strip(F,u,2.96,w-.56,1.35,0xe8f8ff)}
 if(id==='aqua'){for(let s of [0,1])F.W(u-w*.39,3.25+s*.31,s?.94:.32,s?.32:.94,M.LIGHT,0x3cff92,.69,{up:4})}
 if(coffee){
 let U=u+(u-x>0?1:-1)*w*.214;
 for(let a of [-1,1]){
 let v=U+a*1.19;
 F.col(v,2.47,.1,.06,.79,M.METAL,iron,6);F.col(v,2.47,.87,.52,.075,M.WOOD,brz,12);
 F.col(v,2.47,.95,.061,.17,M.LIGHT,0xffcc7f,6,{up:1.4});
 for(let s of [-1,1]){F.B(v+s*.77,2.24,.41,.44,.47,.07,M.WOOD,brz,{back:1});F.B(v+s*.93,2.24,.09,.07,.47,.75,M.METAL,iron,{back:1})}
 }
 pot(R,F,u-w*.43,3.8);pot(R,F,u+w*.43,3.8)
 }else pot(R,F,u+w*.42,1.97)
}
function avenue(ids){return (R,j,p,H)=>{
 const walls=realEdges(p),col=({4808:0xc2ac89,314:0xceb997,3194:0xe5d5b3,329:0xb48971,3195:0xbca992})[j];
 for(let e of walls){
 const F=FR(R,e,.84),L=e.L,front=e.tx>.91,side=abs(e.tx)<.4;
 F.W(0,0,L,H,j===329?M.BRICK:M.PANEL,col,0,{p:3.1,q:3,seed:j%10});
 F.B(0,0,0,L,.08,1.05,M.GRANITE,iron);
 F.B(0,0,H-.56,L,.55,.25,M.STONE,ivory);F.B(0,0,H-.3,L,.25,.49,M.PANEL,col);
 if(front){
 F.B(0,0,0,L,5,.085,M.PAVE,0xada7a0);
 ids.forEach((id,i)=>shopBay(R,F,id,L*((i+.5)/ids.length-.5),L/ids.length,i));
 F.B(0,0,4.4,L,1.31,.25,M.STONE,ivory);strip(F,0,4.4,L,1.33,0xffde9f,.064,1.75);
 for(let i=0;i<=ids.length;i++){
 let u=L*(i/ids.length-.5);if(i===0)continue;
 let [x,y]=F.at(u,4.95,0);campusLamp(R,x,y);if(i%2===1)bench(R,x-2,y-.12,.057)
 }
 F.sign('c1',L/2-1.63,4.93,2.96,.77,1.49,1.1)
 }
 let N=round((H-4.72)/3),floor=(H-4.72)/N,{n,w}=bays(L,3.22);
 for(let i=0;i<n;i++){
 let u=w*(i+.5)-L/2,screen=side&&i>=n/2-1&&i<n/2+1,bal=!side&&(i%4===1||j===4808&&i%4===2);
 if(screen){
 F.B(u,0,1.4,w,.26,H-2.25,M.STONE,ivory);
 F.W(u,1.62,w-.25,H-2.74,M.LATTICE,0xeadcc1,.28,{p:1.02,q:.45});
 for(let z=2.4;z<H-3.25;z+=3.1)F.sign('medallion',u,z,2.17,2.17,.26,.38);
 continue}
 if(!front)F.win(u,1.3,1.43,2.04,M.WIN,ivory,rnd1(u,j));
 if(bal)F.B(u-w*.5,0,4.69,.14,1.31,H-4.91,M.PANEL,ivory);
 for(let l=0;l<N;l++){
 let z=4.72+l*floor,s=rnd1(j+i,l);
 F.win(u,z+(bal?.18:.72),w*.66,bal?2.33:1.76,j===329?M.WINB:M.WINM,ivory,s);
 if(bal){
 F.B(u,0,z,w,1.25,.15,M.STONE,ivory);
 F.B(u,1.15,z+.15,w,.1,.72,M.PANEL,[0x775242,0xb8a279,0x567276,0xaba499][(i+l)%4],{p:.54,q:.6});
 if(s>.58)F.W(u,z+.9,w, floor-.89,M.STRIP,iron,1.18,{p:z+.9,q:floor-.89,seed:s});
 else rail(F,u,1.21,z+.15,w)
 }else{
 F.B(u,0,z+.64,w*.71,.25,.095,M.STONE,ivory);
 if(s<.28){F.B(u+.55,0,z+.12,.82,.38,.51,M.METAL,0xa9a49b);for(let m=0;m<6;m++)F.W(u+.55,z+.18+m*.064,.68,.03,M.DARK,iron,.4)}
 }
 }
 }
 }
 realRoof(R,p,yards[j],H+.01)
}}
for(let [id,list] of [[4808,'fried mac apex zoo rosse'],[3194,'aqua bob'],[329,'wok bell chef'],[3195,'buzz kap'],[314,'aa triple bonte kid dink saod']])models.set(id,avenue(list.split(' ')));
models.set(328,(R,j,p,H)=>{
 for(const e of realEdges(p)){
 let F=FR(R,e,1.12),L=e.L,portal=e.tx>.8&&L>9,c=0xbf845f;
 F.W(0,0,L,H,M.BRICK,c);F.B(0,0,0,L,.17,1.2,M.GRANITE,0x6a483d);
 for(let z of [1.1,5.36,10.4]){F.B(0,0,z,L,.29,.21,M.BRICK,0xe9ad78);F.B(0,0,z+.22,L,.19,.27,M.FRIEZE,c,{p:.27,q:z+.22})}
 F.B(0,0,H-.12,L,.45,.24,M.BRICK,c);
 if(L<1.4)continue;
 let {n,w}=bays(L,2.86);
 for(let i=0;i<n;i++){
 let u=w*(i+.5)-L/2;
 F.win(u,6.15,w*.54,3.45,M.ARCH,0xe7b68b,rnd1(i,e.x));
 if(!portal||abs(u)>2)F.win(u,1.5,w*.56,3.33,M.ARCH,0xe7b68b,rnd1(i,e.y));
 if(i)F.B(u-w/2,0,1.34,.32,.2,9.05,M.BRICK,0xd39972);
 for(let d of [-1,0,1])F.W(u+d*w/3,10.88,.21,.26,M.BRICK,0xeab084,.33)
 }
 if(portal){
 F.W(0,.4,4.49,4.83,M.WOOD,0x472d24,.32);F.win(0,.45,2.8,4.61,M.ARCH,ivory,.71,.38);
 F.B(0,0,4,6.46,2.55,.22,M.METAL,iron);
 F.sign('lib',0,4.18,6.04,1.37,2.46,1.3);
 for(let s of [-1,1]){F.col(s*2.74,2.23,0,.086,4,M.GOLD,brz,10);pot(R,F,s*3.72,2.31)}
 for(let n=0;n<3;n++)F.B(0,0,.02,5.37,2.81-n*.38,.15*(n+1),M.GRANITE,0x896952)
 }
 }
 realRoof(R,p,null,H+.02)
});
// City Mall. Projecting bronze tetrahedral cladding, backlit joints, glass arcade.
for(const e of realEdges(homes[10956][1])){
 if(!(e.ty>.86||e.tx>.92))continue;
 put(e.x,e.y,R=>{
 let F=FR(R,e,1.15),L=e.L,n=Math.ceil(L/3.35),w=L/n;
 for(let k=0;k<n;k++){
 let x=w*(k+.5)-L/2,[X,Y]=F.at(x,0,0),east=e.ty>.86;
 if(east&&abs(Y-314)<16)continue;
 let screen=east&&[343.25,289.25,233].some(y=>abs(y-Y)<10.7);
 for(let t=0;t<5;t++){
 const z=6.08+t*2.84,U=x-w*.49,V=x+w*.49,c=F.at(x,1.2+.44*rnd1(k,t),z+1.42);
 if(screen)continue;
 let p=[F.at(U,.89,z),F.at(V,.89,z),F.at(V,.89,z+2.8),F.at(U,.89,z+2.8)];
 for(let m=0;m<4;m++){
 let a=p[m],b=p[(m+1)%4];R.quad(a,b,c,c,[0,0],[w,1.4],M.GOLD,[0x95785a,0xc8af84,0xe2caa3,0xb79870][m],1.1);
 if((k+t)%3===1&&m%2===0)R.quad(a,F.at(m?V-.057:U+.057,.918,m?z+2.81:z),c,c,[0,0],[1,1],M.LIGHT,0xffcc78,1.24)
 }
 }
 F.B(x,.14,20.35,w,.97,.15,M.GOLD,brz);
 if(!screen)strip(F,x-w*.5,6.16,.042,1,0xffe8b6,14.12,1.65);
 if(k%4===1){F.B(x,1.3,5.4,2.24,.55,.16,M.GOLD,brz);strip(F,x,5.4,2.23,1.89,0xffebc8,.069,2)}
 if(k%6===1&&east){
 F.B(x,3.84,.04,4.42,1.67,.63,M.GRANITE,0x766356,{back:1});
 strip(F,x,.46,4.22,5.52);
 for(let a of [-1.6,-.93,.88,1.58])hedge(R,F,x+a,4.63,.93);
 campusFir(R,...F.at(x,4.65,0).slice(0,2),5.2);
 let [u,v]=F.at(x+4,4.63,0);bench(R,u,v,Math.atan2(e.ty,e.tx))
 }
 }
 })
}
for(let [x,y,a] of [[-1725.85,343.25,-1.366],[-1734.2,289.25,-1.478],[-1736.4,233,-1.575]]){
 put(x,y,R=>{
 let F=R.frame(x,y,cos(a),-sin(a));F.up=.68;
 F.B(0,.87,6.27,18.96,1.18,13.34,M.METAL,iron);
 for(let s of [-1,1]){
 strip(F,s*9.34,6.39,.077,2.13,0xffdda3,13.06);
 strip(F,0,12.91+s*6.53,18.75,2.13);
 }
 })
}
// Pier and boardwalk on the lake. Straight planks follow the mapped shoreline.
function pier(a,b,w,bridge=false){
 let L=Math.hypot(b[0]-a[0],b[1]-a[1]),x=(a[0]+b[0])*.5,y=(a[1]+b[1])*.5,tx=(b[0]-a[0])/L,ty=(b[1]-a[1])/L;
 put(x,y,R=>{
 const F=R.frame(x,y,tx,ty);F.up=.64;
 F.B(0,-w/2,.015,L+.23,w,.168,M.WOOD,0x774427,{back:1,snow:false});
 let n=Math.ceil(L/.32);
 for(let k=0;k<n;k++){
 let v=(k/n-.5)*L,q=v+L/n-.012;
 R.quad(F.at(v,w/2,.19),F.at(q,w/2,.19),F.at(q,-w/2,.19),F.at(v,-w/2,.19),[0,v],[w,q],M.WOOD,k%4?0xa99079:0xc0a888,.12)}
 for(let d of (bridge?[-1,1]:[1])){
 const pos=d*(w/2-.22);
 F.B(0,pos,.2,L,.128,.09,M.LIGHT,0xffc482,{up:.92,back:1,snow:false});
 F.B(0,pos,1.23,L,.12,.07,M.GOLD,brz,{back:1});
 for(let i=0;i<3;i++)F.B(0,pos,.47+i*.24,L,.03,.027,M.METAL,iron,{back:1,snow:false});
 let count=Math.ceil(L/2);
 for(let k=0;k<=count;k++){
 let u=L*(k/count-.5);
 F.B(u,pos,.19,.093,.13,1.1,M.METAL,iron,{back:1});
 if(k%3===0)F.col(u,pos,1.3,.09,.17,M.LIGHT,0xffd89f,6,{up:2.08})
 }
 }
 if(!bridge&&L>9){
 let [u,v]=F.at(0,-w/2+.7,0);
 bench(R,u,v,Math.atan2(ty,tx));campusLamp(R,u+1.84*tx,v+1.84*ty);
 }
 })
}
const coast=window.TASH.world[7][29],shore=i=>coast.slice(2*i,2*i+2);
for(let i=1;i<15;i++)pier(shore(i),shore(i+1),4.3);
pier(shore(6),shore(47),4.7,true);
put(-2159,307,R=>{
 const F=R.frame(-2159,307,1,0);
 F.B(0,-.31,.2,10.1,.53,.48,M.GRANITE,iron,{back:1});
 for(let a of [-4,0,4])F.B(a,-.1,.67,.12,.18,1.9,M.GOLD,brz,{back:1});
 for(let s of [-1,1])R.frame(-2159,307,s,0).sign('park',0,.78,9.77,2.5,.28,1.27)
});
// Park pavilions. Ribbed dome, curved restaurant, ice cream kiosk.
models.set(4926,(R,j,p,H)=>{
 for(let e of realEdges(p)){
 let F=FR(R,e,.75),L=e.L;
 F.W(0,0,L,H,M.BLUE,0x202e4b);F.B(0,0,.01,L,.39,.56,M.GRANITE,iron);
 F.B(0,0,4.25,L,1.56,1.9,M.PANEL,0x283e59,{p:1.12,q:.6});
 strip(F,0,4.27,L,1.59,0x71dfff,.08);
 for(let x=.2-L/2;x<L/2;x+=2.5)F.B(x,0,.53,.13,1.32,3.73,M.METAL,0xb6c6d1);
 if(L>11){F.sign('planet',0,4.38,9.36,1.58,1.56,1.7);
 for(let a of [-1,1])pot(R,F,a*4,2.2)}
 }
 realRoof(R,p,null,H+.02);
 const F=R.frame(-2228,171,1,0);
 for(let i=0;i<12;i++){
 let t=i*PI/24,u=t+PI/24,r=12.93*cos(t),z=H+10.4*sin(t);
 F.col(0,0,z,r,10.4*(sin(u)-sin(t)),M.METAL,i%2?0x457892:0x38546e,32,{R:12.93*cos(u),up:.78});
 F.col(0,0,z,r+.056,.081,M.LIGHT,i%3?0x4ca4ff:0xc4efff,32,{up:.95})
 }
 for(let k=0;k<16;k++){
 let ang=PI*k/8,at=(i,s)=>{let t=i*PI/24;return [-2228+13.02*cos(t)*cos(ang+s),171+13.02*cos(t)*sin(ang+s),H+10.4*sin(t)+.07]};
 for(let i=0;i<12;i++)R.quad(at(i,0),at(i,.012),at(i+1,.012),at(i+1,0),[0,0],[1,1],M.LIGHT,0x78dcff,.78)
 }
});
for(let [j,id,H] of [[4930,'ramiz',7.9],[4928,'br',4.61]])models.set(j,(R,j,p)=>{
 const cafe=id==='ramiz';
 for(let e of realEdges(p)){
 let F=FR(R,e,1.18),L=e.L,wood=cafe?0x8c482d:0xebe6da;
 F.W(0,0,L,H,M.SHOP,iron,0,{p:0,q:cafe?3.8:3.21,seed:rnd1(e.x,e.y)});
 F.B(0,0,0,L,.19,.48,M.GRANITE,iron);
 F.B(0,0,3.13,L,1.36,.95,M.WOOD,wood);
 F.B(0,0,H-.54,L,1.4,.54,M.METAL,cafe?iron:0xc52c63);
 for(let x=-L/2;x<L/2;x+=L/Math.ceil(L/1.82))F.B(x,0,.48,.116,.41,H-.6,M.WOOD,wood);
 strip(F,0,3.14,L,1.38,cafe?0xffd6a1:0xff9de7,.064,3.4);
 strip(F,0,H-.5,L,1.42,cafe?0xffbd62:0xff759d,.095,2.4);
 if(L>3.7&&(!cafe||e.tx>.9||e.ty>.89||e.tx<-.94||e.ty<-.96))F.sign(id,0,3.18,min(4.53,L-.31),.88,1.37,1.43);
 if(L>4){
 F.B(0,0,.03,L,3.5,.17,M.WOOD,wood,{snow:false});pot(R,F,-L*.34,2.65);
 if(cafe){F.B(0,0,4.04,L,1.29,.12,M.WOOD,wood);rail(F,0,1.21,4.11,L)}
 F.col(.41,2.54,.2,.078,.7,M.METAL,iron,8);F.col(.41,2.54,.88,.59,.1,M.WOOD,brz,12);
 for(let a of [-1,1])F.B(.41+a*.86,2.33,.22,.43,.49,.41,M.WOOD,wood,{back:1})
 }
 }
 realRoof(R,p,null,H+.02);
 if(cafe){const F=R.frame(-2192.5,254.8,1,0);F.col(0,0,H,14.29,2.47,M.METAL,0x65463f,28,{R:5.16});F.col(0,0,H+2.47,5.16,.38,M.LIGHT,0xffbe74,28,{up:1});F.col(0,0,H+2.85,5.36,.78,M.SNOW,ice,28,{R:0})}
});
// Soft lighting on the lakeside promenade and the approaches to the pavilions
function festiveTree(R,x,y,h){
 campusFir(R,x,y,h);
 const F=R.frame(x,y,1,0);
 for(let i=0;i<49;i++){
 let f=i/49,a=f*PI*13+1.71,d=h*(.274*(1-f)+.033),z=h*(.18+.79*f);
 F.col(d*cos(a),d*sin(a),z,.051,.113,M.LIGHT,i%5===1?0xffb034:0xffedbc,4,{up:3.3})}
 F.col(0,0,h-.12,.095,.38,M.LIGHT,0xffbe4d,6,{up:2.4,R:.006})
}
for(let [x,y,h]of [[-2207,162,5],[-2241,150,5.17],[-2207,236,6.62],[-2180,232,4.9],[-2274,298,5.1],[-2244,301,4.8],[-1723,268,5.7],[-1728,219,5.15],[-2150,313,6.22],[-2116,322,4.6],[-2168,314,5.1],[-2073,318,5.6],[-2079,372,5.3],[1333,-187,4.45],[1470,-181,4.35],[1169,-199,4.72]]){
 put(x,y,R=>festiveTree(R,x,y,h));collectAt(lampGrid,x,y,new T.Vector4(x,3,-y,.41))
}
for(let [x,y,a,L] of [[-2232,142,1.02,52],[-2206,205,1.03,37],[-2268,319,.024,49],[-2157,212,1.1,39]]){
 put(x,y,R=>{
 const F=R.frame(x,y,cos(a),sin(a));F.up=.5;
 F.B(0,-2.6,.008,L,5.2,.062,M.PAVE,0xb0a79e,{snow:false});
 for(let s of [-1,1]){
 F.B(0,2.53*s,.066,L,.068,.04,M.GOLD,brz);
 for(let k=2;k<L;k+=8){
 let [u,v]=F.at(k-L/2,s*2.9,0);
 campusLamp(R,u,v);bench(R,u+1.8*cos(a),v+1.8*sin(a),a+(s===1?PI:0));
 for(let i=0;i<4;i++)hedge(R,F,k+i*1.81-L/2,s*4.17,.94);
 }}
 })
}

// Additional street frontage. Existing overlays and sign positions stay linked to their lots.
const newWalls=new Set(), cityBuildings=new Set([18145,18146,18147,18148,18149,4950,4951,4949,10878,11203,11204,15513,4964,1990,5062,5051]);
const keep30=new Set([2,134,275,18006,3434,18085,1742,18073,18101,18154,563,15250,14,4580,3243,10956,544,4547,18106,4444,15665,10880,4496,111,211,113,15666,4807,18166,4630,10999,11645,11646,11647,15335,15833,...cuts30]);
const named30=new Map();
for(let rec of TASH.stores[2])if(rec[3]!=null){if(!named30.has(rec[0]))named30.set(rec[0],[]);named30.get(rec[0]).push(rec)}
const warm30=0xffcb76;
function wire30(R,F,a,b,d,z,drop=.48,color=warm30,num=14){
 let prev;
 for(let i=0;i<=num;i++){
 let u=a+(b-a)*i/num,h=z-drop*4*i/num*(1-i/num);
 if(prev){let [x,y]=prev;R.quad(F.at(x,d,y),F.at(u,d,h),F.at(u,d,h+.021),F.at(x,d,y+.021),[0,0],[1,1],M.METAL,iron)}
 F.W(u,h-.071,.082,.104,M.LIGHT,i%4?color:0xfff5cf,d+.007,{up:4.6});prev=[u,h]
 }}
function highStreet(R,j,p,H){
 let mall=cityBuildings.has(j),kind=TASH.stores[1][j]%21,shops=named30.get(j)||[],house=kind<3,stone=[0xbaa086,0xc9c3b6,0xb29977,0xd2bd9d,0xbc8f74,0xbaa995,0xbac4c4][j%7],arched=kind===14||kind===19||kind===3||j%9===3,
 business=!house||shops.length,glass=mall||kind===5||kind===15||kind===20||kind===10;
 if(mall)stone=j===18149?0xe1d3bc:0xcfbfa9;
 let edges=realEdges(p),main=edges.reduce((a,b)=>b.L>a.L?b:a,edges[0]);
 for(let hole of yards[j]||[])edges.push(...realEdges(hole,true));
 for(let e of edges){
 let L=e.L;if(!L||!isFinite(L))continue;
 const F=FR(R,e,mall?1.19:.74),sd=rnd1(j,e.x),has=shops.some(t=>Math.hypot(e.x-t[3],e.y-t[4])<L*.55+3),D=street(e.x,e.y).beyond;
 const front=has||mall||e===main||D<18.5,style=mall?M.STONE:arched||j%5===0?M.BRICK:glass?M.STONE:M.PANEL;
 F.W(0,0,L,H,style,stone,0,{p:3.1,q:2.9,seed:sd});
 if(!business&&!mall&&front&&L>14&&H>9&&H<33&&j%4===0){
 let wd=2.08,u=L*.5-wd*.55;
 F.B(u,.017,.54,wd,.451,H-.71,M.GRANITE,iron);
 let count=Math.max(1,Math.round((H-1.31)/3.5)),dh=(H-1.31)/count;
 for(let k=0;k<count;k++)F.sign('tile32'+(j%3),u,.78+dh*k,wd-.14,dh-.056,.45,.57);
 }

 if(L<1.25)continue;
 let lo=min(mall?5.11:4.13,H-.42),canShop=L>3&&front&&(business||mall);
 F.B(0,0,0,L,.118,.49,M.GRANITE,0x595050);
 F.B(0,0,H-.29,L,mall?.69:.27,.31,M.STONE,stone);
 if(canShop){
 F.W(0,.34,L-.23,lo-.73,M.SHOP,iron,.13,{p:.34,q:lo-.73,seed:.29+sd});
 let n=max(1,round(L/(mall?5.63:6.44))),w=L/n;
 for(let k=0;k<n;k++){
 let u=(k+.5)*w-L/2;
 if(!has||mall){
 if(w>3.1&&D<26){
  for(let j of [-1,1])F.B(u+j*w*.293,.108,.296,.068,.17,lo-.65,M.METAL,iron);
  F.B(u,.109,lo-.95,w-.15,.185,.098,M.METAL,iron);
  if(k%2===0&&lo>3.7){
   F.B(u,.321,lo-.711,w-.15,.93,.124,M.METAL,iron);
   strip(F,u,lo-.746,w*.77,1.205,0xffcd95,.063,1.46)
  }
 }

 F.B(u-.45*w,0,.15,mall?.54:.32,mall?.68:.28,lo-.23,mall?M.STONE:M.GRANITE,mall?ivory:iron);
 if(mall||j%7===0)strip(F,u-.45*w,.55,.057,mall?.699:.293,warm30,lo-1.02,2.31);
 if(!has&&k%3===1&&L>7){
 F.B(u,.16,.12,1.82,.118,2.92,M.METAL,iron);
 F.W(u,.21,1.61,2.71,M.DARK,iron,.296);F.W(u,.2,.057,2.8,M.GOLD,brz,.32);
 if(!mall&&D<23&&[4,8,9,10,12,17,18,20].includes(kind))F.sign(({8:'coffee30',9:'food30',12:'market30',17:'ap30',18:'bake30'})[kind]||'market30',u,lo-.98,min(w*.81,4.1),.76,.39,1.21)
 }
 }}
 F.B(0,0,lo-.32,L,mall?1.62:.76,.27,M.METAL,mall?0x795942:iron);
 if(mall||j%3)strip(F,0,lo-.28,L,mall?1.637:.774,mall?0xffd597:0xecc99f,mall?.092:.047,1.94);
 if(mall&&L>7){
 F.B(0,.35,.008,L,3.22,.052,M.PAVE,0xad9681);
 for(let i=0;i<n;i++){
 let v=w*(i+.5)-L/2;
 wire30(R,F,v-w/2,v+w/2,1.69,lo-.25,.38,i%3?0xffda87:0xfbb778,11);
 if(i%2===0)pot(R,F,v-w*.41,2.39)
 }
 if((e.ty>.86&&[18145,18146,18147,18148].includes(j)&&e.x> -2430&&e.L===max(...edges.filter(t=>t.ty>.86).map(t=>t.L))||j===5051&&e.tx>.9&&L>110||j===4964&&e.tx<-.84)&&L>13){
 let name=j===5051?'nest':j===4964?'hotel':'blvd';
 let wid=min(14,L*.78);
 F.B(0,0,lo+.12,wid+.43,1.49,2.11,M.METAL,iron);
 F.sign(name,0,lo+.15,wid,2.02,1.5,1.71);
 }
 }
 }else{
 let w=L/max(1,round(L/3.5));
 for(let i=.5;i<L/w;i++)if(w>1.78)F.win(i*w-L*.5,.87,w*.52,min(2.04,H-1.26),arched?M.ARCH:M.WIN,ivory,rnd1(j,i));
 if(e===main&&L>5){F.W(0,.16,1.74,2.42,M.WOOD,0x523525,.19);F.B(0,0,2.61,2.35,1.23,.12,M.METAL,iron);strip(F,0,2.55,1.34,1.1)}
 }
 if(H-lo<1.9)continue;
 let N=min(16,max(1,round((H-lo-.38)/(mall?3.55:3.06)))),dh=(H-lo-.38)/N;
 let n=max(1,round(L/(mall?3.75:3.23))),w=L/n;
 if(!front||L<3.8||H>57){
 F.W(0,lo,L-.39,H-lo-.34,M.STRIP,iron,.055,{p:lo,q:dh,seed:sd});
 for(let k=1;k<N;k++)F.W(0,lo+dh*k-.48,L,.52,M.STONE,stone,.087);
 continue}
 if(glass&&!mall){
 F.W(0,lo,L-.28,H-lo-.27,M.BLUE,iron,.087,{seed:sd});
 for(let i=1;i<n;i++)F.B(w*i-L/2,0,lo,.152,.22,H-lo-.28,M.METAL,j%2?brz:ivory);
 for(let i=0;i<N;i++)F.B(0,0,lo+dh*i,L,.29,.35,M.METAL,iron)
 }else for(let i=0;i<n;i++){
 let u=w*(i+.5)-L/2,bal=(!arched||mall)&&w>2.49&&(mall?(i+j)%3!==0:(i+j)%4===0);
 if(n>5&&(i+j)%7===0&&!mall&&!arched){F.W(u,lo+.1,w-.25,H-lo-.61,M.LATTICE,ivory,.14,{p:.83,q:.43});continue}
 if(mall||arched&&i%2===0)F.B(u-w/2,0,lo,.28,mall?.48:.14,H-lo-.17,M.STONE,ivory);
 for(let k=0;k<N;k++){
 let z=lo+k*dh,s=rnd1(j+k+i*4,e.x),t=bal?.23:.57;
 F.win(u,z+t,w*(mall?.735:bal?.69:.57),dh-t-.44,arched&&!mall?M.ARCH:mall?M.WINM:M.WIN,ivory,s,.092);
 if(!bal&&w>2.38&&k<4&&D<22&&!arched){
  const span=w*(mall?.735:.57);
  // Open backs: frame returns, lintel soffit and snowy sill in eight quads.
  const bottom=z+t-.08,top=z+dh-.435;
  for(let v of [-1,1]){
    let x=u+v*(span/2+.015);
    F.W(x+v*.056,bottom,.112,top-bottom,M.STONE,ivory,.269);
    R.quad(F.at(x,.086,bottom),F.at(x,.269,bottom),F.at(x,.269,top),F.at(x,.086,top),[0,0],[.183,top-bottom],M.STONE,0x928577,.27)
  }
  F.W(u,top,span+.28,.119,M.STONE,ivory,.292);
  F.W(u,bottom-.066,span+.41,.111,M.STONE,ivory,.401);
  for(let [h,d,col]of [[top,.292,0x716456],[bottom+.045,.401,0xf4f7fa]]){
   let b=span*.5+.14;
   R.quad(F.at(u-b,.09,h),F.at(u+b,.09,h),F.at(u+b,d,h),F.at(u-b,d,h),[0,0],[2*b,d-.09],M.FLAT,col,.14)
  }
 }
 if(bal){
 F.B(u,0,z,w-.07,mall?1.31:.9,.136,M.PANEL,ivory);
 if(mall){rail(F,u,1.23,z+.06,w-.18);strip(F,u,z+.031,w-.12,1.337,0xffc478,.045,1.2)}
 else {F.W(u,z+.14,w-.16,.81,s>.67?M.LATTICE:M.PANEL,s<.35?0x867560:0xa6a9a2,.85,{p:.55,q:.42});
 F.B(u,.82,z+.96,w,.134,.076,M.METAL,iron);
 for(let v of [-1,1]){
  const a=u+v*(w*.5-.092);
  R.quad(F.at(a,.033,z+.121),F.at(a,.861,z+.121),F.at(a,.861,z+1.01),F.at(a,.033,z+1.01),[0,0],[.828,.889],M.METAL,iron,.32)
 }
 if(s>.35&&k<3){
  F.B(u-.13,.43,z+.201,w*.59,.41,.32,M.STONE,0x86523e);
  F.B(u-.13,.453,z+.512,w*.63,.365,.148,M.FLAT,0x334f3f)
 }}
 }else{
 F.W(u,z+t-.1,w*.7,.105,M.STONE,ivory,.156);
 if(!mall&&s<.16&&dh>2.8){F.B(u+.57,0,z+.05,.765,.32,.39,M.METAL,0xbfb7a5);F.W(u+.55,z+.14,.63,.16,M.LATTICE,iron,.34,{p:.19,q:.11})}
 }
 }}
 if(mall||arched){F.B(0,.02,H-.74,L,.54,.25,M.STONE,ivory);strip(F,0,H-.78,L,.59,0xffc989,.055,1.6)}
 }
 realRoof(R,p,yards[j],H+.04)
}
for(let j of TASH.urban[0]){
 if(models.has(j)||keep30.has(j))continue;
 let [h,p,l]=homes[j];
 if((l&&!cityBuildings.has(j))||p.length>88&&!cityBuildings.has(j)||p.length<8)continue;
 models.set(j,highStreet);newWalls.add(j)
}
for(let [x,y,a]of TASH.dining)put(x,y,R=>{
 prop32(x,y,.45,0,0,'table');
 let F=R.frame(x,y,cos(a),-sin(a));F.up=.88;
 F.col(0,0,.05,.071,.76,M.METAL,iron,7);F.col(0,0,.8,.49,.073,M.WOOD,0x855235,12);
 F.col(0,0,.88,.071,.2,M.LIGHT,0xffbb72,8,{up:2.26});
 for(let s of [-1,1]){
 F.B(.79*s,-.21,.37,.461,.45,.087,M.WOOD,brz,{back:1});F.B(.98*s,-.211,.073,.081,.44,.791,M.METAL,iron,{back:1});
 F.col(s*.29,0,.89,.048,.112,M.STONE,ivory,7)
 }
});
// Winter street lights. This frame faces along the street.
function festival(R,x,y,a,H=5){prop32(x,y,.15,0,0,'pole');
 let F=R.frame(x,y,cos(a),-sin(a));F.up=.59;
 F.col(0,0,0,.093,H,M.METAL,iron,6,{R:.046});
 F.col(0,0,H-.57,.21,.45,M.LIGHT,0xffddaa,7,{R:.166,up:2.72});
 F.col(0,0,H-.12,.26,.17,M.METAL,iron,8,{R:.031});
 F.col(0,0,.19,.152,.62,M.METAL,iron,7);
 for(let k=0;k<6;k++){
 let t=k*PI/3,dx=.685*cos(t),dy=.685*sin(t),z=H-1.59;
 function line(u,v,X,Y){
 let d=Math.hypot(X-u,Y-v),f=.023*(Y-v)/d,r=.023*(X-u)/d;
 R.quad(F.at(u-f,.129,v+r),F.at(X-f,.129,Y+r),F.at(X+f,.129,Y-r),F.at(u+f,.129,v-r),[0,0],[1,1],M.LIGHT,0xffdc9f,2.1)}
 line(0,z,dx,z+dy);
 for(let s of [-1,1])line(dx*.58,z+.58*dy,dx*.81+s*.18*dy,z+.81*dy-s*.18*dx)
 }
}
for(let [x,y,a]of TASH.urban[3]){
 if(x>510&&x<840&&y> -890&&y< -679)continue;
 put(x,y,R=>festival(R,x,y,a));
 if(rnd1(x,y)<.055&&street(x,y).beyond>1.84)put(x,y,R=>festiveTree(R,x+1.54*sin(a),y+1.54*cos(a),3.3))
}
function promenade(x,y,X,Y,w,n,c=0xb9a68f,holiday=false){
 let L=Math.hypot(X-x,Y-y),tx=(X-x)/L,ty=(Y-y)/L;
 put((x+X)/2,(y+Y)/2,R=>{
 let F=R.frame((x+X)/2,(y+Y)/2,tx,ty);F.up=.56;
 F.B(0,-w*.5,.015,L+.2,w,.053,M.PAVE,c,{snow:false});
 for(let s of [-1,1]){
 F.B(0,s*w*.5,.07,L,.172,.114,M.STONE,0xc2b8a5);
 for(let i=0;i<n;i++){
 let u=(i/n-.5)*L,d=s*(w*.5+.4),[a,b]=F.at(u,d,0);
 festival(R,a,b,Math.atan2(tx,ty),4.37);
 for(let k=0;k<L/n-1;k+=1.87)hedge(R,F,u+1.2+k,d+s*1.25,.68);
 if(i%2===0){let [x1,y1]=F.at(u+2.1,d,0);bench(R,x1,y1,Math.atan2(ty,tx)+(s>0?PI:0))}
 if(holiday||i%3===0)festiveTree(R,a+s*ty*2.7,b-s*tx*2.7,5.53+i%3);
 if(holiday&&i<n-1)wire30(R,F,u,u+L/n,d,4.12,.69,s===1?0xffcf68:0xffeba8,28);
 }
 }
 })
}
function entrance(x,y,angle,id,W=15){
 put(x,y,R=>{
 const F=R.frame(x,y,cos(angle),-sin(angle));F.up=1.19;
 for(let s of [-1,1]){
 let u=s*(W/2-.7);
 {let [x,y]=F.at(u,0,0);prop32(x,y,1,0,0,'gate')}
 F.B(u,-.8,0,1.56,1.6,5.53,M.STONE,0xb9a486,{back:1});
 for(let i=-2;i<3;i++)F.B(u+i*.297,.79,.36,.14,.21,4.89,M.WOOD,0x824d2c);
 strip(F,u,.43,.049,1.05,0xffdb83,4.78);
 F.B(u,-1,0,1.95,2.13,.46,M.GRANITE,iron,{back:1});
 pot(R,F,s*(W/2+1.51),1.34);
 }
 F.B(0,-.9,4.84,W+2.25,1.86,1.66,M.METAL,0x153638,{back:1});
 F.B(0,-1.19,6.5,W+2.89,2.38,.23,M.GOLD,brz,{back:1});
 for(let s of [-1,1])R.frame(x,y,s*cos(angle),-s*sin(angle)).sign(id,0,4.87,W*.634,1.56,.961,1.47);
 for(let i=-5;i<=5;i++)F.col(i*W/13,.62,4.79,.092,.06,M.LIGHT,0xffcf83,7,{up:3.5});
 strip(F,0,6.49,W+2.6,1.24);wire30(R,F,-W*.44,W*.44,1,4.77,.49,warm30,28)
 })
}
entrance(1691,-160,1.376,'ecopark');
promenade(1711,-176,1755,-192,6.5,4,0xbf9373,true);
promenade(1668,-134,1746,-114,4.05,6,0xbb9f8a,true);
promenade(1712,-167,1714,-109,3.69,4);
promenade(1728,-232,1745,-274,3.34,3);
promenade(1751,-308,1797,-315,3.75,4);
promenade(1730,-347,1773,-344,3.6,3);
promenade(1737,-412,1736,-507,4.2,7);
promenade(1816,-420,1811,-499,3.26,5);
entrance(-2102,143,0,'city',19);
promenade(-2101,146,-2090,238,7.8,6,0xcab492,true);
promenade(-2393,270,-2387,345,4.1,5,0xa78160,true);
promenade(-2392,177,-2385,247,4.8,5,0xac9476,true);
put(1760,-195,R=>{
 const F=R.frame(1760,-195,1,0);F.up=.96;
 F.col(0,0,.025,10.2,.16,M.PAVE,0xb59d91,32);
 F.col(0,0,.18,3.7,.44,M.GRANITE,0x68584b,28);
 festiveTree(R,1760,-195,12);
 for(let k=0;k<10;k++){let a=2*k*PI/10;bench(R,1760+cos(a)*7.94,-195+sin(a)*7.94,a+PI/2)}
});
for(let [x,y,H]of [[1693,-157,9],[1669,-122,6],[1690,-118,8],[1724,-157,8],[-2083,138,16],[-1716,302,11],[-1722,327,12],[-2394,285,7],[-2379,228,9],[-1877,-214,8],[-1810,-220,10],[592,-244,8]])put(x,y,R=>festiveTree(R,x,y,H));
for(let [x,y,a,name]of [[1728,-134,.26,'eco'],[1757,-355,.1,'run'],[-2126,167,-1.26,'coffee30']]){
 put(x,y,R=>{
 let F=R.frame(x,y,cos(a),-sin(a));F.up=1;
 F.B(0,-2,0,9,4,3.97,M.WOOD,0x6d4733,{back:1});
 F.W(0,.38,8.45,2.4,M.SHOP,iron,2.046,{p:.34,q:2.4,seed:.24});
 F.sign(name,0,2.84,5.81,1.07,2.08);
 F.B(0,-2.56,3.97,10.73,5.61,.24,M.METAL,iron,{back:1});
 strip(F,0,3.95,10.7,3.067);wire30(R,F,-4.4,4.4,3.1,3.89,.7,warm30,22)
 })
}
for(let [x,y] of [[1762,-448],[1789,-482]]){
 put(x,y,R=>{
 let F=R.frame(x,y,1,0);
 F.B(0,-15,.036,17.4,30,.071,M.FLAT,0x34736a,{snow:false});
 for(let s of [-1,1]){
 F.B(s*7.1,-13,.11,.1,26,.012,M.FLAT,ice);
 F.B(0,s*13,.11,14.2,.1,.015,M.FLAT,ice);
 F.B(0,s*11,.11,.12,.12,3.45,M.METAL,iron,{back:1});
 F.B(0,s*10.8,2.97,1.76,.15,1.03,M.FLAT,ivory,{back:1});
 F.col(0,s*10.41,3.06,.257,.05,M.LIGHT,0xdf5011,9,{up:.9});
 for(let i=-15;i<=15;i+=3)F.col(s*8.7,i,0,.05,3.76,M.METAL,iron,5);
 for(let k=0;k<8;k++)F.B(s*8.7,-15,.19+k*.49,.024,30,.018,M.METAL,iron,{back:1});
 for(let t of [-1,1])festival(R,x+8.9*s,y+15*t,0,6.55)
 }
 F.B(0,0,.118,14.3,.1,.015,M.FLAT,ice)
 })
}
const lake30=TASH.world[7].at(-1);
for(let e of realEdges(lake30)){
 put(e.x,e.y,R=>{
 let F=FR(R,e,.85);
 F.B(0,0,.055,e.L+.17,1.77,.127,M.WOOD,0x92745b,{snow:false});
 rail(F,0,.21,.185,e.L);strip(F,0,.25,e.L,.198,warm30,.055,1.9);
 if(e.L>3.5)campusLamp(R,e.x,e.y)
 })
}
put(1778,-269,R=>{
 let F=R.frame(1778,-269,.92,.391);
 for(let k=0;k<16;k++){
 let x=4*k-30,z=.33+1.24*sin(PI*k/15);
 F.B(x,-1.55,z,4.12,3.1,.185,M.WOOD,0x7a5335,{back:1,snow:false});
 for(let s of [-1,1]){F.B(x,1.43*s,z,4.12,.14,1.13,M.LATTICE,ivory,{p:.51,q:.24,back:1});strip(F,x,z+1.11,4.11,1.43*s+.15,warm30,.082,2.3)}
 if(k%3===0)F.B(x,-1.48,0,.28,2.96,z,M.STONE,iron,{back:1})
 }
});
// Store directory translated into themed, street-facing displays.
for(let [x,y,a,name]of [[-1736.4,214,-1.575,'bald'],[-1736.4,227,-1.575,'zara'],[-1736.4,240,-1.575,'maje'],[-1736.3,253,-1.575,'galm'],[-1721.6,363,-1.366,'cinem'],[-1724.5,349,-1.366,'nike']]){
 put(x,y,R=>{
 let F=R.frame(x,y,cos(a),-sin(a));F.up=1.27;
 F.B(0,.35,.08,12.8,.51,5.31,M.METAL,0x251e1b);
 F.W(0,.34,12.22,3.67,M.SHOP,iron,.89,{seed:rnd1(x,y),p:.34,q:3.67});
 F.sign(name,0,4.13,6.26,1.19,1.06,1.59);
 for(let s of [-1,1]){
 F.B(s*5.98,.83,.13,.32,.32,5.23,M.GOLD,brz);
 F.B(s*1.23,.83,.13,.088,.26,3.92,M.GOLD,brz);
 strip(F,s*5.98,.42,.047,1.18,0xffda89,4.65)
 }
 F.B(0,.74,3.89,12.69,.87,.15,M.METAL,iron);strip(F,0,3.87,12.55,1.63);
 wire30(R,F,-6.14,6.14,2.09,5.46,.38,0xffdf8a,42)
 })
}
promenade(1675,-157,1699,-162,5.74,2,0xa17b5f,true);
for(let [x,y,H] of [[1693,-160,5.2],[1717,-133,4.3],[1745,-190,5.1],[-2100,140,5.6],[-2395,305,5.9],[-2395,330,6.7],[-1714,230,6.1]])collectAt(lampGrid,x,y,new T.Vector4(x,H,-y,.36));
// Navoi Opera. The loggia faces the fountain on the west side of the block.
const TX=-.292,TY=-.956416,OX=-249.52,OY=-473.94;
function opera32(R){
 const F=R.frame(OX,OY,TX,TY),stone=0xd4b389,trim=0xf1e4d1,marble=0x9c685a,oak=0x68361d,dark=0x453732,gold=0xe6b463;
 F.up=.82;
 const B=(u,d,z,w,t,h,c=stone,m=M.STONE,l=.78)=>F.B(u,d,z,w,t,h,m,c,{back:1,up:l});
 const quad=(a,b,c,d,col,up=1,m=M.STONE)=>R.quad(F.at(...a),F.at(...b),F.at(...c),F.at(...d),[0,0],[1,1],m,col,up);
 // Main hall and taller stage house with stepped parapets
 B(0,-80.7,0,46.6,80.65,14.8);B(0,-79.4,14.8,41.2,78.2,3.7,0xc6a47b);
 B(0,-65,18.5,33.5,28,7.14,0xb3987f);
 for(let [d,w,t,z]of [[-80.7,46.6,80.7,14.8],[-79.4,41.2,78.2,18.5],[-65,33.5,28,25.64]]){
  B(0,d-.38,z-.57,w+.74,t+.74,.29,trim);B(0,d-.11,z-.19,w+.27,t+.25,.24,trim)
 }
 for(let i=-6;i<=6;i++)B(i*2.49,-37.03,20.37,1.16,.14,2.1,dark,M.LATTICE);
 // Red granite staircase, real recess behind three pointed openings.
 for(let j=0;j<8;j++)B(0,6.6,.01+(.141*j),39.1,.53*(8-j),.15,marble,M.GRANITE,.5);
 B(0,-.11,0,37,7.2,1.12,marble,M.GRANITE);
 B(0,.04,1.12,32,.1,14.01,0x976644,M.BRICK,.65);
 for(let j of [-1,0,1]){
  const u=j*10.2;
  B(u,.14,1.13,8.4,.14,10.7,0xbc9768,M.BRICK);
  for(let k of [-1,0,1]){
   let x=u+2.1*k;
   B(x,.29,1.16,1.9,.25,3.76,oak,M.WOOD,.49);
   for(let r of [-1,1]){
    B(x+.43*r,.54,1.63,.696,.04,2.74,0x2e2222,M.METAL);
    F.W(x+.43*r,2.35,.53,1.85,M.LIGHT,0xffb754,.6,{up:.38+.22*(k+1)});
    B(x+.15*r,.61,2.25,.04,.057,.52,gold,M.GOLD);
   }
   F.win(x,6.45,1.34,3.03,M.ARCH,dark,.42+.21*k+j*.03,.48);
  }
  for(let z of [5.08,10.19,10.46])B(u,.24,z,8.5,.55,.22,trim);
  F.col(u,3.31,10.6,.048,5.14,M.METAL,iron,5);
  F.col(u,3.31,10.17,.43,.54,M.GOLD,gold,12,{R:.18});
  for(let k=-2;k<=2;k++)F.col(u+k*.24,3.31,10.49,.095,.42,M.LIGHT,0xffc979,6,{up:3.84});
  // The intrados and archivolts are continuous on both halves of each arch.
  function arch(t,r=0){let a=t*PI/2;return [u+(4.03+r)*sin(a),10.43+(3.97+r)*cos(a)*(1-.23*abs(t))]}
  for(let i=-14;i<14;i++){
   let t=i/14,v=(i+1)/14;
   const A=(s,r,d)=>{let [x,z]=arch(s,r);return [x,d,z]};
   quad(A(t,0,.35),A(t,0,6.68),A(v,0,6.68),A(v,0,.35),0xb38a60,.55);
   for(let [r,h,d,c] of [[0,.18,6.88,trim],[.18,.25,6.83,gold],[.25,.62,6.77,trim],[.62,.71,6.89,gold],[.71,.91,6.75,trim]])
    quad(A(t,r,d),A(v,r,d),A(v,h,d),A(t,h,d),c,1.57);
   quad(A(t,.88,6.69),A(v,.88,6.69),[arch(v,.88)[0],6.69,15.58],[arch(t,.88)[0],6.69,15.58],stone);
  }
 }
 B(0,.25,15.52,34.6,6.6,1.16,stone);
 for(let z of [15.47,16.38,16.62,17.05])B(0,.29,z,35.6,6.95,.2,trim);
 F.sign('opera32',0,15.59,15.9,.73,6.89,1.24);
 for(let j of [-1.5,-.5,.5,1.5]){
  let u=j*10.2;
  B(u,.29,1,2.02,5.45,14.59,stone);
  if(abs(j)>1){
   B(u,4.57,1,3.4,2.36,14.9,stone);
   B(u,6.93,2.68,2.42,.11,7.83,trim);B(u,7.04,2.96,2.07,.05,7.29,0xb99b79);
   for(let k=0;k<3;k++)F.sign('tile321',u,3.26+k*2.16,1.23,1.88,7.1,.69)
  }else for(let side of [-.59,.59]){
   let x=u+side;
   F.col(x,6.57,2.56,.474,7.97,M.STONE,trim,12,{R:.39,up:1.67});
   for(let [z,r,h]of [[2.33,.61,.33],[2.86,.53,.14],[10.1,.46,.19],[10.41,.57,.36],[10.75,.72,.39]])F.col(x,6.57,z,r,h,M.STONE,trim,10,{up:1.49})
  }
  let w=abs(j)>1?3.8:2.89;
  for(let [z,wd,t]of [[1,w+.27,.37],[1.37,w,1],[2.37,w+.24,.22],[10.97,w,.34],[11.31,w-.23,4.14],[15.45,w+.1,.47],[15.92,w+.5,1.16],[17.06,w+.87,.29]])B(u,5.03,z,wd,2.37,t,trim);
  for(let k=-5;k<=5;k++)B(u+k*(w+.18)/11,7.42,15.98,.108,.16,.88,stone);
  F.col(u,6.12,17.36,.65,2.1,M.STONE,trim,8,{up:1.6});F.col(u,6.12,19.46,.71,.68,M.GOLD,gold,8,{R:.095,up:1.7});F.col(u,6.12,20.14,.068,.49,M.GOLD,gold,6)
 }
 for(let s of [-1,1]){
  for(let z of [.2,1.04,9.45,13.68,14])B(s*20,-.09,z,6.58,.36,.29,z<1.1?marble:trim);
  let [x,y]=F.at(s*23.31,-40.35,0),G=R.frame(x,y,-s*TY,s*TX);
  G.up=.68;
  for(let z of [.15,.94,8.66,13.63])G.B(0,0,z,80.63,.28,.27,z<1?M.GRANITE:M.STONE,z<1?marble:trim);
  for(let i=-6;i<=6;i++){
   let u=i*5.86;
   G.B(u+2.88,0,1.21,.49,.32,12.43,M.STONE,trim);
   G.B(u+2.88,.31,12.83,.81,.25,.65,M.STONE,trim);
   G.win(u,2.19,2.24,4.75,M.ARCH,trim,.44+.32*cos(i),.065);
   G.win(u,9.43,2.12,3.06,M.ARCH,trim,.42+.29*sin(i),.073);
   if(i%2===0)G.W(u,1.48,2.56,.12,M.LIGHT,0xffcb79,.33,{up:1.6});
  }
 }
 const [rx,ry]=F.at(0,-80.75,0),G=R.frame(rx,ry,-TX,-TY);G.up=.84;
 G.B(0,0,0,41,13.8,13.1,M.BRICK,stone,{back:1});
 for(let z of [.23,1.1,5.87,12.34,12.83])G.B(0,13.8,z,41.62,.49,.26,M.STONE,z<1.1?marble:trim);
 for(let j=-5;j<=5;j++){
  let u=j*3.49;
  if(abs(j)<=1)G.win(u,1.05,2.51,4.21,M.GOTHIC,trim,.31,13.91);
  else G.win(u,1.41,1.77,3.62,M.ARCH,trim,.5+.35*cos(j),13.88);
  G.win(u,6.74,1.72,3.47,M.ARCH,trim,.5+.37*sin(j),13.88);
  G.B(u+1.72,13.81,1,.32,.31,11.19,M.STONE,trim)
 }
 G.B(0,13.8,5.43,11,2.4,.33,M.GRANITE,marble);G.sign('opera32',0,10.88,14,1.13,14,1.39);
 for(let i=0;i<6;i++)G.B(0,13.8,i*.16,13,3.83-i*.53,.18,M.GRANITE,marble);
}
models.set(19,opera32);
const op32=(u,d)=>[OX+TX*u+TY*d,OY+TY*u-TX*d];
for(let [a,b,c,d]of [[-23.3,0,-23.3,-80.7],[23.3,0,23.3,-80.7],[-23.3,-80.7,23.3,-80.7],[-23.3,0,23.3,0],[-20.5,-94.55,20.5,-94.55],[-20.5,-80.7,-20.5,-94.55],[20.5,-80.7,20.5,-94.55],[-19.6,10.69,19.6,10.69],[-19.6,10.69,-19.6,0],[19.6,10.69,19.6,0],[-6.5,-98.4,6.5,-98.4]])register32(...op32(a,b),.11,...op32(c,d),'theatre');
function lotus32(R){
 let F=R.frame(-314.25,-447.45,1,0);
 const c=0x76473a,b=0x473b30;
 for(let [z,r,h,m,col]of [[0,16.84,.45,M.GRANITE,c],[.45,16.86,.13,M.SNOW,ice],[.59,16.23,.02,M.FLAT,0x425b6a],[.61,4.1,.62,M.GRANITE,c],[1.23,3.8,.14,M.SNOW,ice],[1.37,2.1,.88,M.GRANITE,c],[2.25,2.35,.18,M.GOLD,b]]){
  F.col(0,0,z,r,h,m,col,64,{up:.61});for(let i=0;i<64;i++){
   let a=i*PI/32,t=a+PI/32,V=w=>F.at(r*cos(w),r*sin(w),z+h),o=F.at(0,0,z+h);R.quad(o,V(a),V(t),o,[0,0],[1,1],m,col,.24)
  }
 }
 for(let i=0;i<12;i++){
  let a=i*PI/6;
  for(let j=0;j<6;j++){
   const P=(s,u)=>{let t=a+u*.255*sin(PI*s),r=.67+1.48*sin(s*2.31)+s*.31;return F.at(r*cos(t),r*sin(t),2.42+s*3.6)};
   R.quad(P(j/6,-1),P(j/6,1),P((j+1)/6,1),P((j+1)/6,-1),[0,0],[1,1],M.METAL,0x806343,.54)
  }
 }
}
put(-314,-447,lotus32);
for(let i=0;i<40;i++){
 const p=a=>[-314.25+16.84*cos(a),-447.45+16.84*sin(a)];
 register32(...p(i*PI/20),.09,...p((i+1)*PI/20),'fountain')
}
// House typologies follow the low-rise footprints, excluding named businesses.
// Region 1: the old city, region 2: villas, region 3: mixed inner neighbourhoods.
function hovli32(R,j,p,H){
 const [zone,x,y,rx,ry,meters]=TASH.houses32[j],old=zone===1,modern=zone===2,seed=rnd1(j,29);
 let edges=realEdges(p),front,best=-Infinity;
 const tones=old?[0xc19b76,0xb5ae99,0xcfbc96,0xc59770,0xc2b198]:modern?[0xdfc6a8,0xd4cbb3,0xcfb092,0xb89580,0xb1b7b6]:[0xb6a591,0xd2ba98,0xb8b3a4,0xceb398,0xaaa295];
 const stone=tones[j%5],plaster=(j%3===0||modern&&j%2===0)?M.BRICK:M.PLASTER,skirt=[0x605956,0x775c4e,0x635149,0x71695d][j%4];
 let near=meters<23,upper=H>=5.88,flat=H<3.41;
 for(let e of edges){
  let len=Math.hypot(rx-e.x,ry-e.y)||1;
  let facing=((rx-e.x)*e.ty-(ry-e.y)*e.tx)/len;
  let score=facing*12+min(e.L,10)*.96-len*.38;
  if(score>best&&e.L>3.3){front=e;best=score}
 }
 for(let hole of yards[j]||[])edges.push(...realEdges(hole,true));
 for(let e of edges){
  const L=e.L;if(!(L>.1))continue;
  let F=FR(R,e,.196),face=e===front&&near;
  F.W(0,0,L,H,plaster,stone,0,{seed,p:2,q:1});
  if(L<1.1)continue;
  F.W(0,H-.24,L,.19,M.METAL,skirt,.034);
  if(!face){
   if(L>3.75&&meters<37){
    if(old&&meters<16&&L>5.2){
     F.W(0,.05,L,.47,M.GRANITE,skirt,.029);
     F.B(0,0,H-.24,L,.195,.14,M.WOOD,skirt);
     if(!upper)for(let t=-L/2+.85;t<L/2;t+=2.75)F.W(t,2.13,1.09,.39,M.LATTICE,0x806c54,.072,{p:.22,q:.18});
     if(L>7&&j%2===1){F.B(L/2-.25,0,.08,.087,.15,H-.23,M.METAL,0x776556);F.W(0,.64,L,.058,M.STONE,0xdcb986,.054)}
    }
    let n=min(6,Math.floor(L/3.4));
    for(let i=0;i<n;i++){
     let a=(i+.5)*L/n-L*.5;
     if(upper||!old||j%3===1&&meters>=16)F.win(a,upper?H-2.54:1.36,1.26,1.37,M.WIN,ivory,rnd1(j,e.x+i),.038)
    }
   }
   continue
  }
  F.up=modern?.41:.29;
  F.W(0,0,L,.55,M.GRANITE,skirt,.025);
  F.B(0,0,H-.24,L+.24,.338,.19,M.WOOD,skirt);
  let w=min(L-.59,modern?4.13:3.63),h=min(H-.52,modern?3.08:2.86),g=(L-w-.61)*(.5-(j%2));
  let patio=L-w;
  if(L>4.2){
   F.B(g,0,.09,w+.27,.117,h+.21,M.STONE,ivory);
   F.W(g,.112,w,h,M.METAL,iron,.13);
   F.sign('gate32'+j%4,g,.12,w,h,.088,.43);
   for(let side of [-1,1]){
    F.B(g+side*(w*.5+.12),0,.09,.25,.288,h+.38,M.BRICK,modern?stone:0xb6926c);
    F.B(g+side*(w*.5+.12),.23,h+.25,.33,.09,.15,M.STONE,ivory)
   }
   F.B(g,0,h+.27,w+.92,.68,.13,M.METAL,iron);
   if(j%3)F.W(g,h+.17,.48,.104,M.LIGHT,0xffc874,.297,{up:1.8});
   if(upper&&modern){
    F.B(g,.01,h+.39,w+.5,.69,.135,M.STONE,ivory);
    F.W(g,h+.52,w+.42,.76,M.LATTICE,iron,.64,{p:.32,q:.26});
    F.B(g,.606,h+1.27,w+.53,.09,.056,M.METAL,iron)
   }
  }else F.B(0,0,.1,1.56,.135,2.32,M.WOOD,0x62442b);
  if(patio>2.7){
   let n=min(6,max(1,Math.floor(patio/3.63))),dw=(patio-.68)/n;
   for(let i=0;i<n;i++){
    let u=(g<0?1:-1)*(L*.5-.12-dw*(i+.5));
    let winW=min(1.61,dw*.57);
    if(old&&j%3!==1){
     F.W(u,2.18,winW,.4,M.LATTICE,0x786552,.038,{p:.18,q:.19});
     if(i===0&&dw>3.2)F.B(u-.15,.06,.25,1.15,.1,1.89,M.WOOD,skirt)
    }else{
     F.win(u,1.04,winW,1.61,M.WIN,ivory,rnd1(j,i),.075);
     F.B(u,0,.93,winW+.32,.23,.09,M.STONE,ivory);
     if(!modern)for(let n=-2;n<=2;n++)F.W(u+winW*n/5,1.04,.03,1.61,M.METAL,iron,.134)
    }
   }
  }
  if(upper){
   const n=Math.max(1,Math.floor(L/3.48));for(let i=0;i<n;i++){
    let u=(i+.5)*L/n-L*.5;
    F.win(u,H-2.58,1.58,1.69,modern&&j%3===0?M.ARCH:M.WIN,ivory,rnd1(j+i,3),.089)
   }
  }
  if(!modern&&L>6.4){
   const gas=0xbb8936,z=min(H-.34,h+.61);
   F.B(0,.32,z,L,.065,.068,M.METAL,gas);
   let u=(L/2-.19)*Math.sign(g);F.B(u,.31,.62,.067,.072,z-.6,M.METAL,gas);
   F.B(u,.24,1.35,.24,.17,.26,M.METAL,0x77736b);
   if(old&&j%3===0&&meters>4.48){
    for(let i=0;i<5;i++)F.B(g+w*(i/4-.5),.25,h+.48,.052,1.51,.063,M.METAL,iron);
    for(let d of [.71,1.42,1.75])F.B(g,d,h+.46,w+.31,.059,.056,M.WOOD,skirt)
   }
  }
  if(L>8.3&&j%3===0)F.sign('tile32'+j%2,-Math.sign(g)*(L/2-.34),.67,.48,2.13,.08,.46)
 }
 // Corrugated hip roof over regular houses. Preserve irregular courtyards.
 if(!flat&&edges.length===4&&front&&Math.abs(edges[0].tx*edges[1].tx+edges[0].ty*edges[1].ty)<.14){
  let n=edges[0].L>edges[1].L?0:1,e=edges[n],c=edges[n+2],lift=Math.min(2.01,.174*edges[n+1].L);
  let tip=s=>[(e.x+c.x)/2+s*e.tx*e.L*.292,(e.y+c.y)/2+s*e.ty*e.L*.292,H+lift];
  let pitch=[tip(-1),tip(1),tip(1),tip(-1)];
  for(let m=0;m<4;m++){
   let E=edges[(n+m)%4],l=pitch[m],r=pitch[(m+1)%4];
   R.quad([...E.a,H],[...E.b,H],r,l,[0,0],[E.L,4.1],M.SNOW,ice);
   if(m%2===0&&near){
    let A=FR(R,E),roof=[0x65717a,0x805447,0x42595c][j%3];A.W(0,H-.31,E.L,.25,M.RUST,roof,.039);
    for(let k=1;k<6;k++){
     let v=k/6,x=E.a[0]*(1-v)+E.b[0]*v,y=E.a[1]*(1-v)+E.b[1]*v,t=l[0]*(1-v)+r[0]*v,u=l[1]*(1-v)+r[1]*v;
     R.quad([x,y,H+.021],[x+.03,y+.03,H+.021],[t+.03,u+.03,H+lift+.021],[t,u,H+lift+.021],[0,0],[1,1],M.METAL,0x979da2)
    }
   }
  }
 }else realRoof(R,p,yards[j],H+.01)
}
for(let key of Object.keys(TASH.houses32)){
 const j=+key;if(keep30.has(j)||models.has(j)&&!newWalls.has(j))continue;
 models.set(j,hovli32);newWalls.delete(j)
}
// Low-key public furniture, positioned in spaces checked against road and building outlines.
for(let [x,y,a,style]of TASH.street32)put(x,y,R=>{
 if(street(x,y).beyond<1.62)return;
 let F=R.frame(x,y,cos(a),-sin(a));F.up=.23;
 if(style===0){
  F.col(0,0,0,.056,3.27,M.METAL,0x777c7e,6);
  F.B(0,0,2.36,.71,.065,.86,M.METAL,iron,{back:1});
  F.sign('bus32',0,2.37,.69,.83,.033,.84);
  prop32(x,y,.09,0,0,'pole')
 }else if(style===1||style===2){
  bench(R,x,y,-a)
 }else if(style===3){
  F.B(0,-.39,0,2.86,.78,.49,M.GRANITE,0x726357,{back:1});
  F.B(0,-.32,.52,2.59,.64,.44,M.HEDGE,0x425544,{back:1});
  prop32(x,y,.43,2.1,-a,'planter')
 }else{
  const c=style===4?0x344c4e:0x3b4149;
  F.col(0,0,0,.278,.86,M.METAL,c,10,{R:.34});
  F.col(0,0,.74,.345,.042,M.STONE,0x988266,10);
  F.col(0,0,.86,.363,.08,M.METAL,iron,10);
  F.B(0,-.3,.94,.66,.6,.051,M.METAL,c);
  prop32(x,y,.34,0,0,'bin')
 }
});
for(const [x,y,X,Y]of TASH.lines32){
 const l=Math.hypot(X-x,Y-y),tx=(X-x)/l,ty=(Y-y)/l;
 put((x+X)/2,(y+Y)/2,R=>{
  const F=R.frame(x,y,tx,ty);F.up=.075;
  for(let u of [0,l]){
   F.col(u,0,.02,.136,6.07,M.GRANITE,0xaaa59a,6,{R:.086});
   F.B(u,-.505,5.76,.109,1.01,.113,M.METAL,iron,{back:1});
   F.col(u,0,.12,.143,.71,M.STONE,ivory,6);
   for(let d of [-.4,.4])F.col(u,d,5.86,.056,.16,M.STONE,ivory,5)
   prop32(u?X:x,u?Y:y,.14,0,0,'pole')
  }
  for(let d of [-.4,.4]){
   const v=t=>F.at(l*t,d,6.02-1.54*t*(1-t));
   for(let i=0;i<7;i++){
    let a=v(i/7),b=v((i+1)/7);
    R.quad(a,b,[b[0],b[1],b[2]+.027],[a[0],a[1],a[2]+.027],[0,0],[1,1],M.METAL,iron)
   }
  }
 })
}
for(let [x,y,X,Y]of TASH.drain32)put((x+X)/2,(y+Y)/2,R=>{
 let l=Math.hypot(X-x,Y-y),F=R.frame(x,y,(X-x)/l,(Y-y)/l);
 const rect=(u,w,d,h,z,c)=>R.quad(F.at(u,d,z),F.at(u+w,d,z),F.at(u+w,d+h,z),F.at(u,d+h,z),[0,0],[w,h],M.GRANITE,c);
 rect(0,l,-.21,.42,.013,0x878681);rect(0,l,-.136,.272,.018,0x383839);
 for(let i=0;i<3;i++)rect(i*l/3+2,1.78,-.24,.48,.023,0xbcbec2)
});

for(const [j,fn] of models){
 const [h,p]=homes[j],n=p.length/2-1;
 let x=0,y=0;for(let k=0;k<n;k++){x+=p[2*k]/n;y+=p[2*k+1]/n}
 put(x,y,R=>fn(R,j,p,h))
}
function loadTile(k){
 let jobs=extra.get(k);if(!jobs)return;
 let R=realBatch();for(let fn of jobs)fn(R);if(R.size)return R.finish()
}
return {models,newWalls,loadTile}
};
