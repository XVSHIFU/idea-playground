(() => {
'use strict';
const {tau,rand,clamp,glow,seal,spray,circle,crystal,line,path}=window.Arcana;
const {min,max,sin,cos,hypot,exp,abs,atan2}=Math;
const colors=['#ff972e','#cd62ff','#ffe195','#72cdff'];
const labels=['星火','紫晶','铜钟','浮石'];
const guides=[
  '点两处开一对门，让物件穿越',
  '点击震开物件，按住法盾反弹星火',
  '轻点折叠，拖动改变重力方向',
  '按住倒放最近八秒，松手继续',
  '轻点发射星火，或拖动瞄准再松手',
  '按住吸引，快速拖动后松手甩出'
];
window.Adventures[6]=G=>{
  const {g}=G;
  let bodies=[],gates=[],history=[],traces=[],spawn=-1,serial=0,clock=0;
  let gravity=null,drag=null,rewinding=false,available=0,reel=0,holdAge=0,tempo=0,nextShot=0,nextSound=0;

  const L=()=>G.x(0),R=()=>G.x(1),T=()=>G.y(.005),B=()=>G.y(.99);
  const rad=b=>G.u*[.022,.043,.065,.045][b.kind];
  const coord=(x,y,pad=0)=>({x:clamp(x,L()+pad,R()-pad)/G.w,y:clamp(y,T()+pad,B()-pad)/G.h});
  const radius=()=>G.u*.095;
  function add(kind,x,y,vx=0,vy=0){
    if(bodies.length>=30)bodies.splice(max(0,bodies.findIndex(b=>b.kind===0)),1);
    const b={id:++serial,kind,vx,vy,age:0,ring:0,spin:rand(-.8,.8),ang:rand(0,tau),block:0,cd:0,life:kind===0?10:Infinity};
    Object.assign(b,coord(x,y,rad(b)));bodies.push(b);return b
  }
  function snapshot(){

    history.push({b:bodies.map(o=>({...o})),g:gates.map(o=>({...o})),f:gravity&&{...gravity},t:clock});
    while(history.length>1&&clock-history[0].t>8)history.shift()
  }
  function restore(s){
    clock=s.t;bodies=s.b.map(b=>({...b}));gates=s.g.map(a=>({...a}));gravity=s.f&&{...s.f};G.fold(gravity?.91:0);
  }
  function refresh(){
    G.status(namesForWorld()+(spawn>=0?' · 放置'+labels[spawn]:gravity?' · 重力偏转':' · 无冷却'));
    const hint=spawn>=0?'轻点放置'+labels[spawn]+'，也可切换法术':G.spell===0&&gates.length===1?'再点一处，打开另一扇门':G.spell===2&&gravity?'拖动改变重力，轻点恢复正常':guides[G.spell];
    G.hint(hint);
  }
  function namesForWorld(){return ['倒悬之城','云巅古寺','星海遗迹'][G.world]}
  function stop(){
    if(rewinding){rewinding=false;G.reverse(false);G.play('select');traces=[];refresh()}
    drag=null;holdAge=0;
  }
  function clear(){
    stop();bodies=[];gates=[];gravity=null;spawn=-1;traces=[];history=[];clock=0;
    G.fold(0);G.equip(4);G.play('select');G.toast('场地已清空');refresh();snapshot()
  }
  function place(i){stop();spawn=i;G.equip(-1);G.play('select');refresh()}
  function storm(){
    stop();spawn=-1;G.equip(4);
    for(let i=0;i<9;i++){
      const a=i*tau/9,v=rand(.3,.6);
      add(0,G.x(.5)+cos(a)*.115*G.u,G.y(.49)+sin(a)*.115*G.u,cos(a)*v,sin(a)*v)
    }
    G.play('open');G.burst(G.x(.5),G.y(.5),70);G.wave(G.x(.5),G.y(.5));refresh()
  }
  function ring(b){
    if(b.cd>0)return;
    b.ring=1;b.cd=.42;
    G.play('bell',b.x>.5?1:0);G.wave(b.x*G.w,b.y*G.h,0,.42);G.burst(b.x*G.w,b.y*G.h,30)
  }
  function shoot(sx,sy,dx,dy){
    const n=hypot(dx,dy)||1,v=.84;
    let b=add(0,sx,sy,dx/n*v,dy/n*v);
    G.play('draw');G.burst(b.x*G.w,b.y*G.h,12);nextShot=G.t+.25
  }
  function push(x,y){
    G.wave(x,y,0,.81);G.play('block');G.burst(x,y,40);
    for(const b of bodies){
      let dx=b.x*G.w-x,dy=b.y*G.h-y,n=hypot(dx,dy);
      if(n>G.u*.38)continue;
      if(b.kind===2)ring(b);
      if(n<3){dx=(b.id%2?1:-1);dy=-.45;n=1.1}
      let k=.99*(1-n/(G.u*.49));b.vx=k*dx/n;b.vy=k*dy/n;b.block=.22
    }
  }
  function aimGravity(x,y){
    const dx=x-drag.x,dy=y-drag.y,n=hypot(dx,dy);
    if(n<12)return;
    gravity={x:dx/n,y:dy/n};G.fold(.91)
  }
  function down(x,y){
    drag={x,y,cx:x,cy:y,vx:0,vy:0,t:G.t};holdAge=0;
    if(spawn>=0)return;
    switch(G.spell){
      case 0:G.play('draw');break;
      case 1:push(x,y);break;
      case 3:
        rewinding=true;G.reverse(true);G.play('rewind');G.wave(x,y,1,.76);
        available=history.length;reel=0;traces=[];break;
      case 5:G.play('fold');G.wave(x,y,3,.5);break
    }
  }
  function move(x,y){
    if(!drag||!G.held||spawn>=0)return;
    const dt=clamp(G.t-drag.t,.016,.09);
    drag.vx=.45*drag.vx+.55*(x-drag.cx)/(G.u*dt);drag.vy=.45*drag.vy+.55*(y-drag.cy)/(G.u*dt);
    drag.t=G.t;drag.cx=x;drag.cy=y;
    if(G.spell===2)aimGravity(x,y)
  }
  function up(x,y){
    if(!drag)return;
    const dx=x-drag.x,dy=y-drag.y,dist=hypot(dx,dy);
    if(spawn>=0){
      const b=add(spawn,x,y,spawn===0?.31:0,spawn===0?-.23:0);
      G.play('open');G.burst(b.x*G.w,b.y*G.h,40,[0,3,0,2][spawn]);spawn=-1;G.equip(4)
    }else if(G.spell===0){
      if(gates.length===2)gates=[];
      if(G.path.length>5){
        const xs=G.path.map(p=>p.x),ys=G.path.map(p=>p.y);
        x=(Math.min(...xs)+Math.max(...xs))/2;y=(Math.min(...ys)+Math.max(...ys))/2
      }
      const p=coord(x,y,radius());
      if(gates.length===1&&hypot((gates[0].x-p.x)*G.w,(gates[0].y-p.y)*G.h)<radius()*2.25){
        G.toast('两扇门之间多留点距离')
      }else{
        gates.push(p);G.burst(p.x*G.w,p.y*G.h,55,gates.length===1?0:2);G.play('open');
        if(gates.length===2)G.toast('双门已连接 · 试试发射星火')
      }
    }else if(G.spell===2){
      if(dist<12){gravity=gravity?null:{x:0,y:-1}}else aimGravity(x,y);
      G.fold(gravity?.91:0);G.play('fold');G.wave(x,y,2,.91)
    }else if(G.spell===4){
      if(dist<10){
        const ax=G.x(.5),ay=G.y(1);
        shoot(ax,ay,x-ax,Math.min(-.1,y-ay))
      }else shoot(drag.x,drag.y,dx,dy)
    }else if(G.spell===5){
      let vx=drag.vx,vy=drag.vy,n=hypot(vx,vy);
      if(G.t-drag.t>.17){vx=vy=n=0}
      for(const b of bodies){
        const bx=b.x*G.w-x,by=b.y*G.h-y,l=hypot(bx,by)+.01;
        if(n>.22){b.vx=clamp(vx,-1.5,1.5);b.vy=clamp(vy,-1.5,1.5)}
        else{b.vx=bx/l*.53;b.vy=by/l*.53}
      }
      G.play('block');G.burst(x,y,45,3)
    }
    stop();refresh()
  }
  function select(i){stop();spawn=-1;G.play(['draw','shield','select','select','draw','select'][i]);refresh()}
  function advance(dt){
    const w=G.w,h=G.h,u=G.u;clock+=dt;
    for(let b of bodies){
      const r=rad(b),k=b.kind;
      b.age+=dt;b.life-=dt;b.ring=max(0,b.ring-dt*.96);b.cd-=dt;b.block-=dt;b.ang+=b.spin*dt;
      let x=b.x*w,y=b.y*h;
      if(gravity){b.vx+=gravity.x*dt*.84;b.vy+=gravity.y*dt*.84}
      if(drag&&G.spell===5){
        const dx=(G.px-x)/u,dy=(G.py-y)/u,l=hypot(dx,dy)+.0001;
        b.vx+=(dx*17-dy*.95/l)*dt;b.vy+=(dy*17+dx*.95/l)*dt;
        b.vx*=exp(-dt*3.7);b.vy*=exp(-dt*3.7)
      }
      if(drag&&G.spell===1&&b.block<=0&&hypot(G.px-x,G.py-y)<u*.118+r){
        if(k===2)ring(b);
        const nx=(x-G.px)/u,ny=(y-G.py)/u,m=hypot(nx,ny)+.0001,v=max(.46,hypot(b.vx,b.vy));
        b.vx=nx/m*v;b.vy=ny/m*v;b.block=.28;G.burst(x,y,10)
      }
      let dragCoeff=exp(-dt*(k===0?.014:gravity?.32:1.26));
      b.vx=clamp(b.vx*dragCoeff,-1.65,1.65);b.vy=clamp(b.vy*dragCoeff,-1.65,1.65);
      x+=b.vx*u*dt;y+=b.vy*u*dt;
      if(gates.length===2&&b.block<=0){
        for(let j=0;j<2;j++){
          const a=gates[j],c=gates[1-j];
          if(hypot(x-a.x*w,y-a.y*h)<radius()*.88){
            G.burst(x,y,20,j?2:0);const v=hypot(b.vx,b.vy);
            if(v<.12){b.vx=c.x>.5?-.32:.32;b.vy=0}
            x=c.x*w;y=c.y*h;b.block=.54;
            if(G.t>nextSound){G.play('travel');nextSound=G.t+.35}
            G.burst(x,y,27,j?0:2);break
          }
        }
      }
      const damp=k===0?.997:.77;
      if(x<L()+r||x>R()-r){b.vx=abs(b.vx)*damp*(x<L()+r?1:-1);x=clamp(x,L()+r,R()-r)}
      if(y<T()+r||y>B()-r){b.vy=abs(b.vy)*damp*(y<T()+r?1:-1);y=clamp(y,T()+r,B()-r)}
      b.x=x/w;b.y=y/h
    }
    for(let i=0;i<bodies.length;i++){
      let a=bodies[i];if(a.life<=0)continue;
      for(let j=i+1;j<bodies.length;j++){
        let b=bodies[j];if(b.life<=0||a.life<=0||(!a.kind&&!b.kind))continue;
        const dx=(b.x-a.x)*w,dy=(b.y-a.y)*h,d=hypot(dx,dy),hit=rad(a)+rad(b);
        if(d>=hit)continue;
        const n=d||1,nx=d?dx/n:1,ny=dy/n;
        if(!a.kind||!b.kind){
          const [orb,other]=a.kind?[b,a]:[a,b];
          if(other.kind===1){orb.life=other.life=0;G.play('crystal');G.burst(other.x*w,other.y*h,64,3);G.wave(other.x*w,other.y*h,3,.36);continue}
          if(other.kind===2)ring(other)
        }
        let dot=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;
        const ma=a.kind===0?.2:1,mb=b.kind===0?.2:1;
        if(dot>0){
          const j=1.93*dot/(ma+mb);
          a.vx-=nx*j*mb;a.vy-=ny*j*mb;b.vx+=nx*j*ma;b.vy+=ny*j*ma;
          if(dot>.42){if(a.kind===2)ring(a);if(b.kind===2)ring(b)}
        }
        a.x-=nx*(hit-d)*.5/w;a.y-=ny*(hit-d)*.5/h;b.x+=nx*(hit-d)*.5/w;b.y+=ny*(hit-d)*.5/h
      }
    }
    bodies=bodies.filter(b=>b.life>0)
  }
  function update(dt){
    if(drag)holdAge+=dt;
    if(rewinding){
      reel+=dt*1.5;
      while(history.length>1&&reel>.032){history.pop();reel-=.032}
      if(history.length)restore(history.at(-1));
      G.status(history.length>1?'已回溯 '+(max(0,available-history.length)*.032).toFixed(1)+' 秒':'已回到最早一刻');
      G.hint('松开后从这一刻继续施法');return
    }
    if(G.spell===4&&drag&&holdAge>.46&&G.t>nextShot&&hypot(G.px-drag.x,G.py-drag.y)<13){
      shoot(G.x(.5),G.y(1),G.px-G.x(.5),min(-2,G.py-G.y(1)))
    }
    let remaining=dt;
    while(remaining>0){
      const step=min(remaining,.012);remaining-=step;advance(step);tempo+=step;
      if(tempo>=.032){
        tempo-=.032;snapshot();
        for(let b of bodies)if(!b.kind||hypot(b.vx,b.vy)>.26)traces.push({x:b.x,y:b.y,t:clock,k:b.kind})
      }
    }
    traces=traces.filter(b=>clock-b.t<.23)
  }
  function stone(x,y,r,a){
    g.save();g.translate(x,y);g.scale(r,r);g.rotate(a);
    const p=[[-.85,-.28],[-.29,-.98],[.78,-.64],[.94,.23],[.22,.91],[-.7,.61]];
    const fills=['#6683a6','#bde7fc','#47779b','#183259','#25374c','#305175'];
    for(let i=0;i<6;i++){g.fillStyle=fills[i];path(g,[[-.18,-.04],p[i],p[(i+1)%6]],true)}
    g.lineWidth=.022;g.strokeStyle='#a5dcff';path(g,p);
    g.strokeStyle='#ffffff55';g.lineWidth=.009;
    for(let i=0;i<6;i++){
      const pt=p[i],end=p[(i+1)%6];line(g,...pt,-.18,-.04);
      for(let n=1;n<8;n++){
        const k=n/10;g.globalAlpha=.36+.32*Math.sin(i*n);
        line(g,-.18+k*(pt[0]+.18),-.04+k*(pt[1]+.04),-.18+k*(end[0]+.18),-.04+k*(end[1]+.04))
      }
    }
    g.globalAlpha=.95;g.strokeStyle='#ffe4a2';g.lineWidth=.029;
    g.rotate(-a);circle(g,.41);path(g,[[0,-.48],[.28,0],[0,.48],[-.28,0]]);
    glow(g,0,0,.58,'#61c8ff',.86);g.restore()
  }
  function draw(){
    const u=G.u,x=G.px,y=G.py,t=G.t;
    if(gravity){
      g.save();g.translate(G.x(.5),G.y(.15));g.rotate(atan2(gravity.y,gravity.x));g.strokeStyle='#b9edff';g.lineWidth=2;
      circle(g,u*.036);line(g,-u*.017,0,u*.016,0);line(g,u*.007,-u*.01,u*.017,0);line(g,u*.007,u*.01,u*.017,0);g.restore()
    }
    gates.forEach((o,i)=>G.gate(o.x*G.w,o.y*G.h,radius(),2*i));
    g.save();g.globalCompositeOperation='lighter';
    for(const v of traces){
      const k=clamp(1-(clock-v.t)/.23);
      g.fillStyle=colors[v.k];g.globalAlpha=k*.38;g.beginPath();g.arc(v.x*G.w,v.y*G.h,u*.013*k,0,tau);g.fill()
    }
    g.restore();
    for(const b of bodies){
      const x=b.x*G.w,y=b.y*G.h,r=rad(b);
      switch(b.kind){
        case 0:
          glow(g,x,y,r*3.9,'#ff6003',1);
          glow(g,x,y,r*1.47,'#ffd54f',1);
          g.save();g.translate(x,y);g.strokeStyle='#ffe785';g.lineWidth=1.6;
          for(let i=0;i<3;i++)circle(g,r*(.79+.13*i),i*2+clock*4,i*2+clock*4+2.6);
          g.fillStyle='#fff8db';g.beginPath();g.arc(0,0,r*.43,0,tau);g.fill();g.restore();break;
        case 1:crystal(g,x,y,r,clock*.56+b.id,.4);break;
        case 2:{
          const w=r*1.75;
          g.save();g.translate(x,y-r);g.rotate(sin(17*b.age)*b.ring*.35);
          glow(g,0,r,r*2.1,'#ff9a3d',.34+.38*b.ring);
          g.drawImage(G.assets.bell,-w/2,0,w,w*4/3);g.restore();break
        }
        case 3:stone(x,y,r,b.ang)
      }
    }
    if(!drag||spawn>=0)return;
    if(G.spell===0){
      g.save();g.beginPath();for(const a of G.path)g.lineTo(a.x,a.y);g.lineWidth=3;g.strokeStyle='#ffdb88';g.shadowColor='#ff8600';g.shadowBlur=10;g.stroke();g.restore();glow(g,x,y,u*.08,'#ff9020',.8)
    }else if(G.spell===1||G.spell===3){
      const rev=G.spell===3,r=u*(rev?.164:.118);
      seal(g,x,y,r,rev?t*1.4:t,rev,0,.95);
      spray(g,x,y,r,t,.67,rev?1:0,.18)
    }else if(G.spell===4){
      const a=drag.x,b=drag.y;glow(g,a,b,u*.1,'#ffaa31',.8);
      if(hypot(a-x,b-y)>9){
        g.save();g.setLineDash([5,7]);g.strokeStyle='#ffe4a3';g.lineWidth=2;line(g,a,b,x,y);g.restore()
      }
    }else if(G.spell===5){
      glow(g,x,y,u*.245,'#9d39ff',.75);g.save();g.translate(x,y);g.globalCompositeOperation='lighter';g.strokeStyle='#cc9bff';
      for(let i=0;i<9;i++){g.lineWidth=1.8;g.rotate(i*.59+t*.061);g.beginPath();g.ellipse(0,0,u*.153,u*(.04+.02*cos(i+t*3)),t,0,tau);g.stroke()}
      g.restore()
    }
  }
  G.action('召唤物件',()=>G.objects());G.equip(4);
  add(2,G.x(.5),G.y(.25));add(1,G.x(.23),G.y(.48));add(1,G.x(.77),G.y(.48));add(3,G.x(.105),G.y(.73));add(3,G.x(.895),G.y(.73));
  snapshot();refresh();
  return {draw,update,select,down,up,move,cancel:stop,place,clear,storm,refresh}
};
})();
