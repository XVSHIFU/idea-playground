import * as T from './lib/three.module.min.js';
const C=document.querySelector('canvas'), PI=Math.PI,tau=PI*2, V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
// The control canvas keeps its pointer listeners if the WebGL context is lost.
// A canvas that has had WebGL cannot be reused for a 2D rendering context.
let renderer=null, drawingCanvas=C, verifyFrame=true;
function softwareFallback(error){
 const previous=renderer;
 renderer=null;
 if(drawingCanvas===C){
  drawingCanvas=document.createElement('canvas');
  drawingCanvas.setAttribute('aria-hidden','true');
  drawingCanvas.style.cssText='position:absolute;inset:0;pointer-events:none';
  C.after(drawingCanvas);
 }
 try{previous?.dispose()}catch{}
 console.warn('Using the software view',error.message)
}
try{
 const options={antialias:false,alpha:false,powerPreference:'high-performance'};
 const context=C.getContext('webgl2',options);
 if(context){
  renderer=new T.WebGLRenderer({...options,canvas:C,context});
  renderer.debug.onShaderError=(gl,program)=>{throw new Error('WebGL shader: '+gl.getProgramInfoLog(program))};
  if(renderer.capabilities.maxTextureSize<4096)throw new Error('Texture size limit')
 }
}catch(error){softwareFallback(error)}
const scene=new T.Scene(),cam=new T.OrthographicCamera(-10,10,10,-10,.1,120), mirror=cam.clone();
const clock={value:0}, res={value:1}, root=new T.Group();scene.add(root);
let seed=910327;
const R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296), rand=(a,b)=>a+R()*(b-a),pick=a=>a[Math.floor(R()*a.length)], clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), smooth=x=>clamp(x)**2*(3-2*clamp(x));
const ink=0x131633,black=0x101429,steel=0x556486,silver=0x8499b6,mint=0x1ff1d0,red=0xff5051,cream=0xfff5cf,lemon=0xffd876,wall=0x667898;
const palette=[0xff6956,0xe7364a,0x28c6b0,0xffbb2b,0xff8297,0xf5e1bd,0x2773c2,0x94c641,0x8951a7,0xf68729];
const rgb=c=>[(c>>16)/255,(c>>8&255)/255,(c&255)/255],hex=c=>'#'+c.toString(16).padStart(6,'0');
function canvas(w,h){const a=document.createElement('canvas');a.width=w;a.height=h;return a.getContext('2d')}
function tex(a){let m=new T.CanvasTexture(a.canvas);m.anisotropy=4;return m}
try{await Promise.race([document.fonts.load('bold 36px Kado'),new Promise(resolve=>setTimeout(resolve,1800))])}catch{}
const atlas=canvas(4096,4096), decals={};let ax=4,ay=4,ymax=0;
function art(id,w,h,fn){
 if(ax+w+4>4096){ax=4;ay=ymax+8}
 if(ay+h>4096)throw Error('atlas '+id);
 let a=canvas(w,h);fn(a,w,h);atlas.drawImage(a.canvas,ax,ay);
 decals[id]=[(ax+.5)/4096,1-(ay+h-.5)/4096,(w-1)/4096,(h-1)/4096];ax+=w+8;ymax=Math.max(ymax,ay+h)
}
const rect=(a,c,x,y,w,h)=>{a.fillStyle=c;a.fillRect(x,y,w,h)}, circ=(a,c,x,y,r)=>{a.fillStyle=c;a.beginPath();a.arc(x,y,r,0,tau);a.fill()};
function txt(a,s,x,y,size,c='#131c3b',max=1500,font='Kado, sans-serif'){a.fillStyle=c;a.font='900 '+size+'px '+font;a.textAlign='center';a.textBaseline='middle';a.fillText(s,x,y,max)}
function poly(a,c,p){a.beginPath();p.forEach(([x,y],i)=>i?a.lineTo(x,y):a.moveTo(x,y));a.closePath();a.fillStyle=c;a.fill()}
function star(a,x,y,s,c){poly(a,c,Array.from({length:8},(_,i)=>[x+Math.sin(i*PI/4)*s*(i%2?.36:1),y+Math.cos(i*PI/4)*s*(i%2?.36:1)]))}
function logo(a,x,y,r){
 circ(a,'#123658',x,y,r);circ(a,'#ffca4d',x-1,y,r*.79);circ(a,'#123658',x+r*.30,y-r*.29,r*.704);
 star(a,x+r*.28,y-r*.18,r*.397,'#fffbe2');star(a,x+r*.61,y-r*.52,r*.137,'#6cffe3')
}
const navy='#123658',paper='#fffde2',coral='#f43b43',sea='#00a595';
art('main',880,176,(a,w,h)=>{
 rect(a,paper,0,0,w,h);logo(a,99,88,78);txt(a,'三日月マート',459,63,99,navy,519);txt(a,'M I K A Z U K I    M A R T',461,140,32,sea,490,'Arial, sans-serif');
 circ(a,coral,800,87,63);txt(a,'24',799,79,70,paper,112,'Arial');txt(a,'OPEN',800,117,20,paper,84,'Arial')
});
art('pylon',320,356,(a,w,h)=>{
 rect(a,paper,0,0,w,h);rect(a,coral,0,0,w,19);rect(a,sea,0,27,w,11);logo(a,160,139,89);txt(a,'三日月マート',160,262,48,navy,292);rect(a,sea,0,302,w,54);txt(a,'OPEN   24 H',160,331,35,paper,286,'Arial')
});
art('mini',440,92,(a,w,h)=>{rect(a,paper,0,0,w,h);logo(a,53,46,41);txt(a,'三日月マート',253,41,58,navy,328)});
function label(id,s,bg,fg,w=256,h=64,sz=h*.72){art(id,w,h,(a)=>{rect(a,bg,0,0,w,h);txt(a,s,w/2,h*.47,sz,fg,w*.92)})}
label('beer','お酒 ・ 飲料',sea,paper);label('food','おにぎり・お弁当','#ef6325',paper);
label('shop','いらっしゃいませ',coral,paper,330,60); label('ice','アイスクリーム','#50c3de',paper,320,64);
label('oden','おでん',coral,paper,160);label('pay','レジ  ①',sea,paper,180);label('exit','非常口 →','#0ca981',paper,180);
label('mat','MIKAZUKI   MART','#195867','#90e4cf',320,64,31);
label('road','月見町一丁目','#1c5d99','#edfcff',310,80);
label('vend','S O D A','#ed3245',paper,230,70,47);label('bin1','びん・缶','#1a6594',paper,144,46,28);label('bin2','もえるゴミ','#c73e4c',paper,144,46,26);
label('post','掲 示 板','#4b382a',paper,176,48,31);label('cafe','M  COFFEE','#45223a',paper,250,58,36);
label('push','◀  自動  ▶','#217b8b',paper,190,48,33);label('pole','月見町  1-7','#263d6d',paper,156,48,25);
art('stop',192,176,(a,w,h)=>{poly(a,'#f5f1e0',[[0,0],[w,0],[w/2,h]]);poly(a,'#ea414b',[[13,8],[179,8],[96,159]]);txt(a,'止まれ',96,49,42,paper,101)});
art('arrow',150,150,a=>{circ(a,'#e3f8ff',75,75,74);circ(a,'#215aaf',75,75,68);poly(a,'white',[[19,75],[76,26],[76,59],[128,59],[128,91],[76,91],[76,124]])});
art('bikes',128,132,a=>{rect(a,'#255193',0,0,128,132);txt(a,'P',64,40,71,paper,80,'Arial');txt(a,'駐輪場',64,101,31,paper,118)});
for(let i=0;i<8;i++)art('ads'+i,172,246,(a,w,h)=>{
 let bg=['#f42d38','#0589bc','#ffaa28','#0d9489','#e84b77','#353266','#f9e0ab','#258ace'][i];
 rect(a,paper,0,0,w,h);rect(a,bg,5,5,w-10,h-10);
 for(let n=0;n<16;n++){let t=n*PI/8;poly(a,'#ffffff1a',[[86,126],[86+79*Math.cos(t),126+77*Math.sin(t)],[86+79*Math.cos(t+.19),126+77*Math.sin(t+.19)]])}
 txt(a,['新発売!','夏のラムネ','ほかほか','抹茶ラテ','いちご祭','月見弁当','珈 琲','冷やし中華'][i],86,34,36,i===6?navy:paper,147);
 circ(a,'#fff6ce',86,119,58);a.save();a.translate(86,117);a.rotate(-.18);
 if(i===4){for(let d of [-24,17]){circ(a,"#f54655",d,0,25);poly(a,"#db2f46",[[d-25,6],[d,40],[d+25,6]]);star(a,d,-21,21,"#589736");for(let j=0;j<9;j++)circ(a,"#ffd68c",d+(j%3-1)*9,Math.floor(j/3)*10-5,2)}}else if(i===0){for(let x of [-28,22]){circ(a,'#ebe8d6',x,6,33);poly(a,'white',[[x-35,13],[x-14,-31],[x,-37],[x+17,-28],[x+33,20],[x+22,34],[x-20,34]]);rect(a,navy,x-15,0,31,39);rect(a,'#69ad8a',x-16,4,32,10)}}
 else if(i%2){rect(a,navy,-21,-52,42,108);rect(a,paper,-18,-44,36,90);rect(a,i===3?'#89c933':'#28bfea',-18,-20,36,48);txt(a,'★',0,1,25,paper);rect(a,'#3066c1',-12,-62,24,12)}
 else{circ(a,'#c0752c',0,0,46);circ(a,'#7a321c',0,0,36);for(let k=0;k<6;k++)circ(a,k%2?'#ffe285':'#e59640',Math.sin(k)*27,Math.cos(k)*29,11)}
 a.restore();rect(a,'#fff7ca',12,181,148,48);txt(a,['¥120','98円','おでん','¥180','限定','¥398','100円','20%OFF'][i],86,203,36,'#e03138',138)
});
for(let i=0;i<9;i++)art('brand'+i,70,99,(a,w,h)=>{
 rect(a,hex(palette[i]),0,0,w,h);rect(a,paper,0,5,w,8);rect(a,navy,0,83,w,4);
 circ(a,paper,35,46,26);txt(a,['茶','苺','水','柚','桃','乳','氷','緑','葡'][i],35,43,34,navy);star(a,57,63,10,'#ffcc43')
});
art('drinks',540,510,(a,w,h)=>{
 rect(a,'#234566',0,0,w,h);
 for(let j=0;j<5;j++){let y=j*102;rect(a,'#c6f7ff',0,y,w,94);rect(a,'#fffde8',0,y,w,9);
 for(let i=0;i<12;i++){
 let x=i*45+4,c=hex(palette[((i>>1)+j*3)%9]);rect(a,'#709bad',x+5,y+30,31,59);
 if(j%2===0){rect(a,'#239cd1',x+9,y+11,14,9);rect(a,'#fffdf1',x+6,y+20,22,20)}
 rect(a,c,x,y+29,33,57);rect(a,'#f6ffe6',x,y+38,33,5);rect(a,'#ffffff77',x+2,y+30,4,51);circ(a,paper,x+17,y+57,10);rect(a,'#f8f5c6',x+6,y+94,21,6)
 }}});
art('fan',214,214,(a,w,h)=>{
 circ(a,'#121d35',107,107,106);a.translate(107,107);
 for(let i=0;i<5;i++){a.rotate(tau/5);a.fillStyle='#384963';a.beginPath();a.ellipse(39,17,54,24,.3,0,tau);a.fill()}
 for(let i=13;i<107;i+=8){a.beginPath();a.strokeStyle='#97a7bf';a.lineWidth=2;a.arc(0,0,i,0,tau);a.stroke()}
 for(let i=0;i<8;i++){a.rotate(PI/4);rect(a,'#8793a4',-1,0,2,103)}circ(a,'#8ca1ba',0,0,15)
});
art('menu',440,95,(a,w,h)=>{rect(a,paper,0,0,w,h);for(let i=0;i<4;i++){rect(a,i%2?'#ee7940':'#326685',i*110,0,107,95);circ(a,'#ffce58',53+i*110,33,26);circ(a,'#b7642b',53+i*110,33,17);txt(a,['お弁当','おでん','コーヒー','パン'][i],53+i*110,74,19,paper)}})
// Printed artwork and the small paper inserts in the shelf rails.
function shadeRamp(a,x,y,n,stops,vertical=false){
 let g=a.createLinearGradient(x,y,vertical?x:x+n,vertical?y+n:y);
 stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g
}
function brush(a,n,f){for(let j=0;j<n;j++)f(R(),R(),R())}
function tape(a,x,y,w,h,alpha=.6){a.save();a.globalAlpha=alpha;rect(a,'#ffecad',x,y,w,h);a.restore()}
function wrap(a,w,h){
 rect(a,shadeRamp(a,0,0,w,['#12223666','#ffffff20','#ffffff00','#ffffff06','#25162e44']),0,0,w,h);
 poly(a,'#ffffff45',[[2,h*.12],[w*.66,0],[w*.77,0],[3,h*.25]])
}
const artSeed=seed;
art('shopSign',1140,183,(a,w,h)=>{
 rect(a,shadeRamp(a,0,0,h,['#ffdb9c','#fff2c6','#ffffe2','#ffefc9','#ffdc95'],true),0,0,w,h);
 logo(a,176,92,79);txt(a,'三日月マート',657,81,129,'#17253e',722);
});
art('moon',124,124,(a,w,h)=>logo(a,62,62,60));
[108,198,268,98,138,158,148,128,498,598,458,328,368,298].forEach((price,n)=>art('ticket'+n,172,61,(a,w,h)=>{
 rect(a,'#fff4ce',0,0,w,h);rect(a,'#a93425',0,0,10,h);
 txt(a,'新商品',42,17,13,'#b54332');txt(a,'税込',42,40,14);txt(a,price+'円',115,30,30,'#352830',96)
}));
art('sale',107,65,(a,w,h)=>{
 rect(a,'#ffcf21',0,0,w,h);rect(a,'#f02919',4,4,w-8,h-8);txt(a,'半額',w/2,29,42,'#fffab9')
});
art('tramPoster',364,412,(a,w,h)=>{
 rect(a,'#f9deaf',0,0,w,h);rect(a,shadeRamp(a,0,0,388,['#193459','#447bb2','#7ac8da','#efaf8c','#304452'],true),9,8,w-18,h-16);
 for(let i=0;i<60;i++)circ(a,'#fff8b6',rand(18,345),rand(23,172),rand(.3,1.8));
 for(let j=0;j<4;j++){
 let y=136+j*18;
 for(let k=0;k<18;k++)circ(a,['#f2cbaa','#7291b2','#345479','#18466c'][j],28+k*18,y+rand(-16,16),rand(11,21))
 }
 logo(a,282,82,49);txt(a,'月見町',119,53,49,paper);txt(a,'最終電車  0:00',114,103,23,'#ffeaa7');
 for(let x of [37,303])rect(a,'#202b45',x,131,5,171);
 stroke(a,navy,3,[[11,137],[178,182],[354,115]]);stroke(a,navy,4,[[122,212],[153,184],[187,201],[150,220]]);
 a.save();a.translate(8,38);a.rotate(-.115);
 rect(a,'#162f42',24,191,280,124);rect(a,'#087272',29,196,270,103);rect(a,paper,31,205,266,58);
 for(let i=0;i<7;i++){let x=37+38*i;rect(a,navy,x,214,30,37);rect(a,'#ffcb63',x+3,217,24,29)}
 rect(a,'#ec7653',29,270,268,6);circ(a,'#fcda78',51,283,8);circ(a,'#fcda78',278,283,8);
 for(let x of [62,105,222,256])circ(a,ink===0?paper:navy,x,315,13);
 a.restore();for(let j=0;j<115;j++)circ(a,pick(['#4aa385','#204260','#6c6ea9','#b89ae4']),rand(16,348),rand(330,393),rand(2,8));
 tape(a,16,12,57,17);tape(a,286,379,58,15)
});
art('clockFace',288,288,(a,w,h)=>{
 circ(a,'#27334a',144,144,144);circ(a,'#f3bd72',144,144,133);circ(a,'#fff4d8',144,144,129);
 a.translate(144,144);
 for(let i=0;i<60;i++){
 a.save();a.rotate(i*tau/60);rect(a,i%5?'#ad997c':'#1d2537',i%5?-1:-3,-124,i%5?2:6,i%5?7:15);a.restore();
 if(i%5===0)txt(a,''+(i===0?12:i/5),Math.sin(i*tau/60)*93,-Math.cos(i*tau/60)*93,26,navy,44,'Arial')
 }
 txt(a,'MIKAZUKI',0,49,12,navy,91,'Arial')
});
art('register',220,141,(a,w,h)=>{
 rect(a,'#1a4148',0,0,w,h);txt(a,'三日月マート',67,20,15,'#c3ffe6');txt(a,'¥ 498',132,68,42,'#a0ffb0');for(let i=0;i<5;i++)rect(a,i===4?'#ff8e44':'#8ebaba',9+42*i,109,35,20)
});
art('cupBrand',106,93,(a,w,h)=>{rect(a,'#523039',0,0,w,h);logo(a,53,34,31);txt(a,'COFFEE',53,78,15,paper,92,'Arial');wrap(a,w,h)});
art('news',208,265,(a,w,h)=>{
 rect(a,'#fff0d0',0,0,w,h);txt(a,'夏 祭 り',104,40,39,'#b54236',178);
 for(let i=0;i<3;i++){let x=44+i*61;rect(a,navy,x-2,78,4,38);circ(a,coral,x,114,23);rect(a,navy,x-9,134,18,6)}
 txt(a,'八月十六日',104,174,26,navy);for(let j=0;j<6;j++)rect(a,'#7e6558',23,204+j*8,rand(95,164),3);tape(a,67,0,61,19)
});
for(let i=0;i<6;i++){
 const tone=['#cf5033','#2f648b','#a53f4d','#74863b','#e49235','#984656'][i];
 art('rice'+i,83,89,(a,w,h)=>{
 rect(a,'#fff3db',0,0,w,h);rect(a,tone,3,3,77,14);txt(a,['さけ','ツナ','うめ','こんぶ','明太子','おかか'][i],42,35,20,navy,74);circ(a,tone,41,65,14);star(a,40,65,8,paper)
 });
 art('book'+i,157,212,(a,w,h)=>{
 rect(a,shadeRamp(a,0,0,212,[tone,'#fcedca','#ffb568'],true),0,0,w,h);txt(a,['東京散歩','鉄道の旅','月刊ねこ','料理日和','花と暮らす','旅時間'][i],78,24,31,paper,145);
 circ(a,'#ffe8aa',100,88,33);poly(a,'#547090',[[0,133],[64,69],[157,142],[157,198],[0,201]]);poly(a,'#354b57',[[0,154],[51,109],[81,160],[128,91],[157,152],[157,179],[0,179]]);
 rect(a,'#d8e4d6',0,168,w,10);txt(a,'特集  夏の夜',75,192,20,navy)
 });
}
const packs=[0xbe4534,0xe79935,0x456b92,0x709852,0x90423f,0xffcf64,0xce6c61,0x315376,0x4e774b,0xf2d0a5,0xde7453,0x6b3351];
for(let i=0;i<12;i++)art('pk'+i,116,162,(a,w,h)=>{
 let bg=hex(packs[i]);rect(a,bg,0,0,w,h);
 if(i%2)rect(a,'#ffedcd',3,19,w-6,68);
 else poly(a,'#ffe2ac',[[0,40],[w,16],[w,82],[0,100]]);
 for(let j=0;j<11;j++){
 let t=j*2.4;circ(a,i%3===0?'#f2b550':i%3===1?'#ece7c3':'#713a28',57+Math.cos(t)*31,111+Math.sin(t)*16,rand(7,14))
 }
 txt(a,['うす塩','たまご','カカオ','抹茶','醤油','バター','いちご','ミルク','緑茶','塩パン','みかん','珈琲'][i],58,52,31,'#552d2b',106);
 txt(a,'月見堂',55,84,12,navy);rect(a,'#ffffff55',2,5,112,4);rect(a,'#ffffff77',2,148,112,4);wrap(a,w,h)
});
art('soup',160,90,(a,w,h)=>{rect(a,'#fff5d9',0,0,w,h);txt(a,'中華そば',80,42,34,'#b53722',153);for(let y of [4,77])rect(a,coral,0,y,160,8);wrap(a,w,h)});
art('paperBag',88,110,(a,w,h)=>{rect(a,'#cc945d',0,0,w,h);logo(a,44,52,23);txt(a,'MIKAZUKI',44,89,11,navy,74,'Arial');wrap(a,w,h)});
art('nameTag',123,48,(a,w,h)=>{rect(a,'#fffbe6',0,0,w,h);txt(a,'あおい',61,20,31,navy)});
art('smallNote',99,161,(a,w,h)=>{rect(a,'#ffeac5',0,0,w,h);txt(a,'領収書',49,17,21,'#694f3e');for(let i=0;i<9;i++)rect(a,'#86614d',13,40+i*9,rand(39,74),4);for(let i=0;i<17;i++)rect(a,navy,12+i*4,131,rand(.5,2.2),16)});
art('catbox',182,82,(a,w,h)=>{rect(a,'#d19762',0,0,w,h);txt(a,'みかん',91,34,31,'#723e21');rect(a,'#b47e50',8,61,166,7)});
art('grate',312,312,(a,w,h)=>{
 circ(a,'#1b2136',156,156,154);
 for(let j=0;j<5;j++){a.beginPath();a.arc(156,156,142-17*j,0,tau);a.lineWidth=4;a.strokeStyle=['#657a9d','#3e4d6a'][j%2];a.stroke()}
 for(let j=0;j<12;j++){a.save();a.translate(156,156);a.rotate(j*PI/6);rect(a,'#5a708b',-3,-145,6,64);circ(a,'#8c9fb0',0,-133,4);a.restore()}
 logo(a,156,156,68);txt(a,'月 見 町',156,252,20,'#d0aa61')
});
art('roofWet',1160,800,(a,w,h)=>{
 rect(a,shadeRamp(a,0,0,w,['#625562','#243c63','#284771','#233960','#192e50']),0,0,w,h);
 for(let j=0;j<1500;j++){
 let x=rand(1,w),y=rand(3,h);a.beginPath();a.fillStyle=pick(['#152d521e','#94adcb13','#121f4322']);a.ellipse(x,y,rand(7,91),rand(1,17),-.23,0,tau);a.fill()
 }
 for(let i=0;i<16;i++){
 let x=i*w/16;rect(a,shadeRamp(a,x,0,70,['#030c2778','#2042641f','#29528506','#7799c420']),x,0,70,h);
 for(let j=0;j<8;j++){let y=34+j*98;circ(a,'#192037',x+4,y,2.8);circ(a,'#9baabc',x+3,y-1,1.3)}
 }
 function pool(x,y,s,d,c){
 a.save();a.translate(x,y);a.scale(s,d);
 let g=a.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');rect(a,g,-1,-1,2,2);a.restore()
 }
 for(let [x,y,z,k] of [[274,151,321,167],[933,150,121,71],[1032,345,111,95],[1032,261,89,64],[218,572,162,118]])pool(x,y,z,k,'#030b21ee');
 pool(10,767,202,295,'#ffae65a7');pool(594,64,612,114,'#2d68ab91');
 brush(a,3900,(u,v,q)=>{let x=w*u,y=h*v;rect(a,q>.9?'#aecdef96':'#081a4069',x,y,q*4+.69,1.55)});
 for(let i=0;i<35;i++){
 let x=R()*w,y=R()*h;if(x<365&&y<271)continue;
 a.beginPath();a.ellipse(x,y,rand(3,17),rand(3,9),0,-1,3.91);a.lineWidth=.98;a.strokeStyle='#98c3ed88';a.stroke()
 }

 // Brush the reflections across the folded zinc in the direction of runoff.
 a.save();
 a.globalCompositeOperation='screen';
 for(let i=0;i<16;i++){
  const x=i*w/16;
  a.save();a.beginPath();a.rect(x+3,3,w/16-7,h-6);a.clip();
  let beam=a.createLinearGradient(x,40,x+424,699);
  for(let [k,tone] of [[0,'#08163630'],[.25,'#528aff31'],[.32,'#6aa0ff05'],[.66,'#4587e963'],[.92,'#04244c09'],[1,'#3779d018']])beam.addColorStop(k,tone);
  rect(a,beam,x,0,w/16,h);
  for(let k=0;k<44;k++)rect(a,k%2?'#87baf83a':'#2e76c044',x+R()*w/16,rand(4,765),1+R()*6,R()*79);
  a.restore()
 }
 pool(68,769,195,261,'#ffac579c');pool(17,608,81,211,'#ffb4629b');
 a.restore();
 for(let x of [239,444]){
  for(let j=0;j<134;j++){
   let sy=224+j,offset=Math.sin(j*3)*4+R()*6;
   let g=1-j/134;a.globalAlpha=g*.441;
   rect(a,'#6d8cbb',x-89+offset,sy,166,1.23);
   let dx=Math.sqrt(Math.max(0,47*47-(j-48)**2));
   if(dx)rect(a,j%4?'#162338':'#293859',x-21-dx+offset,sy,dx*2,1.11)
  }
  a.globalAlpha=1
 }
 for(let j=0;j<85;j++){
  let x=R()*1115,y=R()*788,sz=rand(2,19);
  rect(a,'#b8d9ff88',x,y,sz,1.17);rect(a,'#abcaf739',x+11,y+3,sz*.76,1)
 }


});
art('brick',434,478,(a,w,h)=>{
 rect(a,'#344966',0,0,w,h);
 for(let j=0;j<11;j++)for(let k=-1;k<5;k++){
 let x=k*111+j%2*55,y=j*44;
 rect(a,pick(['#536382','#4a5b7c','#465774','#405776']),x,y,109,43);
 rect(a,'#8292a96a',x,y,109,1.7)
 }
 brush(a,1552,(u,v,q)=>rect(a,q>.5?'#27284136':'#abc1df27',u*w,v*h,2,rand(1,5)));
 rect(a,shadeRamp(a,0,0,h,['#132542de','#63374315','#64839c0c','#132443a4'],true),0,0,w,h)
});
art('floor',779,568,(a,w,h)=>{
 rect(a,'#af754a',0,0,w,h);
 for(let i=0;i<13;i++)for(let j=0;j<9;j++)rect(a,pick(['#ffd697','#f4c589','#ffdda6','#ffcf95']),i*60,j*63,59,62);
 for(let [x,z,r] of [[202,206,152],[521,206,139],[194,359,144],[512,359,133],[190,512,135],[642,501,159],[53,319,123],[679,256,93],[314,67,357]]){
 a.save();a.translate(x,z);a.scale(r,.49*r);
 let g=a.createRadialGradient(0,0,.37,0,0,1.34);g.addColorStop(0,'#562433bb');g.addColorStop(1,'#72373100');rect(a,g,-1.5,-1.5,3,3);a.restore()
 }

 for(let j=0;j<4;j++)for(let k=0;k<3;k++){
  let x=87+192*j,y=67+k*175;
  let g=a.createRadialGradient(x,y,0,x,y,122);
  g.addColorStop(0,'#fff3b5a0');g.addColorStop(1,'#ff993600');
  rect(a,g,x-132,y-132,264,264);rect(a,'#fff6c483',x-49,y-5,98,10)
 }
 for(let x of [46,287,485,723])rect(a,'#ec803126',x,0,42,h);


});
art('doormat',422,142,(a,w,h)=>{
 rect(a,'#192c3c',0,0,w,h);
 for(let i=9;i<w-7;i+=10)rect(a,'#9a7256',i,6,4,h-12);
 rect(a,'#19313e',112,45,204,52);txt(a,'MIKAZUKI',214,70,28,'#d6b67d',185,'Arial');
 for(let x of [75,317]){a.save();a.translate(x,x===75?51:72);a.rotate(-.34);for(let y=0;y<59;y+=7)rect(a,'#0a1837cb',-13,y-33,29,5);a.restore()}
});
// Overlapping sprays on the outside of a solid crown. Separate lobes keep a
// stepped, painted edge at each distance, including the rear of the block.
for(let j=0;j<4;j++)art('spray'+j,176,146,(a,w,h)=>{
 const colors=[['#0f2838','#265556','#507e5e','#b3b94d'],['#0d273d','#1c4355','#326560','#659d6a'],['#142940','#284b63','#427878','#78b5a5'],['#10233b','#144451','#2b7163','#538968']][j];
 const smoothLeaf=(x,y,ang,l,f,light)=>{
 a.save();a.translate(x,y);a.rotate(ang);a.scale(l/47,f/20);
 const shade=shadeRamp(a,0,-20,40,[colors[light+1],colors[light],colors[light-1]],true);
 a.fillStyle=shade;a.beginPath();a.moveTo(-13,0);a.bezierCurveTo(0,-22,41,-14,55,5);a.bezierCurveTo(33,3,12,25,-13,0);a.fill();
 a.lineWidth=1.1;a.strokeStyle='#14233ca8';a.stroke();
 a.beginPath();a.moveTo(-12,0);a.quadraticCurveTo(21,-5,53,5);a.strokeStyle='#b6d386aa';a.stroke();
 a.lineWidth=1.5;a.beginPath();a.moveTo(5,-10);a.bezierCurveTo(13,-13,32,-10,42,-5);a.strokeStyle='#d3f6ff7c';a.stroke();
 if(R()>.41){circ(a,'#152e4a',22,-5,2.82);circ(a,'#95cceb',22,-5.91,2.37);circ(a,'#e6faff',21,-6.51,1.44)}
 a.restore()
 };
 for(let k=0;k<12;k++){
 let alpha=-.46+k*.3744,sc=rand(.831,1.079);
 smoothLeaf(89+Math.cos(alpha)*32,54+Math.sin(alpha)*15,alpha,38*sc,23*sc,k%3?1:2)
 }
 for(let k=0;k<5;k++)smoothLeaf(87,47,.624*k+.43,rand(32,44),rand(16,24),2);
});
for(let j=0;j<2;j++)art('floret'+j,126,126,a=>{
 const purple=['#5447a8','#7358c7','#ab7fd5','#d6a1ec','#edcaf0'];
 const blue=['#373f8a','#5259be','#7583e0','#a0b6ff','#d4dffa'];
 for(let k=0;k<24;k++){
 let f=k/24,ang=k*2.4,x=63+Math.sqrt(1-f)*44*Math.cos(ang),y=63+Math.sqrt(1-f)*42*Math.sin(ang);
 let level=Math.floor(clamp((117-y)/134+R()*.28)*2.99),pal=j?purple:blue;
 for(let l=0;l<4;l++){
 a.save();a.translate(x,y);a.rotate(ang+l*PI/2);
 a.fillStyle=shadeRamp(a,0,-5,17,[pal[level],pal[level+1],pal[level+2]],true);
 a.beginPath();a.moveTo(0,1);a.quadraticCurveTo(-12,14,-1,15);a.quadraticCurveTo(12,14,0,1);a.fill();
 a.strokeStyle='#38214b99';a.lineWidth=.85;a.stroke();a.restore()
 }
 circ(a,'#ffebba',x,y,1.82);
 }
});

seed=artSeed;

