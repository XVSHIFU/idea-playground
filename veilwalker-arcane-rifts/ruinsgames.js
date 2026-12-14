(() => {
  'use strict';
  const {sin,cos,PI,hypot,min,max,abs}=Math, TAU=2*PI;
  const sat=x=>min(1,max(0,x)),mix=(a,b,t)=>a+(b-a)*t;
  const smooth=x=>sat(x)**2*(3-2*sat(x));
  const blend=(p,q,a)=>[mix(p[0],q[0],a),mix(p[1],q[1],a)];
  const gold='#ffd585', ice='#84e3ff',jade='#63ffcb',purple='#e7b2ff',light='#fff5d9';
  const eye=(i)=>[.21+.58*i,.35], side=[.072,.928], mid=[.5,.33], pad=[.5,.86];
  const time=3, travel=.4, catchAt=1.14;
  const polar=(x,y,r,a)=>[x+cos(a)*r,y+sin(a)*r];
  function create(G,boss){
    const g=G.g,arc=window.Arcana;
    const xy=pt=>[G.x(pt[0]),G.y(pt[1])];
    const uv=(x,y)=>[(x-G.x(0))/(G.x(1)-G.x(0)),(y-G.y(0))/(G.y(1)-G.y(0))];
    const dist=(u,v)=>{const a=xy(u),b=xy(v);return hypot(a[0]-b[0],a[1]-b[1])};
    const width=()=>G.x(1)-G.x(0),height=()=>G.y(1)-G.y(0);
    const size=()=>min(37,max(16,G.s*.043));
    const shield=()=>min(G.s*.093,height()*.155,width()*.13);
    const lit=[false,false,false],broken=[false,false];
    const count=a=>a.filter(Boolean).length;
    const orbit=i=>{let a=angle+i*TAU/3;return [.5+.32*cos(a),.33+.218*sin(a)]};
    const behind=i=>orbit(i)[1]<.252;
    const entry=()=>boss?[side[castSide],.36]:[.137,.76];
    const outlet=()=>boss?[side[1-castSide],.36]:[.863,.76];
    const splitting=()=>mode==='record'||mode==='echo'||mode==='rewind'||mode==='recorded';
    let mode='',age=0,angle=.25,portal=-1,castSide=0,trick=0,fold=0;
    let ball='',ballTime=0,holdTime=0,pressed=null,aim=null,stroke=[],shot=null,scar=null,miss=0;
    let record=null,finished=false,echoTime=0,echoLit=false,ownHit=-1,chargeDown=false;
    const launch=()=>mode==='echo'?[.5+.135*(1-2*record.i),.856]:pad;
    const ghost=()=>[1-launch()[0],.856];
    const equip=(available,sel)=>{G.allow(available);G.equip(sel)};
    function fx(pt,type=0,n=65,k=.45){
      let [x,y]=xy(pt);G.burst(x,y,n,type);G.wave(x,y,type,k)
    }
    function clear(){
      aim=pressed=null;chargeDown=false;stroke=[]
    }
    function state(next){
      mode=next;age=0;ball='';shot=null;clear();G.action('');
      G.reverse(false);G.fold(next==='shoot'&&trick===2?.94:0);
      switch(next){
        case 'orbit':
          equip([0,1],1);G.status('点亮阵眼   '+count(lit)+' / 3');spawn();break;
        case 'practice':
          equip([0,1,2],1);
          G.status('练习接光');G.action('跳过练习',()=>state('pick'));spawn();break;
        case 'pick':
          trick=-1;portal=-1;equip([0,2],0);G.status('击碎护环   '+count(broken)+' / 2');
          G.hint('点'+(broken[1]?'右':'左')+'侧光印开门，或施放镜像');break;
        case 'imitate':
          G.allow([]);G.status('守门人正在学你的'+(trick===0?'开门术':'镜像术'));
          G.hint(trick===0?'等他在另一侧打开出口':'等他折走另一侧的石柱');
          G.action('重选招式',()=>state('pick'));break;
        case 'shoot':
          equip([1],1);G.status('击碎护环   '+count(broken)+' / 2');
          G.action('重选招式',()=>state('pick'));spawn();break;
        case 'record':
          portal=-1;trick=-1;equip([1],1);G.status('双印共鸣 · 留下残影');spawn();break;
        case 'recorded':
          equip([3],3);G.status('双印共鸣 · 已记录');
          G.hint('点时间回溯，让残影重演刚才一击');
          G.action('重新记录',()=>state('record'));break;
        case 'rewind':
          G.reverse(true);G.allow([]);G.play('rewind');
          G.hint('时间倒流，准备接住另一团星火');fx(eye(record.i),1);break;
        case 'echo':
          ownHit=-1;echoLit=false;echoTime=catchAt+record.delay;equip([1],1);
          G.status('双印共鸣 · 同时点亮');G.action('重演',()=>state('echo'));spawn();break;
        case 'won':
          G.allow([]);G.hint(boss?'两道封印同时亮起，守门人退去':'三颗星辰重新连成星座');
          G.status(boss?'双印共鸣 · 已破解':'点亮阵眼   3 / 3');G.play('travel');fx(mid,1,160,1.5);break;
      }
    }
    const ready=()=>ballTime>=catchAt;
    function guide(){
      if(!boss&&G.spell===0){G.hint('点选未亮阵眼，在它背后开门');return}
      if(ball==='incoming'){
        if(mode==='echo')G.hint(ready()?'现在点金盾接光，再点'+(record.i?'左':'右')+'印':'按住金盾，等星火落下');
        else G.hint(ready()?'光圈重合了，按住接光':'等光圈落到盾上，按住接光');
      }else if(ball==='caught'){
        let m;
        if(mode==='practice')m='拖向胸口松手，或点胸口反弹';
        else if(mode==='record')m='拖向一侧封印松手，也可直接点';
        else if(mode==='echo')m=(age<echoTime-1.25?'瞄准':'现在松手，或点')+(record.i?'左':'右')+'印'+(age<echoTime-1.25?'，等光圈变绿':'');
        else if(portal>=0)m='把星火送进'+(entry()[0]<.5?'左':'右')+'侧金色入口';
        else if(mode==='shoot')m='拖向紫色护环松手，也可直接点';
        else m=lit.some((e,i)=>!e&&!behind(i))?'拖向金色阵眼松手，也可直接点':'蓝印在背面，等它转出或开门';
        G.hint(m)
      }
    }
    function spawn(){
      clear();shot=null;ball='incoming';ballTime=holdTime=0;guide()
    }
    function catchBall(){
      ball='caught';holdTime=0;
      G.play('shield');fx(launch(),0,35,.29);guide()
    }
    function mimic(i,s){
      trick=i;
      castSide=broken[1]?1:broken[0]?0:s;
      portal=i===0?1-castSide:-1;
      state('imitate');
      if(i===0){fx(entry());G.play('open')}
      else{G.fold(.44);G.play('fold');fx(eye(castSide),2)}
    }
    function aimAt(p,from=launch()){
      const opts=[];
      if(mode==='practice')opts.push({p:mid,i:-2});
      else if(mode==='record'||mode==='echo'){
        for(let i=0;i<2;i++)if(mode!=='echo'||i!==record.i)opts.push({p:eye(i),i})
      }else{
        if(portal>=0)opts.push({p:entry(),i:portal,via:true});
        if(!boss)lit.forEach((done,i)=>{if(!done)opts.push({p:orbit(i),i,blocked:behind(i)})});
        else if(trick===2)broken.forEach((done,i)=>{if(!done)opts.push({p:eye(i),i})})
      }
      if(!p)return null;
      let [x,y]=xy(p),[a,b]=xy(from),dx=x-a,dy=y-b,l=hypot(dx,dy);
      for(let o of opts){
        let [u,v]=xy(o.p),len=hypot(u-a,v-b),r=max(33,size()*1.66);
        // A long drag may stop short of a target. Resolve by angle as well as proximity.
        const near=hypot(x-u,y-v),along=(dx*(u-a)+dy*(v-b))/(l||1),cross=abs(dx*(v-b)-dy*(u-a))/(l||1);
        o.score=near<r?near:along>0&&l>46&&cross<max(len*.178,r*.65)&&l>len*.36?cross+r:Infinity;
      }
      opts.sort((a,b)=>a.score-b.score);
      return opts.length&&isFinite(opts[0].score)?opts[0]:null
    }
    function onTarget(i){return boss?eye(i):orbit(i)}
    function addStroke(p){
      if(stroke.length<300)stroke.push({p,t:holdTime})
    }
    function fire(p){
      let o=aimAt(p);
      if(!o&&dist(p,launch())<shield()*1.15){guide();return}
      addStroke(p);
      shot={i:o?o.i:-1,p:o?o.p:p,via:o&&o.via,blocked:o&&o.blocked,start:launch(),t:0,dur:o&&o.via?.74:travel};
      const history=stroke.map(v=>({p:v.p,at:v.t/max(.001,holdTime)}));
      ball='flight';clear();G.play('block');fx(launch(),0,24,.31);
      if(mode==='record'&&o){
        // Preserve the player's exact path, retiming the release to leave enough time for a second gesture.
        record={i:o.i,delay:max(1.25,min(2.35,holdTime)),path:[{p:pad,at:0},...history,{p:eye(o.i),at:1}]};
      }
      G.hint(shot.via?'星火穿过传送门':'星火已放出')
    }
    function pickPortal(p){
      const options=[0,1,2].filter(i=>!lit[i]);
      if(!options.length)return;
      options.sort((a,b)=>dist(orbit(a),p)-dist(orbit(b),p));
      portal=options[0];
      if(dist(orbit(portal),p)>max(50,size()*2.2))portal=options.find(behind)??portal;
      G.equip(1);G.play('open');fx(entry(),0,40,.35);fx(outlet(),2,40,.35);
      G.action('收起门',()=>{portal=-1;G.equip(1);G.action('');guide()});guide()
    }
    function completeShot(s){
      if(s.i===-1||s.blocked){
        scar={a:s.start,b:s.p,age:0};fx(s.p,2,26,.2);G.play('hit');
        G.toast(s.blocked?'背面有光障，试试传送门':'星火偏了，再试一次',1.15);
        if(mode==='echo')state('echo');else spawn();
        return;
      }
      if(mode==='practice'){
        G.toast('正面被挡住了，试着让他学招',1.7);fx(mid,3);state('pick');return
      }
      fx(onTarget(s.i),mode==='echo'?1:0,90);G.play('crystal');
      if(mode==='orbit'){
        lit[s.i]=true;if(portal===s.i)portal=-1;
        if(count(lit)===3){state('won');return}
        G.status('点亮阵眼   '+count(lit)+' / 3');if(portal===-1)G.action('');
        if(!lit.some((e,i)=>!e&&!behind(i)))G.toast('点传送门，绕到阵眼的背面',1.8);
        spawn()
      }else if(mode==='shoot'){
        broken[s.i]=true;G.toast('护环破碎',.85);
        state(count(broken)===2?'record':'pick')
      }else if(mode==='record'){
        state('recorded')
      }else if(mode==='echo'){
        ownHit=age;ball='waiting';shot=null;
        G.hint('封印已点亮，等待残影共鸣')
      }
    }
    function update(dt){
      age+=dt;
      if(scar&&(scar.age+=dt)>1.7)scar=null;
      if(!boss&&mode!=='won')angle+=dt*(ball==='caught'||G.spell===0?.102:.325);
      if(!boss&&ball==='caught')guide();
      if(mode==='won'){
        if(age>1.35&&!finished){finished=true;G.win(boss?'你和过去的自己点亮双印，星门重开。':'三枚阵眼同时亮起，星盘指向最后的守门人。')}
        return;
      }
      const toFold=trick===2&&mode==='imitate'?smooth(age/.6)*.2:trick===2&&mode==='shoot'?1:0;
      fold=mix(fold,toFold,1-Math.exp(-dt*5));
      if(mode==='imitate'&&age>=time){
        if(trick===0){fx(outlet(),2);G.play('open')}
        else{fx(eye(1-castSide),2);G.play('fold')}
        state('shoot');
      }
      if(mode==='rewind'&&age>=.86)state('echo');
      if(mode==='echo'){
        if(ball==='caught')guide();
        if(age>echoTime-.55&&age<echoTime+.7&&ownHit<0&&ball!=='flight')age-=dt*.42;
        if(!echoLit&&age>=echoTime+travel){
          echoLit=true;fx(eye(record.i),1,50);G.play('crystal')
        }
        if(echoLit&&ownHit>=0&&abs(ownHit-echoTime-travel)<=1.65){state('won');return}
        if(age>echoTime+travel+1.65||ownHit>=0&&age-ownHit>1.65&&!echoLit){
          G.toast(ownHit>=0?'早了一拍，跟着残影松手':'晚了一拍，残影会再次出手',1.2);
          state('echo');return;
        }
      }
      if(ball==='incoming'){
        const prev=ballTime;
        ballTime+=dt;
        if(G.spell===0&&mode==='orbit')ballTime=min(ballTime,catchAt);
        if(ready()&&prev<catchAt)guide();
        if(ready()&&chargeDown)catchBall();
        else if(mode!=='echo'&&ballTime>catchAt+2.55+min(2,miss)*.7){
          miss++;G.burst(...xy(launch()),28,0);spawn()
        }
      }else if(ball==='caught')holdTime+=dt;
      else if(ball==='flight'){
        let s=shot,prev=s.t;s.t+=dt;
        if(s.via&&s.t>.38&&prev<=.38){G.play('travel');fx(entry(),0,27,.2);fx(outlet(),2,27,.2)}
        if(s.t>=s.dur)completeShot(s)
      }
    }
    function select(i){
      clear();
      if(mode==='orbit'){
        if(ball==='flight'){G.equip(1);return}
        guide();
      } else if(mode==='practice'&&(i===0||i===2)){
        state('pick');mimic(i,0);
      } else if(mode==='pick'&&(i===0||i===2))mimic(i,0);
      else if(mode==='recorded'&&i===3)state('rewind')
    }
    function down(x,y){
      const p=uv(x,y);
      if(mode==='won'||mode==='imitate'||mode==='rewind'||ball==='flight')return;
      if(mode==='recorded'){state('rewind');return}
      pressed=p;
      if(mode==='pick'||G.spell===0)return;
      if(ball==='incoming'){
        chargeDown=true;
        if(ready())catchBall()
      }else if(ball==='caught'){aim=p;addStroke(p)}
    }
    function move(x,y){
      if(!pressed||!G.held)return;
      let p=uv(x,y);
      if(ball==='caught'&&G.spell===1){aim=p;addStroke(p)}
    }
    function up(x,y){
      if(!pressed)return;
      let p=uv(x,y),first=pressed,moved=dist(p,first)>9,catchTap=chargeDown;
      pressed=null;aim=null;chargeDown=false;
      if(mode==='pick'||mode==='orbit'&&G.spell===0){
        if(G.path?.length>6){
          let left=Infinity,right=-Infinity,top=Infinity,btm=-Infinity;
          for(let v of G.path){left=min(left,v.x);right=max(right,v.x);top=min(top,v.y);btm=max(btm,v.y)}
          if(min(right-left,btm-top)>20)p=uv((left+right)/2,(top+btm)/2)
        }
        if(mode==='pick')mimic(G.spell===2?2:0,p[0]>.5?1:0);else pickPortal(p);
        return
      }
      if(ball==='caught'){
        if(catchTap&&!moved){guide();return}
        fire(p)
      }else if(ball==='incoming'&&catchTap){
        G.toast('稍早，等光圈重合或一直按住',1.05)
      }
    }
    function ring(x,y,r,c,w=1,start=0,end=TAU){
      if(r<=0)return;
      g.beginPath();g.arc(x,y,r,start,end);g.strokeStyle=c;g.lineWidth=w;g.stroke()
    }
    function star(x,y,r,c,turn=0,n=4){
      let pts=[];
      for(let i=0;i<n*2;i++)pts.push(polar(x,y,i%2?r*.28:r,turn+i*PI/n));
      g.fillStyle=c;arc.path(g,pts,true)
    }
    function beam(p,q,col,dotted=false,alpha=1){
      const [x,y]=xy(p),[u,v]=xy(q);
      g.save();g.globalAlpha*=alpha;g.strokeStyle=col;
      if(dotted){g.setLineDash([4,8]);g.lineDashOffset=-G.t*20}
      else{g.lineWidth=6;g.globalAlpha*=.18;arc.line(g,x,y,u,v);g.globalAlpha/=.18}
      g.lineWidth=1.7;arc.line(g,x,y,u,v);g.restore()
    }
    function starFire(p,col=gold,r=size()*.72){
      const [x,y]=xy(p);
      arc.glow(g,x,y,4*r,col,.62);arc.glow(g,x,y,3*r,col,.55,.3);
      star(x,y,r*1.5,col,G.t*.84,6);star(x,y,r*1.24,light,G.t*-.43);
      ring(x,y,r*.38,'#ffffff',r*.64);
      for(let i=0;i<8;i++){
        const [u,v]=polar(x,y,r*(1.2+.39*sin(G.t*3+i)),G.t*2+i*TAU/8);
        star(u,v,r*.12,col)
      }
    }
    function target(p,col,on=false,locked=false,k=1){
      const [x,y]=xy(p),r=size()*k,t=G.t;
      g.save();g.translate(x,y);
      arc.glow(g,0,0,r*2.2,col,.39);
      g.beginPath();g.arc(0,0,r,0,TAU);g.fillStyle='#0b0d27de';g.fill();
      ring(0,0,r,col,2.3);ring(0,0,r*.8,col+'b5');
      for(let n=0;n<4;n++){
        const a=t*.45+PI/2*n;
        ring(0,0,1.19*r,col+'db',1.5,a,a+1.08);
        star(...polar(0,0,r*1.19,a+1.31),r*.205,col,a+1.31);
      }
      if(on){
        arc.glow(g,0,0,r*1.6,jade,.7);g.strokeStyle=light;g.lineWidth=r*.13;
        g.beginPath();g.moveTo(-r*.44,0);g.lineTo(-r*.1,r*.3);g.lineTo(r*.44,-r*.35);g.stroke()
      }else if(locked){
        g.strokeStyle=col;g.lineWidth=1.8;
        arc.path(g,[[-.39*r,-.32*r],[0,-.51*r],[.39*r,-.32*r],[.32*r,.15*r],[0,.49*r],[-.32*r,.15*r]]);
      }else{
        star(0,0,r*.76,col,t*.4,4);star(0,0,r*.46,light,-t*.4,4)
      }
      g.restore()
    }
    function dial(){
      const [x,y]=xy(mid),r=min(width()*.17,height()*.27),rx=width()*.32,ry=height()*.218;
      g.save();g.translate(x,y);g.strokeStyle='#ffe1a88c';g.lineWidth=1.2;
      for(const k of [1,.947]){
        g.beginPath();g.ellipse(0,0,rx*k,ry*k,0,0,TAU);g.stroke()
      }
      for(let i=0;i<42;i++){
        const a=angle+TAU*i/42;
        star(rx*cos(a),ry*sin(a),i%7?1.6:4,'#fffac8',a)
      }
      g.beginPath();g.arc(0,0,r,0,TAU);
      const bg=g.createRadialGradient(0,0,0,0,0,r);
      bg.addColorStop(0,'#6335b5');bg.addColorStop(.7,'#171643f2');bg.addColorStop(.99,'#15132ff5');bg.addColorStop(1,'#d1924a');
      g.fillStyle=bg;g.fill();
      ring(0,0,r,gold,1.6);ring(0,0,r*.88,'#dcab61',1.4);ring(0,0,r*.72,'#8b79c5');
      for(let i=0;i<48;i++){
        const a=TAU*i/48-angle;
        g.strokeStyle='#ffd79dbb';arc.line(g,...polar(0,0,r*(i%4?.93:.82),a),...polar(0,0,r*.98,a));
        if(!(i%6))star(...polar(0,0,r*.72,a),r*.07,gold,a)
      }
      g.strokeStyle='#f8ddff';g.lineWidth=1.25;
      for(let i=0;i<3;i++){
        g.save();g.rotate(i*PI/3-G.t*.14);g.beginPath();g.ellipse(0,0,.71*r,.34*r,0,0,TAU);g.stroke();g.restore()
      }
      g.restore();
      starFire(mid,count(lit)===3?jade:purple,r*.31);
      for(let i=0;i<3;i++){
        let pt=orbit(i);
        if(lit[i])beam(mid,pt,jade,false,.58);
        target(pt,lit[i]?jade:behind(i)?ice:gold,lit[i],behind(i));
      }
    }
    function obelisk(i){
      const pos=eye(i),[x,y]=xy(pos),sg=i?1:-1;
      const k=mode==='imitate'&&trick===2&&castSide!==i?0:fold;
      let r=size()*1.35,h=min(height()*.31,r*2.4);
      g.save();g.translate(x+sg*width()*.155*k,y+height()*.16*k);
      g.rotate(sg*k*1.3);g.globalAlpha*=1-.5*k;
      g.beginPath();const v=[[0,-h],[-r,-h*.5],[-r,h*.67],[0,h],[r,h*.67],[r,-h*.5]];
      const bg=g.createLinearGradient(-r,0,r,0);bg.addColorStop(0,'#130f27');bg.addColorStop(.35,'#5e5287');bg.addColorStop(.49,'#aaa3cd');bg.addColorStop(.51,'#4a3864');bg.addColorStop(.92,'#151432');bg.addColorStop(1,'#a5794b');
      g.fillStyle=bg;arc.path(g,v,true);g.lineWidth=1.6;g.strokeStyle=gold;arc.path(g,v);
      for(let j of [-1,1]){
        g.beginPath();g.moveTo(-r,j*h*.49);g.lineTo(0,j*h*.72);g.lineTo(r,j*h*.49);g.stroke();
        star(0,j*.72*h,r*.14,gold);
      }
      g.restore()
    }
    function warden(){
      const im=G.assets.warden,h=min(height()*.785,width()*.476);
      const [x,y]=xy([.5,.405]),w=h*(im?.width||.857)/(im?.height||1),top=y-h*.5+sin(G.t*1.6)*h*.022;
      g.save();
      if(mode==='won')g.globalAlpha=1-smooth(age/1.15);
      arc.glow(g,x,y,h*.93,'#4c1697',.56);
      for(let i=0;i<6;i++)ring(x,top+h*.34,h*.4,'#e1ba8299',1.5,i*TAU/6+G.t*.33,i*TAU/6+.87+G.t*.33);
      if(im)g.drawImage(im,x-w*.5,top,w,h);
      arc.glow(g,x,top+.33*h,h*.225,'#c548ff',.36+.14*sin(G.t*4));
      if(mode==='practice')target([.5,.31],purple,false,false,.86);
      else if(splitting()||mode==='won'){
        for(let i=0;i<2;i++){
          let on=mode==='won'||mode==='recorded'&&record.i===i||mode==='echo'&&(i===record.i?echoLit:ownHit>=0);
          let col=on?jade:mode==='echo'&&record.i===i?ice:gold;
          if(on)beam(eye(i),mid,col);
          target(eye(i),col,on)
        }
      }else{
        for(let i=0;i<2;i++){
          if(broken[i])continue;
          let [u,v]=xy(eye(i));
          ring(u,v,size()*1.73,purple,2);
          if(fold<.7)obelisk(i);
          target(eye(i),purple,false,mode!=='shoot'||trick!==2);
          if(fold>=.7)obelisk(i);
        }
        if(mode==='pick'){
          [0,1].forEach(i=>{
            if(broken[1-i])return;
            const p=[side[i],.36];target(p,gold,false,false,.85);
            const [a,b]=xy(p);G.label('开门',a,b+size()*1.6+7,gold,13)
          })
        }
        if(mode==='imitate'){
          const px=x+(castSide?-.42:.42)*w,py=top+h*.19;
          const r=size()*.79;
          arc.glow(g,px,py,3.2*r,ice,.55);
          ring(px,py,r,ice,2,-PI/2,-PI/2+TAU*sat(age/time));
          if(trick===0){
            ring(px,py,r*.62,gold,2);star(px,py,r*.44,gold,G.t);
          }else{
            g.strokeStyle=ice;arc.path(g,[[px,py-r*.7],[px-r*.43,py],[px,py+r*.7],[px+r*.43,py]]);arc.line(g,px,py-r*.7,px,py+r*.7);
          }
          G.label('模仿 · '+max(1,Math.ceil(time-age)),x,top+h*.8,light,14)
        }
      }
      g.restore()
    }
    function drawGates(){
      if(portal<0)return;
      const r=min(size()*1.18,width()*.075),a=entry(),b=outlet();
      if(mode!=='imitate'){
        beam(b,onTarget(portal),ice,true,.88);
        G.gate(...xy(b),r,2)
      }
      G.gate(...xy(a),r,0);
      let [x,y]=xy(a);G.label('入口',x,y+r+17,gold,13)
    }
    function drawIncoming(pos,t,col){
      const u=smooth(t/catchAt),r=shield();
      const [x,y]=xy(pos);
      const pt=blend([.5,.42],pos,u);
      if(u<1)beam(pt,pos,col,true,.5);
      starFire(pt,col,r*(.16+.245*u));
      ring(x,y,r*(1+(1-u)*.91),col,u<1?1.4:2.6);
      if(u===1){
        arc.glow(g,x,y,r*1.58,col,.28);
        ring(x,y,r*(1.075+.055*sin(G.t*6)),col+'8c',1.4)
      }
    }
    function shotPath(a,b,k,col=gold){
      const p=blend(a,b,sat(k));
      beam(a,p,col,false,.42);starFire(p,col,size()*.69);
    }
    function drawBall(){
      const a=launch(),r=shield();
      if(!ball)return;
      if(ball!=='waiting'){
        arc.seal(g,...xy(a),r,G.t,false,.08,ball==='caught'?1:.72)
      }
      if(ball==='incoming')drawIncoming(a,ballTime,gold);
      if(ball==='caught'){
        starFire(a,gold,r*.45);
        if(aim&&dist(a,aim)>12){
          const chosen=aimAt(aim);
          const q=chosen?.p||aim,c=chosen&&!chosen.blocked?jade:gold;
          beam(a,q,c,true);ring(...xy(q),chosen?size()*1.47:10,c,1.65);
          if(chosen?.via)beam(outlet(),onTarget(chosen.i),jade,false,.76);
          starFire(blend(a,q,.5+.5*sin(G.t*4)),c,6)
        }else if(!pressed){
          const [x,y]=xy(a);G.label('已接住',x,y-r-14,gold,13)
        }
      }
      if(ball==='flight'){
        if(!shot.via)shotPath(shot.start,shot.p,shot.t/travel);
        else if(shot.t<=.38)shotPath(shot.start,entry(),shot.t/.38);
        else shotPath(outlet(),onTarget(shot.i),(shot.t-.38)/.36,ice)
      }
    }
    function drawEcho(){
      if(mode==='rewind'){
        arc.seal(g,...xy(mid),min(width()*.22,height()*.34),age*4,true,0,.94);
        shotPath(eye(record.i),pad,age/.8,jade);return;
      }
      if(mode!=='echo')return;
      const a=ghost(),q=eye(record.i),r=shield();
      if(age>=catchAt&&(ball==='incoming'||ball==='caught')){
        const [x,y]=xy(launch()),[tx,ty]=xy(eye(1-record.i));
        const release=age>=echoTime-1.25,show=ball==='incoming';
        const col=show?gold:release?jade:ice;
        if(show){
          ring(x,y,r*1.16,col,2.8);
          G.label('点此接光',x,y-r-14,col,14)
        }else{
          ring(tx,ty,size()*(1.6+max(0,echoTime-age-1.25)),col,2.6);
          beam(launch(),eye(1-record.i),col,true,.8);
          G.label(release?'现在出手':'准备',tx,ty-size()*1.7-10,col,14)
        }
      }
      arc.seal(g,...xy(a),r,-G.t,true,-.1,.8);
      if(age<catchAt)drawIncoming(a,age,ice);
      else if(age<echoTime){
        let k=sat((age-catchAt)/record.delay);
        const ps=record.path;let pt=blend(a,q,k);
        if(ps.length>1){
          const j=ps.findIndex(u=>u.at>=k);
          if(j>0){
            const left=ps[j-1],right=ps[j];
            pt=blend(left.p,right.p,sat((k-left.at)/max(.001,right.at-left.at)));
            pt[0]+=(a[0]-.5)*(1-k)
          }
        }
        beam(a,q,ice,true,.7);starFire(pt,ice,size()*.43);
        starFire(a,ice,size()*.65);
        ring(...xy(q),size()*(1.1+1.43*(1-k)),ice,2)
      }else if(!echoLit)shotPath(a,q,(age-echoTime)/travel,ice);
      const [x,y]=xy(a);
      G.label(age<echoTime?'残影':'共鸣',x,y-r-14,ice,13);
    }
    function draw(){
      g.save();g.lineCap='round';g.lineJoin='round';
      if(boss)warden();else dial();
      drawGates();
      if(scar)beam(scar.a,scar.b,gold,true,(1-scar.age/1.7)*.66);
      drawEcho();drawBall();g.restore()
    }
    state(boss?'practice':'orbit');
    return {update,draw,select,down,move,up,cancel:clear}
  }
  window.Adventures[4]=G=>create(G,false);
  window.Adventures[5]=G=>create(G,true);
})();
