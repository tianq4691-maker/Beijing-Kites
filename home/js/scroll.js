(()=>{

const $=id=>document.getElementById('home-'+id),view=$('view'),dlg=$('dlg'),panel=$('body'),mapEl=$('map'),PI=Math.PI,cos=Math.cos,sin=Math.sin;
let g,seed=17,R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function path(p,c,l,w=1,close=true){g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(close)g.closePath();if(c){g.fillStyle=c;g.fill()}if(l){g.strokeStyle=l;g.lineWidth=w;g.stroke()}}
function line(p,c,w){path(p,null,c,w,false)}
function oval(x,y,w,h,c,l){g.beginPath();g.ellipse(x,y,w,h,0,0,2*PI);g.fillStyle=c;g.fill();if(l){g.strokeStyle=l;g.lineWidth=.7;g.stroke()}}
function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function txt(t,x,y,s,c='#66543a',font='KaiTi',halo=0){g.font='bold '+s+'px '+font+',serif';g.textAlign='center';g.textBaseline='middle';if(halo){g.strokeStyle='#f6e9c9';g.lineWidth=halo;g.strokeText(t,x,y)}g.fillStyle=c;g.fillText(t,x,y)}
const paper=document.createElement('canvas');paper.width=4000;paper.height=2400;
function base(){
g=paper.getContext('2d');g.setTransform(1,0,0,1,0,0);g.scale(2,2);g.translate(280,200);box(-280,-200,2000,1200,'#ebdaba');g.lineJoin='round';g.save();g.transform(1,0,-.155,1,62,0);
function route(p,w,c='#f6ebce'){line(p,'#967c51',w+1.5);line(p,c,w)}
function pine(x,y,r=4){oval(x+3,y+1,r*1.25,r*.55,'#55472e44');box(x-.6,y-6,1.3,7,'#674c30');let k=R();oval(x,y-r,r,r*1.13,k<.4?'#626f53':'#7d8050','#544f35');oval(x-r*.18,y-r*1.32,r*.83,r*.8,k<.4?'#8e9a6d':'#abb06d');oval(x-r*.35,y-r*1.58,r*.48,r*.36,'#eee0a365')}
function roof(x,y,w,d,h,kind=0){
let a=y-h,b=a-d*.48,bk=a-d;
path([[x,y],[x+w,y],[x+w+6+h*.55,y+3+h*.55],[x+6,y+3+h*.55]],'#4b341f4d');
box(x,y-h,w,h,kind?'#913d25':'#cbb794');box(x,a,w,1.3,'#49362295');
for(let i=1.5;i<w-1;i+=kind?4:5)box(x+i,a+1,kind?2:1.5,h-1,kind?'#462c20':'#6d5743');
let col=kind==1?['#ffe5a1','#c78a36','#81562a']:kind==2?['#9aaab1','#455b63','#37434a']:R()<.48?['#b5afa0','#837d6d','#605647']:['#c9bd9e','#9b8b70','#736048'];
path([[x-1,bk],[x+w+1,bk],[x+w+2,a],[x-2,a]],col[0],col[2],.6);
path([[x-1,b],[x+w+1,b],[x+w+2,a],[x-2,a]],col[1],col[2],.6);
line([[x-1,b-.6],[x+w+1,b-.6]],kind?'#f3ce7a':'#e3d4b3',.8);
if(kind){for(let m=0;m<w;m+=2.2)line([[x+m,b],[x+m,a]],'#ffe39d80',.65);line([[x-4,a-2],[x,a],[x+w,a],[x+w+4,a-2]],'#553e2c',1.3)}
}
function grove(x,y,w,h,n){box(x,y,w,h,'#bcc097');let pts=Array.from({length:n},()=>[x+R()*w,y+R()*h]);pts.sort((a,b)=>a[1]-b[1]).forEach(([u,v])=>pine(u,v,2+R()*3))}
function lake(p,w){line(p,'#80724e',w+6);line(p,'#e9daaf',w+4);line(p,'#67968c',w);line(p,'#91b8aa',w*.77);line(p,'#c7d4b9',.7)}
function lane(x,y,w,h){box(x,y,w,h,"#d0b98b65");g.strokeStyle="#a98d5c";g.lineWidth=.65;g.strokeRect(x,y,w,h);for(let j=y+13;j<y+h;j+=14+R()*3){let last=x+1;while(last<x+w-10){let z=Math.min(10+R()*20,x+w-last);if(R()<.93){box(last,j-11,z,12,'#d6c39f');box(last,j-9,1,9,'#8c765b');roof(last+1,j-5,z-3,5,2+R()*2);if(R()<.55)roof(last+1,j+1,z-2,4,2.5)}if(R()<.51)pine(last+z*.25,j+1,2+R()*2.5);last+=z+2}}}
function wall(x,y,X,Y){let p=[[x+5,y+5],[X+5,Y+5]];line(p,'#48371c43',18);line([[x,y],[X,Y]],'#615842',13);line([[x,y-4],[X,Y-4]],'#aea27d',8);let n=Math.ceil(Math.hypot(X-x,Y-y)/6);for(let i=0;i<n;i++)box(x+(X-x)*i/n,y-9+(Y-y)*i/n,3.6,3,'#665e49')}
function enclosure(x,y,w,h){box(x,y,w,h,'#ac5e3a');box(x+3,y+3,w-6,h-7,'#e5c79b');box(x,y+h-2,w,3,'#805135')}
function city(){
const yuan=era===0,ming=era===1,qing=era===2,now=era===4;
function words(items){for(let [t,x,y] of items)txt(t,x,y,15,'#57462e','KaiTi',4)}
function gate(x,y){box(x-19,y-8,38,12,'#79705a');box(x-4,y-5,8,9,'#3d3023');roof(x-16,y-8,32,9,5,2);roof(x-11,y-15,22,6,4,2)}
function hall(x,y,w,h){enclosure(x-w/2,y-h/2,w,h);for(let j=-1;j<=1;j++){let v=y+j*h*.29;box(x-w*.22,v-4,w*.44,9,'#fbebc4');roof(x-w*.16,v,w*.32,12,7,1);for(let k of [-1,1])roof(x+k*w*.35-w*.09,v,w*.18,8,4,1)}}
function wild(x,y,w,h,n){for(let i=0;i<n;i++){let u=x+R()*w,v=y+R()*h;if(R()<.7)pine(u,v,2+R()*3);else roof(u,v,9+R()*12,5,3)}}
function vessel(x,y){path([[x-17,y],[x+16,y],[x+9,y+5],[x-10,y+5]],'#764526','#503621');line([[x,y],[x,y-24]],'#6b462e',1.3);path([[x+1,y-24],[x+11,y-6],[x+1,y-5]],'#fff3c7','#866340')}
function block(x,y,w,h){let d=5;path([[x,y],[x+w,y],[x+w+h*.47,y+h*.31],[x+h*.47,y+h*.31]],'#59452838');box(x,y-h,w,h,'#9a9583');path([[x,y-h],[x+5,y-h-d],[x+w+5,y-h-d],[x+w,y-h]],'#ede6d1','#82795f',.5);path([[x+w,y],[x+w+5,y-d],[x+w+5,y-h-d],[x+w,y-h]],'#756e60');for(let j=3;j<h-1;j+=3)box(x+1,y-j,w-2,1.2,'#545f58')}
function ave(p,w){route(p,w,'#b9af93');line(p,'#fff2ce',1.5);for(let i=1;i<p.length;i++){let [a,b]=p[i-1],[u,v]=p[i],n=Math.hypot(u-a,v-b)/54;for(let j=1;j<n;j++){let k=j/n;box(a+(u-a)*k,b+(v-b)*k+(j%2?2:-5),6,3,j%3?'#faf0d8':'#97482f')}}}
if(yuan){
wild(-120,-68,264,810,350);wild(1285,-40,260,850,380);wild(100,654,1160,190,360);
for(let x=160;x<1260;x+=112)for(let y=53;y<610;y+=74){
if(x>=380&&x<832&&y>180&&y<560)continue;
if(y<130||R()<.14)wild(x,y,100,64,17);else lane(x,y,102,63)}
for(let x of [260,380,937,1060,1170])route([[x,45],[x,635]],9);
for(let y of [138,298,530]){route([[155,y],[410,y]],9);route([[833,y],[1280,y]],9)}
route([[711,46],[711,630]],13);route([[295,142],[580,177],[710,177],[1070,142]],7);
grove(401,299,421,250,500);lake([[384,137],[490,194],[548,223],[644,258],[696,260]],50);
lake([[417,172],[481,206],[514,201],[580,250],[632,253]],36);
lake([[690,260],[715,257],[790,292],[895,297],[896,397],[1040,402],[1154,433],[1490,433]],13);
lake([[596,314],[574,378],[574,431],[602,511]],66);oval(581,380,26,17,'#82914b');roof(567,378,25,9,6,1);
route([[708,237],[708,278]],12);vessel(513,218);vessel(629,258);vessel(754,280);
hall(718,436,152,160);hall(467,368,109,81);hall(473,485,106,83);gate(715,200);gate(714,253);
let p=[[150,43],[1270,43],[1270,632],[150,632],[150,43]];lake([[137,31],[1284,31],[1284,646],[137,646],[137,31]],12);for(let k=1;k<p.length;k++)wall(...p[k-1],...p[k]);
for(let [x,y] of [[380,43],[937,43],[150,138],[150,298],[150,530],[1270,138],[1270,298],[1270,530],[380,632],[715,632],[937,632]])gate(x,y);
words([['健德门',380,64],['安贞门',937,64],['肃清门',183,136],['和义门',180,273],['平则门',183,506],['光熙门',1228,114],['崇仁门',1228,275],['齐化门',1228,508],['顺承门',380,597],['丽正门',715,597],['文明门',937,597],['积 水 潭',580,235],['太 液 池',577,430],['隆福宫',466,541],['兴圣宫',466,311],['大 内',718,535],['钟鼓楼市',754,176],['万宁桥',759,253],['通 惠 河',1012,403]]);return}
if(!now){wild(-145,0,240,400,260);wild(1300,-10,235,405,200);wild(-120,730,1640,151,520)}
for(let x=now?-100:10;x<1430;x+=100)for(let y=6;y<688;y+=50){
if(!now&&y<405&&(x<110||x>=1310))continue;
if((x>=510&&x<=880&&y<330)||(y>=553&&x>=510&&x<1080)||(y>=602&&x>=410&&x<=510))continue;
if(now&&(x<295||x>1090||y>493||R()<.29)){for(let j=0;j<2;j++)for(let i=0;i<3;i++)block(x+7+30*i,y+21+22*j,15+R()*10,8+R()*22);continue}
if((ming&&y>490&&R()<.74)||(qing&&y>552&&R()<.53))wild(x,y,90,44,19);
else lane(x+2,y+4,92,42)}
for(let x of [320,432,955,1097])route([[x,0],[x,402]],9);
for(let y of [110,207,323]){route([[110,y],[490,y]],9);route([[880,y],[1309,y]],9)}
route([[720,-33],[720,717]],14);route([[310,408],[316,568],[290,704]],9);route([[1095,399],[1091,694]],9);
route([[721,413],[624,462],[450,527],[166,585]],10);route([[720,412],[885,480],[975,506],[1348,519]],10);
route([[70,506],[735,506],[1266,506]],9);route([[462,449],[609,449]],8);
grove(496,100,384,220,820);grove(500,0,191,98,245);
lake([[481,-23],[553,22],[600,58],[648,76],[670,87]],29);lake([[581,119],[554,162],[554,218],[573,249],[561,295],[586,310]],47);
route([[528,209],[611,209]],5);oval(568,151,18,14,'#8f9156');if(!ming){box(565,131,7,19,'#fff7da');oval(568,135,6,6,'#fff9df','#af9663')}
hall(720,221,146,124);for(let k=0;k<3;k++)oval(720,137-k*4,58-k*9,12,'#7d8553');
if(!ming)for(let j=-2;j<=2;j++)roof(712+j*18,130+Math.abs(j)*3,15,5,5,1);
roof(689,326,62,13,8,1);gate(720,87);
grove(753,532,301,159,772);grove(542,now?590:534,154,159,370);
for(let [x,y,w,h] of [[755,532,299,156],[542,now?590:534,154,now?101:156]]){g.strokeStyle='#89714d';g.lineWidth=3;g.strokeRect(x,y,w,h)}
for(let i=3;i;i--)oval(904,566,17+i*6,10+i*3,'#eee4cb','#9e9279');
for(let j=0;j<3;j++){let y=563-j*6,r=23-4*j;box(896,y-6,16,7,'#934b31');path([[904-r,y-4],[904,y-15],[904+r,y-4],[904,y-1]],'#395967','#323e3d')}
for(let j=0;j<3;j++)roof(592,617+j*18,40,9,5,1);
grove(408,608,123,85,95);lake([[413,666],[465,638],[504,658]],now?26:10);
if(now){
ave([[118,405],[118,2],[1290,2],[1290,408],[1260,682],[1094,720],[320,720],[111,660],[118,405]],19);
ave([[-200,337],[1600,337]],18);ave([[113,406],[721,406],[1290,406]],12);ave([[288,509],[1120,509]],12);
ave([[553,405],[553,501],[536,554]],10);ave([[536,554],[720,554]],9);route([[620,554],[620,595]],5);
for(let x of [118,1290])for(let y of [336,406]){oval(x,y,16,12,'#9b9c73','#775');oval(x,y,10,7,'#e8debf')}
for(let y of [1,2,3])route([[1400,429+y*3],[1110,429+y*3],[969,410+y*3]],1);
box(682,348,76,45,'#ece0c3');box(712,365,16,4,'#a0947f');gate(720,705);gate(720,405);
words([['西 二 环',132,270],['东 二 环',1286,255],['长 安 街',1081,337],['北京站',1045,429],['南 二 环',997,720],['地安门西大街',606,105],['永定门',782,702],['北纬路',625,540]]);
}else{
for(let p of [[122,0,1280,0],[122,0,122,405],[1280,0,1280,405],[7,405,1415,405],[7,405,7,704],[7,704,1415,704],[1415,405,1415,704]])wall(...p);
lake([[2,420],[1415,420]],8);lake([[0,722],[1438,722]],12);
for(let [x,y] of [[320,405],[720,405],[1097,405],[720,704],[302,704],[1111,704],[122,124],[122,324],[1280,124],[1280,324],[433,0],[929,0],[7,462],[1415,462],[7,626],[1415,626]])gate(x,y);
if(ming){for(let x of [535,560,585]){oval(x,441,12,6,'#b28a58');box(x-2,425,5,15,'#85624b');box(x-9,444,18,4,'#826844')}words([['琉璃窑厂',562,467],['灯 市',960,294],['承天门',720,341],['万 岁 山',721,110]])}
else{for(let j=0;j<4;j++)oval(517,613-j*3,24-j*4,11,'#afa360');words([['窑台',516,587],['琉璃厂',544,472],['天安门',720,341],['景 山',721,106]]);for(let [x,y] of [[1052,752],[490,-42],[1340,290],[62,184]])kite(x,y,.58,'#b65433')}
words([['宣武门',320,372],['崇文门',1097,375],['永定门',720,673],['广安门',45,598],['朝阳门',1240,108],['阜成门',170,110]]);
}
words([['正阳门',712,379],[now?'故 宫':'紫 禁 城',720,295],['太 液 池',554,192],['什刹海',593,53],['天 坛',907,610],['先 农 坛',621,676],['西 四',430,208],['东 四',957,207]]);
if(now)words([['天安门',721,317],['景 山',721,106],['琉璃厂',530,476]])}

if(era!==3)city();else{for(let i=0;i<1900;i++){let x=-200+R()*1820,y=-100+R()*1000;if(x<120||x>1290||y>713){if(R()<.25)roof(x,y,8+R()*12,5,3);else pine(x,y,2+R()*4)}}
let xs=[0,122,213,321,420,490,555,622,720,815,881,958,1050,1150,1280,1420],ys=[-85,-22,36,99,154,203,254,333,402,451,504,560,604,652,703];
for(let i=0;i<xs.length-1;i++)for(let j=0;j<ys.length-1;j++){
let x=xs[i],y=ys[j],w=xs[i+1]-x,h=ys[j+1]-y;
if(y<402&&(x<122||x>=1280))continue;
if((y>=99&&y<333&&x>=490&&x<881)||(y>=560&&x>=555&&x<1050)||(y>=604&&x>=420&&x<555)||(y<99&&x>=490&&x<720))continue;
lane(x+5,y+6,w-8,h-8)}
for(let x of [321,420,958,1150])route([[x,-50],[x,395]],8);
for(let y of [99,203,333]){route([[121,y],[482,y]],7);route([[884,y],[1282,y]],7)}
route([[420,98],[555,98],[720,132],[955,131]],7);route([[435,66],[435,100]],4);
route([[958,229],[1100,229]],5);route([[958,249],[1120,249]],5);
route([[416,402],[416,495],[310,542],[318,668]],8);
route([[555,403],[555,507],[536,548],[535,610]],9);
route([[721,410],[636,475],[555,501],[386,539],[288,561],[180,604]],8);
route([[720,411],[817,489],[1054,526],[1260,535]],9);
route([[215,501],[555,502],[720,501],[1280,504]],9);
route([[720,-50],[720,702]],14);
route([[535,554],[720,554]],8);route([[620,554],[620,597]],5);
route([[478,449],[600,449]],7);route([[568,447],[568,425]],4);
grove(490,103,387,223,850);grove(500,-20,184,123,260);
lake([[505,-31],[546,12],[598,55],[642,81],[673,92]],33);
lake([[578,122],[555,160],[555,211],[576,251],[562,295],[589,314]],48);
route([[517,210],[617,210]],5);route([[580,28],[571,51]],4);
function enclosure(x,y,w,h){box(x,y,w,h,'#ac5e3a');box(x+3,y+3,w-6,h-7,'#e5c79b');box(x,y+h-2,w,3,'#805135')}
enclosure(647,155,146,118);route([[720,158],[720,326]],7);
for(let z of [659,763])for(let y=173;y<=258;y+=17)roof(z,y,20,7,4,1);
for(let [y,w] of [[152,32],[176,33],[192,27],[212,23],[235,43],[255,30],[275,38],[327,56]]){box(720-w*.65,y-5,w*1.3,8,'#f0debb');roof(720-w/2,y,w,10,7,1)}
for(let y of [135,149,164])oval(720,y-17,48-(y-135)*.65,12,'#7b8958');roof(708,129,24,8,6,1);
grove(750,548,298,146,820);grove(560,593,133,97,255);
for(let [x,y,w,h] of [[755,545,292,149],[557,593,140,98]]){g.strokeStyle='#7e684b';g.lineWidth=3;g.strokeRect(x,y,w,h);route([[x+w/2,y],[x+w/2,y+h]],6)}
for(let i=3;i;i--)oval(903,553,17+i*6,10+i*3,'#eee4cb','#9e9279');
for(let j=0;j<3;j++){let y=551-j*6,r=23-4*j;box(895,y-6,16,7,'#934b31');path([[903-r,y-4],[903,y-15],[903+r,y-4],[903,y-1]],'#395967','#323e3d');line([[903-r,y-4],[903,y-1],[903+r,y-4]],'#c6b586',1)}
for(let j=0;j<4;j++)roof(608,610+j*18,39,9,5,1);
grove(420,602,130,90,110);lake([[412,662],[461,644],[491,655],[513,644],[549,660]],20);
function wall(x,y,X,Y){let p=[[x+5,y+5],[X+5,Y+5]];line(p,'#48371c43',18);line([[x,y],[X,Y]],'#615842',13);line([[x,y-4],[X,Y-4]],'#aea27d',8);let n=Math.ceil(Math.hypot(X-x,Y-y)/6);for(let i=0;i<n;i++)box(x+(X-x)*i/n,y-9+(Y-y)*i/n,3.6,3,'#665e49')}
for(let [x,y,X,Y] of [[122,-26,1280,-26],[122,-26,122,405],[1280,-26,1280,405],[4,405,1414,405],[4,405,4,704],[4,704,1414,704],[1414,405,1414,704]])wall(x,y,X,Y);
lake([[10,420],[710,420],[1410,420]],7);lake([[-22,723],[720,723],[1440,723]],12);
for(let [x,y] of [[322,405],[555,405],[720,405],[1097,405],[720,704],[122,203],[1280,203],[1280,333],[122,333]]){route([[x,y-14],[x,y+24]],13);box(x-18,y-9,36,14,'#786d55');box(x-4,y-4,8,9,'#423426');if(x!=555){roof(x-14,y-9,28,8,5,2);roof(x-12,y-15,24,6,4,2)}}
for(let [t,x,y] of [['宣武门',322,379],['和平门',555,382],['正阳门',719,377],['崇文门',1097,379],['永定门',720,681],['东 交 民 巷',905,362],['天 安 门',721,342],['先 农 坛',630,671],['天 坛',904,595],['故　宫',720,293],['北 海',552,181],['什 刹 海',614,69],['东 四',956,202],['护 国 寺 街',470,107],['琉璃厂',550,472],['北纬路',667,554],['陶然亭',492,657],['大栅栏',667,457],['珠市口',720,504],['景 山',719,100],['史家胡同',1032,251],['内务部街',1035,228],['护城河',1210,420]])txt(t,x,y,14,'#54432f','KaiTi',3.6);
}g.restore();let d=g.getImageData(0,0,4000,2400);for(let i=0;i<d.data.length;i+=4){let n=(R()-.5)*15;for(let j=0;j<3;j++)d.data[i+j]+=n}g.putImageData(d,0,0)}
let A,C,S,parts,draws,unit;
function P(x,y,z){return [x*C-z*S,(z*C+x*S)*.54-y*.842]}
function part(x,z,fn){parts.push([z*C+x*S,fn])}
function face(p,c,l='#493427',w=.65){path(p.map(v=>P(...v)),c,l,w)}
function rod(p,c,w=1){line(p.map(v=>P(...v)),c,w)}
function ball(x,y,z,w,h,c){oval(...P(x,y,z),w,h,c,'#59442e')}
function cube(x,y,z,w,h,d,c,t=c){let a=x-w/2,b=x+w/2,u=z-d/2,v=z+d/2,f=C>0?v:u,k=S>0?b:a;
face([[a,y,f],[b,y,f],[b,y+h,f],[a,y+h,f]],c);let side=[[k,y,u],[k,y,v],[k,y+h,v],[k,y+h,u]];face(side,c);face(side,'#291b1744');face([[a,y+h,u],[b,y+h,u],[b,y+h,v],[a,y+h,v]],t)}
function kite(x,y,r,color){g.save();g.translate(x,y);g.scale(r,r);g.rotate(.26);let p=new Path2D('M-3 -9 Q0 -17 3 -9 L19 -16 Q20 -1 8 4 L15 19 0 10 -15 19 -8 4 Q-20 -1 -19 -16Z');g.fillStyle='#253c3d';g.fill(p);g.strokeStyle='#552918';g.lineWidth=.65;g.stroke(p);
for(let k of [-1,1]){g.scale(-1,1);path([[2,-6],[17,-13],[8,0],[2,5]],color,'#f9dfa1');oval(9,-6,2,2,'#f3d290');line([[3,8],[11,15],[7,6]],'#e8b84f',1.5);oval(2,-9,1,1,'#fff4cd')}oval(0,1,4,6,'#e9bd64');oval(0,0,2.5,3,color);g.restore()}
function fly(x,z,h,sz,col){part(x,z,()=>{let [a,b]=P(x,h,z);let [u,v]=P(x,9,z);g.beginPath();g.moveTo(u,v);g.quadraticCurveTo(u+20,v-26,a+17,b);g.strokeStyle='#5a3b2e';g.lineWidth=.9;g.stroke();kite(a+17,b,sz,col)})}
function tree3(x,z,h){part(x,z,()=>{cube(x,0,z,3,h,3,'#67432c');for(let i=0;i<12;i++){let a=i*2.4;ball(x+cos(a)*8,h+sin(a)*6+i*.8,z+sin(a)*7,7,6,['#75773b','#939342','#b6a94e','#cabb68'][i>>2])}})}
function person(x,z,c){part(x,z,()=>{for(let i of [-1,1])rod([[x+i*2,1,z],[x+i,7,z]],'#362f26',2.3);cube(x,5,z,5,8,4,c);ball(x,15,z,3,3,'#e5b382');ball(x,17,z-.4,3.2,2,'#302d28');rod([[x-3,10,z],[x-4,12,z+4]],c,2)})}
function house(x,z,w,d,h,sign='',tone='#545957',turn=false){part(x,z,()=>{
let a=w/2,b=d/2;let V=(i,j,k)=>turn?[x+k,j,z-i]:[x+i,j,z+k],B=(i,j,k,W,H,D,c,t)=>cube(...V(i,j,k),turn?D:W,H,turn?W:D,c,t),F=(p,c)=>face(p.map(v=>V(...v)),c),L=(p,c,w)=>rod(p.map(v=>V(...v)),c,w);
B(0,0,0,w+7,4,d+7,'#83705c','#d2b995');B(0,4,0,w,h-4,d,'#bba080','#8c6f4f');
if((turn?S:C)>0){B(0,4,b+1,w-3,h-5,2,'#6a3723');for(let m=-a+6;m<a-3;m+=9){B(m,10,b+2,6,h-14,1,'#e1b46e');L([[m,10,b+3],[m,h-4,b+3]],'#4d3225',1);L([[m-3,15,b+3],[m+3,15,b+3]],'#4d3225',1)}
B(0,4,b+3,13,h-4,2,'#382820');B(0,2,b+6,18,2,6,'#baab92');for(let m of [-a+1,-8,8,a-1])B(m,4,b+4,2.5,h,3,'#a33b24');B(0,h-3,b+3,w+4,4,4,'#773622');if(sign){B(0,h-8,b+6,31,8,2,'#302e25');let [u,v]=P(...V(0,h-4,b+7));txt(sign,u,v,6,'#ffe09a');for(let m of [-a+4,a-4]){ball(...V(m,h-7,b+7),4.4,5.5,'#ce3921');L([[m,h-13,b+7],[m,h-16,b+7]],'#e2a439',1.6)}}}
let top=h+14;
for(let k of [-1,1].sort((a,b)=>(a-b)*(turn?S:C))){let D=(t,s)=>[t*(a+6),top-14*s+3*s*s+Math.pow(t,8)*s*3,k*(b+7)*s];
for(let seg=0;seg<2;seg++){let l=seg/2,r=l+.5;for(let i=0;i<24;i++){let t=i/12-1,u=t+1/12;face([D(t,l),D(u,l),D(u,r),D(t,r)].map(v=>V(...v)),tone,'#303331',.36);L([D(t,l),D(t,r)],k>0?'#b5afa0':'#858e88',.65)}}
L(Array.from({length:25},(_,i)=>D(i/12-1,1)),'#302f29',2.3)}
L([[-a-6,top+3,0],[-a-3,top,0],[a+3,top,0],[a+6,top+3,0]],'#383832',3);L([[-a-4,top+1,0],[a+4,top+1,0]],'#bca97d',1)})}
function stall(x,z,col){part(x,z,()=>{cube(x,0,z,43,10,15,'#824628','#d6a65e');for(let k of [-19,19])cube(x+k,0,z,2,26,2,'#693622');for(let i=-24;i<24;i+=6){let c=i%12?col:'#f3d399';face([[x+i,28,z-9],[x+i+6,28,z-9],[x+i+6,22,z+12],[x+i,22,z+12]],c);face([[x+i,22,z+12],[x+i+6,22,z+12],[x+i+6,18,z+12],[x+i,18,z+12]],c)}})}
function model(id,x,y,scale,ang){g.save();g.translate(x,y);g.scale(scale,scale);C=cos(ang);S=sin(ang);parts=[];g.lineJoin='round';let w=[106,119,119,94,94,94,72,109,117,113,118][id],d=[74,100,100,78,78,78,59,65,72,76,73][id];
oval(5,6,w*.69,d*.44,'#51381c23');oval(4,5,w*.6,d*.39,'#51381c32');
if(![7,8,10].includes(id))cube(0,-3,0,w,3,d,'#957552','#d6bc8f');
if(id==1||id==2){let n=id==1;house(0,-33,94,25,26,'',n?'#515c5c':'#6b6861');for(let k of [-1,1]){house(44*k,1,43,20,22,'','#5a6060',true);part(k*35,42,()=>cube(k*35,0,42,44,12,4,'#a79070','#524c42'))}house(n?-6:7,39,35,15,18,n?'哈氏':'曹氏');tree3(n?20:-22,2,23);person(1,5,'#375756');if(n)fly(-32,7,98,.53,'#b92b22');else tree3(29,28,29)}
if(id==0||id==3){house(0,-10,id?80:92,40,32,id?'哈记风筝':'纸鸢工坊',id?'#556163':'#48585b');tree3(-45,-14,36);person(-8,27,'#354d53');person(9,31,'#ab462e');for(let i=0;i<3;i++){let x=19+i*10;part(x,23,()=>{rod([[x,0,23],[x,23,23]],'#69412b',1.3);kite(...P(x,22+i*4,23),.38,i%2?'#377673':'#d13e23')})}fly(-49,18,99,.72,'#d13e23')}
if(id==4||id==5){house(0,-22,78,19,19,'','#666561');stall(-19,7,id==4?'#30635d':'#bd3f24');stall(24,2,id==4?'#bd502c':'#b63522');for(let i=0;i<6;i++)person(i*13-34,25+i%2*8,['#435752','#9e3926','#b48850'][i%3]);if(id===5&&era===4){for(let i=-3;i<=3;i++)part(i*9,21,()=>cube(i*9,11,14,7,2,6,i%2?'#f6e4be':'#485467'))}if(id==4){for(let i=-1;i<2;i++)fly(i*23-20,11,69+i*8,.49,i?'#c64229':'#268077')}else{part(0,47,()=>{for(let x of [-40,40])cube(x,0,14,2,55,2,'#6c3523');for(let i=-4;i<=4;i++){let x=i*10,y=46+i*i*.55;rod([[x,y,14],[x+10,46+(i+1)**2*.55,14]],'#51371e',.9);ball(x,y-4,14,4,5,'#d73a1e')}})}}
if(id==6){for(let [w,y,h,c] of [[42,0,5,'#877761'],[35,5,6,'#b09673'],[25,11,46,'#b78b60'],[30,55,4,'#594936'],[28,59,27,'#cfab77'],[33,86,4,'#5e4937'],[28,90,4,'#8b5836'],[19,94,4,'#644535'],[11,98,5,'#614734']])cube(0,y,0,w,h,w,c);
for(let k of [-1,1]){if(k*C>0)clock(0,k*14,C);if(k*S>0)clock(k*14,0,S)}
function clock(x,z,t){let [a,b]=P(x,73,z);g.save();g.translate(a,b);g.transform(Math.abs(t),(x?-C:S)*.54*Math.sign(t),0,.84,0,0);oval(0,0,11,11,'#fff3cc','#302c23');for(let i=0;i<12;i++)oval(cos(i*PI/6)*9,sin(i*PI/6)*9,.6,.6,'#302c23');line([[-4,-4],[0,0],[6,-4]],'#34291d',1.6);g.restore()}
for(let i=-1;i<=1;i++){let side=Math.sign(C)*12.6;rod([[i*8,14,side],[i*8,51,side]],'#745033',2)}
person(23,18,'#4e6262');person(-24,23,'#ae3828');fly(-59,20,55,.48,'#bf4520')}
if(id==7){for(let i=0;i<5;i++)oval(-i,-i*3,58-i*5,30-i*3,['#a38553','#b59b5f','#c0a967','#beba76','#b2ae5f'][i]);tree3(-39,-10,29);tree3(38,-13,23);person(22,18,'#425358');person(-20,25,'#ac4b27');person(4,21,'#72513a');fly(-22,25,88,.81,'#c13824');fly(18,16,65,.53,'#2a7470')}
if(id===8||id===10){oval(0,0,61,33,id===8?'#a6a968':'#91ab66','#887440');tree3(-45,-11,25);tree3(46,-8,15);
if(id===10){part(19,-21,()=>{for(let j=0;j<6;j++){let w=21-2*j;cube(19,3+j*9,-21,w,9,w,'#ab5534');cube(19,11+j*9,-21,w+6,2,w+6,'#455856')}rod([[19,59,-21],[19,70,-21]],'#5d4624',2)})}
for(let i=0;i<(id===8?3:5);i++){let u=i*14-29;person(u,10+i%2*9,['#3c5058','#b73a23','#b5853c'][i%3]);if(i%2===0)fly(u,14,i===0?82:i===2?62:78,.53,i===2?'#367c7e':'#c5452b')}}
if(id===9){part(0,-17,()=>{cube(0,0,-17,81,24,35,'#897d65','#d6c6a8');for(let k=-4;k<5;k++)cube(k*9,24,0,6,4,4,'#ad9d7e');if(C>0){cube(0,0,1,14,14,2,'#3c3023');ball(0,14,2,7,6,'#3c3023')}});
part(0,-16,()=>{cube(0,27,-17,56,17,25,'#872e1b');for(let i=-2;i<=2;i++)cube(10*i,30,-4,7,10,1,'#dab16b');for(let j=0;j<2;j++){let r=37-j*5,h=43+9*j;for(let k of [-1,1])face([[-r,h,-17+k*22],[r,h,-17+k*22],[r-7,h+12,-17],[-r+7,h+12,-17]],'#445655');rod([[-r,h,-17+22],[r,h,-17+22]],'#d7a655',2)}});person(-17,26,'#245e5f');person(20,24,'#b94829');fly(19,26,81,.59,'#c4432a')}

parts.sort((a,b)=>a[0]-b[0]).forEach(v=>v[1]());g.restore()}

const db=window.HomeKiteData(),{names,labels,cities,sets,geoNotes,sources,mapRefs}=db;let era=3,ids=sets[3],data=db.get(era);const old=i=>era===4&&[3,4,6,7].includes(i);function configure(){ids=sets[era];seed=[831,1553,1758,17,2022][era];data=db.get(era)}
function tag(i){return i===8?'城外四郊 · 范围示意':i===10?'↙ 丰台 · 图外索引':era<2?'主题院落 · 非旧址':era===4?'↖ 海淀上庄 · 图外索引':'↖ 京西香山 · 图外索引'}
function events(year){let a={2015:['4月11日','北京园博园','传统风筝与现代风筝同场放飞。',24],2018:['4月26日','北京园博园','国际风筝邀请赛与京津冀风筝联谊赛在此开幕。',25],2022:['9月11日','北京园博园','第十届国际风筝节举办邀请赛和京津冀交流赛。',26],2024:['4月13日至14日','丰台王佐镇怪村四季花海','第十二届赛事另在怪村举行，本届不计入园博园。',27]}[year];$('evt').innerHTML=[2015,2018,2022,2024].map(y=>'<button class="'+(year==y?'home-red':'')+'" onclick="HomeKites.events('+y+')">'+y+(y===2024?' 异地':'')+'</button>').join(' ')+'<p>'+year+'年'+a[0]+' · '+a[1]+'<br>'+a[2]+'</p>'+refs([a[3]])}

let bare=false,focusId=-1,pinHit=[];
function refs(ids){return ids.map(i=>'<a class="home-ref" href="https://'+sources[i][1]+'" target="_blank" rel="noopener">'+sources[i][0]+' ↗</a>').join('')}
function toggleMap(){cancelWalk();bare=!bare;if(era<2)$('help').innerHTML=bare?'主题院落无旧址，返回沙盘查看':'虚线框为跨期主题院落<br>引线指向落点 · 非等比例';focusId=-1;$('mode').textContent=bare?'返回沙盘':'只看落点';hover=-1;draw()}
function pins(s){pinHit=[];let px=x=>W/2+(x-cx)*s,py=y=>H/2+(y-cy)*s;
for(let i of ids){let [name,x,y,b,,,,a]=data[i];
let X=px(x),Y=py(y);
if(!a){if(!bare){g.save();g.translate(X,Y);g.scale(s,s);box(-96,-108,192,208,'#fcf3dbe8');g.strokeStyle='#927846';g.setLineDash([6,3]);g.strokeRect(-96,-108,192,208);txt(tag(i),0,-96,13);g.restore()}continue}
let u=px(a[0]+62-.155*a[1]),v=py(a[1]),state=i===hover||focusId==i,col=state?'#b32f19':colors[b];
if(bare){let [dx,dy]=[[79,-28],[84,-12],[0,0],[-87,-55],[-64,53],[84,-41],[82,20],[-68,33],[0,0],[92,-51],[0,0]][i];X=u+dx;Y=v+dy}
let p=[[u,v],[X,Y]];line(p,'#fff6df',state?5:3.8);line(p,col,state?2.6:1.45);
if(bare){let w=name.length*14+22;box(X-w/2,Y-14,w,28,state?col:'#fff6df');g.strokeStyle=col;g.lineWidth=1;g.strokeRect(X-w/2,Y-14,w,28);txt(name,X,Y+1,14,state?'#fff6df':col,'SimSun');hit.push([i,X,Y,w/2,Y+14,14])}
pinHit.push([u,v,i,col,state])}
for(let [x,y,i,c,on] of pinHit){let r=Math.max(3.4,Math.min(6,5*s));if(on)oval(x,y,r+6,r+6,'#ebad6055',c);oval(x,y,r+1,r+1,'#fff8e8');oval(x,y,r,r,c);if(i<4)oval(x,y,r*.6,r*.6,'#fff8e8')}}
let W,H,D,Z=1,cx=720,cy=362,fit,hit=[],hover=-1;
const groups=['纸上万象','京城鸢匠','鸢起京华','地点目录'],colors=['#a33821','#255954','#854720'];
function resize(){W=mapEl.clientWidth;H=mapEl.clientHeight;D=Math.min(2,devicePixelRatio||1);view.width=W*D;view.height=H*D;view.style.width=W+'px';view.style.height=H+'px';fit=Math.min(W/1400,H/857);if(W<700)fit=Math.max(.68,fit);draw()}
function home(){if(ready)resetAvatar();if(era<2)$('help').innerHTML='虚线框为跨期主题院落<br>引线指向落点 · 非等比例';hover=-1;bare=false;focusId=-1;$('mode').textContent="只看落点";Z=1;cx=W<700?545:720;cy=era===4?403:362;draw()}
const mini=new Map();
function sprite(i,x,y,k){
let key=i+(old(i)?'past':i===5&&era===4?'modern':'');
if(!mini.has(key)){
let c=document.createElement('canvas'),ctx=g;c.width=640;c.height=760;g=c.getContext('2d');model(i,320,480,4,[.32,-.35,.37,-.35,-.35,-.35,-.35,-.35,-.3,-.29,-.3][i]);
if(old(i)){let px=g.getImageData(0,0,640,760),d=px.data;for(let j=0;j<d.length;j+=4){let a=(d[j]*.3+d[j+1]*.6+d[j+2]*.1)*.82+24;d[j]=a;d[j+1]=a+3;d[j+2]=a+1;d[j+3]*=.89}g.putImageData(px,0,0)}
g=ctx;mini.set(key,c)}
g.drawImage(mini.get(key),x-80*k,y-120*k,160*k,190*k)}
function draw(){g=view.getContext('2d');g.setTransform(D,0,0,D,0,0);let s=fit*Z;
g.fillStyle='#f0dfb9';g.fillRect(0,0,W,H);g.save();g.translate(W/2-cx*s,H/2-cy*s);g.scale(s,s);g.drawImage(paper,-280,-200,2000,1200);
g.restore();box(0,0,W,H,'#f7e8c719');let fog=g.createRadialGradient(W*.52,H*.48,Math.min(W,H)*.25,W*.52,H*.48,Math.max(W,H)*.59);fog.addColorStop(0,'#f8e9c909');fog.addColorStop(.69,'#f7eac433');fog.addColorStop(1,'#f5e7c5f2');box(0,0,W,H,fog);
for(let [x,y,r] of [[90,44,Math.min(390,W*.65)],[W/2,H+110,320]]){let l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,'#f8edcffc');l.addColorStop(.5,'#f8edcfcb');l.addColorStop(1,'#f8edcf00');box(0,0,W,H,l)}
hit=[];pins(s);if(bare)return;for(let i of ids){let [name,X,Y,b]=data[i];if(old(i))name+=" · 回看";if(era==2&&i==5)name+=" · 晚清";let x=W/2+(X-cx)*s,y=H/2+(Y-cy)*s,k=s*[1.34,era<2?1.03:1.18,1.04,1.12,1.06,1.09,1.16,1.15,1.04,1.21,.91][i],on=hover==i;
if(x<-160*k||x>W+160*k||y<-130*k||y>H+180*k)continue;
let aura=g.createRadialGradient(x,y,0,x,y,105*k);aura.addColorStop(0,on?'#ffdf85':'#fff0c6');aura.addColorStop(1,'#fff4d000');box(x-110*k,y-110*k,220*k,220*k,aura);
sprite(i,x,y-(on?6:0),k);
let f=Math.max(11,Math.min(20,16*s)),w=name.length*f+f*2.0,h=f*1.85,v=y+([1,2].includes(i)?74:57)*k;
g.save();g.translate(x,v);g.shadowColor='#4325095c';g.shadowBlur=5;g.shadowOffsetY=3;box(-w/2,-h/2,w,h,on?'#ab3621':'#fff6df');g.shadowColor='transparent';g.strokeStyle=colors[b];g.lineWidth=1.25;g.strokeRect(-w/2,-h/2,w,h);path([[-w/2+5,0],[-w/2+9,-4],[-w/2+13,0],[-w/2+9,4]],on?'white':colors[b]);txt(name,4,1,f,on?'white':'#362d20','SimSun');g.restore();hit.push([i,x,y,Math.max(w/2,57*k),v+h/2,(i==6?99:74)*k])}}
function pick(x,y){let dist=t=>Math.hypot(t[0]-x,t[1]-y);let pt=pinHit.slice().sort((u,v)=>dist(u)-dist(v)).find(t=>dist(t)<10);if(pt)return pt[2];return hit.findLast(([i,a,b,w,v,h])=>Math.abs(x-a)<w&&y>b-h&&y<v+4)?.[0]??-1}
function limit(){cx=Math.max(120,Math.min(1330,cx));cy=Math.max(65,Math.min(695,cy))}
function zoom(k,x=W/2,y=H/2){let o=Z;Z=Math.max(.92,Math.min(5.5,Z*k));cx+=(x-W/2)/fit*(1/o-1/Z);cy+=(y-H/2)/fit*(1/o-1/Z);limit();draw()}
view.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.001),e.offsetX,e.offsetY)};
let pointers=new Map(),moved=false,dist=()=>{let [a,b]=[...pointers.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
view.onpointerdown=e=>{view.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.offsetX,y:e.offsetY});moved=pointers.size>1;hover=-1};
view.onpointermove=e=>{let x=e.offsetX,y=e.offsetY,p=pointers.get(e.pointerId);if(!p){let n=pick(x,y);if(n!=hover){hover=n;view.style.cursor=n<0?'grab':'pointer';draw()}return}
if(pointers.size==2){let d=dist();pointers.set(e.pointerId,{x,y});if(d)zoom(dist()/d);return}
if(!moved&&Math.hypot(x-p.x,y-p.y)<4)return;moved=true;cx-=(x-p.x)/(fit*Z);cy-=(y-p.y)/(fit*Z);pointers.set(e.pointerId,{x,y});limit();draw()};
view.onpointerup=e=>{pointers.delete(e.pointerId);let i=pick(e.offsetX,e.offsetY);if(!moved){if(i>=0)show(i);else if(!bare)walkAt(e)}};
view.onpointercancel=e=>pointers.delete(e.pointerId);view.onpointerleave=()=>{hover=-1;draw()};
function openPanel(html){cancelWalk();panel.innerHTML=html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}