const drinkSwatch=['#317462','#f28563','#20a5ca','#efab29','#b84334','#ffe7c9','#224779','#85a544','#673839'];
for(let i=0;i<9;i++)art('soda'+i,85,151,(a,w,h)=>{
 let c=drinkSwatch[i];rect(a,c,0,0,w,h);
 for(let j=0;j<27;j++)circ(a,'#ffffff32',R()*w,R()*h,1+4*R());
 const name=['濃い茶','白桃','天然水','ゆず','コーラ','牛乳','ラムネ','緑茶','珈琲'][i];
 if(i%3===1){circ(a,'#ffd571',41,99,25);poly(a,'#76ac50',[[41,78],[43,54],[57,69]])}
 else if(i%3===0)poly(a,'#ffffff77',[[43,121],[22,82],[54,68],[65,86]]);
 else{rect(a,'#f9eacc',11,13,63,111);circ(a,c,43,93,16)}
 txt(a,name,42,50,25,i%3===2?navy:paper,78);
 if(i===8)logo(a,43,93,19);
 rect(a,'#fffbc9',10,130,66,3);wrap(a,w,h)
});
const coldNames=['冷たいお茶','ジュース','お酒・飲料','牛乳・乳飲料','天然水'];
for(let k=0;k<5;k++){
 label('drinkhead'+k,coldNames[k],['#215949','#b97143','#15656c','#4b7890','#317b9e'][k],paper,249,58,33);
 art('chill'+k,236,594,(a,w,h)=>{
 rect(a,'#152335',0,0,w,h);
 for(let j=0;j<5;j++){
 let y=j*119,num=4+(j%2),cw=w/num;

 rect(a,shadeRamp(a,0,y,119,['#c4edfa','#59839c','#2b3e57'],true),0,y,w,115);
 rect(a,'#e4fcff',0,y,236,6);
 for(let i=0;i<num;i++){
 let id=[[0,7,7,0,0],[1,4,6,3,1],[8,4,8,5,7],[5,5,8,1,8],[2,6,2,2,6]][k][(j+Math.floor(i/2))%5];
 let tx=i*cw+3,color=drinkSwatch[id],cy=y+26+(j%2)*10;
 if(i===2&&j===k)continue;
 if(k!==3){
 rect(a,'#ebebd1',tx+cw*.25,cy-9,cw*.342,14);rect(a,color,tx+cw*.25,cy-13,cw*.342,7);
 rect(a,color,tx,cy,cw-6,y+107-cy);rect(a,'#fff0c8',tx,cy+12,cw-6,33);txt(a,['茶','桃','水','柚','炭酸','乳','ソーダ','緑茶','豆'][id],tx+cw*.42,cy+26,18,color,cw*.72);
 }else{
 rect(a,'#fff8ef',tx,y+26,cw-6,80);rect(a,color,tx,y+45,cw-6,42);
 poly(a,'#87bdcf',[[tx,y+26],[tx+cw/2,y+12],[tx+cw-6,y+26]]);txt(a,'牛乳',tx+cw*.42,y+61,17,'#153151',cw*.75)
 }
 rect(a,'#ffffff66',tx+3,cy+3,3,59);rect(a,'#15254052',tx+cw-14,cy+4,6,62);
 if(i%2===0)rect(a,'#ffcd74',tx+6,y+109,26,7)
 }
 }
 poly(a,'#e7ffff20',[[150,0],[236,0],[0,577],[0,352]])
 })
}
art('riceFilm',153,176,(a,w,h)=>{
 poly(a,'#ffecc6',[[1,171],[5,149],[68,6],[80,6],[151,149],[151,171]]);
 poly(a,'#211d22',[[13,168],[19,140],[71,24],[81,24],[137,139],[142,168]]);
 brush(a,300,(u,v,q)=>{let x=u*w,y=v*h;if(Math.abs(x-76)<y*.38&&y>27)rect(a,pick(['#83817074','#140d1e','#7c785b60']),x,y,q*9,3)});
 poly(a,'#ffffff7c',[[4,164],[11,135],[63,29],[56,76],[17,157]]);
 poly(a,'#6b6c7066',[[132,169],[121,126],[96,79],[134,136]]);
 rect(a,'#d8382c',69,0,13,58);txt(a,'①',76,21,13,paper);
 for(let i of [-1,1])txt(a,i>0?'②':'③',76+60*i,153,15,paper)
});
art('ramenTop',100,100,(a,w,h)=>{
 circ(a,'#f8db9d',50,50,50);circ(a,'#c1322c',50,50,45);txt(a,'麺',50,46,54,'#ffeac1')
});
art('sheetMetal',374,141,(a,w,h)=>{
 rect(a,'#51536a',0,0,w,h);rect(a,shadeRamp(a,0,0,w,['#303e53','#7a7779','#515464']),3,3,w-6,h-6);
 for(let k=0;k<11;k++)rect(a,'#282d3e',18,15+k*11,141,5);
 rect(a,'#b1a496',302,96,54,25);rect(a,'#554654',308,101,36,3);rect(a,'#554654',308,109,27,3)
});
// Fruit sandos in sealed sleeves. Each cross section is cut from its own art.
for(let f=0;f<3;f++)art('fruit'+f,254,209,(a,w,h)=>{
 poly(a,'#cc8951',[[1,205],[127,1],[253,205]]);
 poly(a,'#ffe9c5',[[5,200],[127,9],[249,200]]);
 poly(a,'#fff6ee',[[21,193],[127,28],[233,193]]);
 for(let k=0;k<3;k++){
 a.save();a.translate(127+(k-1)*54,k===1?96:157);a.rotate(k===1?.07:(k-1)*.31);
 if(f===0){
 a.beginPath();a.moveTo(0,32);a.bezierCurveTo(-42,9,-33,-41,0,-32);a.bezierCurveTo(36,-41,37,8,0,32);
 a.fillStyle='#c41823';a.fill();
 const g=a.createRadialGradient(1,-12,2,0,-5,34);g.addColorStop(0,'#fff5e2');g.addColorStop(.42,'#ffb5a2');g.addColorStop(.79,'#f64734');g.addColorStop(1,'#de2623');
 a.fillStyle=g;a.fill();poly(a,'#fff1d7af',[[-11,-31],[2,14],[11,-31]]);
 for(let j=0;j<13;j++){let q=j*.43+.34;circ(a,'#ffdf91',Math.sin(q)*19,Math.cos(q)*26-4,1.58)}
 }else if(f===1){
 circ(a,'#668420',0,0,32);circ(a,'#aed549',0,0,30);
 for(let j=0;j<28;j++){
 a.rotate(tau/28);poly(a,j%3?'#cfdf52':'#eff58b',[[0,4],[1,29],[4,22]]);
 a.fillStyle='#343525';a.beginPath();a.ellipse(0,14+(j%3)*1.82,1.71,2.78,0,0,tau);a.fill()
 }
 circ(a,'#fff9c3',0,0,11);
 }else{
 circ(a,'#ed8011',0,0,32);circ(a,'#fff5d2',0,0,29);
 for(let j=0;j<9;j++){
 a.rotate(tau/9);a.beginPath();a.moveTo(2,1);a.arc(0,0,27,.054,.643);a.closePath();
 a.fillStyle=['#ffac1c','#ff8111','#ffc534'][j%3];a.fill();circ(a,'#ffda67',17,6,2)
 }
 }
 a.restore()
 }
 a.save();a.beginPath();a.moveTo(0,208);a.lineTo(127,2);a.lineTo(254,207);a.closePath();a.clip();
 poly(a,'#ffffff58',[[44,207],[56,207],[115,8],[94,8]]);poly(a,'#ffffff7e',[[195,208],[219,208],[161,56],[146,56]]);
 rect(a,'#e5bd81',0,197,254,10);rect(a,'#fffbe2',0,199,254,3);
 for(let k=0;k<29;k++)rect(a,'#fdf5d7',k*9,198,3,7);a.restore()
});
art('basin',310,84,(a,w,h)=>{
 rect(a,shadeRamp(a,0,0,w,['#452d22','#a08368','#714d3d','#a37e61','#6c4e3f','#cd996e','#634349']),0,0,w,h);
 for(let j=0;j<7;j++)rect(a,'#fff4cc68',3+(j*119)%298,0,1+j%3,84);
 rect(a,'#e3c689',0,0,w,4);rect(a,'#331f1c',0,4,w,5);
 for(let j of [9,304]){circ(a,'#4d3829',j,21,5);circ(a,'#fff8c6',j,20,3)}
});
art('broth',231,143,(a,w,h)=>{
 rect(a,shadeRamp(a,0,0,w,['#71311a','#c26916','#f0a222','#d48514','#9f4917']),0,0,w,h);
 for(let j=0;j<65;j++){
 let u=R()*w,v=R()*h,r=rand(.5,4);circ(a,'#ffdf9c',u,v,r);circ(a,'#db7d1a',u,v-.9,r*.81)
 }
});
art('beans',265,77,(a,w,h)=>{
 rect(a,'#1c1925',0,0,w,h);
 for(let j=0;j<106;j++){
 a.save();a.translate(rand(3,w-2),rand(13,h));a.rotate(rand(0,tau));
 a.beginPath();a.ellipse(0,0,11,6,0,0,tau);a.fillStyle=pick(['#663b28','#82533c','#361d1b']);a.fill();
 rect(a,'#1b1015',-9,-1,18,2);rect(a,'#97634c',-9,-3,11,1);a.restore()
 }wrap(a,w,h)
});
label('regPrice','HOT     ¥120','#491c22','#ffdf65',183,45,26);
label('menuHot','できたて  おでん','#a53418','#ffebaf',396,79,47);
label('staff','STAFF ONLY','#50434b','#efdbc2',226,59,33);


// Four complementary print runs for the store and the local railway.
const seasonBase=['#dd658c','#057e97','#bd4e26','#38588b'],seasonBg=['#ffdacb','#87dad9','#ffce66','#bbdfff'];
const editions=['桜もち','すいか氷','栗ごはん','雪おでん'];
for(let j=0;j<4;j++){
 let color=seasonBase[j],bg=seasonBg[j];
 art('season'+j,206,280,(a,w,h)=>{
  rect(a,paper,0,0,w,h);rect(a,shadeRamp(a,0,0,h,[color,bg],true),5,5,196,270);
  txt(a,['春の甘味','夏の涼味','秋の味覚','冬のごちそう'][j],103,38,27,'#fff9ee',182);
  for(let k=0;k<22;k++)circ(a,'#ffffff6a',12+((k*113)%179),67+((k*21)%133),1+k%4);
  circ(a,paper,103,131,67);
  if(j===0){
   for(let k=0;k<3;k++){
    circ(a,'#f596af',79+k*24,124+Math.cos(k*3)*13,27);
    poly(a,'#549857',[[61,126+k*6],[136,154],[95,168]])
   }
   for(let k=0;k<5;k++)circ(a,'#ffe5e5',123+11*Math.cos(k*tau/5),101+11*Math.sin(k*tau/5),8)
  }else if(j===1){
   poly(a,'#237456',[[102,72],[46,158],[162,158]]);poly(a,'#fe4c44',[[102,72],[55,145],[153,145]]);
   for(let i=0;i<8;i++)circ(a,navy,78+i*7,114+(i%3)*9,2.5)
  }else if(j===2){
   circ(a,'#e29344',101,124,41);poly(a,'#862e18',[[100,77],[61,142],[145,142]]);
   circ(a,'#e6ab4b',101,145,24)
  }else{
   circ(a,'#79361e',101,131,53);for(let i=0;i<6;i++)circ(a,i%2?'#ffce57':'#fff2d0',99+33*Math.sin(i*1.047),131+32*Math.cos(i*1.047),14);
   circ(a,'#ffad30',99,131,15)
  }
  rect(a,paper,13,214,180,51);txt(a,editions[j],104,235,33,color,163);
 });
 art('rail'+j,425,190,(a,w,h)=>{
  rect(a,'#d7ad77',0,0,w,h);rect(a,'#ffe8ba',4,4,w-8,h-8);
  for(let k=0;k<18;k++){circ(a,'#9f614722',23+k*22,46+21*Math.cos(k*.89),17);circ(a,'#734937',351,10+k*10,1.4)}
  rect(a,color,12,12,331,33);txt(a,'三日月電鉄    ・    00:00      最終',179,27,20,paper,321);
  txt(a,'月見町   →   雨宿り',176,82,35,'#352337',311);
  txt(a,['花の降る駅','星を運ぶ舟','こはくの切符','雪あかり'][j],176,126,21,color,301);
  txt(a,'片道   特別乗車券    No. 0'+(j+1)+'24',176,161,16,'#773d2a',313);
  circ(a,color,383,57,28);txt(a,['春','夏','秋','冬'][j],382,57,32,paper);
  for(let i=0;i<20;i++)rect(a,'#372930',369,98+i*3,32,1+i%2);
  circ(a,'#302236',386,172,8)
 })
}
art('catCan',158,78,(a,w,h)=>{
 rect(a,'#d6412f',0,0,w,h);rect(a,'#fff4c7',4,4,150,68);txt(a,'まぐろ',69,34,37,'#a12d27',102);
 circ(a,'#eea844',132,37,14);for(let j=0;j<3;j++)circ(a,'#eea844',119+j*12,19-(j%2)*6,5)
});
art('boatPaper',177,179,(a,w,h)=>{
 rect(a,'#fff2cc',0,0,w,h);rect(a,'#38778e',6,5,w-12,164);logo(a,88,49,34);
 poly(a,'#fed573',[[17,102],[73,107],[94,74],[109,106],[159,101],[124,129],[47,129]]);
 txt(a,'星の舟',84,147,29,paper)
});
art('inspection',112,116,(a,w,h)=>{
 rect(a,'#d3dbd7',0,0,w,h);rect(a,navy,4,5,104,23);txt(a,'点検済',56,15,18,paper);
 for(let i=0;i<6;i++)rect(a,navy,7,39+i*10,72+12*Math.sin(i),2);
 circ(a,coral,87,87,19);txt(a,'合',87,85,21,paper)
});
art('shipping',183,105,(a,w,h)=>{
 rect(a,'#ffefd2',0,0,w,h);txt(a,'三日月マート',90,20,22,navy,163);
 rect(a,navy,7,41,166,3);for(let i=0;i<37;i++)rect(a,navy,12+4*i,52,1+(i%3),39);
});
art('weatherSign',144,119,(a,w,h)=>{
 rect(a,'#192948',0,0,w,h);circ(a,'#ffcc66',97,41,25);
 for(let k=0;k<3;k++)circ(a,'#b9ebff',42+k*26,58-(k%2)*13,21);
 for(let x of [42,71,99])stroke(a,'#42baf2',7,[[x,86],[x-6,105]])
});
art('stationName',254,71,(a,w,h)=>{
 rect(a,paper,0,0,w,h);txt(a,'月  見  町',127,21,28,navy);
 rect(a,sea,0,45,w,23);txt(a,'TSUKIMICHO',126,56,16,paper,220,'Arial')
});
art('fishpack',183,80,(a,w,h)=>{
 rect(a,'#fff7cf',0,0,w,h);rect(a,'#052343',5,6,173,64);
 txt(a,'鮭 幕の内',89,32,27,paper)
});
art('letter',512,166,(a,w,h)=>{
 rect(a,'#edd3a4',0,0,w,h);rect(a,'#fff2cd',5,5,w-10,h-10);
 for(let j=0;j<3;j++)rect(a,'#c48e60',29,57+42*j,384,1);
 txt(a,'雨の夜に、また会おう。',218,37,31,'#492f36',372);
 txt(a,'最終電車を見送るのは',218,80,26,'#643d35',365);
 txt(a,'三日月駅の駅長、こはく。',218,122,28,'#643d35',365);
 logo(a,463,53,32);circ(a,'#b44431',457,121,18);
 for(let j=0;j<4;j++)circ(a,'#b44431',432+j*16,99+6*Math.cos(j*2.097),6.8)
});


const sheet=tex(atlas);
// Ink lines are measured in screen pixels, even on the thinnest frames.
const shader=new T.ShaderMaterial({
 uniforms:{alphaPaint:{value:1},sheet:{value:sheet},mirrorPass:{value:0},t:clock,scale:res},
 vertexShader:`attribute vec3 tint;attribute vec3 mode;attribute vec2 cell;
 varying vec3 color;varying vec3 style; varying vec2 tc;varying vec2 edge;varying vec3 wp;
 void main(){color=tint;tc=uv;edge=cell;style=mode;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform float alphaPaint;uniform float mirrorPass;uniform sampler2D sheet;uniform float t,scale;varying vec3 color;varying vec3 style;varying vec2 tc,edge;varying vec3 wp;
 void main(){
 if(mirrorPass>.5&&wp.y<.17)discard;vec3 c=color;
 if(wp.y>4.26 && wp.y<4.38 && wp.x<2.88 && wp.z<1.57 && wp.z> -5.09 && wp.x> -5.92){
 float border=min(min(wp.x+5.92,2.88-wp.x),min(wp.z+5.09,1.57-wp.z));
 float kw=min(1.,length((wp.xz-vec2(-3.62,-3.52))*vec2(.453,.77)));
 c*=.74+.26*kw*smoothstep(.0,.54,border);
 vec2 e=wp.xz+vec2(1.55,1.68);
 float gleam=exp(-abs(dot(e,vec2(.45,1.28)))*2.1)*.286+.106*exp(-abs(dot(e,vec2(.7,.8))-.662)*4.);
 c+=vec3(.15,.42,.77)*gleam*(.67+.33*sin(wp.z*58.));

 }
 if(style.y>.5){vec4 m=texture2D(sheet,tc);if(m.a<.45)discard;c*=m.rgb;}
 if(style.x>.001){
 vec2 fw=max(fwidth(edge),vec2(.00001));
 vec2 d=min(edge,1.-edge)/fw;
 float k=min(d.x,d.y);
 float w=style.x*scale;
 float a=(1.-smoothstep(.06,w+.47,k))*smoothstep(.19,2.3,1./max(fw.x,fw.y));
 c=mix(c,vec3(.034,.046,.114),.72*a);
 c+=vec3(.067,.071,.09)*max(0.,1.-abs(w+.44-k)*1.7)*step(.55,edge.y);
 }
 if(style.z>.0){float blink=mod(t,13.2);float flick=1.-.028*(.5+.5*sin(t*4.4))-(blink>11.&&blink<11.15?.14*(.5+.5*sin(t*95.)):0.);c*=flick;}
 gl_FragColor=vec4(c,alphaPaint);
 }`
});
const cube=new T.BoxGeometry(),quad=new T.PlaneGeometry(),ball=new T.IcosahedronGeometry(1,0),round=new T.IcosahedronGeometry(1,1);
const cyls=new Map(), rot=new T.Quaternion(), euler=new T.Euler(), unitY=V(0,1,0);
const lids=[],actors=[],plants=[],animators=[],roofOpen={value:0},rainRate={value:.84},skyTint={value:new T.Vector3(0,0,0)},wipes=[],rings=[],fallen=[],found=new Set();
let lifted=false,roofPos=0,hour=21.1,wind=0,night=1,daylight=0,dusk=0,storm=.89,time=0,moonTime=-100,trainTime=-100,trailTime=-100,pour=-1000,canTime=-100,bellTime=-100,openTime=-100,flowerTime=-100,drainTime=-100,hinge=0,unfold=false,wetDoor=-100,glint=-100,catNap=0,pausedHour=0;
const lidMat=shader.clone();
lidMat.uniforms=Object.assign({},shader.uniforms,{alphaPaint:{value:1}});lidMat.transparent=true;lidMat.depthWrite=true;
function capPart(){let part=flush();part.material=lidMat;lids.push(part);part.userData.lid=true;return part}
function actor(fn,tick){
 const old=batch;start();fn();const item=flush(scene);batch=old;
 actors.push(item);item.frustumCulled=false;
 if(tick)animators.push(t=>tick(item,t));return item
}
function dialTheta(t){return t/12*tau}

// The collection lives on the device. Storage and audio are optional.
let saved={};
const memoryKey='ameyori-24.mikazuki-v3';
try{const raw=JSON.parse(localStorage.getItem(memoryKey));if(raw&&typeof raw==='object')saved=raw}catch{}
let season=[0,1,2,3].includes(saved.season)?saved.season:1,weatherMode=0,weatherAge=0;
let desk=typeof location!=='undefined'&&new URLSearchParams(location.search).has('desk'),deskAt=0;
let stamps=(saved.stamps|0)&15,letters=(saved.letters|0)&15,visits=(saved.visits|0)+1;
let sentBoats=Math.min(999,saved.boats>>>0),warmCups=Math.min(999,saved.cups>>>0),fedCount=Math.min(999,saved.fed>>>0);
let keepsake=!!saved.keepsake,scarletTime=-200;
let freshSnow=season===3,wetness=.85,flash=0,nextFlash=1000,thunderAt=-1,lastBlink=-1;
let catCall=-100,doorGlance=-100;
const wetSurface={value:1};
const fourNames=['桜','雨','楓','雪'];
function remember(){
 try{localStorage.setItem(memoryKey,JSON.stringify({season,stamps,pending:pendingTicket,letters,visits,boats:sentBoats,cups:warmCups,fed:fedCount,keepsake,mute,found:Array.from(found)}))}catch{}
}
function angleDelta(a,b){return Math.atan2(Math.sin(b-a),Math.cos(b-a))}
const blend=(a,b,u)=>a+(b-a)*u;


const floorRot=[-PI/2,0,0];

let batch,local=new T.Matrix4(),temp=new T.Matrix4(),p=V(),n=V();
function start(){batch={foliage:[],position:[],tint:[],uv:[],cell:[],mode:[],indices:[],reflection:[],preview:[]}}
function flush(parent=root){
 const g=new T.BufferGeometry();
 for(let key of ['position','tint','uv','cell','mode'])g.setAttribute(key,new T.Float32BufferAttribute(batch[key],['cell','uv'].includes(key)?2:3));
 g.userData.foliage=batch.foliage;g.setIndex(batch.indices);
 {g.userData.preview=new Uint32Array(batch.preview);g.userData.reflection=new Uint32Array(batch.reflection)}
 g.computeBoundingSphere();const mesh=new T.Mesh(g,shader);parent.add(mesh);start();return mesh
}
start();
function at(x,y,z,angle,f){let old=local;local=new T.Matrix4().makeRotationY(angle).setPosition(x,y,z).premultiply(old);f();local=old}
function build(g,x,y,z,w,h,d,col,line=0,light=0,angle=null,sticker='',blink=0){
 let q=angle?.isQuaternion?angle:rot.setFromEuler(euler.set(...(angle||[0,0,0]),'YXZ'));
 const m=temp.compose(p.set(x,y,z),q,n.set(w,h,d)).premultiply(local);
 const {position:P,normal:N,uv:U}=g.attributes;const base=batch.position.length/3,c=rgb(col),st=decals[sticker];
 for(let j=0;j<P.count;j++){
 p.fromBufferAttribute(P,j).applyMatrix4(m);n.fromBufferAttribute(N,j).transformDirection(m);
 let u=U.getX(j),v=U.getY(j);
 const top=Math.max(n.y,0), side=Math.abs(n.x), back=Math.max(0,-n.z);
 let shade=1+.126*top-.195*side-.076*back+.4*Math.min(0,n.y);
 if(g===round||g===ball)shade=.81+.31*(n.y*.84+n.z*.52-n.x*.28);
 let grade=(1-light),fade=(g===cube&&top<.9?Math.min(.16,h*.105)*(1-v):0);
 let k=1+grade*(shade-1-fade),glint=grade*top*.035;
 batch.position.push(p.x,p.y,p.z);
  // Split-tone vertex lighting for painted shadows, warm bounce and cool rim.
 let rr=c[0]*k+glint,gg=c[1]*k+glint,bb=c[2]*(k+side*.105*grade)+glint;
 const X=p.x,Y=p.y,Z=p.z;
 const indoor=X>-5.46&&X<2.44&&Z>-4.69&&Z<1.096&&Y<3.13&&Y>.192;
 if(indoor){
 let bounce=clamp((Z+4.6)/4.9),fall=.684+.245*bounce+.03*Y;
 let t=grade*.43+.57;
 rr=rr*(fall+.049)+.078*t;gg=gg*(fall-.059)+.03*t;bb=bb*(fall-.206)+.012;

  // Falloff around the case strips and counter lights.
  const posX=X+3.329;
  let pool=Math.exp(-Math.pow((X-.847)*1.259,2)-Math.pow((Z-.453)*1.521,2))+
    .69*Math.exp(-(posX*posX*.74+(Z-.63)*(Z-.63)*1.497));
  const corridor=clamp((-.386-Z)*.324);
  let shadow=.93+.059*Math.min(1,Y*.557)+.073*pool-.095*corridor;
  rr=rr*shadow+pool*.081;gg=gg*(shadow-.012)+pool*.031;bb=bb*(shadow+.011);


 if(Z< -3.54){gg+=.054;bb+=.193}
 if(Y<.367){rr*=.896;gg*=.846;bb*=.819}
 }else if(light<.91){
 const spec=Math.max(0,-n.x*.6+n.y*.57+n.z*.36);
 let cool=.78+spec*.21;
 const porch=clamp(1-(Math.max(0,Z-1.14)+Math.max(0,X-2.47)*.81)*.51)*clamp((Z+2.07)*.412)*clamp((X+6.16)*1.5)*clamp((3.46-Y)*1.95);
 const gold=clamp(1-Math.hypot(X+6.32,Z-3.7,(Y-3.71)*.63)*.336);
 const rose=clamp(1-Math.hypot(X+4.83,Z-1.72,Y-1.36)*.644);
 const spot=clamp(1-Math.hypot(X-2.797,Z+3.284,Y-2.58)*.579);
 let bounce=(porch*.253+gold*.46+spot*.376)*(.36+spec*.57+Y*.045);
 rr=rr*(cool-.039)+grade*(bounce+rose*.21);
 gg=gg*cool+grade*(bounce*.595+rose*.013);
 bb=bb*(.919+.122*spec)+grade*(bounce*.24+.026+rose*.048);
 }
 batch.tint.push(rr,gg,bb);

 batch.cell.push(u,v);batch.mode.push(line,st?1:0,blink);batch.uv.push(...(st?[st[0]+u*st[2],st[1]+v*st[3]]:[0,0]))
 }
 let begin=batch.indices.length;
 if(g.index){for(let i of g.index.array)batch.indices.push(base+i)}else for(let j=0;j<P.count;j++)batch.indices.push(base+j)
 {
 const large=g===quad||(g===cube?Math.max(w,h,d)>.091:g===ball||g===round?Math.max(w,h,d)>.16:w>=.042||h>=.403||g.type==='TorusGeometry');
 if(large){
 const reflect=g===quad||g===cube&&Math.max(w,h,d)>.266||w>.214;
 for(let k=begin;k<batch.indices.length;k++){
 batch.preview.push(batch.indices[k]);if(reflect)batch.reflection.push(batch.indices[k])
 }
 }
 }
}
function box(x,y,z,w,h,d,c,line=.82,light=0,ang=null,blink=0){build(cube,x,y,z,w,h,d,c,line,light,ang,'',blink)}
function plane(id,x,y,z,w,h,angle=0,light=1,col=0xffffff,blink=0){
 build(quad,x,y,z,w,h,1,col,0,light,Array.isArray(angle)?angle:[0,angle,0],id,blink)
}
function ell(x,y,z,w,h,d,c,sub=0,angle=null,l=0){build(sub?round:ball,x,y,z,w,h,d,c,0,l,angle)}
function cyl(x,y,z,r,h,c,seg=12,rt=r,angle=null,light=0){
 const key=seg+'-'+(rt/r).toFixed(3);if(!cyls.has(key))cyls.set(key,new T.CylinderGeometry(rt/r,1,1,seg));
 build(cyls.get(key),x,y,z,r,h,r,c,0,light,angle)
}
function rod(a,b,r,c,seg=8,r2=r){
 const d=V(...b).sub(V(...a)),mid=V(...a).addScaledVector(d,.5);
 cyl(...mid.toArray(),r,d.length(),c,seg,r2,new T.Quaternion().setFromUnitVectors(unitY,d.normalize()))
}
function path(points,r,c,seg=7){for(let i=1;i<points.length;i++)rod(points[i-1],points[i],r,c,seg)}
function curve(points,r,c,steps=15,seg=7){
 let a=new T.CatmullRomCurve3(points.map(x=>V(...x)));path(a.getPoints(steps).map(x=>x.toArray()),r,c,seg)
}
function hoop(x,y,z,R,r,c,angle=null,arc=tau,seg=32){
 let m=new T.TorusGeometry(R,r,6,seg,arc);build(m,x,y,z,1,1,1,c,0,0,angle)
}
const front=1.04,right=2.42,left=-5.48,back=-4.69,bx=(left+right)/2,bz=(back+front)/2,BW=right-left,BD=front-back,F=.18;
const S=canvas(2048,2048),ppm=2048/14;
S.translate(1024,1024);S.scale(ppm,ppm);
function paint(c,x,z,w,d){rect(S,c,x,z,w,d)}
function stroke(a,c,w,pts,loop=false){a.strokeStyle=c;a.lineWidth=w;a.beginPath();for(let [i,[x,y]] of pts.entries()){if(i===0)a.moveTo(x,y);else a.lineTo(x,y)}if(loop)a.closePath();a.stroke()}
function spot(x,z,w,h,col,power=1,angle=0){
 S.save();S.translate(x,z);S.rotate(angle);S.scale(w,h);
 let f=S.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,col);f.addColorStop(.52,col+'85');f.addColorStop(1,col+'00');S.globalAlpha=power;paint(f,-1,-1,2,2);S.restore()
}
function ao(x,z,w,h,a=.88){spot(x,z,w,h,'#090e26',a)}
function ground(){
 paint('#242e50',-7,-7,14,14);
 for(let k=0;k<480;k++){let x=rand(-7,7),z=rand(-7,7);spot(x,z,rand(.13,2.1),rand(.06,.71),pick(['#435878','#171e40','#16233e']),rand(.09,.48))}
 for(let i=0;i<190;i++){
 let x=rand(-7,7),z=rand(-7,7);let pts=[[x,z]];for(let k=0;k<8;k++)pts.push([x+=rand(-.11,.18),z+=rand(-.105,.135)]);stroke(S,'#101a382f',.012,pts)
 }
 const white='#a6b4c7';
 paint(white,-7,4.01,7.7,.085);paint(white,4.76,-7,.08,8.37);
 for(let i=0;i<7;i++){let z=3.79+i*.49;paint('#b2c2d3',1.16,z,2.56,.286);paint('#cbd4e3',1.16,z,2.56,.023)}
 paint('#adc2cf',.75,4,.125,3);paint('#bbc5da',4.73,1.43,2.27,.14);
 for(let i=0;i<3;i++){paint('#dd944a',-6.95+i*2.65,5.91,1.52,.067)}
 for(let i=0;i<3;i++){S.save();S.translate(5.78,.54-i*1.02);S.rotate(PI);S.scale(.76,1);txt(S,'止まれ'[i],0,0,.86,'#d79967',1.12);S.restore()}
 for(let i=0;i<2;i++){paint(white,-6.5+i*5.08,-6.93,.05,1.8);paint(white,-6.5,-6.74,5.08,.055)}
 S.save();S.translate(-4,-5.89);S.rotate(PI);txt(S,'P',0,0,1.18,white,1,'Arial');S.restore()
 const ss=new T.Shape();
 ss.moveTo(-7,4.94);ss.lineTo(-7,-3.46);ss.lineTo(3.11,-3.46);ss.quadraticCurveTo(4.27,-3.46,4.27,-2.29);ss.lineTo(4.27,4.94);ss.closePath();
 S.save();S.beginPath();S.moveTo(-7,-4.94);S.lineTo(-7,3.46);S.lineTo(3.11,3.46);S.quadraticCurveTo(4.27,3.46,4.27,2.29);S.lineTo(4.27,-4.94);S.closePath();S.clip();paint('#25314b',-7,-4.94,11.27,8.4);
 for(let j=0;j<16;j++)for(let i=0;i<20;i++){
 let x=-7.65+i*.645+(j%2)*.322,z=3.49-j*.59;paint(pick(['#526384','#5c6990','#556587','#526185','#536489']),x,z,.636,.58);paint('#909bb484',x,z,.63,.013)
 }
 spot(-1.55,1.3,5.2,2.76,'#ffaa51',.88);spot(-1.02,1.7,2.1,2.09,'#ffe390',.8);
 spot(2.7,.25,1.8,2.45,'#ffc877',.8);spot(-4.9,2,1.1,1.48,'#61dfff',.99);
 ao(bx,bz,5.7,4.22);
 for(let i=0;i<12;i++){paint('#1a2b47',-7+i*.77,3.275,.764,.185);paint('#7685a2',-7+i*.77,3.28,.752,.155)}
 for(let i=0;i<10;i++){paint('#253651',4.085,1.52-i*.75,.185,.749);paint('#7c8fa7',4.09,1.52-i*.75,.17,.74)}
 for(let k=0;k<4;k++){
 let x=2.13+.295*k;paint('#bc8d40',x,2.88,.286,.293);for(let j=0;j<5;j++)for(let u=0;u<5;u++)circ(S,'#f6c359',x+.035+j*.052,2.92+u*.049,.015)
 }
 S.restore();
 for(let [x,z,r,c,int] of [[-5.95,4.41,3.3,'#6baaff',.53],[3.4,4.82,2.84,'#47a4cf',.29],[4.99,-4.88,2.22,'#4ec3d2',.26],[5.6,1.65,2,'#a6647c',.29]])spot(x,z,r,r,c,int);
 for(let [x,z] of [[-2.98,5.23],[5.96,-2.97]]){
 circ(S,'#10152e',x,z,.47);circ(S,'#748aaa',x,z,.441);circ(S,'#293350',x,z,.42);
 for(let i=0;i<7;i++){S.beginPath();S.arc(x,z,.084+.045*i,0,tau);S.lineWidth=.016;S.strokeStyle=i%2?'#151f3b':'#536887';S.stroke()}
 for(let k=0;k<16;k++){let f=k*PI/8;stroke(S,'#12172c',.025,[[x+.12*Math.cos(f),z+.12*Math.sin(f)],[x+.4*Math.cos(f),z+.4*Math.sin(f)]])}circ(S,'#93a4bd',x,z,.083)
 }
 for(let j=0;j<3;j++){paint('#263049',-6.34+j*1.19,3.5,1.16,.255);paint('#445275',-6.34+j*1.19,3.51,1.13,.21)}
 return new T.ShapeGeometry(ss)
}
const sidewalk=ground();// Directional light streaks on the asphalt and contact under the shelf of the curb.
for(let i=0;i<15000;i++){
 let x=rand(-7,7),z=rand(-7,7);if(z<3.48&&x<4.21&&z> -4.933)continue;
 paint(R()<.54?'#0b193b44':'#b0b5d133',x,z,rand(.002,.022),rand(.002,.018))
}
for(let j=0;j<8;j++){
 let x=-5.48+j*1.107;spot(x,1.217,.88,1.38,'#ffd078',.36);
}
for(let [x,z,w,h] of [[-4.838,1.542,1.611,.974],[-2.611,1.338,.74,.48],[1.65,1.303,.952,.57],[2.63,-3.392,.793,1.65]])ao(x,z,w,h);
spot(-4.743,2.267,.986,1.126,'#fa2d4b',.473);
spot(-6.173,3.655,1.897,1.541,'#ffa560',.282);
for(let [x,z,dx,dz] of [[-1.57,3.48,4.92,.109],[4.273,-1.26,.158,4.38]])ao(x,z,dx,dz,.86);

