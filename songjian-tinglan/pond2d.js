// All positions are in the same 1600 × 900 garden coordinate system.
const {PI,sin,cos,atan2,abs,min,max,hypot}=Math, tau=2*PI;
const clamp=u=>max(0,min(1,u)),ease=u=>(u=clamp(u),u*u*(3-2*u));
const lerp=(a,b,p)=>a+(b-a)*p;
const poles=[[414,578],[1129,575]];
const paths=new Map();
function path(d){
  if(!paths.has(d)) paths.set(d,new Path2D(d));
  return paths.get(d);
}
function fill(c,col,d){c.fillStyle=col;c.fill(typeof d==='string'?path(d):d)}
function stroke(c,col,w,d){
  c.lineWidth=w;c.strokeStyle=col;
  if(d)c.stroke(typeof d==='string'?path(d):d);
  else c.stroke();
}
function ellipse(c,col,x,y,rx,ry){
  c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);c.fill();
}
function blend(c,x,y,X,Y,...cols){
  let g=c.createLinearGradient(x,y,X,Y);
  cols.forEach((a,i)=>g.addColorStop(i/(cols.length-1),a));
  return g;
}
function ripple(c,x,y,r,strength){
  c.save();c.translate(x,y);c.scale(1,.28);c.globalAlpha*=strength;
  for(let i=0;i<4;i++){
    c.beginPath();c.arc(0,0,r+.8*i,.14+i*1.57,1.26+i*1.57);
    stroke(c,i%2?'#8cd1d4':'#fff5ca',i%2?1.2:2.3);
  }
  c.restore();
}

// Four time-stamped knots provide positions and velocities for the current arc.
function flightPath(i,u){
  const [x,y]=poles[i], s=i?-1:1;
  const q=[[0,x,y-28],[.46,x+29*s,y-109],[1.24,x+99*s,394-i*56],
    [2.24,770-175*s,611-i*47],[3,765+25*s,694-i*23],
    [3.82,770+228*s,660-i*5],[4.98,778+504*s,480+i*16],
    [6.44,806+581*s,239-i*21],[7.92,825+261*s,159-i*32],
    [9.04,766-113*s,143+i*49],[10.52,775-466*s,243+i*35],
    [11.79,x-91*s,y-165],[12.55,x-30*s,y-92],[13,x,y-28]];
  let j=0;while(j<q.length-2&&u>q[j+1][0]) j++;
  const a=q[max(0,j-1)],b=q[j],d=q[j+1],e=q[min(j+2,q.length-1)];
  const h=d[0]-b[0],z=clamp((u-b[0])/h),m=ease(z);
  return [1,2].map(k=>lerp(b[k],d[k],m)+z*(1-z)*h*((1-z)*(d[k]-a[k])/(d[0]-a[0])-z*(e[k]-b[k])/(e[0]-b[0])));
}
function wing(c,beat,near,f,plume,shade,tip){
  // Wing bones rotate out of phase, with a slower sweep at the wrist.
  const side=near?1:-1;
  const y1=(-3+15*beat)*f,y2=(-2+19*tip)*f;
  const x1=side*7-3,x2=side*13-8;
  const angle=atan2(y2,x2);
  const dx=x1+x2,dy=y1+y2;
  c.save();
  c.translate(-1,-2);c.scale(.28+.72*f,.19+.81*f);
  const g=blend(c,0,0,dx,dy,near?plume:shade,near?'#eff4f3':'#b1c2cb',shade);
  c.beginPath();c.moveTo(4,1);
  c.quadraticCurveTo(x1+7,y1-1,dx+1,dy);
  c.quadraticCurveTo(x1-8,y1+4,-11,3);c.closePath();c.fillStyle=g;c.fill();
  for(let n=0;n<12;n++){
    const a=n/11;
    const k=a<.47?a/.47:(a-.47)/.53;
    const x=a<.47?k*x1:x1+k*x2,b=a<.47?k*y1:y1+k*y2;
    c.save();c.translate(x,b);
    // Fan the longer outer primaries at the end of the stroke.
    let tilt=atan2(sin(angle)*.82,cos(angle)*.77-.22);
    if(tilt<0) tilt+=tau;
    c.rotate(lerp(PI,tilt,a*a*.89));c.scale(8+6*a,1.95+.7*a);
    c.fillStyle=n%2===0?g:near?plume:shade;
    c.fill(path('M-.24 -1 C.37 -1.5 .94 -.55 1 0 C.93 .61 .19 1.24 -.17 .73Z'));
    c.restore();
  }
  c.restore();
}

