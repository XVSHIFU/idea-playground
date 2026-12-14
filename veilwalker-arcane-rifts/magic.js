(() => {
'use strict';
const tau=Math.PI*2, {sin,cos,max,min,pow,abs,sqrt}=Math;
const clamp=(v,a=0,b=1)=>max(a,min(b,v)), lerp=(a,b,v)=>a+(b-a)*v, fract=v=>v-Math.floor(v);
const rand=(a=0,b=1)=>lerp(a,b,Math.random());
function surface(s,fn) {
  const c=document.createElement("canvas"); c.width=c.height=s;
  const p=c.getContext('2d');p.translate(s/2,s/2);fn(p);return c
}
function circle(g,r,a=0,b=tau){g.beginPath();g.arc(0,0,r,a,b);g.stroke()}
function line(g,x1,y1,x2,y2){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
function path(g,pts,fill=false){
  g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);g.closePath();if(fill)g.fill();else g.stroke()
}
function poly(g,n,r,off=0,inc=1){
  g.beginPath();for(let i=0;i<=n;i++){let a=i*tau/n*inc+off;g.lineTo(r*cos(a),r*sin(a))}g.closePath();g.stroke()
}
function spread(g,n,fn){g.save();for(let i=0;i<n;i++){fn(i);g.rotate(tau/n)}g.restore()}
function glow(g,x,y,r,color,alpha=1,sy=1) {
  if(r<=0||alpha<=0)return;
  g.save();g.translate(x,y);g.scale(1,sy);
  let gr=g.createRadialGradient(0,0,0,0,0,r);
  gr.addColorStop(0,color+'ff');gr.addColorStop(.15,color+'b0');gr.addColorStop(.42,color+'48');gr.addColorStop(.72,color+'13');gr.addColorStop(1,color+'00');
  g.globalCompositeOperation='lighter';g.globalAlpha*=alpha;g.fillStyle=gr;g.fillRect(-r,-r,r*2,r*2);g.restore()
}
function sprite(g,img,x,y,w,a=0,alpha=1,sy=1){
  g.save();g.translate(x,y);g.rotate(a);g.globalAlpha*=clamp(alpha);g.drawImage(img,-w/2,-w*sy/2,w,w*sy);g.restore()
}
// Thin curved trails on a luminous plasma core. Layers rotate at different speeds.
const emberRing=surface(1152,g=>{
  const r=400;
  let wash=g.createRadialGradient(0,0,260,0,0,576);
  for(let [v,c] of [[0,'#ff320000'],[.28,'#ff350010'],[.394,'#ff490063'],[.43,'#ff8100b7'],[.446,'#ffe334ff'],[.48,'#ff6600a4'],[.55,'#fd4a0044'],[.67,'#fc4b0019'],[1,'#fd550000']])wash.addColorStop(v,c);
  g.fillStyle=wash;g.fillRect(-576,-576,1152,1152);
  g.globalCompositeOperation='lighter';
  for(let i=0;i<530;i++){
    let a=rand(0,tau),s=rand(.025,.65),e=rand(-1,1),d=pow(abs(e),2)*23*Math.sign(e),k=rand(2,24);
    g.strokeStyle=['#ff5c00','#ff8d04','#ffc422','#ff5600','#ff4300'][i%5];
    g.globalAlpha=rand(.26,.85)*(1-abs(e)*.42);g.lineWidth=rand(.45,2.7);
    g.beginPath();
    for(let j=0;j<20;j++){let q=j/19,v=a+s*q,b=r+d+k*q*q+sin(v*43+i)*1.5;g.lineTo(b*cos(v),b*sin(v))}
    g.stroke()
  }
});
const filaments=surface(1152,g=>{
  g.globalCompositeOperation='lighter';
  for(let i=0;i<1200;i++){
    const a=rand(0,tau),b=rand(397,425),speed=rand(2,82)*rand(),slip=rand(1,12)/b;
    g.globalAlpha=rand(.4,1);g.strokeStyle=i%3?'#ff880d':'#ff4f06';g.lineWidth=rand(.5,2.4);
    g.save();g.rotate(a);g.beginPath();g.moveTo(b,0);g.quadraticCurveTo(b+slip*150,speed*.64,b+speed*rand(.05,.46),speed);g.stroke();g.restore();
  }
});
const jets=Array.from({length:1650},(_,i)=>[rand(0,tau),rand(),rand(.22,.97),rand(.15,1.9),rand(-.3,.35),rand(.38,1.7),rand(.28,1),i%5]);
const glints=Array.from({length:180},()=>[rand(-1,1),rand(),rand(),rand()]);
function reflection(g,x,y,r,t) {
  g.save();g.globalCompositeOperation="lighter";
  glow(g,x,y+r*1.025,r*1.19,'#ff6506',.45,.18);
  glow(g,x,y+r*1.13,r*.65,'#ff9a09',.32,.7);
  for(let [x0,z,q,k] of glints){
    const p=z*z*.9,w=(.02+k*.3)*r*(1+p);
    let xb=x+x0*r*(.36+p*.8)+sin(t*2+z*63)*r*.025, yb=y+r*(.98+p);
    g.globalAlpha=(.05+.36*q)*(1-z*.77)*(.8+sin(4*t+x0*13)*.2);
    g.fillStyle=q>.84?'#ffbb53':'#ff7508';g.fillRect(xb-w/2,yb,w,.65+k*p*3);
  }
  g.restore()
}
function spray(g,x,y,r,t,amount=1,color=0,detail=1) {
  g.save();g.translate(x,y);g.globalCompositeOperation="lighter";
  const palettes=[['#ff3900','#ff7100','#ffb31b','#ff6d03','#ffc95a'],['#00ff76','#00cc72','#90ffbf','#4affc6','#78ffe5'],['#396dff','#479bff','#7ae6ff','#a3f8ff','#8fadff']];
  for(let j=0;j<5;j++){
    g.beginPath();
    for(let i=j;i<jets.length*detail;i+=5){
      const s=jets[i],f=fract(t/s[2]+s[1]),v=f*s[2],a=s[0]+(t-v)*1.8,ca=cos(a),sa=sin(a);
      const speed=s[3]*1.26,k=s[4]+.33,px=1+v*k,py=v*speed,scale=1/(1+(s[5]-1)*v*.3);
      let xx=r*scale*(ca*px-sa*py),yy=r*scale*(sa*px+ca*py+v*v*.66);
      let len=r*(1-f)*s[6]*(j===2?.018:.052);
      if(i%45<5)len*=2.3;
      g.moveTo(xx,yy);g.lineTo(xx+len*(k*ca-speed*sa),yy+len*(k*sa+speed*ca+v*1.32));
    }
    g.globalAlpha=clamp(amount*[.7,.68,1,.78,.96][j]);g.strokeStyle=palettes[color][j];
    g.lineWidth=max(.65,min(2.4,r/193))*[1.95,.72,1.24,1.05,.8][j];g.stroke();
  }
  g.restore()
}
function gate(g,img,x,y,r,t,open,zoom,panX,panY,detail) {
  let k=clamp(open),w=r*k;
  if(w<2)return;
  if(zoom<.4)reflection(g,x,y,w,t);
  g.save();g.translate(x,y);g.beginPath();g.arc(0,0,w,0,tau);g.clip();
  // The view through the gate expands as the camera crosses its surface.
  let h=max(r*2.07,w*2.04),iw=img.width/img.height*h;
  g.drawImage(img,-iw/2-panX*w*.13,-h/2-panY*w*.02,iw,h);
  let gr=g.createRadialGradient(0,0,w*.67,0,0,w);
  gr.addColorStop(0,"#41180200");gr.addColorStop(.68,"#8f360038");gr.addColorStop(.95,"#ff87006b");gr.addColorStop(1,"#ffbe44ec");g.fillStyle=gr;g.fillRect(-w,-w,w*2,w*2);
  g.restore();
  g.save();g.globalCompositeOperation='lighter';
  sprite(g,emberRing,x,y,w*2.88,t*1.43,1);
  sprite(g,filaments,x,y,w*2.88,t*2.28,.94);
  sprite(g,filaments,x,y,w*2.94,t*1.34,.64);
  g.restore();
  if(zoom<.8)spray(g,x,y,w,t,1-zoom,0,detail);
  for(let i=0;i<10;i++){
    const a=i*tau*.1+t*.92+sin(i*104)*.28;
    let q=sin(t*8+i*13.4)*.15+.34;
    glow(g,x+w*cos(a),y+w*sin(a),w*.34,'#ff6503',q)
  }
}
function highLight(c,scale=1){
  return surface(c.width,p=>{const n=c.width;p.filter='blur('+Math.round(8*scale)+'px)';p.globalAlpha=.9;p.drawImage(c,-n/2,-n/2);p.filter='none';p.globalCompositeOperation='lighter';p.drawImage(c,-n/2,-n/2)})
}
function engraving(type,layer){
  const c=surface(1024,g=>{
    const gold=type==='sun';
    g.strokeStyle=g.fillStyle=gold?'#ff8a0a':'#28ff98';g.lineWidth=2.9;g.lineJoin='round';
    if(layer===0){
      [390,400,405,440,447].forEach((r,i)=>{g.lineWidth=[1.5,4,1,2,4][i];circle(g,r)});
      g.lineWidth=1.7;
      spread(g,144,i=>{line(g,449,0,i%6===0?475:i%3===0?464:457,0)});
      spread(g,48,i=>{
        g.save();g.translate(423,0);g.rotate(-Math.PI/2);
        path(g,[[-10,10],[2,-11],[8,8]]);line(g,-8,-4,8,1);
        if(i%3===0)line(g,0,-14,0,12);
        if(i%3===1)line(g,-10,-8,11,-8);
        if(i%4===0)line(g,6,-13,10,10);g.restore()
      });
      g.lineWidth=2.5;spread(g,12,i=>{path(g,[[404,-12],[435,0],[404,12],[390,0]],true);path(g,[[448,-13],[483,0],[448,13]])});
    }else if(layer===1){
      g.lineWidth=2;[250,257,317,338,379].forEach(r=>circle(g,r));
      if(gold){
        for(let j=0;j<4;j++){g.lineWidth=j%2?2:4;poly(g,4,389,j*Math.PI/8)}
        g.lineWidth=3;
        spread(g,8,i=>{g.save();g.translate(340,0);circle(g,38);circle(g,30);poly(g,3,28);g.restore();line(g,163,0,283,0);path(g,[[140,0],[260,15],[280,0],[260,-15]])});
        poly(g,8,233);poly(g,8,214,0,3)
      }else{
        spread(g,60,i=>{g.lineWidth=i%5===0?5:2;line(g,372,0,i%5===0?324:352,0)});
        spread(g,12,i=>{g.save();g.translate(288,0);g.rotate(Math.PI/2);g.font="bold 39px Georgia";g.textAlign='center';g.textBaseline='middle';g.fillText(['III','IV','V','VI','VII','VIII','IX','X','XI','XII','I','II'][i],0,0);g.restore()});
        poly(g,12,237,0,5);poly(g,12,221);circle(g,208);
      }
    }else{
      if(gold){
        circle(g,155);circle(g,162);
        spread(g,12,i=>{g.save();g.translate(73,0);circle(g,73);g.restore()});
        poly(g,6,145);g.lineWidth=4;poly(g,3,128);poly(g,3,128,Math.PI);
        [42,53,69].forEach(r=>circle(g,r));poly(g,4,42)
      }else{
        g.lineWidth=5;circle(g,27);circle(g,45);
        path(g,[[-74,0],[0,-15],[351,0],[0,15]],true);g.rotate(-1.9);path(g,[[-50,0],[0,-18],[227,0],[0,18]],true)
      }
    }
  });return highLight(c)
}
const cache={};
function seal(g,x,y,r,t,clock=false,tilt=0,intensity=1) {
  if(r<3 || intensity<.01)return;
  const type=clock?'time':'sun';
  const tex=cache[type]||(cache[type]=[0,1,2].map(i=>engraving(type,i)));
  g.save();g.translate(x,y);g.globalAlpha*=clamp(intensity);
  g.rotate(tilt*.33);g.scale(1-abs(tilt)*.16,1);
  g.fillStyle=clock?'#021f24a1':'#381c0899';g.beginPath();g.arc(0,0,r,0,tau);g.fill();
  glow(g,0,0,r*1.5,clock?'#20ed97':'#ff6914',.21);
  g.globalCompositeOperation='lighter';
  sprite(g,tex[0],0,0,r*2.29,t*(clock?-.51:.19));
  sprite(g,tex[1],0,0,r*2.29,t*(clock?.15:-.34),.97);
  sprite(g,tex[2],0,0,r*2.29,t*(clock?-2.7:.56));
  glow(g,0,0,r*.53,clock?'#27ff9e':'#ff7f00',.47);
  for(let i=0;i<8;i++){let a=i*tau/8+t*.19;glow(g,cos(a)*r,sin(a)*r,r*.18,clock?'#1dffa8':'#ff7900',.58)}
  g.restore()
}
function shard(g,x,y,s,t,a) {
  g.save();g.translate(x,y);g.rotate(a+t*.28);g.scale(s*(.2+abs(cos(t+a*17))*.8),s);
  g.lineWidth=.012;g.strokeStyle='#b5edff';g.fillStyle='#bcfbff88';
  path(g,[[-.37,.4],[.14,-1],[.42,.3],[.1,.9]],true);path(g,[[-.37,.4],[.14,-1],[.42,.3],[.1,.9]]);
  g.fillStyle='#161969a8';path(g,[[.14,-1],[.42,.3],[-.12,.25]],true);g.fillStyle='#e2fbffb0';path(g,[[.42,.3],[-.12,.25],[.1,.9]],true);
  g.restore()
}
function crystal(g,x,y,r,t,p) {
  g.save();g.translate(x,y);
  glow(g,0,0,r*3.1,'#9d26ff',.84);
  g.rotate(t*1.6);
  g.strokeStyle='#ffb6ff';g.lineWidth=1.4;
  circle(g,r*1.24,0,tau*.36);circle(g,r*1.24,Math.PI,tau*.87);
  g.lineWidth=1;poly(g,4,r*1.42,t*-.9);
  g.rotate(-t*1.15);g.scale(r,r);g.lineWidth=.04;
  g.fillStyle='#371459';g.strokeStyle='#ffdcff';path(g,[[0,-1.13],[.72,0],[0,1.13],[-.72,0]],true);
  g.fillStyle='#a23bff';path(g,[[0,-1.13],[.72,0],[-.17,.15]],true);
  g.fillStyle='#ffa3ff';path(g,[[0,-1.13],[-.72,0],[-.17,.15]],true);
  g.fillStyle='#7822d4';path(g,[[-.72,0],[0,1.13],[-.17,.15]],true);
  path(g,[[0,-1.13],[.72,0],[0,1.13],[-.72,0]]);
  glow(g,-.1,.08,.58,'#fff6ff',1);
  if(p>.75){g.strokeStyle='#ff628a';g.lineWidth=.068;circle(g,1.65,-Math.PI/2,tau*(p-.75)*4-Math.PI/2)}
  g.restore()
}
window.Arcana={gate,seal,spray,glow,shard,crystal,line,circle,path,rand,lerp,clamp,tau};
})();
