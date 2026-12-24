// Local geometry: +X passenger side, +Y up, -Z forward. One instanced batch per silhouette.
window.streetLife=function({T,world,lightUniforms,WORLD_LIGHT,ways,cells,street,keyCell,structs,closest,deckAt,structureIds,spanNear31,projectionCity}){
const {sin,cos,PI,abs,min,max,hypot,atan2,floor}=Math;
let seed=871804;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),pick=a=>a[floor(rand()*a.length)],wrap=a=>atan2(sin(a),cos(a));
const [,foot,parking]=TASH.urban,grid=new Map(),near=new Map(),at=(map,x,y,v)=>{let k=keyCell(x,y);if(!map.has(k))map.set(k,[]);map.get(k).push(v)};
const plate=document.createElement('canvas');plate.width=512;plate.height=128;const q=plate.getContext('2d');
q.fillStyle='#ecebe0';q.fillRect(0,0,512,128);q.fillStyle='#171e25';q.fillRect(96,0,6,128);q.textBaseline='middle';q.font='bold 69px Arial';q.fillText('01',7,66,82);q.font='bold 82px Arial';q.fillText('D 705 DD',117,69,319);q.fillStyle='#137891';q.fillRect(449,26,55,14);q.fillStyle='#019750';q.fillRect(449,51,55,14);q.fillStyle='#186da0';q.font='bold 34px Arial';q.fillText('UZ',452,90);
const plates=document.createElement('canvas');plates.width=512;plates.height=1024;
const ink=plates.getContext('2d');
['D 705 DD','A 184 BA','B 761 AB','J 582 AA','O 350 SA','K 288 KA','V 401 AB','M 657 MA'].forEach((text,i)=>{
 ink.drawImage(plate,0,i*128);ink.fillStyle='#e9eae0';ink.fillRect(110,i*128+9,332,112);ink.fillStyle='#171e25';ink.font='bold 82px Arial';ink.textBaseline='middle';ink.fillText(text,117,i*128+69,319)
});
const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...lightUniforms,sign30:{value:new T.CanvasTexture(plates)},wheel30:{value:new T.Vector2()}},
vertexShader:`
attribute vec4 pigment, state30;
attribute float joint;
varying vec3 P,N;
varying vec2 U;
varying vec4 C;
uniform float airTime;uniform vec2 wheel30;
void main(){
 vec3 v=position;C=pigment;U=uv;
 float role=state30.w;
 if(C.w<-.5){C.rgb*=state30.xyz;C.w=joint==0.?5.:0.;}
 if(abs(joint)>5.){
  vec3 hub=vec3(sign(joint)*.889,.332,abs(joint)<6.5?-1.43252:1.42308);
  v-=hub;
  float c=cos(wheel30.x),s=sin(wheel30.x);
  v.yz=mat2(c,s,-s,c)*v.yz;
  if(abs(joint)<6.5){float t=wheel30.y;v.xz=mat2(cos(t),sin(t),-sin(t),cos(t))*v.xz;}
  v+=hub;
 }else if(abs(joint)>0.){
  float a=abs(joint),s=sign(joint),ph=airTime*5.93+state30.y*41.;
  if(a<3.){float angle=s*sin(ph)*(a<1.5?.48:-.35)*role;
   float y=a<1.5?.89:1.42;
   vec2 t=vec2(v.y-y,v.z);v.yz=vec2(y,0.)+mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*t;
   if(a<1.5)v.y+=max(0.,v.z)*.17*role;
  }else if(a<4.)v.z+=.043*sin(airTime*2.1+state30.x*22.)*(1.-role);
  else if(a<5.)v.x+=.024*sin(airTime*1.56+state30.y*25.);
  if(a<5.)v.y+=.022*abs(sin(ph))*role;
 }
 if(C.w>7.5&&C.w<8.5){C.w=role*.54;C.r+=min(.1,role*.03);}
 if(C.w>8.5&&C.w<9.5)C.w=role>.5?2.8:0.;
 if(C.w>9.5){float row=C.w>10.5?1.+floor(7.*fract(state30.r*61.+state30.g*42.+C.w*.37)):0.;U.y=(7.-row+U.y)/8.;C.w=10.;}
 P=(instanceMatrix*vec4(v,1.)).xyz;N=normalize(mat3(instanceMatrix)*normal);
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,fragmentShader:WORLD_LIGHT+`
uniform sampler2D sign30;
varying vec3 P,N;
varying vec2 U;
varying vec4 C;
void main(){
 vec3 n=normalize(N),eye=normalize(cameraPosition-P);
 if(dot(n,eye)<0.)n=-n;
 vec3 c=C.rgb;float g=C.w;
 if(g>9.5){c=texture2D(sign30,U).rgb;g=.34;}
 float f=pow(1.-max(0.,dot(eye,n)),3.);
 vec3 r=reflect(-eye,n);
 vec3 lit=winterLight(P,n)*.69+vec3(.159,.172,.2)+.065*n.y;
 vec3 a=c*c*(lit+min(g,4.));
 if(g>5.5&&g<6.5){float d=dot(r.xz,vec2(1.,.6));
 float line=smoothstep(.74,.99,cos(d*23.+r.y*19.));
 a=c*c*lit*.52+.002+vec3(.017,.034,.064)*(.56+.6*r.y+f)+vec3(.058,.051,.038)*line*max(0.,r.y);
 a+=vec3(.102,.084,.071)*pow(max(0.,cos(r.x*26.+r.z*11.)),28.)*smoothstep(-.17,.38,r.y);}
 else if(g>4.5&&g<5.5){float rim=pow(.5+.5*cos(r.x*11.-r.z*5.+r.y*17.),5.);
 a=c*c*(lit*(.7+.26*abs(r.x))+.028)+vec3(.036,.049,.077)*(.09+f+max(r.y,0.))+.12*vec3(.86,.75,.58)*rim*max(0.,r.y);
 a+=vec3(.067,.092,.15)*pow(abs(n.y),8.)*(.2+.8*rim);}
 gl_FragColor=vec4(winterFog(a,P),1.);
}`});
function batch(make,limit){
 let p=[],c=[],uv=[],j=[],ix=[],part=0;
 function face(a,b,d,e,col,glow=0){
 let n=p.length/3;for(let t of [a,b,d,e]){p.push(...t);c.push((col>>16)/255,((col>>8)&255)/255,(col&255)/255,glow);j.push(part)}
 ix.push(n,n+1,n+2,n,n+2,n+3);uv.push(0,0,1,0,1,1,0,1)}
 function box(x,y,z,w,h,l,col,g=0){
 let X=x+w/2,Y=y+h/2,Z=z+l/2;x-=w/2;y-=h/2;z-=l/2;
 let a=[x,y,z],b=[X,y,z],d=[X,y,Z],e=[x,y,Z],A=[x,Y,z],B=[X,Y,z],D=[X,Y,Z],E=[x,Y,Z];
 for(let s of [[a,b,B,A],[b,d,D,B],[d,e,E,D],[e,a,A,E],[A,B,D,E],[e,d,b,a]])face(...s,col,g)}
 function cyl(x,y,z,r,R,h,col,n=8,axis=1,g=0,scale=1){
 let pt=(a,s,l)=>axis===0?[x+l,y+s*cos(a),z+s*sin(a)]:axis===2?[x+s*cos(a),y+s*sin(a),z+l]:[x+s*cos(a),y+l,z+s*sin(a)*scale];
 for(let i=0;i<n;i++){let a=i*2*PI/n,b=(i+1)*2*PI/n;face(pt(a,r,0),pt(b,r,0),pt(b,R,h),pt(a,R,h),col,g);
 face(pt(a,R,h),pt(b,R,h),pt(b,0,h),pt(a,0,h),col,g)}}
 make({face,box,cyl,set:v=>part=v});
 const geo=new T.BufferGeometry(),attr=(name,a,n)=>geo.setAttribute(name,new T.Float32BufferAttribute(a,n));
 attr('position',p,3);attr('pigment',c,4);attr('uv',uv,2);attr('joint',j,1);geo.setIndex(ix);geo.computeVertexNormals();
 let state=new T.InstancedBufferAttribute(new Float32Array(4*limit),4);geo.setAttribute('state30',state);
 let mesh=new T.InstancedMesh(geo,mat,limit);mesh.frustumCulled=false;mesh.count=0;world.add(mesh);
 const obj=new T.Object3D();
 return {mesh,begin(){mesh.count=0},add(x,y,z,a,col,mode=0,s=1,pitch=0,roll=0){
 let i=mesh.count;if(i>=limit)return;
 obj.position.set(x,z,-y);obj.rotation.set(pitch,-a,roll,'YXZ');obj.scale.setScalar(s);obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix);
 state.setXYZW(i,(col>>16)/255,((col>>8)&255)/255,(col&255)/255,mode);mesh.count++},
 finish(){mesh.visible=mesh.count>0;mesh.instanceMatrix.needsUpdate=state.needsUpdate=true}}
}
// Section lofts, wheel wells, bumpers, glazing and trim
function vehicle(type){return ({face:F,box:B,cyl:D,set})=>{
 const own=type===0,van=type===3,suv=type===2,old=own||type===4,W=van?.77:suv?.947:.892,L=own?2.36:van?1.93:suv?2.31:type===4?2.12:2.26;
 const black=0x11141a,silver=0xb0b7bf,glass=0x182535,bot=van?.88:suv?.97:old?.885:.93,top=van?1.92:suv?1.734:old?1.414:1.51;
 let poly=[];
 function ring(z,w,y,b=.22){
 return [[-w*.85,b,z],[-w,b+.12,z],[-w,y-.13,z],[-w*.972,y-.033,z],[-w*.75,y,z],[0,y+.024,z],[w*.75,y,z],[w*.972,y-.033,z],[w,y-.13,z],[w,b+.12,z],[w*.85,b,z]]}
 function join(a,b,tint,k=0){for(let i=0;i<a.length-1;i++)F(a[i],a[i+1],b[i+1],b[i],tint,k)}
 for(let [z,w,y] of [[-L,.912,bot-.134],[-L+.21,.982,bot-.08],[-L*.6,1,bot-.027],[-.63,1,bot],[.45,1,bot+.025],[1.43,1,bot+.043],[L-.19,.988,bot+.033],[L,.927,bot-.012]])poly.push(ring(z,w*W,y));
 for(let i=1;i<poly.length;i++)join(poly[i-1],poly[i],0xffffff,-1);
 for(let pts of [poly[0],poly.at(-1)])for(let i=0;i<5;i++)F(pts[i],pts[i+1],pts[9-i],pts[10-i],0xffffff,-1);
 let z0=van?-1.76:old?-1.065:-1.27,z1=van?-1.41:old?-.433:-.47,z2=van?1.68:suv?1.43:.92,z3=van?1.81:suv?1.853:1.61;
 const roof=van?.94:.791,edge=.96;
 function cross(z,y,w,h){return [[-W*w,y,z],[-W*w*.78,y+h*.72,z],[0,y+h,z],[W*w*.78,y+h*.72,z],[W*w,y,z]]}
 let bottom=cross(z0,bot-.03,edge,.06),A=cross(z1,top-.068,roof,.063),C=cross(z2,top-.065,roof,.063),tail=cross(z3,bot+.011,edge,.065);
 join(bottom,A,glass,6);join(A,cross(z1+.11,top-.039,roof,.055),0xffffff,-1);join(cross(z1+.11,top-.039,roof,.055),cross(z2-.15,top-.039,roof,.055),0xffffff,-1);join(cross(z2-.15,top-.039,roof,.055),C,0xffffff,-1);join(C,tail,glass,6);
 for(let s of [-1,1]){
 let t=s*W;
 function side(q,r,h=0){return [t*(edge+(roof-edge)*r)+s*h,bot-.03+.041*q+(top-.038-bot)*r,z0+(z3-z0)*q+r*(z1-z0+(z2-z1-z3+z0)*q)]}
 function win(l,r,b,e,col,k=0,h=0){F(side(l,b,h),side(r,b,h),side(r,e,h),side(l,e,h),col,k)}
 win(0,1,0,1,0xffffff,-1);
 win(.027,.888,.065,.931,black,0,.012);
 win(.04,.49,.102,.895,glass,6,.018);win(.533,.867,.102,.895,glass,6,.018);
 win(.03,.89,.048,.071,silver,.07,.025);
 if(van||suv)win(.89,.982,.084,.9,glass,6,.014);
 B(t*.993,.49,0,.038,.061,2*L-.3,black);
 B(t*.985,.262,0,.041,.091,2.23,black);
 for(let z of [-.02,1.02]){B(t*1.006,bot-.165,z,.044,.042,.188,old?black:silver);B(t*1.005,bot-.31,z+.19,.009,.51,.012,0x252735)}
 B(t,.962,z0+.3,.216,.06,.083,black);B(t*1.144,1.012,z0+.3,.214,.122,.161,0xffffff,-1);B(t*1.144,1.012,z0+.387,.17,.082,.014,0x526070,6);
 if(suv)B(s*.56,top+.033,.45,.059,.052,1.96,black);
 let R=suv?.366:van?.285:.332;
 for(let z of [-L*.607,L*.603]){
 D(t*.86,R,z,R+.04,R+.04,s*.14,black,own?28:12,0);
 if(own)set(s*(z<0?6:7));
 D(t*.91,R,z,R,R,s*.15,0x15161b,own?28:12,0);
 D(t*1.087,R,z,R*.698,R*.698,s*.016,silver,own?28:12,0);
 D(t*1.111,R,z,R*.61,R*.61,s*.013,0x282832,own?24:10,0);
 let N=own?14:6;
 for(let i=0;i<N;i++){
 let pt=(a,k)=>[t*1.136,R+R*k*cos(a),z+R*k*sin(a)],a=i*2*PI/N;
 F(pt(a-.22,.18),pt(a+.22,.18),pt(a+.18,.635),pt(a,.635),silver,.04)}
 D(t*1.14,R,z,.064,.063,s*.014,black,9,0);set(0);
 }
 B(s*.536,.676,L+.016,.535,.221,.063,0x370d19);
 B(s*.535,.709,L+.052,.502,.104,.028,0xe21919,8);
 B(s*.64,.615,L+.053,.303,.053,.026,old?0xfd811b:0xb12129,.21);
 B(s*.369,.612,L+.053,.181,.044,.026,0xe5e6e9,.19);
 B(s*.55,.607,-L-.016,.517,.227,.065,black);
 if(old){for(let k of [.429,.657]){D(s*k,.619,-L-.055,.102,.102,-.018,silver,16,2);D(s*k,.619,-L-.076,.086,.086,-.012,0xffebc5,16,2,9)}}
 else B(s*.56,.64,-L-.058,.422,.121,.026,0xf4f4ff,9);
 if(own)for(let k=0;k<2;k++)D(-.586+k*.094,.207,L-.021,.049,.049,.119,0x555563,12,2);
 if(own){B(s*.135,.613,-L-.033,.243,.233,.046,silver);
 B(s*.135,.613,-L-.062,.21,.207,.024,black);
 for(let i=-3;i<=3;i++)B(s*.135+i*.027,.612,-L-.079,.009,.19,.013,0x595b5d);}
 else if(van){
 B(s*.622,1.064,L+.037,.103,.319,.077,0xb2151b,8);
 B(s*.659,.829,0,.23,.09,3.32,0xd67527);
 B(s*.664,.744,0,.219,.049,3.29,0x30436a)
 }else if(suv){
 B(s*.634,1.024,L-.138,.213,.306,.23,0xbb2026,8);
 B(s*.587,.326,0,.73,.046,2.61,black)
 }else if(type===1){
 B(s*.456,.814,L+.027,.379,.07,.019,0xd2151a,8);
 B(s*.701,.751,L+.018,.191,.15,.07,0xde221f,8);
 B(s*.146,.775,L+.066,.283,.026,.024,silver)
 }
 }
 if(!own){
 B(0,.61,-L-.044,.612,.243,.033,black);
 for(let k=0;k<3;k++)B(0,.543+.066*k,-L-.068,.59,k===1?.031:.014,.019,silver);
 if(!suv)for(let t of [-1,1]){B(0,t<0?.61:.809,t*(L+.087),.118,.041,.017,0xe9a436,.14);B(0,t<0?.61:.809,t*(L+.089),.061,.059,.017,0xe9a436,.14)}
 }
 for(let s of [-1,1]){
 B(0,.37,s*L,1.737*W,.198,.141,0xffffff,-1);
 B(0,.444,s*(L+.066),1.769*W,.072,.047,black);
 B(0,.254,s*(L+.018),1.691*W,.062,.079,black);
 let y=s>0?.62:.37,z=s*(L+.096);
 B(0,y,z,.502,.139,.036,black);F([-.233*s,y-.056,z+s*.022],[.233*s,y-.056,z+s*.022],[.233*s,y+.056,z+s*.022],[-.233*s,y+.056,z+s*.022],0xffffff,10+type)
 }
 if(own){
 for(let s of [-1,1]){
 B(s*.486,.828,L+.025,.658,.015,.024,0xe6e0d5,.1);
 B(s*.537,.68,L+.084,.517,.014,.013,black);
 for(let i=0;i<9;i++)B(s*(.31+.054*i),.722,L+.072,.009,.091,.01,0x761915,.9);
 B(s*.559,.721,L+.086,.41,.017,.013,0xff5643,.93);
 B(s*.353,.765,L+.032,.129,.011,.01,0xd0d6dc,.081);
 B(s*.821,.39,0,.08,.111,3.73,black);
 B(s*.27,.931,1.46,.29,.016,.17,0x181820)
 }
 B(0,.855,L+.019,1.5,.035,.054,0x242d3d);
 D(0,.802,L+.016,.049,.049,.016,0xdce4ef,18,2);D(0,.802,L+.034,.04,.04,.006,0x125495,14,2);
 B(0,.966,1.395,.34,.031,.024,0xbc0b10,8);
 for(let i=0;i<8;i++){let f=.1+i*.092;let a=C[0],b=tail[0],z=a[2]*(1-f)+b[2]*f,y=a[1]*(1-f)+b[1]*f;B(0,y+.067,z+.012,1.17,.003,.005,0x534844)}
 }
 D(0,.024,0,W*1.12,W*1.12,.003,0x33323a,14,1,0,L/W*.94);
 D(0,.029,0,W*1.03,W*1.03,.003,0x14151c,14,1,0,L/W*.95)
}}
function person(style){return ({box:B,cyl:D,set})=>{
 const sit=style===2,phone=style===3,cap=style!==1,pants=style===1?0x323647:0x242632,skin=0xd1a184;
 for(let s of [-1,1]){
 set(s);let x=s*.109;
 if(sit){B(x,.535,-.163,.17,.158,.48,pants);D(x,.124,-.367,.073,.086,.383,pants,6)}
 else D(x,.097,0,.065,.101,.822,pants,7);
 B(x,.079,sit?-.417:-.049,.144,.139,.239,0x191920);B(x,.038,sit?-.414:-.053,.15,.038,.25,0x73675d)
 }
 let y=sit?-.33:0;
 set(4);
 D(0,.768+y,0,.235,.218,.656,0xffffff,10,1,-1,.74);
 D(0,1.424+y,0,.22,.132,.084,0xffffff,8,1,-1,.76);
 B(0,1.131+y,-.172,.014,.606,.021,0x372d29);
 D(0,1.474+y,0,.152,.136,.103,style===0?0xeac89d:0x312e38,10);
 D(0,1.534+y,-.014,.088,.109,.181,skin,9);D(0,1.616+y,.03,.11,.104,.138,0x332322,9);
 B(0,1.618+y,-.108,.031,.033,.036,skin);
 B(0,1.578+y,-.111,.042,.006,.008,0x7d4941);
 for(let s of [-1,1])B(s*.097,1.61+y,-.012,.027,.057,.042,skin);
 if(style===1){B(.231,1.007+y,.012,.086,.24,.29,0x653c30);B(.24,1.238+y,0,.021,.479,.044,0x754f3a)}
 if(style===0){B(.083,1.34+y,-.17,.085,.318,.044,0xd0b087);D(0,1.778+y,0,.047,.033,.054,0xd7d6d5,7)}
 for(let s of [-1,1])B(.044*s,1.65+y,-.115,.019,.011,.013,0x221e23);
 if(cap){D(0,1.688+y,0,.131,.077,.104,0x48454b,10);D(0,1.669+y,0,.129,.13,.052,0xaaa59d,10)}
 else{D(0,1.681+y,0,.118,.086,.091,0x251819,9);B(0,1.547+y,.097,.18,.317,.057,0x33211c)}
 for(let s of [-1,1]){
 set(s*2);let x=.249*s;
 D(x,1.133+y,0,.071,.084,.319,0xffffff,7,1,-1);
 if(phone&&s===1){
 B(x,1.304+y,-.093,.123,.373,.128,0xffffff,-1);
 B(.187,1.523+y,-.088,.092,.127,.091,skin);B(.132,1.59+y,-.084,.032,.169,.092,0x0b0e16)
 }else if(sit||s===1&&style===4){
 set(3);B(x,1.089+y,-.125,.129,.139,.382,0xffffff,-1);B(x,1.1+y,-.357,.092,.094,.127,skin);
 D(x,1.124+y,-.389,.035,.047,.107,0xf6ddb1,8)
 }else {D(x,.894+y,0,.058,.076,.25,0xffffff,7,1,-1);B(x,.869+y,-.013,.094,.135,.107,0x312628)}
 }
 set(0);D(0,.014,0,.232,.232,.008,0x333642,8,1,0,.78)
}}
const cars=[0,1,2,3,4].map(t=>batch(vehicle(t),t?68:1)),humans=[0,1,2,3,4].map(i=>batch(person(i),58)),all=cars.concat(humans);
const coats=[0x68352b,0x282532,0x294050,0x62524d,0xc4a282,0x7d1934,0x263848,0xa5a2ac,0xc37b31,0x295446,0x463752,0x953144,0x373b46],colors=[0xf4f4ea,0xdedfdc,0xf9f6ed,0xf4f6ff,0xe5e7ed,0x303039,0x484956,0x23232b,0x919a9f,0x234663,0x962632];
function auto(x,y,a){return {x,y,a,type:pick([1,1,4,4,1,3,1,4,2,2,2,1]),paint:pick(colors)}}
for(let [x,y,a]of parking)at(grid,x,y,auto(x,y,a));
function addHuman(x,y,a,style,d=0,z=0){at(near,x,y,{x,y,a,style,d,z,phase:rand()*12,tint:pick(coats),s:.89+rand()*.161})}
for(let [x,y,a,d,type] of foot){
 if(type===2){
 let n=rand()>.52?3:2;
 for(let i=0;i<n;i++){let t=i*PI*2/n+a;addHuman(x+.716*sin(t),y+.716*cos(t),t+PI,pick([4,3,4,1]))}
 }else{
 addHuman(x,y,a,pick([0,1,1,3]),d);
 if(type===1&&rand()<.32)addHuman(x+.39*cos(a),y-.39*sin(a),a,0,d)
 }}
for(let [x,y,a]of TASH.seats||[])addHuman(x,y,a,2,0,.067);
const edgeMap=new Map(),out=new Map(),roadPool=[];
function key(x,y){return Math.round(x*5)+','+Math.round(y*5)}
for(let [id,[w,name,p,l,g,lanes,one]]of ways.entries()){
 const span=structureIds.has(id);
 if(!span&&(!g&&w<4.4||l||w<4||(!name&&g<2&&!(spanNear31(p[0],p[1]).length||spanNear31(p.at(-2),p.at(-1)).length)))||/Шевченко/.test(name)&&p[0]<678&&p[0]>450&&p[1]<-1690&&p[1]>-1890)continue;
 for(let sign of (one?[Math.sign(one)]:[1,-1])){
 let prev;
 for(let j=sign>0?0:p.length-2;j>=0&&j<p.length-1&&(sign===1?j<p.length-2:j>0);j+=2*sign){
 let x=p[j],y=p[j+1],X=p[j+2*sign],Y=p[j+1+2*sign],dx=X-x,dy=Y-y,d=hypot(dx,dy);if(d<.18)continue;
 let a=atan2(dx,dy),offset=one?(lanes>1?min(1.6,w*.23):0):min(w*.25,2.02),e={x,y,X,Y,d,a,dx:dx/d,dy:dy/d,offset,g,name,id};
 let k=key(x,y);if(!out.has(k))out.set(k,[]);out.get(k).push(e);
 if(prev)prev.next=e;prev=e;roadPool.push(e);
 for(let i=0;i<=d;i+=66)at(edgeMap,x+e.dx*i,y+e.dy*i,e)
 }
 }}
for(let e of roadPool){
 let best=1.72;
 for(let t of out.get(key(e.X,e.Y))||[]){let v=abs(wrap(t.a-e.a))+(t.name===e.name?0:.29);
 if(v<best&&(!e.next||abs(wrap(e.next.a-e.a))>1.82)){e.next=t;best=v}}
}
// Sample the same centre lines and approach ramps used by the player.
function roadHeight31(e,t){
 const x=e.x+e.dx*t,y=e.y+e.dy*t;let best=Infinity,height=0;
 for(let s of spanNear31(x,y)){
  let align=abs(e.dx*s.dx+e.dy*s.dy)/s.d;
  const same=e.id===s.id;
  if(!same&&(structureIds.has(e.id)||align<.94))continue;
  let p=projectionCity(x,y,s);
  if(same?p.dist>2.4:p.dist>.51||p.t<-.15||p.t>1.15)continue;
  const priority=p.dist+3*(1-align)+(s.id===e.id?-2:0);
  if(priority<best){best=priority;height=p.h}
 }
 return height
}
function heights31(e){
 if(e.sampled)return;e.sampled=true;
 let n=Math.ceil(e.d/2.2),a=[];
 for(let j=0;j<=n;j++)a.push(roadHeight31(e,j*e.d/n));
 if(a.some(v=>abs(v)>.0001)){
  for(let i=1;i<n;i++)if(abs(a[i]-a[i-1])>.48&&abs(a[i+1]-a[i-1])<.55)a[i]=.5*(a[i-1]+a[i+1]);
  // A side road passing a portal at street level must not dive to its deck.
  if(!structureIds.has(e.id)){
   const step=e.d/n*.185+.003;
   for(let i=1;i<=n;i++)a[i]=max(a[i-1]-step,min(a[i-1]+step,a[i]));
   for(let i=n-1;i>=0;i--)a[i]=max(a[i+1]-step,min(a[i+1]+step,a[i]));
  }
  e.rise=a
 }
}
function heightAt31(e,t){
 if(!e.sampled)heights31(e);
 let v=e.rise;if(!v)return 0;
 let j=min(v.length-1,max(0,t/e.d*(v.length-1))),i=min(v.length-2,floor(j));
 return v[i]+(j-i)*(v[i+1]-v[i])
}
for(let e of roadPool){
 if(!structureIds.has(e.id)&&!spanNear31(e.X,e.Y).length)continue;
 heights31(e);
 const options=(out.get(key(e.X,e.Y))||[]).filter(n=>abs(wrap(e.a-n.a))<1.72&&abs(heightAt31(e,e.d)-heightAt31(n,0))<.26);
 if(e.next&&abs(heightAt31(e,e.d)-heightAt31(e.next,0))>.26)e.next=options[0];
 let alt=options.find(n=>n!==e.next&&structureIds.has(n.id)&&abs(wrap(e.a-n.a))<.64);
 if(alt)e.fork=alt
}
let nextSpawn=0,active=[],stationary=[],pedestrians=[],last='',lastCar=null,clock=0;
function gather(map,x,y,d){
 let a=[];for(let i=-d;i<=d;i++)for(let j=-d;j<=d;j++){let arr=map.get(keyCell(x+i*96,y+j*96));if(arr)a.push(...arr)}return a}
function updatePos(o){
 let e=o.e,t=o.t;
 if(o.lane!==e){o.lane=e;o.turn=e.fork&&rand()<.23?e.fork:e.next}
 let r=o.turn,k=r?max(0,1-(e.d-t)/min(6,e.d)):0;
 o.x=e.x+e.dx*t+e.dy*e.offset*(1-k)+(r?r.dy*r.offset*k:0);
 o.y=e.y+e.dy*t-e.dx*e.offset*(1-k)-(r?r.dx*r.offset*k:0);
 o.a=e.a+(r?wrap(r.a-e.a)*k*.6:0);
 let back=e.d-t;
 o.z=heightAt31(e,t);
 if(r&&back<3.8){
   let diff=heightAt31(r,0)-heightAt31(e,e.d);
   o.z+=diff*(1-back/3.8)
 }
 let left=max(0,t-1.33),right=min(e.d,t+1.33);
 o.pitch=Math.atan2(heightAt31(e,right)-heightAt31(e,left),max(.01,right-left))
}
function populate(x,y,initial){
 stationary=gather(grid,x,y,2).filter(o=>{
 if(o.safe31===undefined)o.safe31=!deckAt(o.x,o.y,0,1.44,true);
 return o.safe31});pedestrians=gather(near,x,y,2);
 let pool=Array.from(new Set(gather(edgeMap,x,y,3))).filter(e=>e.next&&e.d>18&&e.g>0&&(e.name||e.g>1));
 for(let i=0;i<pool.length;i++){
 let j=i+floor(rand()*(pool.length-i));[pool[i],pool[j]]=[pool[j],pool[i]];
 let e=pool[i];if(active.length>=24)break;
 if((e.g<2&&rand()<.68)||rand()>.64)continue;
 let o=auto(0,0,0);o.e=e;o.t=rand()*(e.d-10)+4;o.base=7+e.g*1.3+rand()*2;o.v=o.base;updatePos(o);
 let dist=hypot(x-o.x,y-o.y);if(dist<(initial?19:133)||dist>242||active.some(t=>hypot(t.x-o.x,t.y-o.y)<38)||street(o.x,o.y).beyond>-.97)continue;
 active.push(o)
 }
}
function collide(c,o,moving){
 if(abs(c.x-o.x)>5.4||abs(c.s-o.y)>5.4||abs(c.roadY-(o.z||0))>1.24)return;
 let dx=sin(c.body),dy=cos(c.body),u=sin(o.a),v=cos(o.a);
 for(let i of [-1.32,0,1.32]){
 let x=c.x+i*dx-o.x,y=c.s+i*dy-o.y,h=max(-1.27,min(1.27,x*u+y*v));x-=u*h;y-=v*h;
 let d=hypot(x,y);if(d>=1.814||d<.00001)continue;
 x/=d;y/=d;c.x+=x*(1.816-d);c.s+=y*(1.816-d);
 let f=dx*x+dy*y,r=dy*x-dx*y,dv=min(0,c.u*f+c.v*r);
 c.u-=dv*f*(moving?1.02:1.14);c.v-=dv*r*(moving?1.02:1.14);c.yawRate*=.87;
 if(moving){o.v=0;o.wait=.64}
 }}
function tick(c,dt){
 let reset=lastCar!==c||clock>c.t+.05;clock=c.t;
 if(reset){lastCar=c;active=[];last=''}
 let k=keyCell(c.x,c.s);
 if(k!==last||c.t>=nextSpawn){nextSpawn=c.t+4;last=k;active=active.filter(o=>hypot(c.x-o.x,c.s-o.y)<235&&!(o.v<.2&&hypot(c.x-o.x,c.s-o.y)>147));populate(c.x,c.s,reset)}
 for(let o of active){
 if(o.wait>0)o.wait-=dt;
 else{
 let blocked=false;
 if(!o.e.next&&o.t>o.e.d-3)blocked=true;
 if(!blocked&&(o.check<=0||o.check==null)){
 o.check=.12;let qx=c.x-o.x,qy=c.s-o.y,dist=qx*o.e.dx+qy*o.e.dy;
 o.queue=(abs(c.roadY-o.z)<1.22&&dist>0&&dist<6.4+max(0,o.v-c.speed)*.47&&abs(qx*o.e.dy-qy*o.e.dx)<1.93)||active.some(t=>{if(o===t||abs(o.z-t.z)>1.24)return false;let x=t.x-o.x,y=t.y-o.y,f=x*o.e.dx+y*o.e.dy;
 return f>.12&&f<6.7&&abs(x*o.e.dy-y*o.e.dx)<1.96})}
 o.check-=dt;
 if(blocked||o.queue)o.v=max(0,o.v-14*dt);else o.v=min(o.base,o.v+dt*2.7);
 o.t+=o.v*dt;
 while(o.t>=o.e.d){if(o.turn||o.e.next){o.t-=o.e.d;o.e=o.turn||o.e.next;o.turn=null}else{o.v=0;o.t=o.e.d;break}}
 updatePos(o)}
 collide(c,o,true)
 }
 for(let o of stationary)if(abs(c.x-o.x)<5.4&&abs(c.s-o.y)<5.4)collide(c,o,false)
}
let lens=0,az=0,delay=0;
function camera(st,wc,mode,yaw,tilt,drag,zoom){
 let {x,s:y,body:a,roadY:z}=st;
 if(mode<1||mode>3||st.titleShot){lens=0;return}
 let dt=min(.058,max(0,st.t-delay));delay=st.t;
 if(lens!==mode||hypot(wc.position.x-x,wc.position.z+y)>19||st.t<.12)az=a;
 else az+=wrap(a-az)*(1-Math.exp(-dt*8.6));
 lens=mode;
 if(mode===3){
 wc.position.set(x+sin(a)*1.03,z+1.195+st.roadPitch,-y-cos(a)*1.03);
 wc.rotation.set(st.roadPitch-.088+tilt,-a+yaw,st.roadRoll,'YXZ');return}
 let h=az-yaw,r=(mode===1?6.63:9.81)*zoom+min(1.36,abs(st.speed)*.035),pitch=max(.04,min(1.17,(mode===1?.279:.304)+tilt));
 // Pull the camera forward when walls or bridge railings are behind the car.
 for(let f=1.5;f<r*cos(pitch);f+=.42){
 let X=x-sin(h)*f,Y=y-cos(h)*f;
 if((structs.get(keyCell(X,Y))||[]).some(e=>e.h>z+1.14+f*Math.tan(pitch)&&closest(X,Y,e)[0]<.57)){
 r=max(1.47,(f-.46)/cos(pitch));break}}
 let eyeX=x-sin(h)*r*cos(pitch),eyeY=y-cos(h)*r*cos(pitch);
 let eyeZ=z+1.01+r*sin(pitch)-st.roadPitch*r*cos(pitch);
 if(z<-.14){
  const roof=deckAt(eyeX,eyeY,z,1.0);
  if(roof?.e.roof||roof?.e.kind===-2&&roof.h< -4.3)eyeZ=min(eyeZ,-1.13);
  else if(!roof||abs(roof.side)>roof.e.w*.5-.41){
   let D=r*cos(pitch);
   for(let f=1;f<D;f+=.42){
    let u=x-sin(h)*f,v=y-cos(h)*f,d=deckAt(u,v,z,.9);
    if(!d||abs(d.side)>d.e.w*.5-.36){r=max(.78,f-.51);
      eyeX=x-sin(h)*r;eyeY=y-cos(h)*r;eyeZ=min(eyeZ,z+1.4+r*.24,z<-2.8?-1.12:Infinity);break}
   }
  }
 }
 wc.position.set(eyeX,eyeZ,-eyeY);
 wc.lookAt(x+.83*sin(h),z+.84+st.roadPitch*.83,-y-.83*cos(h))
}
let zone,rot30=0,prev30=0;
function draw(st,wc,mode){
 const x=wc.position.x,y=-wc.position.z,t=st.t;
 if(zone!==keyCell(x,y)){zone=keyCell(x,y);pedestrians=gather(near,x,y,2)}
 rot30=(rot30-(st.u||0)*max(0,min(.12,t-prev30))/.332)%(2*PI);prev30=t;mat.uniforms.wheel30.value.set(rot30,st.delta||0);
 all.forEach(m=>m.begin());
 if(mode>=1&&mode<=3&&!st.titleShot)cars[0].add(st.x,st.s,st.roadY+.028,st.body,0x536883,st.brake>.05?4.4:1.27,1,st.roadPitch+st.bodyPitch*.44,st.roadRoll+st.bodyRoll*.52);
 for(let o of active)if((o.x-x)**2+(o.y-y)**2<170**2)cars[o.type].add(o.x,o.y,o.z+.032,o.a,o.paint,o.v<1?2.2:1,1,o.pitch);
 for(let o of stationary)if((o.x-x)**2+(o.y-y)**2<107**2)cars[o.type].add(o.x,o.y,.126,o.a,o.paint);
 for(let o of pedestrians){
 if((o.x-x)**2+(o.y-y)**2>78**2)continue;
 if(o.clear===undefined){
  o.clear=true;
  const count=Math.ceil(o.d*2);
  for(let j=0;j<=count;j++){
   let u=count?o.d*(j*2/count-1):0;
   if(street(o.x+u*sin(o.a),o.y+u*cos(o.a)).beyond<.72){o.clear=false;break}
  }
 }
 if(!o.clear)continue;
 let phase=(t*1.15+o.phase)/(o.d||1),f=sin(phase),u=o.d*f,a=o.a+PI*(.5-.5*max(-1,min(1,cos(phase)*7)));
 let px=o.x+u*sin(o.a),py=o.y+u*cos(o.a);
 if((px-x)**2+(py-y)**2<1.8||(px-st.x)**2+(py-st.s)**2<4.9)continue;
 humans[o.style].add(px,py,o.z+.04,o.d?a:o.a,o.tint,o.d?abs(cos(phase)):0,o.s)}
 all.forEach(m=>m.finish())
}
function park(spots){
 for(let [x,y,u,v,r]of spots)if(r>=0&&!gather(grid,x,y,1).some(c=>hypot(c.x-x,c.y-y)<2.4))at(grid,x,y,auto(x,y,atan2(-v,u)+(r>.4?PI:0)))
}
return {tick,camera,draw,park,stats:()=>[active.length,stationary.length,pedestrians.length,...all.map(m=>m.mesh.count)]}
};
