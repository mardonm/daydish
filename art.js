// Tashkent 2.4 — original illustrated masonry, windows, lettering and poster designs.
// One packed sheet for every district. No map service or network needed at runtime.
window.paintTashkent=function(){
 const sheet=document.createElement('canvas');sheet.width=4096;sheet.height=2560;
 const q=sheet.getContext('2d'),r=(x,y,w,h,c)=>{q.fillStyle=c;q.fillRect(x,y,w,h)},circle=(x,y,d,c)=>{q.fillStyle=c;q.beginPath();q.arc(x,y,d,0,Math.PI*2);q.fill()},
 grad=(x,y,X,Y,...colors)=>{let g=q.createLinearGradient(x,y,X,Y);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g},
 txt=(s,x,y,size,c,f='bold Arial',mx=475)=>{q.fillStyle=c;q.textAlign='center';q.textBaseline='middle';q.font=f.replace(/([^ ]+)$/,size+'px $1');q.fillText(s,x,y,mx)},
 line=(x,y,X,Y,w,c)=>{q.beginPath();q.moveTo(x,y);q.lineTo(X,Y);q.lineWidth=w;q.strokeStyle=c;q.stroke()},
 poly=(C,...p)=>{q.fillStyle=C;q.beginPath();for(let i=0;i<p.length;i+=2)q.lineTo(p[i],p[i+1]);q.closePath();q.fill()};
 let seed=1340;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 const white='#fff6e1',ink='#121c27',gold='#f7bc65';
 function tile(i,base,fn){
 q.save();q.translate(i%8*512,Math.floor(i/8)*512);q.beginPath();q.rect(0,0,512,512);q.clip();r(0,0,512,512,base);fn();q.restore()}
 function pane(x,y,w,h,lit,bars=2){
 r(x-4,y-5,w+8,h+10,'#101822');
 r(x,y,w,h,lit?grad(x,y,x,y+h,'#ffca84','#fff4cb','#a16539'):grad(x,y,x+w,y+h,'#142436','#415469','#1a2a39','#101827'));
 if(lit){r(x+2,y,w*.19,h,'#633a243b');r(x+w*.8,y,w*.2,h,'#68331777');r(x,y+h*.84,w,h*.16,'#452b2277')}
 else poly('#b4e2ff13',x,y+h*.66,x+w*.7,y,x+w,y,x,y+h);
 for(let j=1;j<bars;j++)r(x+w*j/bars-1.8,y,3.6,h,ink);
 r(x,y+h*.28,w,3,ink);r(x-6,y+h+4,w+12,4,'#dfdfd9')}
 function brick(color,hh=9){
 r(0,0,512,512,color);
 for(let j=0;j<512/hh;j++)for(let k=-1;k<512/hh/2;k++)r((k*2+j%2)*hh,j*hh,hh*2-1,hh-1,rnd()>.5?'rgba(0,0,0,'+rnd()*.17+')':'rgba(255,215,167,'+rnd()*.13+')')}
 // Four-window masonry bays, concrete panels, red brick, Boulevard limestone.
 for(let i=0;i<6;i++)tile(i,ink,()=>{
 let col=['#bda57e','#b5b5ad','#a85439','#ead9b8','#ceb39a','#536977'][i];
 if(i===0||i===2)brick(col,i===0?7:11);else{r(0,0,512,512,col);for(let m=0;m<512;m+=32){r(0,m,512,1.5,'#33343948');for(let j=m%64;j<512;j+=96)r(j,m,1,32,'#39323844')}}
 for(let j=0;j<2;j++)for(let k=0;k<3;k++){
 let x=85+k*171,y=j*256,lit=rnd()<.26,w=i===1?120:i===3?82:91;
 if(i===0||i===3){
 for(let m of [-1,1]){r(x+m*(w/2+13)-6,y+43,12,173,'#e5d1a8');r(x+m*(w/2+13)-9,y+48,18,12,'#fce6b8')}
 r(x-w*.74,y+32,w*1.48,9,'#f0dfc3');r(x-w*.69,y+42,w*1.38,7,'#826649')}
 if(i===1){r(x-82,y,2,256,'#40485066');r(x-77,y+37,154,175,'#9e9990')}
 pane(x-w/2,y+63,w,i===3?163:138,lit,i===1?3:2);
 if(i===2||i===3){for(let a=-58;a<=58;a+=8)r(x+a,y+168,3,62,'#202129');r(x-61,y+164,123,6,ink);r(x-65,y+226,130,8,'#f3dfcd')}
 if(i===0){r(x-68,y+212,136,10,'#ecdaaf');for(let a=0;a<7;a++)r(x-58+18*a,y+226,10,13,'#805d44')}
 }r(0,0,512,6,'#f1ebd7');r(0,8,512,4,'#47433c99')});
 tile(6,'#cbb18a',()=>{brick('#ceb284',8);
 for(let j=0;j<3;j++){let x=86+170*j;
 for(let m=0;m<22;m++){q.save();q.translate(x,153);q.rotate((m+.5)*Math.PI/22);r(-78,-5,22,10.3,m%2?'#d9c09b':'#eddbb9');q.restore()}
 circle(x,153,56,ink);circle(x,153,49,'#805e3e');pane(x-51,155,102,284,j===1);
 for(let a=-1;a<2;a++)line(x,153,x+a*34,112,4,ink);
 for(let a of [-1,1]){r(x+a*63-6,155,13,288,'#eddbbc');r(x+a*63-11,151,23,14,'#9e805d')}
 r(x-77,448,154,12,'#f1e7dd')}
 for(let j=0;j<512;j+=22)r(j,12,14,15,'#81633e')});
 tile(7,ink,()=>{for(let j=0;j<4;j++)for(let k=0;k<4;k++){
 let x=128*k,y=128*j;r(x+2,y+2,124,124,grad(x,y,x+124,y+124,'#497799','#233f5a','#101e35'));if(rnd()<.18)r(x+4,y+33,120,60,rnd()<.4?'#eac894':'#95bad6');
 r(x,y+95,128,30,'#15243c');r(x+63,y,2,128,'#142336');r(x,y+27,128,4,'#172733');r(x,y+123,128,3,'#9eafbb')}});
 tile(8,'#161f2e',()=>{for(let j=0;j<8;j++)for(let k=0;k<6;k++){
 let x=k*85.33,y=j*64;r(x,y,85,64,'#b8bec0');r(x+5,y+5,76,52,'#172635');
 for(let m=0;m<3;m++)r(x+9+m*23,y+9,21,42,rnd()<.17?rnd()<.6?'#ffdb9c':'#bcdfff':'#334655');
 r(x+1,y+42,83,12,'#516776bb');r(x,y+40,85,2,white)}});
 tile(9,ink,()=>{for(let j=0;j<4;j++){
 let x=j*128; r(x+4,18,120,468,grad(x,12,x+20,463,'#192834','#cfab79','#605044','#152734'));
 for(let y=168;y<443;y+=70){r(x+7,y,113,8,ink);for(let k=0;k<6;k++)r(x+8+k*18,y-rnd()*14-22,14,20+rnd()*12,['#af7c46',white,'#794b32','#bb4639'][Math.floor(rnd()*4)])}
 r(x,111,128,6,ink);r(x+6,22,28,459,'#dae8ff24');r(x+4,377,120,109,'#25334488');r(x+39,70,52,5,'#ffeabd')}});
 tile(10,'#252630',()=>{for(let k=0;k<10;k++){let x=k*51.2;r(x+2,2,48,508,grad(x,0,x+35,512,'#1b304b','#5f92aa','#19335a','#0a1627'));for(let y=0;y<512;y+=64)r(x,y,52,3,ink)}});
 tile(11,'#483f39',()=>{for(let k=0;k<10;k++)for(let j=0;j<10;j++){let x=k*51,y=j*51;r(x+1,y+1,50,50,'#a68964');for(let a of [-1,1])line(x+4,y+25+a*20,x+47,y+25-a*20,4,'#d9c295');circle(x+25,y+25,8,'#6b5546')}});
 const words=[
 ['WESTMINSTER','INTERNATIONAL UNIVERSITY IN TASHKENT','#13223b','#f2ddae','Georgia'],
 ['Bon!','BOULANGERIE   •   PÂTISSERIE','#68291e','#fff1da','Georgia'],
 ['S O C I A L S','C O Z Y   C A F E','#172430',white,'bold Arial'],
 ['B I B I G O N','C  A  F  É','#311e13',white,'bold Arial'],
 ['KFC','','#bc0b21','#ffffff','italic bold Georgia'],
 ['TASHKENT','C I T Y   M A L L','#152b44','#ffe5ad','Arial'],
 ['Hilton','T A S H K E N T   C I T Y','#0c2143','#ffffff','bold Georgia'],
 ['NEST ONE','T A S H K E N T','#171b26',gold,'Arial'],
 ['Holiday Inn','T A S H K E N T    C I T Y','#155438',white,'italic bold Georgia'],
 ['T E S T O','BY  ZAMIRA & CO','#212a34',white,'bold Arial'],
 ['B O U L E V A R D','T A S H K E N T    C I T Y','#202321','#eacda2','Georgia'],
 ['WIUT','WESTMINSTER INTERNATIONAL UNIVERSITY','#132642',white,'bold Georgia']];
 words.forEach(([a,b,c,d,f],j)=>tile(12+j,c,()=>{
 r(0,2,512,9,d);r(0,501,512,9,d);
 if(j===4){for(let k of [32,83,404,455])r(k,0,25,512,white);txt(a,254,277,306,d,f,292);return}
 if(j===2){poly('#9ac8d6',228,121,261,59,287,121,287,169,228,169);line(218,128,250,54,7,'#eb967b');line(250,54,274,97,7,'#eb967b')}
 txt(a,256,j===2?241:197,j===1?331:j===6?222:j===5?166:223,d,f,j===1?227:j===6?310:451);txt(b,256,398,j===5?111:94,d,'Arial',426)}));
 // Original vector campaigns. Draw in the physical aspect of the outdoor screens.
 function ad(i,pal,draw){tile(i,ink,()=>{
 q.scale(.5,1);r(0,0,1024,512,grad(0,0,1024,452,...pal));
 const word=(t,x,y,size,c=white,font='900 Arial',w=920)=>{q.fillStyle=c;q.textAlign='left';q.textBaseline='middle';q.font=font.replace(/([^ ]+)$/,size+'px $1');q.fillText(t,x,y,w)};
 const box=(x,y,w,h,R,c)=>{q.fillStyle=c;q.beginPath();q.roundRect(x,y,w,h,R);q.fill()};
 const star=(x,y,size,c)=>{q.save();q.translate(x,y);for(let j=0;j<4;j++){q.rotate(Math.PI/2);poly(c,-size*.18,0,0,size,size*.18,0)}q.restore()};
 const city=()=>{for(let j=0;j<28;j++){let x=390+j*24,y=220+rnd()*152; r(x,y,22,512-y,'#10243d');for(let k=y+7;k<510;k+=11)if(rnd()>.43)r(x+4,k,14,3,rnd()>.5?'#e7aa65':'#90abbd')}};
 draw(word,box,star,city);for(let j=0;j<3300;j++)r(rnd()*1024,rnd()*512,1.8,1.8,j%2?'#ffffff0d':'#00000011')
 })}
 ad(24,['#101638','#22365c','#d84d4c'],(word,box,star,city)=>{
 for(let i=0;i<62;i++){let a=rnd()*Math.PI*2,D=60+rnd()*187;line(809+cosine(a)*D,200+Math.sin(a)*D,809+cosine(a)*(D+26),200+Math.sin(a)*(D+26),2,'#ffcf91')}
 function cosine(a){return Math.cos(a)}
 city();r(0,390,1024,122,'#143450');
 for(let i=0;i<28;i++){let x=550+18*i,h=88+135*Math.cos(i*.233)**2; q.beginPath();q.moveTo(x,391);q.quadraticCurveTo(x+12,391-h,x+52,391);q.strokeStyle=i%3?'#55d2ff':'#fcd4fc';q.lineWidth=4;q.stroke();r(x,399,5,h*.41,'#aac7ff33')}
 word('TASHKENT',42,92,67,gold,'600 Arial');word('CITY',35,210,171);word('P A R K',48,333,67);
 word('Qishki oqshomlar',45,454,40,white,'italic Georgia');star(492,111,46,white)
 });
 ad(25,['#42150e','#9a3921','#db8950'],(word,box,star)=>{
 q.save();q.translate(768,246);q.scale(1,.88);
 q.shadowColor='#270f0b';q.shadowBlur=36;q.shadowOffsetY=21;circle(0,0,220,grad(-230,-170,109,215,'#fff6d4','#b38b74','#f9d5b1'));q.shadowBlur=q.shadowOffsetY=0;
 circle(0,0,183,'#ae7c5b');circle(0,0,180,'#fae5c8');q.lineWidth=30;q.strokeStyle='#f9eddb';q.beginPath();q.ellipse(156,0,38,56,0,0,7);q.stroke();
 circle(0,0,157,grad(0,-160,0,160,'#fff','#b39f86'));circle(0,0,139,'#ffe6cd');circle(0,0,131,grad(-77,-110,114,170,'#753316','#d09655','#743214'));
 for(let i=0;i<8;i++){let y=-88+i*20;for(let s of [-1,1]){q.fillStyle='#fff0d5';q.beginPath();q.ellipse(s*35,y,48-i*3,10,s*-.35,0,7);q.fill()}}
 line(0,-80,0,99,5,'#fff4d5');q.restore();
 word('Bon!',51,157,190,white,'bold Georgia');word('CAFÉ   •   BOULANGERIE',64,287,28,gold,'bold Arial');
 line(62,345,417,345,2,gold);word('Кофе и круассаны',58,414,43,white,'italic Georgia')
 });
 ad(26,['#091737','#0a325d','#2575aa'],(word,box,star)=>{
 for(let j=0;j<9;j++)poly('#fff1',446+j*72,512,740+j*72,0,755+j*72,0,460+j*72,512);
 for(let i=0;i<9;i++){let x=522+i*61,y=204+Math.abs(4-i)*14; r(x,y,64,340,'#bc935b');r(x,y+8,62,9,'#ebcb87');
 for(let k=0;k<3;k++){box(x+14,y+27+k*85,36,60,15,'#513a2f');r(x+16,y+51+k*85,32,36,'#ffcc79');r(x+30,y+30+k*85,3,58,'#61432a')}
 r(x,y-25,8,340,'#f1ca86')}
 word('WIUT',40,163,170,white,'bold Georgia',465);
 word('WESTMINSTER',51,282,48,gold);word('INTERNATIONAL UNIVERSITY',54,337,28);word('IN TASHKENT',54,383,28);
 });
 ad(27,['#2b075f','#7418cc','#ce3aab'],(word,box,star)=>{
 for(let i=0;i<41;i++){q.beginPath();q.ellipse(844,263,108+i*6,148+i*6,.042*i,0,7);q.strokeStyle=i%3?'#ffabe358':'#a18aff88';q.lineWidth=3;q.stroke()}
 q.save();q.translate(719,282);q.rotate(.24);
 box(-128,-233,270,500,46,grad(-125,0,154,0,'#9fc4f1','#fff','#786993'));box(-123,-229,255,489,45,'#110820');
 box(-114,-220,238,470,38,grad(-111,-216,113,242,'#341aba','#e659fc','#f86e7e','#5715b1'));
 for(let i=0;i<16;i++){q.beginPath();q.arc(93,15,55+i*11,1.8,4.49);q.strokeStyle='#ffdfef66';q.lineWidth=3;q.stroke()}
 box(-44,-213,88,22,14,'#161020');star(-15,30,73,'#fff9');q.restore();
 word('Ucell',61,92,78);word('5G',42,269,246);word('Tezlikni his et',65,433,47,white,'500 Arial')
 });
 ad(28,['#081522','#213641','#935334'],(word,box,star,city)=>{
 city();for(let i=0;i<45;i++){let w=119+31*Math.cos(i*.086);r(798-w,i*11+28,2*w,11,'#0a1b2c');r(800-w,i*11+28,2*w,3,i%3?gold:'#f8e3bb');for(let m=-9;m<9;m++)if(rnd()>.4)r(800+m*w/10,i*11+34,6,3,'#91c5db')}
 r(797,4,4,508,'#f5d599');word('NEST',54,151,136,white,'Georgia');word('O N E',69,297,113,gold,'Georgia');word('T A S H K E N T   C I T Y',75,420,28)
 });
 ad(29,['#23172d','#712344','#c94b55'],(word,box,star)=>{
 for(let i=0;i<48;i++)star(473+rnd()*560,rnd()*512,rnd()*11+3,'#fff6');
 for(let [x,y,t,col] of [[661,104,-.27,'#e0a85c'],[794,222,.18,'#f7dbb2'],[524,290,-.07,'#b72a43']]){
 q.save();q.translate(x,y);q.rotate(t);
 q.strokeStyle='#ffd99b';q.lineWidth=11;q.beginPath();q.ellipse(104,19,55,89,0,0,7);q.stroke();
 poly('#4e2132',0,0,210,0,257,28,244,301,13,300);r(0,0,212,298,grad(0,0,240,290,col,'#a25c52'));
 poly('#fff3',0,0,210,0,0,298);line(37,94,171,94,10,white);line(37,94,104,173,10,white);line(171,94,104,173,10,white);line(104,173,104,211,10,white);q.restore()}
 word('TASHKENT',45,129,75,white,'500 Arial');word('CITY MALL',47,208,77,white,'bold Arial');line(52,277,431,277,3,gold);word('Winter',49,351,77,gold,'italic Georgia');word('COLLECTION',56,436,45)
 });
 ad(30,['#fbd524','#ffb607','#f69712'],(word,box,star)=>{
 q.save();q.translate(768,255);q.rotate(-.29);q.beginPath();q.arc(0,0,218,0,7);q.clip();for(let j=-3;j<4;j++)r(-220,j*124-31,440,62,'#101010');
 let H=q.createRadialGradient(-76,-76,1,0,0,220);H.addColorStop(0,'#fff5');H.addColorStop(.56,'#fff0');H.addColorStop(1,'#67240266');circle(0,0,220,H);q.restore();
 word('beeline',42,178,130,'#181514','bold Arial');word('Uzbekistan',50,306,71,'#181514','500 Arial');word('4G   /   LTE',53,430,34,'#181514')
 });
 ad(31,['#052824','#0a4641','#18907c'],(word,box,star)=>{
 for(let i=0;i<3;i++){q.save();q.translate(670+i*72,263+i*39);q.rotate(-.24+i*.23);
 box(-173,-184,396,253,24,grad(-160,-181,251,68,...[['#b2784e','#593430'],['#dc3648','#821f33'],['#11232b','#253a44']][i]));
 for(let j=0;j<26;j++){q.beginPath();q.arc(204,-59,21+j*7,1.8,4.49);q.strokeStyle='#f1d59138';q.lineWidth=2;q.stroke()}
 box(-138,-84,61,49,9,'#e6ba7b');word('ANORBANK',-141,-138,27);word('UZCARD',79,26,24);q.restore()}
 word('ANOR',41,157,114);word('BANK',48,260,110);word('Raqamli bank',50,406,48,'#c8ffe8','500 Arial')
 });
 // Glazing and silhouettes visible through the shopfronts.
 for(let j=0;j<3;j++)tile(32+j,ink,()=>{
 r(0,0,512,512,grad(0,0,0,512,...[['#37251e','#b9784a','#70422c','#24191d'],['#081832','#527797','#213c53','#0a1325'],['#58393c','#f5bf7e','#7d5639','#38242a']][j]));
 for(let i=0;i<6;i++){
 let x=i*86;
 r(x+3,0,6,512,ink);r(x+9,0,2,512,'#99b3b778');
 if(j===1){r(x+11,0,68,510,'#1d243873');poly('#bce5f526',x+10,185,x+80,0,x+80,215,x+10,398);r(x+14,10,56,6,white)}
 else{
 r(x+38,40,2,90,ink);circle(x+39,131,12,'#ffe3a4');
 r(x+16,240,52,20,ink);r(x+40,256,5,130,ink);
 for(let k of [x+12,x+60]){r(k,285,18,12,ink);r(k,240,4,158,ink);r(k+12,294,3,97,ink)}
 if(i%2===1){r(x+19,340,39,128,'#221d22');for(let n=0;n<7;n++)line(x+37,350,x+8+rnd()*65,202+rnd()*123,7,'#223321')}}
 }
 r(0,375,512,137,'#15223080');r(0,29,512,10,ink);
 poly('#a6d3ff1c',0,480,233,0,397,0,132,512);
 });
 tile(35,'#26333f',()=>{for(let j=0;j<2;j++)for(let k=0;k<4;k++){
 let x=128*k,y=j*256; r(x+3,y+3,122,251,grad(x,y,x+120,y+222,'#2c526c','#152b44','#081826'));
 for(let u=0;u<4;u++)r(x+u*32,y,4,256,'#75889b');r(x,y+80,128,4,ink);
 r(x+4,y+175,119,78,'#8398a280');r(x,y+176,128,3,'#c8e5fc');r(x,y+245,128,11,'#e1e1d8')}});
 tile(36,ink,()=>{for(let k of [0,1]){
 let x=k*254;r(x+11,12,229,487,grad(x,30,x+250,478,'#192430','#b08357','#262838','#102238'));r(x+9,93,230,12,ink);
 poly('#ffffff26',x+11,352,x+214,112,x+239,114,x+239,207,x+11,483);r(x+17,412,215,81,'#28262395')
 }r(0,495,512,10,gold)});
 tile(37,'#423226',()=>{txt('T A S H K E N T',256,246,139,white,'bold Arial',456)});
 tile(38,'#161618',()=>{circle(256,256,233,white);circle(256,256,222,ink);txt('49',256,209,258,white);txt('Cafe',256,378,92,white,'italic Georgia')});
 tile(39,'#003733',()=>{txt('WIUT',256,245,136,white,'bold Georgia')});
 return sheet;
};
