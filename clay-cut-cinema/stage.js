'use strict';
const block=new Image(); block.src='clay.webp';
const prop=$('#model'),art=canvas(1800,1250),stage=prop.getContext('2d');
const A=25*PI/180,E=20*PI/180, sx=cos(A),sk=sin(A), sy=cos(E),st=sin(E), unit=175, ox=859,oy=608;
function xyz(x,y,z) {return [ox+unit*(x*sx+z*sk),oy+unit*(-x*sk*st-y*sy+z*sx*st)]}
function xy(X,Y,z=.91) {
  const x=((X-ox)/unit-sk*z)/sx;
  const y=(-(Y-oy)/unit-x*sk*st+z*sx*st)/sy;
  return [x,y];
}
function poly(g,pts,fill,stroke='',wid=1) {
  g.beginPath();
  for(const p of pts)g.lineTo(...p);
  g.closePath();
  if(fill){g.fillStyle=fill;g.fill()}
  if(stroke){g.lineWidth=wid;g.strokeStyle=stroke;g.stroke()}
}
function line(g,pts,color,width){
  g.beginPath();for(const p of pts)g.lineTo(...p);
  g.strokeStyle=color;g.lineWidth=width;g.stroke()
}
function shadow(g,blur,dy,color,dx=0){
  g.shadowColor=color;g.shadowOffsetY=dy;g.shadowBlur=blur;g.shadowOffsetX=dx;
}
function underlay(hidden) {
  const g=art.getContext('2d');g.clearRect(0,0,1800,1250);
  g.save();
  const ground=[xyz(-3.58,-1.94,.83),xyz(3.64,-1.94,.83),xyz(3.64,-1.94,-.79),xyz(-3.58,-1.94,-.79)];
  g.filter='blur(52px)';g.translate(-12,44);
  poly(g,ground,'rgba(80,48,12,.29)');
  g.filter='blur(17px)';g.translate(8,-27);
  poly(g,ground,'rgba(62,36,12,.51)');
  g.restore();
  if(block.naturalWidth)g.drawImage(block,ox-4.5*unit,oy-3.5*unit,9*unit,7*unit);
  if(!hidden){
    g.save();
    const [a,b]=xyz(-W/2,H/2,D/2);
    g.transform(unit*sx/P,-unit*sk*st/P,0,unit*sy/P,a,b);
    shadow(g,18,15,'#6135146b',-4);g.drawImage(relief,0,0);
    shadow(g,4,4,'#50120766',0);g.drawImage(relief,0,0);
    g.restore()
  }
}
function grip(g,x,y,angle,hot) {
  g.save();g.translate(x,y);g.rotate(angle);
  if(hot)g.scale(1.07,1.07);
  const rr=(a,b,w,h,r,fill)=>{g.beginPath();g.roundRect(a,b,w,h,r);g.fillStyle=fill;g.fill()};
  const gold=g.createLinearGradient(0,-42,0,46);
  gold.addColorStop(0,'#fff494');gold.addColorStop(.13,'#ffdb43');gold.addColorStop(.5,'#ffc51b');gold.addColorStop(.91,'#ffb008');gold.addColorStop(1,'#ec8800');
  shadow(g,13,9,'#65410073',-4);
  rr(-63,-37,126,90,30,'#c57304');
  shadow(g,0,0,'transparent');
  rr(-63,-40,126,85,29,'#ec8c00');
  rr(-62,-43,124,84,28,gold);
  g.strokeStyle='#d5720055';g.lineWidth=2;g.stroke();
  for(const i of [-21,0,21]){
    rr(i-4,-18,9,39,4.5,'#ffe574');
    rr(i-4,-21,9,39,4.5,'#b36300');
    rr(i-3,-18,7,36,3.5,'#d68400');
  }
  g.restore();
}
let handle=[0,0],hot=false;
function drawModel(){
  const g=stage;
  const horizontal=axis==='y', at=position(axis,frame);
  const Q=(q,z)=>horizontal?xyz(q,at,z):xyz(at,q,z);
  const u=horizontal?W/2:H/2,low=-u-.26,high=u+.35;
  g.clearRect(0,0,1800,1250);g.save();g.lineJoin='round';g.lineCap='round';
  const back=-1.34,front=1.57;
  const corners=[Q(low,back),Q(high,back),Q(high,front),Q(low,front)];
  poly(g,corners,'#ffd23369','#ebab0a',6);
  line(g,[Q(low,back),Q(high,back)],'#fff4a2',2);
  g.drawImage(art,0,0);
  const edge=horizontal?low:high,lip=horizontal?-W/2:H/2;
  // The parts of the cutting plane visible outside the block.
  const parts=[Q(low,.91),Q(high,.91),Q(high,front),Q(low,front)];
  const tint=g.createLinearGradient(...Q(0,.91),...Q(0,front));
  tint.addColorStop(0,'#ffb5004a');tint.addColorStop(.63,'#ffc40080');tint.addColorStop(1,'#ffce1a9e');
  const border=horizontal?[Q(low,back),Q(lip,back),Q(lip,.91),Q(low,.91)]:[Q(high,back),Q(lip,back),Q(lip,.91),Q(high,.91)];
  poly(g,border,'#ffbd1570');
  shadow(g,14,8,'#60320051',-3);
  line(g,[Q(lip,-.86),Q(lip,.91),Q(-lip,.91)],'#c17200c9',6);
  shadow(g,0,0,'transparent');
  poly(g,parts,tint);
  line(g,[Q(lip,-.95),Q(lip,.91),Q(-lip,.91)],'#ffae00',6);
  line(g,[Q(lip,-.95),Q(lip,.91),Q(-lip,.91)],'#fffbc3',3);
  poly(g,[Q(low,front),Q(high,front),Q(high,front+.06),Q(low,front+.06)],'#e59305');
  line(g,[Q(edge,back),Q(edge,front),Q(horizontal?high:low,front)],'#eaa008',7);
  line(g,[Q(low,front),Q(high,front)],'#ffdc36',6);
  line(g,[Q(low,front-.028),Q(high,front-.028)],'#fff9b9',2);
  line(g,[Q(horizontal?high:low,.91),Q(horizontal?high:low,front)],'#f4ab00',6);
  for(const k of [.14,.77]) {
    const n=low+(high-low)*k;
    poly(g,[Q(n,.95),Q(n+.22,.95),Q(n+.45,front),Q(n+.23,front)],'#fffdcc73');
    poly(g,[Q(n+.29,.95),Q(n+.35,.95),Q(n+.58,front),Q(n+.52,front)],'#ffffe755');
  }
  handle=Q(high,1.35);
  grip(g,...handle,horizontal?PI/2:Math.atan2(-sk*st,sx),hot);
  g.restore();
}
function pointerInStage(event) {
  const rect=prop.getBoundingClientRect();
  return [(event.clientX-rect.left)*1800/rect.width,(event.clientY-rect.top)*1250/rect.height];
}
function pick(point){
  const [x,y]=xy(...point);
  return axis==='x'?x:y;
}
function trackModel() {
  let id=null,offset=0;
  prop.addEventListener('pointerdown',ev=>{
    if(id!==null||ev.button!==0)return;
    const point=pointerInStage(ev),v=pick(point),current=position(axis,frame);
    const [x,y]=xy(...point);
    const gripHit=Math.hypot(point[0]-handle[0],point[1]-handle[1])<120;
    if(!gripHit && (abs(x)>W/2+.65 ||abs(y)>H/2+.4))return;
    id=ev.pointerId;prop.setPointerCapture(id);
    pause();dismissHint();
    offset=gripHit||abs(v-current)<.45?v-current:0;
    hot=true;
    prop.classList.add('moving');
    update(point);
  });
  function update(p) {
    const [a,b]=bounds[axis];
    scrub((pick(p)-offset-a)/(b-a));
  }
  prop.addEventListener('pointermove',ev=>{
    if(id===ev.pointerId)update(pointerInStage(ev));
    else if(id===null){
      const p=pointerInStage(ev);
      const hover=Math.hypot(p[0]-handle[0],p[1]-handle[1])<90;
      if(hot!==hover){hot=hover;drawModel()}
    }
  });
  prop.addEventListener('pointerleave',()=>{if(id===null&&hot){hot=false;drawModel()}});
  prop.addEventListener('lostpointercapture',ev=>{
    if(id!==ev.pointerId)return;
    hot=false;id=null;prop.classList.remove('moving');drawModel();
  });
}