function locate(i){cancelWalk();dlg.close();bare=!!data[i][7];$('mode').textContent=bare?'返回沙盘':'只看落点';focusId=i;let a=data[i][7];cx=a?a[0]+62-a[1]*.155:data[i][1];cy=a?a[1]:data[i][2];Z=a?2.65:1.4;hover=i;draw()}
function show(i){markVisit(i);let [n,x,y,b,loc,t,story]=data[i];
openPanel('<small>'+groups[b]+'　/　'+cities[era]+'</small><h2>'+n+'</h2><canvas id="home-detail" width="960" height="470"></canvas><div id="home-hint">左右拖动模型旋转　·　双击复位</div><small>'+loc+'</small><p><b>'+t+'</b>　'+story+'</p>'+(i===10?'<div id="home-evt"></div>':'')+refs(data[i][8])+linksFor(i)+'<div class="home-row"><button onclick="HomeKites.locate('+i+')">'+(data[i][7]?'图上定位':'查看示意位置')+'</button><button onclick="HomeKites.list('+b+')">'+(b?groups[b]:'工艺导览')+' ↗</button><button class="home-red" onclick="HomeKites.show('+ids[(ids.indexOf(i)+1)%ids.length]+')">下一站 →</button></div>');
window.Jingyuan.star(panel.querySelector('.home-links'),'home',cities[era]+' · '+n,'#map?era='+codes[era]+'&place='+cfg.keys[i],'地点');
if(i===10)events(2015);if(!b)panel.querySelectorAll('button:not(.jy-star)')[1].onclick=craft;opened(i);
let cv=$('detail'),angle=-.35,last=null;function render(){g=cv.getContext('2d');g.clearRect(0,0,960,470);model(i,480,i==6?360:294,i==6?3.4:2.88,angle)}
cv.onpointerdown=e=>{last=e.clientX;cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(last!=null){angle+=(e.clientX-last)*.016;last=e.clientX;render()}};cv.onpointerup=cv.onpointercancel=()=>last=null;cv.ondblclick=()=>{angle=-.35;render()};render()}
function craft(){openPanel('<small>纸上万象　/　工坊手记</small><h2>一只沙燕的诞生</h2>'+['扎骨｜削匀竹条，弯出两翼，扎牢相交处，平放检查两侧弧度。','糊面｜顺着骨架裁出纸样，留出包边，薄施浆糊，轻压贴合。','彩绘｜以燕身为中心安排腹部和双翼的纹样，让左右的色块彼此呼应。','试飞｜系好提线，迎风试放，观察纸鸢有无偏斜，再微调平衡。'].map(s=>'<p>'+s+'</p>').join('')+'<button onclick="HomeKites.show(0)">返回工坊</button>')}
function list(j){let items=ids.filter(i=>j===3||data[i][3]===j);openPanel('<small>'+cities[era]+'　/　地图索引</small><h2>'+groups[j]+'</h2>'+items.map(i=>'<button class="home-list" onclick="HomeKites.show('+i+')"><b>'+data[i][0]+'</b><small>'+data[i][4].split(' · ')[0]+'　→</small></button>').join('')+(items.length?'':'<p>'+geoNotes[era]+'</p><p>现有资料中，本期没有可开放的放鸢地点。可继续查阅其他时期。</p>')+(j===2?'<div class="home-row">'+[2,3,4].filter(i=>i!==era).map(i=>'<button onclick="HomeKites.jump('+i+')">'+cities[i]+' →</button>').join('')+'</div>':''))}
function jump(i){dlg.close();switchTo(i);home();list(2)}
function info(){openPanel('<small>北京记忆 · 图说与出处</small><h2>'+cities[era]+'</h2><p>'+geoNotes[era]+'</p>'+refs(mapRefs[era])+'<p>按住左下方向键移动朱红衣游人。靠近建筑或地图圆点后，点击进入提示，也可以点建筑直接探访。点空地可自动绕行。小贩的对白为创作，非史料引文。拖动底部时间轴，松手切换。拖动地图平移，滚轮或双指缩放。点模型可以旋转近看。实心点表示场地或街口，空心点表示街段或示意选址，虚线框表示图外索引或无具体位置的主题入口。点“只看落点”隐藏无坐标模型。</p><p>分期依据项目组《北京纸鸢数字记忆专题地图节点预留表》。各期均为非等比例的示意重绘，常规民居、街巷、城门和楼房经过简化，未逐户配准。模型可跨时期复用，位置变化不表示真实迁址。</p>'+ids.map(i=>'<p><b>'+data[i][0]+'</b><br>'+data[i][4]+'</p>'+refs(data[i][8])).join('')+'<button onclick="HomeKites.list(3)">地点目录</button>')}
const rail=$('rail'),ticks=Array.from(rail.children);let dragging=false,target=3;
function mark(n){target=n;ticks.forEach((t,i)=>t.className=i===n?'home-active':'');rail.setAttribute('aria-valuenow',n);rail.setAttribute('aria-valuetext',cities[n])}
function switchTo(n,init=false){
mark(n);if(!init&&era===n)return;
let reset=era===0||n===0;if(Z===1&&n!==0)cy=n===4?403:362;era=n;configure();hover=-1;focusId=-1;pointers.clear();
if(reset||init){Z=1;cx=W<700?545:720;cy=era===4?403:362}
$('city').textContent=labels[n]+'　·　风物舆图';$('seal').textContent=names[n];document.title='纸鸢寻踪 · 漫游版｜'+cities[n];
$('help').innerHTML=(bare&&n<2?'主题院落无旧址，返回沙盘查看':n===4?'灰色模型 · 历史回看':n===2?'庙会取晚清　·　四郊为范围示意':n<2?'虚线框为跨期主题院落':'● 旧址或地景　○ 街段推定')+'<br>引线指向落点 · 非等比例';

base();if(ready){resetAvatar();if(Math.abs((avatar.x-cx)*fit*Z)>W*.39||Math.abs((avatar.y-cy)*fit*Z)>H*.31){cx=avatar.x;cy=avatar.y}}draw();if(!init){if(view.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)view.animate([{opacity:.45},{opacity:1}],{duration:280});try{saveRoute(-1)}catch{}}
}
function overTick(e){let a=ticks[0].getBoundingClientRect(),b=ticks[4].getBoundingClientRect();mark(Math.max(0,Math.min(4,Math.round((e.clientX-a.left-a.width/2)*4/(b.left-a.left)))))}
rail.onpointerdown=e=>{e.stopPropagation();rail.setPointerCapture(e.pointerId);dragging=true;overTick(e)};
rail.onpointermove=e=>{if(dragging)overTick(e)};
rail.onpointerup=e=>{if(dragging){overTick(e);dragging=false;switchTo(target);rail.blur()}};
rail.onpointercancel=()=>{dragging=false;mark(era)};
rail.onkeydown=e=>{let n={Home:0,End:4,ArrowRight:era+1,ArrowLeft:era-1,ArrowUp:era+1,ArrowDown:era-1}[e.key];if(n!=null){e.preventDefault();switchTo(Math.max(0,Math.min(4,n)))}};
const codes=['yuan','ming','qing','beiping','today'];function boot(){let n=codes.indexOf(location.hash.slice(1));switchTo(n<0?3:n,true)}


