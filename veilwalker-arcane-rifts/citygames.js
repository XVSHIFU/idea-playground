(() => {
'use strict';
const {sin,cos,PI,min,max,hypot,abs,atan2}=Math;
const {clamp,lerp,tau,glow,line,path,seal,circle}=window.Arcana;
const honey='#ffd383', ice='#85edff', mint='#a2ffcd';
const ease=x=>clamp(x)**2*(3-2*clamp(x));
const dist=(a,b)=>hypot(a.x-b.x,a.y-b.y);
const mix=(a,b,k)=>({x:lerp(a.x,b.x,k),y:lerp(a.y,b.y,k)});
function art(G){
  const g=G.g;
  const at=(x,y)=>({x:G.x(x),y:G.y(y)});
  const size=()=>clamp(.07*G.s,24,64);
  const text=(s,p,c=honey)=>{
    const f=clamp(G.s*.023,13,16), w=f*s.length*.51+8;
    G.label(s,clamp(p.x,w,G.w-w),p.y,c,f)
  };
  function shape(pts,fill,stroke,width=1){
    g.fillStyle=fill;path(g,pts,true);
    if(stroke){g.lineWidth=width;g.strokeStyle=stroke;g.stroke()}
  }
  function grad(x,y,X,Y,colors){
    const a=g.createLinearGradient(x,y,X,Y);
    colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));return a
  }
  function spark(x,y,r,c){
    const pts=[];
    for(let k=0;k<8;k++){let a=k*PI/4,q=k%2?.28*r:r;pts.push([x+cos(a)*q,y+sin(a)*q*1.28])}
    shape(pts,c);
  }
  function beacon(p,r,c=honey,active=false){
    const s=.5+.5*sin(G.t*4.5);
    g.save();g.translate(p.x,p.y);
    glow(g,0,0,r*1.95,c,.38+s*.16);
    g.strokeStyle=c;g.lineWidth=1.45;
    if(active){
      g.globalAlpha=.55;circle(g,r*(1.12+.13*s));g.globalAlpha=.96;
      g.setLineDash([r*.36,r*.13,r*.09,r*.13]);g.lineDashOffset=G.t*r*.6;circle(g,r*.92);
      g.setLineDash([]);circle(g,r*.76);
    }
    const q=r*.37;
    shape([[0,-q*1.2],[q,0],[0,q*1.2],[-q,0]],'#151e2f',c);
    spark(0,0,q*.59,c);g.restore()
  }
  function stroke(a,b,c,width=1){
    g.lineWidth=width;g.strokeStyle=c;line(g,a.x,a.y,b.x,b.y)
  }
  function guide(a,b,c=honey){
    const d=dist(a,b),z=atan2(b.y-a.y,b.x-a.x);
    if(d<8)return;
    g.save();g.translate(a.x,a.y);g.rotate(z);
    g.setLineDash([4.5,5]);g.lineDashOffset=-G.t*22;
    g.strokeStyle=c;g.lineWidth=1.6;line(g,0,0,d,0);g.setLineDash([]);
    const v=(G.t*.65)%1;glow(g,d*v,0,13,c,.68);spark(d*v,0,3,c);
    g.lineWidth=2;line(g,d-8,-5,d,0);line(g,d,0,d-8,5);g.restore()
  }
  function touch(p,x,y,r){
    let lo=x,hi=x,up=y,dn=y;
    for(let q of G.path||[]){
      lo=min(lo,q.x);hi=max(hi,q.x);up=min(up,q.y);dn=max(dn,q.y)
    }
    return hypot(x-p.x,y-p.y)<r||hypot((hi+lo)/2-p.x,(up+dn)/2-p.y)<r||
      (p.x>lo&&p.x<hi&&p.y>up&&p.y<dn)
  }
  // Riveted girder supporting rails or a hinged strip of city.
  function deck(a,b,h,lit=true,street=false){
    const length=dist(a,b);if(length<2)return;
    g.save();g.translate(a.x,a.y);g.rotate(atan2(b.y-a.y,b.x-a.x));
    const n=max(2,Math.floor(length/h*1.4)),w=length/n;
    const base=grad(0,0,0,h,['#6b7382','#172535','#081322','#182938','#4c5260']);
    g.fillStyle=base;g.fillRect(0,0,length,h);
    for(let i=0;i<n;i++){
      const x=i*w;
      if(street){
        g.fillStyle= i%5===0?'#59809b':'#283b50';g.fillRect(x+1,2,w-2,h-4);
        for(let row=0;row<3;row++){
          g.fillStyle=sin(i*5+row*13)>.2?'#fcd28a':'#0a1629';
          g.fillRect(x+w*.2,(.2+.23*row)*h,w*.6,h*.14);
        }
      }else{
        g.lineWidth=max(1,h*.12);g.strokeStyle='#6c6964';line(g,x,1,x+w,h-1);
        g.strokeStyle='#424e57';line(g,x,1,x,h-1)
      }
      g.fillStyle='#ffcd7a';g.fillRect(x,h*.17,1.5,1.5)
    }
    g.fillStyle='#080c13';g.fillRect(0,-3,length,5);
    g.fillStyle=lit?honey:'#97adc7';g.fillRect(0,-3,length,1.6);g.fillStyle='#c1a171';g.fillRect(0,h-2,length,1);
    if(lit){glow(g,length*.5,-2,length*.63,'#ff9309',.38,18/length)}
    g.restore()
  }
  function tower(p,w,h){
    g.save();g.translate(p.x,p.y);
    const n=Math.floor(h/(w*.23));
    const m=grad(0,0,w,0,['#0c1524','#354557','#091527','#263247','#0a1322']);
    g.fillStyle=m;g.fillRect(-w*.5,0,w,h);
    g.fillStyle='#121e2f';g.fillRect(-w*.49,0,w*.4,h);
    for(let k=1;k<n;k++)for(let j=0;j<4;j++){
      const x=(j*.22-.42)*w;
      const y=k*w*.23;
      g.fillStyle=sin(k*45+j*11)>.32?'#f3c177':'#050f1d';
      g.fillRect(x,y,w*.105,w*.126)
    }
    for(let j=-2;j<=2;j++){
      g.fillStyle='#8790a159';g.fillRect(j*w*.245,0,max(w*.025,1),h)
    }
    g.fillStyle='#695135';g.fillRect(-w*.58,0,w*1.16,w*.1);
    g.fillStyle='#ffdf9e';g.fillRect(-w*.58,0,w*1.16,1.25);
    g.restore()
  }
  function trail(){
    const pts=G.path||[];
    if(!G.held||pts.length<2)return;
    g.save();g.globalCompositeOperation='lighter';
    g.strokeStyle=honey;g.lineWidth=2.2;g.beginPath();
    for(let i=max(0,pts.length-180);i<pts.length;i++)g.lineTo(pts[i].x,pts[i].y);
    g.stroke();g.strokeStyle='#fc620248';g.lineWidth=8;g.stroke();
    glow(g,G.px,G.py,23,'#ff9911',.85);g.restore()
  }
  return {at,size,text,shape,grad,spark,beacon,stroke,guide,touch,deck,tower,trail}
}