box(0,-.33,0,14,.64,14,0x1b2341,1.4);box(0,-.625,0,13.82,.24,13.82,0x10142a,1.5);
box(0,-.51,0,13.98,.038,13.98,0x425477,.2);box(0,-.105,0,14.008,.145,14.008,0x364369,.8);
box(-1.94,.066,-.747,10.12,.132,8.38,0x627599);box(3.675,.066,-1.322,1.19,.132,7.236,0x627599);
let profile=[];
for(let i=0;i<=9;i++){let f=i/9;profile.push([3.11+1.16*(2*f-f*f),.065,3.46-1.17*f*f])}
for(let i=1;i<profile.length;i++){let a=profile[i-1],b=profile[i];let dx=b[0]-a[0],dz=b[2]-a[2];box((a[0]+b[0])/2,.064,(a[2]+b[2])/2,Math.hypot(dx,dz)+.015,.128,.114,0x7488a3,.44,0,[0,-Math.atan2(dz,dx),0])}
for(let x of [-4.88,-.36,3.89]){box(x,.005,3.654,.84,.011,.286,ink);for(let j=0;j<14;j++)box(x-.396+j*.061,.016,3.654,.023,.013,.277,0x586b90,0)}
for(let z of [-3.8,-.51,2.12]){box(4.441,.005,z,.277,.01,.77,ink);for(let j=0;j<13;j++)box(4.441,.016,z-.36+j*.06,.269,.018,.021,0x627590,0)}
// The pavement reprojects a second camera reflected in the street.
const refRT=new T.WebGLRenderTarget(1024,768,{minFilter:T.LinearFilter,depthBuffer:true});
const matRef=new T.Matrix4(),streetMap=tex(S);
const surfMat=new T.ShaderMaterial({uniforms:{wetness:wetSurface,reflection:{value:refRT.texture},hitRain:{value:new T.Vector4(0,0,-200,1)},pourRate:rainRate,paint:{value:streetMap},ref:{value:matRef},t:clock},
 vertexShader:`varying vec3 world;void main(){vec4 w=modelMatrix*vec4(position,1.);world=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`
 varying vec3 world;uniform vec4 hitRain;uniform float pourRate,wetness;uniform sampler2D reflection,paint;uniform mat4 ref;uniform float t;
 float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 float noise(vec2 p){vec2 f=fract(p);f=f*f*(3.-2.*f);vec2 i=floor(p);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec2 p=world.xz;vec3 base=texture2D(paint,vec2(.5)+p*vec2(1.,-1.)/14.).rgb;
 vec2 st=p*vec2(1.07,2.4);float grain=noise(st*72.);
 float body=noise(st*.82)*.63+noise(st*2.8)*.19+noise(st*6.8)*.11+noise(st*21.)*.07;
 float water=smoothstep(.437,.561,body);float rim=1.-smoothstep(.0,.016,abs(body-.5));
 vec2 wv=vec2(noise(st*vec2(6,18)+t*.59),noise(st*vec2(4,23)-t*.35))-.5;
 float rings=0.;float foam=0.;
 for(int i=0;i<2;i++){
 vec2 s=p*1.35+float(i)*4.43;vec2 id=floor(s);float f=hash(id+3.);float t0=t*(.66+f*.51)+hash(id)*9.;
 float age=fract(t0);vec2 cen=.34+.32*vec2(hash(id+floor(t0)),hash(id-floor(t0)+.4));float d=length(fract(s)-cen);
 float v=d-age*.348;float fade=(1.-age)*smoothstep(.0,.09,age);
 rings+=fade*(1.-smoothstep(.005,.018,abs(v))+.57*(1.-smoothstep(.003,.012,abs(v+.07))));
 wv+=fade*vec2(.5,1.)*sin(v*82.)*(1.-smoothstep(.0,.1,abs(v)));
 foam+=(1.-smoothstep(.0,.033,d))*(1.-smoothstep(.01,.16,age));}
 wv*=.28+.72*pourRate;rings*=pourRate;foam*=pourRate;
 float sinceTap=t-hitRain.z;
 if(sinceTap>0.&&sinceTap<1.44){
 vec2 radiusVec=p-hitRain.xy;float dist=length(radiusVec);
 float delta=dist-pow(sinceTap,.665)*hitRain.w*.786;
 wv+=(1.-smoothstep(.08,1.44,sinceTap))*(1.-smoothstep(.01,.172,abs(delta)))*sin(44.*delta)*radiusVec/max(dist,.001);
 }
 vec4 xy=ref*vec4(world.x,0.,world.z,1.);
 vec2 uv=xy.xy*.5+.5+wv*vec2(.012,.043)*(1.-water*.76)+vec2(.003,.016)*(grain-.5);
 vec4 image=texture2D(reflection,uv)*.46;
 for(int i=1;i<4;i++){vec2 duv=vec2(.0015,.011)*float(i)*(1.-.83*water);image+=.09*(texture2D(reflection,uv+duv)+texture2D(reflection,uv-duv));}
 vec3 reflected=image.rgb+vec3(.086,.158,.309)*(1.-image.a);
 float walk=step(.06,world.y);
 float strength=(.189+.493*water)*(1.-walk*.324)*(.39+.68*wetness);
 vec3 col=base*(.735+.253*grain)+(.018*rim+.034*(grain-.5));
 col=mix(col,reflected,strength*.76)+reflected*reflected*(.16+.104*water)*(.37+.72*wetness);
 col+=vec3(.62,.81,1.)*((.1+.22*water)*rings+.39*foam);
 gl_FragColor=vec4(col,1.);}
 `});
const pavement=new T.Group();scene.add(pavement);
function surf(geo,y){let o=new T.Mesh(geo,surfMat);o.rotation.x=-PI/2;o.position.y=y;pavement.add(o)}
surf(new T.PlaneGeometry(14,14),0);surf(sidewalk,.135);
const lights=new T.Group();scene.add(lights);
const haze=canvas(192,192);const grad=haze.createRadialGradient(96,96,0,96,96,95);
for(let [s,a] of [[0,1],[.09,.84],[.25,.46],[.5,.17],[.79,.038],[1,0]])grad.addColorStop(s,'rgba(255,255,255,'+a+')');
rect(haze,grad,0,0,192,192);const blob=tex(haze);
function glow(x,y,z,w,h,c,a){
 let mat=new T.SpriteMaterial({map:blob,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:a});
 mat.color.setRGB(...rgb(c));mat.color.convertSRGBToLinear();
 let o=new T.Sprite(mat);o.scale.set(w,h,1);o.position.set(x,y,z).applyMatrix4(local);lights.add(o);return o
}
const glass=[];
function pane(x,y,z,w,h,rotY=0,parent=scene){
 const m=new T.ShaderMaterial({uniforms:{t:clock,sz:{value:new T.Vector2(w,h)}},transparent:true,side:T.DoubleSide,depthWrite:false,
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform float t,pourRate;uniform sampler2D mist;uniform vec2 sz;varying vec2 v;
 float H(vec2 p){return fract(sin(dot(p,vec2(5.4263,38.9)))*4078.301);}
 void main(){vec2 p=v*sz;float id=floor(p.x*13.);float speed=H(vec2(id,2.));float age=fract(t*(.075+speed*.25)+H(vec2(id,1.)));
 float x=fract(p.x*13.)-.24-.49*speed-.03*sin(p.y*18.+id)-.08*sin(p.y*4.);
 float y=(v.y-1.12+age*1.54)*sz.y*13.;
 float drop=1.-smoothstep(.046,.175,length(vec2(x,y*.78)));
 float trail=(1.-smoothstep(.018,.072,abs(x)))*step(0.,y)*(1.-smoothstep(0.,6.,y));
 vec2 p2=p*23.;vec2 q=fract(p2)-.2-.54*vec2(H(floor(p2)),H(floor(p2)+2.7));float dew=(1.-smoothstep(.035,.21,length(q)))*step(.79,H(floor(p2)+6.3));
 float ray=fract(p.x*.55-p.y*.32+.3);float stripe=step(.75,ray)*step(ray,.85)+step(.877,ray)*step(ray,.9);
 float a=.049+.066*stripe+.079*v.y+.043*pourRate;
 float glint=1.-smoothstep(.01,.065,length(vec2(x+.042,y-.047)));
 float b=(drop*.193+.17*trail+.292*dew+glint*.763)*pourRate;
 gl_FragColor=vec4(mix(vec3(.36,.58,.82),vec3(.87,.98,1.),min(1.,b*6.)),(a+b)*texture2D(mist,v).a);}`});
 let mesh=new T.Mesh(quad,m);mesh.scale.set(w,h,1);mesh.position.set(x,y,z);mesh.rotation.y=rotY;parent.add(mesh);glass.push(mesh)
}
// Store shell, glass curtain walls and entry
box(bx,.148,bz,BW+.12,.14,BD+.11,0x47536b);
plane('floor',bx,.261,bz,BW-.09,BD-.094,floorRot);
box(bx,.223,bz,BW-.04,.06,BD-.06,0xffe4b4,.4,1);
for(let i=1;i<13;i++)box(left+i*.609,.256,bz,.01,.006,BD-.11,0xd9b791,0,1);
for(let i=1;i<9;i++)box(bx,.256,front-i*.634,BW-.08,.006,.01,0xeec896,0,1);
for(let j=0;j<4;j++){let z=.55-j*.59;for(let s of [-1,1])box(-1.21+.075*s,.264,z,.19,.006,.049,0xe7a954,0,1,[0,s*.52,0])}
box(bx,1.81,back,BW,3.28,.16,wall);
box(bx,1.78,back+.093,BW-.13,3.07,.038,0xffc987,.34,.8);
box(left,1.81,bz,.16,3.28,BD,wall);
box(left+.091,1.84,bz,.032,3.07,BD-.13,0xebae71,.4,.7);
box(right,1.76,-3.33,.17,3.2,2.73,wall);
box(right-.088,1.8,-3.33,.04,3.1,2.71,0xf4b272,.4,.74);
for(let [x1,x2] of [[left,-2.11],[-.31,right]]){
 const w=x2-x1,x=(x1+x2)/2;box(x,.351,front,w,.31,.147,0x7687a5);box(x,.534,front,w,.071,.18,ink);
 box(x,.592,front,w,.04,.15,0xc1a783,.4);
 pane(x,1.844,front,w,2.478);
 box(x,1.302,front+.018,w,.038,.014,0xffdc91,0,.89);
 box(x,1.258,front+.018,w,.023,.014,0x43bfae,0,.89)
}
box(right,.349,-.472,.156,.316,3.025,0x7487a5);box(right,.534,-.47,.19,.072,3.02,ink);
pane(right,1.836,-.474,3.022,2.52,PI/2);
box(right+.02,1.302,-.47,.014,.04,3.01,0xfeda92,0,.88);
box(right+.02,1.26,-.47,.014,.022,3.01,0x47b9ac,0,.88);
function frame(x,z,w=.088,d=.132){
 box(x,1.794,z,w,3.19,d,0x2a3447,1.1);box(x-w*.31,1.817,z+d/2+.003,.012,3.04,.01,0x8995ab,0)
}
for(let x of [left,-3.9,-2.11,-.31,1.311,right])frame(x,front,x===left||x===right?.202:.088);
for(let z of [-.443,-1.965])frame(right,z,.16,.1);
box(bx,2.862,front,BW,.067,.135,0x30384d);box(right,2.862,-.45,.125,.072,3.03,0x364258);
box(-1.21,2.793,front+.016,1.873,.38,.17,0x35465c);
plane('shop',-1.21,2.8,front+.105,1.66,.255);box(-1.21,2.576,front+.065,.214,.079,.19,0x1b273b);
box(-1.21,2.565,front+.169,.041,.02,.021,mint,0,1);
box(-1.21,.196,1.158,1.855,.077,.32,0xa9aaba);
box(-1.21,.156,1.729,2.126,.041,.836,0x124154);box(-1.21,.18,1.729,2.063,.021,.784,0x195867,.34,.6);
plane('doormat',-1.21,.194,1.73,2.033,.763,floorRot);
for(let [x,y,w,h,i] of [[-4.137,1.966,.348,.486,0],[-2.36,2.537,.271,.344,2],[2.206,2.212,.208,.386,4],[1.984,.854,.264,.393,1]]){
 plane('ads'+i,x,y,1.096,w,h)}
plane('ads3',2.455,2.2,-1.641,.453,.632,PI/2);
flush();
const doors=[];
for(let s of [-1,1]){
 let leaf=new T.Group();scene.add(leaf);
 for(let x of [-.433,.433])box(x,1.417,0,.043,2.37,.064,0x2d4256,.74);
 for(let y of [.294,2.562])box(0,y,0,.894,.077,.062,0x34445a);
 box(0,1.279,.007,.862,.117,.026,0x149486,.24,1);box(0,1.351,.01,.86,.016,.026,0xfff1af,0,1);
 plane('push',0,1.28,.024,.4,.105);
 box(-s*.368,1.164,.044,.047,.419,.056,0xbfcad1);pane(0,1.418,0,.844,2.245,0,leaf);flush(leaf);
 doors.push({leaf,s});leaf.position.set(-1.21+s*.45,0,1.159)
}
const canopyStart=lights.children.length;
// Store fascia with a continuous three-colour wrap
box(bx,3.301,bz+.13,BW+.96,.28,BD+.919,0x25324b,1.02);
box(bx,3.135,bz+.152,BW+.88,.066,BD+.8,0xffbe72,.4,.95);
box(bx,3.713,bz+.134,BW+.887,.83,BD+.887,0x1c2b4b,1);
const frontLip=front+.637;
for(let [y,h,c] of [[3.35,.08,0x17304c],[3.438,.114,0x14a596],[3.511,.035,0x4addb9],[3.742,.439,0xffedba],[3.985,.049,0xff8a51],[4.068,.119,0xf5443f]]){
 box(bx,y,bz+.159,BW+.968,h,BD+.954,c,.08,1,null,1)
}
const lipZ=front+.639;
for(let k=0;k<4;k++)at(bx,0,bz+.161,k*PI/2,()=>{
 const span=k%2?BD+.946:BW+.966,out=(k%2?BW+.968:BD+.959)/2;
 box(0,3.742,out,span,.471,.022,0xffedc0,.19,1,null,1);
 for(let j of [-1,1])box(span*.342*j,3.74,out+.015,.008,.467,.008,0xeab881,.08,.41);
 if(k===0){
 box(0,3.741,out+.024,5.563,.742,.056,0xffdf9b,.24,.93);
 plane('shopSign',0,3.742,out+.055,5.54,.742,0,1,0xffffff,1)
 }else if(k===1)plane('mini',.186,3.747,out+.018,2.343,.452,0,1,0xffefc3,1)
})
box(bx,4.173,bz+.14,BW+1.052,.107,BD+1.051,0x34496c,1);
for(let k=0;k<6;k++){let x=left+.46+k*1.405;box(x,3.111,1.443,.958,.052,.157,0xfffadb,0,1);glow(x,3.046,1.444,1.67,.835,0xffac4b,.461)}
for(let j=0;j<4;j++){let z=.819-j*1.266;box(2.668,3.113,z,.14,.043,.961,cream,0,1);glow(2.751,3.04,z,1.177,.8,0xffb051,.29)}
for(let i=0;i<7;i++)glow(left+.171+i*1.26,3.464,1.708,2.06,.727,0x18e6df,.292);
glow(bx,3.8,1.912,6.49,1.758,0xffb950,.194);
for(let x of [-4.29,-1.211,1.527])glow(x,1.939,1.427,3.77,3.83,0xff8a2c,.21);
for(let z of [.233,-1.247])glow(2.607,1.99,z,3.311,3.204,0xff9639,.216);
const canopyEnd=lights.children.length;
capPart();
// Interior joinery and product runs. Each aisle can be viewed end-on through the side glazing.
const ivory=0xffedc3, oak=0xba683c;
// Actual folded film, seaweed, sandwich cross-sections and stamped trays.
const triGeo=new T.BufferGeometry();
{
 let a=[[-.5,0,.5],[.5,0,.5],[0,1,.5],[-.5,0,-.5],[.5,0,-.5],[0,1,-.5]],v=[],uv=[];
 for(let [p,q,r] of [[0,1,2],[4,3,5],[3,0,2],[2,5,3],[4,2,1],[4,5,2],[0,3,4],[0,4,1]]){
 v.push(...a[p],...a[q],...a[r]);uv.push(0,0,1,0,.5,1)
 }
 triGeo.setAttribute('position',new T.Float32BufferAttribute(v,3));triGeo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));triGeo.computeVertexNormals();
}
function wedge(x,y,z,w,h,d,c){build(triGeo,x,y,z,w,h,d,c,0,.48)}
function onigiri(x,y,z,j){
 wedge(x,y,z,.222,.219,.121,0xffefce);wedge(x,y+.005,z+.008,.193,.197,.128,0x211e28);
 box(x,y+.061,z+.071,.141,.119,.009,0x242333,.3,.19);
 plane('riceFilm',x,y+.105,z+.077,.211,.229);plane('rice'+j,x,y+.083,z+.081,.099,.094);
 for(let s of [-1,1])rod([x+.113*s,y,z+.068],[x,y+.219,z+.068],.0038,0xfff9df,4);
 box(x,y+.22,z,.035,.019,.13,0xc34b2e,.18,.63);
}
function sandwich(x,y,z,i){
 wedge(x,y,z,.263,.205,.135,0xd7954c);wedge(x,y+.005,z+.013,.248,.19,.132,0xfff2cf);
 wedge(x,y+.024,z+.021,.202,.148,.127,0xfff9e5);
 let fruit=[0xe34330,0x84af39,0xffa727][i%3];
 for(let k=0;k<3;k++){
 let xx=x+(k-1)*.052,yy=y+.06+(k===1?.044:0);
 ell(xx,yy,z+.086,.028,.038,.007,fruit,1,[.01,0,(k-1)*.44],.7);
 for(let q=0;q<4;q++)ell(xx+rand(-.014,.014),yy+rand(-.016,.016),z+.093,.0027,.004,.003,i%3===1?ink:ivory,0,null,1)
 }
 plane('fruit'+i%3,x,y+.103,z+.098,.264,.209);
 for(let side of [-1,1])rod([x+side*.135,y+.007,z+.099],[x,y+.214,z+.099],.0021,0xffefdd,4);
 box(x,y+.011,z+.084,.233,.017,.008,0xf6c279,0,.91);
}
function lunch(x,y,z,w){
 box(x,y+.033,z,w,.063,.226,0x422438,.38,.23);box(x,y+.068,z,w+.01,.022,.233,0xa54931,.19,.5);
 box(x-w*.207,y+.086,z,w*.47,.034,.194,0xfff2d8,.12,.86);ell(x-w*.2,y+.11,z,.021,.011,.021,0xc32b1b);
 for(let i=0;i<5;i++)ell(x+w*(.127+i%2*.19),y+.085,z+(i-2)*.036,w*.142,.036,.047,[0x547829,0xfa9c36,0xb44922,0xb96a31,0xfeba52][i]);

 // Lids, strips of nori, tamagoyaki and a tail of shrimp on the lunch tray.
 for(let j=0;j<5;j++)ell(x-w*.23+.022*Math.sin(3*j),y+.108,z+(j-2)*.031,.018,.008,.008,0xfff9c9);
 for(let j=0;j<3;j++)box(x+w*.298,y+.121,z+.073-j*.034,w*.152,.033,.028,0xfebb39,.07,.86);
 curve([[x+.023,y+.12,z],[x+.042,y+.137,z-.055],[x+.095,y+.133,z-.086]],.019,0xe6782e,6,5);
 for(let s of [-1,1]){
  rod([x+.08,y+.132,z-.079],[x+.113,y+.157,z-.078+s*.018],.01,0xff6226,5,.003);
  rod([x+s*w*.5,y+.143,z-.119],[x+s*w*.5,y+.143,z+.116],.004,0xfff7db,4)
 }
 rod([x-w*.5,y+.141,z+.118],[x+w*.5,y+.141,z+.118],.0048,0xf9fad5,4);
 plane('fishpack',x,y+.157,z,.146,.067,floorRot);


 box(x+w*.312,y+.103,z,.047,.016,.212,0xffe1a4,0,.82)
}
function snack(x,y,z,w,h,type,index,row){
 let idx=(Math.floor(index/2)+row*3+(x> -2?1:0)+(z< -2?4:0))%12,c=packs[idx];
 if(type===1){lunch(x,y,z,w)}
 else if(type===3){
 let tea=row%2===0,r=w*(tea?.375:.436);
 if(tea){
 cyl(x,y+.093,z,r,.178,c,9,r,null,.55);cyl(x,y+.191,z,r,.035,0xdcd3ae,9,r*.5);
 cyl(x,y+.224,z,r*.51,.038,0xeaf5de,8,r*.51,null,.8)
 }else{cyl(x,y+h*.5,z,r,h,c,9,r,null,.72);cyl(x,y+h,z,r,.013,silver,8,r,null,.8)}
 plane('soda'+idx%9,x,y+.098,z+r,w*.71,.137);
 }else if(row===1){
 cyl(x,y+.078,z,w*.333,.157,ivory,9,w*.504,null,.72);cyl(x,y+.164,z,w*.536,.014,c,9,w*.536,null,.84);plane('ramenTop',x,y+.172,z,w,w,floorRot);plane('soup',x,y+.085,z+w*.465,w*.815,.085)
 }else if(row===2||row===4){
 box(x,y+.106,z,w,.209,.12,idx%2?0xffebbf:0xeaeedd,.27,.65);
 build(triGeo,x,y+.21,z,w,.056,.12,c,0,.56);
 box(x,y+.266,z,.015,.02,.123,cream,.21,.67);plane('soda'+(idx%2===0?5:idx%9),x,y+.105,z+.061,w*.954,.183)
 }else{
 box(x,y+h*.5,z,w*.96,h,.094,c,.23,.42,[.1,0,0]);plane('pk'+idx,x,y+h*.5,z+.057,w,h,[.1,0,0]);
 box(x,y+h,z,.99*w,.012,.061,c,.26,.81)
 }
}
function shelf(x,z,w,count,type,sgn=0){
 const spacing=.319,base=.446,h=count*spacing+.177;
 box(x,.25+h*.5,z-.168,w,h,.07,0x865037,.36,.49);
 box(x,.349,z,w+.021,.192,.478,0xae643a,.48,.68);
 for(let s of [-1,1]){
 box(x+s*w*.5,.25+h*.5,z,.041,h,.444,ivory,.45,.73);
 box(x+s*w*.5,.25+h*.5,z+.222,.048,h,.029,0xba8756,.31,.61)
 }
 for(let j=0;j<count;j++){
 let y=base+j*spacing;box(x,y,z,w,.036,.458,0xe0b885,.38,.76);box(x,y,z+.228,w,.053,.023,0xd68541,.3,.85);
 let t=type===1?1:type===2?3:0;
 let num=Math.floor(w/(t===1?.318:t===3?.143:.18));
 for(let k=0;k<num;k++){
 let xx=x-w/2+(k+.5)*w/num;
 if(k!==2||j%3!==0){
 snack(xx,y+.023,z+.089,w/num*.86,rand(.188,.245),t,k,j);
 if(t!==1)box(xx,y+.115,z-.06,w/num*.85,.172,.106,packs[(Math.floor(k/2)+j*3)%12],.17,.57)
 }
 if(k%2===0)plane('ticket'+((k/2+j*4+type)%8),xx,y,z+.242,.121,.042)
 }
 }
 if(sgn){box(x,h+.385,z,w,.264,.255,0xffd996,.39,1);plane(sgn,x,h+.385,z+.131,w-.021,.244,0,1,0xffe9ac)}
}
function displayCase(){
 const x=-3.353,w=1.922,z=.459;
 box(x,.392,z,w,.28,.529,0x915339,.59);
 box(x,.976,z-.24,w,1.22,.046,0x693d36,.65,.6);
 for(let j=0;j<3;j++){
 let y=.546+.338*j;
 box(x,y,z,w,.065,.48,0xffd697,.36,.85);box(x,y+.021,z+.249,w,.056,.036,0xce7140,.32,.88);
 box(x,y-.045,z+.171,w,.024,.058,0xfff7d8,.15,1);
 for(let i=0;i<[4,6,7][j];i++){
 const xx=x-w*.5+(i+.5)*w/[4,6,7][j];
 if(j===2&&i!==5)onigiri(xx,y+.04,z+.124,i%6);
 if(j===1&&i!==4)sandwich(xx,y+.04,z+.117,i);
 if(!j&&(i!==2))lunch(xx,y+.047,z+.097,.401);
 plane('ticket'+(!j?8+i%3:j===1?11+i%3:(4+i)%8),xx,y+.02,z+.269,.139,.049);
 if(j)box(xx+w/[4,6,7][j]*.5,y+.072,z+.05,.009,.081,.343,0xefdfc1,.13,.72)
 }
 }
 for(let s of [-1,1])box(x+s*w*.5,.983,z,.045,1.135,.492,0xd5a26c,.52);
 box(x,1.581,z,w+.04,.119,.491,0xfcc674,.54,.92);
 plane('food',x,1.581,z+.25,1.036,.116);box(x,1.51,z+.153,w,.018,.152,0xfffce3,.23,1);
 glow(-3.26,1.447,.85,1.754,.814,0xffb04f,.174);
 actor(()=>plane('sale',-2.647,.618,.772,.208,.119),o=>{o.visible=hour>=23&&hour<28});
}
for(let x of [-4.772,-3.611,-2.45,-1.289,-.128]){
 box(x,1.491,-4.164,1.144,2.469,.742,0x647e90,.72);
 box(x,1.407,-3.779,1.106,2.026,.065,0x294257,.55);
 for(let j=0;j<2;j++){let xx=x+(j-.5)*.526;plane('chill'+Math.round((x+4.772)/1.161),xx,1.409,-3.738,.498,1.935);
 box(xx+.189,1.295,-3.71,.029,.489,.04,0xb3bec0,.36)}
 plane('sheetMetal',x,2.731,-4.164,1.118,.708,floorRot);plane('drinkhead'+Math.round((x+4.772)/1.161),x,2.576,-3.781,1.126,.277);box(x,2.396,-3.672,1.012,.048,.095,0xfffce9,.17,1)
}
box(1.46,1.403,-4.505,1.155,2.339,.13,0x855533);
box(1.46,1.37,-4.411,1.075,2.265,.08,0xda985f);box(1.465,1.834,-4.351,.657,.442,.04,0x784f39);
box(1.861,1.275,-4.322,.184,.044,.094,steel);plane('exit',1.46,2.755,-4.411,.747,.263);
shelf(-3.412,-2.662,2.581,4,0,'food');shelf(-.287,-2.552,2.216,5,2,'beer');
shelf(-3.439,-1.078,2.548,4,0);shelf(-.359,-1.067,2.22,4,0);
at(-5.202,0,-1.471,PI/2,()=>shelf(0,0,2.509,6,2,'beer'));
displayCase();
box(-4.936,.749,.211,.795,.958,.827,0xcaedee);box(-4.936,1.232,.211,.72,.05,.801,0x669abb);
plane('ice',-4.936,.932,.628,.76,.231);
at(1.851,0,-1.44,PI/2,()=>shelf(0,0,.869,3,0));
at(1.872,0,-.516,PI/2,()=>{
 box(0,.745,0,.829,.982,.45,0xc69a6b);
 for(let j=0;j<3;j++){for(let i=0;i<4;i++){let z=.36-.147*j,x=(i-1.5)*.198;
 box(x,.852+j*.266,z,.186,.301,.058,ivory,.24,.85);plane('book'+(j*3+i)%6,x,.852+j*.266,z+.035,.18,.295)}
 box(0,.72+j*.266,.411-.147*j,.864,.064,.056,ivory,.31,.8)}
});
// Service island
box(.968,.698,.394,2.242,.913,.636,0x9a583e,.7,.51);
for(let i=0;i<16;i++)box(-.08+i*.14,.735,.73,.138,.812,.039,[0xcd844b,0xefac62,0xf0a15f,0xe49651][i%4],.42,.62);
box(.974,1.162,.393,2.273,.104,.791,0xffdb99,.59,.87);
box(.974,1.086,.763,2.223,.046,.037,0xff9b36,.19,1);
plane('mini',.927,.785,.754,.966,.19,0,1,0xffe5af);
box(.142,1.267,.404,.467,.103,.428,0x352e3e);
box(.133,1.468,.392,.381,.278,.136,0x41364a,.51,.21,[-.17,0,0]);plane('register',.133,1.482,.467,.331,.224,[-.17,0,0]);
box(.144,1.332,.657,.329,.045,.153,0x282836);
for(let i=0;i<6;i++)for(let j=0;j<3;j++)box(.011+i*.052,1.36,.612+j*.05,.04,.014,.034,i===5?0xf78640:0xa9a6a4,.07);
box(.44,1.317,.349,.187,.196,.214,0x3b3741,.51);box(.44,1.422,.343,.143,.016,.029,ink,.18);

box(.44,1.236,.66,.181,.031,.219,0xff8242,.37,.71);
for(let i=0;i<3;i++)cyl(.4+i*.041,1.263,.648,.033,.014,i%2?silver:lemon);
rod([-.093,1.221,.56],[-.124,1.407,.568],.024,ink);box(-.122,1.43,.551,.081,.068,.157,0x30324c,.26,0,[.26,0,0]);
// The lip of the pickup shelf cantilevers over the shop sign.
box(.761,1.192,.859,.844,.064,.244,0xab693f,.46,.69);
box(.761,1.217,.859,.836,.022,.239,0xffdb9a,.2,.78);
cyl(.652,1.233,.881,.115,.009,0x573a3c,25,.115,null,.47);
for(let x of [.435,1.096])rod([x,1.03,.756],[x,1.158,.918],.013,0x484856);

// Six cells of broth, simmering daikon, eggs, konnyaku and chikuwa.
box(.914,1.333,.467,.681,.232,.524,0xac8562,.67,.6);plane('oden',.913,1.34,.734,.447,.154);
box(.914,1.46,.467,.719,.041,.551,0xf9be52,.18,.94);
for(let i=0;i<4;i++)box(.56+i*.236,1.493,.464,.016,.094,.573,0xe9ce9d,.12,.49);
for(let j=0;j<3;j++)box(.913,1.493,.19+j*.274,.731,.094,.018,0xffecd1,.12,.6);
for(let i=0;i<6;i++){
 const x=.679+i%3*.236,z=.318+Math.floor(i/3)*.272;
 if(i===0||i===5){cyl(x,1.517,z,.092,.078,0xffde87,18,.091,null,.86);cyl(x,1.559,z,.067,.008,0xffe797,18)}
 else if(i===1||i===3)ell(x,1.525,z,.079,.074,.112,0xffe9c0,1,[0,.64,0],.74);
 else for(let j=0;j<2;j++){let xx=x+(j-.5)*.098;cyl(xx,1.539,z,.046,.18,0xde8842,10,.047,[1.16,0,0],.71);cyl(xx,1.576,z+.084,.032,.008,0x835132,10,.032,[1.16,0,0])}
}
for(let s of [-1,1])rod([1.291,1.486,.213],[1.291+s*.039,1.564,.709],.009,0xe8daba);
box(1.369,1.368,.583,.106,.259,.131,0x7f4633);
for(let i=0;i<11;i++)rod([1.369+rand(-.04,.04),1.416,rand(.52,.63)],[1.369+rand(-.055,.055),rand(1.586,1.674),rand(.51,.655)],.008,0xffda87,4);
for(let i=0;i<6;i++){
 const x=.596+i*.065;
 box(x,1.298,.758,.019,.03,.01,0xe5b984,.1)
}
cyl(1.488,2.012,.789,.051,.023,0x423438,16,.051,[PI/2,0,0]);
cyl(1.488,2.012,.806,.042,.012,0xfceaba,16,.042,[PI/2,0,0]);
rod([1.488,2.012,.818],[1.463,2.035,.818],.0035,0xa22023);

// Coffee brewer with exposed portafilter, branded paper cups and drip tray
box(1.749,1.689,.39,.596,.952,.51,0x342d35);box(1.749,1.61,.675,.497,.58,.123,0x161729,.48);
box(1.749,1.999,.653,.617,.307,.243,0x5b3731,.64);plane('cafe',1.749,2.014,.783,.562,.142);
for(let x of [1.63,1.875]){
 cyl(x,1.764,.781,.053,.125,0xad8a74);
 box(x,1.851,.777,.146,.049,.054,mint,.18,.94);
}
cyl(1.863,1.424,.795,.077,.181,0x603630,14,.095);plane('cupBrand',1.863,1.433,.885,.134,.103);
cyl(1.863,1.518,.795,.099,.014,0xffecc5,14);cyl(1.863,1.526,.795,.084,.01,0x522d1e,14);
for(let i=0;i<6;i++)cyl(2.147,1.357+i*.04,.601,.066,.106,0xffdcab,10,.084);
box(1.748,1.281,.725,.585,.088,.336,0x776351);
for(let i=0;i<10;i++)box(1.508+i*.052,1.33,.742,.023,.018,.257,0xbdb4ae,.09);
box(.173,2.452,-.026,.642,.288,.116,ivory);plane('pay',.173,2.455,.037,.624,.274);
for(let s of [-1,1])cyl(.173+s*.225,2.788,-.026,.011,.411,0x676562);
plane('menu',-2.28,2.532,-1.159,1.935,.421);
for(let x of [.747,1.964]){
 cyl(x,2.944,.439,.015,.384,0x37263a);
 cyl(x,2.721,.439,.191,.164,0x814632,16,.048);
 cyl(x,2.631,.439,.163,.02,0xffeaad,16,.163,null,1);
 ell(x,2.614,.439,.078,.061,.078,0xfff4c4,1,null,1);glow(x,2.538,.491,.996,1.209,0xffb23a,.52)
}
// Steel pot and individual compartments
plane('basin',.914,1.342,.731,.682,.22);
box(.912,1.454,.729,.702,.018,.014,0xf7d7a4,.1,.49);
for(let i=0;i<3;i++)for(let k=0;k<2;k++){
 const x=.679+i*.236,z=.328+k*.274;
 plane('broth',x,1.484,z,.218,.254,floorRot);
 box(x,1.492,z+.126,.219,.036,.012,0x856855,.13,.46);
}
for(let i=0;i<4;i++){
 const x=.56+i*.236;
 box(x,1.519,.464,.016,.04,.535,0x896d5a,.16,.35);
 box(x,1.54,.464,.017,.006,.536,0xffebaf,.03,.7);
}
for(let j=0;j<3;j++){
 const z=.19+j*.274;
 box(.913,1.518,z,.71,.048,.019,0xae8866,.16,.41);
 box(.913,1.543,z,.71,.006,.02,0xffdb97,.14,.6)
}
for(let i=0;i<3;i++)cyl(.672,1.564,.318,.083,.0015,0xf7c365,24,.083,[0,0,(i-1)*.091]);
for(let j=0;j<2;j++){
 const x=1.63+j*.245;
 cyl(x,1.719,.781,.033,.049,0x3a2b24,14);
 cyl(x,1.807,.781,.06,.014,0x3f3836,16);cyl(x,1.792,.781,.057,.01,0xe2d6cb,14);
 cyl(x,1.844,.81,.016,.008,0x14767b,8,.016,[PI/2,0,0]);
}
box(1.749,2.215,.39,.444,.133,.368,0x241f24,.26);box(1.749,2.29,.39,.468,.021,.385,0x171621,.3);
plane('beans',1.749,2.217,.576,.425,.127);
plane('regPrice',1.75,1.901,.777,.161,.046);
for(let k=0;k<6;k++){
 cyl(2.147,1.412+k*.04,.601,.085,.01,0x9a714c,16,.083);
 cyl(2.147,1.418+k*.04,.601,.086,.009,0xffebb9,16,.084)
}
cyl(2.147,1.625,.601,.071,.005,0x714832,16);
for(let x of [1.47,2.023]){
 box(x,1.599,.722,.029,.535,.031,0x816455,.14,.33);box(x-.005,1.599,.741,.007,.535,.007,0xffdeb3,.13,.55);
 for(let y of [1.369,1.849])cyl(x,y,.754,.009,.018,0x34231e,8,.009,[PI/2,0,0])
}
box(.913,1.933,-.167,.824,.202,.046,0x4b271e,.31);plane('menuHot',.913,1.948,-.136,.789,.159);
for(let x of [.612,1.209])cyl(x,2.553,-.167,.006,1.048,0x67646c,6);
plane('staff',1.496,1.526,-4.354,.581,.155);

flush();
for(let i=0;i<4;i++)for(let j=0;j<3;j++){
 box(-4.38+i*1.916,3.076,-3.756+j*1.86,1.449,.094,.248,0xfffee3,.26,1)
}
capPart();

