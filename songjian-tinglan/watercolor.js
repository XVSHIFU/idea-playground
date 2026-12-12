import {GardenAudio} from './sound.js';
import {drawAnimals} from './pond2d.js';
import {controls} from './controls.js';
const $=s=>document.querySelector(s),c=$('#view'),ctx=c.getContext('2d',{alpha:false}),audio=new GardenAudio();
const {min,max,sin,cos,PI,abs,hypot,exp}=Math,clamp=(v,l=0,r=1)=>Math.min(r,Math.max(l,v)),ease=x=>clamp(x)**2*(3-2*clamp(x));
$('.guide span').textContent='拖动移景　滚轮缩放　点景互动';
c.setAttribute('aria-label','松间听澜庭园。拖动移景，滚轮或双指缩放，点选景物。也可在拾景笺内选景。');
let t=0,start=-99,wet=-99,leaf=-99,drop=-99,blossom=-99,bell=-99,tx=759,ty=712,phase=0,old=0,phaseAt=-99,night=0,announce=false,chain=false;
const {journal,discover,album,verse,immersive}=controls(audio,home,activate,timeOfDay);
let tall,atlas,aw,ah,cx=800,cy=450,zoom=1,ratio=1,scale=1,base=1,targetX=800,targetY=450,targetZoom=1,ready=false,initial=true,loadId=0;
let images=new Map();
function picture(i){
 const url=(tall?'tall':'scene')+i+'.webp';
 if(!images.has(url)){
  const img=new Image();img.src='./'+url;images.set(url,img.decode().then(()=>img));
 }
 return images.get(url)
}
async function resize(){
 const width=innerWidth,height=innerHeight,a=width/height;
 const orient=a<1.06;
 ratio=min(devicePixelRatio,2,Math.sqrt(2500000/width/height));
 c.width=Math.round(width*ratio);c.height=Math.round(height*ratio);
 if(orient!==tall){
   tall=orient;images.clear();ready=false;let id=++loadId;
   const cache=await Promise.all([0,1,2,3].map(picture));if(id!==loadId)return;
   atlas=cache;aw=tall?1370:2080;ah=tall?3240:1152.14;ready=true;
 }
 base=Math.max(width/aw,height/ah,tall?width/1240:Math.min(height/886,width/1310));
 if(tall&&a>.74)base=Math.max(base,height/1550);
}
function home(){targetZoom=1;targetX=800;targetY=450}
$('#home').onclick=home;
function timeOfDay(i){
 if(phase===i)return;old=phase;phase=i;phaseAt=t;announce=i===3;
 document.body.classList.toggle('dark',i>1);
 document.querySelectorAll('[data-time]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 audio.play('change');
}
function gather(x,y){tx=x;ty=y;wet=t}
function activate(key,point){
 if(!key)return;
 discover(key);audio.play(key);
 if(key==='pine'||key==='heron'){
  if(key==='pine')leaf=t;
  if(t-start>13){start=t;chain=true}
  else if(t-start>3)gather(765,714)
 }
 if(key==='pond')gather(point?.[0]??765,point?.[1]??717);
 if(key==='bell')bell=t;
 if(key==='falls')drop=t;
 if(key==='lotus')blossom=t;
}
function spot(x,y){
 let near=(a,b,rx,ry)=>((x-a)/rx)**2+((y-b)/ry)**2<=1;
 if(t-start>13&&(near(414,548,44,54)||near(1129,546,42,57)))return 'heron';
 if(near(473,644,127,48)||near(1144,642,111,52)||near(775,664,53,27))return 'lotus';
 if(near(655,552,64,105))return 'falls';
 if(near(818,315,158,160)||near(918,554,114,142)||near(490,508,33,52))return 'bell';
 if(near(596,221,182,135)||near(681,330,63,92)||near(1093,361,126,102)||near(1170,462,88,68))return 'pine';
 if(y>375&&(x<340||x>1242)||y>692||(y>595&&(x<401||x>1196)))return 'pond';
 return ''
}
function xy(x,y){return [(x-innerWidth/2)/scale+cx,(y-innerHeight/2)/scale+cy]}
const mouse=new Map(),hint=$('#hint');let moved=false,lastPinch=0;
function pinch(){let [a,b]=[...mouse.values()];return hypot(a.x-b.x,a.y-b.y)}
c.onpointerdown=e=>{
 c.setPointerCapture(e.pointerId);hint.classList.remove('show');
 let {clientX:x,clientY:y}=e;mouse.set(e.pointerId,{x,y,sx:x,sy:y});moved=mouse.size>1;
 if(moved)lastPinch=pinch()
};
c.onpointermove=e=>{
 let p=mouse.get(e.pointerId),x=e.clientX,y=e.clientY;
 if(p){
   let dx=x-p.x,dy=y-p.y;p.x=x;p.y=y;
   if(mouse.size>1){let d=pinch();targetZoom=clamp(targetZoom*d/Math.max(1,lastPinch),.81,2.55);lastPinch=d;return}
   if(hypot(x-p.sx,y-p.sy)>5)moved=true;
   if(moved){targetX-=dx/scale;targetY-=dy/scale}
 }else if(e.pointerType==='mouse'){
   const k=spot(...xy(x,y));c.style.cursor=k?'pointer':'grab';hint.classList.toggle('show',!!k&&k!=='pond');
   if(k){hint.textContent=journal[k][0];hint.style.top=max(8,y-54)+'px';hint.style.left=min(innerWidth-92,x+13)+'px'}
 }
};
c.onpointerup=e=>{if(!moved&&mouse.has(e.pointerId)){let p=xy(e.clientX,e.clientY);activate(spot(...p),p)}mouse.delete(e.pointerId)};
c.onpointercancel=e=>mouse.delete(e.pointerId);
c.onpointerleave=()=>hint.classList.remove('show');
c.addEventListener('wheel',e=>{e.preventDefault();targetZoom=clamp(targetZoom*exp(-clamp(e.deltaY,-140,140)*.00128),.81,2.55)},{passive:false});
window.addEventListener('keydown',e=>{
 if(album.open||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='Escape')immersive(false);if(e.key==='Home')home();
 if(['1','2','3','4'].includes(e.key))timeOfDay(+e.key-1);
 if(e.key==='ArrowLeft')targetX-=52;if(e.key==='ArrowRight')targetX+=52;if(e.key==='ArrowDown')targetY+=52;if(e.key==='ArrowUp')targetY-=52;
 if(e.key==='+'||e.key==='=')targetZoom=min(targetZoom+.15,2.55);if(e.key==='-')targetZoom=max(.81,targetZoom-.15)
});
function glow(x,y,r,col,value){
 let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+clamp(value)+')');g.addColorStop(.28,col+clamp(.47*value)+')');g.addColorStop(1,col+'0)');
 ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
}
function dot(x,y,rx,ry,color){
 ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,PI*2);ctx.fill()
}
function wave(x,y,r,a){
 ctx.strokeStyle='rgba(226,246,255,'+a+')';ctx.lineWidth=1.65;
 ctx.beginPath();ctx.ellipse(x,y,r,.234*r,0,0,PI*2);ctx.stroke()
}
const surface=document.createElement('canvas'),sw=surface.getContext('2d',{alpha:false});
let lastBake='';
function drawScenery(mix){
 if(surface.width!==atlas[phase].naturalWidth){surface.width=atlas[phase].naturalWidth;surface.height=atlas[phase].naturalHeight;lastBake=''}
 if(lastBake!==phase+':'+mix){
  sw.globalAlpha=1;
  if(mix<1){sw.drawImage(atlas[old],0,0);sw.globalAlpha=mix}
  sw.drawImage(atlas[phase],0,0);sw.globalAlpha=1;
  lastBake=phase+':'+mix;
 }
 const left=800-aw/2,top=450-ah/2;
 ctx.drawImage(surface,left,top,aw,ah);
 // Vary only the water, leaving the rocks, steps and shoreline stationary.
 let u=surface.width/aw,s=surface.height/ah;
 ctx.save();ctx.beginPath();ctx.moveTo(left,367);ctx.lineTo(366,367);ctx.lineTo(308,605);ctx.lineTo(193,698);ctx.lineTo(1307,705);ctx.lineTo(1405,663);ctx.lineTo(1275,480);ctx.lineTo(1245,376);ctx.lineTo(left+aw,376);ctx.lineTo(left+aw,top+ah);ctx.lineTo(left,top+ah);ctx.closePath();ctx.clip();
 let end=min(ah+top-2,cy+innerHeight/scale/2+4);
 for(let y=368;y<end;y+=3){
   const a=1.55*sin(t*1.9+y*.087)+.95*sin(y*.98-t*2.6),b=sin(y*.13+t*1.5)*.96;
   ctx.drawImage(surface,0,(y-top+b)*s,surface.width,3.4*s,left+a,y,aw,3.4)
 }
 ctx.restore();
 for(let i=0;i<84;i++){
  let x=(i*143.79)%2090-247,y=419+i*271.79%534,al=Math.pow(max(0,sin(i*125.71+t*(1.03+i%5*.23))),6)*.7;
  if(y>706||x<232||x>1382)dot(x+sin(t+i)*6,y,4+sin(t+i)*3,.81,'rgba(255,253,219,'+al+')')
 }
}
function animateDetails(){
 let splash=exp(-.74*(t-drop)),a=t-leaf,blink=exp(-.4*(t-bell));
 for(let j=0;j<2;j++){
  for(let i=0;i<44;i++){
   const p=(i*.7293+t*(.68+i%6*.067))%1,dx=i*17.35%42-22;
   const x=(j?653:675)-(j?25:19)*p+dx*(.67+.25*p),y=(j?551:481)+p*(j?83:67);
   ctx.strokeStyle='rgba(227,252,255,'+(1-night*.45)*(.24+splash*.28)*sin(p*PI)+')';ctx.lineWidth=.69+i%3*.5;
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-1.66,y+6);ctx.stroke();
   let v=(p*2.35)%1;
   dot((j?631:655)+dx*(1.1+.77*v),(j?633:548)-v*(1-v)*(38+37*splash),1.34,1.6,'rgba(211,245,248,'+(.72*(1-v))+')')
  }
 }
 if(a<6)for(let i=0;i<56;i++){
  const d=a-i%7*.11;if(d<0)continue;
  const x=485+i*99.97%220+36*d+sin(d*2+i)*26,y=145+i*79%122+86*d;
  ctx.save();ctx.translate(x,y);ctx.rotate(i+3*d);ctx.globalAlpha=clamp(1-(y-400)/127);
  dot(0,0,1.42,5.6,i%2?'#baaf62':'#849540');ctx.restore()
 }
 ctx.save();ctx.globalCompositeOperation='lighter';
 for(let [x,y,i] of [[774,323,0],[886,324,1],[794,457,2],[1021,570,3],[494,505,4]]){
  let k=clamp((night-.11*i)*2)+blink*(.92+.08*cos(t*7));glow(x,y,39,'rgba(255,145,39,',(.24+.06*sin(t*4+i))*k);glow(x,y,14,'rgba(252,177,72,',blink*.69)
 }
 for(let i=0;i<57;i++){
  let x=325+i*97.729%897+17*sin(t*.67+i),y=326+(i*78.3)%307+sin(i+t*1.2)*19;
  if(night>.1||phase===2)glow(x,y,6,'rgba(255,208,65,',(.4+.37*sin(t*2+i))*(night+.13))
 }
 ctx.restore();
 let b=ease((t-blossom)/1.1)*ease((8-t+blossom)/2);
 if(b>0)for(let [x,y] of [[474,624],[1141,631],[775,659]]){
  ctx.save();ctx.translate(x,y);ctx.scale(b,b*.66);ctx.globalAlpha=b*(1-night*.4);
  for(let j=0;j<13;j++){ctx.rotate(PI*2/13);let petal=ctx.createLinearGradient(0,0,0,-26);petal.addColorStop(0,'#fffbdc');petal.addColorStop(1,'#eb7997');dot(0,-10,6.7,14,petal)}
  dot(0,0,6.8,6.8,'#ffcd58');ctx.restore();wave(x,y+27,(t-blossom)*22,.29*b*clamp(1-(t-blossom)*.19))
 }
}
let last=performance.now();
function step(now){
 requestAnimationFrame(step);if(document.hidden||!ready||now-last<26)return;
 let dt=clamp((now-last)*.001,.001,.15);last=now;t+=dt;
 let mix=ease((t-phaseAt)/2.25);night=(old===3?1-mix:0)+(phase===3?mix:0);audio.setNight(night);
 if(announce&&t-phaseAt>1.13){announce=false;bell=t;audio.play('bell');discover('bell',true)}
 if(t-start>.36&&t-start<.36+dt)audio.play('heron');
 if(chain&&t-start>=3){chain=false;gather(765,711);audio.play('pond');discover('heron',true)}
 if(t-start>=4.14&&t-start<4.14+dt)discover('pond',true);
 let p=1-exp(-dt*12);
 zoom+=(targetZoom-zoom)*p;
 scale=max(innerWidth/aw,innerHeight/ah,base*zoom);
 let dx=max(0,(aw-innerWidth/scale)*.5),dy=max(0,(ah-innerHeight/scale)*.5);
 targetX=clamp(targetX,800-dx,800+dx);targetY=clamp(targetY,450-dy,450+dy);
 cx=clamp(cx+(targetX-cx)*p,800-dx,800+dx);cy=clamp(cy+(targetY-cy)*p,450-dy,450+dy);
 ctx.setTransform(scale*ratio,0,0,scale*ratio,c.width/2-cx*scale*ratio,c.height/2-cy*scale*ratio);
 drawScenery(mix);animateDetails();drawAnimals(ctx,t,t-start,t-wet,tx,ty,night);
 if(initial){initial=false;$('#load').style.opacity=0;setTimeout(()=>$('#load')?.remove(),850)}
}
await resize();
window.addEventListener('resize',resize);
requestAnimationFrame(step);
