// Temple adventures. All positions are mapped into the live viewport each frame.
(() => {
'use strict';
const {sin,cos,PI,hypot,min,max,abs,exp,round}=Math, tau=2*PI;
const {line,circle,path,glow,seal,lerp,clamp}=window.Arcana;
const gold='#ffdb86',mint='#8effd7',ice='#a9eaff',ink='#091723';
const ease=v=>clamp(v)**2*(3-2*clamp(v));
function gradient(g,x,y,u,v,colors){
  let d=g.createLinearGradient(x,y,u,v);colors.forEach((s,i)=>d.addColorStop(i/(colors.length-1),s));return d
}
function brass(g,w){
  return gradient(g,-w,0,w,0,['#4b230d','#cc812f','#ffde91','#ab6323','#6e3e19','#f7c766','#482a18'])
}
function star(g,x,y,r,c=gold){
  g.fillStyle=c;
  path(g,[[x,y-r],[x+r*.22,y-r*.21],[x+r,y],[x+r*.22,y+r*.22],[x,y+r],[x-r*.22,y+r*.22],[x-r,y],[x-r*.22,y-r*.22]],true)
}
// A shared in-world playback ruler with exact seconds and a luminous live marker.
function bar(G,n,time,range,marker,accent,a,b) {
  const g=G.g,x=G.x(.115),y=G.y(.93),w=G.x(.885)-x,f=k=>x+w*clamp(k/n);
  g.save();g.translate(0,y);
  g.fillStyle=gradient(g,x-52,0,x+w+52,0,['#07142600','#06101eeb','#051424ef','#06101eeb','#07142600']);
  g.fillRect(x-52,-15,w+104,30);
  g.lineCap='round';
  g.strokeStyle='#070a13';g.lineWidth=7;line(g,x,0,x+w,0);
  g.strokeStyle='#6c879b';g.lineWidth=2;line(g,x,0,x+w,0);
  if(range){
    g.fillStyle=accent+'52';g.fillRect(f(range[0]),-7,f(range[1])-f(range[0]),14)
  }
  g.strokeStyle=accent;g.lineWidth=2.5;line(g,x,0,f(time),0);
  for(let j=0;j<=n*4;j++){
    let h=j%4===0?6:2;g.lineWidth=1;g.strokeStyle=j%4===0?'#f7dbb2':'#b5c2ceab';line(g,f(j/4),-h,f(j/4),h)
  }
  g.font='bold '+(G.w<480?12:14)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';
  g.shadowColor='#000';g.shadowBlur=5;g.fillStyle='#fff3d5';
  g.fillText(a,x-21,1);g.fillText(b,x+w+21,1);
  if(marker!=null)star(g,f(marker),0,11,gold);
  g.beginPath();g.arc(f(time),0,6.2,0,tau);g.fillStyle=ink;g.fill();g.strokeStyle=accent;g.lineWidth=2;g.stroke();
  glow(g,f(time),0,17,accent,.64);g.restore()
}
function dial(g,x,y,r,c,rot,opacity=1){
  g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha*=clamp(opacity);
  g.shadowColor=c;g.shadowBlur=5;g.strokeStyle=c;g.lineWidth=1.15;circle(g,r);
  g.lineWidth=.75;
  for(let j=0;j<4;j++){
    circle(g,r*1.062,.09,PI/2-.09);star(g,r*1.034,0,max(3,r*.063),c);
    g.rotate(PI/2)
  }
  g.restore()
}
function door(G,y,h,k){
  const g=G.g,w=min(G.w*.15,h*.44),x=G.w*.5;
  g.save();g.translate(x,y);
  glow(g,0,0,w*2.4,'#ffc04b',.13+k*.95,1.55);
  // Stepped stone lintel, varnished wooden panels and central star lock.
  g.save();g.beginPath();g.rect(-w,-h*.5,w*2,h);g.clip();
  for(let side of [-1,1]){
    g.save();g.scale(side,1);g.translate(k*w,0);
    g.fillStyle=gradient(g,0,0,w,0,['#401717','#802a22','#2f1417']);
    g.fillRect(0,-h*.5,w,h);
    g.strokeStyle='#cca354';g.lineWidth=1;g.strokeRect(w*.09,-h*.455,w*.82,h*.91);
    g.fillStyle='#d3a458';
    for(let u=0;u<3;u++)for(let v of [-3,-2,2,3]){
      g.beginPath();g.arc((.23+u*.26)*w,h*v*.12,max(1,w*.028),0,tau);g.fill()
    }
    g.fillStyle=brass(g,w*.2);g.fillRect(0,-h*.5,2.3,h);g.restore()
  }
  g.restore();
  g.fillStyle=brass(g,w);g.strokeStyle='#301309';g.lineWidth=1.7;
  for(let side of [-1,1]){
    g.fillRect(w*side-w*.055,-h*.52,w*.11,h*1.05);
    g.strokeRect(w*side-w*.055,-h*.52,w*.11,h*1.05)
  }
  for(let s of [-1,1])g.fillRect(-w*1.1,s*h*.5-2,w*2.2,5);
  const hh=-h*.5;
  path(g,[[-w*1.33,hh-8],[-w*1.03,hh-5],[0,hh-w*.31],[w*1.03,hh-5],[w*1.33,hh-8],[w*1.1,hh+3],[-w*1.1,hh+3]],true);
  g.globalAlpha=1-k;
  g.beginPath();g.arc(0,0,w*.4,0,tau);g.fillStyle=ink;g.fill();
  dial(g,0,0,w*.375,gold,G.t*.3);
  star(g,0,0,w*.32,gold);star(g,0,0,w*.14,'#c57925');
  g.restore()
}
function bellImage(G,x,y,h,tilt) {
  let g=G.g,img=G.assets.bell,hh=h*.5,w=min(h*img.width/img.height,G.w*.207);
  g.save();g.translate(x,y-hh);
  const fade=gradient(g,0,-y,0,0,['#2d190b00','#41221788','#4d1808','#bc7729']);
  g.lineWidth=max(3,h*.037);g.strokeStyle=fade;line(g,0,-y,0,4);
  g.fillStyle=brass(g,h*.051);for(let i=0;i<3;i++)g.fillRect(-h*.05,-h*(.02+i*.034),h*.1,max(2,h*.024));
  g.rotate(tilt);g.shadowColor='#0d0302c9';g.shadowBlur=h*.11;g.shadowOffsetY=h*.045;
  g.drawImage(img,-w*.5,0,w,h);g.restore()
}
// Light-ink silhouette of the player's robe and palm approaching the recorded strike.
function echoPalm(g,x,y,s,side,v){
  g.save();g.translate(x,y);g.scale(side*s,s);g.rotate(.21);
  g.globalCompositeOperation='lighter';g.globalAlpha*=clamp(v);
  g.fillStyle=gradient(g,0,0,.2,1.8,['#ffe3a58f','#ffb33270','#ff840000']);
  g.strokeStyle=gradient(g,0,0,.2,1.8,['#fff2cb','#ffb54a','#ff613100']);g.lineWidth=.025;
  const p=[[.25,1.75],[-.21,.43],[-.33,.15],[-.4,-.34],[-.35,-.39],[-.26,-.35],[-.15,-.06],[-.16,-.58],[-.09,-.66],[0,-.6],[.035,-.17],[.1,-.7],[.19,-.74],[.25,-.67],[.21,-.14],[.34,-.53],[.43,-.53],[.47,-.46],[.32,.08],[.51,-.07],[.6,-.05],[.61,.04],[.34,.36],[.21,.43],[1.06,1.65]];
  path(g,p,true);path(g,p);
  for(let i=0;i<4;i++)line(g,-.24+.025*i,.43+.07*i,.28+.045*i,.36+.07*i);
  g.restore()
}
window.Adventures[2]=G=>{
  const g=G.g;
  let mode='choose',first=0,clk=0,beat=2,played=false,userBeat=null,ended=false;
  let hits=[-99,-99],records=[],trace=[],origin=0;
  const X=i=>G.x(i?.795:.205),Y=()=>G.y(.435),H=()=>min((G.y(1)-G.y(0))*.53,G.s*.346,G.w*.293);
  const name=i=>i?'右钟':'左钟';
  function init(){
    mode='choose';clk=0;records=[];trace=[];hits=[-99,-99];
    G.equip(1);G.reverse(false);G.allow([1,3]);G.action('');
    G.hint('用秘法盾敲响任意一口钟');G.status('双钟相差不超过一秒')
  }
  function ring(i,ghost=false){
    hits[i]=G.t;G.play('bell',i);
    G.burst(X(i),Y(),46,ghost?0:2);G.wave(X(i),Y(),ghost?0:2,.6)
  }
  function rewind(){
    if(mode==='choose'){G.equip(1);G.toast('先轻点一口钟，留下回响');return}
    if(mode==='rewinding'||mode==='open')return;
    if(mode==='recorded'){
      // Keep the strike near the middle of a four-second memory even if the player hesitated.
      beat=clamp(4-(G.t-origin),1.72,2.56);
      trace=records.filter(p=>p.at>=origin-beat&&p.at<=origin)
        .map(p=>({t:p.at-origin+beat,x:p.x,y:p.y}));
    }
    mode='rewinding';played=false;userBeat=null;clk=0;hits=[-99,-99];
    G.equip(3);G.reverse(true);G.play('rewind');G.wave(X(first),Y(),1,.78);
    G.hint('等金色残影抬手，准备敲'+name(1-first));G.status('回到四秒前');G.action('重录',init)
  }
  function solve(){
    if(mode==='open')return;
    mode='open';clk=0;
    G.play('open');G.wave(G.w/2,Y(),0,.85);G.burst(G.w/2,Y(),108,0);
    G.status('双钟同鸣');G.hint('钟声汇合，殿门开启');G.action('')
  }
  function miss(){
    mode='miss';clk=0;
    G.status(userBeat==null?'错过了钟声':'早了 '+(beat-userBeat).toFixed(1)+' 秒');
    G.hint('轻点重演，只需重试'+name(1-first));G.action('重演',rewind)
  }
  function down(x,y){
    if(mode==='open'||mode==='rewinding')return;
    if(mode==='miss'){rewind();return}
    let i=+(x>G.w*.5);
    if(hypot(x-X(i),y-Y())>max(H()*.73,32)){
      G.toast(mode==='recorded'?'点下方的时间回溯':'轻点钟身施放冲击波',.9);return
    }
    if(mode==='choose'){
      ring(i);first=i;origin=G.t;records.push({x:x/G.w,y:y/G.h,at:G.t});mode='recorded';
      G.hint('点时间回溯，重演刚才的动作');G.status(name(i)+'已录下');G.action('重录',init)
    }else if(mode==='recorded'){
      G.toast('先施放时间回溯，让残影帮忙',1.2)
    }else if(mode==='playing'&&i!==first&&userBeat===null){
      ring(i);userBeat=clk;
      if(played)solve()
    }else if(mode==='playing'&&i===first){
      G.toast(name(first)+'交给残影，点'+name(1-first),.85)
    }
  }
  function update(dt){
    clk+=dt;
    if(mode==='choose'){
      if(!records.length||G.t-records[records.length-1].at>.042){
        records.push({x:G.px/G.w,y:G.py/G.h,at:G.t});
        if(records.length>115)records.shift()
      }
    }
    if(mode==='rewinding'&&clk>=.9){
      G.reverse(false);G.equip(1);mode='playing';clk=0;
      G.status('残影敲'+name(first)+' · 你敲'+name(1-first));
      G.hint('等光圈变绿，敲响'+name(1-first))
    }else if(mode==='playing'){
      if(userBeat===null&&abs(clk-beat)<=1)G.hint('现在轻点'+name(1-first));
      if(clk>=beat&&!played){
        played=true;ring(first,true);
        if(userBeat!==null&&abs(userBeat-beat)<=1){solve();return}
      }
      if((played&&userBeat!==null&&clk>=beat+.34)||clk>beat+1)miss()
    }else if(mode==='open'&&clk>1.68&&!ended){
      ended=true;G.win('你和四秒前的自己，一起敲开了殿门。')
    }
  }
  function draw(){
    const y=Y(),h=H(),mid=G.w*.5,r=h*.552;
    const k=mode==='open'?ease((clk-.22)/1.16):0;
    g.save();
    door(G,y,h*.81,k);
    for(let i=0;i<2;i++){
      let x=X(i),age=G.t-hits[i],ghost=i===first,waiting=mode==='choose'||mode==='recorded'&&ghost,goal=mode==='playing'&&!ghost;
      let good=goal&&abs(clk-beat)<=1,c=good?mint:goal?ice:gold;
      if(waiting||goal)glow(g,x,y,h*.97,good?'#42ffc9':'#ffb438',.28+.05*sin(G.t*4));
      bellImage(G,x,y,h,(i?1:-1)*.23*sin(age*11)*exp(-age*1.5)+sin(G.t*1.2+i)*.012);
      if(waiting||goal)dial(g,x,y,r,c,G.t*.29,good?1:.72);
      if(goal&&clk<beat){
        dial(g,x,y,r*(1+.52*(1-clk/beat)),c,-G.t*.55,.94)
      }
      if(age<1.65){
        seal(g,x,y,h*.33,G.t,false,0,.84*clamp(1-age*1.6));
        glow(g,x,y,h*.81,'#ffad14',.58*(1-age/1.65));
        for(let j=0;j<3;j++){
          let p=(age-.09*j)/1.2;
          if(p<0||p>1)continue;
          g.save();g.translate(x,y);g.scale(1,.68);g.strokeStyle=ghost?gold:ice;g.lineWidth=1.6;g.globalAlpha=.9*(1-p);
          circle(g,(abs(mid-x)+h*.22)*p);g.restore()
        }
      }
      if(mode==='rewinding')seal(g,x,y,h*(.81-.32*clk),G.t,true,0,sin(PI*clamp(clk/.9))*.78);
      if(mode==='playing'||mode==='miss'||mode==='recorded'){
        const label=mode==='recorded'?(ghost?'已录下':''):ghost?'残影':good?'敲响':'你';
        if(label)G.label(label,x,y+h*.57+min(20,G.h*.035),c,13)
      }
    }
    if(mode==='playing'){
      // Replay the recorded pointer motion with a luminous trace leading the ghost palm.
      const p=clamp(clk/beat),factor=ease((clk-beat+.62)/.62);
      let head=trace[0],tail=trace.filter(o=>o.t<=clk&&o.t>=clk-.54);
      if(tail.length>0)head=tail[tail.length-1];
      if(tail.length>1){
        g.save();g.beginPath();
        for(const o of tail)g.lineTo(o.x*G.w,o.y*G.h);
        g.strokeStyle='#ffe7aaac';g.shadowColor=gold;g.shadowBlur=9;g.lineWidth=2;g.stroke();g.restore()
      }
      const normX=head?head.x*G.w:mid,normY=head?head.y*G.h:G.y(.7);
      if(clk<beat)glow(g,lerp(normX,X(first),factor),lerp(normY,y,factor),15,gold,.86);
      let gx=lerp(mid,X(first),.32+.68*ease(p)),gy=y+(.86-.78*ease(p))*h;
      echoPalm(g,gx,gy,h*.46,first?-1:1,ease(clk/.48)*(1-ease((clk-beat)/.81)))
    }
    if(mode==='miss'){
      const mark=userBeat??min(4,beat+1.35),dx=(X(1)-X(0))*.5;
      for(let j=0;j<2;j++){
        g.save();g.translate(X(j),y);g.scale(1,.67);
        g.strokeStyle=j===first?gold:'#ffc0a8';g.lineWidth=1.6;g.globalAlpha=.66;
        const s=j===first?.81:mark<beat?1.31:.46;
        circle(g,dx*s);circle(g,dx*s+7);g.restore()
      }
    }
    if(mode==='recorded'||mode==='playing'||mode==='rewinding'||mode==='miss'){
      const time=mode==='recorded'?4:mode==='playing'?clk:mode==='rewinding'?4*(1-ease(clk/.9)):userBeat??4;
      bar(G,4,time,mode==='recorded'?null:[beat-1,beat+1],mode==='recorded'?null:beat,mode==='miss'?'#ffa387':mint,'0 秒','4 秒')
    }
    if(mode==='open')glow(g,mid,y,h*(.4+clk),'#ffca69',.85*(1-ease(clk/1.65)));
    g.restore()
  }
  init();return{down,update,draw,select(i){if(i===3)rewind()}}
};

function arch(g,x,y,h,w,active) {
  g.save();g.translate(x,y);g.scale(w,h);g.lineWidth=.012;
  // Inlaid wooden window frame, blue moonlit panes and broken lattice.
  g.fillStyle='#130f19';g.strokeStyle='#dbac64';g.shadowColor='#040c19';g.shadowBlur=10;
  g.fillRect(-.52,-.46,1.04,1);g.strokeRect(-.52,-.46,1.04,1);g.shadowBlur=0;
  g.fillStyle=gradient(g,0,-.47,0,.46,active?['#18465e','#81e2ff','#4897a6']:['#0d243a','#336179','#162e43']);
  g.fillRect(-.42,-.39,.84,.82);
  g.strokeStyle='#2f1d1a';g.lineWidth=.038;
  for(let d of [-1,1]){
    line(g,d*.27,-.4,d*.27,.46);
    line(g,d*.13,-.4,d*.13,-.18);
    line(g,d*.13,.19,d*.13,.42);
    line(g,-.43,d*.27,.43,d*.27);
    line(g,-.42,d*.13,-.25,d*.13);line(g,.42,d*.13,.25,d*.13)
  }
  path(g,[[0,-.28],[.31,0],[0,.28],[-.31,0]]);
  g.lineWidth=.011;g.strokeStyle='#dbf5ffb5';
  for(let i=0;i<5;i++) {
    g.rotate(tau/5);
    g.beginPath();g.moveTo(.02,-.01);g.lineTo(.11,.05);g.lineTo(.16,.01);g.lineTo(i%2?.23:.38,.1);g.stroke()
  }
  g.fillStyle=brass(g,.62);
  path(g,[[-.66,-.56],[-.45,-.52],[0,-.64],[.45,-.52],[.66,-.56],[.55,-.42],[-.55,-.42]],true);
  g.fillRect(-.58,.45,1.16,.09);
  g.fillStyle='#472719';g.fillRect(-.6,.51,1.2,.035);
  g.restore()
}
function lamp(g,x,y,r,a,t,j){
  g.save();g.translate(x,y);
  glow(g,0,-r*.75,r*4.8,'#ff8408',a*.66);
  g.scale(r,r);
  g.fillStyle=brass(g,1);g.strokeStyle='#3d2516';g.lineWidth=.05;
  const body=[[-1.15,-.08],[-.74,.44],[-.19,.55],[-.19,.86],[-.67,1.02],[.67,1.02],[.19,.86],[.19,.55],[.74,.44],[1.15,-.08]];
  path(g,body,true);path(g,body);
  g.fillStyle='#4f2b0f';g.beginPath();g.ellipse(0,-.05,1.12,.135,0,0,tau);g.fill();
  g.strokeStyle='#f8bd68';g.stroke();
  g.fillStyle=brass(g,.97);g.fillRect(-.94,.15,1.88,.077);star(g,0,.26,.22,gold);
  if(a>.01){
    g.globalAlpha*=a;g.scale(1,.46+.54*a);
    const u=.13*sin(t*6.8+2*j),v=1.86+.13*sin(10*t+j);
    g.fillStyle=gradient(g,0,-v,0,.08,['#ffc039','#ff8722','#ff6032']);
    g.beginPath();g.moveTo(u,-v);g.bezierCurveTo(.17,-1.2,.93,-.35,.02,-.04);g.bezierCurveTo(-.72,-.18,-.23,-1.12,u,-v);g.fill();
    g.fillStyle='#fffddc';g.beginPath();g.ellipse(0,-.57,.19,.48,u,0,tau);g.fill();
    glow(g,0,-.69,1.58,'#ffcc5d',.78);
  }else{
    g.strokeStyle='#abcdd991';g.lineWidth=.08;g.beginPath();g.moveTo(0,-.09);g.quadraticCurveTo(.58*cos(t+j),-.65,.23*sin(t*2+j),-1.18);g.stroke()
  }
  g.restore()
}
function mirror(G,x,y,r,v,a,t){
  const g=G.g;
  g.save();g.translate(x,y);
  g.fillStyle=brass(g,r);
  g.fillRect(-r*.67,r*.89,r*1.34,r*.11);
  g.fillRect(-r*.42,r*.79,r*.84,r*.11);
  g.translate(0,r*.72*(1-v));g.scale(1,.22+.78*v);
  for(let [k,col] of [[1,brass(g,r)],[.94,'#3f2219'],[.89,brass(g,r)],[.84,gradient(g,0,-r,0,r,['#3f6576','#172844','#6b9295'])]]){
    g.fillStyle=col;g.beginPath();g.arc(0,0,r*k,0,tau);g.fill()
  }
  for(let n=0;n<12;n++){
    g.rotate(PI/6);star(g,.914*r,0,r*.078,'#ffe59e')
  }
  if(v>.45){
    g.globalAlpha=clamp((v-.45)/.55);
    lamp(g,0,.14*r,.38*r,a,t,2)
  }
  g.restore();
  if(v<.03){
    glow(g,x,y+r*.73,r*1.8,'#70ebff',.42+.13*cos(G.t*3),.52);
    G.label('铜镜',x,y+r*.17,ice,13)
  }
}
// Reversible visual simulation, sampled from an eight-second timeline.
window.Adventures[3]=G=>{
  const g=G.g,source=Math.floor(Math.random()*3);
  const windAt=1.6,last=8,start=1,meet=2.26;
  let time=8,goal=8,velocity=0,drag=false,hold=false,heldFor=0;
  let opened=false,turn=0,clue=false,shield=-1,step='seek',delay=0,ended=false,button='';
  const X=i=>G.x([.155,.5,.845][i]),Y=()=>G.y(.195);
  const span=()=>G.y(1)-G.y(0),R=()=>min(G.w*.118,G.s*.131,span()*.182);
  const mh=()=>min(span()*.317,G.s*.23,G.w*.204),mw=()=>min(mh()*.93,G.w*.153);
  const LX=i=>G.x([.073,.258,.5,.742,.927][i]),LY=()=>G.y(.615);
  const SX=()=>G.x(.115),SY=()=>G.y(.93),SW=()=>G.x(.885)-SX();
  const route=source===2?[2,3,4,1,0]:source===0?[2,1,0,3,4]:[2,3,1,4,0];
  const extinguish=[2.9,4.12,5.25,6.41,7.58];
  const live=i=>shield===source?1:1-ease((time-extinguish[route.indexOf(i)]+.12)/.28);
  function custom(text,fn){
    if(button===text)return;
    button=text;G.action(text,fn)
  }
  function freeze(){velocity=0;G.reverse(false)}
  function runTo(t,speed=2.25){
    goal=t;velocity=t===time?0:t<time?-speed:speed;G.reverse(velocity<0)
  }
  function rewind(){
    if(step!=='seek')return;
    G.equip(3);drag=false;hold=false;G.play('rewind');runTo(!opened?min(time,4.32):!clue?meet:start)
  }
  function play(){
    if(step!=='seek')return;
    drag=hold=false;
    if(time>=7.95)time=0;
    runTo(last,1.25)
  }
  function openMirror(){
    if(opened||step!=='seek')return;
    opened=true;G.play('fold');G.fold(.57);G.wave(G.x(.5),LY(),2,.52);G.burst(G.x(.5),LY(),45,2);
    G.equip(2);drag=hold=false;runTo(meet,2.35)
  }
  function cast(i){
    if(!opened){G.toast('先翻起地上的铜镜');return}
    if(!clue){runTo(meet);G.toast('先看看风从哪里来');return}
    if(time>=windAt){G.toast('风已入殿，先回到起风前');return}
    drag=hold=false;shield=i;step='protect';G.equip(1);G.play('shield');G.wave(X(i),Y(),0,.6);
    runTo(shield===source?last:3.16,2.1)
  }
  function guide(){
    if(step==='won'){
      G.status('五盏灯全部守住');G.hint('风声止息，灯火长明');custom('');return
    }
    const count=route.filter(i=>live(i)>.5&&(i!==2||opened)).length;
    G.status('灯火 '+count+'/'+(opened?5:4)+' · '+time.toFixed(1)+'秒');
    if(step!=='seek'){
      G.hint(step==='wrong'?'风仍在吹，正在回到起风前':'守住灯火，等待时间流逝');custom('');return
    }
    if(velocity!==0)custom('停住',freeze);
    else if(time>7.95)custom('倒放',rewind);
    else custom('正放',play);
    if(!opened){
      G.hint(time>5.7?'按住倒放，或拖动八秒时轴':'点镜像空间，翻起中央铜镜');
    }else if(!clue)G.hint('观察风从哪扇窗吹向铜镜');
    else if(time>=windAt)G.hint('点时间回溯，回到起风前');
    else G.hint(G.spell===1?'点击漏风的窗，封住缺口':'选秘法盾，封住漏风的窗')
  }
  function scrub(x){
    const prev=time;time=last*clamp((x-SX())/SW());G.reverse(time<prev)
  }
  function select(i){
    if(step!=='seek'){G.equip(1);return}
    drag=hold=false;
    if(i===3)rewind();
    if(i===2){if(opened&&!clue)runTo(meet);else openMirror()}
    if(i===1){freeze();if(!clue)G.toast(opened?'把时轴拖到第 2 秒':'先用镜像空间翻起铜镜')}
  }
  function down(x,y){
    if(step!=='seek')return;
    if(abs(y-SY())<max(18,min(33,G.s*.07))&&x>SX()-34&&x<SX()+SW()+34){
      freeze();G.equip(3);drag=true;scrub(x);return
    }
    if(!opened&&hypot(x-G.w*.5,y-(LY()+R()*.49))<R()*1.22){openMirror();return}
    const i=[0,1,2].find(j=>abs(x-X(j))<max(26,mw()*.72)&&abs(y-Y())<max(25,mh()*.7));
    if(i!=null&&G.spell===1){cast(i);return}
    if(!opened&&G.spell===2){openMirror();return}
    if(G.spell===3){
      freeze();hold=true;heldFor=0;G.play('rewind');G.reverse(true)
    }else if(clue&&time<windAt)G.toast(G.spell===1?'轻点上方的窗户':'点秘法盾再选窗户',.94)
  }
  function up(x){
    if(drag)scrub(x);
    if(hold&&heldFor<.23)rewind();
    else if(hold||drag)G.reverse(false);
    hold=drag=false
  }
  function update(dt){
    if(opened)turn=clamp(turn+dt*1.63);
    const prev=time;
    if(hold){heldFor+=dt;time=max(0,time-dt*2.52)}
    if(velocity!==0){
      const dir=Math.sign(velocity);time+=velocity*dt;
      if((goal-time)*dir<=0){time=goal;freeze()}
    }
    if(opened&&!clue&&turn>=.8&&time>=1.77&&time<=2.82){
      clue=true;G.play('crystal');G.burst(X(source),Y(),26,2)
    }
    if(step==='protect'){
      if(prev<windAt&&time>=windAt&&shield===source){
        G.play('block');G.burst(X(source),Y(),55,0);G.wave(X(source),Y(),1,.7)
      }
      if(!velocity){
        delay=0;
        if(shield===source){
          step='won';G.play('open');G.fold(0);
          for(let i=0;i<5;i++)G.burst(LX(i),LY(),25,0)
        }else{
          step='wrong';G.play('hit');G.burst(G.w*.5,LY(),28,2)
        }
      }
    }else if(step==='wrong'){
      delay+=dt;
      if(delay>1.25){
        shield=-1;step='seek';G.play('rewind');runTo(start,2.45);G.equip(1)
      }
    }else if(step==='won'){
      delay+=dt;if(delay>1.28&&!ended){ended=true;G.win('八秒过去，殿内的五盏灯依然亮着。')}
    }
    guide()
  }
  function trail(x,y,u,v,q,i){
    const len=hypot(x-u,y-v),nx=(v-y)/len,ny=(x-u)/len;
    const pos=(f,j=0)=>{
      const e=sin(PI*f)*sin(f*3.5+i+j*.64+G.t*.63)*R()*.45;
      return [lerp(x,u,f)+e*nx,lerp(y,v,f)+e*ny]
    };
    g.save();g.globalCompositeOperation='lighter';
    for(let j=-1;j<=1;j++){
      let z=pos(0,j);g.beginPath();g.moveTo(...z);
      for(let k=1;k<=25;k++)g.lineTo(...pos(k/25,j));
      g.strokeStyle=['#77dcff67','#bdf3ffff','#7cb6e795'][j+1];g.lineWidth=j===0?1.55:1;g.stroke()
    }
    for(let k=0;k<15;k++){
      const [px,py]=pos((q*2+k/15+3)%1,k%3-1);
      star(g,px,py,k%3===0?3.1:1.6,k%3?ice:gold)
    }
    const [px,py]=pos(clamp(q));glow(g,px,py,R()*.72,'#53ceff',.8);
    g.restore()
  }
  function draw(){
    const r=R(),h=mh(),w=mw(),y=Y(),f=LY(),v=ease(turn),size=min(r*.455,G.w*.041);
    const airy=opened&&shield!==source&&time>windAt-.12&&time<3.36;
    g.save();
    g.fillStyle='rgba(1,9,28,'+clamp(.32-.24*live(0)-.04*live(2),.03,.31)+')';g.fillRect(0,0,G.w,G.h);
    for(let i=0;i<3;i++){
      const x=X(i),active=airy&&i===source;
      arch(g,x,y,h,w,active);
      if(active){
        glow(g,x,y,r*2,'#4fdeff',.45);dial(g,x,y,h*.63,ice,G.t*.55)
      }
      if(shield===i)seal(g,x,y,h*.646,G.t,false,0,.98);
      else if(clue&&time<windAt&&G.spell===1)dial(g,x,y,h*.635,gold,G.t*.25,.83);
    }
    for(let i=0;i<5;i++)if(i!==2)lamp(g,LX(i),f,size,live(i),G.t,i);
    mirror(G,G.w/2,f,r,v,live(2),G.t);
    if(airy&&v>.4)trail(X(source),y,G.w*.5,f-r*.21,(time-windAt)/1.3,0);
    if(shield!==source){
      for(let i=1;i<5;i++){
        let k=(time-extinguish[i-1])/(extinguish[i]-extinguish[i-1]);
        if(k>=0&&k<=1)trail(LX(route[i-1]),f-size*.66,LX(route[i]),f-size*.66,k,i)
      }
    }
    if(step==='won')glow(g,G.w*.5,f,G.s*.83,'#ffb341',.48*ease(delay),.45);
    bar(G,8,time,[0,windAt],windAt,mint,'0 秒','8 秒');
    g.restore()
  }
  G.equip(3);G.allow([1,2,3]);guide();
  return {select,down,up,move(x){if(drag&&G.held)scrub(x)},cancel(){if(drag||hold)G.reverse(false);drag=hold=false},update,draw}
};
})();