// Shallow parapet, wet seam roof, air conditioning plant, ducts and inspection covers.
const rz=bz+.14;
box(bx,4.238,rz,8.799,.055,6.673,0x243455,1.1);
for(let i=0;i<16;i++){
 let x=-5.781+i*.531;
 box(x,4.275,rz,.526,.053,6.44,pick([0x2c4062,0x304569,0x304464,0x324869]),.21);
 box(x+.26,4.312,rz,.033,.06,6.44,0x1f2f4a,.24);
 box(x+.26,4.348,rz,.032,.012,6.44,0x647a96,0)
}
for(let s of [-1,1]){
 box(bx,4.306,rz+3.31*s,8.86,.216,.114,0x223053);
 box(bx,4.424,rz+3.31*s,8.936,.056,.177,0x506b8c);
 box(bx+s*4.34,4.309,rz,.162,.208,6.57,0x273654);
 box(bx+s*4.34,4.425,rz,.186,.057,6.532,0x556e8b)
}
plane('roofWet',-1.794,4.303,rz,8.497,6.44,floorRot);
function ac(x,y,z,w=1){
 for(let k=0;k<4;k++)for(let m of [-1,1])cyl(x+(k-1.5)*.382,y+.861*w,z+.26*m,.019,.022,steel,7);
 for(let k of [-1,1]){
 box(x+.59*k,y+.483*w,z+.308*w,.018,.631*w,.019,0xabc3d9,.26);
 box(x+.523*k,y+.718*w,z+.321*w,.032,.037,.022,0x253553,.28);
 }

 box(x,y+.422*w,z,w*1.22,.769*w,.584*w,0x657e9a,.91);
 box(x,y+.824*w,z,w*1.267,.053*w,.612*w,0x889bb5,.62);
 for(let u of [-1,1])box(x+.421*u*w,y+.062*w,z,.118*w,.118*w,.717*w,0x293651);
 plane('fan',x-.143*w,y+.433*w,z+.302*w,.67*w,.67*w);
 for(let j=0;j<10;j++)box(x+.398*w,y+(.164+j*.048)*w,z+.294*w,.274*w,.016*w,.026*w,0x374967,0);
 box(x+.376*w,y+.702*w,z+.299*w,.193*w,.067*w,.019*w,0x195893,.12);
 for(let j=0;j<5;j++)box(x+.613*w,y+.44*w,z-.186*w+j*.074*w,.02*w,.515*w,.029*w,0x42526b,.14)
}
for(let x of [-4.36,-2.85]){
 box(x,4.367,-3.514,1.437,.116,1.328,0x16233b);
 ac(x,4.398,-3.681,1.129);
 for(let k=0;k<2;k++)curve([[x+.25,4.63,-3.964],[x+.347,4.399,-4.401],[x+1.015,4.384,-4.403+k*.1]],.042,0x70839c,8)
}
for(let k=0;k<2;k++){
 let z=-4.432+k*.135;
 path([[-3.231,4.392,z],[.762+k*.134,4.392,z],[.762+k*.134,4.392,-1.732],[1.935,4.392,-1.732]],.045,0x748aad)
}
for(let j=0;j<5;j++)box(-2.52+j*.71,4.421,-4.36,.072,.095,.359,0x293958,.43);
for(let z of [-3.905,-3.06,-2.362])box(.834,4.418,z,.34,.082,.065,ink,.23);
for(let [x,z] of [[1.976,-1.713],[1.976,-2.768]]){
 cyl(x,4.481,z,.208,.36,0x4d617d);cyl(x,4.651,z,.257,.093,0x253552);cyl(x,4.755,z,.321,.127,0x6d819e,16,.29);
 cyl(x,4.825,z,.222,.024,0x667e9c)
}
box(-4.192,4.368,-.283,1.546,.134,.945,0x15203a);
box(-4.192,4.452,-.283,1.419,.076,.834,0x536989);box(-4.192,4.498,-.283,1.261,.028,.717,0x273c5b);
for(let j=0;j<7;j++)box(-4.192,4.532,-.576+j*.105,1.223,.043,.054,0x6d819a,.22);
capPart();
for(let x of [-5.576,2.547]){
 for(let z of [-4.698]){
 cyl(x,1.682,z,.066,3.107,0x344564);for(let y of [.34,1.58,2.96])cyl(x,y,z,.081,.084,silver);
 }
}
// Bottle vending machine, change slot, price keys and bottle return
function vendor(){
 const x=-4.852,z=1.517;
 ao(x,1.728,1.211,.897,.9);
 at(x,.134,z,0,()=>{
 for(let s of [-1,1])box(.404*s,.104,0,.212,.208,.806,0x162243);
 box(0,1.179,0,1.222,2.125,.763,0xb52a49,1.48);
 box(0,1.172,.359,1.16,2.043,.145,0xf14049,1,.71);
 box(0,1.595,.44,1.087,1.148,.053,0x173356,.78);
 box(0,1.597,.478,1.035,1.088,.046,0xb5f3ff,.56,1);
 for(let j=0;j<3;j++){
 let y=1.159+j*.349;box(0,y+.271,.517,1.004,.026,.073,0xffffff,0,1);
 box(0,y-.022,.538,1.035,.077,.127,0x2278b4,.18,1);
 for(let i=0;i<8;i++){
 let xx=(i-3.5)*.125,c=[6,4,1,8,2,7,3,0,5][(i+3*j)%9];
 box(xx,y-.023,.606,.083,.029,.016,j===0?lemon:0x93fafa,0,1);
 let h=j===1?.15:.189;cyl(xx,y+.023+h*.49,.547,.05,h,palette[c],9,.047,null,.92);
 plane((i===4&&j===1)?'moon':'soda'+c,xx,y+.023+h*.49,.599,.086,h*.91);
 cyl(xx,y+h+.036,.547,.029,.032,ivory,8,.029,null,1)
 }}
 box(.303,.757,.457,.402,.387,.105,0x263453,.74);
 box(.295,.823,.516,.267,.066,.017,0x55dec8,.27,1);
 box(.253,.687,.534,.171,.02,.037,0xfc7148,.12,1);
 cyl(.425,.69,.522,.045,.061,0xc3c2bf,10,.045,[PI/2,0,0]);
 plane('vend',-.316,.765,.436,.355,.138);plane('moon',-.013,.764,.438,.224,.224);
 plane('ads1',.613,1.413,0,.621,.895,PI/2);
 box(0,.352,.448,.913,.337,.113,0x4a243a);box(0,.355,.516,.803,.228,.037,0x111734,.51);
 box(0,.422,.535,.773,.075,.049,0x636286,.38);
 glow(0,1.626,.794,2.226,2.09,0x53cdff,.293);
 glow(0,2.161,.604,1.56,.354,0x62dcff,.56)
 })
}
vendor();
// Umbrella rack
at(-2.649,.136,1.455,0,()=>{
 ao(-2.649,1.477,.711,.524);
 box(0,.065,0,.737,.113,.366,0x374d6c);
 for(let s of [-1,1])for(let h of [-1,1])cyl(s*.33,.335,h*.149,.02,.637,silver,7);
 for(let s of [-1,1])box(0,.589,s*.151,.699,.06,.042,0x93b6cc,.22);
 for(let i=0;i<4;i++){
 if(i===2)continue;
 let x=-.268+i*.177,c=[0xf25944,0x3b4d8b,0x9bcace,0xf2b44f][i],h=rand(.931,1.113);
 cyl(x,.493,0,.023,.71,c,8,.089);cyl(x,.83,0,.09,.053,c,8,.037);
 for(let j=0;j<7;j++){
 const a=tau*j/7;
 rod([x+Math.cos(a)*.025,.158,Math.sin(a)*.025],[x+Math.cos(a)*.089,.842,Math.sin(a)*.089],.004,0x423047,4);
 }
 cyl(x,.574,0,.073,.046,0x363141);box(x+.012,.579,.076,.072,.029,.01,0xeecab2,.02);
 cyl(x,.128,0,.017,.064,silver,7);
 rod([x,.823,0],[x,h,0],.016,ink);hoop(x+.048,h,0,.048,.015,ink,null,PI,10)
 }
});
function litter(x,z,type,angle=0){
 ao(x,z,.58,.484);
 at(x,.14,z,angle,()=>{
 box(0,.423,0,.505,.833,.473,0x99aebe);
 box(0,.904,0,.533,.195,.508,type?0x295379:0x374765);
 box(0,.909,.254,.361,.099,.036,ink,.32);
 box(0,1.015,0,.524,.059,.526,0x748fa8,.66);
 plane(type?'bin1':'bin2',0,.638,.247,.42,.16)
 })
}
litter(2.873,-2.464,true,PI/2);litter(2.873,-3.056,false,PI/2);
at(2.564,1.816,-3.198,PI/2,()=>{
 box(0,0,0,1.926,1.349,.14,0x272b45,1.17);
 box(0,0,.085,1.801,1.208,.052,0xb48363);
 plane('tramPoster',-.282,0,.122,1.103,1.163);
 plane('inspection',.612,-.402,.129,.31,.314);
 for(let u of [-.734,.182,.787,.35])cyl(u,.5,.139,.032,.021,0xeb5036,8,.031,[PI/2,0,0]);
 box(0,.713,0,2.027,.082,.344,0x304566);
 box(0,.654,.183,1.71,.039,.053,0xffe0aa,.21,1);
 glow(0,.32,.249,1.767,1.611,0xf68c3a,.377)
});
// The service alley
at(.293,0,-4.818,PI,()=>{
 box(0,1.3,0,1.187,2.51,.129,0x202c46);box(0,1.278,.073,1.076,2.412,.087,0x4e6281);
 box(0,1.852,.127,.657,.467,.061,0x1e293f);box(0,1.85,.16,.594,.41,.024,0xffca76,.35,1);
 box(.336,1.266,.181,.202,.042,.09,silver);box(0,.106,.304,1.401,.212,.578,0x455374);
 box(0,2.714,.21,1.666,.089,.696,0x374c66);box(0,2.646,.412,1.12,.08,.153,cream,.24,1);
 glow(0,2.554,.486,2.255,1.176,0xffc664,.53)
});
spot(.343,-5.631,1.46,1.28,'#e4a058',.56);
at(-3.549,.17,-4.819,PI,()=>{
 for(let i=0;i<2;i++){
 box(i*1.611,1.928,0,1.326,.978,.129,ink);box(i*1.611,1.928,.065,1.215,.852,.056,0xfec47f,.45,1);
 for(let j=0;j<8;j++)box(i*1.611,1.574+j*.109,.146,1.266,.046,.045,0x455579,.17);
 }
 box(-1.679,1.27,.093,.58,.78,.286,0x435574);box(-1.679,1.27,.248,.51,.71,.045,0x657b98);
 cyl(-1.679,1.844,.08,.031,2.834,silver,8)
});
for(let z of [-.191,-1.778,-3.356])at(-5.956,.165,z,-PI/2,()=>ac(0,0,0,1.061));
for(let y of [1.41,1.574,2.72])rod([-5.63,y,.783],[-5.63,y,-4.584],.048,0x354460);
for(let z of [-3.79,-2.751,-1.611,-.503,.47])box(-5.691,1.511,z,.06,.408,.043,ink,.31);
for(let z of [-2.787,-.608])plane('ads7',-5.594,2.159,z,.583,.884,-PI/2);
flush();
// Step-through town bicycle. Wire basket, lamp, fenders, spokes, chain and kickstand.
function bicycle(x,z,angle){
 ao(x,z,.571,1.361,.86);
 at(x,.148,z,angle,()=>{
 const steelBlue=0x64849d,pearl=0xf5d9ac,frame=0x48c5bb;
 for(let s of [-1,1]){
 let x=.608*s;
 hoop(x,.362,0,.335,.031,0x111425,null,tau,42);hoop(x,.362,0,.301,.012,0xb3c6d5,null,tau,40);
 hoop(x,.362,0,.385,.015,pearl,[0,0,s>0?.395:.05],2.695,27);
 for(let j=0;j<16;j++)rod([x,.362,j%2?.033:-.033],[x+Math.cos(j*PI/8)*.305,.362+Math.sin(j*PI/8)*.305,0],.0048,0xa3bfd2,4);
 cyl(x,.362,0,.035,.146,steelBlue,9,.035,[PI/2,0,0])
 }
 for(let s of [-1,1]){
 path([[-.608,.362,.057*s],[-.271,.866,.025*s],[-.115,.329,0],[-.608,.362,.057*s]],.019,frame);
 curve([[.608,.362,s*.055],[.542,.475,.055*s],[.433,.821,.028*s]],.025,frame,7)
 }
 path([[-.104,.331,0],[-.315,1.01,0]],.027,pearl);
 curve([[-.117,.336,0],[.176,.473,0],[.425,.856,0]],.033,frame,9);
 curve([[-.169,.496,0],[.141,.578,0],[.391,.927,0]],.018,frame,9);
 path([[.49,.663,0],[.368,1.058,0],[.308,1.14,0]],.023,pearl);
 ell(-.302,1.021,0,.179,.054,.107,0x542d33,1);
 hoop(-.115,.328,.081,.102,.012,ink);cyl(-.115,.328,.075,.093,.026,steelBlue,12,.093,[PI/2,0,0]);
 path([[-.616,.414,.081],[-.104,.426,.081],[-.104,.229,.081],[-.629,.315,.081]],.011,0x304058);
 for(let s of [-1,1]){rod([-.115,.328,s*.104],[-.166,.328+s*.129,s*.127],.012,silver);box(-.166,.328+s*.129,s*.167,.085,.022,.098,ink)}
 rod([-.472,.316,.068],[-.528,0,.202],.013,ink);
 box(-.639,.767,0,.5,.027,.221,steelBlue);box(-.89,.747,0,.069,.069,.107,red,.25,.95);
 for(let s of [-1,1])rod([-.794,.748,s*.091],[-.608,.362,s*.077],.012,silver);
 for(let k=0;k<4;k++){
 const a=.129+.016*k,y=.855+k*.076;
 path([[.671-a,y,-a],[.671+a,y,-a],[.671+a,y,a],[.671-a,y,a],[.671-a,y,-a]],k===3?.014:.008,0x2e3b55,5)
 }
 for(let s of [-1,1])for(let j=-2;j<=2;j++){
 rod([.671+.129*s,.855,.061*j],[.671+.18*s,1.083,.088*j],.008,0x34425a,4);
 rod([.671+.061*j,.855,.129*s],[.671+.088*j,1.083,.18*s],.008,0x34425a,4)
 }
 ell(.851,.811,0,.044,.047,.047,0xffdb88,1)
 })
}
bicycle(3.08,-.283,PI/2-.223);
// Freestanding convenience store light box
at(-5.87,.13,2.525,.342,()=>{
 box(0,.113,0,.542,.226,.522,0x30405b);cyl(0,2.121,0,.106,4.185,0x7284a2,14,.093);
 for(let h of [.248,.39,2.152,3.337,3.884])cyl(0,h,0,.121,.065,0x273958);
 box(0,4.561,0,1.534,1.761,.369,0x243653,1.08);
 box(0,4.561,0,1.457,1.679,.389,0xffffdf,.31,1);
 plane('pylon',0,4.561,.199,1.44,1.662,0,1,0xffffff,1);plane('pylon',0,4.561,-.199,1.44,1.662,PI);
 box(0,3.331,0,1.482,.48,.233,0x1b2d47,.92);box(0,3.331,0,1.397,.422,.254,0x25679d,.19,.83);
 plane('bikes',-.391,3.331,.139,.393,.398);plane('road',.215,3.339,.14,.872,.243);
 glow(0,4.694,.386,3.614,3.546,0xffcd76,.201)
});
ao(-5.87,2.525,.55,.49);ao(3.968,-4.627,.505,.411);
function guard(x,z,ang,length){
 at(x,.139,z,ang,()=>{
 let a=length/2-.148;
 for(let s of [-1,1]){
 cyl(s*(a+.12),.426,0,.049,.837,0xacc2cf);cyl(s*(a+.12),.074,0,.08,.139,0x465b76);cyl(s*(a+.12),.739,0,.055,.152,0xff9638);
 }
 curve([[-a-.12,.838,0],[-a-.073,.922,0],[-a,.971,0],[a,.971,0],[a+.073,.922,0],[a+.12,.838,0]],.049,0xd1d8db,24);
 rod([-a-.109,.452,0],[a+.119,.452,0],.035,0x91a7bf);
 for(let p=-a+.25;p<a;p+=.57)rod([p,.456,0],[p,.973,0],.023,0x90a8c0);
 for(let p of [-a+.223,a-.223])rod([p-.08,.97,0],[p+.08,.97,0],.051,0xff982a)
 })
}
guard(-4.513,3.214,0,1.956);guard(3.981,-1.1,PI/2,1.733);
guard(3.984,-3.175,PI/2,1.898);
function cone(x,z){
 ao(x,z,.367,.278);
 at(x,.135,z,.13,()=>{
 box(0,.041,0,.36,.082,.36,ink);box(0,.093,0,.316,.042,.316,0xe64a37);
 cyl(0,.39,0,.139,.567,0xf05530,12,.026);cyl(0,.422,0,.088,.083,0xf5f0cd,12,.069);
 cyl(0,.586,0,.056,.058,0xfde3ba,12,.045)
 })
}
cone(3.848,1.216);cone(-3.153,2.725);cone(3.663,-4.521);
// Timber A-board and seasonal posters
at(.389,.132,1.868,-.116,()=>{
 for(let s of [-1,1]){
 for(let j of [-1,1])box(s*.313,.592,j*.148,.053,1.18,.058,0x734531,.6,.13,[-.275*j,0,0]);
 box(0,.653,s*.137,.667,.979,.057,0xffc478,.62,.32,[-.275*s,0,0]);
 }
 box(0,1.155,0,.703,.08,.115,0x58403b)
});ao(.389,1.868,.601,.456);
flush();
// Concrete power poles, ceramic insulators, service loops and gently sagging wires
const cable=0x11172d;
function pole(x,z,h,turn,transformer){
 at(x,0,z,turn,()=>{
 cyl(0,h*.5,0,.14,h,0x586788,12,.094);
 cyl(0,.717,0,.16,1.418,0x1b263f);
 for(let j=0;j<5;j++)cyl(0,.282+j*.227,0,.164,.104,0xe9a73a,12,.164,[.0,0,-.11]);
 for(let y of [1.431,1.95,2.912,h-2.056,h-1.672,h-.76,h-.181]){
 cyl(0,y,0,.136,.078,0x17203a,10);cyl(0,y+.039,0,.139,.023,0x788da8,10)
 }
 for(let j=0;j<7;j++)rod([0,2.297+j*.327,0],[(j%2?1:-1)*.29,2.297+j*.327,0],.022,0x293654);
 for(let j=0;j<2;j++){
 let len=j?.481:.693,y=h-.287-j*.692;
 box(0,y,0,len*2+.108,.094,.116,0x202c45);
 for(let s of [-1,1])rod([0,y-.466,.024],[s*len*.808,y,.024],.023,0x34435b);
 for(let i of [-1,0,1]){
 let xx=i*len,zz=i?0:.137;
 cyl(xx,y+.151,zz,.031,.282,0x142039,7);
 for(let k=0;k<3;k++)cyl(xx,y+.094+.058*k,zz,.067,.041,0x92a5c5,8,.057)
 }
 }
 if(transformer){
 box(0,h-2.113,.139,1.208,.093,.25,0x29354e,.68);
 for(let s of [-1,1]){
 cyl(s*.359,h-1.673,.149,.224,.782,0x7788a6,14);
 for(let j of [-1,1])cyl(s*.359,h-1.673+j*.377,.149,.241,.068,0x2e405e,12);
 cyl(s*.359,h-1.192,.149,.068,.193,0x93a5b7);
 curve([[s*.356,h-1.192,.159],[s*.548,h-.968,.314],[s*.486,h-.752,0]],.018,ink,9)
 }
 hoop(.202,h-2.43,.128,.24,.023,ink);
 }
 box(0,1.703,.144,.263,.443,.052,0x365380);
 plane('pole',0,1.717,.178,.375,.132,[0,0,-PI/2])
 })
}
let poles=[[-6.568,.186,6.992],[-6.343,-5.605,5.451],[3.713,-5.368,6.941]];
pole(...poles[0],.059,true);pole(...poles[1],.742,false);pole(...poles[2],PI/2,true);
for(let seg=0;seg<2;seg++){
 let [x,z,h]=poles[seg],[x2,z2,h2]=poles[seg+1];
 for(let j=0;j<5;j++){
 let y=[0,-.049,-.119,-.721,-.842][j],offset=[-.504,0,.509,-.356,.369][j];
 let o1=seg?.713:1,o2=seg?0:.713;
 let a=[x+offset*o1,h+y,z-offset*(1-o1*o1)**.5],b=[x2+offset*o2,h2+y,z2-offset*(1-o2*o2)**.5];
 let pts=[];for(let k=0;k<=22;k++){let t=k/22;pts.push([a[0]*(1-t)+b[0]*t,a[1]*(1-t)+b[1]*t-4*t*(1-t)*(seg?.653:.471)*(j>2?1.35:1),a[2]*(1-t)+b[2]*t])}
 path(pts,j===3?.024:.012,cable,5);
 for(let k=4+j%3;k<=19;k+=3+(j%3)){
  let [x,y,z]=pts[k];
  ell(x,y-.021,z,.013,.023,.013,0x7496b7,0,null,.565);
  ell(x+.006,y-.032,z+.012,.0065,.009,.006,0xc6ecff,0,null,.947)
 }
 }}
curve([[3.678,4.884,-5.35],[2.977,4.476,-5.668],[2.462,4.31,-5.499],[1.56,3.192,-4.824]],.025,cable,14);
// Bent street lamp with sodium light and a small back-lane signal
function lamp(x,z,ang,h){
 ao(x,z,.485,.441);
 at(x,0,z,ang,()=>{
 cyl(0,h/2,0,.087,h,0x314568,12,.061);
 cyl(0,.336,0,.142,.547,0x243757);
 for(let y of [.575,1.2,h-.184])cyl(0,y,0,.097,.078,0x8295ab);
 curve([[0,h-.063,0],[0,h+.284,.022],[0,h+.463,.181],[0,h+.553,.477],[0,h+.553,1.003]],.061,0x465e7f,15);
 cyl(0,h+.458,1.163,.071,.194,0x14233e,12,.067);
 for(let [dy,r,R,height,c] of [[.452,.168,.097,.057,0x536881],[.369,.251,.16,.116,0x334665],[.251,.384,.251,.12,0x2c3852],[.186,.398,.394,.039,0x7285a1],[.158,.393,.398,.024,0x182238]]){
 cyl(0,h+dy,1.163,r,height,c,24,R)
 }
 cyl(0,h+.135,1.163,.362,.036,0xffd579,24,.36,null,1);
 ell(0,h+.11,1.163,.21,.17,.21,0xfff5ba,1,null,1);
 for(let q=0;q<8;q++){
 let a=tau*q/8;
 rod([.174*Math.sin(a),h+.419,1.163+.174*Math.cos(a)],[.384*Math.sin(a),h+.206,1.163+.384*Math.cos(a)],.01,0x607190,5)
 }
 glow(0,h+.066,1.163,3.658,3.468,0xffac34,.62);glow(0,h+.075,1.163,1.681,.787,0xffbf57,.868)
 })
}
const lampIdx=lights.children.length;lamp(-6.524,2.985,-.31,3.691);const lamps=lights.children.slice(lampIdx);for(let g of lamps)g.userData.power=g.material.opacity;spot(-6.362,4.564,1.998,2.02,'#fab968',.43);
at(3.683,0,-5.349,0,()=>{
 rod([0,3.705,0],[2.334,3.705,0],.059,0x384c67);
 rod([0,3.041,0],[1.233,3.705,0],.043,0x455d78);
 box(1.962,3.679,.107,1.719,.62,.21,0x8495a9,1.13);
 box(1.962,3.679,.23,1.63,.53,.098,0x1c2a45,.84);
 for(let j=0;j<3;j++){
 let x=1.462+j*.5;cyl(x,3.685,.294,.207,.105,0x0b142c,18,.204,[PI/2,0,0]);
 box(x,3.924,.361,.466,.047,.35,0x27324c);
 }
 box(.079,2.594,.202,1.5,.464,.148,0x162342);
 plane('road',.079,2.594,.281,1.43,.39)
});
cyl(3.968,1.485,-4.627,.042,2.69,0x879dba);
cyl(3.968,.297,-4.627,.072,.311,0x364358);
plane('arrow',3.981,2.392,-4.554,.512,.512,.494);
 cyl(3.968,2.392,-4.613,.253,.055,0x72829d,28,.253,[PI/2,.494,0]);
 flush();
const bulbs=[],bloomLights=[];let signalNow=-1;
for(let j=0;j<3;j++){
 let x=5.145+j*.5,c=[0x1affcb,0xffbf39,0xff384a][j];
 cyl(x,3.685,-4.986,.157,.053,c,20,.157,[PI/2,0,0],1);
 bulbs.push(flush(scene));bloomLights.push(glow(x,3.685,-4.904,1.565,1.412,c,.679))
}
function signalUpdate(t){let h=t%21.61;signalNow=h<9.96?2:h<19.61?0:1;
 bulbs.forEach((v,i)=>{v.visible=bloomLights[i].visible=i===signalNow})
}
// Rain garden. Leaves are grouped in shadow, midtone and moonlit planes.
// A folded, pointed leaf catches a single soft highlight on the central vein.
const leafGeo=(()=>{
 const g=new T.BufferGeometry(),verts=[],uv=[];
 const points=[[0,0,-1],[.66,.07,-.275],[.638,.092,.312],[0,.446,1],[-.571,.156,.347],[-.73,.16,-.24],[0,.424,.019]];
 for(let j=0;j<6;j++){
 let k=(j+1)%6;verts.push(...points[j],...points[6],...points[k],...points[j],...points[k],...points[6]);uv.push(0,0,1,0,1,1,0,0,1,1,1,0)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g
})();
function leaves(x,y,z,r,h,flowers){
 const saved=seed;
 for(let j=0;j<(flowers?8:11);j++){
 const q=tau*j/(flowers?8:11),v=.044+R()*.82,d=Math.sqrt(1-v*v);
 const a=q,xx=x+Math.sin(a)*r*1.264*d,zz=z+Math.cos(a)*r*1.264*d,yy=y+v*h*1.291;
 let style=flowers?(j%2?1:3):v>.71?0:v>.42?2:1;
 let wid=r*(flowers?1.024:.923)*rand(.81,1.35);
 const ang=rand(-.29,.26);
 plane("spray"+style,xx,yy,zz,wid,wid*.77,[-.26-v*.49,a,ang],.95,v>.32?0xfffafa:0xb6c6de);
 }
 seed=saved;
 const palette=flowers?[0x457e66,0x90a555,0x528b50,0x4e9571,0x8da762]:[0x519577,0x326562,0x437572,0x638b64];
 for(let k=0;k<(flowers?32:24);k++){
 let a=k*2.399,v=rand(-.19,.99),d=Math.sqrt(1-v*v),sz=r*rand(.272,.447);
 const xx=x+r*Math.sin(a)*d,zz=z+r*Math.cos(a)*d,yy=y+v*h;
 const c=v>.28?pick(palette):pick([0x17485a,0x1b5854,0x325855]);
 build(leafGeo,xx,yy,zz,sz*.78,sz*.72,sz,c,0,.18,[rand(-.911,.763),a,.16]);
 if(flowers&&k%6===0)ell(xx,yy+.045,zz,.012,.02,.012,0xb4d6ea,0,null,.96)
 }
}

function bush(x,y,z,r,h,seed,flowers=false){
 const startOfLeaves=batch.tint.length;
 const base=[0x123650,0x123a4a,0x163956],mid=[0x165365,0x155d57,0x1a4b65],edge=[0x297c7b,0x477c4d,0x236185],tip=[0x4e9f7f,0x95ba63,0x4e96a9];
 let ix=seed%3;leaves(x,y,z,r,h,flowers);
 ell(x,y,z,r,h,r,base[ix],1);
 let n=flowers?32:22;
 for(let j=0;j<n;j++){
 let u=j*2.3999,b=rand(-.26,1),f=Math.sqrt(1-b*b),rx=rand(.77,1.01)*r,px=x+Math.cos(u)*rx*f,pz=z+Math.sin(u)*rx*f,py=y+h*b;
 let c=b<.026?base[ix]:b<.552?mid[ix]:edge[ix];
 ell(px,py,pz,r*.343,h*.36,r*.319,c,0,[b,u,b*.67]);
 if(j%2===0)ell(px+.046,py+h*.245,pz,r*.217,h*.082,r*.189,b>.51?tip[ix]:edge[ix],0,[u,u*.5,.55])
 }
 if(flowers)for(let j=0;j<6;j++){
 const a=j*2.4,r0=r*rand(.57,.96),xx=x+Math.cos(a)*r0,yy=y+h*rand(.44,1.04),zz=z+Math.sin(a)*r0;
 const zz1=zz+Math.cos(a)*r*.074,xx1=xx+Math.sin(a)*r*.074;
 for(let u=0;u<3;u++){
 const dir=u*2.094+a*.22;
 plane("floret"+((seed+j)%2),xx1+Math.sin(dir)*r*.231,yy+r*.192,zz1+Math.cos(dir)*r*.231,.715*r,.682*r,[-.523,dir,.257*j],.99)
 }
 const purple=(seed+j)%2===0,c=purple?0xb3a2fa:0x7797fa;
 ell(xx,yy,zz,r*.301,r*.284,r*.308,purple?0x7153b4:0x405fbe);
 for(let i=0;i<6;i++)ell(xx+Math.cos(i*2.4)*r*.193,yy+rand(.087,.288)*r,zz+Math.sin(i*2.4)*r*.194,.041,.039,.037,i%3?c:0xcabdfd)
 }
 batch.foliage.push([startOfLeaves,batch.tint.length]);
}
function flowerbox(x,z,w,angle){
 ao(x,z,w*.76,.396);
 at(x,.138,z,angle,()=>{
 box(0,.136,0,w,.27,.366,0x864742,.86);
 box(0,.269,0,w+.065,.089,.424,0xcc7358,.62);
 box(0,.324,0,w-.04,.026,.337,0x312539,.47);
 let n=Math.max(1,Math.round(w/.376));
 for(let j=0;j<n;j++)bush(w*((j+.5)/n-.5),.433,0,rand(.221,.291),rand(.202,.326),j+1,true)
 })
}
function livingPlant(x,z,w,a){
 const old=batch;start();flowerbox(x,z,w,a);
 const mesh=flush(scene);batch=old;plants.push({mesh,x,z});actors.push(mesh)
}
livingPlant(1.755,1.477,1.215,0);livingPlant(-3.643,1.44,.676,0);livingPlant(2.865,1.432,.637,PI/2);
livingPlant(2.815,-4.036,.786,PI/2);flowerbox(-1.665,-5.221,1.8,0);
function tree(x,z,tall,r){
 ao(x,z,r*1.66,r*1.356,.872);
 at(x,0,z,0,()=>{
 cyl(0,.261,0,r*.499,.386,0x415070,8,r*.542);cyl(0,.443,0,r*.541,.083,0x253957,8);
 rod([0,.236,0],[.018,tall*.702,-.076],.118,0x3b3145,8,.059);
 for(let j=0;j<8;j++){
 let theta=j*2.3999,k=rand(.394,.639)*r,x=k*Math.cos(theta),z=k*Math.sin(theta),y=tall-r*(.66+.704*(1-j/8));
 let b=[x*.24,tall*.631+j*.058,z*.234];path([[0,tall*.539,-.042],b,[x,y,z]],.048,0x3f374c);
 bush(x,y,z,r*rand(.402,.611),r*rand(.424,.672),j%3)
 }
 bush(0,tall-.31*r,0,r*.59,.528*r,1)
 })
}
tree(2.012,-5.684,6.216,1.04);
tree(.146,-5.823,5.39,.874);tree(-6.259,1.19,3.732,.666);
tree(-6.336,-3.317,5.887,.732);
for(let j=0;j<4;j++){
 let x=-6.801+j*.098;bush(x,.363,1.819,.157,.183,j,true)
}
for(let j=0;j<6;j++){let z=-4.598+j*.734;bush(-6.565,.477,z,.33,.362,j)}
for(let j=0;j<4;j++){let x=1.427+j*.604;bush(x,.451,-6.388,.376,.412,j,true)}
for(let j=0;j<4;j++)box(-6.86,.375,-3.989+j*1.313,.173,.451,1.302,0x475371);
for(let j=0;j<13;j++)cyl(-6.85,.925,-4.617+j*.428,.022,1.14,steel,6);
for(let y of [.714,1.462])rod([-6.85,y,-4.64],[-6.85,y,.534],.032,0x566e85);
for(let j=0;j<2;j++)box(-5.693,.079,-5.283-j*1.014,.177,.157,.647,0x7386a8,.67);
for(let x of [-4.046,-3.143]){
 box(x,.198,-5.028,.767,.383,.394,0x2f5677,.69);
 for(let j=0;j<2;j++)box(x,.103+j*.239,-5.228,.795,.059,.055,0x4f8c9f,.44)
}
for(let k=0;k<2;k++){
 const x=3.843+.116*k;
 cylinderPost(x,-6.15-k*.541)
}
function cylinderPost(x,z){
 cyl(x,.409,z,.061,.813,0xf39d49);cyl(x,.779,z,.073,.145,0xbecfe5);
 ao(x,z,.256,.293)
}
for(let x of [-4.488,-3.46,-5.444])ao(x,3.179,.201,.234);
for(let z of [-.234,-1.943,-2.274,-4.112])ao(3.983,z,.202,.183);
spot(1.675,1.443,1.433,1.294,'#f1965c',.18);
spot(1.054,2.722,1.925,.397,'#ffb042',.157);
spot(-4.491,2.14,.955,.783,'#54d7fe',.246);
spot(4.707,-2.332,1.481,2.315,'#599ddd',.235);
streetMap.needsUpdate=true;
flush();

const trimStart=lights.children.length;
for(let i=0;i<7;i++){
 let x=-5.54+i*1.341;
 glow(x,3.969,1.826,2.32,.774,0xff3c46,.218);
 glow(x,2.961,1.739,2.162,1.284,0xff9e37,.236);
}
for(let i=0;i<5;i++){
 let z=.989-i*1.296;
 glow(3.032,3.471,z,1.873,.782,0x20fddf,.249);
 glow(3.021,3.967,z,1.882,.694,0xff414a,.198)
}
const trimEnd=lights.children.length;
glow(-4.66,1.89,2.254,1.625,2.086,0x7feaff,.226);
glow(-1.268,1.322,1.834,3.038,2.924,0xffb64e,.177);
// Service ladder and conduit on the alley wall
for(let i of [-1,1]){
 let x=1.766+i*.284;
 rod([x,.376,-5.23],[x,4.611,-5.23],.033,0x8194aa);
 for(let h of [.47,1.852,2.902])rod([x,h,-5.23],[x,h,-4.707],.026,0x354763);
 curve([[x,4.58,-5.23],[x,4.745,-5.082],[x,4.741,-4.786],[x,4.34,-4.655]],.033,0x8194aa,8)
}
for(let r=0;r<13;r++)rod([1.493,.492+r*.316,-5.23],[2.033,.492+r*.316,-5.23],.022,0x8294ad);
for(let k=0;k<3;k++){
 const x=-5.29+k*.327;box(x,.361,-5.186,.317,.357,.461,0x835137,.54);
 box(x,.364,-5.423,.104,.338,.027,0xc48e60,.2);
 box(x,.545,-5.189,.114,.023,.431,0xc69a6e,.22)
}
for(let y of [.402,.651])rod([-5.057,y,-4.847],[-1.185,y,-4.847],.036,0x323c55);
for(let z of [-4.398,-.248]){
 box(-5.695,2.546,z,.232,.383,.183,0x26344d);box(-5.827,2.546,z,.077,.344,.144,0x66cff3,.21,1);
 glow(-5.904,2.546,z,1.558,1.507,0x64dfff,.46)
}
flush();

// Small mechanisms are separate geometry, so their shadows and silhouettes
// can be seen from any angle, including the cutaway view.
const moving=(fn,animate)=>actor(fn,animate);
moving(()=>{
 cyl(0,0,0,.076,.33,0x137790,14,.076,[0,0,PI/2],.63);
 for(let s of [-1,1])cyl(.165*s,0,0,.075,.014,0xe2dcbc,14,.075,[0,0,PI/2],.7);
 plane('moon',0,0,.078,.123,.123)
},(o,t)=>{
 let a=t-canTime;o.visible=a>.28&&a<9;
 let f=clamp((a-.28)*3.2);
 o.position.set(-4.852+.116*Math.sin(f*3.33),.58-.149*f*f+.048*Math.abs(Math.sin(f*PI*2))*(1-f),2.042+.121*f);
 o.rotation.z=(1-f)*.38*Math.cos(f*6);
});
moving(()=>{box(0,0,0,.755,.183,.034,0x343245,.6);box(0,-.067,.022,.69,.011,.023,0x939da6,.07)},(o,t)=>{
 let a=t-canTime,f=smooth((a-.11)*3)*(1-smooth((a-8.6)*3));o.position.set(-4.852,.487+f*.133,2.071-f*.027);o.rotation.x=-f*1.17
});
moving(()=>{for(let j=0;j<8;j++)box((j-3.5)*.125,0,0,.091,.035,.009,0xa7ffe7,.04,1)},(o,t)=>{
 let d=t-canTime;o.position.set(-4.852,1.271+((d*6|0)%3)*.349,2.137);o.visible=d<.7
});
moving(()=>{
 curve([[-.082,-.021,-.262],[.031,-.01,-.212],[.015,-.005,.202],[-.088,-.021,.261]],.018,silver,11);
 for(let s of [-1,1])rod([-.065,-.017,s*.239],[-.191,-.032,s*.277],.029,0x49302b);
 cyl(-.041,.027,.213,.052,.06,0xe1b764,14,.031);
 cyl(-.041,.067,.213,.015,.025,0x4b3343);
},(o,t)=>{
 const a=t-bellTime;o.position.set(3.153,1.288,-.604);o.rotation.y=PI/2-.223+.26*Math.sin(a*32)*Math.exp(-a*3.3)
});
// A clear vinyl umbrella. Individual ribs slide out from the hub.
moving(()=>{
 cyl(0,.373,0,.018,.76,0xb3d8db,8,.085);
 cyl(0,.633,0,.066,.04,0x407384);rod([0,.726,0],[0,.969,0],.016,ink);
 hoop(.05,.974,0,.05,.015,ink,null,PI,10);
 plane('nameTag',0,.728,.093,.125,.054)
},o=>{o.visible=hinge<.28;o.position.set(-2.56,.27+hinge*1.4,1.455)});
const parasol=moving(()=>{
 for(let i=0;i<10;i++){
 const a=i*tau/10,b=(i+1)*tau/10;
 const row=(theta,k)=>[.804*k*Math.cos(theta),-.334*k*k,.804*k*Math.sin(theta)];
 const points=[];
 for(let j=0;j<4;j++){
 let u=j/4,v=(j+1)/4;
 const A=row(a,u),B=row(a,v),D=row(b,u),E=row(b,v);
 points.push(...A,...D,...B,...D,...E,...B,...B,...D,...A,...B,...E,...D);
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(points.length*2/3),2));g.computeVertexNormals();
 build(g,0,0,0,1,1,1,[0x90cbdb,0x9bdff2,0x7dadde][i%3],0,.17)
 }
},o=>{o.position.set(-2.551,1.013+hinge*.872,1.445+hinge*.831);o.visible=hinge>.03;o.scale.set(.08+.92*hinge,1.782-.782*hinge,.08+.92*hinge)});
const filmMat=shader.clone();filmMat.uniforms={...shader.uniforms,alphaPaint:{value:.4}};filmMat.depthWrite=false;filmMat.transparent=true;parasol.material=filmMat;
moving(()=>{
 for(let i=0;i<10;i++){
 let p=[];for(let j=0;j<=4;j++)p.push([.201*j*Math.cos(i*tau/10),-.334*j*j/16,.201*j*Math.sin(i*tau/10)]);
 path(p,.009,0xd2e3db,5);ell(...p.at(-1),.014,.023,.014,0xa6c2d4)
 }
 for(let j=0;j<47;j++){
  let k=.18+.807*((j*.5694)%1),a=j*2.399;
  let x=.789*k*Math.cos(a),y=-.334*k*k,z=.789*k*Math.sin(a);
  ell(x,y-.009,z,.012,.012,.011,0x78a8c5,0,null,.68);
  ell(x+.003,y+.004,z+.003,.007,.008,.006,0xe4fcfe,0,null,.96)
 }
 cyl(0,-.508,0,.018,1.08,0x355573,8);hoop(.059,-1.054,0,.059,.016,0x2f3f58,[0,0,PI],PI,10);
 plane('nameTag',0,-.487,.032,.141,.063)
},o=>{o.position.copy(parasol.position);o.scale.set(parasol.scale.x,1,parasol.scale.z);o.visible=parasol.visible});
for(let i=0;i<8;i++){
 moving(()=>ell(0,0,0,.09,.012,.042,pick([0x99773d,0xacc34c,0xc1703d,0xd68d39]),0,[0,rand(-1.1,1.1),0]),(o,t)=>{
 let f=drainTime<0?0:smooth((t-drainTime-i*.073)/1.3);o.position.set(-.72+i*.105+Math.sin(f*4+i)*.057,.036-.098*f,3.64+.066*Math.sin(i*1.63)*(.99-f));o.scale.setScalar(1-.86*f);o.visible=f<.99
 })
}
// Wind and light on the conductors
for(let i=0;i<17;i++){let x=-5.725+i*.517;ell(x,3.182,1.639,.014,.034,.014,0xc8e8ef)}
flush();
const panelGlow=glow(-4.852,1.71,2.235,1.542,1.861,0x9cffee,0);
const coffeeGlow=glow(1.641,1.654,.905,.35,.66,0xffc175,0);
const backGlow=glow(.218,1.77,-5.112,2.27,2.64,0xffaa53,.23);
const flareLights=lights.children.filter((l,i)=>i>=canopyStart&&i<canopyEnd||i>=trimStart&&i<trimEnd);
for(let l of flareLights)l.userData.base=l.material.opacity;
function prepareWindow(o){
 const m=o.material;
 const w=m.uniforms.sz.value;
 let a=canvas(Math.ceil(w.x*142),Math.ceil(w.y*142));rect(a,'#ffffff',0,0,a.canvas.width,a.canvas.height);
 o.userData.weather=a;o.userData.changed=false;
 m.uniforms.mist={value:tex(a)};m.uniforms.pourRate=rainRate
}
glass.forEach(prepareWindow);
function glassTick(dt){
 for(let m of glass){
 let d=m.userData;if(!d.changed||time<d.until)continue;
 let a=d.weather;rect(a,'rgba(255,255,255,'+clamp(dt*.64,.008,.17)+')',0,0,a.canvas.width,a.canvas.height);
 m.material.uniforms.mist.value.needsUpdate=true;
 if(time-d.until>7)d.changed=false
 }
}