dlg.onclick=e=>{if(e.target===dlg&& (e.clientX<dlg.getBoundingClientRect().left||e.clientX>dlg.getBoundingClientRect().right))dlg.close()};
const life=$('life'),pen=life.getContext('2d'),pad=$('pad'),promptGo=$('arrival'),routeMsg=$('journey'),avatar={x:0,y:0,dir:1,step:0,walk:false};
const pressed=new Set(),touchDirs=new Map(),keyDirs={arrowup:'up',arrowdown:'down',arrowleft:'left',arrowright:'right',w:'up',s:'down',a:'left',d:'right'};
let ready=false,clock=0,last=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,soundOn=false,callIndex=-1,vendors=[],auto=[],dest=-1,near=-1,tipsEnd=0,toastUntil=0,pop='',movingBefore=false,visits=new Set(),seenEra=-1;
const streets=[
[[848,300,1105,300,'货郎','新到的绸缎，来瞧一瞧！','布匹商贩在大都街市穿行。'],[449,143,578,178,'船工','靠岸喽，搭把手！','积水潭沿岸的船只与货物。'],[790,533,1112,533,'挑担人','热饼出炉喽！','挑担穿过城南街巷。']],
[[798,274,993,273,'灯贩','走马灯、兔儿灯，看花灯喽！','东华门外灯市的热闹光景。'],[240,507,517,506,'挑担人','热茶，歇歇脚吧！','过往行人在街口短歇。'],[630,450,785,449,'货郎','针线、丝带，挑一挑！','随身携带小商品的行商。']],
[[451,449,599,449,'风筝贩','新糊的沙燕，挑一只吧！','琉璃厂街市上的清明买鸢人。'],[880,322,1191,322,'挑担人','糖葫芦，酸甜的糖葫芦！','挑担沿街兜售糖葫芦。'],[233,502,415,502,'灯贩','正月里，买盏彩灯喽！','年节市集中的彩灯摊。']],
[[798,316,1110,316,'报童','卖报喽！今天的新报！','街头报童边走边举起手里的报纸。'],[391,449,620,449,'风筝贩','沙燕儿，试试这副新骨架！','沿琉璃厂售卖纸鸢的商贩。'],[920,505,1250,504,'挑担人','冰糖葫芦，来一串喽！','走街串巷的小贩。']],
[[813,660,1011,660,'放鸢人','起风啦，慢慢放线！','春日放飞的市民。'],[601,110,790,111,'手艺人','来给沙燕画双翅膀吧！','手作体验中的招呼声。'],[933,333,1190,336,'骑行者','前面路口，慢行！','骑车穿行在今天的长安街。']]];
const lanes=[
[[180,298,382,298],[947,139,1195,139],[716,552,716,625],[750,139,1080,139],[932,352,932,492],[157,529,378,529],[395,604,672,604]],
[[136,207,450,207],[898,207,1180,207],[725,365,725,479],[185,324,461,324],[719,506,1087,506],[1095,412,1095,604],[336,665,531,665]],
[[138,205,447,205],[965,137,965,310],[725,362,725,475],[173,323,422,323],[718,505,1056,505],[320,549,320,675],[565,450,599,449]],
[[124,333,466,333],[959,132,959,324],[721,380,721,513],[197,202,461,202],[242,504,535,504],[1096,479,1340,507],[619,555,707,554],[1132,334,1272,334]],
[[130,337,470,337],[960,114,960,312],[718,402,719,504],[231,506,540,506],[960,406,1207,406],[690,695,894,703],[165,206,437,206],[555,451,653,456]]];
function sayBubble(x,y,t,red=false){
g.font='bold 14px KaiTi,serif';let w=g.measureText(t).width+22;let a=Math.min(Math.max(w/2+5,x),W-w/2-5);
g.fillStyle=red?'#9d3523':'#fff9e8';g.strokeStyle=red?'#fff3c9':'#8e6940';g.lineWidth=1;
g.beginPath();if(g.roundRect)g.roundRect(a-w/2,y-27,w,26,5);else g.rect(a-w/2,y-27,w,26);g.fill();g.stroke();path([[a-4,y-2],[a+4,y-2],[a,y+4]],g.fillStyle);txt(t,a,y-13,14,red?'#fff5d9':'#593820')}
function man(x,y,scale,dir,phase,role,coat,hero=false,calling=false){
g.save();g.translate(x,y);g.scale(dir*scale,scale);g.lineCap='round';g.lineJoin='round';
let foot=sin(phase),bob=Math.abs(foot)*1.3,ink='#402c23',gold='#f6cc72',skin='#efbd85',cap='#303133',work=role==='挑担人'||role==='货郎';
oval(1,0,10,3.5,'#34251947');if(hero){oval(0,0,14,6,'#fbd57c88','#9a3826');oval(0,0,11.5,4.4,'#ffeba359','#fff2ce')}
if(role==='骑行者'){for(let dx of [-10,10]){oval(dx,-5,6,6,'#faf2cd77','#253831');line([[dx,-5],[2,-7],[7,-15],[dx,-5]],'#244e50',1.3)}line([[0,-8],[-3,-14],[6,-14]],'#39585a',1.7);g.translate(0,-6)}
for(let k of [-1,1]){let f=k*(3+foot*4),b=-Math.max(0,-k*cos(phase))*2*(phase?1:0);line([[k*2,-12],[f,b-2]],'#313336',3);line([[f-1,b-1],[f+2,b-1]],ink,2.4)}
g.translate(0,-bob);
if(era===2)line([[-4,-23],[-8,-19],[-9,-12],[-11,-10]],cap,2.3);
path([[-4,-21],[4,-21],[era===4?5:7,era===4?-11:-6],[-6,era===4?-11:-6]],coat,ink,.9);
line([[-4,-20],[3,-15],[4,-11]],hero?gold:'#f4d7ad',1.3);
if(era<4)line([[-5,-13],[5,-13]],hero?'#224e49':'#5a3523',2);
if(hero){line([[-2,-19],[-7,-19],[-11,-17+foot*2],[-15,-18+foot]],gold,2.3);line([[-5,-7],[6,-7]],gold,1.1)}
let hand=calling?-24:role==='骑行者'?-12:-13;line([[3,-18],[7,-14],[9+foot*2,hand]],coat,3.4);oval(9+foot*2,hand,1.7,1.7,skin);
line([[-3,-17],[-5-foot*3,-11]],coat,3);oval(-5-foot*3,-10,1.6,1.5,skin);
oval(0,-25,6.2,6.3,skin,ink);oval(-4.6,-25.5,2.2,4,cap);oval(3,-25,.8,1,ink);if(calling)oval(4,-22,1,1,ink);
if(era===0){oval(0,-30,7,2.6,'#70462e',ink);path([[-6,-31],[0,-36],[5,-31]],coat,ink)}
if(era===1){oval(0,-30,6.8,3.5,cap);oval(-2,-34,2.4,2,cap);line([[-7,-29],[6,-29]],gold,1)}
if(era===2){oval(0,-29,7.4,2.3,cap);path([[-7,-30],[0,-35],[7,-30]],'#ab3720',ink);oval(0,-35,1.5,1.6,gold)}
if(era===3){oval(0,-30,6.7,3.5,role==='报童'?'#6d614a':cap);line([[-7,-29],[8,-29]],cap,2.4)}
if(era===4){oval(0,-30,6.6,3,hero?'#ae3824':cap);line([[-5,-29],[9,-29]],hero?'#c4492d':cap,2.2);box(-8,-19,4,9,'#416767')}
if(work){line([[-16,-18],[0,-20],[16,-18]],'#714721',1.5);for(let j of [-1,1]){let u=j*14+foot*1.5;line([[u-4,-10],[j*14,-18],[u+4,-10]],'#473b26',.9);box(u-5,-10,10,6,'#ac6d30');box(u-5,-9,10,1.5,gold);if(era>=2&&j>0)for(let n=0;n<4;n++)oval(u,-12-n*2.6,1.6,1.6,'#b43723')}}
if(role==='灯贩'){line([[9,-14],[10,-35]],ink,1.4);oval(10,-30,5,6,'#c93c24',ink);line([[10,-25],[10,-22]],gold,1.3)}
if(role==='报童'){let h=calling?-34:-20;box(8,h,11,10,'#fff7dc');for(let j=0;j<3;j++)box(9,h+2+2*j,8,1,'#4c4236')}
if(hero||role==='风筝贩'||role==='放鸢人'||role==='手艺人'){let k=hero?-13:15,m=hero?-29:-42+3*sin(clock*2);line([[hero?-5:7,-12],[k,m]],'#5b4332',.8);kite(k,m,hero?.36:.51,hero?'#bd3824':'#de612a')}
g.restore()}
const gridW=141,gridH=74;let cost=new Float32Array(gridW*gridH);
function buildGrid(){
cost.fill(1.7);
for(let j=0;j<gridH;j++)for(let i=0;i<gridW;i++){
let x=i*10,y=j*10,u=x-62+.155*y,l=j*gridW+i;
let rect=(a,b,c,d)=>u>a&&u<c&&y>b&&y<d;
if(era===0){
if(rect(404,320,535,530)||rect(630,348,805,520)||rect(543,312,619,521)||rect(404,185,673,271)||rect(590,263,670,278))cost[l]=0;
if([138,298,530,590].some(v=>Math.abs(y-v)<8)||[260,380,710,937,1060].some(v=>Math.abs(u-v)<9))cost[l]=1
}else{
if(rect(633,143,810,292)||rect(525,123,597,319)&&Math.abs(y-210)>9||rect(548,28,677,94)||rect(413,637,541,668)||rect(847,529,942,587))cost[l]=0;
if([108,207,325,450,505].some(v=>Math.abs(y-v)<8)||[320,433,957,1097].some(v=>Math.abs(u-v)<7))cost[l]=1;
if(era!==4&&y===420&&![320,555,720,1097].some(v=>Math.abs(u-v)<15))cost[l]=0}
for(let id of ids){let d=data[id];if(Math.abs(x-d[1])<46&&y>d[2]-45&&y<d[2]+12)cost[l]=0}
}}
function allowed(x,y){return x>=20&&x<=1380&&y>=23&&y<=727&&cost[Math.round(y/10)*gridW+Math.round(x/10)]>0}
function routeTo(x,y){
let start=Math.round(avatar.y/10)*gridW+Math.round(avatar.x/10),end=start,best=Infinity;
let dist=new Float32Array(cost.length).fill(1e8),prev=new Int32Array(cost.length).fill(-1),queue=[start],seen=new Uint8Array(cost.length);
dist[start]=0;
for(let j=0;j<queue.length;j++){
let a=queue[j],u=(a%gridW)*10,v=Math.floor(a/gridW)*10;seen[a]=0;
let dd=(u-x)**2+(v-y)**2;if(dd<best){best=dd;end=a}
for(let k of [-1,1,-gridW,gridW]){
let m=a+k,s=(m%gridW)*10,t=Math.floor(m/gridW)*10;if(!allowed(s,t))continue;
let p=dist[a]+cost[m]+(prev[a]>=0&&a-prev[a]!==k?.42:0);
if(dist[m]>p+.001){dist[m]=p;prev[m]=a;if(!seen[m]){queue.push(m);seen[m]=1}}
}}
let path=[];for(let m=end;m!==start&&m!==-1;m=prev[m])path.push([(m%gridW)*10,Math.floor(m/gridW)*10]);return path.reverse()}
function resetAvatar(){cancelWalk();buildGrid();let pos=[[720,300],[715,385],[713,380],[697,386],[716,399]][era];avatar.x=pos[0];avatar.y=pos[1];avatar.dir=1;avatar.step=0;avatar.walk=false;clock=0;callIndex=-1;near=-1;promptGo.hidden=true;seenEra=era;stamp();if('speechSynthesis'in window&&soundOn)window.speechSynthesis.cancel()}
function stamp(){$('book').textContent='游踪簿　'+ids.filter(i=>visits.has(era+'-'+i)).length+' / '+ids.length}
function markVisit(i){if(!ids.includes(i))return;visits.add(era+'-'+i);stamp();try{localStorage.setItem('kiteVisit1',JSON.stringify([...visits]))}catch{}}
function booklet(){
openPanel('<small>'+cities[era]+'　·　'+ids.filter(i=>visits.has(era+'-'+i)).length+' / '+ids.length+' 处已访</small><h2>游踪簿</h2><p>按住屏幕方向键或用 WASD、方向键行走。点空地也能走过去。靠近建筑、引线圆点或图外院落后，点“进入”或按回车。点街头人物，听听他们的招呼。</p>'+ids.map(i=>'<div class="home-stopline"><button onclick="HomeKites.show('+i+')"><span>'+(visits.has(era+'-'+i)?'<em>已访</em>　':'未访　')+data[i][0]+'</span><small>直接进入</small></button><button onclick="HomeKites.guide('+i+')">走过去 →</button></div>').join('')+'<p>游人可在示意街区自由移动。路线只供地图体验，图外地点走到索引牌即可。人物、活动与对白均为情景创作。可选语音使用浏览器提供的本地中文朗读。</p>')}
function cancelWalk(){auto=[];dest=-1;pressed.clear();touchDirs.clear();routeMsg.textContent='';pop='';toastUntil=0;pad.querySelectorAll('[data-dir]').forEach(b=>b.classList.remove('home-down'))}
function unbare(){if(bare)toggleMap()}
function findMe(){unbare();cx=avatar.x;cy=avatar.y;limit();draw()}
function guide(i){dlg.close();unbare();cancelWalk();dest=i;let d=data[i];auto=routeTo(d[1],d[2]+34);if(!auto.length)dest=-1;findMe();tipsEnd=0}
function proximity(x,y,i){let d=data[i],a=d[7];return Math.min(Math.hypot(x-d[1],y-d[2]-24),a?Math.hypot(x-a[0]-62+.155*a[1],y-a[1])*1.35:Infinity)}
function enterPlace(){if(near>=0&&!dlg.open&&!bare){let n=near;cancelWalk();show(n)}}
function notice(t){pop=t;toastUntil=performance.now()+2600;tipsEnd=0}
function still(){paused=!paused;syncButtons();if(paused&&soundOn)speechSynthesis.cancel()}
function syncButtons(){$('sound').textContent=soundOn?'关声音':'开声音';$('pause').textContent=paused?'动街景':'停街景'}
function chooseVoice(){return window.speechSynthesis?.getVoices().find(v=>v.localService&&/^zh(?:[-_]CN|[-_]Hans|$)/i.test(v.lang))}
function speak(t){if(!soundOn)return;let voice=null;try{voice=chooseVoice()}catch{}if(!voice){soundOn=false;syncButtons();notice('未找到本地中文语音，已保留文字叫卖');return}
let q=new SpeechSynthesisUtterance(t);q.lang=voice.lang;q.voice=voice;q.rate=.98;q.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))notice('本机语音不可用，可查看文字叫卖')};speechSynthesis.cancel();speechSynthesis.speak(q)}
function switchSound(){soundOn=!soundOn;syncButtons();if(soundOn)speak(streets[era][Math.floor(clock/6)%3][5]);else if(window.speechSynthesis)speechSynthesis.cancel()}
function askMerchant(j){let v=streets[era][j];speak(v[5]);openPanel('<small>'+cities[era]+'　/　街头偶遇</small><h2>'+v[4]+'</h2><p>“'+v[5]+'”</p><p>'+v[6]+'</p><small>情景创作 · 非史料原文</small><div class="home-row"><button onclick="HomeKites.dlg.close()">继续漫游</button><button onclick="HomeKites.show(0)">去看纸鸢工坊 →</button></div>')}
function walkAt(e){
let s=fit*Z,x=e.offsetX,y=e.offsetY,v=vendors.find(o=>Math.hypot(o[0]-x,o[1]-y)<o[2]);if(v){askMerchant(v[3]);return}
cancelWalk();tipsEnd=0;auto=routeTo(cx+(x-W/2)/s,cy+(y-H/2)/s)}
function startMove(){unbare();auto=[];dest=-1;tipsEnd=toastUntil=0;if(document.activeElement===rail)rail.blur()}
for(let b of pad.querySelectorAll('[data-dir]')){
b.onpointerdown=e=>{e.preventDefault();startMove();b.setPointerCapture(e.pointerId);touchDirs.set(e.pointerId,b.dataset.dir);b.classList.add('home-down')};
b.onlostpointercapture=b.onpointerup=b.onpointercancel=e=>{touchDirs.delete(e.pointerId);b.classList.remove('home-down')};
b.oncontextmenu=e=>e.preventDefault()}
window.addEventListener('keydown',e=>{
if(!inMap||dlg.open||e.altKey||e.ctrlKey||e.metaKey)return;
let key=e.key.toLowerCase(),dir=keyDirs[key];
if(dir){if(e.target===rail&&key.startsWith('arrow'))return;e.preventDefault();startMove();pressed.add(key)}
else if(key==='enter'&&near>=0&&!bare&&!e.repeat){e.preventDefault();enterPlace()}
else if(key==='escape')cancelWalk()});
window.addEventListener('keyup',e=>pressed.delete(e.key.toLowerCase()));
window.addEventListener('blur',()=>{cancelWalk();if(soundOn)window.speechSynthesis?.cancel()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelWalk();if(soundOn)window.speechSynthesis?.cancel()}});
function moveFrame(dt){
let s=fit*Z,d=new Set([...pressed].map(k=>keyDirs[k]).concat([...touchDirs.values()])),dx=Number(d.has('right'))-Number(d.has('left')),dy=Number(d.has('down'))-Number(d.has('up')),speed=dt*150/Math.max(1,s*.56),x=avatar.x,y=avatar.y;
if(dx||dy){let dist=Math.hypot(dx,dy);speed/=dist;let X=x+dx*speed,Y=y+dy*speed;
if(allowed(X,y))x=X;if(allowed(x,Y))y=Y;
if(x===avatar.x&&y===avatar.y)notice('前方有阻挡，换个方向或点空地绕行')}
else if(auto.length){let [tx,ty]=auto[0],len=Math.hypot(tx-x,ty-y);if(len<=speed*1.15){x=tx;y=ty;auto.shift()}else{x+=(tx-x)*speed*1.15/len;y+=(ty-y)*speed*1.15/len}}
avatar.walk=x!==avatar.x||y!==avatar.y;
if(avatar.walk){if(x!==avatar.x)avatar.dir=x<avatar.x?-1:1;avatar.step+=dt*13;avatar.x=x;avatar.y=y;let a=(x-cx)*s,b=(y-cy)*s;
let h=Math.max(30,Math.min(W*.32,W/2-125)),v=Math.max(20,H/2-169);
if(Math.abs(a)>h||Math.abs(b)>v){cx+=(a-Math.max(-h,Math.min(h,a)))/s;cy+=(b-Math.max(-v,Math.min(v,b)))/s;limit();draw()}}
let min=63;near=-1;for(let i of ids){let len=proximity(x,y,i);if(len<min){near=i;min=len}}
if(!auto.length&&dest!==-1){if(proximity(x,y,dest)<66)near=dest;dest=-1}
}
let lifeFrame=0;
function animateLife(now){
lifeFrame=0;
if(!inMap)return;
lifeFrame=requestAnimationFrame(animateLife);
if(!inMap||!ready||now-last<26)return;let dt=Math.min(.048,(now-last)/1000);last=now;
if(life.width!==view.width||life.height!==view.height){life.width=view.width;life.height=view.height;life.style.width=W+'px';life.style.height=H+'px'}
life.style.visibility=bare?'hidden':'visible';
if(dlg.open||bare||document.hidden){routeMsg.hidden=promptGo.hidden=$('goTips').hidden=true;return}
if(!paused)clock+=dt;
moveFrame(dt);
let s=fit*Z,px=x=>W/2+(x-cx)*s,py=y=>H/2+(y-cy)*s,cache=g;g=pen;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);
let size=Math.max(.7,Math.min(2.35,s*.88)),heroScale=Math.max(1.08,Math.min(3,s*1.33));
if(auto.length){
g.save();g.lineCap='round';g.setLineDash([2,7]);line([[px(avatar.x),py(avatar.y)],...auto.map(([x,y])=>[px(x),py(y)])],'#9b3624',3.7);g.restore();let [x,y]=auto[auto.length-1];oval(px(x),py(y),7,4,'#fff2bf','#973421')}
let actor=(a,k,vendor)=>{
let [x,y,x1,y1,role,t]=a,r=(clock*(vendor?18:23+k%4*4)/Math.hypot(x1-x,y1-y)+k*.367+.22)%2,dir=r>1?-1:1,r1=r>1?2-r:r,
X=px(x+(x1-x)*r1+62-.155*(y+(y1-y)*r1)),Y=py(y+(y1-y)*r1),call=vendor&&Math.floor(clock/6)%3===k&&clock%6<3.5;
if(X<0||Y<0||X>W||Y>H+35)return;
if(hit.some(([i,u,v,w,m,h])=>Math.abs(X-u)<w+7&&Y>v-h*.75&&Y<m+17))return;
let z=vendor?size: size*(k%3===0?.68:.84);
if(Math.hypot(X-px(avatar.x),Y-py(avatar.y))<27*z)return;
man(X,Y,z,dir,clock*7+k,role,['#346365','#a34b2c','#796289','#405471','#64743b','#af7833'][k%6],false,call);
if(vendor){vendors.push([X,Y-16*z,Math.max(16,19*z),k]);if(call){
let top=Y-z*43-6;if(top>26&&Math.hypot(px(avatar.x)-X,py(avatar.y)-top)>82){sayBubble(X,top,t);if(callIndex!==Math.floor(clock/6)){callIndex=Math.floor(clock/6);if(soundOn&&!paused)speak(t)}}}}};
vendors=[];lanes[era].forEach((a,k)=>actor(a,k,false));streets[era].forEach((a,k)=>actor(a,k,true));
let x=px(avatar.x),y=py(avatar.y);man(x,y,heroScale,avatar.dir,avatar.walk?avatar.step:0,'游人','#be3924',true);
let h=y-heroScale*43-2;path([[x-5,h-5],[x+5,h-5],[x,h+2]],'#ad3023','#fff5db',1.5);
if(!avatar.walk&&near<0&&!auto.length&&h>32)sayBubble(x,h-6,'我',true);
g=cache;
let arriving=near!==-1&&!auto.length&&x>0&&x<W&&y>0&&y<H;
promptGo.hidden=!arriving;
let title=arriving?'进入 '+data[near][0]+'　↵':'';if(promptGo.textContent!==title)promptGo.textContent=title;
let msg=auto.length?(dest<0?'前往所选位置':'前往 '+data[dest][0])+'　×':now<toastUntil?pop:'';
routeMsg.hidden=arriving||!msg;if(routeMsg.textContent!==msg)routeMsg.textContent=msg;
$('goTips').hidden=arriving||!!msg||now>tipsEnd;
}
function prepareLife(){try{visits=new Set(JSON.parse(localStorage.getItem('kiteVisit1')||'[]'))}catch{}syncButtons();try{window.speechSynthesis?.getVoices()}catch{}resetAvatar();tipsEnd=performance.now()+6500;ready=true;}