// 01 · Emergency transport crossing. Both rails and all checkpoints scale on resize.
window.Adventures[0]=G=>{
  const g=G.g, A=art(G),{at,text,deck,beacon,guide,stroke,touch}=A;
  const tram=G.assets.tram;
  let phase='fall',tick=0,fall=.085,ride=0,out=0,brake=false,collision=false,miss=false;
  let start=null,aim=null,revFall=0,revRide=0,revOut=0,dispatchFall=0;
  function layout(){
    const p=at(.267,.718),b=at(.1,.173),u=at(.535,.265),v=at(.948,.265);
    const r=at(.535,.894),s=at(.948,.608),d=dist(u,v),f=dist(r,s);
    const len=min(.52*d,.30*G.s,.6*G.s*(tram.width/tram.height));
    const h=len*tram.height/tram.width;
    const rad=max(h*.76,A.size()*.91);
    return {p,b,u,v,r,s,d,f,len,h,rad}
  }
  function change(next){
    phase=next;tick=0;start=aim=null;
    if(next==='fall'){
      G.allow([0]);G.equip(0);G.hint('点车头下方的金环，或绕它画圈');G.status('在电车坠落前开门')
    }else if(next==='choose'){
      G.allow([0,3]);G.equip(0);G.status('为电车选择出口');G.hint('点选短站台，或向右上拖过坡道')
    }else if(next==='aim'){
      G.hint('拖动出口朝向坡顶，或直接点坡顶');G.status('让出射方向与坡道重合')
    }else if(next==='pass'){
      G.allow(out===1?[1,3]:[3]);G.equip(out===1?1:3);
      G.status('电车正在穿越');
      G.hint(out===1?'点法盾或站台尽头的金环制动':'沿上坡道减速，等待电车停稳')
    }else if(next==='lost'){
      G.allow([3]);G.equip(3);
      G.status(!out?'电车错过了入口':miss?'车轮没有对准轨道':'电车冲出了站台');
      G.hint('点时间回溯或轻点画面再试')
    }else if(next==='rewind'){
      G.allow([3]);G.equip(3);G.status('时间回溯');G.hint(out?'保留入口，重新选择出口':'回到电车坠落前')
    }else{
      G.status('电车已停稳');G.hint('全车乘客平安获救')
    }
  }
  function open(){
    const {p}=layout();
    G.play('open');G.burst(p.x,p.y,50);G.wave(p.x,p.y,0,.36);change('choose')
  }
  function send(route,bad=false){
    dispatchFall=fall;out=route;miss=bad;ride=0;brake=false;collision=false;
    const {u,r}=layout(),q=out===1?u:r;
    G.play('travel');G.burst(q.x,q.y,45,2);G.wave(q.x,q.y,2,.3);change('pass');
    if(miss)G.hint('方向偏离轨道，可用时间回溯重选')
  }
  function rewind(){
    if(!['lost','pass','choose','aim'].includes(phase))return;
    if(phase==='choose'||phase==='aim')out=2;
    revFall=fall;revRide=ride;revOut=out;
    G.reverse(true);G.play('rewind');G.wave(G.x(.5),G.y(.5),1);
    change('rewind')
  }
  function stop(){
    if(brake||phase!=='pass'||out!==1)return;
    const {v}=layout();G.play('shield');G.burst(v.x,v.y,40);brake=true;
    G.hint('法盾已展开，等待电车停稳')
  }
  function select(i){
    if(i===3)rewind();else if(i===1)stop()
  }
  function down(x,y){
    if(phase==='lost'){rewind();return}
    if(phase==='pass'&&out===1){stop();return}
    start={x,y};aim=null;
    if(phase==='fall')G.play('draw');
    else if((phase==='choose'||phase==='aim')&&x>G.x(.39)&&y>G.y(.5))aim=start
  }
  function move(x,y){if(start&&aim&&G.held)aim={x,y}}
  function up(x,y){
    if(!start)return;
    const {p,r,s,f,rad}=layout(),begin=start,q={x,y};
    start=aim=null;
    if(phase==='fall'){
      if(touch(p,x,y,max(47,rad*1.65)))open();
      else G.toast('在车头下方的金环处开门');
      return
    }
    if(phase!=='choose'&&phase!=='aim')return;
    const reach=max(38,rad*1.65);
    if((x<G.x(.38)&&begin.x<G.x(.38))||x>G.x(1.07)){
      G.toast('出口在右侧的两段轨道上');return
    }
    if(begin.y<G.y(.453)&&q.y<G.y(.485)){send(1);return}
    if(dist(q,s)<max(reach,.19*f)){send(2);return}
    if(dist(begin,q)<17&&phase==='choose'){
      G.play('open');G.wave(r.x,r.y,2,.36);change('aim');return
    }
    if(dist(q,r)<.13*f){change('aim');return}
    const t=((x-r.x)*(s.x-r.x)+(y-r.y)*(s.y-r.y))/(f*f);
    const gap=abs((x-r.x)*(s.y-r.y)-(y-r.y)*(s.x-r.x))/f;
    send(2,!(t>.3&&gap<max(24,min(.15*f,rad))))
  }
  function cancel(){start=aim=null}
  function update(dt){
    tick+=dt;
    if(phase==='fall'){
      if(start)fall=min(.94,fall+dt/36);else fall+=dt/9;
      if(fall>=1.09){G.play('hit');change('lost')}
    }else if(phase==='choose'||phase==='aim'){
      // Time slows to a near standstill at the mouth of the portal.
      fall+=max(0,.89-fall)*(1-Math.exp(-dt*.19))
    }else if(phase==='pass'){
      const last=ride;
      ride+=dt;
      const a=clamp(ride/1.08);fall=lerp(dispatchFall,1,a*a);
      if(last<1.08&&ride>=1.08)G.play('open');
      if(out===1&&brake&&ride>=3.35&&!collision){
        const {v,h}=layout();G.wave(v.x,v.y-h*.5,0,.42);G.burst(v.x,v.y-h*.5,63);G.play('block');collision=true
      }
      if((!miss&&out===2&&ride>4.25)||(out===1&&brake&&ride>3.76)){
        const {v,s}=layout(),pt=out===1?v:s;
        G.burst(pt.x,pt.y,67,1);G.play('crystal');change('safe')
      }else if((miss&&ride>2.4)||(out===1&&!brake&&ride>3.86)){
        G.play('hit');change('lost')
      }
    }else if(phase==='rewind'){
      const k=ease(tick/1.1);
      fall=lerp(revFall,revOut?.8:.03,k);ride=revRide*(1-k);
      if(k>=1){G.reverse(false);out=0;brake=false;miss=false;change(revOut?'choose':'fall')}
    }else if(phase==='safe'&&tick>1.12){
      phase='won';G.win(out===1?'法盾接住了最后一节车厢，全车平安。':'电车沿坡道缓缓停下，全车平安。')
    }
  }
  function sideGate(p,a,r,hue){
    g.save();g.translate(p.x,p.y);g.rotate(a);g.scale(.44,1);G.gate(0,0,r,hue);g.restore()
  }
  function car(x,y,L,h,a){
    g.save();g.translate(x,y);g.rotate(a);
    glow(g,L*.41,-h*.01,h*.61,'#ffb13c',.4);
    g.drawImage(tram,-L*.5,-h*.5,L,h);g.restore()
  }
  function draw(){
    const {p,b,u,v,r,s,d,f,len,h,rad}=layout();
    const along=atan2(s.y-r.y,s.x-r.x),slope=out===2&&miss?along+.68:along;
    const enter=atan2(2*(p.y-b.y),p.x-b.x),port=!['fall'].includes(phase)&&!(phase==='lost'&&!out)&&!(phase==='rewind'&&!revOut);
    const hgap=clamp(rad*.4,11,25);
    const nozzle=out===1?u:r;
    const origin={x:nozzle.x+h*.5*sin(out===1?0:slope),y:nozzle.y-h*.5*cos(out===1?0:slope)-3};
    g.save();
    // Luminous rails grounded by station piers.
    g.save();g.globalAlpha=.9;
    const edge=b.y+h*.5+3;
    A.tower({x:b.x-.56*rad,y:edge+7},rad*.72,G.h*.8);
    deck({x:-10,y:edge},{x:b.x+len*.11,y:edge},hgap);
    A.tower({x:lerp(r.x,s.x,.2),y:lerp(r.y,s.y,.2)+10},rad*.84,G.h*.65);
    A.tower({x:s.x-rad*.38,y:s.y+13},rad*.76,G.h*.66);
    deck(r,s,hgap);deck(u,v,hgap);g.restore();
    // Floating platform suspensions.
    for(let k=0;k<3;k++){
      const x=lerp(u.x,v.x,.1+.4*k);
      const y=u.y+hgap;
      g.fillStyle='#765f41';g.fillRect(x-6,y-2,12,4);glow(g,x,y+3,16,'#60ceff',.7,1.45)
    }
    if(!out){
      const choice=phase==='choose'||phase==='aim',rr=rad*.79;
      g.save();g.globalAlpha=choice?1:.57;
      const pu={x:u.x,y:u.y-h*.5-3},pr={x:r.x,y:r.y-h*.5-3};
      guide({x:pu.x+rr*.66,y:pu.y},{x:v.x-rr*.52,y:pu.y},honey);
      const end={x:s.x,y:s.y-h*.48};
      guide({x:pr.x+rr*.68,y:pr.y-rr*.14},end,ice);
      beacon(pu,rr,honey,choice);beacon(pr,rr,ice,choice);
      beacon(end,rr*.73,ice,phase==='aim');
      if(aim&&dist(aim,r)>20)guide(pr,aim,mint);
      if(phase==='aim')sideGate(pr,along,rad,2);
      text('短站台',at(.75,.058),honey);
      text(phase==='aim'?'点坡顶':'上坡道',at(.762,.505),ice);
      g.restore()
    }
    if(!port&&phase==='fall'){
      guide({x:p.x-(p.x-b.x)*.24,y:p.y-(p.y-b.y)*.39},p,honey);
      beacon(p,rad,honey,true);text('入口',{x:p.x,y:p.y+rad+18})
    }else if(port)sideGate(p,enter,rad,0);
    if(out&&ride>.08)sideGate(origin,out===1?0:slope,rad,2);
    if(phase==='pass'&&out===1&&!brake){
      beacon({x:v.x,y:v.y-h*.5},rad*.8,honey,true);text('法盾制动',at(.834,.055))
    }
    if(brake&&out===1){
      g.save();g.translate(v.x-5,v.y-h*.45);g.scale(.39,1);seal(g,0,0,rad*1.2,G.t);g.restore()
    }
    if(fall<1||ride<1.08){
      const z=(fall-.33)/.67;
      const pos={x:b.x+(p.x-b.x)*z,y:b.y+(p.y-b.y)*max(0,z)**2};
      const angle=atan2(2*max(0,z)*(p.y-b.y),p.x-b.x);
      g.save();
      if(port){
        g.translate(p.x,p.y);g.rotate(enter);g.beginPath();
        g.rect(-G.w-G.h,-G.h-G.w,G.w+G.h,2*(G.h+G.w));g.clip();g.rotate(-enter);g.translate(-p.x,-p.y)
      }
      car(pos.x,pos.y,len,h,angle);g.restore()
    }
    if(ride>.68){
      const t=ride-1.08;
      const atPlatform=out===1;
      const ang=atPlatform?0:slope;
      const progress=atPlatform?(brake?min(.9, .4*t):t*.4):.96*(1-(1-clamp(t/3.18))**2);
      const x=atPlatform?(d-len*.5-rad*.23)*progress/.9:(f-len*.46)*progress;
      g.save();g.translate(origin.x,origin.y);g.rotate(ang);g.beginPath();g.rect(0,-G.h,G.w+G.h,G.h*2);g.clip();
      if(t<0)car(-len*.5*(-t/.4),0,len,h,0);
      else{
        const q=atPlatform&&!brake?clamp((x+len*.5-d*.98)/len):0;
        car(x, q*q*h*1.8+(miss?t*t*h:0),len,h,q*.6+(miss?t*.25:0));
        glow(g,x-len*.3,h*.48,rad*.73,'#ffc85a',.54,.21)
      }
      g.restore();
    }
    if(phase==='lost'||phase==='rewind'){
      const q=at(.48,.52);seal(g,q.x,q.y,max(36,A.size()*1.44),-G.t,true,0,.98);
      if(phase==='lost')text('时间回溯',{x:q.x,y:q.y+max(36,A.size()*1.44)+21},mint)
    }
    if(phase==='fall'||phase==='choose')A.trail();
    g.restore()
  }
  change('fall');
  return {update,draw,down,up,move,cancel,select}
};