// A carriage in a separate, reflected world. The body, windows, bogies and
// pantograph belong to the same camera system as the convenience store.
const railWorld=new T.Group();
const tramGreen=0x136369,tramTrim=0xffdaa0,tramGold=0xffc05d;
box(0,.643,0,4.15,.855,.956,tramGreen,.36,.47);
box(0,.891,0,4.182,.594,.969,0xffdda1,.29,.66);
box(0,.483,0,4.19,.066,.996,0xe7814e,.03,.65);
box(0,1.211,0,4.329,.151,1.061,0x313f52,.38,.5);
box(0,1.32,0,3.992,.086,.852,0x4a596e);
box(0,.241,0,3.917,.187,.841,0x101a30);
for(let side of [-1,1]){
 for(let j=0;j<10;j++){
 const x=(j-4.5)*.407;
 let isDoor=j===1||j===8;
 if(isDoor)box(x,.712,.504*side,.398,.853,.051,0x1d454a);
 box(x,.898,.531*side,.364,.432,.034,0x2d2628);
 box(x,.896,.555*side,.306,.377,.037,isDoor?0xffd99b:0xffb947,.11,1);
 box(x,.918,.576*side,.296,.226,.018,0xffe7a5,.15,1);
 box(x,1.047,.582*side,.281,.021,.011,0xffffe3,.09,1);
 box(x,.993,.598*side,.311,.017,.012,0xa85e35);
 if(isDoor)box(x,.711,.604*side,.021,.819,.017,ink);
 else box(x+.117,.84,.597*side,.025,.183,.019,0xce6537)
 }
 for(let i of [-1,1]){
 box(1.229*i,.195,.363*side,.848,.143,.273,0x101934);
 for(let b of [-1,1]){
 cyl(1.269*i+b*.239,.164,.46*side,.153,.095,0x101324,14,.153,[PI/2,0,0]);
 cyl(1.269*i+b*.239,.164,.515*side,.071,.024,0x6f6d6c,10,.071,[PI/2,0,0])
 }
 }
 box(2.091*side,.885,0,.061,.458,.839,0x273048);
 for(let i of [-1,1]){
 box(2.127*side,.889,.196*i,.044,.351,.329,tramGold,.24,.98);
 box(2.145*side,.465,.271*i,.047,.098,.097,side===1?0xfff8bd:0xff303a,.11,1)
 }
}
for(let j of [-1,1]){
 path([[.226,1.358,j*.24],[.716,1.686,j*.18],[1.203,1.358,j*.24]],.025,ink,5);
 rod([.238,1.358,j*.24],[1.215,1.358,j*.24],.027,ink,5)
}
rod([.719,1.688,-.46],[.719,1.688,.46],.034,0x28314a);
const tramMesh=flush(railWorld);
const trainFaces=(()=>{
 const {geometry:g}=tramMesh,p=g.attributes.position.array,c=g.attributes.tint.array,ids=g.index.array,faces=[];
 for(let i=0;i<ids.length;i+=3){
 let a=ids[i]*3,b=ids[i+1]*3,k=ids[i+2]*3;
 let packed=0xff000000;
 for(let q=0;q<3;q++)packed|=(clamp(c[a+q]*255,0,255)|0)<<(q*8);
 faces.push({a,b,k,packed})
 }
 return {p,faces,points:new Float32Array(p.length)}
})();
const fx=document.createElement('canvas');fx.setAttribute('aria-hidden','true');fx.style.cssText='position:absolute;inset:0;pointer-events:none;width:100%;height:100%;';document.body.appendChild(fx);
const artFx=fx.getContext('2d'),waterCanvas=canvas(32,32);
let fac=1,sh=1,sw=1,dpr=1;const M=new T.Matrix4();
function screen(x,y,z){
 let m=M.elements;return [sw*.5*(1+x*m[0]+y*m[4]+z*m[8]+m[12]),sh*.5*(1-x*m[1]-y*m[5]-z*m[9]-m[13])]
}
function patch(a,x1,z1,x2,z2,h=0){
 a.beginPath();a.moveTo(...screen(x1,h,z1));a.lineTo(...screen(x1,h,z2));a.lineTo(...screen(x2,h,z2));a.lineTo(...screen(x2,h,z1));a.closePath();a.clip()
}
function aura(a,x,y,w,h,c,p){
 a.save();a.translate(x,y);a.scale(w,h);let gr=a.createRadialGradient(0,0,0,0,0,1);
 gr.addColorStop(0,c);gr.addColorStop(.31,c+'71');gr.addColorStop(1,c+'00');a.globalAlpha*=clamp(p);rect(a,gr,-1,-1,2,2);a.restore()
}
let carBuffer,carZ,carPix;
function reflectCar(a,t,dt){
 let elapsed=t-trainTime;if(elapsed<0||elapsed>13.6||Math.cos(yaw)<.08)return;
 const phase=clamp(elapsed/13.6),alpha=smooth(phase*6)*(1-smooth((phase-.82)*5.56));
 const arrival=phase<.411?1-Math.pow(1-phase/.411,1.54):phase>.589?1+Math.pow((phase-.589)/.411,1.54):1;
 const X=8.8*(arrival-1),Z=4.019;
 const ys=-Math.min(.733,Math.sin(pitch)*1.446);
 const {p,faces,points}=trainFaces,m=M.elements;
 const sx=Math.sin(yaw)*Math.cos(pitch),cz=Math.cos(yaw)*Math.cos(pitch),py=Math.sin(pitch);
 let xmin=Infinity,ymin=Infinity,xmax=-Infinity,ymax=-Infinity;
 for(let i=0;i<p.length;i+=3){
 let x=X+p[i],y=ys*p[i+1],z=Z+p[i+2]*.825;
 const u=sw*.5*(1+x*m[0]+y*m[4]+z*m[8]+m[12]),v=sh*.5*(1-x*m[1]-y*m[5]-z*m[9]-m[13]);
 points[i]=u;points[i+1]=v;points[i+2]=sx*x+py*y+cz*z;
 xmin=Math.min(u,xmin);xmax=Math.max(u,xmax);ymin=Math.min(v,ymin);ymax=Math.max(v,ymax)
 }
 if(xmin>sw||xmax<0||ymin>sh||ymax<0)return;
 const water=waterCanvas;
 if(!carBuffer||water.canvas.width!==sw||water.canvas.height!==sh){
 water.canvas.width=sw;water.canvas.height=sh;
 carBuffer=water.getImageData(0,0,sw,sh);carPix=new Uint32Array(carBuffer.data.buffer);carZ=new Float32Array(sw*sh)
 }
 // Resolve each window against its own frame at the reflected depth.
 const X0=Math.max(0,Math.floor(xmin)-16),X1=Math.min(sw,Math.ceil(xmax)+16);
 const Y0=Math.max(0,Math.floor(ymin)-3),Y1=Math.min(sh,Math.ceil(ymax)+4);
 carZ.fill(-1000,Y0*sw,Y1*sw);carPix.fill(0,Y0*sw,Y1*sw);
 for(let f of faces){
 const i=f.a,j=f.b,k=f.k;
 let u=points[i],v=points[i+1],u2=points[j],v2=points[j+1],u3=points[k],v3=points[k+1];
 let ax=u2-u,ay=v2-v,bx=u3-u,by=v3-v,det=ax*by-ay*bx;
 if(det<=.00001)continue;
 const l=Math.max(0,Math.ceil(Math.min(u,u2,u3))),r=Math.min(sw-1,Math.floor(Math.max(u,u2,u3))),
 top=Math.max(0,Math.ceil(Math.min(v,v2,v3))),btm=Math.min(sh-1,Math.floor(Math.max(v,v2,v3)));
 const z0=points[i+2],za=points[j+2]-z0,zb=points[k+2]-z0;
 let du=by/det,dv=-ay/det;
 for(let y=top;y<=btm;y++){
 let s=((l-u)*by-(y-v)*bx)/det,w=(ax*(y-v)-ay*(l-u))/det;
 for(let x=l,n=y*sw+l;x<=r;x++,n++,s+=du,w+=dv){
 if(s<-.000001||w<-.000001||s+w>1.000001)continue;
 let z=z0+s*za+w*zb;if(z<carZ[n])continue;
 carZ[n]=z;carPix[n]=f.packed
 }}
 }
 water.putImageData(carBuffer,0,0,X0,Y0,X1-X0,Y1-Y0);
  for(let i=0;i<5;i++){
 let [x,y]=screen(X+(i-2)*.78,ys*.931,Z+.443);
 aura(water,x,y,.543*fac,.339*fac,'#ff9936',.321)
 }
 a.save();patch(a,-6.96,3.655,6.967,6.979);
 let sy=Math.max(0,ymin-1)|0,start=Math.max(0,xmin-14)|0,w=Math.min(sw,xmax+14)-start|0;
 if(w>0)for(let j=sy;j<Math.min(sh,ymax+2);j+=2){
 let phase=j/Math.max(dpr,1),r=Math.sin(phase*2.35+t*4.57)*Math.cos(phase*.46-t*4.43);
 let distortion=(Math.sin(phase*.22+t*2.8)*.52+r*1.045+.34*Math.sin(phase*1.76+t*2.44))*(.25+storm*.7);
 a.globalAlpha=alpha*(.81+.101*Math.sin(j*5.5+t*4.2)-.08*Math.abs(r));
 a.drawImage(water.canvas,start,j,w,2,start+distortion*1.318*dpr,j,w,2)
 }
 a.restore()
}
function moonOnWater(a,t){
 let v=t-moonTime;if(v<0||v>13.25||Math.cos(yaw)<-.01)return;
 let alpha=smooth(v/2.1)*(1-smooth((v-9.72)/3.41));
 let [x,y]=screen(.067,0,5.26),r=Math.min(.476,1.21*Math.sin(pitch))*fac;
 a.save();patch(a,-6.98,3.62,6.957,6.975);a.globalAlpha=alpha;
 aura(a,x,y,r*4.2,r*2.3,'#ffd880',.61);
 for(let i=-r;i<=r;i+=1.3){
 let dx=Math.sqrt(r*r-i*i),wave=1.43*Math.sin(i*.73+t*1.817)+1.2*Math.cos(i*.16+t*2.37);
 rect(a,'#fff2b9',x+wave-dx,y+i,dx*2,1.44)
 }
 for(let k=0;k<6;k++){
 let u=x+Math.cos(k*2.4+t*.04)*r*(1.75+.19*k),v=y+Math.sin(k*2.4)*r*1.04;
 star(a,u,v,(2.6+Math.sin(t*3+k))*dpr,'#fff3ce')
 }
 a.restore()
}
function mistCloud(a,x,y,z,t,count,strength){
 a.save();a.globalCompositeOperation='lighter';
 for(let j=0;j<count;j++){
 const u=(t*(.45+.03*(j%4))+j*.213)%1;
 const [xx,yy]=screen(x+Math.sin(j*13.1)*.091+Math.sin(u*6+j)*.071,y+u*.79,z+Math.cos(j*3.3)*.075);
 aura(a,xx,yy,fac*(.064+.142*u),fac*(.105+.237*u),'#ffe7c3',strength*Math.sin(PI*u))
 }
 a.restore()
}
function ringsAt(a,x,z,r,h,c,weight=1){
 const [xx,yy]=screen(x,h,z);
 a.beginPath();a.ellipse(xx,yy,r*fac,r*fac*Math.sin(pitch),0,0,tau);a.strokeStyle=c;a.lineWidth=weight*dpr;a.stroke()
}
function drainAndRipples(a,t){
 for(let i=rings.length-1;i>=0;i--){
 let e=rings[i],d=t-e.t;
 if(d>1.79){rings.splice(i,1);continue}
 a.save();
 if(e.z>3.46)patch(a,-7,3.465,7,7);
 else if(e.x>4.27)patch(a,4.27,-7,7,3.55);else patch(a,-7,-7,7,-4.96);
 for(let k=0;k<4;k++){
 const age=d-k*.121;if(age<.003)continue;
 let r=Math.pow(age,.665)*e.power*.786;
 a.globalAlpha=(1-smooth(age/1.44))*(1-k*.17);ringsAt(a,e.x,e.z,r,0,'#050e32b3',2.88);ringsAt(a,e.x,e.z,r,.01,'#c3eeffdb',.92)
 }
 a.restore()
 }
 let dt=t-drainTime;
 if(Math.cos(yaw)>.05){
 const pool=(drainTime<0?1:1-smooth(dt/2.07)+.69*smooth((dt-7.5)/17))*smooth(storm*2.15+.13);
 if(pool>.001){
 a.save();patch(a,-1.97,3.525,1.397,4.998);
 a.globalAlpha=pool*.83;a.beginPath();
 for(let j=0;j<73;j++){
 let q=tau*j/72,r=Math.sqrt(pool)*(.887+.089*Math.cos(q*3.2)+.071*Math.cos(q*8.25+t*.4)+.044*Math.sin(q*16));
 const p=screen(-.365+Math.cos(q)*r*1.124,.02,3.637+Math.sin(q)*r*.611);
 if(j===0)a.moveTo(...p);else a.lineTo(...p)
 }
 a.closePath();a.fillStyle='#9fdbff36';a.fill();a.strokeStyle='#aaddffaa';a.lineWidth=.74*dpr;a.stroke();a.restore()
 }}
 if(Math.cos(yaw)>.05&&dt<6.2){
 for(let j=0;j<9;j++){
 let f=(dt*.816+j*.12)%1;a.globalAlpha=(1-smooth(dt/5))*f*.53;
 ringsAt(a,-.34,3.684,1.251*(1-f)+.05,.025,'#aae7ff',.85)
 }
 a.globalAlpha=1
 }
}
function catPrints(a,t){
 let dt=t-trailTime;if(dt<0||dt>41||Math.cos(yaw)<.16)return;
 let points=[[1.6,1.945],[1.045,2.337],[.549,2.432],[-.376,2.282],[-1.05,2.198],[-2.1,2.496],[-3.462,2.351],[-4.934,2.522],[-5.517,2.334],[-5.892,2.119]];
 const n=points.length;
 for(let i=0;i<(n-1)*3;i++){
 let f=dt-i*.204;if(f<0)break;
 let p=i/3|0,u=i/3-p;
 let x=points[p][0]*(1-u)+points[p+1][0]*u,z=points[p][1]*(1-u)+points[p+1][1]*u+.071*(i%2?1:-1);
 a.save();let [mx,my]=screen(x,.149,z);
 a.transform(fac*Math.cos(yaw),fac*Math.sin(yaw)*Math.sin(pitch),-fac*Math.sin(yaw),fac*Math.cos(yaw)*Math.sin(pitch),mx,my);
 a.globalAlpha=smooth(f*8)*(1-smooth((f-16)/14));
 circ(a,'#182132cb',.02,0,.054);
 for(let j=0;j<4;j++)circ(a,'#121d36dc',-.044-.035*Math.sin(j*PI/3),(j-1.5)*.045,.019);
 a.restore()
 }
}
function streetEffects(t,dt){
 sw=innerWidth;sh=innerHeight;dpr=Math.min(1.65,devicePixelRatio||1,Math.sqrt(2600000/(sw*sh)));
 sw=Math.round(sw*dpr);sh=Math.round(sh*dpr);fac=sh*zoom/span;
 if(fx.width!==sw||fx.height!==sh){fx.width=sw;fx.height=sh}
 M.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
 const a=artFx;a.clearRect(0,0,sw,sh);
 if(daylight>.01||dusk>.01){
 a.save();a.globalCompositeOperation='source-over';let g=a.createLinearGradient(0,0,0,sh);
 g.addColorStop(0,daylight>.01?'#63a6e0':'#a56ea1');g.addColorStop(.51,daylight>.01?'#8cbbeb':'#e38876');g.addColorStop(1,'#0a1836');
 a.globalAlpha=daylight*.345+dusk*.226;rect(a,g,0,0,sw,sh);a.restore()
 }
 lightCone(a,t);lightOnWater(a,t);ghostStop(a,t);reflectCar(a,t,dt);moonOnWater(a,t);drainAndRipples(a,t);pawMarks(a,t);

skyParticles(a,t);
if(flash>.006){a.save();a.globalAlpha=flash;rect(a,'#cde6ff',0,0,sw,sh);a.restore()}
miniDetails(a,t);


 const frontView=Math.cos(yaw)>.25&&pitch<.895;
 if(frontView||lifted){
 if(lifted||pitch<.756)mistCloud(a,.897,1.562,.593,t,18,.155);
 if(t-pour>.72&&t-pour<41)mistCloud(a,cupPos.x,cupPos.y+.238,cupPos.z,t,10,.119*(1-smooth((t-pour-9)/32)))
 }
 for(let [k,start] of foundAt){
 let u=(t-start)/2.22;if(u<0||u>1)continue;
 let [x,y,z]=signs[k];let [xx,yy]=screen(x,y+.114*u,z);
 let s=Math.sin(u*PI);aura(a,xx,yy,.511*fac,.511*fac,'#ffcc55',.874*s);star(a,xx,yy,.195*fac*s,'#fffccc')
 }
 if(hinge>.91||t-flowerTime<1.5){
 for(let j=0;j<24;j++){
 let isFlower=j<13,dt0=t-flowerTime-j*.019;if(isFlower&&(!selectedPlant||dt0<0||dt0>.846)||!isFlower&&hinge<.92)continue;
 let v=isFlower?dt0:(j*.721+t*1.69)%1;
 let x=isFlower?selectedPlant.x+Math.sin(j)*v*.52:-2.557+Math.sin(j*2.327)*.796;
 let z=isFlower?selectedPlant.z+.13+v*.295:2.276+Math.cos(j*2.327)*.796;
 let y=isFlower?.81-1.058*v*v:1.544-1.43*v*v;
 let [u,w]=screen(x,y,z);a.fillStyle='#c4edf9af';a.beginPath();a.ellipse(u,w,.011*fac,.036*fac,0,0,tau);a.fill()
 }
 }
}
// Points of light and fine ripples around the curb. Changes with the weather.
function lightOnWater(a,t){
 if(Math.cos(yaw)<.01)return;
 a.save();patch(a,-6.99,3.55,6.99,6.991);
 a.globalCompositeOperation='lighter';
 for(let [x,z,c] of [[-6.086,4.236,'#ffa941'],[-4.806,4.86,'#ff3e4b'],[-4.36,4.497,'#4fcfff'],[-1.193,4.28,'#ffbe48'],[1.492,4.094,'#ff9343']]){
 const xx=x+Math.sin(yaw)*1.47;
 const pt=screen(xx,0,z);
 aura(a,pt[0],pt[1],.512*fac,1.23*fac*Math.sin(pitch),c,.173);
 for(let j=0;j<31;j++){
 let offset=Math.sin(j*89.22+x),q=screen(xx+.424*offset*Math.cos(j),0,z-1.244+3.482*((.7213*j)%1));
 let phase=.523+.477*Math.sin(t*(1.24+offset)+j*24.63);
 a.globalAlpha=(.18+storm*.33)*phase;
 rect(a,c,q[0],q[1],(.014+.124*phase)*fac,Math.max(.82,.009*fac))
 }
 a.globalAlpha=1
 }
 a.restore()
}
function lightCone(a,t){
 if(Math.cos(yaw)<.26)return;
 if(daylight>.65)return;
 const [u,v]=screen(-6.879,3.795,4.093);
 a.save();
 const h=3.76*fac*Math.cos(pitch);
 const fade=clamp((Math.cos(yaw)-.26)*2.3)*clamp(Math.cos(pitch)*1.67);
 a.globalCompositeOperation='lighter';
 aura(a,u,v+.033*fac,1.169*fac,1.049*fac,'#ff982e',.482*fade);
 aura(a,u,v+.027*fac,.57*fac,.213*fac,'#ffe198',.997*fade);
 a.globalCompositeOperation='source-over';
 if(h<6){a.restore();return}
 const g=a.createLinearGradient(0,v,0,v+h);
 g.addColorStop(0,'#ffbd59');g.addColorStop(.4,'#f49724aa');g.addColorStop(1,'#ffad3800');
 for(let j=1;j<=22;j++){
 const k=j/22;
 const top=(.133+.162*k)*fac,bottom=(.132+1.651*k)*fac;
 a.globalAlpha=.031*(1-k*k);
 poly(a,g,[[u-top,v],[u+top,v],[u+bottom,v+h],[u-bottom,v+h]])
 }
 a.beginPath();a.moveTo(u-.276*fac,v);a.lineTo(u+.276*fac,v);
 a.lineTo(u+1.64*fac,v+h);a.lineTo(u-1.64*fac,v+h);a.clip();
  for(let i=0;i<122*storm;i++){
 let height=(t*(1.373+Math.sin(i*.781)*.22)+i*.6641)%1,dx=Math.sin(i*1.539)*1.24;
 a.globalAlpha=.95-height*.851;
 stroke(a,'#ffda94a5',.62*dpr,[[u+fac*dx,v+height*h],[u+fac*(dx+.012),v+height*h+.071*fac]])
 }
 a.restore()
}

plane('brick',2.512,1.732,-3.328,2.696,3.081,PI/2);
for(let k=0;k<3;k++)plane('brick',left-.086,1.715,bz+(k-1)*BD/3,BD/3,3.083,-PI/2);
for(let i=0;i<4;i++)plane('brick',left+(i+.5)*BW/4,1.726,back-.086,BW/4,3.141,PI);
for(let s of [-1,1])box(bx,3.128,bz+s*BD/2,BW+.21,.117,.156,0x1f344c,.66);
for(let s of [-1,1])box(bx+s*BW/2,3.128,bz,.145,.116,BD+.22,0x304054,.64);
plane('grate',-2.98,.013,5.23,.957,.957,floorRot);
for(let [x,z] of [[-4.857,1.463]]){
 let roof=z<0,cy=roof?5.255:2.297;
 for(let j=0;j<4;j++)for(let k=0;k<2;k++)cyl(x+(j-1.5)*.335,cy+.014,z+(k-.5)*.471,.014,.026,steel,6)
}
for(let i=0;i<9;i++)box(-4.852,.265+i*.018,1.959,1.01,.009,.026,0x501a36,.15);
box(-4.528,1.178,2.063,.262,.097,.077,ink,.24);
box(-4.528,1.192,2.113,.195,.019,.043,0xa3a9af,.16);
for(let i=0;i<8;i++)box(-4.229,.384+i*.044,1.541,.027,.016,.418,0x561f35,.15);
for(let i=0;i<8;i++)for(let j=0;j<3;j++)box(-5.298+i*.125,1.218+j*.35,2.124,.095,.026,.014,0xffe49d,.02,.97);
// Physical wall clock, dial hands moved separately
const face=[-3.878,2.393,1.188];
cyl(...face,.384,.111,0x272338,40,.384,[PI/2,0,0]);plane('clockFace',face[0],face[1],1.252,.743,.743);
for(let i of [0,1]){
 actor(()=>box(0,i?.123:.084,0,i?.016:.026,i?.262:.173,.015,0x20233b,.11,.84),
 o=>{o.position.set(face[0],face[1],1.265+i*.012);o.rotation.z=-dialTheta(hour)*(i?12:1)})
}
cyl(face[0],face[1],1.294,.034,.021,0xc14537,10,.034,[PI/2,0,0]);
// A little shelter to the side of the drink machine
at(-5.979,.141,1.779,-.24,()=>{
 box(0,.042,0,.81,.081,.623,0xb58250,.69);
 for(let s of [-1,1])box(s*.386,.312,0,.044,.552,.611,0xa47b5c,.61);
 box(0,.339,-.296,.787,.543,.046,0x664538,.31);
 box(0,.601,0,.863,.05,.707,0xb17d58,.65);
 box(0,.574,.34,.821,.165,.039,0xb77e57,.52,0,[.32,0,0]);
 plane('catbox',0,.578,.367,.356,.154,[.32,0,0]);
 for(let i=0;i<3;i++)ell(0,.111+i*.042,.019,.349,.095,.292,i%2?0x9c786b:0x7f667f,1);
 for(let i=0;i<7;i++)box(-.262+i*.084,.137,.246,.039,.049,.091,0xebc788,.1);
 cyl(.36,.072,.499,.131,.145,0x60a4ba,16,.154);
 cyl(.36,.149,.499,.131,.011,0x472d2f,16);
 for(let i=0;i<16;i++)ell(.36+rand(-.086,.086),.161,.499+rand(-.076,.076),.026,.019,.023,0x9a6732)
});
ao(-5.97,1.948,.76,.772);
at(3.08,.148,-.283,PI/2-.223,()=>{
 box(.684,1.069,0,.238,.353,.209,0x956442,.24);
 plane('paperBag',.684,1.077,.113,.229,.321);
 box(.681,1.253,0,.238,.033,.183,0x6b4136,.13);
 box(.669,1.249,.029,.209,.241,.039,0xec955c,.22,.3,[0,0,-.138]);
 plane('book2',.669,1.251,.052,.207,.236,[0,0,-.138]);
 for(let s of [-1,1])hoop(.659,1.219,s*.086,.089,.008,0xe5c898,null,PI,11);
 curve([[.343,1.043,.116],[.066,.797,.124],[.381,.556,.145],[.564,.412,.078]],.009,ink);
 hoop(-.489,.642,.088,.097,.023,0x1e2b48);box(-.492,.583,.113,.157,.052,.053,0x445673,.34);
});
for(let i=0;i<48;i++){
 let x=rand(-6.8,3.6),z=rand(3.19,3.73);
 if(Math.abs(x+1.11)<1.85)continue;
 ell(x,z>3.46?.028:.148,z,rand(.021,.062),.007,.018,pick([0x694f49,0x90913f,0x537653,0xac813e,0xb79cb2]),0,[0,R()*tau,0])
}
for(let i=0;i<36;i++){
 let x=rand(-6.745,-5.773),z=rand(-4.38,-.76);rod([x,.145,z],[x+rand(-.063,.071),rand(.204,.452),z+.048],.013,pick([0x5c8a53,0x3b8a6f]),4,.002)
}
flush();
// Enamel gooseneck above the railway poster
at(2.555,2.746,-3.166,PI/2,()=>{
 cyl(0,.105,0,.094,.088,0x141c37,10,.096,[PI/2,0,0]);
 curve([[0,.12,.06],[0,.198,.221],[0,.179,.346],[0,.081,.382]],.023,0x293047,12);
 cyl(0,.071,.382,.083,.077,0x33394e,16,.053);
 cyl(0,-.002,.382,.234,.107,0x273148,22,.084);
 cyl(0,-.055,.382,.238,.014,0x87624e,22);
 cyl(0,-.069,.382,.21,.016,0xffd77c,22,.21,null,1);
 ell(0,-.079,.382,.108,.063,.108,0xfff5c5,1,null,1);glow(0,-.102,.389,1.314,.753,0xffb341,.817)
});
// Moisture running down the enameled guardrails
for(let [x,z,ang] of [[-4.513,3.214,0],[3.981,-1.1,PI/2],[3.984,-3.175,PI/2]]){
 at(x,.135,z,ang,()=>{
 for(let k=0;k<10;k++){
 const xx=rand(-.733,.733);
 ell(xx,.911,.008,.012,.019,.011,0xcce7ef,0,null,.93)
 }})
}
flush()


// Quayside alley seen from the back of the miniature.
at(-3.968,.001,-5.338,PI,()=>{
 for(let j=0;j<3;j++){
  let x=j*.033,y=.02+j*.307;
  box(x,y+.017,0,.796,.042,.554,0x174962,.5);
  for(let side of [-1,1]){
   for(let h of [.041,.267])box(x,y+h,side*.264,.832,.044,.042,0x2699a7,.36);
   for(let k=0;k<10;k++)box(x-.385+k*.086,y+.149,side*.264,.03,.226,.04,0x298b9a,.16);
   box(x+side*.391,y+.142,0,.05,.27,.562,0x1a7587,.42)
  }
  if(j===2)for(let k=0;k<12;k++){
   const xx=x+((k%4)-1.5)*.173,z=((k/4|0)-1)*.153;
   cyl(xx,y+.177,z,.068,.249,0x264b42,8);cyl(xx,y+.322,z,.066,.05,0x1e5044,8,.031);
   cyl(xx,y+.371,z,.031,.066,0x1b5541,10);cyl(xx,y+.409,z,.035,.018,0xfeb349,10)
  }
 }
 for(let i=0;i<4;i++){
  const xx=-.982-(i===3?.76:0),yy=i===3?.206:.214+i*.374;
  at(xx,yy,i===3?.476:0,.035*i,()=>{
   box(0,0,0,.765,.368,.611,0xba8259,.61);
   box(0,.003,.309,.097,.351,.011,0xd8a36d,.07);
   box(0,.188,0,.097,.009,.606,0xcca16c,.14);
   plane('shipping',.175,.005,.311,.291,.155,0,1,0xd5d8df);
   box(-.208,.055,.31,.124,.038,.011,ink,.26)
  })
 }
});
for(let j=0;j<3;j++){
 const x=-2.263+j*.221;
 path([[x,.06,-4.904],[x,1.051+j*.033,-4.904],[x-.038,1.211,-4.906],[x-.038,2.915,-4.906],[-4.114,2.915+j*.095,-4.906]],.031,0x8896a6,8);
 for(let y of [.41,1.324,2.336])cyl(x-.016,y,-4.906,.044,.064,0x213655,10)
}
plane('inspection',-1.842,1.453,-5.095,.263,.292,PI);
box(-1.244,.883,-5.014,.467,.438,.313,0x8795a6,.52);
cyl(-1.242,.923,-5.19,.129,.061,0x243552,22,.129,[PI/2,0,0]);
cyl(-1.242,.923,-5.226,.103,.022,0xf1dfa3,22,.103,[PI/2,0,0]);
rod([-1.24,.92,-5.249],[-1.18,.976,-5.249],.007,red);
hoop(-1.24,.671,-5.183,.085,.015,0xd53934);
for(let j=0;j<2;j++)rod([-1.24,.67,-5.185],[-1.324+.17*j,.67,-5.185],.012,red);
for(let i=0;i<5;i++){
 let x=-2.81-i*.49;
 box(x,.021,-6.043,.467,.026,.801,0x415475,.38);
 for(let k=0;k<4;k++)box(x-.142+.098*k,.038,-6.042,.043,.011,.654,0x203252,.08)
}
at(3.08,.148,-.283,PI/2-.223,()=>{
 for(let j=0;j<22;j++){
  for(let s of [-1,1]){
   const x=-.596+.022*j;ell(x,(s>0?.411:.317)+.174*(x+.6)*s,.102,.014,.007,.005,j%2?0x24304b:0x9b9bad)
  }
 }
 for(let j=0;j<13;j++)ell(-.294+.115*Math.sin(j*5),1.073-(j%4)*.004,.044*Math.sin(j*9),.006,.009,.008,0xc9e6ec,0,null,.84);
 for(let s of [-1,1])curve([[.345,1.04,.154*s],[.462,1.031,.151*s],[.844,.918,.132*s],[.552,.61,.069*s]],.007,0x263349,12,5);
});
// Embossed tin, easy-open ring and porcelain feeding dish.
at(2.289,.142,2.433,.351,()=>{
 cyl(0,.131,0,.153,.231,0xe84135,28);
 for(let y of [.023,.229]){
  cyl(0,y,0,.16,.023,0xe6cdc0,28);
  hoop(0,y+.012,0,.143,.007,steel,[PI/2,0,0])
 }
 plane('catCan',0,.121,.151,.259,.129);
 hoop(.039,.256,0,.041,.009,0xb6cbd9,[PI/2,0,0]);cyl(-.012,.251,0,.017,.018,steel,9)
});
cyl(2.21,.194,2.743,.16,.094,0x317991,24,.18);
cyl(2.21,.241,2.743,.159,.008,0x67443b,24);
hoop(2.21,.252,2.743,.165,.016,cream,[PI/2,0,0]);
// Little weather vane at the far side of the building.
at(3.937,0,-4.636,.759,()=>{
 box(0,1.867,.042,.651,.514,.068,0x213451,.6);
 plane('weatherSign',0,1.867,.082,.619,.481)
});
for(let j=0;j<18;j++){
 const z=-2.992+j*.144;
 let x=-5.525;
 box(x,1.364,z,.021,.021,.021,0x949cab,.13)
}
at(-6.311,.151,-.866,.357,()=>{
 cyl(0,.036,0,.085,.032,0x9d624b,16,.124);
 cyl(0,.062,0,.1,.012,0xffe2b3,15,.117);
 hoop(.106,.064,.008,.029,.007,0xf4e8d8,[PI/2,0,0])
});
flush();
const feedKibble=actor(()=>{for(let j=0;j<17;j++)ell(.119*Math.cos(j*2.399),.019+.009*Math.cos(6*j),.118*Math.sin(j*2.399),.033,.02,.023,0xb06631)},(o,t)=>{
 let dt=t-catCall;o.visible=dt<10;o.position.set(2.21,.246,2.743);o.scale.y=1-smooth((dt-4)/6)
});