const cfg=window.HomeRoutes,root=$('root'),stage=$('stage'),cover=$('cover'),flat=$('flat');
let inMap=false,flatMode=false,changing=false,selected=-1,flatEra=3;
const claimed=new Set();
function saveRoute(i){
 if(changing||!inMap)return;
 let h='#map?era='+codes[era]+(i>=0?'&place='+cfg.keys[i]:'');
 try{history.replaceState(history.state,'',h)}catch{}
}
function linksFor(i){
 const anchors=cfg.targets[i].map(([page,id,label],n)=>{
 let a=document.createElement('a');a.href=cfg.link(page,id);a.textContent=label+' →';a.dataset.homeTarget=page+':'+id;
 if(!n)a.className='home-cta';return a.outerHTML}).join('');
 return '<div class="home-links">'+anchors+'<div role="status" class="home-status"></div></div>'
}
function award(i){
 const id=cfg.cards[i];if(!id||claimed.has(id))return;
 try{if(window.Jingyuan?.collect?.(id)===true){claimed.add(id);(!inMap?flat:panel).querySelector('.home-status').textContent='已收藏 · '+(i===4?'琉璃厂':'陶然亭')}}catch{}
}
function opened(i){selected=i;saveRoute(i);award(i)}
function remember(){if(!inMap||!ready)return;try{sessionStorage.setItem('home-view:'+location.pathname,JSON.stringify({hash:location.hash,cx,cy,Z,x:avatar.x,y:avatar.y,bare}))}catch{}}
function restore(){
 try{const q=JSON.parse(sessionStorage.getItem('home-view:'+location.pathname));if(q?.hash!==location.hash||![q.cx,q.cy,q.Z,q.x,q.y].every(Number.isFinite))return;cx=q.cx;cy=q.cy;Z=q.Z;avatar.x=q.x;avatar.y=q.y;bare=q.bare;$('mode').textContent=bare?'返回沙盘':'只看落点';limit();draw()}catch{}
}
function quiet(){cancelWalk();if(soundOn)window.speechSynthesis?.cancel()}
root.addEventListener('click',e=>{let a=e.target.closest('a[data-home-target]');if(!a)return;
 remember();quiet();
 if(location.protocol==='file:'&&!window.Jingyuan?.link){e.preventDefault();const label=(!inMap?flat:panel).querySelector('.home-status');if(label)label.textContent='联调目标：'+a.getAttribute('href')+'。完整专题需在合并后访问。'}
});
window.addEventListener('pagehide',()=>{remember();quiet()});
dlg.addEventListener('close',()=>{if(!dlg.open&&inMap&&selected>=0){selected=-1;saveRoute(-1)}});
function task(){
 openPanel('<small>寻鸢任务　·　琉璃厂</small><h2>清明买鸢</h2><p>从琉璃厂街口出发，看看人们为什么来这里买纸鸢，再进工坊试着扎一副骨架。</p><p>第一步　找到琉璃厂街市<br>第二步　阅读地点依据和出处<br>第三步　点击“进入工坊 · 扎骨架”</p><button class="home-red" onclick="HomeKites.seek()">带我走到琉璃厂</button> <button onclick="HomeKites.dlg.close()">自由探索</button>')
}
function seek(){if(era<2||era===4)switchTo(3);guide(4)}
function flatPage(n,i){
 flatEra=n;
 const list=sets[n],r=db.get(n),j=list.includes(i)?i:[0,0,8,4,10][n],d=r[j];
 flat.innerHTML='<div class="chapter"><small>01　寻城　 /　五期风物</small><h2>京华鸢图</h2><p>北京人在哪儿买风筝，又在哪儿放飞？选一个年代，再点地名，看看当时的街市和城郊。</p><div class="years">'+names.map((v,k)=>'<button aria-pressed="'+(n===k)+'" data-year="'+k+'">'+v+'</button>').join('')+'</div><div class="spread"><div class="mini"><canvas width="840" height="510" aria-label="'+d[0]+'示意模型"></canvas><button class="rotate">旋转街景</button></div><div class="note"><small>'+names[n]+'　·　'+d[4]+'</small><h3>'+d[0]+'</h3><b>'+d[5]+'</b><p>'+d[6]+'</p>'+linksFor(j)+'<details><summary>史料出处与地图说明</summary>'+refs(d[8])+'<p>'+geoNotes[n]+'</p></details></div></div><div class="locations">'+list.map(k=>'<button aria-pressed="'+(j===k)+'" data-place="'+k+'">'+r[k][0]+'</button>').join('')+'</div><a class="openmap" href="#map?era='+codes[n]+'">进入'+names[n]+'漫游地图</a><a class="thread" href="#customs">下一章　从厂甸的沙燕摊，读北京人的春俗</a></div>';
 window.Jingyuan.star(flat.querySelector('.home-links'),'home',names[n]+' · '+d[0],'#map?era='+codes[n]+'&place='+cfg.keys[j],'地点');
 const cv=flat.querySelector('canvas');let a=-.44,last;
 function paint(){const prev=g,oldSeed=seed;g=cv.getContext('2d');g.clearRect(0,0,840,510);model(j,420,j===6?363:323,2.96,a);g=prev;seed=oldSeed}
 paint();cv.onpointerdown=e=>{last=e.clientX;cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(last!=null){a+=(e.clientX-last)*.016;last=e.clientX;paint()}};
 cv.onlostpointercapture=()=>last=null;flat.querySelector('.rotate').onclick=()=>{a+=.6;paint()};
 flat.querySelectorAll('[data-year],[data-place]').forEach(b=>b.onclick=()=>{
 const year=Number(b.dataset.year??n),place=Number(b.dataset.place??-1);
 flatPage(year,place);
 if(place>=0)award(place);
 if(innerWidth<770&&place>=0)flat.querySelector('.spread').scrollIntoView({block:'start'});
 });
}
function flatGo(n,i){location.hash='flat?era='+codes[n]+(i<0?'':'&place='+cfg.keys[i])}
function sizeHome(){
 let top=root.getBoundingClientRect().top;
 for(let el of document.querySelectorAll('body>header,body>nav,body>[data-site-header]')){
 let r=el.getBoundingClientRect();if(r.top<5&&r.bottom<innerHeight*.4)top=Math.max(top,r.bottom)}
 let extra=Math.max(0,top-root.getBoundingClientRect().top);root.style.paddingTop=cover.hidden?extra+'px':'0px';
 root.style.setProperty('--space',Math.max(420,innerHeight-Math.max(0,cover.hidden?top:root.getBoundingClientRect().top))+'px');
 if(inMap)resize()
}
function display(){
 changing=true;quiet();if(dlg.open)dlg.close();selected=-1;
 let [key,query]=location.hash.slice(1).split('?'),p=new URLSearchParams(query||''),k=p.get('place')||key;
 let i=cfg.keys.indexOf(k),n=codes.indexOf(p.get('era')||key);if(n<0)n=3;
 if(i>=0&&!sets[n].includes(i))n=sets.findIndex(a=>a.includes(i));
 flatMode=key==='flat';inMap=!flatMode&&(i>=0||key==='map'||key==='garden'||codes.includes(key));
 stage.hidden=!inMap;cover.hidden=inMap;flat.hidden=inMap;
 document.getElementById('chapters').hidden=inMap;
 document.body.classList.toggle('longread',!inMap);
 sizeHome();
 if(key==='garden')n=4;
 if(inMap)window.scrollTo(0,0);
 if(inMap&&!lifeFrame)lifeFrame=requestAnimationFrame(animateLife);
 if(!inMap&&lifeFrame){cancelAnimationFrame(lifeFrame);lifeFrame=0}
 if(!inMap&&(!flat.children.length||flatMode&&query))flatPage(n,i);
 if(!inMap&&key){const dest=key==='flat'?flat:key==='cover'?cover:document.getElementById(key);if(dest)requestAnimationFrame(()=>dest.scrollIntoView())}
 
 if(inMap){
  if(!ready){switchTo(n,true);prepareLife()}else{switchTo(n,true);home()}
  restore();if(i>=0)show(i)
 }else document.title='京华鸢图 · 北京纸鸢';
 if(key==='garden'){
 
 openPanel('<small>当代 · 延伸阅读</small><h2>大观园</h2><p>从大观园里的纸鸢活动出发，循着曹雪芹与风筝的故事，认识今天传习这门手艺的人。</p><a class="home-cta" href="'+window.Jingyuan.link('artisan','kong')+'">走访孔令民 →</a>');
 window.Jingyuan.star(panel,'home','大观园','#garden','地点');
}
changing=false;
}
window.HomeKites={home,show,info,list,findMe,booklet,switchSound,still,enterPlace,cancelWalk,toggleMap,zoom,dlg,events,locate,jump,guide,task,seek,flatGo};
window.addEventListener('hashchange',display);
window.addEventListener('resize',sizeHome);window.addEventListener('load',sizeHome);window.addEventListener('pageshow',sizeHome);display();





})();