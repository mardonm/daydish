// Geometry is in local metres. The X axis points east and Y points north.
window.addTashkent=function({cityFrame:F,cityBatch,homes,ways,street,wall,collectAt,keyCell,retail,arrivals,landmarks,citySigns,decor,paint}){
 const {sin,cos,atan2,PI,ceil,max,min,round,hypot}=Math;
 const cream=0xe3d7ba,snow=0xf1f6ff,ink=0x111c2b,brass=0xb68849,gold=0xffc16d,led=0xa1ddff,metal=0x3c4a52;
 const art=(f,id,x,d,z,w,h,u=1,v=1)=>f.art(x,d,z,w,h,-1,-5000-id,((u&255)<<16)|((v&255)<<8));
 const label=(f,id,d,z,w,h,x=0)=>{for(let s of [-1,1]){
 f.box(x,d,z+h*.5+s*(h*.5+.052),w+.18,.25,.104,ink,.14,s>0?snow:0);
 f.box(x+s*(w+.085)*.5,d,z,.085,.24,h,ink,.14)}
 art(f,id,x,d+.075,z,w,h)};
 const rows=new Map(),sets=new Map();
 function type(t,...ids){for(let i of ids)sets.set(i,t)}
 type(0,87,88);type(5,1668,3028,4784,1930,82,15661,10880,4783,1931,2897,15426);
 type(4,111,113,204,298,299,300,301,3029,211,4496,328,315,316,213,214,215,216,217,325,329,3194,3195,212,208,294,297,2879,2880,18155);
 type(2,15663,15664,15665,15666,15667,15676,1721,157);
 type(3,18145,18146,18147,18148,18149,4950,4949,4951);
 type(1,4808,2858,314,10585,10586,10587,1735,1736,1731,27,25,26,1718,22,23,24,1725,2870,1980,15677,155,156,1379);
 type(10,10956,11203,11204,5051,4964,15513,10878);type(2,4444);
 for(let [i,t] of [[22, 4], [27, 4], [38, 1], [41, 1], [42, 4], [43, 1], [44, 1], [45, 4], [69, 4], [71, 1], [75, 5], [77, 5], [78, 4], [82, 4], [84, 4], [87, 4], [93, 5], [95, 4], [96, 4], [101, 5], [107, 1], [111, 4], [113, 1], [116, 4], [121, 4], [124, 5], [126, 5], [128, 4], [140, 4], [147, 4], [148, 4], [152, 4], [160, 4], [164, 1], [165, 5], [168, 4], [192, 4], [193, 2], [194, 4], [195, 2], [197, 5], [199, 4], [201, 4], [202, 5], [203, 5], [211, 2], [222, 4], [240, 4], [268, 4], [269, 4], [270, 4], [274, 4], [276, 4], [277, 4], [279, 4], [303, 4], [305, 5], [308, 1], [318, 4], [330, 5], [331, 4], [346, 1], [347, 1], [348, 4], [359, 4], [360, 4], [361, 2], [362, 4], [373, 4], [374, 4], [375, 2], [376, 4], [379, 1], [381, 4], [384, 4], [385, 4], [404, 3], [409, 4], [412, 4], [413, 1], [420, 4], [446, 1], [447, 4], [448, 1], [489, 4], [492, 5], [501, 4], [502, 5], [504, 4], [505, 5], [519, 4], [522, 4], [526, 4], [539, 1], [545, 4], [561, 4], [562, 5], [564, 4], [565, 1], [580, 1], [587, 1], [588, 4], [592, 4], [639, 4], [643, 4], [727, 4], [770, 5], [797, 1], [798, 4], [805, 1], [808, 1], [809, 1], [819, 5], [846, 4], [851, 4], [852, 5], [855, 5], [866, 5], [870, 4], [872, 4], [884, 4], [893, 4], [894, 4], [911, 2], [913, 4], [916, 4], [946, 1], [947, 1], [955, 4], [961, 4], [962, 5], [969, 5], [980, 1], [1054, 4], [1077, 4], [1087, 5], [1172, 5], [1173, 5], [1325, 1], [1326, 3], [1340, 4], [1341, 2], [1342, 4], [1343, 4], [1344, 4], [1345, 5], [1346, 4], [1347, 2], [1348, 4], [1353, 5], [1356, 5], [1361, 4], [1362, 5], [1380, 4], [1382, 3], [1384, 1], [1433, 1], [1441, 3], [1448, 5], [1462, 5], [1464, 5], [1469, 5], [1479, 5], [1483, 5], [1484, 5], [1485, 4], [1490, 5], [1506, 5], [1520, 4], [1532, 1], [1552, 5], [1671, 4], [1674, 4], [1681, 1], [1718, 5], [1724, 1], [1728, 4], [1731, 5], [1733, 5], [1736, 1], [1741, 5], [1755, 4], [1767, 5], [1772, 5], [1776, 4], [1778, 4], [1781, 4], [1785, 4], [1786, 4], [1796, 4], [1797, 4], [1798, 4], [1812, 4], [1815, 5], [1818, 5], [1819, 5], [1820, 5], [1821, 5], [1825, 4], [1832, 4], [1931, 5], [1937, 5], [1939, 1], [1941, 4], [1952, 4], [1955, 1], [1960, 4], [1963, 1], [2029, 2], [2036, 1], [2044, 4], [2053, 5], [2054, 5], [2055, 5], [2056, 5], [2057, 5], [2106, 4], [2108, 5], [2114, 4], [2119, 2], [2120, 1], [2133, 5], [2183, 1], [2192, 5], [2194, 4], [2209, 4], [2257, 4], [2258, 4], [2269, 2], [2279, 5], [2287, 4], [2296, 4], [2297, 2], [2319, 2], [2320, 1], [2321, 1], [2322, 4], [2323, 1], [2324, 1], [2325, 4], [2326, 1], [2327, 1], [2328, 5], [2393, 5], [2429, 4], [2430, 4], [2453, 5], [2456, 5], [2457, 4], [2458, 1], [2459, 1], [2462, 4], [2578, 5], [2581, 5], [2582, 5], [2585, 1], [2665, 5], [2755, 2], [2811, 4], [2861, 5], [2866, 4], [2870, 4], [2873, 2], [2879, 2], [2898, 4], [2915, 4], [2922, 4], [2923, 4], [2931, 5], [2936, 4], [2953, 4], [2955, 4], [2980, 5], [2982, 4], [2987, 4], [2989, 1], [2991, 4], [2992, 1], [2997, 4], [3034, 1], [3035, 1], [3037, 4], [3043, 1], [3054, 5], [3063, 5], [3066, 5], [3068, 5], [3093, 5], [3126, 4], [3139, 5], [3141, 4], [3142, 4], [3195, 5], [3214, 5], [3347, 1], [3519, 5], [3585, 4], [3592, 1], [3616, 4], [4442, 4], [4446, 4], [4543, 4], [4566, 5], [4569, 4], [4610, 5], [4612, 1], [4656, 3], [4669, 4], [4671, 4], [4783, 4], [4951, 1], [4952, 4], [4992, 4], [5046, 4], [5047, 4], [9831, 3], [9922, 3], [10876, 4], [11651, 5], [11822, 1], [11830, 1], [12435, 5], [14720, 5], [14726, 4], [14919, 2], [15104, 4], [15105, 5], [15106, 4], [15107, 4], [15179, 1], [15180, 4], [15236, 4], [15328, 4], [15424, 1], [15426, 4], [15484, 1], [15485, 1], [15664, 4], [15667, 2], [15669, 4], [15670, 4], [15672, 4], [18033, 4], [18087, 4], [18088, 4], [18097, 4], [18102, 5], [18104, 5], [18109, 4], [18110, 4], [18111, 5], [18113, 4], [18121, 5], [18128, 4], [18166, 4]] )if(!sets.has(i))sets.set(i,t);
 // Additional apartments along secondary streets in the centre.
 for(let [i,[h,p,l]] of homes.entries()){
 if(sets.has(i)||l||h<9||h>34)continue;
 let x=p[0],y=p[1];
 if(x>1020&&x<1800&&y>-790&&y<50||x>100&&x<900&&y< -1180&&y>-2270||x< -1820&&x> -2900&&y>575&&y<1050){
 if([2,18,21,22,23].includes(paint[i]))sets.set(i,paint[i]===2?i%3?1:4:paint[i]===22?3:paint[i]===21?4:5)}}
 function put(x,y,fn){collectAt(rows,x,y,fn)}
 function finishWall(b,e){
 let t=sets.get(e.lot),L=e.d,H=e.h,i=e.lot;
 if(t===undefined)return false;
 if(L<1.2||H<3)return true;
 const f=F(b,(e.x+e.X)/2,(e.y+e.Y)/2,atan2(-e.dy,e.dx)+PI),{box,mat}=f;
 const strip=(z,h,c,depth=.44,g=.16)=>box(0,.09,z,L+.06,depth,h,c,g,snow);
 const bays=max(1,round(L/3.75));
 if(t===0){
 let n=max(1,round(L/3.55)),W=L/n;
 art(f,0,0,.18,4.56,L,H-4.6,max(1,round(L/10.7)),1);
 art(f,6,0,.15,.73,L,3.92,max(1,round(L/10.7)));
 strip(.04,.71,0x8d6250);strip(4.51,.19,cream,.81);strip(H-.44,.54,cream,.89);strip(H-.83,.16,brass,.66);
 for(let k=0;k<=n;k++){
 let x=k*W-L/2;
 if(k%3===0||k===n){
 box(x,.22,.61,.51,.55,H-.33,0xb39872,.29);
 box(x,.26,H-.49,.83,.81,1.06,cream,.31,snow);
 for(let z=1;z<H-1;z+=.65)box(x,.51,z,.56,.095,.078,cream,.21)}
 if(k<n&&W>2.4){box(x+W/2,.21,H-.38,.9,.53,.33,cream,.32,snow)}
 }return true}
 if(t===10){
 if(i===10956){
 let n=max(1,round(L/4.1));
 art(f,34,0,.35,.1,L,5.7,max(1,round(n/3)));
 art(f,10,0,.25,5.85,L,H-6,max(1,round(L/21)),1);
 for(let k=0;k<n;k++){
 let x=L*((k+.5)/n-.5);
 box(x,.47,5.89,L/n-.055,.48,14.5,0x94795c,.23);
 if(k%4===0)art(f,11,x,.76,5.93,L/n-.08,14.32);
 box(x-L/n/2,.56,.1,.19,.53,H-.1,brass,.18);
 if(k%2===1)box(x-L/n/2,.84,6,.052,.06,13.97,gold,1.3)}
 strip(5.69,.35,ink,2.45);strip(5.94,.075,gold,2.55,2.3);strip(H-.45,.4,metal,1);
 }else{
 art(f,i===11203?34:33,0,.23,.2,L,4.8,max(1,round(L/11)));
 if(H>5.2)art(f,10,0,.21,5,L,H-5,max(1,round(L/17)));
 for(let k=0;k<=bays;k++){let x=L*(k/bays-.5);box(x,.24,.1,.46,.65,H-.1,cream,.31);if(k%3===0)box(x,.59,.36,.09,.1,H-.66,gold,1.62)}
 strip(5.05,.43,cream,2.25);strip(H-.39,.4,cream,1.32)}
 return true}
 let lo=i===4444?H:4.25,shop=t===2||t===3||t===5||citySigns.has(i);
 let stone=t===2?0x9e573e:t===3?0xdfc9a1:t===5?0x41566d:0xbdb8ae;
 if(shop){
 art(f,t===5?33:t===2?32:t===3?34:i%3===1?33:32,0,.052,.12,L,lo-.28,max(1,round(L/9)));
 strip(lo-.55,.58,t===2?0x492b26:metal,.66);
 for(let k=0;k<=bays;k++)box((k/bays-.5)*L,.06,.08,.24,.32,lo-.14,t===5?metal:cream,.1);
 }else lo=.25;
 let n=max(1,round((H-lo)/3.15));
 if(H>lo+.11)art(f,t===5?7:t,0,.126,lo,L,H-lo,max(1,round(L/(t===5?13:10))),max(1,round(n/(t===5?4:2))));
 strip(H-.23,.32,t===5?metal:cream,.85,.22);
 if(H<=lo+.9)return true;
 if(t===5){
 for(let k=0;k<=bays;k++){
 let x=(k/bays-.5)*L;
 box(x,.18,lo,.23,.48,H-lo,0x8394a7,.24);
 if(k%4===0)box(x,.41,lo,.09,.04,H-lo,led,.92)}
 strip(lo-.13,.15,led,.91,.8);
 }else if(t===2||t===3){
 strip(lo-.19,.25,cream,1.08,.32);strip(H-.88,.18,brass,.84,.29);
 let count=Math.max(1,round(L/(t===3?8:13)));
 for(let k=0;k<count;k++){
 let x=L*((k+.5)/count-.5),wid=min(L/count*.63,t===3?4.34:4.88);
 if(wid<2)continue;
 if(t===2){
 for(let a of [-1,1])box(x+a*(wid/2+.21),.4,lo,.42,1,H-lo,stone,.24);
 art(f,35,x,1.0,lo,wid,H-lo,1,max(1,round(n/3)));
 for(let a of [-1,0,1])box(x+a*wid*.35,1.03,lo,.1,.12,H-lo,0xc0cee2,.21)}
 for(let m=0;m<n;m++){
 let z=lo+(H-lo)*m/n;
 box(x,.64,z,wid+.53,1.44,.19,cream,.16,snow);
 if(t===3||k%2===0){
 box(x,1.32,z+.25,wid+.12,.12,.72,0x33434b,.19);
 box(x,1.38,z+1,wid+.22,.1,.093,brass,.39);
 for(let m=-2;m<=2;m++)box(x+wid*m*.19,1.39,z+.21,.048,.06,.79,0xabb2a6,.18)}
 }
 if(t===3)box(x,.14,H+.08,wid+.86,2.12,.78,cream,.21,snow);
 }}else{
 // Soviet apartment blocks: glazed loggias and patterned concrete screens.
 let groups=max(1,round(L/11.2));
 for(let k=0;k<groups;k++){
 let x=(k+.5)*L/groups-L/2,w=min(3.63,L/groups*.36);
 if(w<1.4)continue;
 if(t===1&&k%3===1){art(f,11,x,.32,lo,w,H-lo,1,n);continue}
 for(let y=0;y<n;y++){
 let z=lo+(H-lo)*y/n;
 box(x,.58,z,w,1.16,.17,cream,.14,snow);
 box(x,1.13,z+.17,w,.16,.82,[0x948171,0xc5c3ba,0x839598,0x956347][(i+y+k)%4],.16,snow);
 if((k+y+i)%3!==1)mat(x,1.05,z+1,w-.08,(H-lo)/n-1.08,14);
 for(let a of [-1,1])box(x+a*w*.49,.64,z,.12,1.11,(H-lo)/n,stone,.13)}
 } }
 return true
 }
 // Individually placed canopies, stem signs, glass storefronts and lightboxes.
  function shrub(f,x,y,z,r){
 f.col(x,y,z,r*.66,r*.69,0x172723,r,9,.16);
 f.col(x,y,z+r*.68,r,r*.64,0x214036,.63*r,9,.24);
 f.col(x,y,z+r*1.29,.63*r,r*.19,0xb6c8c6,.23*r,8,.27);
 }
 function seating(f,x,d,s){
 f.col(x,d,.12,.12,2.76,metal,.07,6);
 f.col(x,d,2.64,1.96,.59,s,.19,10,.33);
 f.col(x,d,2.46,1.96,.19,s,1.96,10,.25);
 f.col(x,d,1.99,.13,.27,gold,.23,8,2.66);
 f.col(x,d,.84,.82,.11,0x855036,.83,10,.22);
 for(let i of [-1,1]){f.box(x+1.08*i,d,.08,.51,.51,.49,0x493127,.22);f.box(x+1.34*i,d,.55,.088,.49,.58,0x71402a,.24)}
 }
 for(let n=0;n<10;n++)put(490+n*12.57,-1732-n*14.35,b=>{
 let f=F(b,490+n*12.57,-1732-n*14.35,.851);
 for(let s of [-1,1]){
 let d=s*10.94;
 if(n!==1&&n!==4&&n!==8)seating(f,1,d,n%2===0?0x833b32:0x283d3b);
 f.box(-5,d,.04,3.34,1.2,.62,0x634739,.24,snow);
 for(let x of [-6,-5,-4])shrub(f,x,d,.67,.55);
 f.box(-5,d-s*1.04,.05,3.83,.67,.52,0x593628,.24);
 f.box(-5,d-s*1.06,.53,3.94,.64,.08,0xab7149,.29);
 for(let m of [-1,1])f.box(-5+m*1.83,d-s*.74,.38,.11,.09,.77,metal)
 }
 });
 function store(j,id,x,y,a,w,h=4.12){
 put(x,y,b=>{
 let f=F(b,x,y,a),d=id===13||id===15;
 f.box(0,.19,.08,w,.48,h,0x171f26,.14);
 art(f,id===16?9:id===15?34:32,0,.46,.24,w-.24,h-1.17,max(1,round(w/9)));
 art(f,36,0,.59,.12,2.06,h-1.05);
 f.box(0,.64,.14,.065,.077,h-1.19,brass,.21);
 for(let l of [-1,1])f.box(.17*l,.71,.87,.045,.063,.43,cream,.4);
 for(let u of [-1,1]){
 f.box(u*(w/2-.14),.48,.12,.21,.47,h,0x282526,.14);
 f.box(u*1.13,.56,.17,.08,.13,h-1.12,brass,.34);
 if(id===16)for(let n=0;n<3;n++)f.box(u*(w/2-1-n*.45),.53,.13,.2,.11,h-.84,0xdd192b,.52)}
 if(d){
 let p=(x,D,Z)=>f.at(x,D,Z);
 b.face(p(-w/2,.28,h-.15),p(w/2,.28,h-.15),p(w/2,2.27,h-.78),p(-w/2,2.27,h-.78),id===13?0xb65132:0x73372b,.4);
 f.box(0,2.22,h-.97,w,.15,.31,0x963821,.3);
 for(let u of [-1,1])f.box(u*w*.38,1.29,.04,w*.23,.83,.55,0x4a423f,.12,snow)}
 else f.box(0,.96,h-1.08,w+.32,1.87,.15,ink,.26,snow);
 for(let u=-w/2+.85;u<w/2;u+=1.56)f.box(u,1.2,h-1.1,.24,.34,.055,gold,3.1);
 if(d){for(let k of [-1,1])for(let l of [-.5,.5])shrub(f,k*w*.38+l,1.26,.62,.52)}
 label(f,id,d?2.45:.86,h-.91,min(w-.23,id===16?6.33:9.87),1.21);
 if(id===14||id===16||id===15){
 f.box(-w*.43,1.3,h+.39,.116,2.66,.106,metal);
 let [u,v]=f.at(-w*.43,2,0);
 for(let l of [-1,1])label(F(b,u,v,a+l*PI/2),id,.19,h-.86,1.29,1.14)}
 })
 }
 store(4444,13,313.7,-1563.9,3.991,18.8,5.27);
 store(15665,14,513.15,-1799.51,PI+.861,13.6);
 store(10880,16,528.38,-1749.52,.863,11.56,4.52);
 store(4496,15,1330,-215.46,3.1118,16.2);
 store(111,21,1376.55,-812.3,5.362,10.3);
 put(1374,-916,b=>{let f=F(b,1374.19,-916.14,2.21);
 art(f,32,0,.82,.22,12.5,3.78);
 f.box(0,1.5,3.5,12.61,3.7,.48,0x2b2928,.12,snow);
 f.box(0,3.37,3.49,12.64,.12,.09,gold,1.3);
 label(f,38,3.6,2.66,2.72,2.72);
 for(let s of [-1,1]){f.box(s*4,3.65,.11,4,.91,.81,ink,.17,snow);shrub(f,s*4,3.65,.89,.85)}
 });
 store(211,13,1481.07,-432.32,4.6304,10.2);
 const replaced=new Set(['18149:Holiday Inn Tashkent City','87:IB','1668:SHB','4444:Bon!','15665:Socials','10880:KFC','4496:Bibigon','111:Testo','211:Bon!','15666:Black Bear Kofi']);
 // Both cross streets remain open. The promenade itself has a low bollard line.
 for(let [x,y] of [[487.8,-1728.7],[604.1,-1862.6]]){
 for(let i=-4;i<=4;i++){
 let u=x+i*1.7*.753,v=y+i*1.7*.658;
 wall(u-.07,v,u+.07,v,.91,1);
 put(u,v,b=>{
 b.pole(u,v,.03,.136,.83,ink,.116,8,.14);
 b.pole(u,v,.71,.14,.094,gold,.14,8,1.15);
 b.pole(u,v,.87,.14,.035,snow,.09,8,.34)
 });
 }}
 // The plaza is pedestrian-only. Keep the centre open between both rows of restaurants.
 for(let n=0;n<11;n++){
 let x=480.7+12.57*n,y=-1721.7-14.35*n;
 put(x,y,b=>{
 let f=F(b,x,y,.849);
 f.box(0,0,.016,19.2,20,.04,0x998777,.18);
 for(let k=0;k<5;k++)f.box(k*3.83-7.6,0,.061,.12,20,.012,0x524843,.14);
 for(let side of [-1,1]){
 f.box(0,side*7.12,.079,19.2,.31,.064,0xbba063,.45);
 f.col(0,side*8,.09,.089,7.25,ink,.078,6);
 f.box(0,side*8,6.01,.47,.46,.63,0xffd18c,2.9);
 f.box(0,side*8,6.66,.64,.64,.14,metal,.2,snow);
 f.box(0,side*10.4,.11,5.5,1.36,.55,0x44372f,.15,snow)}
 for(let i=-10;i<=10;i++){
 let y=.802*i,z=5.45+.016*i*i;
 f.box(0,y,z,.056,.87,.038,metal);
 f.col(0,y,z-.218,.139,.21,n%3?gold:led,.071,5,3.43)}
 })
 }
 // Two-sided road posters.
 const boards=decor,boardCells=new Map();
 for(let row of boards)for(let dx of [-4,4])for(let dy of [-4,4])collectAt(boardCells,row[0]+dx,row[1]+dy,row);
 function poster(b,x,y,a,id,w=6.35,h=3.08,z=3.77){
 let f=F(b,x,y,a);
 f.box(0,0,.03,1.44,1.06,.43,0x3c4041,.06,snow);
 f.col(0,0,.34,.26,z,0x45494d,.21,8);
 f.box(0,0,z-.19,w*.67,.38,.24,ink);
 for(let side of [-1,1]){
 f.box((w+.12)*side*.5,0,z,.12,.5,h+.23,metal,.16);
 f.box(0,0,z+.11+h/2+side*(h+.11)/2,w+.24,.5,.11,metal,.16,snow)}
 
 for(let j=0;j<2;j++){
 let g=F(b,x,y,a+j*PI);let key=Math.abs(Math.floor(x*7+y*11+j*23)),creative=key%3===0?(j?24+((id-21)%8):id):40+key%16;
 art(g,creative,0,.236,z+.11,w,h);
 for(let m of [-1,0,1]){g.box(w*.32*m,.32,z+h+.15,.15,.68,.11,ink);g.box(w*.32*m,.62,z+h+.04,.72,.22,.11,whiteLED,2.4)}
 }}
 const whiteLED=0xf5ecda;
 for(let [x,y,a,id] of boards){put(x,y,b=>poster(b,x,y,a,id));wall(x-.26,y,x+.26,y,1,1)}
 // Tashkent City Mall. Bronze screens flank a glazed, backlit central portal.
 put(-1731,314,b=>{
 let f=F(b,-1731.9,314.1,-1.423);
 f.box(0,1.84,.11,33.7,4.6,26.3,0x192638,.25,snow);
 art(f,10,0,4.23,.25,31.9,25.65);
 for(let s of [-1,1]){
 f.box(s*16.29,4.45,.08,.65,.69,26.17,brass,.27);
 f.box(s*15.95,4.8,.21,.081,.067,25.74,whiteLED,2.24);
 f.band(s*3.78,22.11,s*.2,18.8,4.64,.53,whiteLED,2.7);
 f.band(s*.2,18.81,s*.2,16.7,4.64,.41,whiteLED,2.1);
 f.box(s*1.98,4.68,21.91,3.89,.13,.49,whiteLED,2.25)}
 label(f,17,4.61,9.12,18.49,6.43);
 f.box(0,5.55,5.66,34.51,4.81,.28,brass,.38,snow);f.box(0,8,5.71,34.61,.08,.133,gold,2.05);
 for(let j=-3;j<=3;j++){art(f,36,j*4.29,4.66,.08,4.04,5.41);f.box(j*4.29,7.04,5.51,2.95,.55,.12,whiteLED,1.61)}
 for(let [x,y,a,t]of [[-1725.85,343.25,-1.366,29],[-1734.2,289.25,-1.478,27],[-1736.4,233,-1.575,24]]){
 let g=F(b,x,y,a);label(g,t,2.12,6.6,18.14,12.71)}
 });
 put(-2423,132,b=>{let f=F(b,-2422.82,132.32,4.7989);label(f,20,1.9,15.83,14.43,3.21);f.box(0,1.28,5,16.3,3.13,.47,brass,.27,snow)});
 // Towers remain visible when close-up tiles have unloaded.
 const tall=new Set([4630,10999,11645,11646,11647,15335,15833]);
 const towers=cityBatch();
 function shaft(x,y,a,w,l,z,h,kind,skin,crown){
 let f=F(towers,x,y,a);
 f.box(0,0,z,w,l,h,ink,.1,metal);
 for(let i=0;i<4;i++){
 let u=i%2?l:w,d=(i%2?w:l)/2,g=F(towers,x,y,a+i*PI*.5);
 art(g,kind,0,d+.19,z,u,h,max(1,round(u/21)),max(1,round(h/(kind===8?26:16))));
 for(let s of [-1,1]){
 g.box(s*(u*.5-.69),d+.19,z,1.21,.58,h,skin,.24);
 g.box(s*(u*.5-.62),d+.51,z,.13,.18,h,crown,1.2)}
 for(let k=1;k<h/3.48;k+=kind===8?4:2)g.box(0,d+.38,z+k*3.48,u,.71,.166,skin,.27);
 if(kind===8){
 for(let s of [-1,1]){
 g.box(s*u*.239,d+.41,z,1.72,.71,h,cream,.24);
 g.box(s*u*.076,d+.48,z,.36,.76,h,brass,.24)}
 g.box(0,d+.55,z,4.1,.74,h,ink,.3);
 g.box(0,d+.98,z,.48,.15,h,gold,2.06)}
 if(kind===7&&u>28){
 for(let s=-2;s<=2;s++)g.box(s*u*.15,d+.29,z,.27,.38,h,0x8897a5,.28)}
 }
 f.box(0,0,h+z,w+.94,l+.94,.51,crown,1.62);
 f.box(0,0,h+z+.57,w-.81,l-.81,1.61,metal,.23,snow)
 }
 for(let [off,top,w,d]of [[-62,77,34,34],[0,180,43,39],[62,77,34,34]]){
 let x=-1856+off,y=-171-off*.079;
 shaft(x,y,.079,w,d,15,top-15,8,cream,gold);
 if(!off){
 shaft(x,y,.079,31,26,182,17,8,metal,gold);
 let f=F(towers,x,y,.079);f.box(0,0,199,14,12,8,ink,.24);f.col(0,0,207,.62,13,brass,.22,8,1);
 f.col(0,0,220,.64,1.05,0xff270a,.65,6,3);
 for(let s of [0,PI])label(F(towers,x,y,.079+s),19,21.31,161,20.6,4.84)}
 }
 for(let [i,x,y,w,d,h,a,c] of [[10999,-1742,421,53,32,109,.079,led],[11645,-2378,-46,38,41,85,.082,whiteLED],[11646,-2302,-124,38,37,93,.08,led],[11647,-2304,32,46,38,105,.085,0x6efaff],[15335,-2383,-131,53,37,160,.08,gold],[15833,-1723,564,42,30,70,.08,led]]){
 shaft(x,y,a,w,d,0,h,7,0x587495,c);
 let f=F(towers,x,y,a);
 if(i===15335){f.box(0,0,h+1,41,26,6,metal,.2);f.box(0,0,h+7,41,26,.44,c,1.66)}
 let name=landmarks.findIndex(g=>g[0]===i);
 if(name>=0&&landmarks[name][1])for(let r of [0,PI])F(towers,x,y,a+r).art(0,d/2+.82,h-8,22,3.7,25+name)
 }
 // The glass hotel follows its surveyed chamfered footprint.
 let p=homes[4630][1];
 for(let k=0;k<p.length-2;k+=2){
 let x=p[k],y=p[k+1],u=p[k+2],v=p[k+3],L=hypot(u-x,v-y),g=F(towers,(x+u)/2,(y+v)/2,atan2(y-v,u-x)+PI);
 art(g,7,0,.006,0,L,82,max(1,round(L/14)),5);
 for(let n=0;n<=20;n++){
 g.box(0,.02,10+n*3.53,L+.2,.33,.22,0x557490,.39);
 if(n%2===0)g.box(0,.24,10+n*3.53,L+.1,.13,.1,n>11?0x8fcafa:n>5?0xeaa1d4:0x7dd5ee,1.26)}
 g.box(0,0,81.46,L+.5,.46,.46,gold,1.37);if(L>17&&L<29)label(g,18,1.21,72.88,11.88,4.9);
 if(L>29){label(g,18,2.05,74.1,17.45,5.72);g.box(0,.51,11,4.84,1.78,63,ink,.14);for(let s of [-1,1])g.box(s*2.39,1.48,11,.1,.19,62,brass,1.02)}
 }
 towers.finish();
 put(-2075,330,b=>{
 for(let m=-9;m<=9;m++){
 let x=-2068+m*2.8,y=329+sin(m*.32)*3;
 let f=F(b,x,y,0);
 f.col(0,0,.05,1.34,.18,0x69bcff,1.44,9,1.19);
 for(let n=0;n<11;n++)f.box(sin(n*4+m)*.28,n*2.06,.102,1.26+.72*cos(n*3+m),.42,.021,n%2?0x164a90:0x313b85,.49);
 for(let side of [-1,1])for(let n=0;n<6;n++){
 let z=n*.43,d=n*.19;
 f.band(side*d,z,side*(d+.21),z+.47,0,.093,0x68b7fe,1.5)}
 
 for(let k=0;k<3;k++)f.col((k-1)*.64,0,.19,.11,1.2+(1+cos(m*.75))*(k===1?3.36:1.63),m%3?0x72a7fb:0xb6a7ff,.052,5,-7001)
 }});

 return {finishWall,tall,rows,boards,sets,skip:i=>replaced.has(retail[i][0]+':'+retail[i][1]),bare:(x,y)=>(boardCells.get(keyCell(x,y))||[]).some(([a,b])=>Math.abs(a-x)<4&&Math.abs(b-y)<4)||
 (x>285&&x<337&&y< -1539&&y> -1570)||(x> -2103&&x< -2030&&y>309&&y<389)||(x>1372&&x<1409&&y< -785&&y> -856)||(x>1457&&x<1528&&y> -462&&y< -412)||x>451&&x<648&&Math.abs((x-474)*.754+(y+1710)*.656)<17||
 (x>666&&x<702&&y< -869&&y> -912)||x>744&&x<841&&Math.abs((x-761)*.805+(y+679)*.594-8)<9||
 x< -1694&&x> -1740&&y>273&&y<352};
};