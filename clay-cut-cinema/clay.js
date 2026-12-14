/* The sculpture is a union of round strands. At a point in the clay,
   z² <= r² - distanceToStrand². A single field drives the sculpture,
   the projector, and the little contact prints in the transport. */
'use strict';
const W = 7.65, H = 4.2, D = 1.82;
const min=Math.min,max=Math.max,sqrt=Math.sqrt,abs=Math.abs,cos=Math.cos,sin=Math.sin,PI=Math.PI;
const clamp=(t,lo=0,hi=1)=>min(hi,max(lo,t));
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const $=s=>document.querySelector(s);
const inks=['#f74423','#2158ee','#ffb21e','#14a771'];
const base=[[243,62,29],[32,83,230],[247,167,25],[12,164,108]];
function pattern(n) {
  const paths=[];
  function strand(c,r,fn,start=0,end=1) {
    const points=Array.from({length:41},(_,i)=>fn(start+(end-start)*i/40));
    paths.push({c,r,points});
  }
  if(n===0){
    const arc=t=>[2.90*t,1.19-2.415*t*t];
    strand(0,.432,arc,-1,0);strand(1,.432,arc,0,1);
  }else if(n===1){
    const hills=t=>[2.93*t,.93-2.1*(abs(t)*2-1)**2];
    strand(0,.348,hills,-1,0);strand(1,.348,hills,0,1);
  }else if(n===2){
    const wave=t=>[t*2.94,sin(t*PI*1.38)*1.06];
    strand(1,.31,wave,-1,-.33);strand(2,.31,wave,-.33,.33);strand(0,.31,wave,.33,1);
  }else{
    strand(1,.328,t=>[2.6*cos(t),1.25*sin(t)],PI/2,PI*1.5);
    strand(0,.328,t=>[2.6*cos(t),1.25*sin(t)],-PI/2,PI/2);
    strand(2,.41,t=>[.02*t,0]);
  }
  return paths;
}
const P=152, NX=Math.round(W*P), NY=Math.round(H*P);
const height2=new Float32Array(NX*NY), pigment=new Uint8Array(NX*NY);
let bounds;
function build(paths) {
  height2.fill(-5);pigment.fill(0);
  let x0=W,x1=-W,y0=H,y1=-H;
  for(const {points,c,r} of paths) {
    for(let k=0;k<points.length;k++){
      let [ax,ay]=points[k],[bx,by]=points[k+1]||points[k];
      x0=min(x0,ax-r);x1=max(x1,ax+r);y0=min(y0,ay-r);y1=max(y1,ay+r);
      if(!points[k+1]&&k>0)continue;
      const u=bx-ax,v=by-ay,inv=1/(u*u+v*v||1),m=r+.12;
      const l=max(0,Math.floor((min(ax,bx)+W/2-m)*P)),rr=min(NX-1,Math.ceil((max(ax,bx)+W/2+m)*P)),
        top=max(0,Math.floor((H/2-max(ay,by)-m)*P)),bottom=min(NY-1,Math.ceil((H/2-min(ay,by)+m)*P));
      for(let j=top;j<=bottom;j++){
        const dy=H/2-j/P-ay;
        for(let i=l,ix=j*NX+i;i<=rr;i++,ix++){
          const dx=i/P-W/2-ax;
          const t=clamp((dx*u+dy*v)*inv),d=r*r-(dx-t*u)**2-(dy-t*v)**2;
          if(d>height2[ix]+1e-7) {height2[ix]=d;pigment[ix]=c}
        }
      }
    }
  }
  bounds={x:[x0+.008,x1-.008],y:[y0+.008,y1-.008]};
}
// Speckle and a broad, irregular highlight simulate hand-rolled material.
function colorPixel(buffer,k,c,light,texture){
  const rgb=base[c], high=clamp((light-.72)/.28),shade=.64+.46*light;
  const grain=texture+high**2*21;
  buffer[k]=rgb[0]*shade+grain;
  buffer[k+1]=rgb[1]*shade+grain*.98;
  buffer[k+2]=rgb[2]*shade+grain*.94;
}
const relief=canvas(NX,NY);
function makeRelief() {
  let g=relief.getContext('2d'),pic=g.createImageData(NX,NY),buf=pic.data;
  for(let j=1;j<NY-1;j++)for(let i=1,idx=NX*j+1;i<NX-1;i++,idx++){
    const n=height2[idx]; if(n<-.095)continue;
    const k=idx*4;
    const h=sin(i*.084+sin(j*.022)*2)*cos(j*.038)+cos(j*.149+sin(i*.05))*sin(i*.12);
    const v=n+h*.0018;
    if(v<0)continue;
    const x=(height2[idx-1]-height2[idx+1])*P*.25,
      y=(height2[idx-NX]-height2[idx+NX])*P*.25,
      z=sqrt(v);
    const r=sqrt(x*x+y*y+z*z);
    const light=clamp((-.43*x-.67*y+.65*z)/r,-.22,1);
    const noise=(Math.random()-.5)*22+h*2.6+sin(i*.39+sin(j*.032)*3)*sin(j*.42)*2;
    colorPixel(buf,k,pigment[idx],light,noise);
    buf[k+3]=255*min(1,v*240);
  }
  g.putImageData(pic,0,0);
}
const F=96;
function position(axis,frame){
  const [a,b]=bounds[axis];
  return a+(b-a)*(frame+.5)/F;
}
// Intersect the actual solid with this frame's plane. Read one
// column (x fixed) or one row (y fixed), then draw the depth extent.
function project(g,w,h,axis,f,small=false) {
  const fixed=position(axis,f),wide=axis==='y';
  const long=wide?w:h,short=wide?h:w,mid=short/2;
  const scale=(wide?w/W:h/H)*(small?1:.94);
  const line=wide?clamp(Math.round((H/2-fixed)*P),0,NY-1)*NX:clamp(Math.round((fixed+W/2)*P),0,NX-1);
  let pic=g.createImageData(w,h),buf=pic.data;
  for(let a=0;a<long;a++){
    const p=(a-long*.5+.5)/scale+(wide?W:H)/2;
    const t=Math.round(p*P);
    if(t<=0||t>=(wide?NX:NY)-1)continue;
    const ix=wide?line+t:line+t*NX;
    const d=height2[ix]; if(d<=0)continue;
    const radius=sqrt(d)*scale,stride=wide?1:NX;
    const normal=clamp(.25*P*(height2[ix-stride]-height2[ix+stride]),-.52,.52);
    const c=pigment[ix];
    let from=max(0,Math.floor(mid-radius)),to=min(short,Math.ceil(mid+radius));
    for(let b=from;b<to;b++){
      const z=(b+.5-mid)/scale;
      const a0=(radius-abs(b+.5-mid)+.5);
      const k=4*(wide?b*w+a:a*w+b);
      const dx=wide?normal:z,dy=wide?z:normal,dz=sqrt(max(0,d-z*z));
      const light=clamp((-.4*dx-.59*dy+.705*dz)/sqrt(dx*dx+dy*dy+dz*dz||1),-.23,1);
      const grain=small?0:(((a*113+b*319+(a^b*11)*41)%37)-18)*.55+sin(a*.39+b*.32)*1.9+sin(b*.12)*sin(a*.11)*3;
      colorPixel(buf,k,c,light,grain);
      buf[k+3]=min(1,a0)*255;
    }
  }
  g.putImageData(pic,0,0);
}
