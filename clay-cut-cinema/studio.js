'use strict';
let frame=47,axis='y',hidden=false,shape=0,paths=pattern(0);
let playing=false,loop=true,speed=1,sounds=false,custom=null;
const screen=$('#projection').getContext('2d'),strip=$('#strip');
function icon(el,id){el.querySelector('use').setAttribute('href','#'+id)}
function label(el,title){el.title=title;el.setAttribute('aria-label',title)}
function active(el,on){el.setAttribute('aria-pressed',String(on))}
function dismissHint(){$('.sculpture').classList.add('touched')}
function show() {
  drawModel();
  project(screen,900,610,axis,frame);
  $('#current').textContent=String(frame+1).padStart(3,'0');
  for(const node of [prop,strip]){
    node.setAttribute('aria-valuenow',frame+1);
    node.setAttribute('aria-valuetext','第 '+(frame+1)+' 帧');
  }
  strip.style.setProperty('--at',(.65+98.7*frame/(F-1))+'%');
}
function scrub(fraction) {
  const v=Math.round(clamp(fraction)*(F-1));
  if(v!==frame)clickSound(1750,.036);
  frame=v;show()
}
function printStrip(){
  const tray=$('#thumbnails');tray.replaceChildren();
  const count=window.matchMedia('(max-width:760px)').matches?7:13;
  for(let i=0;i<count;i++){
    const c=canvas(154,108);
    project(c.getContext('2d'),154,108,axis,Math.floor((i+.5)*F/count),true);
    tray.append(c);
  }
}
function resetClay() {
  build(paths);makeRelief();underlay(hidden);printStrip();show();
}
function switchAxis(dir){
  if(axis===dir)return;
  dismissHint();clickSound(860,.08);
  axis=dir;active($('#xCut'),axis==='x');active($('#yCut'),axis==='y');
  prop.setAttribute('aria-label',axis==='x'?'从左往右切彩泥':'从下往上切彩泥');
  prop.setAttribute('aria-orientation',axis==='x'?'horizontal':'vertical');
  if(playing)restartTime(0);
  else if(frame===F-1)frame=0;
  printStrip();show();
}
const playKey=$('#toggle');
function playingUI(on) {
  playing=on;
  document.body.classList.toggle('running',playing);
  label(playKey,playing?'暂停':'播放');icon(playKey,playing?'pause':'play');
}
let raf=0,t0=0,startFrame=0,firstPlay=true;
function restartTime(i) {
  frame=i;startFrame=i;t0=performance.now();
}
function pause(){
  firstPlay=false;
  if(!playing)return;
  cancelAnimationFrame(raf);playingUI(false);
}
function animate(timestamp) {
  if(!playing)return;
  const target=startFrame+Math.floor(max(0,timestamp-t0)*.024*speed);
  if(target>=F&&!loop){frame=F-1;show();pause();clickSound(700,.05);return}
  if(target%F!==frame) {
    frame=target%F;show();
    if(frame%2===0)clickSound(frame%8===0?1150:1540,.018);
  }
  raf=requestAnimationFrame(animate);
}
function play(){
  dismissHint();
  if(playing){pause();clickSound(600,.09);return}
  clickSound(820,.085);
  restartTime(firstPlay||frame===F-1?0:frame);
  firstPlay=false;playingUI(true);show();raf=requestAnimationFrame(animate)
}
function step(dir){
  dismissHint();pause();
  frame=loop?(frame+dir+F)%F:clamp(frame+dir,0,F-1);
  show();clickSound(1200,.04);
}
let audio=null,noise=null,lastSound=0;
function clickSound(freq,volume) {
  if(!sounds||!audio||audio.state!=='running'||audio.currentTime-lastSound<.025)return;
  lastSound=audio.currentTime;
  let src=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain();
  src.buffer=noise;
  filter.type='bandpass';filter.frequency.value=freq;filter.Q.value=1.1;
  gain.gain.setValueAtTime(volume,lastSound);gain.gain.exponentialRampToValueAtTime(.0001,lastSound+.034);
  src.connect(filter).connect(gain).connect(audio.destination);src.start()
}
$('#sound').onclick=async()=>{
  if(!audio){
    const Context=window.AudioContext||window.webkitAudioContext;
    if(!Context)return;
    audio=new Context();
    noise=audio.createBuffer(1,Math.ceil(audio.sampleRate*.04),audio.sampleRate);
    const buf=noise.getChannelData(0);for(let i=0;i<buf.length;i++)buf[i]=Math.random()*2-1;
  }
  sounds=!sounds;
  active($('#sound'),sounds);label($('#sound'),sounds?'关闭声音':'打开声音');
  icon($('#sound'),sounds?'loud':'muted');
  if(sounds){await audio.resume();lastSound=-1;clickSound(860,.22)}
};
function hideInside(value){
  hidden=value;dismissHint();
  icon($('#cover'),hidden?'noeye':'eye');active($('#cover'),hidden);
  label($('#cover'),hidden?'揭开内部':'藏起内部');
  underlay(hidden);show();
}
function large() {
  dismissHint();
  const flag=document.body.classList.toggle('cinema');
  label($('#zoom'),flag?'返回切片台':'放大放映窗');icon($('#zoom'),flag?'shrink':'enlarge');
  window.scrollTo(0,0)
}
$('#screen').onclick=$('#zoom').onclick=large;
$('#cover').onclick=()=>hideInside(!hidden);
$('#xCut').onclick=()=>switchAxis('x');
$('#yCut').onclick=()=>switchAxis('y');
playKey.onclick=play;
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
$('#loop').onclick=()=>{
  loop=!loop;active($('#loop'),loop);
  label($('#loop'),loop?'关闭循环播放':'打开循环播放');clickSound(1000,.05)
};
function rateMenu(on){
  $('#rates').hidden=!on;$('#rate').setAttribute('aria-expanded',on);
}
$('#rate').onclick=()=>rateMenu($('#rates').hidden);
document.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{
  speed=Number(b.dataset.rate);if(playing)restartTime(frame);
  $('#rate').textContent=b.textContent;label($('#rate'),'播放速度 '+b.textContent);
  document.querySelectorAll('[data-rate]').forEach(item=>active(item,item===b));rateMenu(false);
});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.options'))rateMenu(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('.options'))rateMenu(false)});
let dragging=null;
function moveFilm(ev) {
  const r=strip.getBoundingClientRect();
  scrub(((ev.clientX-r.left)/r.width-.0065)/.987);
}
strip.onpointerdown=ev=>{
  if(dragging!==null||ev.button!==0)return;
  dragging=ev.pointerId;pause();dismissHint();strip.setPointerCapture(dragging);moveFilm(ev)
};
strip.onpointermove=ev=>{if(dragging===ev.pointerId)moveFilm(ev)};
strip.onlostpointercapture=()=>dragging=null;
document.addEventListener('keydown',ev=>{
  if($('dialog[open]')||ev.altKey||ev.ctrlKey||ev.metaKey)return;
  if(ev.code==='Escape'){
    if(!$('#rates').hidden)rateMenu(false);
    else if(document.body.classList.contains('cinema'))large();
    return;
  }
  if(ev.code==='Space'){
    if(ev.target.tagName==='BUTTON'&&ev.target.matches(':focus-visible')&&ev.target!==playKey)return;
    ev.preventDefault();if(!ev.repeat)play();return;
  }
  if(['ArrowRight','ArrowLeft','Home','End','ArrowUp','ArrowDown'].includes(ev.code)){
    if(['ArrowUp','ArrowDown'].includes(ev.code)&&ev.target!==prop)return;
    ev.preventDefault();
    if(ev.code==='Home'||ev.code==='End'){pause();dismissHint();scrub(ev.code==='Home'?0:1)}
    else step(ev.code==='ArrowRight'||ev.code==='ArrowUp'?1:-1)
  }
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()});
const shapes=$('#shapes'),editor=$('#editor'),help=$('#help');
function openModal(d){
  if(playing)pause();
  rateMenu(false);d.showModal()
}
for(const dlg of document.querySelectorAll('dialog')){
  dlg.querySelector('.close').onclick=()=>dlg.close();
  dlg.addEventListener('click',e=>{
    if(e.target!==dlg)return;
    const r=dlg.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()
  })
}
// A flat sketch uses the same world coordinates as the rolled strands.
function sketch(el,strokes) {
  const g=el.getContext('2d'),w=el.width,h=el.height;
  g.clearRect(0,0,w,h);
  g.save();g.translate(w/2,h/2);g.scale(w/W,-h/H);
  g.lineCap='round';g.lineJoin='round';
  for(const {c,r,points} of strokes) {
    if(points.length===1) {
      g.fillStyle=inks[c];g.beginPath();g.arc(...points[0],r,0,2*PI);g.fill();continue
    }
    g.lineWidth=r*2;g.strokeStyle=inks[c];g.beginPath();g.moveTo(...points[0]);
    for(const p of points)g.lineTo(...p);
    g.stroke();
  }
  g.restore();
}
$('#how').onclick=()=>{
  for(const ax of ['X','Y']){
    const el=$('#ex'+ax),g=el.getContext('2d');sketch(el,pattern(0));
    g.fillStyle='#ffc11491';g.strokeStyle='#cc7f00';g.lineWidth=2;
    g.beginPath();if(ax==='X')g.rect(82,5,14,126);else g.rect(8,71,244,14);g.fill();g.stroke()
  }
  openModal(help)
};
$('.close-help').onclick=()=>help.close();
function readSaved(){
  try {
    const saved=JSON.parse(localStorage.getItem('clay-cut-cinema-drawing'));
    if(!Array.isArray(saved)||!saved.length||saved.length>120)return null;
    let count=0;
    for(const s of saved) {
      if(!Number.isInteger(s.c)||!inks[s.c]||s.r!==.29||!s.points.length||!s.points.every(([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&abs(x)<W/2&&abs(y)<H/2))return null;
      count+=s.points.length;
    }
    return count<12000?saved:null
  }catch{return null}
}
custom=readSaved();
function useShape(i) {
  pause();dismissHint();shape=i;paths=i===4?custom:pattern(i);
  frame=47;firstPlay=true;
  resetClay();clickSound(860,.08);
  if(i===4&&hidden)hideInside(false);
}
$('#choose').onclick=()=>{
  const gal=$('#gallery');gal.replaceChildren();
  ['一道拱','双峰','波浪','圆环与球','我的彩泥'].forEach((name,i)=>{
    if(i===4&&!custom)return;
    const b=document.createElement('button'),example=canvas(320,176);
    sketch(example,i===4?custom:pattern(i));b.append(example,name);active(b,i===shape);
    b.onclick=()=>{shapes.close();useShape(i)};gal.append(b)
  });
  $('#custom').lastChild.textContent=custom?'编辑我的彩泥':'自己捏一块';
  openModal(shapes);
};
const board=$('#board'),save=$('#useArt');
let drawing=[],ink=0,drawId=null;
function redraw(){
  sketch(board,drawing);$('#undo').disabled=$('#clear').disabled=save.disabled=!drawing.length;
  $('#drawHint').textContent=drawing.length>=120||drawing.reduce((count,s)=>count+s.points.length,0)>=11000?'这一块满了，可以撤销或开始放映。':'拖出一根彩泥条，点一下就能放一颗球。'
}
function color(index) {
  ink=index;
  document.querySelectorAll('#colors button').forEach((b,i)=>active(b,index===i));
}
inks.forEach((code,index)=>{
  const b=document.createElement('button');b.style.setProperty('--paint',code);
  label(b,['红色','蓝色','黄色','绿色'][index]);b.onclick=()=>color(index);$('#colors').append(b)
});
$('#custom').onclick=()=>{
  shapes.close();drawing=custom?custom.slice():[];drawId=null;color(0);redraw();openModal(editor)
};
$('#clear').onclick=()=>{drawing=[];drawId=null;redraw()};
$('#undo').onclick=()=>{drawing.pop();drawId=null;redraw()};
function drawPoint(event){
  const r=board.getBoundingClientRect(),p=drawing[drawing.length-1].points;
  const x=clamp(((event.clientX-r.left)/r.width-.5)*W,.49-W/2,W/2-.49);
  const y=clamp((.5-(event.clientY-r.top)/r.height)*H,.49-H/2,H/2-.49);
  const prev=p[p.length-1];
  if(prev&&Math.hypot(x-prev[0],y-prev[1])<.065)return;
  if(p.length>=850||drawing.reduce((count,s)=>count+s.points.length,0)>=11000)return;
  p.push([x,y]);redraw()
}
board.onpointerdown=e=>{
  if(drawId!==null||e.button!==0||drawing.length>=120||drawing.reduce((count,s)=>count+s.points.length,0)>=11000)return;
  drawId=e.pointerId;board.setPointerCapture(drawId);
  drawing.push({c:ink,r:.29,points:[]});drawPoint(e);
};
board.onpointermove=ev=>{if(drawId===ev.pointerId)drawPoint(ev)};
board.onlostpointercapture=()=>{drawId=null};
save.onclick=()=>{
  if(!drawing.length)return;
  custom=drawing;
  try {localStorage.setItem('clay-cut-cinema-drawing',JSON.stringify(custom))}catch{}
  editor.close();useShape(4);
  const score=f=>{
    const t=position(axis,f);
    return paths.some(path=>path.points.some(p=>abs(p[axis==='y'?1:0]-t)<.22))
  };
  if(!score(frame)) {
    for(let k=1;k<=48;k++){
      if(frame-k>=0&&score(frame-k)){frame-=k;break}
      if(frame+k<F&&score(frame+k)){frame+=k;break}
    }
  }
  show()
};
for(let i=0;i<11;i++)$('.grille').append(document.createElement('i'));
trackModel();resetClay();
block.decode().then(()=>{underlay(hidden);show()}).catch(()=>{if(block.naturalWidth){underlay(hidden);show()}});
window.matchMedia('(max-width:760px)').addEventListener('change',printStrip);