// Seasonal arrangements use the same ground plan, with different stock,
// silhouettes, paper, light colours and weather.
const quarters=[],winterRims=[],seasonLeaves=[];
for(let j=0;j<4;j++){
 const mix=[0xf6a6bc,0x20a7a0,0xd17032,0x528dda][j];
 at(.389,.132,1.868,-.116,()=>plane('season'+j,0,.65,.179,.583,.884,[-.275,0,0]));
 plane('season'+j,2.699,1.96,-3.78,.529,.696,PI/2);
 plane('season'+j,2.013,.855,1.112,.291,.407);
 plane('season'+j,-2.601,2.151,-.887,.394,.53);
 box(-2.601,2.417,-.899,.396,.023,.019,0x5b4543,.18);
 for(let s of [-1,1])cyl(-2.601+.146*s,2.756,-.901,.005,.686,steel,5);
 for(let k=0;k<5;k++){
  const x=-3.754+k*.239;
  let y=1.648,z=.498;
  if(j===0){
   ell(x,y+.053,z,.097,.058,.092,0xfb95a6,1);
   ell(x,y+.035,z+.061,.1,.051,.045,0x588259,1,[0,0,.44])
  }else if(j===1){
   box(x,y+.1,z,.147,.182,.081,0x218fa1,.13,.75);plane('season1',x,y+.094,z+.045,.143,.178)
  }else if(j===2){
   cyl(x,y+.053,z,.072,.103,0x7d3926,10,.108);
   cyl(x,y+.114,z,.099,.028,0xffedbe,12);
   for(let n=0;n<3;n++)ell(x+.052*Math.cos(n*2),y+.136,z+.053*Math.sin(n*2),.028,.031,.03,0xf3911e)
  }else{
   cyl(x,y+.088,z,.078,.174,0xc74831,13,.096);
   cyl(x,y+.173,z,.103,.017,0xfdedcc,14);plane('moon',x,y+.081,z+.094,.084,.084)
  }
 }
 box(-3.232,1.634,.677,1.394,.046,.03,mix,.34,.54);
 if(j!==1)for(let k=0;k<118;k++){
  let x=rand(-6.68,4.2),z=rand(2.938,4.171);
  if(j===3){
   const rightSide=k%2;ell(rightSide?4.08:x,.153,rightSide?rand(-4.51,2.188):3.287,rand(.067,.201),rand(.033,.072),rand(.038,.168),0xc9e4fc,0,null,.36);
  }else{
   let c=j===0?pick([0xffbdca,0xf7d6cc,0xffa2c4]):pick([0xd76b16,0xf8a028,0xb33116]);
   if(z<3.39&&x>3.66)continue;
   build(leafGeo,x,z<3.46?.154:.019,z,j?.061:.034,.043,j?.084:.046,c,0,.55,[.02,R()*tau,0])
  }
 }
 quarters.push(flush())
}
for(let i=0;i<16;i++){
 const x=-5.785+i*.533;
 for(let k=0;k<4;k++){
  let z=rz-2.49+k*1.61;
  box(x,4.34,z,.519,.08,1.58,0xadc6df,.02,.13);
  ell(x,4.393,z,.302,.086,1.148,0xe3f4ff,1,null,.31)
 }
}
for(let j of [-4.36,-2.85])ell(j,5.381,-3.681,.834,.093,.393,0xf1faff,1);
for(let i=0;i<36;i++)ell(-5.859+i*.239,4.486,1.618,.222,.08,.147,0xe4f4ff,1);
const snowCap=capPart();
const leafImages=['spray0','spray1','spray2','spray3','floret0','floret1'].map(name=>{
 let [x,y,w,h]=decals[name];
 x=Math.round(x*4096-.5);y=Math.round((1-y-h)*4096-.5);
 const bitmap=atlas.getImageData(x,y,Math.round(w*4096+1),Math.round(h*4096+1));
 return {bitmap,x,y,pixels:bitmap.data.slice()}
});
function tintLeaf(r,g,b,j){
 const lum=(.27*r+.59*g+.14*b);
 if(j===0)return [lum*1.77+.091,lum*1.04,lum*1.19+.038];
 if(j===2)return [lum*1.75+.157,lum*.819+.039,lum*.278+.043];
 if(j===3)return [lum*1.41+.142,lum*1.52+.204,lum*1.53+.29];
 return [r,g,b]
}
function setSeason(j,play=true){
 season=(j%4+4)%4;
 freshSnow=season===3;
 quarters.forEach((o,q)=>o.visible=q===season);
 snowCap.visible=freshSnow&&!lifted;
 for(let {pixels,bitmap,x,y} of leafImages){
  for(let k=0;k<pixels.length;k+=4){
   if(!pixels[k+3])continue;
   const col=tintLeaf(pixels[k]/255,pixels[k+1]/255,pixels[k+2]/255,season);
   for(let b=0;b<3;b++)bitmap.data[k+b]=col[b]*255
  }
  atlas.putImageData(bitmap,x,y);if(CPU)CPU.updateAtlas(bitmap,x,y)
 }
 sheet.needsUpdate=true;
 for(let mesh of [...root.children,...actors]){
  const g=mesh.geometry,attr=g.attributes.tint;
  if(!g.userData.foliage?.length)continue;
  for(let band of g.userData.foliage){
   const [start,end]=band,copy=band[2]??=attr.array.slice(start,end);
   for(let k=start;k<end;k+=3){
    if(g.attributes.mode.array[k+1])continue;
    let i=k-start;attr.array.set(tintLeaf(copy[i],copy[i+1],copy[i+2],season),k)
   }
  }
  attr.needsUpdate=true
 }
 for(let l of flareLights)if(l.position.y<3.25)l.material.color.set([0xffb87a,0xffac4b,0xff8733,0xffd497][season]);
 dirty=true;
 if(play){
  weatherMode=0;weatherAge=0;
  if(daylight>.73||storm<.1)hour=21;
  ding([659,783,587,523][season],2.2,1.2,0,.071);remember()
 }
}
function nextWeather(){
 weatherMode=(weatherMode+1)%6;weatherAge=0;
 if(weatherMode===3)nextFlash=time+.87;
 if(weatherMode===4){moonTime=time;moonAnnounced=true;callCat('pool')}
 if(weatherMode===5)setHour(28.5,true);else if(hour>=27.3)setHour(21,true);
 if(weatherMode!==4)moonTime=-100;
 sound(542,.06,.071,3.8,-4.3)
}
let weatherLevel=.94,dropQuiet=0,thunderMark=0;
function setAir(t,dt,clearing){
 weatherAge+=dt;
 const manual=weatherMode!==0;
 if(weatherAge>51&&manual){weatherMode=0;weatherAge=0}
 let thunder=weatherMode===3||(!manual&&hour>21.58&&hour<22.33&&season===1);
 if(thunder&&!thunderMark){nextFlash=t+.8;thunderMark=1}
 if(!thunder)thunderMark=0;
 if(thunder&&t>=nextFlash&&season!==3){
  lastBlink=t;thunderAt=t+1.62;nextFlash=t+rand(13,21)
 }
 if(thunderAt>0&&t>=thunderAt){thunderAt=-1;
  for(let k=0;k<5;k++)sound(0,2.26+k*.36,.326-k*.033,4,-3,k*.264,91+16*k)
 }
 let f=t-lastBlink;
 flash=f<0?0:Math.exp(-f*4.5)*.45+Math.exp(-Math.abs(f-.216)*30)*.162;
 const target=[storm,.224,.998,.957,.003,0][weatherMode];
 weatherLevel=blend(weatherLevel,target,1-Math.exp(-dt*1.93));
 const amount=clamp((manual?weatherLevel:storm)*(1-clearing));
 freshSnow=season===3&&weatherMode!==3;
 storm=freshSnow?0:amount;
 dropQuiet=amount;wetness=blend(wetness,amount,.071*dt);wetSurface.value=wetness;

 for(let g of lamps){g.material.opacity=g.userData.power*(1-smooth(daylight*1.55))}
}
function skyParticles(a,t){
 if(season===1||!dropQuiet)return;
 const snow=freshSnow;
 if(season===3&&!snow)return;
 const total=snow?523:season===2?61:79;
 a.save();
 for(let i=0;i<total;i++){
  let k=(i*.52532)%1,f=(t*(snow?.089:.093)*(.69+k)+i*.3839)%1;
  let x=-6.8+13.51*((i*.618033)%1)+.59*Math.sin(f*5+i),
    z=-6.72+13.48*((i*.21373)%1)+.38*Math.sin(f*11+i),y=8.26*(1-f);
  if(x> -6.06&&x<2.92&&z> -5.19&&z<1.73&&y<4.44)continue;
  if(pitch<.83&&y<4.35&&z<1.38&&z>-6.73&&x>-6.18&&x<2.76&&Math.cos(yaw)>.4)continue;
  let [u,v]=screen(x,y,z);if(u<0||v<0||u>sw||v>sh)continue;
  a.globalAlpha=(snow?.44:.63)*(.45+k*.64)*smooth(f*12)*smooth((1-f)*12)*Math.min(1,dropQuiet*3);
  const size=fac*(snow?.011+.016*k:.032+.039*k);
  if(snow)circ(a,'#e2f4ff',u,v,size);else{
   a.beginPath();a.fillStyle=season===2?['#fdb34f','#e45531','#dda034'][i%3]:'#ffced9';
   a.ellipse(u,v,size,size*(.16+.45*Math.abs(Math.cos(t*2+i))),i+f*9,0,tau);a.fill()
  }
 }
 a.restore()
}


// Kohaku. Every limb has its own pose in a common moving frame.
const amber=0xf89734,chin=0xfff0cb,socks=0xfff6d8,tabby=0xaa4b27;
const furGeo=new T.SphereGeometry(1,18,12);
function fur(x,y,z,w,h,d,c,angle=null,light=.38){
 build(furGeo,x,y,z,w,h,d,c,0,light,angle)
}
const catBody=actor(()=>{
 fur(0,0,0,.176,.203,.275,amber);
 fur(0,.015,.162,.152,.189,.145,chin);
 for(let k=-1;k<=1;k++)for(let s of [-1,1]){
  const off=k*.102;
  ell(s*(.157-Math.abs(k)*.016),.054,off-.055,.021,.076,.028,tabby,1,[k*.16,0,s*.36],.48)
 }
});
const catHead=actor(()=>{
 fur(0,0,0,.236,.201,.212,0xffaa47);
 fur(0,-.068,.046,.224,.145,.184,chin);
 for(let s of [-1,1]){
  // Rounded bases, tapered tips and pink inner ears
  cyl(s*.154,.162,-.018,.111,.218,0xe78229,9,.015,[.03,0,-s*.426],.47);
  cyl(s*.16,.173,.018,.081,.163,0xff9c7b,7,.007,[-.182,0,-s*.43],.6);
  fur(s*.065,-.056,.176,.092,.065,.071,socks);
  ell(s*.146,-.053,.171,.042,.016,.014,0xf9aa75,1,[0,.37*s,.066*s],.86);
  for(let i=0;i<2;i++){
   ell(.207*s,.014+i*.038,.068,.019,.016,.069,tabby,1,[.2,s*.303,0],.49);
   curve([[s*.112,-.063+i*.019,.213],[s*.182,-.067+i*.028,.216],[s*(.281+i*.02),-.093+i*.047,.178]],.0025,0x74423b,5,4)
  }
  curve([[0,-.066,.245],[s*.023,-.082,.244],[s*.049,-.068,.244]],.0033,0x572b28,6,4)
 }
 for(let j=-1;j<2;j++)ell(j*.05,.143,.135,.016,.075,.021,0xb34b26,1,[-.764,j*.17,-.185*j],.43);
 ell(0,-.043,.247,.027,.018,.016,0x753731,1,null,.69);
 rod([0,-.042,.246],[0,-.071,.246],.0038,0x713330);
});
const catCap=actor(()=>{
 cyl(0,.187,.048,.147,.059,0x17213f,24,.175,null,.31);
 cyl(0,.222,.046,.181,.023,0x2d4f80,24,.164,null,.42);
 cyl(0,.184,.046,.154,.012,0xfbbe58,24,.157,null,.65);
 fur(0,.161,.165,.151,.015,.094,0x14203a);
 cyl(0,.205,.218,.029,.01,0xf9b944,12,.029,[PI/2,0,0],.93);
 cyl(0,.205,.227,.019,.01,0x18365c,10,.019,[PI/2,0,0],.68);
 plane('moon',0,.205,.233,.033,.032)
});

const catEyes=actor(()=>{
 for(let s of [-1,1]){
 fur(.103*s,.013,.191,.034,.048,.022,0x261a2c,null,.87);
 ell(.103*s,.002,.208,.025,.029,.006,0x8c5821,1,null,.83);
 ell(.103*s,.012,.214,.019,.035,.006,0x221928,1,null,.9);
 ell(.103*s-.012,.034,.222,.011,.011,.006,0xfffce4,1,null,1);
 ell(.103*s+.013,-.004,.219,.0045,.005,.005,0xffdf9a,0,null,1)
 }
});
const catLids=actor(()=>{for(let s of [-1,1])curve([[s*.065,.007,.215],[s*.1,-.004,.211],[s*.14,.012,.181]],.006,0x422131,8,5)});
const catBell=actor(()=>{
 cyl(0,0,0,.145,.049,0xbf2a29,20,.143,null,.59);
 ell(0,-.038,.142,.037,.043,.036,0xffbc27,1,null,.84);
 ell(-.008,-.03,.174,.009,.01,.008,0xfff6a6,1,null,1);
 box(0,-.05,.179,.023,.005,.005,ink,.12)
});
const catFeet=Array.from({length:4},(_,i)=>actor(()=>{
 let hind=i>=2;
 fur(0,.14,0,hind?.078:.052,hind?.134:.148,.065,amber,hind?[-.34,0,0]:null);
 fur(0,.047,.028,.058,.05,.081,socks);
 for(let k of [-1,1])rod([k*.016,.024,.103],[k*.016,.045,.108],.002,0xc19177,4)
}));
const catTail=actor(()=>{
 for(let j=0;j<14;j++){
  let k=j/13,pts=u=>[.269*Math.sin(u*2.1),.105-.23*Math.sin(u*3.36),-.067-.286*Math.sin(u*3.9)];
  const c=j>=11?chin:j%4===1?tabby:amber;
  const p=pts(k);if(j)rod(pts(k-1/13),p,.043,c,8,.042);ell(...p,.046,.047,.046,c)
 }
});
const catShade=actor(()=>ell(0,0,0,.237,.004,.355,0x302239,1));
const catStops={bench:[1.164,.144,2.288,.344],home:[-6.033,.291,1.904,-.18],fish:[1.818,.145,2.476,1.002],bike:[3.013,1.218,.018,.94],mat:[-1.143,.193,1.914,-.67],pool:[-1.626,.017,4.176,.428]};
const neko={x:1.164,y:.144,z:2.288,yaw:.344,stop:'bench',aim:'bench',path:[],leg:0,sit:1,rest:19,phase:0},prints=[];
let lastPaw=0,catPurr=0;
function callCat(where){
 const k=neko;
 if(k.aim===where&&k.path.length)return;
 const home=where==='home',chair=where==='bike';
 let path=[];
 const via=(x,y,z,jump=0)=>path.push([x,y,z,0,jump]);
 if(k.y>.72)via(3.226,.144,1.104,.33);
 if(k.x>2.63&&k.z<1.92)via(3.218,.144,2.328);
 if(k.x< -5.4)via(-5.481,.145,2.287);
 if(k.z>3.46)via(-1.376,.145,2.907);
 if(home||k.x< -2.65&&where!=='home'){
  for(const x of (home?[-.23,-2.47,-3.724,-5.38]:[-3.724,-2.47,-.23])){
   if((home?x<k.x:x>k.x)&&(!home||x> -5.5))via(x,.143,x===-3.724?2.288:2.362)
  }
 }
 if(chair){
  via(2.97,.148,2.357);via(3.216,.148,1.075);
 }
 if(where==='pool')via(-1.359,.145,3.32);
 if(where==='mat')via(-.618,.143,2.326);
 path.push([...catStops[where],chair?.414:0]);
 k.aim=where;k.path=path;k.leg=0;k.rest=10000
}
function feedKitten(){
 catCall=time;fedCount++;letters|=1;callCat('fish');remember();
 sound(535,.267,.056,neko.x,neko.z,.468,877,'triangle');sound(870,.489,.047,neko.x,neko.z,.585,469,'triangle');
 sound(0,.173,.12,2.24,2.5,0,2708);ding(1205,2.23,2.51,.118,.062);
 if(zoom<2.42)tourTo(.366,.22,4.795,[1.827,.71,2.38],10.9)
}
let followCatUntil=-1;
function catCloseup(){
 const k=neko;catPurr=time+11;


 if(!k.path.length)k.rest=Math.max(k.rest,time+10.2);
 let x=k.x,y=k.y,z=k.z;
 tourTo(k.x< -5?-.53:.33,.214,5.68,[x,y+.447,z],10.1);
 followCatUntil=time+9.84;
 ding(1124,x,z,.03,.04)
}
function animateCat(t,dt,door){
 const k=neko;
 if(k.rest<t&&!k.path.length&&t>catPurr){
  let want=k.stop==='fish'?'bench':k.stop==='bench'?(storm>.69||freshSnow?'home':'bike'):k.stop==='home'?'mat':k.stop==='mat'?'bike':k.stop==='pool'?'mat':'bench';
  callCat(want)
 }
 let movingNow=k.path.length>0,up=0;
 k.sit=clamp(k.sit+(movingNow?-1:1)*dt*3.12);
 if(movingNow&&k.sit<.5){
  if(!k.leg){
   const [x,y,z,face,jump]=k.path[0],len=Math.hypot(x-k.x,z-k.z);
   k.leg={sx:k.x,sy:k.y,sz:k.z,x,y,z,jump,dt:0,len,duration:jump?.696:Math.max(.116,len/(k.aim==='fish'?2.627:1.265)),ang:Math.atan2(x-k.x,z-k.z)}
  }
  let l=k.leg;l.dt+=dt;
  let f=clamp(l.dt/l.duration);up=l.jump*4*f*(1-f);
  k.x=blend(l.sx,l.x,f);k.y=blend(l.sy,l.y,smooth(f))+up;k.z=blend(l.sz,l.z,f);
  k.yaw+=angleDelta(k.yaw,l.ang)*clamp(dt*12);
  k.phase+=dt*l.len/l.duration*11.71;
  if(k.z>1.86&&k.x> -5.68&&!l.jump&&t-lastPaw>.178){
   lastPaw=t;prints.push([k.x,k.y+.008,k.z,k.yaw,t]);
   if(prints.length>37)prints.shift();
   if(k.z>3.5)splash(k.x,k.z,.398)
  }
  if(f===1){
   k.path.shift();k.leg=0;
   if(!k.path.length){k.stop=k.aim;k.rest=t+(k.stop==='home'?26:k.stop==='fish'?7:13);k.phase=0}
  }
 }else if(!movingNow)k.yaw+=angleDelta(k.yaw,catStops[k.stop][3])*clamp(dt*4);
 let nap=k.stop==='home'&&!movingNow,meal=k.stop==='fish'&&!movingNow;
 let scale=nap?.74:1,pace=1-k.sit,jog=pace*Math.sin(k.phase*2)*.018;
 const pose=(o,x,y,z,rot=0,tilt=0,bend=0)=>{
  let cs=Math.cos(k.yaw),sn=Math.sin(k.yaw);
  o.position.set(k.x+scale*(cs*x+sn*z),k.y+scale*y,k.z+scale*(cs*z-sn*x));
  o.rotation.set(tilt,k.yaw+rot,bend,'YXZ');o.scale.setScalar(scale)
 };
 let breath=Math.sin(3.24*t)*.007,sit=k.sit;
 pose(catShade,0,.004,0);catShade.visible=k.stop!=='bike'&&k.y<.28;
 pose(catBody,0,(nap?.147:meal?.281:.329)+jog+breath,-.046,0,meal?.174:-sit*(nap?.07:.619));
 catBody.scale.y*=nap?.718:meal?.847:1;
 let look=door>.04||t-doorGlance<2.612,headY=nap?(look?.345:.232):meal?.327+.012*Math.sin(8*t):.488+.137*sit+breath+jog;
 let theta=meal?0:movingNow?.066*Math.sin(k.phase):clamp(.175*Math.sin(t*.86)+(catPurr>t?angleDelta(k.yaw,yaw):look?-.918:0),-.933,.933);
 const nod=meal?.717:look?-.268:-.109+.05*Math.sin(1.45*t);
 catCap.visible=keepsake&&!nap&&!meal;
 for(let o of [catHead,catEyes,catLids,catCap])pose(o,0,headY,meal?.344:nap?.225:.137+.119*pace,theta,nod,movingNow?0:.067*Math.sin(t*.97));
 catEyes.visible=!(nap&&!look)&&!meal&&((t+.66)%4.72)>.143;catLids.visible=!catEyes.visible;
 pose(catBell,0,headY-.156,.134+.076*pace);catBell.visible=!nap&&!meal;
 pose(catRibbon,0,headY-.154,.063+.06*pace);
 catRibbon.visible=fedCount>0&&catBell.visible;
 pose(catTail,0,nap?.126:.259,-.24,-.593+.274*Math.sin(t*1.562),-.38*pace,.22*Math.sin(t*2.06));catTail.visible=!nap;
 for(let i=0;i<4;i++){
  const paw=catFeet[i],phase=k.phase+(i===1||i===2?PI:0),rear=i>=2;
  pose(paw,(i%2?1:-1)*(rear?.126:.078),Math.max(0,Math.cos(phase))*.066*pace,(rear?-.172+.091*sit:.14)+.101*Math.sin(phase)*pace,0,-.13*Math.sin(phase)*pace);
  paw.scale.y*=rear?1-.205*sit:1+.243*sit;paw.visible=!nap||i<2
 }
 if(door>.05)doorGlance=t;
 if(catPurr>t||meal)catNap=3.01
}
function pawMarks(a,t){
 if(Math.cos(yaw)<.2)return;
 for(let i=0;i<prints.length;i++){
  const [x,y,z,d,birth]=prints[i],age=t-birth;if(age>15)continue;
  let pos=screen(x,y,z);
  a.save();a.translate(...pos);a.scale(fac,fac*Math.sin(pitch));a.rotate(yaw-d);a.translate(i%2?.053:-.053,0);
  a.globalAlpha=.75*(1-smooth((age-5)/10));circ(a,'#101938',0,0,.039);
  for(let j=0;j<4;j++)circ(a,'#182438',.027*(j-1.5),.043+.019*Math.sin(PI*j/3),.012);a.restore()
 }
}


// A flyer detaches, folds along a moving crease and floats into the gutter.
const skiff={start:-400,x:0,z:0,y:0,run:0,boost:0,stuck:false,live:false,free:false};
const flyer=actor(()=>plane('boatPaper',0,0,0,.501,.456));
const origami=actor(()=>{
 const data=[];
 const ribbon=(u,v,w,c)=>{
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute([...u,...v,...w,...w,...v,...u],3));
  g.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,1,1,1,0,0,0],2));g.computeVertexNormals();
  build(g,0,0,0,1,1,1,c,0,.87)
 };
 for(let s of [1,-1]){
  const a=[-.186,0,0],b=[.186,0,0],c=[.365,.175,0],d=[-.365,.175,0],m=[0,.115,s*.135],top=[0,.334,0];
  ribbon(a,m,d,0xffc868);ribbon(a,b,m,0xffae4d);ribbon(m,b,c,0xffed98);
  ribbon(m,d,top,0xfff9d7);ribbon(m,c,top,0xfac15e);
  rod(m,c,.005,0xfef1bc,4);rod(m,d,.005,0xfef1bc,4);
  rod(a,d,.004,0x643733,4);rod(b,c,.004,0x643733,4)
 }
 plane('moon',0,.099,.134,.091,.09)
});
const blocked=actor(()=>{for(let i=0;i<8;i++)build(leafGeo,.081*Math.sin(i),0,.13*Math.cos(i),.073,.068,.133,[0xbb4423,0xf4b436,0xcb6717][i%3],0,.65,[.21,i*2.4,0])});
function releaseBoat(){
 lastBoost=time;skiff.live=true;skiff.start=time;skiff.run=0;skiff.boost=0;skiff.stuck=false;skiff.free=false;
 sound(0,.93,.17,3,-2.6,0,2532);tourTo(.51,.39,1.27,[1.549,1.224,.918],8)
}
function freeBoat(){
 if(!skiff.live)return;
 skiff.free=true;skiff.stuck=false;skiff.boost=1.2;
 splash(-.32,3.652,.45)
}
function skiffStep(t,dt){
 let b=skiff,a=t-b.start,f=clamp(a/2.24),q=smooth(f);
 if(!b.live){
  flyer.visible=true;flyer.position.set(2.716,1.894,-3.843);flyer.rotation.set(0,PI/2,.068+.021*Math.sin(t));flyer.scale.setScalar(.82);
  origami.visible=blocked.visible=false;return
 }
 if(f<1){
  b.x=2.74+1.984*smooth(f*1.37);b.y=1.894+Math.sin(f*PI)*.578-q*1.854;
  b.z=-3.843+1.317*q;
 }else{
  const speed=(.61+wetness*.419+b.boost);
  if(!b.stuck)b.run+=dt*speed;
  b.boost*=Math.exp(-dt*1.54);
  let d=b.run;
  if(d<5.73){b.x=4.724;b.z=-2.526+d}
  else if(d<6.83){let angle=(d-5.73)/1.1*PI/2;b.x=4.02+.704*Math.cos(angle);b.z=3.204+.704*Math.sin(angle)}
  else{b.x=4.02-(d-6.83);b.z=3.908}
  if(!b.free&&b.x<.211){b.stuck=true;b.x=.211}
  b.y=.028+Math.sin(t*4)*.014;
  if(b.x< -6.72){
   b.live=false;sentBoats++;letters|=2;remember();ding(879,-6.61,3.91,.22,.057);return
  }
 }
 let fold=smooth((f-.49)/.49);
 flyer.visible=f<.919;flyer.position.set(b.x,b.y,b.z);
 flyer.rotation.set(-q*1.27,PI/2+q*4,.34*Math.sin(t*6)*q);flyer.scale.set(.81+q*.44,(1-fold)*.81,1);
 origami.visible=fold>.015;origami.position.set(b.x,b.y,b.z);
 origami.rotation.set(.063*Math.sin(t*4),-PI*.5-PI*.5*smooth((b.run-5.62)/1.26),.082*Math.cos(t*2.5));
 origami.scale.set(fold*Math.min(1,(7+b.x)*2.3),fold,fold);
 blocked.visible=!b.free;blocked.position.set(-.247,.03,3.908);
 if(b.stuck&&t-lastBoost>52)freeBoat()
}
let lastBoost=0;
// Heating and brewing take place at the machine. The cup finishes on the sill.
const javaParts=[];
function brewPart(make,low,high,dy=0){
 let mesh=actor(make);javaParts.push([mesh,low,high,dy]);return mesh
}
brewPart(()=>{
 cyl(0,.103,0,.068,.193,0xf4d69f,20,.093);cyl(0,.193,0,.096,.016,0xffefc4,20);
 cyl(0,.11,0,.081,.104,0x73412d,18,.091);plane('cupBrand',0,.103,.094,.132,.103);
},0,104);
const brewFoam=brewPart(()=>{
 cyl(0,.196,0,.083,.012,0x824630,18);
 for(let i=0;i<10;i++)ell(Math.cos(i*.619)*.056,.203,Math.sin(i*.619)*.058,.024,.009,.021,0xffefc7);
 ell(0,.203,0,.034,.008,.032,0xeabe83)
},1.51,104);
const brewCover=brewPart(()=>{
 cyl(0,.219,0,.11,.024,0xfff6dd,18,.104);
 cyl(0,.238,0,.088,.021,0xfff4d4,18,.082);
 box(.013,.251,.058,.041,.009,.014,0x402522,.07)
},3.38,104);
const paperStub=actor(()=>{box(0,0,0,.122,.221,.005,0xffedcd,.08);plane('smallNote',0,0,.005,.12,.218)});
const brewFlow=actor(()=>cyl(0,0,0,.011,.199,0x713011,9));
const cupPos=V();
function brewStep(t){
 const d=t-pour,move=smooth((d-4.48)/1.92);
 cupPos.set(1.636-.984*move,1.337+.196*(1-smooth(d/.412))-.108*move+.353*Math.sin(move*PI),.801+.08*move);
 for(let [o,lo,hi] of javaParts){
  o.visible=d>=lo&&d<hi;o.position.copy(cupPos);
  if(o===brewCover)o.position.y+=.126*(1-smooth((d-3.38)/.747));
  if(o===brewFoam)o.position.y-=.113*(1-smooth((d-1.51)/1.731))
 }
 brewFlow.visible=d>.436&&d<3.32;
 brewFlow.position.set(1.63,1.604,.783);brewFlow.scale.x=.97+.13*Math.sin(d*37);
 paperStub.visible=d>=4.079&&d<72;
 let f=smooth((d-4.079)/1.153);
 paperStub.position.set(.44,1.423+.102*f,.355+.076*f);paperStub.scale.y=Math.max(.01,f);paperStub.rotation.x=.638*f;
 if(d>6.3&&!poured){poured=true;warmCups++;letters|=4;remember()}
}
let poured=true,stationSeason=season,pendingTicket=Number.isInteger(saved.pending)&&saved.pending>=0&&saved.pending<4?saved.pending:-1;
let tripMarked=false;
const thankYou=actor(()=>{
 for(let i=0;i<Math.min(5,visits-1);i++){
  let x=-.16+.079*i;
  plane('moon',x,0,0,.059,.059,PI)
 }
 box(0,0,.016,.418,.078,.012,0x252843,.39);
});
thankYou.position.set(-4.138,2.669,-5.151);thankYou.visible=visits>1;
const catRibbon=actor(()=>{
 cyl(0,0,0,.143,.049,0xc33432,19,.141,null,.39);
 for(let s of [1,-1])ell(s*.038,0,.141,.045,.027,.017,0xf34026,1,[0,0,s*.3],.65)
});

const ticketX=-.748,ticketZ=2.359;
const ticketRack=[],souvenirs=[];
for(let j=0;j<4;j++){
 const v=actor(()=>{box(0,0,0,.537,.242,.006,0xe88e47,.17);
 plane('rail'+j,0,0,.006,.536,.24)});
 souvenirs.push(v);v.position.set(ticketX,.165,ticketZ);v.rotation.set(-PI/2,-.315,0,'YXZ');
 const w=actor(()=>{plane('rail'+j,0,0,0,.461,.205);cyl(0,.092,.011,.019,.018,red,8,.018,[PI/2,0,0])});
 w.position.set(-4.411+(j%2)*.545,2.113+Math.floor(j/2)*.269,-5.012);w.rotation.y=PI;ticketRack.push(w)
}
// Ticket board mounted on the service wall.
box(-4.137,2.249,-4.991,1.223,.649,.034,0x523c35,.71);
box(-4.137,2.248,-5.009,1.184,.61,.012,0x976951,.33);
for(let j=0;j<4;j++)box(-4.411+(j%2)*.545,2.113+Math.floor(j/2)*.269,-5.018,.475,.216,.009,0x573930,.13);
for(let j=0;j<4;j++)ticketRack[j].position.z=-5.033;
box(-4.117,2.62,-5.069,1.338,.052,.225,0x294053,.52);
box(-4.117,2.581,-5.13,1.075,.024,.089,0xffde94,.21,1);glow(-4.134,2.468,-5.209,1.62,.569,0xffbc4a,.445);
flush();
const stationLetter=actor(()=>{
 plane('letter',0,0,0,1.102,.358);
 for(let s of [-1,1])cyl(s*.449,.166,.002,.021,.023,0xc64324,10,.022,[PI/2,0,0])
});
stationLetter.position.set(-4.13,1.701,-5.055);stationLetter.rotation.y=PI;
function midnightStep(t){
 stationLetter.visible=keepsake||letters===15;
 const a=t-trainTime;
 if(a>=13.32&&a<16&&!tripMarked){
  tripMarked=true;pendingTicket=stationSeason;letters|=8;remember()
 }
 for(let j=0;j<4;j++){
  souvenirs[j].visible=j===pendingTicket;
  ticketRack[j].visible=!!(stamps&(1<<j))
 }
}
function keepTicket(){
 if(pendingTicket<0)return;
 stamps|=(1<<pendingTicket);pendingTicket=-1;
 if(stamps===15){keepsake=true;scarletTime=time;for(let i=0;i<6;i++)ding([440,554,659,880,988,1318][i],-.7,2.3,i*.16,.064)}
 else ding(714,-.7,2.4,.05,.087);
 remember();album()
}
function album(){tourTo(PI+.018,.133,7.72,[-4.135,keepsake||letters===15?2.087:2.246,-5.121],10)}
function saveTicket(){
 const k=pendingTicket>=0?pendingTicket:stamps&(1<<season)?season:[0,1,2,3].find(i=>stamps&(1<<i));
 if(k===undefined){album();return}
 const a=canvas(1275,570),[x,y,w,h]=decals['rail'+k];
 a.drawImage(atlas.canvas,x*4096,(1-y-h)*4096,w*4096,h*4096,0,0,1275,570);
 const link=document.createElement('a');link.download='Mikazuki-'+fourNames[k]+'.png';link.href=a.canvas.toDataURL('image/png');link.click()
}
// A whole station, entirely below the curb. It has no counterpart on the street.
const platformArt=canvas(1680,331);
{
 const a=platformArt;
 rect(a,'#17213a',8,19,1664,28);rect(a,'#ffc361',16,31,1651,4);
 for(let k=0;k<45;k++)rect(a,'#ffc965',24+k*37,18,25,5);
 for(let j=0;j<6;j++){
  let x=87+292*j;
  rect(a,'#282437',x,44,16,197);rect(a,'#937864',x+11,44,3,197);
  stroke(a,'#2e2633',8,[[x-55,239],[x+6,175],[x+76,239]]);
  rect(a,'#6d4536',x-32,122,71,41);rect(a,'#c0f4e8',x-26,127,58,33);
  txt(a,'月見町',x+4,141,15,navy);
  for(let i=0;i<4;i++)rect(a,'#ffcc76',x+38+18*i,59,16,19);
  rect(a,'#16454f',x+28,47,102,13);
  rect(a,'#ffc477',x+51,223,168,6);
  aura(a,x+129,219,152,91,'#ffa139',.62)
 }
 rect(a,'#222942',37,238,1591,19);rect(a,'#338089',37,239,1591,7);
 for(let j=0;j<24;j++)poly(a,'#28354c',[[33+j*66,257],[99+j*66,257],[67+j*66,296]]);
 for(let k of [0,1]){rect(a,'#141e39',262+k*1046,144,124,57);rect(a,'#fff2bd',268+k*1046,149,112,47);txt(a,'月 見 町',323+k*1046,171,23,navy)}
}
function ghostStop(a,t){
 const d=t-trainTime;
 if(d<0||d>13.6||Math.cos(yaw)<.08)return;
 a.save();patch(a,-6.99,3.647,6.99,6.978);
 let [x,y]=screen(-4.552,0,4.21);
 let height=Math.min(2.008,Math.sin(pitch)*2.469);
 a.transform(fac*9.104*Math.cos(yaw)/1680,fac*9.104*Math.sin(yaw)*Math.sin(pitch)/1680,0,fac*height/331,x,y);
 a.globalAlpha=smooth(d/2.67)*(1-smooth((d-10)/3.52))*.846;
 for(let i=0;i<331;i+=3)a.drawImage(platformArt.canvas,0,i,1680,3,2*Math.sin(i*.34+t*2.38)+1.631*Math.sin(i*2.32),i,1680,3);
 a.restore()
}


