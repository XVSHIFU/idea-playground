import {controls} from './controls.js';
import * as T from 'three';
import {makeWorld} from './water.js';
import {island} from './island.js';
import {makePavilion} from './pavilion.js';
import {makeLotus} from './lotus.js';
import {makeEgret,makeKoi} from './wildlife.js';
import {GardenAudio} from './sound.js';
import {effects} from './effects.js';
const $=s=>document.querySelector(s), view=$('#view'),audio=new GardenAudio(), V=T.Vector3;
const {sin,cos,PI,exp,min,max,abs}=Math,clamp=(x,a=0,b=1)=>max(a,min(b,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
const load=$('#load');
window.addEventListener('error',e=>{if(load.isConnected){load.querySelector('span').textContent='未能开启庭园，请刷新重试';console.error(e.message)}});
let renderer;
try{renderer=new T.WebGLRenderer({canvas:view,antialias:true,alpha:false,powerPreference:'high-performance'})}
catch(e){load.querySelector('span').textContent='请在支持 WebGL 2 的浏览器中打开';throw e}
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,120);
const sun=new T.DirectionalLight(0xffe0af,2.58);sun.position.set(8,10,4);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:.2,far:36});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00024;sun.shadow.normalBias=.019;
const sky=new T.HemisphereLight(0xeaf6ff,0xb0bdbe,1.65);
const rim=new T.DirectionalLight(0xffdc99,1.6);rim.position.set(-3,5,-7);
const torch=new T.PointLight(0xff9235,0,6,1.6);torch.position.set(.2,3.94,-.49);
const pathlight=new T.PointLight(0xffa437,0,3.5,1.7);pathlight.position.set(.2,2.53,2.1);
scene.add(sun,sky,rim,torch,pathlight);
const world=makeWorld(scene);
const garden=island(scene);
const pavilion=makePavilion();pavilion.root.rotation.y=.188;pavilion.root.position.set(.2,2.145,-.86);scene.add(pavilion.root);
const fx=effects(scene);
const lotuses=[[-4.18,4.24,1.24,.04],[4.75,3.8,1.03,.22],[6.18,.92,.65,1.08],[-6.28,.45,.79,-1.3],[-.06,4.71,.58,.09]].map(([x,z,s,a],i)=>{
 let l=makeLotus(i+1);l.root.position.set(x,0,z);l.root.scale.setScalar(s);l.root.rotation.y=a;scene.add(l.root);return l
});
let t=0,frame=0,phase=0,phaseStart=-8,weights=[1,0,0,0],from=weights.slice(),pineAt=-99,fallAt=-99,ringAt=-99,bloom=0,flower=0,lampTarget=0,lit=0,feedAt=-99,food=new V(0,0,5.9);
let flightAt=-99,skimming=false;
const birds=[[-5.45,.544,2.62],[4.83,.654,2.12],[-3.56,2.5,.27]].map((xyz,i)=>{
 let b=makeEgret(i+1);b.root.scale.setScalar(i===2?.79:.94);scene.add(b.root);
 let s=i===1?-1:1,route=[xyz, [xyz[0]-.54*s,xyz[1]+1.22,xyz[2]+1.48],[-4.06*s,1.61+i*.48,4.75+i*.15],[-.45*s,.39+i*.24,5.87+i*.61],[2.47*s,.89+.4*i,5.91+i*.5],[6.09*s,2.41+i*.6,4.2],[8.33*s,4.96+i*.6,-3.28],[2.51*s,5.68+i*.57,-6.42],[-5.6*s,4.93,-5.26],[-7.38*s,3.3,1.24],[xyz[0]-.73*s,xyz[1]+1.32,xyz[2]+.53],xyz];
 b.track=new T.CatmullRomCurve3(route.map(p=>new V(...p)));b.pos=new V(...xyz);return b
});
const fishes=Array.from({length:8},(_,i)=>{
 let f=makeKoi(i+1);f.root.position.set(cos(i*2.41)*(6.38+.38*(i%3)),.022,sin(i*2.41)*(5.56+.44*(i%4)));
 f.root.scale.setScalar(.85+.25*sin(i*13));scene.add(f.root);f.root.rotation.y=-i*2.41;
 let m=f.root.children[0];m.material.transparent=true;m.material.opacity=.75;m.castShadow=false;m.renderOrder=3;
 return f
});
const flock=new T.Group();scene.add(flock);
for(let i=0;i<3;i++){let b=makeEgret(i+4);b.root.position.set(i*1.58,cos(i*2)*.45,i*1.59);b.root.scale.setScalar(.667+i*.105);flock.add(b.root);b.root.rotation.y=-1.24;flock.userData[i]=b}
function gather(p){
 food.copy(p);feedAt=t;world.ripple(p.x,p.z,t,1);world.ripple(p.x,p.z,t+.29,.49)
}
function activate(k,p){
 if(!k)return;
 discover(k);audio.play(k);
 if(k==='pine'||k==='heron'){
   if(k==='pine')pineAt=t;
   if(t-flightAt>12.8){flightAt=t;skimming=false}
   else if(t-flightAt>3){gather(new V(-.3,0,5.94))}
 }else if(k==='pond')gather(p||new V(0,0,5.9));
 else if(k==='lotus'){flower=1;lastBloom=t;world.ripple(p?.x??-4.18,p?.z??4.24,t,.89)}
 else if(k==='falls'){fallAt=t;world.ripple(-2.2,3.52,t,1.55)}
 else if(k==='bell'){ringAt=t;lampTarget=1}
}
const lightConfigs=[
 [0xffdfac,2.61,0xf4f7ff,1.77,0xffe49a,1.19],
 [0xfff2dc,2.37,0xe0f0ff,2.08,0xd8f7ff,.88],
 [0xff9961,2.55,0xffe1ed,1.29,0xffa14d,1.58],
 [0x9bc8ff,.73,0x7eabed,.85,0x9ecfff,.82]
].map(a=>a.map((x,i)=>i%2?x:new T.Color(x)));
function illuminate(){
 let night=weights[3];
 for(let [i,obj] of [sun,sky,rim].entries()){
   obj.color.setRGB(0,0,0);obj.intensity=0;
   for(let j=0;j<4;j++){let l=lightConfigs[j];obj.color.r+=l[i*2].r*weights[j];obj.color.g+=l[i*2].g*weights[j];obj.color.b+=l[i*2].b*weights[j];obj.intensity+=l[i*2+1]*weights[j]}
 }
 sky.groundColor.set(0xb6b39f).lerp(new T.Color(0x162f57),night);
 torch.intensity=(4.4+night*7.5)*lit*(1+.04*cos(t*6));pathlight.intensity=2.15*night+lit*.76;
 garden.lamps.forEach((m,i)=>m.emissiveIntensity=.09+lit*.66+2.38*smooth((night-.13-i*.16)*2.85));
 audio.setNight(night);
}
function timeOfDay(index){
 if(index===phase)return;
 phase=index;phaseStart=t;from=weights.slice();lampTarget=0;
 document.body.classList.toggle('dark',phase>1);
 document.querySelectorAll('[data-time]').forEach((b,i)=>b.setAttribute('aria-pressed',i===phase));
 audio.play('change');
}
let yaw=.05,pitch=.211,zoom=1.09,goalYaw=yaw,goalPitch=pitch,goalZoom=zoom,dirty=true;
const home=()=>{goalYaw=.05+Math.round((goalYaw-.05)/(2*PI))*2*PI;goalPitch=.211;goalZoom=1.09};
const {journal,discover,album,verse,immersive}=controls(audio,home,activate,timeOfDay);
$('#home').onclick=home;
function resize(){
 let w=innerWidth,h=innerHeight;
 camera.aspect=w/h;camera.updateProjectionMatrix();
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(2380000/w/h)));renderer.setSize(w,h,false);
 world.resize(w,h);dirty=true
}
window.addEventListener('resize',resize);resize();
function cameraPose(dt){
 let g=1-exp(-dt*10);
 yaw+=(goalYaw-yaw)*g;pitch+=(goalPitch-pitch)*g;zoom+=(goalZoom-zoom)*g;
 let a=camera.aspect,d=21.4*zoom,focus=a<.95?2.06:1.98;
 camera.fov=2*Math.atan2(max(6.52,8.18/a),21.4)*180/PI;
 camera.position.set(sin(yaw)*d*cos(pitch),focus+d*sin(pitch),cos(yaw)*d*cos(pitch));camera.lookAt(0,focus,0);camera.updateProjectionMatrix();camera.updateMatrixWorld();
}
const ray=new T.Raycaster(),mouse=new T.Vector2(),plane=new T.Plane(new V(0,1,0),0);
const targets=[];
function target(key,object){object.traverse(o=>{if(o.isMesh){o.userData.key=key;targets.push(o)}})}
target('bell',pavilion.root);target('pine',garden.tree);garden.pines.forEach(b=>target('pine',b));target('falls',fx.falls);target('heron',flock);birds.forEach(b=>target('heron',b.root));lotuses.forEach(o=>target('lotus',o.root));fishes.forEach(f=>target('pond',f.root));targets.push(garden.terrain);
const marker=new T.Vector3();
function hit(x,y){
 mouse.set(x/innerWidth*2-1,1-y/innerHeight*2);ray.setFromCamera(mouse,camera);
 for(let o of birds){
  marker.copy(o.root.position);if(t-flightAt>12.8)marker.y+=.44;marker.project(camera);
  if(Math.hypot(mouse.x*innerWidth/2-marker.x*innerWidth/2,mouse.y*innerHeight/2-marker.y*innerHeight/2)<22&&marker.z<1)return ['heron',o.root.position]
 }
 let result=ray.intersectObjects(targets,false)[0];
 // Keep narrow flower stalks pickable in the gaps between open petals.
 for(let patch of lotuses){
   marker.copy(patch.root.position);marker.y+=patch.root.scale.x*.26;
   if(result&&result.distance+.93<camera.position.distanceTo(marker))continue;
   marker.project(camera);
   let radius=clamp(innerWidth/38,18,35);
   if(marker.z<1&&Math.hypot((mouse.x-marker.x)*innerWidth*.5,(mouse.y-marker.y)*innerHeight*.5)<radius)return ['lotus',patch.root.position];
 }

 if(result&&result.point.y>0){
   const p=result.point;
   if(result.object.userData.key)return [result.object.userData.key,p];
   if(p.x<-1.18&&p.x>-2.88&&p.z>.8&&p.z<3.82)return ['falls',p];
   if(p.z>1&&p.x>-.14&&p.x<3.65)return ['bell',p];
   return []
 }
 let p=ray.ray.intersectPlane(plane,new V());
 return p&&p.length()<30?['pond',p]:[];
}
const pointers=new Map(),hint=$('#hint');let dragging=false,lastPinch=0,lastHit=0;
function pinch(){let a=[...pointers.values()];return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}
view.onpointerdown=e=>{
 view.setPointerCapture(e.pointerId);hint.classList.remove('show');
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY});dragging=pointers.size>1;
 if(dragging)lastPinch=pinch()
};
view.onpointermove=e=>{
 let p=pointers.get(e.pointerId),x=e.clientX,y=e.clientY;
 if(p){
  let dx=x-p.x,dy=y-p.y;p.x=x;p.y=y;
  if(pointers.size>1){let len=pinch();goalZoom=clamp(goalZoom*lastPinch/Math.max(len,1),.48,1.33);lastPinch=len;return}
  if(Math.hypot(x-p.sx,y-p.sy)>5)dragging=true;
  if(dragging){goalYaw-=dx*4.25/innerWidth;goalPitch=clamp(goalPitch+dy*2.14/innerHeight,.12,1.02)}
 }else if(e.pointerType==='mouse'&&performance.now()-lastHit>75){
  lastHit=performance.now();let [k]=hit(x,y);view.style.cursor=k?'pointer':'grab';hint.classList.toggle('show',!!k&&k!=='pond');
  if(k){hint.textContent=journal[k][0];hint.style.top=Math.max(8,y-54)+'px';hint.style.left=min(innerWidth-82,x+13)+'px'}
 }
};
view.onpointerup=e=>{if(!dragging&&pointers.has(e.pointerId))activate(...hit(e.clientX,e.clientY));pointers.delete(e.pointerId)};
view.onpointercancel=e=>pointers.delete(e.pointerId);
view.onpointerleave=()=>hint.classList.remove('show');
view.addEventListener('wheel',e=>{e.preventDefault();goalZoom=clamp(goalZoom*exp(clamp(e.deltaY,-140,140)*.0013),.48,1.33)},{passive:false});
window.addEventListener('keydown',e=>{
 if(album.open||e.metaKey||e.ctrlKey||e.altKey)return;
 switch(e.key){case 'ArrowRight':goalYaw+=.15;break;case 'ArrowLeft':goalYaw-=.15;break;case 'ArrowUp':goalPitch=clamp(goalPitch+.085,.12,1.02);break;case 'ArrowDown':goalPitch=clamp(goalPitch-.085,.12,1.02);break;case '+':case '=':goalZoom=max(.48,goalZoom-.1);break;case '-':goalZoom=min(1.33,goalZoom+.1);break;case 'Escape':immersive(false);break;case 'Home':home();break;case '1':case '2':case '3':case '4':timeOfDay(+e.key-1);break;}
});
function creatures(dt){
 const age=t-flightAt;
 if(age>=4.15&&age<4.15+dt)discover('pond',true);
 for(let i=0;i<birds.length;i++){
  let b=birds[i],agei=age-i*.34;
  if(agei>=0&&agei<12){
    const u=agei/12;
    b.root.position.copy(b.track.getPoint(u));b.root.lookAt(b.track.getPoint(min(1,u+.01)));b.root.rotation.x=clamp(b.root.rotation.x,-.33,.31);
    b.update(t,smooth(agei/.45)*smooth((12-agei)/.5))
  }else{b.root.position.copy(b.pos);b.root.rotation.set(0,(i===1?-1.1:1.2)+sin(.6*t+i)*.2,0);b.update(t,0)}
 }
 if(!skimming&&age>=3.25&&age<10){
   skimming=true;discover('heron',true);audio.play('pond');
   gather(new V(-.41,0,5.93));world.ripple(.57,5.86,t+.33,.77);world.ripple(1.26,6.02,t+.59,.53)
 }
 if(age>.37&&age-.37<dt)audio.play('heron');
 const u=(t*.054+1.05)%(2*PI);flock.position.set(13*cos(u),4.8+sin(u*2)*.77,-10.8-4.1*sin(u));flock.rotation.y=u-1.2;
 for(let i=0;i<3;i++)flock.userData[i].update(t+i*.25,1);
 const foodAge=t-feedAt;
 for(let i=0;i<fishes.length;i++){
  let fish=fishes[i],m=fish.root,post=i*2.39996+t*.68;
  let a=.124*t+i*2.41;
  let x=cos(a)*(6.38+.38*(i%3)),z=sin(a)*(5.56+.44*(i%4));
  let hungry=clamp(1-smooth((foodAge-4.1)/2)),r=.53+.27*(i%3);
  let tx=x*(1-hungry)+(food.x+cos(post)*r)*hungry,tz=z*(1-hungry)+(food.z+sin(post)*r)*hungry;
  // Follow the shoreline when the feeding point lies across the island.
  let phi=Math.atan2(m.position.x/6.7,m.position.z/5.35);
  let turn=Math.atan2(tx/6.7,tz/5.35)-phi;
  turn=Math.atan2(sin(turn),cos(turn));
  if(abs(turn)>.87&&Math.hypot(tx/6.7,tz/5.35)<=1.44){
    let heading=phi+Math.sign(turn)*.6;
    tx=7.09*sin(heading);tz=5.95*cos(heading)
  }
  let dx=tx-m.position.x,dz=tz-m.position.z,len=Math.hypot(dx,dz);
  let speed=dt*(1.37+hungry*3.64);
  let angle=Math.atan2(dx,dz);m.rotation.y+=Math.atan2(sin(angle-m.rotation.y),cos(angle-m.rotation.y))*clamp(dt*6);
  m.position.x+=sin(m.rotation.y)*min(len*dt*3.5,speed);m.position.z+=cos(m.rotation.y)*min(len*dt*3.5,speed);
  m.position.y=.009+.012*sin(t*3+i)+.042*hungry;
  const shore=Math.hypot(m.position.x/6.45,m.position.z/4.89);
  m.children[0].material.opacity=.76*smooth((shore-.85)/.21);
  m.visible=shore>.853;
  fish.update(t,hungry);
  if(hungry>.6&&len<1&&Math.floor(2.5*t+i*.61)!==Math.floor(2.5*(t-dt)+i*.61)&&i%4===0)world.ripple(m.position.x,m.position.z,t,.22);
 }
}
let last=performance.now(),lastDrops=-1;
function animate(now){
 requestAnimationFrame(animate);if(document.hidden)return;
 const dt=min(.11,max(.001,(now-last)/1000));last=now;t+=dt;
 let mix=smooth((t-phaseStart)/2.5);
 weights=from.map((s,i)=>s*(1-mix)+(i===phase?mix:0));
 lit+=(max(lampTarget,smooth((weights[3]-.26)*1.45))-lit)*(1-exp(-dt*3.6));
 if(phase===3&&t-phaseStart>=1.1&&t-phaseStart<1.1+dt){audio.play('bell');ringAt=t;discover('bell',true)}
 if(t-ringAt>6&&phase!==3)lampTarget=0;
 if(flower&&t-lastBloom>7)flower=0;
 bloom+=(flower-bloom)*(1-exp(-dt*1.56));
 const fallsPower=exp(-.66*(t-fallAt)),sway=sin((t-pineAt)*5)*exp(-.84*(t-pineAt));
 garden.tree.rotation.z=.003*sin(t*1.15)+.057*sway;
 garden.pines.forEach((p,i)=>p.rotation.z=sway*(.04+.02*sin(i)));
 garden.tree.children[1].rotation.x=.006*sin(t*1.33)+.072*sway;
 cameraPose(dt);illuminate();
 world.update(t,weights,lit);pavilion.update(t,weights[3],lit,exp(-.83*(t-ringAt)));
 lotuses.forEach((l,i)=>l.update(t+i,bloom));creatures(dt);fx.update(t,weights[3],lit,t-pineAt,fallsPower,weights);
 if(t-lastDrops>.92-fallsPower*.65){world.ripple(-2.2,3.51,t,.36+.4*fallsPower);lastDrops=t}
 let moving=abs(yaw-goalYaw)+abs(pitch-goalPitch)+abs(zoom-goalZoom)>.0003;
 if(frame===0||frame%9===0||t-pineAt<3&&frame%3===0)renderer.shadowMap.needsUpdate=true;
 if(dirty||moving||frame%2===0||mix<1||t-flightAt<13)world.mirror(renderer,camera);
 renderer.render(scene,camera);dirty=false;
 if(frame++===0){load.style.opacity=0;setTimeout(()=>load.remove(),890)}
}
let lastBloom=0;
requestAnimationFrame(animate);