// 02 · Animated facades hinge into a continuous road. A shortcut skips the belfry.
window.Adventures[1]=G=>{
  const g=G.g,A=art(G),{at,deck,beacon,shape,text,guide,stroke}=A;
  const stops=[[.14,.682],[.408,.45],[.634,.225],[.87,.686]];
  const pts=()=>stops.map(p=>at(...p));
  let index=0,mode='fold',f=0,timer=0,drag=null,source=false,fast=false,saved=false,arrived=0;
  const positions=[0,-.17,-.34,-.51,-.68];
  let gold=2;
  function status(){
    G.status('抵达 '+arrived+' / 5  ·  '+(saved?'金鹤同行':fast?'捷径':'金鹤待救'));
    if(mode==='done')G.hint(saved?'白鹤与金鹤都已抵达':'五只纸鹤平安抵达对岸');
    else if(mode==='moving')G.hint(fast?'纸鹤正穿过捷径':index===1?'纸鹤正在飞向钟楼':'纸鹤沿金线飞行');
    else if(index===1&&G.spell===0)G.hint(source?'点对岸的蓝环开出口':'点或圈住金环开入口');
    else G.hint(['拖动楼面接上蓝灯，或直接点蓝灯','折向钟楼救金鹤，或选传送门抄近路','拖动最后一段楼面，或点对岸蓝灯'][index])
  }
  function resetStep(){
    mode='fold';f=0;timer=0;source=false;drag=null;
    G.allow(index===1?[0,2]:[2]);G.equip(2);status()
  }
  function select(i){
    if(mode!=='fold'||index!==1)return;
    if(i===2)source=false;
    drag=null;f=0;status()
  }
  function fold(){
    mode='anim';G.allow([2]);drag=null;timer=0;G.play('fold');
    G.fold([.49,.69,.84][index]);const p=pts()[index];G.wave(p.x,p.y,2,.38);
    G.hint('街区正在折叠')
  }
  function bridge(k,progress){
    const nodes=pts(),a=nodes[k],b=nodes[k+1];
    const far=at(stops[k+1][0],[.856,.742,.17][k]);
    // Project a rigid slab rotating in depth as it swings up to the next lamp.
    const end=mix(far,b,progress);
    end.x+=sin(PI*progress)*(k===2?-.032:.025)*G.w;
    return {a,b,end,far}
  }
  function down(x,y){
    if(mode==='fold')drag={x,y}
  }
  function move(x,y){
    if(!drag||mode!=='fold'||G.spell===0||!G.held)return;
    const {b,far}=bridge(index,0);
    f=clamp((y-drag.y)/(b.y-far.y),0,.97)
  }
  function up(x,y){
    if(!drag||mode!=='fold')return;
    const v=drag,q={x,y};drag=null;
    const p=pts(),r=max(A.size()*1.42,48);
    if(index===1&&G.spell===0){
      const a=source?p[3]:p[1];
      if(!A.touch(a,x,y,r)){G.toast(source?'出口在右边的蓝环':'入口在纸鹤前方');return}
      G.burst(a.x,a.y,48,source?2:0);G.play(source?'travel':'open');
      if(source){fast=true;mode='moving';timer=0;G.allow([0])}
      else source=true;
      status();return
    }
    const {a,b,end,far}=bridge(index,f);
    const near=dist(q,b)<r||dist(q,a)<r||dist(q,end)<r;
    const lane=clamp((q.x-a.x)/(end.x-a.x));
    const onDeck=dist(q,mix(a,end,lane))<r*.8;
    if(near||onDeck||f>.54||(q.y-v.y)/(b.y-far.y)>.54)fold();
    else{f=0;G.toast('把亮起的楼面接到蓝灯上')}
  }
  function cancel(){drag=null;if(mode==='fold')f=0}
  function update(dt){
    timer+=dt;
    if(mode==='won')return;
    if(mode==='done'){if(timer>.93){mode='won';G.win(saved?'五只白鹤和钟楼上的金鹤一起抵达了对岸。':'五只白鹤平安抵达。再来一次可以绕行钟楼，接回金鹤。')}return}
    if(mode==='anim'){
      f=min(1,f+dt*1.36);
      if(f>=1){
        const b=pts()[index+1];G.burst(b.x,b.y,56);G.play('crystal');mode='moving';timer=0;status()
      }
    }
    const traveling=mode==='moving',target=traveling?index+1:index;
    const speed=fast?.65:.71;
    for(let i=0;i<5;i++){
      const current=positions[i];
      // Each bird waits at the lamp until the strip ahead is complete.
      const final=traveling&&(index===2||fast);
      if(traveling&&timer<i*.127)continue;
      positions[i]=index===0&&!traveling?min(-i*.035,positions[i]+dt*speed):min(target,positions[i]+dt*speed);
      if(final&&current<target&&positions[i]>=target){
        arrived++;status();const q=pts()[3];G.burst(q.x,q.y,17);G.play('select')
      }
    }
    if(index===1&&!fast&&!saved&&positions[0]>=2){
      const q=pts()[2];G.burst(q.x,q.y,42);G.play('bell',0);saved=true;status()
    }
    if(index===2&&traveling&&timer>.62)gold=min(3,gold+dt*speed);
    if(traveling&&positions[4]>=target&&(!saved||index!==2||gold>=3)){
      if(index===2||fast){
        mode='done';timer=0;G.fold(0);G.play('crystal');G.wave(pts()[3].x,pts()[3].y,0,.52);status()
      }else{index++;resetStep()}
    }
  }
  function clock(p,r){
    const y=p.y+r*1.28;
    A.tower({x:p.x,y:y+r*.34},r*1.4,G.h*.8);
    g.save();g.translate(p.x,y);
    glow(g,0,0,2.4*r,saved?'#ffbe42':'#ff8500',.5);
    g.fillStyle='#0e1d2e';g.beginPath();g.arc(0,0,r,0,tau);g.fill();
    g.strokeStyle=honey;g.lineWidth=2;circle(g,r);g.lineWidth=.92;circle(g,r*.83);
    g.save();for(let i=0;i<24;i++){
      g.rotate(PI/12);line(g,r*(i%2?.72:.62),0,r*.82,0)
    }g.restore();
    g.lineWidth=2;line(g,0,0,-r*.33,-r*.22);
    const a=G.t*.48;line(g,0,0,r*.58*cos(a),r*.58*sin(a));A.spark(0,0,r*.14,honey);
    g.restore()
  }
  function lantern(p,r,c){
    g.save();g.translate(p.x,p.y);g.scale(r,r);
    shape([[-.08,0],[.08,0],[.07,1.1],[.24,1.25],[-.24,1.25],[-.07,1.1]],'#253749','#af8758',.025);
    shape([[-.31,-.2],[0,-.62],[.31,-.2],[.18,.18],[-.18,.18]],'#112035','#f2c684',.045);
    shape([[-.21,-.2],[.21,-.2],[.13,.08],[-.13,.08]],c);
    glow(g,0,-.14,.92,c,.8);g.restore()
  }
  function bird(x,y,s,offset,prize){
    const t=G.t*5.3+offset*2.4,flap=sin(t)*.55+.37;
    g.save();g.translate(x,y);g.rotate(.07*cos(t));
    glow(g,0,0,s*1.8,prize?'#ff9900':'#5deaff',prize?.83:.39);
    g.scale(s,s);
    const white=prize?'#fff5b5':'#ffffff',light=prize?'#ffce41':'#d2f5ff',dark=prize?'#cf6224':'#7098cf';
    shape([[-1.2,-.12],[.19,.27],[-.27,.06]],light);
    shape([[-.46,.09],[-.82,-.5-.66*flap],[.24,.17]],dark);
    shape([[.16,.2],[.69,-.72],[.84,-.61],[.4,.34]],light);
    shape([[.67,-.7],[1.1,-.32],[.75,-.39]],white);
    shape([[-.85,-.14],[-.12,.47],[.54,.14]],dark);
    shape([[-.85,-.14],[.06,-.25],[.54,.14]],white);
    shape([[-.36,.1],[-.77,-1.5*flap],[.35,.13]],light);
    shape([[-.12,.05],[-.77,-1.5*flap],[.35,.13]],white);
    g.restore()
  }
  function draw(){
    const p=pts(),r=A.size(),yOffset=clamp(.03*G.s,7,24);
    const h=clamp(G.s*.052,14,43);
    g.save();
    const left={x:-6,y:p[0].y},right={x:G.w+6,y:p[3].y};
    A.tower({x:p[0].x-r*.35,y:p[0].y},r*1.5,G.h*.65);
    A.tower({x:p[3].x+r*.36,y:p[3].y},r*1.4,G.h*.65);
    clock(p[2],r*.85);
    deck(left,p[0],h*.61);deck(p[3],right,h*.61);
    const n=fast?1:min(3,index+1);
    for(let k=0;k<n;k++){
      const active=k===index&&mode==='fold'&&G.spell===2;
      const t=k===index?ease(f):1;
      if(k===1&&G.spell===0&&mode==='fold')continue;
      const {a,b,end}=bridge(k,t);
      g.save();g.globalAlpha=active?.98:.9;deck(a,end,h*(1-.64*sin(PI*t)),true,true);g.restore();
      if(active){
        guide(end,b,ice);beacon(b,r*.84,ice,true);
        if(dist(end,b)>r)beacon(end,r*.75,honey,true)
      }
      if(!active||dist(end,b)<r*.43){
        const pos=mix(a,end,(G.t*.65)%1);glow(g,pos.x,pos.y,r*.6,'#ffe089',.6);A.spark(pos.x,pos.y,4,honey)
      }
    }
    for(let k=0;k<4;k++){
      const pt=p[k];lantern({x:pt.x,y:pt.y-r*.45},r*.59,k<=index||mode==='done'?honey:ice)
    }
    if(index===1&&G.spell===0||fast){
      if(source)G.gate(p[1].x,p[1].y,r,0);else beacon(p[1],r,honey,true);
      if(fast)G.gate(p[3].x,p[3].y,r,2);else beacon(p[3],r,ice,source);
      if(!fast)A.trail()
    }
    const bsize=clamp(min(.032*G.w,G.s*.033),10,26);
    for(let i=4;i>=0;i--){
      const d=positions[i],stage=clamp(Math.floor(d),0,2);
      let v,scale=1;
      if(d<0)v={x:p[0].x+max(-.15,d)*G.w,y:p[0].y};
      else if(fast&&d>1){
        const z=d-1;v=z<.5?{x:p[1].x-(.48-z)*G.w*.12,y:p[1].y}:{x:p[3].x+(z-.5)*G.w*.12,y:p[3].y};
        scale=clamp(abs(z-.5)*6)
      }else v=mix(p[stage],p[stage+1],d-stage);
      if(!fast&&d>0&&d<2.9){const wait=clamp(1-abs(Math.round(d)-d)*4)*clamp(d*2);v.x-=i*bsize*.97*wait;v.y+=i*.23*bsize*wait}
      const atEnd=(fast?d>=2:d>=3);
      if(atEnd){v={x:p[3].x+(.06-i*.031)*G.w,y:p[3].y}}
      const flight=(sin((d%1)*PI)**2)*G.s*.052;
      if(scale>.04)bird(v.x,v.y-yOffset*.98-(i%2)*bsize*1.35-6*sin(G.t*2+i)-flight,bsize*scale,i,false)
    }
    let v=mix(p[2],p[3],gold-2);
    bird(v.x,v.y-1.22*r+sin(G.t*2.35)*4,bsize*1.25,6,true);
    if(!saved&&!fast&&index<=1){
      const label=G.w>G.h?at(.76,.076):at(.64,.019);
      text('钟楼 · 金鹤',label,honey)
    }
    if(!fast&&mode==='fold'){
      if(index===0)text('接通金线',at(.33,.236),ice);
      if(index===1&&G.spell===0)text(source?'出口':'入口',source?at(.87,.467):at(.37,.2),source?ice:honey);
      else if(index===1||index===2)text('对岸',at(.881,.486),ice)
    }
    g.restore()
  }
  resetStep();
  return {update,draw,select,down,move,up,cancel}
};
})();