function bird(c,x,y,dir,size,t,f,night,tilt=0){
  c.save();c.translate(x,y);c.scale(dir*size,size);c.rotate(tilt);
  const white=night>.54?'#d6e4ef':'#fffdf4',shade=night>.54?'#7491ab':'#a6bbc9';
  const body=blend(c,-3,-7,-4,7,white,white,shade);
  const flap=sin(t),tip=sin(t-.64);
  const legs='#384549',gold='#f0ac3b';
  c.lineCap='round';
  if(f>.03) wing(c,-flap,false,f,white,shade,-tip);
  for(const d of [-1,1]){
    const ax=d*2.4, kx=ax-1.9-12*f, ky=15-12*f, ex=ax-26*f,ey=28-24*f;
    c.beginPath();c.moveTo(ax,3);c.lineTo(kx,ky);c.lineTo(ex,ey);stroke(c,legs,.95);
    c.beginPath();c.moveTo(ax,3);c.lineTo(lerp(ax,kx,.43),lerp(3,ky,.43));stroke(c,shade,2.1);
    c.beginPath();c.moveTo(ex+4.2-11*f,ey-.34+f);c.lineTo(ex,ey);c.lineTo(ex-2-f*3,ey+.73-f*2);stroke(c,gold,.77);
  }
  fill(c,shade,'M-4 -4 Q-10 -4 -19 0 L-15 1 -18 2 Q-10 3 -3 2Z');
  fill(c,body,'M-15 0 C-8 -9 6 -8 10 -3 C15 6 0 10 -9 3 Z');
  if(f<1){
    c.save();c.globalAlpha*=1-f;
    fill(c,body,'M4 2 Q-5 5 -17 -1 C-8 -8 5 -8 4 2Z');
    stroke(c,shade,.44,'M-14 -1 Q-8 1 -6 -1 M-9 1 Q-6 2 -3 0 M-5 2 Q-2 3 1 1');
    c.restore();
  }
  const hx=13+5*f, hy=-29+21*f;
  c.beginPath();c.moveTo(7,1);
  c.bezierCurveTo(19-3*f,-4,6+6*f,-11+7*f,6+4*f,-16+11*f);
  c.bezierCurveTo(4+4*f,-24+16*f,8+3*f,hy,hx,hy);
  stroke(c,shade,4.3);c.save();c.translate(.44,-.86);stroke(c,white,3.61);c.restore();
  c.save();c.translate(hx,hy);c.rotate(.053-.06*f);
  fill(c,white,'M1 -2 Q-3 -4 -10 0 Q-5 -2 -1 0Z');
  ellipse(c,body,0,0,4.3,3.37);
  fill(c,gold,'M2 -1 L14 1.7 2 1Z');
  stroke(c,'#ad611d',.35,'M3 .1 L14 1.7');
  ellipse(c,gold,1,-.45,1.1,1.1);ellipse(c,'#102233',1,-.49,.74,.74);
  c.restore();
  if(f>.03) wing(c,flap,true,f,white,shade,tip);
  c.restore();
}
function egrets(c,t,age,night){
  // A distant line across the mist. The flock loops beyond both image edges.
  const fx=1870-((t*24+653)%2210);
  for(let j=0;j<3;j++){
    const x=fx+93*j,y=215+sin(t*.41+1.7*j)*10+j*8;
    c.save();c.globalAlpha*=.78-night*.18;
    bird(c,x,y,-1,.61-.064*j,6.43*t+1.7*j,1,night,-.045);c.restore();
  }
  for(let i=0;i<poles.length;i++){
    const [x,y]=poles[i],u=age>=0&&age<=13?age:0,
      f=ease(u/.41)*ease((13-u)/.47),up=ease((u-4.3)/2.8)*ease((12.46-u)/2.12);
    const [bx,by]=flightPath(i,u),[xx,yy]=flightPath(i,u+.03);
    const size=1+.21*sin(PI*clamp((u-1.1)/4.2))-.44*up;
    const dir=abs(xx-bx)>.001?Math.sign(xx-bx):i?-1:1;
    const flap=(6.4+.31*i)*t+1.48*i;
    const pitch=Math.atan2(yy-by,abs(xx-bx)+.1)*.22*f;
    if(f<1) ellipse(c,'rgba(14,34,39,'+(.32*(1-f))+')',x-1,y+.41,10.2,2.12);
    const skirt=clamp(1-abs(u-3.08)/.57);
    if(skirt>0){
      c.save();c.globalAlpha*=skirt*.24;c.translate(0,2*(711-i*17));c.scale(1,-.82);
      bird(c,bx,by/.82,dir,size,flap,f,night,pitch);c.restore();
    }
    const bob=f*2.6*sin(flap+.56)+(1-f)*.36*sin(t*2+i);
    bird(c,bx,by+bob,dir,size,flap,f,night,pitch);
    if(u>2.84&&u<4.83){
      const a=u-2.84;ripple(c,765+(i?-23:23),710-i*19,7+a*63,.66*ease(a*8)*(1-a/2));
    }
  }
}