function playNight(t,dt,door){animateCat(t,dt,door);brewStep(t);skiffStep(t,dt);midnightStep(t);daily(t,dt)}
let deskBase=.527,deskIndex=0,deskNext=19;
function setDesk(yes){
 desk=yes;cancelTravel();
 if(!yes)return;
 if(lifted){lifted=false;openTime=time}
 deskAt=time+1.5;deskBase=.527;deskNext=deskAt+19;deskIndex=0;
 travel({y:deskBase,p:.327,z:1,a:V(0,2.37,-.06)},1.5)
}
function advanceDesk(t){
 if(!desk||t<deskAt||trip||returnPose||pointers.size)return;
 if(renderer){
  // Linger at the windows, then follow the power lines around the back.
  let phase=(t-deskAt)*tau/192;
  yaw=gy=deskBase+phase-.493*Math.sin(phase);
  pitch=gp=.327+.089*Math.sin(phase*2);
  zoom=gz=.989+.011*Math.cos(phase*3);
  aim.set(0,2.37,-.06);dirty=true;
 }else if(t>=deskNext){
  // Rest at each viewpoint so the software painter can resolve fine lines.
  let route=[[1.109,.364,.986],[1.79,.322,1.043],[2.67,.407,.978],[3.534,.346,1],[4.441,.347,1.024],[5.654,.312,1],[6.464,.188,1.045],[.527,.327,1]];
  let [y,p,z]=route[deskIndex++%route.length];
  travel({y,p,z,a:V(0,2.37,-.06)},3.14);deskNext=t+19
 }
}
let cueAt=13+Math.random()*9,passBy=-40,passSide=1,gustAt=-30;
function daily(t,dt){
 if(t<cueAt||t-trainTime<15)return;
 cueAt=t+16+Math.random()*23;
 let q=Math.random();
 if(q<.37){
  passBy=t;passSide=Math.random()<.5?1:-1;
  for(let i=0;i<7;i++)sound(0,1.08,.046*Math.sin(.23+.429*i),passSide*(i*2.1-6.3),6.98,.373*i,667-i*52)
 }else if(q<.69){
  gustAt=t;
  if(season===1)for(let k=0;k<3;k++)ding(1556+k*198,2.616,1.72,k*.277,.022/(k+1));
  if(season===0||daylight>.26)for(let k=0;k<3;k++)sound(1760, .241,.025,1.45,-4.4,k*.26,2583-k*161)
 }else if(q<.83&&neko.path.length===0&&neko.stop==='bench'&&t-catCall>16)callCat(storm<.46?'bike':'home');
 else {doorGlance=t;sound(0,1.52,.155,-1,-3,0,243);ding(439,-3.816,-5.27,.64,.021)}
}
function miniDetails(a,t){
 const front=Math.cos(yaw)>.1;
 let u=t-passBy;
 if(u<3.07&&u>=0&&front){
  a.save();a.globalCompositeOperation='lighter';patch(a,-6.99,3.487,6.999,6.999);
  let x=passSide*(u*5.94-9);
  for(let j=0;j<3;j++){
   let [xx,yy]=screen(x-j*.84*passSide,0,5.533);
   aura(a,xx,yy,1.924*fac,.501*fac,j===2?'#ff5839':'#ffdfa1',.34*Math.sin(u*PI/3.07))
  }
  a.restore()
 }
 let age=t-trainTime;
 if(age>=0&&age<1.08){
  a.save();a.globalAlpha=.164*Math.exp(-age*2.3)*Math.pow(Math.cos(age*13),4);
  rect(a,'#000621',0,0,sw,sh);a.restore()
 }
 if(front&&daylight<.64&&!freshSnow){
  for(let i=0;i<4;i++){
   const phase=t*(1.14+i*.18)+i*2.664;
   const [x,y]=screen(-6.879+.226*Math.cos(phase),3.63+.094*Math.sin(phase*3.97)-.042*i,4.093+.147*Math.sin(phase));
   const r=fac*(.004+.012*Math.abs(Math.sin(31*t+i)));
   for(let s of [-1,1])circ(a,'#fff6bfcf',x+s*r*.75,y-s*r*.56,r)
  }
 }
 if(storm>.1&&roofPos<.05&&pitch>.226){
  a.save();patch(a,-5.98,-4.95,2.88,1.604,4.359);
  for(let i=0;i<29*storm;i++){
   const age=(i*.387+t*(.72+i*.032))%1;
   a.globalAlpha=(1-age)*.386;
   ringsAt(a,-5.79+8.53*((i*.59385)%1),-2.831+4.253*((i*.81472)%1),.137*age+.015,4.351,'#aad9ff',.67)
  }
  a.restore()
 }
 if(zoom>2.314&&front&&(pitch<.516||lifted)){
  for(let i=0;i<9;i++){
   let y=(i*.376+t*.922)%1;
   const [x,v]=screen(.617+.526*((.619*i)%1),1.498+y*.084,.61+.065*Math.sin(9*i));
   a.beginPath();a.arc(x,v,fac*(.004+.009*y),0,tau);a.strokeStyle='#ffefbaad';a.lineWidth=dpr*.774;a.stroke()
  }
 }
 if(t-scarletTime<8){
  const f=t-scarletTime;
  if(Math.cos(yaw)<-.35)for(let k=0;k<12;k++){
   let u=(f*.41+k*.31)%1;
   let [x,y]=screen(-4.739+1.161*((k*.354)%1),1.68+.934*u,-5.16);
   star(a,x,y,.04*fac*Math.sin(u*PI),'#ffea90')
  }
 }
}


// The clock covers one rainy evening, midnight and the first blue light of dawn.
let since=0,cycle=0,previousHour=hour,selectedPlant=null,dayMark=0,clockGrab=false,manualH=0,tramTicket=false;
const period=[19.5,21,23,24,26,28.5];
const caches={};
function train(guide=false){
 if(time-trainTime<2)return;
 trainTime=time;tramTicket=true;tripMarked=false;stationSeason=season;
 for(let n=0;n<7;n++)ding(707,4,4,.482*n,.021);
 ding(532,-4,5,.25,.049);ding(712,-4,5,.72,.042);
 if(guide)focusWater(0,4.32,1.89,14.2)
}
let moonAnnounced=false;
function revealMoon(){
 moonAnnounced=false;
 moonTime=Math.max(time,trainTime+13.41);
 if(moonTime>time+.1)return;
 focusWater(.243,4.51,1.95,11.4)
}
function setHour(h,manual=false){
 let old=hour;hour=clamp(h,19.5,28.77);previousHour=old;
 if((hour>=24&&old<24||manual&&Math.abs(hour-24)<.015)&&time-trainTime>2)train(manual&&!clockGrab);
 if(hour>=28.17&&old<28.17){trailTime=time;callCat('pool')}
 if(manual)pausedHour=time+16
}
const foundAt=new Map();
const signs={can:[-4.865,.912,1.974],coffee:[1.863,1.43,.889],poster:[2.73,2.092,-3.254],cover:[-2.98,.015,5.23]};
function discover(k){
 if(!signs[k])return;
 let seen=found.has(k);found.add(k);foundAt.set(k,time);
 if(!seen)ding([523,659,784,1046][found.size-1],signs[k][0],signs[k][2],.26,.067);
 if(found.size===4&&(!seen||time-moonTime>22&&k==='cover'))revealMoon()
}
function splash(x,z,power=1){
 surfMat.uniforms.hitRain.value.set(x,z,time,power);
 rings.push({x,z,t:time,power});if(rings.length>16)rings.shift();
 sound(330+Math.random()*110,.23,.073*power,x,z,0,897);sound(0,.184,.123*power,x,z,0,1052)
}
function touchHit(o){

 if(o.kind==='kitten'){catCloseup();return}
 if(o.kind==='tuna'){feedKitten();return}
 if(o.kind==='season'){setSeason(season+1);return}
 if(o.kind==='sky'){nextWeather();return}
 if(o.kind==='album'){album();return}
 if(o.kind==='paper'){releaseBoat();return}
 if(o.kind==='push'){freeBoat();return}
 if(o.kind==='ticket'){keepTicket();return}
 if(o.kind==='desk'){setDesk(!desk);return}


 const k=o.kind;
 switch(k){
 case 'lid':toggleLid();break;
 case 'dial':{
 const step=period.find(n=>n>hour+.076)??19.5;setHour(step,true);sound(682,.069,.057,-3.84,1.22,0,200);break
 }
 case 'can':canTime=time;sound(860,.125,.044,-4.85,1.8);
 sound(0,.32,.24,-4.85,1.8,.18,331);
 for(let i=0;i<3;i++)sound(156,.133,.183/(1+i),-4.85,1.8,.495+i*.139,77);break;
 case 'bell':bellTime=time;ding(1193,3.041,-.419,0,.134);ding(1571,3.041,-.419,.113,.087);break;
 case 'coffee':pour=time;poured=false;sound(0,.148,.072,1.74,.828,4.085,1551);sound(0,.92,.129,.48,.482,4.117,2786);
 if(zoom<2.4)tourTo(.114,.321,5.15,[1.249,1.633,.612],10);sound(152,1.063,.052,1.71,.727,0,71,'triangle');sound(631,.087,.037,1.7,.66,3.3);break;
 case 'canopy':unfold=!unfold;sound(0,.432,.256,-2.52,2,0,1440);sound(226,.135,.094,-2.55,1.99,.25,91);break;
 case 'flower':selectedPlant=o.plant;flowerTime=time;sound(0,.365,.111,o.x,o.z,0,4850);break;
 case 'drain':freeBoat();drainTime=time;splash(-.36,3.658,.61);sound(0,1.43,.282,-.352,3.775,0,481);break;
 case 'poster':hour=24;pausedHour=time+12;train(true);break;
 case 'door':wetDoor=time;break;
 case 'water':case 'cover':splash(o.x,o.z);
 if(skiff.live&&Math.hypot(o.x-skiff.x,o.z-skiff.z)<1.7){
 if(skiff.stuck)freeBoat();else skiff.boost=1.71
 }break;
 case 'shelter':callCat('home');catNap=4;tourTo(-.551,.154,4.39,[-5.824,.719,1.851],12);break;
 case 'pane':eraseGlass(o);break;
 case 'food':tourTo(.035,.235,5.323,[-3.231,1.245,.652],12);break;
 case 'oden':tourTo(-.084,.508,5.231,[1.037,1.614,.613],11);break;
 }
 discover(k);if(signs[k])remember()
}
function targetPoint(){
 let d=V(0,0,-1).applyQuaternion(cam.quaternion);let len=Math.min(3,(aim.y-.8)/Math.max(.14,-d.y));return aim.clone().addScaledVector(d,len*.64)
}
function clockwork(t,dt){
 if(!clockGrab&&t>pausedHour){
 let next=hour+dt/43;
 if(next>=28.766){next=19.5;cycle++;drainTime=-100}
 setHour(next)
 }
 let a=t-moonTime;
 if(a>=0&&a<2&&!moonAnnounced){
 moonAnnounced=true;
 callCat("pool");
 trailTime=t+1.2;
 if(!desk&&moonTime-trainTime<14)focusWater(.243,4.51,1.94,11.4);
 [523,659,784,1047].forEach((f,i)=>ding(f,1,5,.6+i*.284,.063))
 }
 let clearing=smooth(a/1.75)*(1-smooth((a-9.7)/3));
 dusk=1-smooth((hour-19.5)/1.57);daylight=smooth((hour-27.03)/1.54);
 storm=clamp((.476+.5*smooth((hour-19.5)/1.55)-.67*smooth((hour-23.8)/2.378)-.308*smooth((hour-26.1)/2.213))*(1-clearing));
 if(t-trainTime>0&&t-trainTime<13)storm*=.64;
 setAir(t,dt,clearing);
 rainRate.value=storm;skyTint.value.set(dusk,daylight,clearing);
 for(let g=0;g<weather.children.length;g++){
 let mesh=weather.children[g];mesh.geometry.setDrawRange(0,Math.floor(mesh.geometry.attributes.position.count*storm*(g?1-roofPos:1)*.5)*2)
 }
 for(let l of flareLights){l.visible=roofPos<.96;l.material.opacity=l.userData.base*(1-roofPos)}
 hinge=clamp(hinge+dt*(unfold?1:-1)*1.94);
 let fall=t-flowerTime;
 for(let p of plants){
 const f=p===selectedPlant?Math.exp(-2.51*fall)*Math.sin(fall*19):0;
 p.mesh.position.set(.081*f,Math.abs(f)*.031,.055*f);p.mesh.rotation.z=f*.025;
 }
 panelGlow.material.opacity=.36*(1-smooth(t-canTime));coffeeGlow.material.opacity=t-pour<3.28?.33:0;
 const eye=targetPoint();
 if(zoom>1.13&&Math.hypot(eye.x+5.964,eye.z-1.88)<2.21)catNap+=dt;else catNap=Math.max(0,catNap-dt*1.55);
 audioStep(t)
}

// A miniature stereo sound field. Everything is synthesized locally.
let acx=null,bus=null,noiseBank=null,mute=false,layers=[],nextDrop=0,nextTrack=0,lastSound=0;
function audioStart(){
 if(acx){if(acx.state==='suspended')acx.resume().catch(()=>{});return}
 const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
 try{
 acx=new Audio();bus=acx.createGain();bus.gain.value=mute?0:.56;bus.connect(acx.destination);
 noiseBank=acx.createBuffer(1,acx.sampleRate*4,acx.sampleRate);
 let q=noiseBank.getChannelData(0);for(let i=0;i<q.length;i++)q[i]=Math.random()*2-1;
 function bed(x,y,z,tone,filter,freq,vol){
 const src=tone?acx.createOscillator():acx.createBufferSource(),f=acx.createBiquadFilter(),amp=acx.createGain(),pan=acx.createStereoPanner();
 if(tone){src.type='sine';src.frequency.value=tone}else{src.buffer=noiseBank;src.loop=true;src.playbackRate.value=.8+Math.random()*.36}
 f.type=filter;f.frequency.value=freq;f.Q.value=.58;amp.gain.value=0;src.connect(f);f.connect(amp);amp.connect(pan);pan.connect(bus);src.start();
 layers.push({x,y,z,vol,amp,pan,src,f})
 }
 bed(-4.17,2.74,1.79,0,'bandpass',2800,.167);bed(3.61,1.42,3.64,0,'lowpass',1100,.235);bed(0,4.21,-1.57,0,'bandpass',5200,.104);
 bed(-1.49,1.26,-3.82,92,'lowpass',194,.044);bed(-2,1.42,-3.72,0,'lowpass',230,.164);
 bed(-5.984,.39,1.895,0,'bandpass',110,.39);bed(-5.984,.39,1.895,58,'lowpass',88,.074);
 bed(.01,0,5.25,0,'lowpass',405,.68);bed(.01,0,5.25,131,'lowpass',350,.041);
 bed(1.628,1.55,.79,0,'bandpass',1324,.17);
 bed(1.974,2.977,-5.725,0,'bandpass',812,.104);bed(-.349,.164,3.961,0,'bandpass',411,.207);
 bed(3.615,1.515,-3.941,0,'bandpass',4165,.027);
 }catch{acx=null;bus=null;layers=[]}
}
function panValue(x,z){return clamp(((x-aim.x)*Math.cos(yaw)-(z-aim.z)*Math.sin(yaw))*zoom*.128,-.94,.94)}
function sound(freq,dur,volume,x=0,z=0,delay=0,end=freq,type='sine'){
 if(!acx||!bus||mute)return;
 let a=acx,g=a.createGain(),p=a.createStereoPanner(),ts=a.currentTime+delay,o=freq?a.createOscillator():a.createBufferSource();
 if(freq){
 o.type=type;o.frequency.setValueAtTime(freq,ts);o.frequency.exponentialRampToValueAtTime(Math.max(8,end),ts+dur);o.connect(g)
 }else{
 o.buffer=noiseBank;let f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=end||560;f.Q.value=.71;o.connect(f);f.connect(g)
 }
 g.gain.setValueAtTime(.0001,ts);g.gain.exponentialRampToValueAtTime(volume,ts+.009);g.gain.exponentialRampToValueAtTime(.0001,ts+dur);
 p.pan.value=panValue(x,z);g.connect(p);p.connect(bus);o.start(ts);o.stop(ts+dur+.03);
 o.onended=()=>{o.disconnect();g.disconnect();p.disconnect()}
}
function ding(f,x,z,delay=0,v=.097){
 for(let [mul,amp,d] of [[1,1,1.58],[2.01,.31,1.01],[3.89,.116,.52]])sound(f*mul,d,v*amp,x,z,delay)
}
function audioStep(t){
 if(!acx||!bus||t-lastSound<.032)return;lastSound=t;
 let g=acx.currentTime,tram=clamp((t-trainTime)/13),ground=targetPoint(),frontSide=clamp(.4+.72*Math.cos(yaw)),travel=Math.sin(PI*tram);
 layers.forEach(({x,y,z,amp,vol,pan,src},i)=>{
 if(i===7||i===8)x=-8+tram*16;
 if(i===5||i===6){x=neko.x;z=neko.z}
 let distance=Math.hypot(x-ground.x,z-ground.z),near=clamp(2.2/zoom+.44,.75,2.6);
 let gain=.095+.905/(1+Math.pow(distance/near,2));
 if(i<3)gain=(.22+gain)*storm*(i===2?1-roofPos*.9:1);
 if(i===3||i===4)gain*=.15+frontSide*.67+roofPos*.52;
 if(i===5||i===6)gain*=(neko.stop==='home'||catPurr>t?1:clamp(catNap-1.8)*.54)*(.41+.39*Math.pow(Math.sin(73*t),2)+.19*Math.sin(t*4));
 if(i===7||i===8)gain=travel*travel;
 if(i===9)gain=(t-pour>.13&&t-pour<3.31)?.88:0;
 if(i===10)gain*=([1,.68,1.43,.31][season])*(.56+Math.exp(-.56*(t-gustAt)));
 if(i===11)gain*=(wetness*.666+Math.exp(-.48*(t-drainTime)));
 if(i===12)gain*=season===1?(1-storm)*(.47+.45*Math.sin(t*18))*(.58+.4*Math.cos(t*1.131)):0;
 amp.gain.setTargetAtTime(gain*vol,g,.042);pan.pan.setTargetAtTime(panValue(x,z),g,.078);
 if(i===8)src.frequency.setTargetAtTime(137-19*tram+Math.sin(t*1.1)*2,g,.18)
 });
 if(t>=nextDrop&&storm>.002){
 nextDrop=t+rand(.09,.48)/(.28+storm);sound(rand(837,1740),.11,rand(.003,.013),rand(-5,3),1.68,0,rand(1800,2920))
 }
 if(tram>.08&&tram<.95&&t>nextTrack){
 nextTrack=t+.484;let x=-8+16*tram;
 for(let k of [0,.106]){sound(0,.17,.17*travel,x,4.8,k,387);sound(149,.138,.064*travel,x,4.8,k,79)}
 }
}
function setQuiet(){if(bus)bus.gain.setTargetAtTime(mute||document.hidden?0:.56,acx.currentTime,.053)}
addEventListener('visibilitychange',setQuiet);

// Software path for browsers without WebGL 2. The two renderers share geometry,
// cameras, depth ordering, texture atlas, entrance animation and rainfall.
let CPU;
function cpuRender(moved,t,door){
 if(!CPU)CPU=softwareView();
 CPU(moved,t,door)
}
function softwareView(){
 const ctx=drawingCanvas.getContext('2d',{alpha:false}),cache=canvas(16,16);
 const sprites=atlas.getImageData(0,0,4096,ymax+1).data,asphalt=S.getImageData(0,0,2048,2048).data;
 const rainPts=weather.children.map(obj=>obj.geometry.attributes);
 let W,H,depth,buf,bytes,pix,ref,view,px,dx,dy,dz,ex,ey,ez,fx,fy,fz,tx,ty,tz,high,latest=-2,depthSave,skyMap;
 const noise=new Float32Array(512*512);for(let i=0;i<noise.length;i++)noise[i]=R();
 function value(x,z){
 let i=Math.floor(x),k=Math.floor(z),u=x-i,v=z-k;
 i&=511;k&=511;let a=k*512,b=((k+1)&511)*512,j=(i+1)&511;
 return (noise[a+i]*(1-u)+noise[a+j]*u)*(1-v)+(noise[b+i]*(1-u)+noise[b+j]*u)*v
 }

// Software lens: a summed-area image allows a different aperture radius at
// each depth. Only the cached environment is blurred, never the focus actor.
 function depthBlur(){
  if(!high||zoom<2.32||aim.y>3.5)return;
  let sums=new Uint32Array((W+1)*(H+1)),stride=W+1;
  const amount=Math.min(1,(zoom-2.3)/2.7)*H/940;
  const radii=new Uint8Array(W*H);
  for(let i=0;i<H*W;i++){
   if(depth[i]<-450)continue;
   const d=Math.abs(depth[i]+36);
   radii[i]=Math.floor(amount*Math.min(8.1,Math.max(0,(d-.862)*2.765)))
  }
  for(let k=0;k<3;k++){
   for(let y=0;y<H;y++){
    let sum=0;for(let x=0,i=y*W,j=(y+1)*stride+1;x<W;x++,j++,i++){
     sum+=bytes[4*i+k];sums[j]=sum+sums[j-stride]
    }
   }
   for(let y=0;y<H;y++)for(let x=0,i=y*W;x<W;x++,i++){
    let r=radii[i];if(!r)continue;
    let l=Math.max(x-r,0),q=Math.min(x+r+1,W),u=Math.max(0,y-r)*stride,v=Math.min(H,y+r+1)*stride;
    let avg=(sums[v+q]+sums[u+l]-sums[v+l]-sums[u+q])*stride/((q-l)*(v-u));
    bytes[4*i+k]=.122*bytes[4*i+k]+.878*avg
   }
  }
 }


 function paintContact(){
 if(!high)return;
 let s=Math.max(2,Math.min(13,px*.061|0));
 let offsets=[1,W,W+1,W-1,s,s*W,s*W+s,s*W-s];
 for(let y=s;y<H-s;y++)for(let i=W*y+s;i<(y+1)*W-s;i++){
 let d=depth[i];if(d< -100)continue;
 let oc=0,cut=0;
 for(let l=0;l<8;l++){
 let off=offsets[l],a=depth[i+off]-d,b=depth[i-off]-d;
 if(l<4&&Math.min(a,b)<-.24)cut+=.014;
 if(a+b>.011&&a+b<1.1&&Math.max(a,b)<.913)oc+=Math.min(1,(a+b)*17)*.047
 }
 let j=4*i,bright=bytes[j]*.0031+bytes[j+1]*.00082;
 let mul=(1-cut-oc*(1-.5*bright)),grain=(noise[i%262144]-.5)*4;
 bytes[j]=bytes[j]*mul+grain;bytes[j+1]=bytes[j+1]*mul+grain;bytes[j+2]=bytes[j+2]*(mul*.7+.3)+grain
 }
}

 function draw(mesh,mirrored=false,ox=0,oy=0,oz=0){
 if(!mesh.visible)return;
 let alpha=mesh.material===filmMat?.4:mesh.userData.lid?lidMat.uniforms.alphaPaint.value:1;
 const obj=mesh.parent===scene||mesh.userData.lid;
 const mat=obj?mesh.matrix.elements:null;

 let g=mesh.geometry,f=g.attributes,xyz=f.position.array,uv=f.uv.array,ink=f.mode.array,grid=f.cell.array,tint=f.tint.array,ids=high||mesh.parent===scene?g.index.array:((mirrored?g.userData.reflection:g.userData.preview)??g.index.array);
 if(!ids.length)return;
 let positions=mesh.userData.pts??=new Float32Array(xyz.length);
 const sign=mirrored?-1:1;
 // During a drag, transform only the vertices of visible detail levels.
 let gather=!high&&ids.length<xyz.length*.6,active=null;
 if(gather){
  const key=mirrored?'wetVertices':'fastVertices';
  if(!g.userData[key]){
   let mask=new Uint8Array(xyz.length/3),used=[];
   for(let i of ids)if(!mask[i]){used.push(i*3);mask[i]=1}
   g.userData[key]=new Uint32Array(used)
  }
  active=g.userData[key]
 }
 for(let k=0,count=active?active.length:xyz.length/3;k<count;k++){
 let i=active?active[k]:k*3;
 let x=xyz[i]+ox,y=(xyz[i+1]+oy)*sign,z=xyz[i+2]+oz;
 if(mat){let m=x,r=y*sign,q=z;
 x=mat[0]*m+mat[4]*r+mat[8]*q+mat[12];y=(mat[1]*m+mat[5]*r+mat[9]*q+mat[13])*sign;z=mat[2]*m+mat[6]*r+mat[10]*q+mat[14]}
 positions[i]=x*dx+y*dy+z*dz+tx;
 positions[i+1]=x*ex+y*ey+z*ez+ty;
 positions[i+2]=x*fx+y*fy+z*fz+tz
 }
 for(let k=0;k<ids.length;k+=3){
 let i0=ids[k],i1=ids[k+1],i2=ids[k+2],a=i0*3,b=i1*3,c=i2*3;
 if(mirrored&&xyz[a+1]<.16&&xyz[b+1]<.16&&xyz[c+1]<.16)continue;
 let x0=positions[a],y0=positions[a+1],z0=positions[a+2],x1=positions[b],y1=positions[b+1],x2=positions[c],y2=positions[c+1];
 if(x0<0&&x1<0&&x2<0||x0>W&&x1>W&&x2>W||y0<0&&y1<0&&y2<0||y0>H&&y1>H&&y2>H)continue;
 let xA=x1-x0,yA=y1-y0,xB=x2-x0,yB=y2-y0;
 let ar=xA*yB-yA*xB;
 if(ar*sign>(high?-.0004:mirrored?-1.2:-.122))continue;
 let xlo=Math.max(0,Math.ceil(Math.min(x0,x1,x2))),xhi=Math.min(W-1,Math.floor(Math.max(x0,x1,x2)));
 let ylo=Math.max(0,Math.ceil(Math.min(y0,y1,y2))),yhi=Math.min(H-1,Math.floor(Math.max(y0,y1,y2)));
 if(xlo>xhi||ylo>yhi)continue;
 let sX=yB/ar,sY=-xB/ar,tX=-yA/ar,tY=xA/ar,za=positions[b+2]-z0,zb=positions[c+2]-z0;
 let decal=ink[a+1]>.5,st=decal?uv:grid,l=i0*2,m=i1*2,n=i2*2;
 let u=st[l],v=st[l+1],ua=st[m]-u,va=st[m+1]-v,ub=st[n]-u,vb=st[n+1]-v;
 let edge=decal||mirrored||!high?0:ink[a],widthU=1/(Math.abs(sX*ua+tX*ub)+Math.abs(sY*ua+tY*ub)+1e-7);
 let widthV=1/(Math.abs(sX*va+tX*vb)+Math.abs(sY*va+tY*vb)+1e-7);
 let border=edge*(high?1.58:.9)+.28;
 let r=tint[a]*255,gr=tint[a+1]*255,bl=tint[a+2]*255;
 let ra=tint[b]*255-r,ga=tint[b+1]*255-gr,ba=tint[b+2]*255-bl;
 let rb=tint[c]*255-r,gb=tint[c+1]*255-gr,bb=tint[c+2]*255-bl;
 for(let y=ylo;y<=yhi;y++){
 let st1=sX*(xlo-x0)+sY*(y-y0),st2=tX*(xlo-x0)+tY*(y-y0);
 for(let x=xlo,j=y*W+xlo;x<=xhi;x++,j++,st1+=sX,st2+=tX){
 if(st1<-.000001||st2<-.000001||st1+st2>1.000001)continue;
 let dp=z0+st1*za+st2*zb;
 if(dp<depth[j])continue;
 let red=r+ra*st1+rb*st2,green=gr+ga*st1+gb*st2,blue=bl+ba*st1+bb*st2;
 if(decal){
 let uu=(u+ua*st1+ub*st2)*4096|0,vv=(1.-v-va*st1-vb*st2)*4096|0,p=(vv*4096+uu)*4;
 if(sprites[p+3]<115)continue;
 red=sprites[p]*red/255;green=sprites[p+1]*green/255;blue=sprites[p+2]*blue/255
 }else if(edge){
 let U=u+ua*st1+ub*st2,V=v+va*st1+vb*st2;
 let line=Math.min(Math.min(U,1-U)*widthU,Math.min(V,1-V)*widthV);
 if(line<border){let h=.89*(1-line/border)*Math.min(1,widthU*.35,widthV*.35);
 red+=(10-red)*h;green+=(13-green)*h;blue+=(34-blue)*h}
 }
 let ix=j*4;if(alpha<.995){red=red*alpha+bytes[ix]*(1-alpha);green=green*alpha+bytes[ix+1]*(1-alpha);blue=blue*alpha+bytes[ix+2]*(1-alpha)}
 if(alpha>.5)depth[j]=dp;bytes[ix]=red;bytes[ix+1]=green;bytes[ix+2]=blue;bytes[ix+3]=255
 }
 }
 }
 }
 function background(){
 const a=cache;
 let sky=a.createRadialGradient(W*.47,H*.484,.04*H,W*.47,H*.47,.84*Math.max(H,W*.71));
 sky.addColorStop(0,'#274478');sky.addColorStop(.59,'#111f3b');sky.addColorStop(1,'#05091a');
 rect(a,sky,0,0,W,H);a.save();a.translate(W*.5,ty+px*.67);a.scale(1,.41);
 let sh=a.createRadialGradient(0,0,px*2,0,0,px*10.8);sh.addColorStop(0,'#040617e6');sh.addColorStop(1,'#02051700');
 rect(a,sh,-px*11,-px*11,px*22,px*22);a.restore();
 return a.getImageData(0,0,W,H)
 }
 function drawStreet(){
 const det=dx*ez-ex*dz;
 const xstep=ez/det,zstep=-ex/det;
 for(let layer=0;layer<2;layer++){
 const h=layer*.135;
 for(let y=0;y<H;y++){
 let a=-(tx+dy*h),b=y-ty-ey*h;
 let x=(a*ez-b*dz)/det,z=(b*dx-a*ex)/det;
 for(let i=0,j=y*W;i<W;i++,x+=xstep,z+=zstep,j++){
 if(x< -7||x>=7||z< -7||z>=7)continue;
 if(layer&&(z< -4.94||z>3.46||x>4.27||(x>3.11&&z>2.29&&Math.hypot(x-3.11,z-2.29)>1.16)))continue;
 let dd=fx*x+fy*h+fz*z+tz;
 if(depth[j]>dd)continue;
 let s=((((z+7)*ppm|0)*2048)+((x+7)*ppm|0))*4;
 let grain=noise[(i&511)+((y&511)<<9)]-.5;
 let st=x*1.19,zs=z*3.69;
 let body=!high?.5+.12*grain:.57*value(st,zs)+.23*value(st*2.8,zs*2.8)+.145*value(st*7.4,zs*7.4)+.055*value(st*19.1,zs*19.1);
 let water=smooth((body-.445)/.134),m=px*(1.-water*.75),cold=8*grain;
 let rw=high?value(st*8,zs*12)-.5:0,rh=high?value(st*5,zs*13)-.5:0;
 let xx=Math.round(i+m*(.17*rw+.079*grain)),yy=Math.round(y+m*(.852*rh+.189*grain)-layer*px*.23);
 let j2=(xx+yy*W)*4,blur=((.018+.073*(1.-water))*px|0)*W*4;
 let w0=(.082+.428*water)*(1.-layer*.244)*(.39+.68*wetness),w1=(.071+.189*water)*(1.-layer*.198)*(.37+.72*wetness);
 const ink=(.762+.214*grain)*(1-w0*.76);
 for(let k=0;k<3;k++){
 let refl=(ref[j2+k]||0)*.54+((ref[j2+k+blur]||0)+(ref[j2+k-blur]||0))*.23;
 let tint=k===0?22:k===1?41:79;
 if(!ref[j2+3])refl=tint;
 let val=asphalt[s+k]*ink+refl*w0+refl*refl*w1/255+cold;
 bytes[j*4+k]=val
 }
 depth[j]=dd
 }
 }
 }
 }
 function project(x,y,z){return [tx+dx*x+dy*y+dz*z,ty+ex*x+ey*y+ez*z,tz+fx*x+fy*y+fz*z]}
 function visible([x,y,z],slack=.04){
 return x>=0&&y>=0&&x<W&&y<H&&depth[(y|0)*W+(x|0)]<=z+slack
 }
 function drawGlass(c,t){
 c.save();c.lineCap='round';
 for(let o of glass){
 let pos=o.position,w=o.material.uniforms.sz.value.x,h=o.material.uniforms.sz.value.y;
 let isDoor=o.parent!==scene,side=o.rotation.y>0,base=isDoor?o.parent.position:pos;
 let x0=pos.x+(isDoor?base.x:0),z0=pos.z+(isDoor?base.z:0);
 function wp(u,v){return project(x0+(side?0:u*w),pos.y+v*h,z0-(side?u*w:0))}
 let v=wp(0,0);if(!visible(v,.12)&&!visible(wp(.23,.27),.1)&&!visible(wp(-.27,.16),.11))continue;
 let top=wp(0,.5),bottom=wp(0,-.5);let mid=wp(0,.01);let vx=side?-dz:dx,vy=side?-ez:ex;
 c.save();c.beginPath();
 for(let i=0;i<18;i++)for(let k=0;k<15;k++){
 let u=(i+.5)/18-.5,v=(k+.5)/15-.5;
 if(!visible(wp(u,v),.096))continue;
 let a=wp(u-1/36,v-1/30),b=wp(u+1/36,v-1/30),d=wp(u+1/36,v+1/30),e=wp(u-1/36,v+1/30);
 c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.lineTo(e[0],e[1]);c.closePath()
 }
 c.clip();c.transform(vx,vy,dy,ey,mid[0],mid[1]);
 c.beginPath();c.rect(-w*.5,-h*.5,w,h);c.clip();
 c.save();c.globalAlpha=.083+.051*storm;c.scale(1,-1);c.drawImage(o.userData.weather.canvas,-w*.5,-h*.5,w,h);c.restore();
 for(let s of [-.38,.342])poly(c,'#e2ffff17',[[s*w-.36,-h/2],[s*w-.1,-h/2],[s*w+.65,h/2],[s*w+.39,h/2]]);

// A few tiny highlights and dark caustics beneath the pane. On close shots
// refract the rendered store through an elliptical slice of the droplet.
 for(let j=0;j<w*41*storm;j++){
  let f=(noise[j*7+142]+t*(.064+noise[j*7]*.158))%1;
  let r=(.005+noise[j]*.009)*(.68+.64*f);
  let cx=(noise[j+865]-.5)*w+Math.sin(7*f+j)*.009,cy=(.5-f*.75-f*f*.25)*h;
  let sm=1-smooth((f-.37)/.17),dropLength=.033+noise[j]*.226;
  if(j%4===0&&sm>.002)circ(c,'#d6ebfcd2',cx+sm*.026,cy-.062*sm,r*.634);
  rect(c,'#ffeed22b',cx-.0027,cy,.0057,dropLength);
  if(high&&zoom>2.45&&j%3===0){
   let [xx,yy]=wp(cx/w,cy/h);c.save();
   c.beginPath();c.ellipse(cx,cy,r*1.12,r*1.431,0,0,tau);c.clip();
   c.setTransform(1,0,0,1,0,0);
   c.drawImage(cache.canvas,xx-3.41,yy-7.8,8,8,xx-12,yy-12,24,24);c.restore()
  }
  c.beginPath();c.ellipse(cx,cy,r,r*(1.08+.68*f),0,0,tau);c.strokeStyle='#372c4154';c.lineWidth=.0037;c.stroke();
  circ(c,'#fff7dabb',cx-r*.257,cy+r*.637,.56*r);
  circ(c,'#d9faff88',cx+.39*r,cy-r*.784,.32*r)
 }

 c.restore()
 }
 c.restore()
 }
 function overlay(t,door){
 ctx.drawImage(cache.canvas,0,0);
 for(let e of rings){
 let age=t-e.t;if(age<.01||age>=1.42)continue;
 const pt=project(e.x,.012,e.z);if(!visible(pt,.144))continue;
 let r=Math.pow(age,.665)*e.power*.786*px,h=Math.sin(pitch),band=.056*px;
 ctx.save();
 let clip=e.z>3.46?[-7,3.466,7,7]:e.x>4.27?[4.27,-7,7,3.55]:[-7,-7,7,-4.96];
 let [x0,z0,x1,z1]=clip;
 ctx.beginPath();for(let [xx,zz] of [[x0,z0],[x0,z1],[x1,z1],[x1,z0]]){let p=project(xx,0,zz);ctx.lineTo(p[0],p[1])}
 ctx.closePath();ctx.clip();ctx.beginPath();
 for(let w of [r+band,Math.max(.02,r-band*1.5)]){
 ctx.moveTo(pt[0]+w,pt[1]);ctx.ellipse(pt[0],pt[1],w,w*h,0,0,tau);ctx.closePath()
 }
 ctx.clip('evenodd');ctx.globalAlpha=(1-smooth(age/1.42))*.9;
 ctx.drawImage(cache.canvas,-.013*px,.042*px*Math.cos(age*14));ctx.restore()
 }
 drawGlass(ctx,t);
 ctx.globalCompositeOperation='lighter';
 for(let light of lights.children){
 let p=light.position,pt=project(p.x,p.y,p.z);
 if(!light.visible||!visible(pt,.36))continue;
 let col=light.material.color.clone().convertLinearToSRGB(),a=light.material.opacity;
 if(p.y>3.3&&p.y<4.1)a*=.86+.13*Math.sin(t*5)+.07*Math.sin(t*18);
 let [x,y]=pt;ctx.save();ctx.translate(x,y);ctx.scale(px*light.scale.x/2,px*light.scale.y/2);
 let gradient=ctx.createRadialGradient(0,0,0,0,0,1),cc=(col.r*255|0)+','+(col.g*255|0)+','+(col.b*255|0);
 for(let [s,f] of [[0,1],[.23,.54],[.52,.16],[1,0]])gradient.addColorStop(s,'rgba('+cc+','+(a*f)+')');
 rect(ctx,gradient,-1,-1,2,2);ctx.restore()
 }
 ctx.lineWidth=Math.max(.7,W/1850);
 for(let g=0;g<2;g++){
 let o=rainPts[g],p=o.position.array,q=o.phase.array;
 for(let band=0;band<3;band++){
 ctx.strokeStyle='rgba(172,212,255,'+((g?.35:.119)+band*.073)+')';ctx.beginPath();
 for(let j=band*6,k=band*8;j<p.length*(g?(1-roofPos)*storm:storm);j+=18,k+=24){
 let f=(q[k]+t*q[k+1]*(g?.72:.97))%1,h=(g?3.08:8.6)-p[j+1],y=h*(1-(g?f*f:f)),l=q[k+2];
 let x=p[j]-(g?0:.071*y),z=p[j+2]+(g?0:.018*y),v=project(x,y+p[j+1],z);
 if(f<.092||!visible(v)||(!g&&roofPos>.4&&p[j+1]>4))continue;
 ctx.moveTo(v[0],v[1]);ctx.lineTo(v[0]+(dy-(g?0:dx*.071))*l,v[1]+ey*l);
 }
 ctx.stroke()
 }
 }
 for(let j=0;j<270*storm;j++){
 let x=noise[j*5+1203]*14-7,z=noise[j*5+499]*14-7;
 if(x<2.96&&x>-6&&z<1.61&&z>-5.18)continue;
 let walk=x<4.25&&z<3.43&&z>-4.87;
 let f=(noise[j+1723]+t*(.7+noise[j+373]*.82))%1;
 let [u,v,z0]=project(x,walk?.142:.01,z);
 if(!visible([u,v,z0],.045))continue;
 let r=px*(.03+.245*f);ctx.strokeStyle='rgba(160,212,255,'+(.48*(1-f))+')';ctx.beginPath();ctx.ellipse(u,v,r,r*Math.sin(pitch),0,0,tau);ctx.stroke();
 if(f>.31){ctx.beginPath();ctx.ellipse(u,v,r*.62,r*.62*Math.sin(pitch),0,0,tau);ctx.stroke()}
 }
 ctx.globalCompositeOperation='source-over'
 }
 let lastD=-1,lastSignal=-1,stamp=-5;
 const paintFrame=function(changed,t,door){
 const moving=changed&&latest>=0;let polished=!moving;
 if(changed||!high&&t-latest>.085){
 high=polished;latest=t;let density=Math.min(high?Math.max(1.63,devicePixelRatio):.592,Math.sqrt((high?2260000:323000)/(innerWidth*innerHeight)));
 W=Math.ceil(innerWidth*density);H=Math.ceil(innerHeight*density);
 if(drawingCanvas.width!==W||drawingCanvas.height!==H||!depth){
 drawingCanvas.width=W;drawingCanvas.height=H;cache.canvas.width=W;cache.canvas.height=H;
 depth=new Float32Array(W*H);depthSave=new Float32Array(W*H);ref=new Uint8ClampedArray(W*H*4);skyMap=new Uint8ClampedArray(W*H*4)
 }
 px=H*zoom/span;let m=cam.matrixWorldInverse.elements;
 dx=m[0]*px;dy=m[4]*px;dz=m[8]*px;tx=W/2+m[12]*px;
 ex=-m[1]*px;ey=-m[5]*px;ez=-m[9]*px;ty=H/2-m[13]*px;
 fx=m[2];fy=m[6];fz=m[10];tz=m[14];
 depth.fill(-5000);bytes=ref;ref.fill(0);
 for(let mesh of root.children)draw(mesh,true);
 depth.fill(-5000);buf=background();bytes=buf.data;
 for(let mesh of root.children)draw(mesh);
 drawStreet();paintContact();depthBlur();depthSave.set(depth);skyMap.set(bytes);lastD=-1
 }
 let signal=typeof signalNow=='undefined'?0:signalNow;
 if(door!==lastD||lastSignal!==signal||t-stamp>1/24){stamp=t;
 bytes.set(skyMap);depth.set(depthSave);
 for(let {leaf} of doors){let p=leaf.position;for(let o of leaf.children)if(o.material===shader)draw(o,false,p.x,p.y,p.z)}
 if(typeof bulbs!=='undefined')for(let o of bulbs)if(o.visible)draw(o);
 for(let o of actors)if(o.visible)draw(o);
 cache.putImageData(buf,0,0);lastD=door;lastSignal=signal
 }
 overlay(t,door)
 };
 paintFrame.updateAtlas=({data,width,height},x,y)=>{
  for(let j=0;j<height;j++)sprites.set(data.subarray(j*width*4,(j+1)*width*4),((y+j)*4096+x)*4)
 };
 return paintFrame
}