const marks=[
  'M30 1 C20 -9 27 -1 18 -7 S15 2 17 4 Q21 8 25 5Z M10 -6 Q4 -13 -5 -5 C-9 0 1 1 -1 6 S15 12 11 1Z M-8 -5 Q-19 -5 -15 3 Q-8 8 -5 -1Z',
  'M23 -4 Q18 -6 16 -2 Q15 6 23 4 Q27 0 23 -4Z M14 -4 C15 -12 1 -8 3 -4 S-4 0 -2 6 L8 8 Q16 5 14 -4Z M-2 -7 Q-10 -1 -12 -3 L-10 4 -2 4Z',
  'M25 -5 Q16 -9 9 -4 Q17 3 10 4 L17 9 24 6Z M6 -7 Q-1 -8 -7 -6 Q-12 -3 -9 4 L1 6 Q7 0 6 -7Z M-13 -4 Q-19 -2 -16 3 L-12 4Z'
];
function koi(c,x,y,angle,s,t,i,night,activity){
  const wave=sin(t),wrist=sin(t-1.17),bend=wave*(.27+.18*activity);
  c.save();c.translate(x,y);c.scale(s,s*.58);c.rotate(angle);
  c.globalAlpha*=.7+.12*sin(t*.53+i)-.22*night+.08*activity;
  ellipse(c,'rgba(13,43,50,.34)',-.2,6,21,5);
  const pale='#f7e9c5',red=['#ff5224','#f06f24','#ff9324','#e83f1b'][i%4];
  const fin=blend(c,-3,-13,-3,12,'#edb379',pale,'#efc18e');
  // The two fin lobes pivot on the peduncle, independent of the tail stock.
  c.save();c.translate(-10,0);c.rotate(bend);
  fill(c,fin,'M1 -4 Q-4 -2 -10 -2 L-10 2 Q-3 2 1 4Z');
  c.translate(-8.7,0);c.rotate(wrist*.48);
  fill(c,fin,'M1 -2 C-5 -4 -7 -9 -17 -9 Q-16 -5 -8 0 Q-13 4 -16 8 C-9 8 -6 3 1 2Z');
  stroke(c,'#d7925d',.61,'M-1 -1 L-12 -6 M-1 1 L-12 5');
  c.restore();
  for(const d of [-1,1]){
    c.save();c.translate(8,5*d);c.scale(1,d);c.rotate(.24*wave);
    fill(c,fin,'M4 0 Q-5 13 -11 9 Q-10 2 -2 -1Z');
    stroke(c,'#e6bf8c',.67,'M1 1 L-7 7 M2 2 L-5 7');
    c.restore();
  }
  const skin=path('M27 0 C26 -7 15 -9 5 -8 Q-5 -7 -14 -3 L-14 3 Q-4 7 5 8 C17 9 25 6 27 0Z');
  fill(c,pale,skin);
  c.save();c.clip(skin);
  fill(c,red,marks[i%3]);
  fill(c,blend(c,0,-8,0,8,'rgba(43,67,76,.35)','rgba(255,248,208,.19)','rgba(32,66,78,.42)'),skin);
  stroke(c,'rgba(255,255,226,.69)',.88,'M-8 -1 C2 -3 13 -3 19 -1 M-4 0 Q2 -1 8 1');
  c.restore();
  for(const d of [-1,1])ellipse(c,'#3a3227',20,4.53*d,1.26,1.03);
  c.restore();
  c.save();c.translate(x,y);c.scale(s,s*.45);c.rotate(angle);
  c.globalAlpha*=.18+.28*activity;
  for(let d of [-1,1]){
    c.save();c.scale(1,d);c.translate(0,2*wave);
    stroke(c,'#eee8bb',1.1,'M26 6 Q15 14 -3 15 M-7 16 Q-18 17 -22 19');c.restore();
  }
  c.restore();
}
function position(i,t,age,fx,fy){
  const a=2.4*i+t*(.27+.083*cos(i*3.2)), b=a+.23*sin(3*a+i);
  const x=435+i*102+(75+28*cos(i))*cos(b),y=747+(29+11*sin(i*3.2))*sin(a+.4*i);
  const gathering=ease(age/(1.23+.145*i))*ease((6-age)/2.22);
  if(gathering<=0)return [x,y];
  const turn=2.4*i+.48*age+.08*sin(t*3+i);
  const r=44+20*cos(i*2.2)+9*sin(2*t+i);
  return [lerp(x,fx+r*cos(turn),gathering),lerp(y,fy+.49*r*sin(turn),gathering)];
}

export function drawAnimals(c,t,age,feedAge,foodX,foodY,night){
  c.save();c.lineJoin=c.lineCap='round';
  const a=feedAge>=0&&feedAge<6?feedAge:99;
  const hunger=ease(a/.5)*ease((6-a)/1.3);
  for(let i=0;i<8;i++){
    const [x,y]=position(i,t,a,foodX,foodY);
    const [px,py]=position(i,t-.17,a-.17,foodX,foodY);
    const angle=atan2((y-py)*1.73,x-px), speed=clamp(hypot(x-px,y-py)/22);
    koi(c,x,y,angle,.84+.15*cos(i*7.55),4.8*t+2.31*i+2.7*hunger,i,night,max(speed,hunger));
  }
  if(a<3.6) for(let n=0;n<3;n++){
    const u=(a-.38*n)/2.6;
    if(u>=0&&u<=1) ripple(c,foodX,foodY,6+u*88,.42*(1-u));
  }
  egrets(c,t,age,night);
  c.restore();
}