// Rain is drawn in world space and clipped at roof height.
const weather=new T.Group();scene.add(weather);
function rain(count,drip=false){
 const g=new T.BufferGeometry(),verts=[],phase=[];
 for(let i=0;i<count;i++){
 let x=drip?rand(-5.95,2.9):rand(-6.93,6.93),z=drip?1.734:rand(-6.93,6.93);
 if(drip&&i%3===0){z=rand(-5,1.67);x=2.973}
 let roof=!drip&&x>-6.1&&x<3&&z>-5.24&&z<1.86;
 let floor=roof?4.24:(x<4.24&&z<3.43&&z>-4.9?.135:0);
 let a=R(),v=rand(.69,1.2),l=drip?rand(.023,.101):rand(.071,.334);
 for(let j=0;j<2;j++){verts.push(x,floor,z);phase.push(a,v,l,j)}
 }
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('phase',new T.Float32BufferAttribute(phase,4));
 let m=new T.ShaderMaterial({uniforms:{t:clock,drip:{value:+drip},cutaway:roofOpen},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`attribute vec4 phase;uniform float t,drip,cutaway;varying float alpha;
 void main(){
 vec3 p=position;float d=phase.w*phase.z;
 float f=fract(phase.x+t*phase.y*(drip>.5?.72:.97));
 float ht=(drip>.5?3.08:8.6)-p.y;
 float h=ht*(1.-(drip>.5?f*f:f));
 p.y+=h+d;
 if(drip<.5)p.xz+=vec2(-.071,.018)*(h+d);
 alpha=(position.y>4.&&cutaway>.4?0.:1.)*(.26+.5*(phase.y-.7))*(.4+.6*phase.w)*(drip>.5?1.:smoothstep(.0,.22,f));
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:`varying float alpha;void main(){gl_FragColor=vec4(.61,.79,1.,alpha);}`});
 let obj=new T.LineSegments(g,m);obj.frustumCulled=false;weather.add(obj)
}
rain(1950);rain(86,true);
const sky=new T.Mesh(quad,new T.ShaderMaterial({
 uniforms:{aspect:{value:1}},depthTest:false,depthWrite:false,
 vertexShader:`varying vec2 st;void main(){st=uv-.5;gl_Position=vec4(position.xy*2.,.9999,1.);}`,
 fragmentShader:`uniform float aspect;varying vec2 st;
 void main(){
 vec2 p=st*vec2(max(1.,aspect),max(1.,1./aspect));
 float r=length(p*vec2(.81,1.));
 vec3 c=mix(vec3(.157,.243,.41),vec3(.031,.043,.117),smoothstep(.06,.927,r));
 c+=vec3(.04,.023,.067)*smoothstep(-.5,.4,p.y)*(1.-smoothstep(.05,.41,r));
 float noise=fract(sin(dot(gl_FragCoord.xy,vec2(34.84,91.4)))*2537.35);
 c+=(noise-.5)*.009;
 gl_FragColor=vec4(c,1.);}`
}));sky.frustumCulled=false;sky.renderOrder=-10000;scene.add(sky);
const dropShadow=new T.Mesh(quad,new T.MeshBasicMaterial({color:0x03051d,map:blob,transparent:true,opacity:.96,depthWrite:false}));dropShadow.rotation.x=-PI/2;dropShadow.position.y=-.92;dropShadow.scale.set(27,27,1);scene.add(dropShadow);
// Depth-aware outlines and nearby contact shadows. Calculated in screen space so
// that bearings, frames and individual items stay legible while inspecting them.
let surface,finish,screenView,paperPass;
if(renderer){
 surface=new T.WebGLRenderTarget(4,4,{minFilter:T.LinearFilter,depthBuffer:true,samples:Math.min(renderer.capabilities.maxSamples,innerWidth<840?2:4)});
 surface.depthTexture=new T.DepthTexture(4,4,T.UnsignedIntType);
 paperPass=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{focus:{value:0},rainLens:rainRate,seconds:clock,sceneRay:{value:new T.Matrix4()},inkTex:{value:surface.texture},dep:{value:surface.depthTexture},pixel:{value:new T.Vector2(1,1)},radius:{value:3}},
 vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy*2.,0.,1.);}`,
 fragmentShader:`varying vec2 st;uniform sampler2D inkTex,dep;uniform vec2 pixel;uniform float radius,focus,seconds,rainLens;uniform mat4 sceneRay;
 float raindropHash(vec2 p){return fract(sin(dot(p,vec2(5.4263,38.9)))*4078.301);}
 void main(){
 vec3 c=texture2D(inkTex,st).rgb;float d=texture2D(dep,st).x;
 float oc=0.,edge=0.;vec3 haze=vec3(0.);
 float blur=focus*clamp((abs(d*119.9+.1-36.)-.89)*1.03,0.,4.);
 vec2 atUV=st;
 if(focus>.05&&rainLens>.025){
  vec3 hit=(sceneRay*vec4(st*2.-1.,d*2.-1.,1.)).xyz;
  vec3 ray=sceneRay[2].xyz;
  if(ray.z<-.1){
   vec3 cut=hit+ray*((1.04-hit.z)/ray.z);
   if(hit.z<=1.041&&cut.y>.52&&cut.y<2.863&&cut.x>-5.42&&cut.x<2.42){
    float col=floor(cut.x*15.),rate=raindropHash(vec2(col,2.));
    float stepAge=fract(seconds*(.085+rate*.175)+raindropHash(vec2(col,1.)));
    vec2 q=vec2(fract(cut.x*15.)-.5-.18*sin(col+cut.y*3.),(cut.y-2.96+stepAge*2.66)*8.);
    float power=(1.-smoothstep(.055,.18,length(q)))*rainLens;
    atUV+=vec2(q.x,q.y)*power*.061;
    c=texture2D(inkTex,atUV).rgb+vec3(.31,.26,.216)*power*smoothstep(.01,.08,q.y);
   }
  }
 }
 vec3 soft=c;float weight=1.;
 for(int k=0;k<8;k++){
 float p=float(k)*.7853982;
 vec2 dir=vec2(cos(p),sin(p))*pixel;
 if(blur>.1){
  vec3 sampleC=texture2D(inkTex,atUV+dir*blur).rgb;
  float sw=.93+.72*sampleC.r*sampleC.r;
  soft+=sampleC*sw+texture2D(inkTex,atUV-dir*blur*.496).rgb;
  weight+=sw+1.;
 }
 vec2 delta=dir*(k<4?1.2:radius);
 float a=(d-texture2D(dep,st+delta).r)*119.9;
 float b=(d-texture2D(dep,st-delta).r)*119.9;
 oc+=smoothstep(.01,.085,a+b)*(1.-smoothstep(.31,.78,max(a,b)))*.046;
 if(k<4&&min(a,b)<-.14)edge+=.014;
 vec3 q=texture2D(inkTex,st+dir*radius*2.).rgb;
 haze+=q*max(0.,max(q.r,q.g)-.69)*.024;
 }
 if(blur>.1)c=soft/weight;
 float ao=oc*(1.-.55*c.r)+edge;
 ao/=1.+blur;
 c=clamp((c-.41)*1.047+.41,0.,1.);
 c+=vec3(.012,.003,.031)*max(0.,1.-c.r*1.8);
 float grain=fract(sin(dot(gl_FragCoord.xy,vec2(34.84,91.4)))*2537.35);
 c=c*(1.-vec3(1.,1.,.74)*ao)+haze+vec3((grain-.5)*.012);gl_FragColor=vec4(c,1.);
 }`});
 finish=new T.Scene();screenView=new T.Camera();const pass=new T.Mesh(quad,paperPass);pass.frustumCulled=false;finish.add(pass);
}
function renderSceneFrame(){
 const w=C.width,h=C.height;
 surface.setSize(w,h);
 paperPass.uniforms.sceneRay.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse);
 paperPass.uniforms.focus.value=smooth((zoom-2.211)/2.76)*clamp(h/870,.61,1.92);
 paperPass.uniforms.pixel.value.set(1/w,1/h);paperPass.uniforms.radius.value=clamp(h*zoom/span*.047,2,12);
 renderer.setRenderTarget(surface);
 renderer.render(scene,cam);
 renderer.setRenderTarget(null);
 renderer.render(finish,screenView);
 // Check only the first completed frame, before the browser discards it.
 if(verifyFrame){
  const gl=renderer.getContext(),pixel=new Uint8Array(4);
  gl.readPixels(w>>1,h>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
  if(gl.getError()!==gl.NO_ERROR||!(pixel[0]||pixel[1]||pixel[2]))throw new Error('Incomplete WebGL frame');
  verifyFrame=false
 }
}

const aim=V(0,2.37,-.06);
let yaw=.527,pitch=.327,zoom=1,gy=yaw,gp=pitch,gz=zoom,span=16,aspect=1,dirty=true;
function resize(){
 let w=innerWidth,h=innerHeight;aspect=w/h;
 let ratio=Math.min(devicePixelRatio||1.25,2.1,Math.sqrt(2480000/(w*h)));res.value=Math.min(1.65,Math.sqrt(ratio));
 if(renderer){
  try{renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);verifyFrame=true}
  catch(error){softwareFallback(error)}
 }
 sky.material.uniforms.aspect.value=aspect;
 let k=Math.min(1.05,1220/Math.max(w,h));refRT.setSize(Math.ceil(w*k),Math.ceil(h*k));span=Math.max(13.57,20.65/aspect);dirty=true
}
function positionCamera(){
 let side=Math.cos(pitch)*36;
 cam.position.set(side*Math.sin(yaw),36*Math.sin(pitch),side*Math.cos(yaw)).add(aim);cam.lookAt(aim);
 cam.top=span/zoom/2;cam.bottom=-cam.top;cam.right=cam.top*aspect;cam.left=-cam.right;
 cam.updateProjectionMatrix();cam.updateMatrixWorld();
}
addEventListener('resize',resize);resize();
function reflection(){
 mirror.copy(cam);mirror.position.y*=-1;mirror.up.set(0,-1,0);mirror.lookAt(aim.x,-aim.y,aim.z);mirror.updateMatrixWorld();
 matRef.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
 sky.visible=pavement.visible=weather.visible=lights.visible=dropShadow.visible=false;
 shader.uniforms.mirrorPass.value=1;
 try{
  renderer.setRenderTarget(refRT);renderer.setClearColor(0x000000,0);renderer.render(scene,mirror)
 }finally{
  sky.visible=pavement.visible=weather.visible=lights.visible=dropShadow.visible=true;
  shader.uniforms.mirrorPass.value=0;
  renderer.setRenderTarget(null)
 }
}
let pointers=new Map();
function pan(x,y){
 let fac=span/zoom/innerHeight;
 aim.addScaledVector(V().setFromMatrixColumn(cam.matrixWorld,0),-x*fac).addScaledVector(V().setFromMatrixColumn(cam.matrixWorld,1),y*fac);
 aim.x=clamp(aim.x,-7,7);aim.y=clamp(aim.y,-.5,7);aim.z=clamp(aim.z,-7,7);dirty=true
}
const pinch=()=>{let [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)};
let gesture=null,trip=null,poseBefore=null,returnPose=null,tripBack=0;
const ray=new T.Raycaster();
const roofBounds=new T.Box3(V(-6.012,3.098,-5.077),V(2.942,4.432,1.703));
const hotspots=[];
function zone(kind,x,y,z,w,h,d,extra={}){
 hotspots.push({kind,x,y,z,box:new T.Box3(V(x-w*.5,y-h*.5,z-d*.5),V(x+w*.5,y+h*.5,z+d*.5)),...extra})
}

zone('tuna',2.255,.3,2.512,.557,.479,.629);
zone('sky',3.964,2.071,-4.621,.818,1.286,.677);
zone('season',.383,.781,1.894,.721,1.296,.426);
zone('desk',-5.87,4.69,2.525,1.546,1.749,.51);


zone('dial',-3.878,2.394,1.24,.879,.86,.27);
zone('can',-4.85,1.291,1.571,1.251,2.33,1.059);
zone('coffee',1.79,1.715,.638,.867,1.146,.712);
zone('poster',2.709,1.844,-2.926,.362,1.418,1.151);
zone('bell',3.052,.857,-.34,.652,1.474,2.12);
zone('canopy',-2.638,.755,1.543,.821,1.282,.492);
zone('canopy',-2.568,1.651,2.247,1.657,.654,1.56,{opened:true});
zone('drain',-.36,.059,3.658,1.21,.231,.64);
zone('shelter',-5.962,.489,1.805,.949,.914,.898);
zone('door',-1.211,1.438,1.147,1.769,2.607,.146);
zone('food',-3.394,1.118,.482,1.916,1.219,.456);
zone('oden',.898,1.436,.472,.826,.521,.571);
for(let plant of plants)zone('flower',plant.x,.566,plant.z,plant.x>2.5?.655:1.061,.945,plant.x>2.5?1.069:.695,{plant});
const topBar=(x,z,w,d)=>zone('lid',x,3.131,z,w,.45,d,{return:true});
for(let j of [-1,1]){topBar(bx,bz+j*BD/2,BW+.32,.364);topBar(bx+j*BW/2,bz,.341,BD+.31)}
function pickAt(x,y){
 ray.setFromCamera(new T.Vector2(x*2/innerWidth-1,1-y*2/innerHeight),cam);
 const r=ray.ray,tmp=V();let target=null,near=1000;
 const test=(box,item)=>{
 if(r.intersectBox(box,tmp)){let dist=r.origin.distanceTo(tmp);if(dist<near){near=dist;target=item}}
 };
 if(Math.cos(yaw)>-.14||neko.stop==='bike')test(new T.Box3(V(neko.x-.292,neko.y,neko.z-.316),V(neko.x+.29,neko.y+.881,neko.z+.32)),{kind:'kitten'});
 if(pendingTicket>=0)test(new T.Box3(V(-1.087,.147,2.101),V(-.427,.251,2.58)),{kind:'ticket'});
 if(skiff.live)test(new T.Box3(V(skiff.x-.39,skiff.y,skiff.z-.347),V(skiff.x+.39,skiff.y+.365,skiff.z+.347)),{kind:'push'});
 if(Math.sin(yaw)>.05)test(new T.Box3(V(2.696,1.602,-4.158),V(2.816,2.148,-3.618)),{kind:'paper'});
 if(Math.cos(yaw)<-.21)test(new T.Box3(V(-4.8,1.49,-5.182),V(-3.52,2.669,-4.978)),{kind:'album'});
 if(!lifted)test(roofBounds,{kind:'lid'});
 for(let h of hotspots){
 if(h.return&&!lifted||h.opened&&!unfold)continue;
 if(!lifted&&Math.cos(yaw)<-.12&&h.z>0&&h.x>left&&h.x<right)continue;
 test(h.box,h)
 }
 let ground=r.intersectPlane(new T.Plane(V(0,1,0),0),V());
 if(ground&&Math.abs(ground.x)<7&&Math.abs(ground.z)<7&&(ground.z>3.44||ground.x>4.26||ground.z< -4.97)){
 const X=ground.x,Z=ground.z;
 if(r.origin.distanceTo(ground)<near){
 let k=Math.hypot(X+2.98,Z-5.23)<.57?'cover':'water';
 target={kind:k,x:X,z:Z}
 }
 }
 const paneHit=ray.intersectObjects(glass,false)[0];
 if(paneHit&&paneHit.distance<near+.16&&(Math.cos(yaw)>.01||Math.sin(yaw)>.11)){
 const o={kind:'pane',window:paneHit.object,uv:paneHit.uv};
 if(!target||target.kind==='water')return o;
 return {...target,pane:o}
 }
 return target
}
function pose(){return {y:yaw,p:pitch,z:zoom,a:aim.clone()}}
function travel(to,duration=.96){
 trip={from:pose(),to,t:time,duration};to.y+=Math.round((yaw-to.y)/tau)*tau;
}
function tourTo(y,p,z,focus,length){
 followCatUntil=-1;
 if(!returnPose)returnPose=pose();tripBack=time+length;
 travel({y,p,z,a:V(...focus)},1.24)
}
function focusWater(x,z,mag,len){
 tourTo(.195,.433,Math.min(mag*1.13,span*aspect/8.495),[x,.977,z-.55],len)
}
function updateView(t){
 advanceDesk(t);
 if(returnPose&&t>tripBack){travel(returnPose,1.3);returnPose=null}
 if(trip){
 const {from,to}=trip,f=smooth((t-trip.t)/trip.duration);
 gy=yaw=from.y+(to.y-from.y)*f;gp=pitch=from.p+(to.p-from.p)*f;gz=zoom=from.z+(to.z-from.z)*f;aim.lerpVectors(from.a,to.a,f);
 if(f>=1)trip=null;dirty=true
 }
 if(t<followCatUntil&&!trip&&returnPose){
  const point=V(neko.x,neko.y+.445,neko.z);
  if(aim.distanceToSquared(point)>.00002){aim.lerp(point,.197);dirty=true}
 }
 let prev=roofPos;
 roofPos=lifted?smooth((t-openTime)/1.04):1-smooth((t-openTime)/1.01);
 if(prev!==roofPos)dirty=true;
 lidMat.uniforms.alphaPaint.value=1-smooth((roofPos-.19)/.774);roofOpen.value=roofPos;
 for(let l of lids){l.visible=roofPos<.961&&(l!==snowCap||season===3);l.position.y=roofPos*1.075;l.updateMatrix()}
}
function cancelTravel(){trip=null;returnPose=null;followCatUntil=-1}
function toggleLid(){
 if(time-openTime<1.04)return;
 cancelTravel();lifted=!lifted;openTime=time;
 if(lifted){poseBefore=pose();travel({y:.377,p:.999,z:Math.min(1.359,span*aspect/12),a:V(-1.216,1.37,-1.32)},1.331)}
 else if(poseBefore){travel(poseBefore,1.189);poseBefore=null}
 sound(0,.826,.137,-1.21,-.772,0,212);sound(lifted?221:330,.486,.043,0,0,.13,lifted?330:221)
}
function eraseGlass(o){
 let w=o.window;if(!w||!o.uv)return;
 let v=w.userData.weather;
 if(!v)return;
 let x=o.uv.x*v.canvas.width,y=(1-o.uv.y)*v.canvas.height;
 v.save();v.globalCompositeOperation='destination-out';circ(v,'#000',x,y,28);v.restore();
 w.userData.until=time+1.116;w.userData.changed=true;w.material.uniforms.mist.value.needsUpdate=true
}
function follow(e){
 let dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
 if(!gesture.moved&&Math.hypot(dx,dy)<5)return false;
 gesture.moved=true;
 if(gesture.hit?.kind==='dial'&&gesture.mode!=='pan'){
 clockGrab=true;setHour(gesture.startHour+dx*.032-dy*.023,true);return true
 }
 const wipe=gesture.hit?.kind==='pane'||gesture.hit?.pane;
 if(wipe&&gesture.mode!=='pan'&&(gesture.wiping||zoom>=1.81||time-gesture.at>.21&&!gesture.orbit)){
 gesture.wiping=true;
 let q=pickAt(e.clientX,e.clientY);if(q)eraseGlass(q.pane||q);return true
 }
 return false
}
C.oncontextmenu=e=>e.preventDefault();
C.onpointerdown=e=>{
 audioStart();if(!desk)cancelTravel();C.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 gesture={x:e.clientX,y:e.clientY,hit:pickAt(e.clientX,e.clientY),moved:pointers.size>1,startHour:hour,at:time,mode:e.button!==0||e.shiftKey?'pan':'normal',multi:pointers.size>1}
 if(desk&&(pointers.size>1||gesture.hit&&gesture.hit.kind!=='desk'))setDesk(false);
};
C.onpointermove=e=>{
 const q=pointers.get(e.pointerId);
 if(!q){
 if(e.pointerType==='mouse'){let u=pickAt(e.clientX,e.clientY);C.style.cursor=u&&u.kind!=='water'&&u.kind!=='pane'?'pointer':'grab'}
 return
 }
 if(desk)setDesk(false);
 const old=pointers.size===2?pinch():0;
 let dx=e.clientX-q.x,dy=e.clientY-q.y;q.x=e.clientX;q.y=e.clientY;
 if(pointers.size===2){if(old>2)gz=clamp(gz*pinch()/old,.55,8);pan(dx*.5,dy*.5);return}
 if(!gesture||gesture.multi||follow(e)||!gesture.moved)return;
 if(gesture.mode==='pan')pan(dx,dy);
 else {gesture.orbit=true;gy-=dx*.0065;gp=clamp(gp+dy*.006,.061,1.498)}
};
function release(e){
 if(!pointers.has(e.pointerId))return;
 pointers.delete(e.pointerId);const h=gesture;
 if(h&&e.type==='pointerup'&&!h.multi&&h.mode==='normal'){
 if(!h.moved&&h.hit)touchHit(h.hit);
 else if(clockGrab&&Math.abs(hour-24)<.24){hour=24;if(time-trainTime>2)train(true);else focusWater(.05,4.32,1.89,14)}
 }
 gesture=null;clockGrab=false
}
C.onpointerup=C.onpointercancel=C.onlostpointercapture=release;
C.onwheel=e=>{
 e.preventDefault();desk=false;cancelTravel();
 let old=gz;gz=clamp(gz*Math.exp(-e.deltaY*(e.deltaMode?.038:.00115)),.55,8);
 const scale=span*(1/old-1/gz)/innerHeight;
 aim.addScaledVector(V().setFromMatrixColumn(cam.matrixWorld,0),(e.clientX-innerWidth*.5)*scale)
 .addScaledVector(V().setFromMatrixColumn(cam.matrixWorld,1),(innerHeight*.5-e.clientY)*scale);
 if(gz<=1.025)aim.lerp(V(0,2.37,-.06),.69);pan(0,0)
};
function reset(){desk=false;
 cancelTravel();if(lifted){lifted=false;openTime=time}
 travel({y:.527,p:.327,z:1,a:V(0,2.37,-.06)},.73)
}
C.ondblclick=e=>{if(pickAt(e.clientX,e.clientY)?.kind!=='dial')reset()};
addEventListener('keydown',e=>{
 if(e.repeat)return;audioStart();
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 const k=e.key.toLowerCase();

 if(k==='d'){setDesk(!desk);return}
 if(k==='x'){
  try{(document.fullscreenElement?document.exitFullscreen?.():document.documentElement?.requestFullscreen?.())?.catch(()=>{})}catch{}
  return
 }
 if(!['m','s','w','shift','control','alt','meta'].includes(k)&&desk)setDesk(false);
 if(k==='s'){setSeason(season+1);return}
 if(k==='w'){nextWeather();return}
 if(k==='c'){catCloseup();return}
 if(k==='n'){feedKitten();return}
 if(k==='b'){if(skiff.stuck)freeBoat();else releaseBoat();return}
 if(k==='a'){album();return}
 if(k==='k'){saveTicket();return}
 if(k==='j'){touchHit({kind:'poster'});return}


 if(['0','home','escape'].includes(k))reset();
 else if(k==='r')toggleLid();
 else if(k==='m'){mute=!mute;setQuiet();remember()}
 else if(k==='t')touchHit({kind:'dial'});
 else if(k==='f')touchHit({kind:'food'})
});
setSeason(season,false);
mute=!!saved.mute;
if(Array.isArray(saved.found))for(let k of saved.found)if(signs[k])found.add(k);
remember();
let firstLight=false;
let prevTime=0,prevDoor=-1,reflTime=-1,doorSample=0,prevT=0;
function tick(ms){
 if(!prevT)prevT=ms;
 let dt=clamp((ms-prevT)*.001,0,.256);prevT=ms;
 const t=time=clock.value=time+dt;clockwork(t,dt);glassTick(dt);updateView(t);
 let f=renderer?1-Math.exp(-dt*17):1;
 if(Math.abs(yaw-gy)+Math.abs(pitch-gp)+Math.abs(zoom-gz)>1e-5){
 yaw+=(gy-yaw)*f;pitch+=(gp-pitch)*f;zoom+=(gz-zoom)*f;dirty=true
 }
 const u=t%19.61,d=t-wetDoor;
 const door=Math.max(smooth((u-7.18)/1.15)*smooth((11.67-u)/1.45),smooth(d/.72)*smooth((4.12-d)/1.05));
 if(door>.04&&doorSample<=.04){ding(659,-1.21,1.133,0,.043);ding(493,-1.21,1.133,.228,.048);sound(0,.743,.048,-1.21,1,0,925)}
 doorSample=door;
 for(let {leaf,s} of doors)leaf.position.x=-1.21+s*(.45+.851*door);

playNight(t,dt,door);


 for(let fn of animators)fn(t);for(let a of actors)a.updateMatrix();
 signalUpdate(t);
 for(let m of glass)m.updateWorldMatrix(true,false);
 if(dirty)positionCamera();
 if(renderer){
  try{
   if(renderer.getContext().isContextLost())throw new Error('WebGL context lost');
   if(dirty||(Math.abs(prevDoor-door)>.005&&t-reflTime>.097)||t-reflTime>.811){reflection();prevDoor=door;reflTime=t}
   renderSceneFrame()
  }catch(error){
   softwareFallback(error);
   dirty=true
  }
 }
 if(!renderer)cpuRender(dirty,t,door);
 dirty=false;streetEffects(t,dt);
 if(!firstLight){
  C.style.opacity='1';firstLight=true
 }
 requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
