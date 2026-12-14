(() => {
'use strict';
const $=s=>document.getElementById(s);
const canvas=$('realm'), g=canvas.getContext('2d',{alpha:false}), audio=window.AetherAudio;
const {gate,seal,spray,glow,shard,crystal,line,circle,path,rand,lerp,clamp,tau}=window.Arcana;
const {sin,cos,min,max,hypot}=Math;
const smooth=v=>clamp(v)*clamp(v)*(3-2*clamp(v));
const coarse=()=>matchMedia('(pointer:coarse)').matches;
const names=['倒悬之城','云巅古寺','星海遗迹'], words=['传送门','秘法盾','镜像空间','时间回溯','星火','引力'], icons=['portalIcon','shieldIcon','mirrorIcon','clockIcon','starbolt','gravity'];
const svg=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const plates=['city','temple','ruins','hands'].map(n=>{let i=new Image();i.src=n+'.webp';return i});
let W,H,U,D,homeY,rad,now=0,env=0,prev=0,ready=false,muted=false,quality=1,frameCost=0;
let world=0,spell=0,door=null,walk=null,fold=0,foldTo=0,reverse=0,timeLight=0,shield=0,punch=0;
let pointer=null,aim={x:0,y:0},target={x:0,y:0},pan={x:0,y:0},drag=[],sparks=[],rings=[],floaties=[],debris=[];
let trial=null,hit=0,flash=0,toastEnd=0,menuType='',helpFrom='',resumeFocus=null;
const slots=words.map((word,i)=>{
  let b=document.createElement('button'); b.type='button';b.className='spell';
  b.setAttribute('aria-label',word+'，快捷键 '+(i+1));
  b.innerHTML='<span class="disc">'+svg(icons[i])+'<kbd>'+(i+1)+'</kbd><span class="cool"></span></span><label>'+word+'</label>';
  b.onclick=()=>switchSpell(i);$('spells').appendChild(b);return b
});
const mouse='<svg viewBox="0 0 20 26" fill="none" aria-hidden="true"><rect x="2.5" y="1.5" width="15" height="23" rx="7.5"/><path d="M10 6v4" stroke-width="2.4"/></svg>';
const chapters=[
  ['接住坠车','高空救援','在坠落的电车下方开门，选择一处出口。短站台需要秘法盾减速，也可以让车厢沿坡道滑向高处。'],
  ['倒城引路','空间解谜','让纸鹤飞过断桥。折起街区，把金色路径接到一起。你也可以开门抄近路，或绕道钟楼救回金鹤。'],
  ['双钟同鸣','时间协作','用秘法盾敲响一口钟，施放时间回溯。让残影重演刚才的动作，自己敲响另一口钟。两声相差不超过一秒，殿门就会开启。'],
  ['灯灭之前','回溯调查','拖动时间轴回看熄灯前的八秒。用镜像空间翻起铜镜，找到漏风的窗户，在起风前用秘法盾封住它。'],
  ['借光破阵','星火反弹','等光圈落到盾上，按住接光。拖向金色阵眼后松手。蓝色阵眼在背面，可以等它转出来，也可以用传送门。'],
  ['偷招的守门人','首领战','守门人会在三秒后模仿你的第一招。利用传送门或镜像空间绕过石柱，再和时间残影配合，同时点亮两侧封印。'],
  ['自由施法','练法场','召唤物件，尝试任意法术组合。传送门和镜像空间都会保留，随时可以倒放最近的动作。']
];
const assets={};
for(let k of ['tram','warden','bell']){const im=new Image();im.src=k+'.webp';assets[k]=im}
const mapFiles=['city','temple','ruins'];
let quest=null,chapter=-1,chosen=0,sessionStart=0,story='',goal='',reward='',enabled=[],actionText='',onAction=null;
let stars=0;
try{stars=(Number(localStorage.getItem('veilwalker-arcane-rifts.cleared'))||0)&63}catch{}
function displayGate(x,y,r,hue=0){
  if(r<=.5)return;
  const cool=hue===2,c=cool?'#64ddff':'#ff9a35',a=now*(cool?-1:1);
  g.save();g.translate(x,y);
  let fog=g.createRadialGradient(0,0,0,0,0,r);
  fog.addColorStop(0,'#030515');fog.addColorStop(.55,cool?'#0e2448':'#351332');
  fog.addColorStop(.9,cool?'#125580':'#a53815');fog.addColorStop(1,c);
  g.fillStyle=fog;g.beginPath();g.arc(0,0,r,0,tau);g.fill();
  g.globalCompositeOperation='lighter';g.strokeStyle=c;g.lineWidth=max(1,r*.036);
  for(let i=0;i<17;i++){
    const f=((a*.43+i/17)%1+1)%1;
    g.globalAlpha=.05+f*f*.48;
    circle(g,r*(.13+.87*f),i*.78+a*2,i*.78+a*2+1.65)
  }
  g.globalAlpha=1;circle(g,r);g.lineWidth=1.35;
  for(let i=0;i<9;i++){
    const t=i*tau/9+a*2.3;
    circle(g,r*(1.035+.047*sin(i+a)),t,t+.61);
    glow(g,r*cos(t),r*sin(t),r*.39,c,.55)
  }
  g.restore();spray(g,x,y,r,now,.84,hue,quality*.14)
}
function label(t,x,y,c='#fff1d1',s=14){
  g.save();g.font='500 '+s+'px "PingFang SC","Microsoft YaHei",sans-serif';
  g.textAlign='center';g.textBaseline='middle';const pad=s*.7,b=g.measureText(t).width/2+pad;
  x=clamp(x,b+2,W-b-2);
  const gr=g.createLinearGradient(x-b,0,x+b,0);gr.addColorStop(0,'#04081800');gr.addColorStop(.1,'#050b19e6');gr.addColorStop(.9,'#050b19e6');gr.addColorStop(1,'#050b1900');
  g.fillStyle=gr;g.fillRect(x-b,y-s*.84,b*2,s*1.68);g.fillStyle=c;g.shadowColor='#020713';g.shadowBlur=4;
  g.fillText(t,x,y);g.restore()
}
function syncSpells(){
  slots.forEach((b,i)=>{
    b.hidden=i>=4&&chapter!==6;
    b.setAttribute('aria-pressed',i===spell);
    b.disabled=chapter>=0?!enabled.includes(i):!!(trial&&(trial.between?i!==0:i===0))
  })
}
function updateQuest(){
  $('place').textContent=chapters[chapter][0];
  $('trial').querySelector('span').textContent=chapter===6?'返回长桥':'选择关卡';
  $('extra').hidden=!actionText;
  $('extra').textContent=actionText;
  $('status').hidden=!goal;
  $('progress').textContent=goal;
  $('hint').textContent=story;
  canvas.setAttribute('aria-label',story);syncSpells()
}
const G={
  g,assets,gate:displayGate,burst,wave,toast,label,play:(...args)=>{punch=max(punch,.36);audio.play(...args)},
  get w(){return W},get h(){return H},get u(){return U},get s(){return min(W*.95,H*.9)},
  get t(){return now-sessionStart},get held(){return pointer!==null},get px(){return target.x},get py(){return target.y},get path(){return drag},
  get spell(){return spell},get world(){return world},get quality(){return quality},
  x(f){return W*(.06+.88*f)},y(f){return H*((W<740&&W<H?max(.215,150/H):.215)+((H<570?.64:.68)-(W<740&&W<H?max(.215,150/H):.215))*f)},
  equip(i){spell=i;syncSpells()},
  allow(ids){enabled=[...ids];syncSpells()},
  hint(s){if(story!==s){story=s;$('hint').textContent=s;canvas.setAttribute('aria-label',s)}},
  status(s){if(goal!==s){goal=s;$('status').hidden=!s;$('progress').textContent=s}},
  fold(v){foldTo=clamp(v)},reverse(v){reverse=v?Infinity:0},
  action(s,fn){onAction=fn;actionText=s;$('extra').hidden=!s;$('extra').textContent=s},
  win(s){
    if(chapter<0||chapter>5||menuType||reward)return;
    stars|=1<<chapter;try{localStorage.setItem('veilwalker-arcane-rifts.cleared',String(stars))}catch{}
    reward=s||'此境已平定';audio.play('win');showMenu('chapterWin')
  },
  objects(){showMenu('objects')},changeWorld(i){world=i;audio.world(i);flash=.47;audio.play('travel')}
};
function leaveQuest(){
  quest?.cancel?.();resetInput();quest=null;chapter=-1;reward=goal=story=actionText='';onAction=null;
  document.body.classList.remove('hunting','sandbox');canvas.style.cursor='crosshair';$('health').replaceChildren();
}
function playChapter(i){
  if(menuType)closeMenu();leaveQuest();trial=null;enter(i===6?world:Math.floor(i/2));
  chapter=i;enabled=i===6?[0,1,2,3,4,5]:[0,1,2,3];
  document.body.classList.add('hunting');document.body.classList.toggle('sandbox',i===6);
  sessionStart=now;quest=window.Adventures[i](G);
  audio.play('start');updateUI();canvas.focus({preventScroll:true});
}
function home(){
  if(menuType)closeMenu();leaveQuest();trial=null;enter(0,true);canvas.focus({preventScroll:true})
}
function showChapters(act){
  const count=chapters.slice(0,6).filter((_,i)=>stars&(1<<i)).length;
  $('info').innerHTML='<p>已通关 '+count+' / 6　·　可任选一关开始</p><div id="chapters"></div>';
  names.forEach((name,j)=>{
    const group=document.createElement('section');group.className='territory';group.style.setProperty('--photo','url('+mapFiles[j]+'.webp)');
    group.innerHTML='<h3>'+name+'</h3>';
    for(let i=2*j;i<2*j+2;i++){
      const b=document.createElement('button'),done=stars&(1<<i);
      b.className=done?'done':'';
      b.innerHTML='<b>'+(done?'✓':'0'+(i+1))+'</b><span>'+chapters[i][0]+'<small>'+chapters[i][1]+(done?' · 已通关':'')+'</small></span>';
      b.onclick=()=>{chosen=i;showMenu('brief')};group.append(b)
    }
    $('chapters').append(group)
  });
  act('自由施法',()=>playChapter(6));act('秘法试炼',()=>showMenu('start'));
  if(chapter!==-1)act('返回长桥',home,true)
}
function chapterInfo(i){
  return '<img class="splash" alt="" src="'+mapFiles[Math.floor(i/2)]+'.webp"><p class="flavor">'+names[Math.floor(i/2)]+'　·　'+chapters[i][1]+'</p><p>'+chapters[i][2]+'</p>'
}
function showObjects(act){
  $('info').innerHTML='<p>选择物件，再轻点画面放置。</p><div class="summons"></div><p>切换场景会保留场上物件</p><div class="worlds"></div>';
  ['星火','紫晶','铜钟','浮石'].forEach((name,i)=>{
    const b=document.createElement('button');
    b.innerHTML=(i===2?'<img class="mini" alt="" src="bell.webp">':svg(['starbolt','mirrorIcon','','gravity'][i]).replace('<svg','<svg class="mini"'))+name;
    b.onclick=()=>{closeMenu();quest.place(i)};$('menu').querySelector('.summons').append(b)
  });
  names.forEach((name,i)=>{
    const b=document.createElement('button');b.textContent=name;b.style.setProperty('--photo','url('+mapFiles[i]+'.webp)');
    b.className=world===i?'active':'';
    b.onclick=()=>{closeMenu();G.changeWorld(i);quest.refresh()};$('menu').querySelector('.worlds').append(b)
  });
  act('召唤星群',()=>{closeMenu();quest.storm()});
  act('清空场地',()=>{closeMenu();quest.clear()},true)
}

function updateUI(){
  if(chapter>=0){updateQuest();return}
  $('extra').hidden=!!trial;
  if(!trial)$('extra').innerHTML=svg('freeIcon')+'<span>自由施法</span>';
  syncSpells();
  $('place').textContent=trial?'第'+['一','二','三'][trial.level]+'境'+(W<740?'':' · '+names[world]):names[world];
  $('trial').querySelector('span').textContent=trial?'退出试炼':'秘境冒险';
  $('status').hidden=!trial;
  if(trial){
    $('health').innerHTML=[0,1,2].map(i=>'<b class="'+(i<trial.hp?'live':'')+'"></b>').join('');
    $('health').setAttribute('aria-label','剩余生命 '+trial.hp);
    $('progress').textContent='击碎 '+trial.done+' / '+trial.goal;
  }
  for(let i=0;i<4;i++){
    slots[i].setAttribute('aria-pressed',spell===i);
    slots[i].disabled=!!(trial&&(trial.between?i!==0:i===0))
  }
  let msg=[];
  if(!spell){
    msg=door?['点击传送门穿越','按住画圈重新开门']:['按住画圈','或轻点画面开门'];
    if(trial?.between)msg=['点击传送门','前往'+names[world+1]];
  }
  if(spell===1)msg=trial?['移动法盾挡住紫晶','点击紫晶也可击碎']:['拖动法盾','点击释放冲击波'];
  if(spell===2)msg=trial?['空间折叠中','粉碎视野内的紫晶']:['拖动扭转空间',foldTo?'点击复原':'点击折叠'];
  if(spell===3)msg=trial?['紫晶倒退','恢复一点生命']:['按住倒转时间','松开恢复流动'];
  if(pointer!==null&&!spell&&!trial&&drag.length>4)msg=['画出一个圆圈','松开施法'];
  $('hint').innerHTML=(coarse()?'':mouse)+msg.join('<i></i>');
  canvas.setAttribute('aria-label',msg.join('，'));
}
function toast(s,t=1.55){$('notice').textContent=s;$('notice').classList.add('show');toastEnd=now+t}
function hideToast(){$('notice').classList.remove('show');toastEnd=0}
function center(){target={x:W/2,y:homeY};aim={...target}}
function resize(){
  const oldW=W,oldH=H;
  W=innerWidth;H=innerHeight;U=min(W,H);D=min(devicePixelRatio||1,2,Math.sqrt(2600000/(W*H)));
  canvas.width=Math.round(W*D);canvas.height=Math.round(H*D);g.setTransform(D,0,0,D,0,0);
  homeY=H*(W/H<.85?.434:H<570?.405:.427);
  rad=min(W*.34,H*(H<570?.216:.237));
  if(oldW){
    if(pointer!==null)quest?.cancel?.();
    if(door){door.r=rad*door.scale;door.x=clamp(door.x*W/oldW,door.r*1.04,W-door.r*1.04);door.y=clamp(door.y*H/oldH,door.r+.06*H,H*.74-door.r*.74)}

    drag=[];pointer=null;if(reverse===Infinity)reverse=0;audio.hold(null);sparks=[];rings=[]
  }
  center();updateUI()
}
function resetInput(){audio.hold(null);pointer=null;drag=[]}
function enter(worldId,start=false){
  world=worldId;audio.world(world);resetInput();center();pan={x:0,y:0};
  spell=0;fold=foldTo=reverse=shield=timeLight=hit=punch=0;
  door=start?{x:W*.5,y:homeY,r:rad,born:now-3,scale:1}:null;walk=null;
  rings=[];sparks=[];hideToast();$('hud').classList.remove('hidden');updateUI();
}
function openDoor(x,y,scale=1){
  let r=rad*scale;
  door={x:clamp(x,r*1.05,W-r*1.05),y:clamp(y,max(.16*H,r+.06*H),H*.73-r*.73),r,born:now,scale};
  audio.play('open');punch=.75;
  burst(door.x,door.y,95,0);updateUI()
}
function walkThrough(){
  if(!door||walk)return;
  resetInput();canvas.style.cursor='default';audio.play('travel');walk={real:performance.now()};$('hud').classList.add('hidden');hideToast();
}
function burst(x,y,n=65,type=0){
  for(let i=0;i<n;i++){
    const a=rand(0,tau),s=U*rand(.04,.72),life=rand(.23,1);
    sparks.push({x,y,vx:cos(a)*s,vy:sin(a)*s,life,ttl:life,type,size:rand(.65,2.7)})
  }
  if(sparks.length>950)sparks.splice(0,sparks.length-950)
}
function wave(x,y,type=0,s=1){rings.push({x,y,type,s,t:now})}
function releasePower(){
  punch=1;wave(aim.x,aim.y);burst(aim.x,aim.y,85);audio.play('block',aim.x/W*2-1);
  if(trial)for(const c of trial.objects)if(hypot(c.x-aim.x,c.y-aim.y)<U*.29)explode(c)
}
function switchSpell(id){
  if(!ready||walk||menuType||slots[id].disabled||slots[id].hidden)return;
  if(quest){
    if(pointer!==null)quest.cancel?.();resetInput();hideToast();
    G.equip(id);audio.play('select');punch=.52;quest.select?.(id);return
  }
  if(trial?.between&&id===0){walkThrough();return}
  if(trial&&id>=2&&trial.cool[id]>now){toast('法术冷却中',.8);return}
  resetInput();hideToast();
  const same=id===spell;spell=id;door=null;reverse=0;foldTo=0;punch=.65;
  audio.play('select');center();
  if(id===0)openDoor(W*.5,homeY);
  if(id===1){
    audio.play('shield');if(same)releasePower();else wave(aim.x,aim.y,0,.7)
  }
  if(id===2){
    foldTo=1;audio.play('fold');wave(W*.5,homeY,2,1.65);
    if(trial){trial.cool[2]=now+7;trial.until=now+1.65;for(let c of trial.objects)explode(c)}
  }
  if(id===3){
    audio.play('rewind');reverse=now+(trial?2.1:3.3);wave(aim.x,aim.y,1);
    if(trial){
      trial.cool[3]=now+9;trial.until=reverse;
      if(trial.hp<3){trial.hp++;toast('生命 +1',1)}
    }
  }
  if(trial&&id===1)trial.until=0;canvas.style.cursor=spell===1?'none':'crosshair';
  updateUI()
}
function onDown(e){
  if(e.button!==0||!e.isPrimary||!ready||walk||menuType||pointer!==null)return;
  e.preventDefault();pointer=e.pointerId;canvas.setPointerCapture(pointer);
  const x=e.clientX,y=e.clientY;target={x,y};drag=[{x,y,t:now}];
  if(quest){quest.down?.(x,y);return}
  if(!spell&&!trial){audio.hold('draw');burst(x,y,12)}
  if(spell===1){
    aim={x,y};audio.hold('shield');releasePower()
  }
  if(spell===3&&!trial){reverse=Infinity;audio.play('rewind');wave(x,y,1);burst(x,y,45,1)}
}
function onMove(e){
  if(!e.isPrimary||!ready||walk||menuType)return;
  const x=e.clientX,y=e.clientY;
  if(e.pointerType==='mouse'||pointer===e.pointerId)target={x,y};
  if(quest){
    if(pointer!==null&&e.pointerId!==pointer)return;
    if(pointer!==null&&drag.length){
      const q=drag[drag.length-1];
      if(hypot(x-q.x,y-q.y)>=1.4){drag.push({x,y,t:now});if(drag.length>500)drag.splice(1,1)}
    }
    quest.move?.(x,y);return
  }
  const inDoor=door&&hypot(x-door.x,y-door.y)<=door.r;
  canvas.style.cursor=inDoor?'pointer':spell===1?'none':'crosshair';
  if(e.pointerId!==pointer||!drag.length)return;
  const l=drag[drag.length-1];
  if(hypot(l.x-x,l.y-y)<2)return;
  drag.push({x,y,t:now});
  if(!spell&&!trial){
    burst(x,y,3);if(drag.length===5)updateUI();
    if(drag.length%9===0)audio.play('draw',x/W*2-1)
  }
  if(spell===2&&!trial&&drag.length>4&&!foldTo){foldTo=1;audio.play('fold');updateUI()}
}
function onUp(e){
  if(pointer!==e.pointerId)return;
  const x=e.clientX,y=e.clientY,points=drag;
  if(quest){target={x,y};quest.up?.(x,y);resetInput();return}
  resetInput();
  if(walk||menuType||!points.length)return;
  const v=points[0];
  let minx=v.x,maxx=v.x,miny=v.y,maxy=v.y,length=0;
  for(let i=1;i<points.length;i++){const p=points[i];minx=min(p.x,minx);maxx=max(maxx,p.x);miny=min(p.y,miny);maxy=max(maxy,p.y);length+=hypot(p.x-points[i-1].x,p.y-points[i-1].y)}
  if(spell===0){
    if(trial&&(!door||now-door.born<.32))return;
    if(door&&(length<24||trial)&&hypot(x-door.x,y-door.y)<door.r*1.08)walkThrough();
    else if(!trial){
      if(length<24)openDoor(x,y);
      else{
        const a=maxx-minx,b=maxy-miny,l=max(a,b),end=hypot(v.x-x,v.y-y);
        if(l>U*.08&&min(a,b)>l*.37&&length>l*1.95&&end<l*.86){
          openDoor((maxx+minx)/2,(maxy+miny)/2,clamp((a+b)/4/rad,.65,1.16))
        }else{toast('让起点和终点靠近一些');burst(x,y,22)}
      }
    }else toast('点击门内的风景穿越')
  }
  if(spell===2&&!trial&&length<24){foldTo=1-foldTo;audio.play('fold');wave(x,y,2);burst(x,y,75,2)}
  if(spell===3&&!trial)reverse=now+(now-v.t<.22?2.2:.15);
  updateUI()
}
canvas.addEventListener('pointerdown',onDown);canvas.addEventListener('pointermove',onMove);canvas.addEventListener('pointerup',onUp);
canvas.addEventListener('pointercancel',()=>{quest?.cancel?.();if(reverse===Infinity)reverse=0;resetInput();updateUI()});
canvas.oncontextmenu=e=>e.preventDefault();
window.addEventListener('pointerdown',()=>audio.unlock(),{capture:true});
function trialStart(){
  leaveQuest();
  trial={hp:3,total:0};nextWave(0)
}
function nextWave(i){
  enter(i);
  Object.assign(trial,{level:i,goal:[4,6,8][i],done:0,objects:[],next:now+1.2,between:false,cool:[0,0,0,0],until:0,spawned:0});
  spell=1;audio.play('start');toast(['第一境 · 倒悬之城','第二境 · 云巅古寺','第三境 · 星海遗迹'][i],1.5);updateUI()
}
function explode(c){
  if(c.dead)return;
  c.dead=true;burst(c.x,c.y,65,3);wave(c.x,c.y,3,.48);audio.play('crystal',c.x/W*2-1);trial.done++;trial.total++;updateUI()
}
function trialTick(dt){
  const a=trial;
  if(!a||a.between||walk)return;
  if(a.until&&now>=a.until){a.until=0;foldTo=0;reverse=0;spell=1;updateUI()}
  if(a.done>=a.goal){
    if(a.level===2){audio.play('win');showMenu('win');return}
    audio.play('win');a.between=true;spell=0;reverse=0;foldTo=0;a.objects=[];openDoor(W/2,homeY);toast('此境已守住',1.6);updateUI();return
  }
  if(now>=a.next&&a.spawned<a.goal&&spell!==3){
    const idx=a.spawned++,side=(idx%2?-1:1);
    a.objects.push({ax:rand(.11,.33)*side,ay:rand(-.17,.185),p:0,phase:rand(0,tau),x:W*.5,y:homeY,dead:false});
    a.next=now+[1.65,1.25,.98][a.level]
  }
  for(let c of a.objects){
    if(c.dead)continue;
    c.p=max(0,c.p+dt*(spell===3?-1.25:1)/[4.4,3.7,3.15][a.level]);
    const k=c.p;
    c.x=W*.5+W*c.ax*(.54+.46*k)+sin(k*4+c.phase)*U*.044;
    c.y=homeY+H*c.ay*(.64+.36*k)+cos(k*4+c.phase)*U*.045;
    c.r=U*(.022+.041*k*k);
    if(spell===2||(spell===1&&hypot(c.x-aim.x,c.y-aim.y)<U*.143+c.r&&k>.08)){explode(c);continue}
    if(k>=1){
      c.dead=true;a.hp--;a.spawned--;hit=1;audio.play('hit');burst(c.x,c.y,80,3);
      if(a.hp<=0){updateUI();audio.play('fail');showMenu('fail');return}
      toast(a.cool[3]<now?'失去一点生命 · 可施放时间回溯':'失去一点生命',1.5);updateUI()
    }
  }
  a.objects=a.objects.filter(c=>!c.dead);
}
function drawObjects(){
  if(!trial)return;
  for(const c of trial.objects){
    if(c.dead)continue;
    if(c.p<.15)glow(g,c.x,c.y,c.r*6,'#e886ff',.4);
    crystal(g,c.x,c.y,c.r,now+c.phase,c.p)
  }
}
function drawBackdrop(dt){
  const im=plates[world],sc=max(W/im.width,H/im.height)*1.04;
  const w=im.width*sc,h=im.height*sc,dx=-W*.013*pan.x,dy=-H*.009*pan.y+1.3*sin(env*.63);
  g.drawImage(im,(W-w)*.5+dx,(H-h)*.5+dy,w,h);
  g.fillStyle=['#06112b25','#35181914','#0e092215'][world];g.fillRect(0,0,W,H);
  if(fold>.003){
    window.MirrorSpace.draw(g,im,W,H,smooth(fold),env,aim.x,aim.y);
    g.save();g.globalAlpha=smooth(fold)*.84;
    for(let d of debris){
      let a=env*d[3]+d[0],r=d[1]*(1.15+cos(env+d[0])*.1);
      shard(g,W*.5+cos(a)*r*W,H*.47+sin(a)*r*H,d[2]*U,env,d[0])
    }
    g.restore()
  }
  if(timeLight>.01){
    g.fillStyle='rgba(1,76,76,'+timeLight*.32+')';g.fillRect(0,0,W,H);
    glow(g,aim.x,aim.y,U*.7,'#08eb92',.22*timeLight);
  }
  g.save();g.globalCompositeOperation='lighter';
  for(let i=0;i<floaties.length;i++){
    const f=floaties[i],z=f.z,v=env*(world===0?.265:world===1?.04:-.016)*z;
    let x=((f.x+.14*v+.035*sin(env*z*.5+i))%1+1)%1*W+dx*z,y=((f.y+v)%1+1)%1*H+dy*z;
    if(world===0&&i<120){
      g.lineWidth=.7*z;g.strokeStyle='rgba(159,204,255,'+(.06*z)+')';line(g,x,y,x+z*1.3,y+z*8);
    }else if(world===1&&i<56){
      g.save();g.globalCompositeOperation='source-over';g.translate(x,y);g.rotate(i+env*z);g.scale(z*3,z*(2+sin(env+i)*1.6));g.fillStyle=i%2?'#de5015cf':'#ed9623dd';path(g,[[-2,0],[0,-1],[1.7,-.3],[0,1]],true);g.restore()
    }else if(i>116||world===2){
      g.globalAlpha=(.6+.4*sin(env*f.z*2+i))*.78;g.fillStyle=world===2?'#a5b3ff':'#ff9c3b';g.fillRect(x,y,z*1.36,z*.89)
    }
  }
  g.restore()
}
function drawHands(){
  const im=plates[3],ar=W/H;
  const w=ar<.9?min(W*1.63,H*1.38):min(W*.94,H*1.55),h=w*im.height/im.width;
  const edge=(W-w)*(ar<.9?.4:.07),bob=sin(now*1.6)*H*.005,shift=pan.x*U*.019;
  const travel=walk?smooth((performance.now()-walk.real)/525):0;
  const drop=travel*H*.7+(chapter===6?H*.08:quest?H*.235:0);
  const visible=ar<.9?min(h*.932,H*.48):min(h*.825,H*.617);
  const y=H-visible+drop+pan.y*U*.017-punch*U*.023;
  const rX=W-w*.5-edge+shift,rY=y+bob+H*.018-shield*U*.018;
  const lX=edge+shift*.83,lY=y-bob-H*(ar<.9?.014:.018)-timeLight*U*.022;
  const col=timeLight>.26?'#38ff91':fold>.25?'#6ecbff':'#ff7c0a';
  if(ar>.92&&travel<.95){
    glow(g,lX+w*.23,lY+h*.46,U*.125,col,.22+punch*.33);
    glow(g,rX+w*.207,rY+h*.277,U*.14,col,.21+punch*.33)
  }
  g.drawImage(im,0,0,im.width*.5,im.height,lX,max(lY,H-h*.99),w*.5,h);
  g.drawImage(im,im.width*.5,0,im.width*.5,im.height,rX,max(rY,H-h*.99),w*.5,h);
  if(door||shield>.1||timeLight>.1||fold>.1){
    const v=travel>0?0:.18+punch*.65;
    if(punch>.22 && !walk && !trial){
      const color=spell===3?1:spell===2?2:0;
      burst(lX+w*.245,lY+h*.427,3,color);
      burst(rX+w*.18,rY+h*.22,3,color)
    }
    glow(g,lX+.211*w,lY+.535*h,U*.13,col,v);
    glow(g,rX+.197*w,rY+.334*h,U*.085,col,v*1.36)
  }
}
function drawEffects(dt){
  g.save();g.globalCompositeOperation='lighter';
  const colors=['#ff850a','#29ff96','#6ccfff','#e084ff'],cores=['#ffd177','#ceffec','#dcf9ff','#ffe0ff'];
  const speed=reverse>now?-1.07:1;
  for(let p of sparks){
    p.life-=dt;if(p.life<=0)continue;
    const k=p.life/p.ttl;
    p.vy+=U*dt*.68*speed;p.x+=p.vx*dt*speed;p.y+=p.vy*dt*speed;
    g.globalAlpha=clamp(k*1.3);g.strokeStyle=colors[p.type];g.lineWidth=p.size;
    line(g,p.x,p.y,p.x-p.vx*.025,p.y-p.vy*.025);
    g.fillStyle=cores[p.type];g.fillRect(p.x,p.y,p.size,p.size)
  }
  sparks=sparks.filter(p=>p.life>0);
  for(const p of rings){
    const a=clamp((now-p.t)/.76),r=U*(1-(1-a)**2)*.55*p.s;
    g.save();g.translate(p.x,p.y);g.strokeStyle=colors[p.type];
    g.globalAlpha=.8*(1-a);g.lineWidth=2.4;circle(g,r);circle(g,r*.92);
    g.globalAlpha=.13*(1-a);g.lineWidth=29;circle(g,r*.95);g.restore()
  }
  rings=rings.filter(p=>now-p.t<.76);
  if(!spell&&drag.length&&!trial&&chapter<0){
    for(let i=1;i<drag.length;i++){
      const a=drag[i-1],b=drag[i];
      g.globalAlpha=clamp(1-(now-b.t)*.34,.25,1);g.lineWidth=2.5;g.strokeStyle='#ffbb3b';line(g,a.x,a.y,b.x,b.y);
      g.lineWidth=11;g.globalAlpha*=.25;g.strokeStyle='#ff7000';line(g,a.x,a.y,b.x,b.y)
    }
    glow(g,target.x,target.y,U*.1,'#ff740a',.76)
  }
  g.restore()
}
function frame(t){
  const raw=(t-prev)*.001;prev=t;
  if(!ready||menuType||document.hidden){requestAnimationFrame(frame);return}
  const dt=min(.105,max(.001,raw));now+=dt;
  frameCost=frameCost*.96+min(.18,raw)*.04;quality=frameCost>.039?.62:1;
  env+=dt*(reverse>now?-2:1);
  if(toastEnd&&now>toastEnd)hideToast();
  const chase=1-Math.exp(-dt*14);
  aim.x=lerp(aim.x,target.x,chase);aim.y=lerp(aim.y,target.y,chase);
  pan.x=lerp(pan.x,(target.x/W-.5)*2,chase*.31);pan.y=lerp(pan.y,(target.y/H-.5)*2,chase*.31);
  fold+=clamp(foldTo-fold,-1.48*dt,1.17*dt);shield=lerp(shield,+(!quest&&spell===1),chase*.8);
  timeLight=lerp(timeLight,+(!quest&&spell===3),chase*.69);hit=max(0,hit-dt*1.9);flash=max(0,flash-dt*1.72);punch*=Math.exp(-dt*5.9);
  trialTick(dt);quest?.update?.(dt);
  for(let i=2;i<4;i++){
    let cd=trial&&!trial.between?max(0,Math.ceil(trial.cool[i]-now)):0,n=slots[i].querySelector('.cool');
    if(n.textContent!==(cd?String(cd):''))n.textContent=cd||''
  }
  if(walk&&t-walk.real>=850){
    if(trial)nextWave(world+1);else enter((world+1)%3);
    flash=.86;canvas.style.cursor='crosshair'
  }
  g.save();if(hit>.07)g.translate(rand(-6,6)*hit,rand(-5,5)*hit);
  drawBackdrop(dt);
  if(quest){
    g.fillStyle=chapter===6?'#030b1a30':'#02081768';g.fillRect(0,0,W,H);
    if(reverse>now){g.fillStyle='#009a722c';g.fillRect(0,0,W,H)}
  }
  if(door){
    let k=walk?1:smooth((now-door.born)/.53),z=walk?clamp((t-walk.real)/850):0;
    const move=smooth(z*1.3),x=lerp(door.x,W*.5,move),y=lerp(door.y,H*.5,move);
    const r=lerp(door.r*(1+.004*sin(3*now)),hypot(W,H)*.64,z**2.8);
    gate(g,plates[(world+1)%3],x,y,r,now,k,z,pan.x,pan.y,quality);
    if(z>.58){g.fillStyle='rgba(255,223,163,'+smooth((z-.58)/.46)*.88+')';g.fillRect(0,0,W,H)}
  }
  if(shield>.01){
    const r=U*(trial?.153:.235)*smooth(shield)*(1+.028*sin(now*2.8)+punch*.18);
    seal(g,aim.x,aim.y,r,now,false,pan.x,shield);spray(g,aim.x,aim.y,r,now*.72,.65*shield,0,quality*.34)
  }
  if(timeLight>.01){
    const r=U*.253*smooth(timeLight);
    seal(g,aim.x,aim.y,r,-env,true,pan.x,timeLight);
    spray(g,aim.x,aim.y,r,env*.57,timeLight*.76,1,.33*quality);
    if(reverse>now){
      g.save();g.translate(aim.x,aim.y);g.globalCompositeOperation='lighter';
      for(let i=0;i<8;i++){let a=((env*.48+i*.125)%1+1)%1;g.globalAlpha=(1-a)*.57;g.strokeStyle='#34ffa8';g.lineWidth=1.4;circle(g,r*(1+a*2.25))}
      g.restore()
    }
  }
  drawHands();drawObjects();
  if(quest){g.save();quest.draw?.();g.restore()}
  drawEffects(dt);g.restore();
  if(flash){g.fillStyle='rgba(255,229,187,'+flash+')';g.fillRect(0,0,W,H)}
  if(hit>0){let a=g.createRadialGradient(W*.5,H*.5,H*.16,W*.5,H*.5,hypot(W,H)*.53);a.addColorStop(0,"#ff140000");a.addColorStop(1,'rgba(242,12,62,'+hit*.93+')');g.fillStyle=a;g.fillRect(0,0,W,H)}
  requestAnimationFrame(frame)
}
function showMenu(which){
  if(!ready||walk)return;
  if(!menuType)resumeFocus=document.activeElement;
  const titles={chapters:'秘境冒险',objects:'召唤物件',brief:chapters[chosen][0],chapterWin:'秘境已通关',help:'法术手册',pause:'游戏暂停',start:'秘法试炼',exit:'退出试炼',win:'三境已平定',fail:'法盾破碎'};
  if(which==='help')helpFrom=menuType;
  if(pointer!==null)quest?.cancel?.();
  $('menu').dataset.view=which;
  resetInput();if(reverse===Infinity)reverse=0;
  menuType=which;
  if(which==='win'||which==='fail'||which==='chapterWin')setTimeout(()=>{if(menuType===which)audio.pause(true)},1500);else audio.pause(true);
  $('menuTitle').textContent=titles[which];$('actions').replaceChildren();$('info').replaceChildren();
  $('dismiss').hidden=['win','fail','chapterWin'].includes(which);
  const act=(label,fn,minor=false)=>{
    const b=document.createElement('button');b.textContent=label;b.className=minor?'minor':'goldbtn';b.onclick=fn;$('actions').appendChild(b)
  };
  const docs=chapter===6?[
    '点两处或画两个圈开一对门。物件能从另一头飞出。再点一次重设入口。',
    '轻按推开周围物件，按住让法盾跟手移动，能反弹星火或敲钟。',
    '点一下折起场景，拖动选择重力方向。换法术后折叠仍在，再点一次复原。',
    '按住倒放最近八秒。松手从这一刻继续，碎掉的紫晶也能恢复。',
    '轻点发射一团星火，或拖动选择方向，松手射出。试试击碎紫晶或敲响铜钟。',
    '按住吸引物件，移动手指让它们跟随。向外一甩再松手，物件就会飞出去。'
  ]:[
    '按住画圈或轻点画面开门。点击门内的风景，依次穿越三处秘境。',
    '移动鼠标或用手指拖动法盾。点击画面放出冲击波，击碎附近的紫晶。',
    '拖动改变空间的折叠方向，轻点复原。试炼中会击碎场上所有紫晶，冷却 7 秒。',
    '按住让雨滴和落叶倒飞，松开恢复。试炼中让紫晶倒退并恢复一点生命，冷却 9 秒。'
  ];
  const back=()=>helpFrom?showMenu(helpFrom):closeMenu();
  const start=()=>{closeMenu();trialStart()};
  const quit=home;
  switch(which){
    case 'chapters':showChapters(act);break;
    case 'brief':
      $('info').innerHTML=chapterInfo(chosen);
      act('进入秘境',()=>playChapter(chosen));act('选择其他关卡',()=>showMenu('chapters'),true);break;
    case 'objects':showObjects(act);break;
    case 'chapterWin':
      $('menuTitle').textContent=chapters[chapter][0]+' · 已通关';
      $('info').innerHTML='<p></p><p class="flavor">已通关 '+Array.from({length:6},(_,i)=>stars>>i&1).reduce((a,b)=>a+b,0)+' / 6</p>';
      $('info').firstElementChild.textContent=reward;
      if(chapter<5)act('下一关 · '+chapters[chapter+1][0],()=>{chosen=chapter+1;showMenu('brief')});
      else act('自由施法',()=>playChapter(6));
      act('再玩一次',()=>playChapter(chapter),true);act('选择关卡',()=>showMenu('chapters'),true);break;
    case 'help':
      if(chapter>=0&&chapter<6){
        $('menuTitle').textContent=chapters[chapter][0];
        $('info').innerHTML=chapterInfo(chapter);
        act('返回',back);act('重新开始',()=>playChapter(chapter),true);break
      }
      $('info').innerHTML='<ul>'+docs.map((d,i)=>'<li>'+svg(icons[i])+'<div><span>'+(coarse()?'':(i+1)+'　')+words[i]+'</span>'+d+'</div></li>').join('')+'</ul>'+(coarse()?'':'<p>数字键 1–'+docs.length+' 切换法术，Esc 暂停。</p>');
      act('返回',back);break;
    case 'pause':
      $('info').innerHTML='<p>'+names[world]+' · '+(chapter>=0?chapters[chapter][0]:trial?'秘法试炼':'自由探索')+'</p>';
      act('继续游戏',closeMenu);act('法术手册',()=>showMenu('help'),true);
      if(trial)act('重新试炼',start,true);
      else{
        if(chapter>=0&&chapter<6)act('重新开始',()=>playChapter(chapter),true);
        act('秘境冒险',()=>showMenu('chapters'),true);
        if(chapter!==6)act('自由施法',()=>playChapter(6),true);
        if(!quest)act('秘法试炼',()=>showMenu('start'),true);
        act('回到起点',quit,true)
      }break;
    case 'start':
      $('info').innerHTML='<p>守住三处秘境，击碎 <strong>18 枚紫晶</strong>。</p><p>移动法盾挡住紫晶，或直接点击击碎。漏掉一枚会失去一点生命。</p><p><strong>镜像空间</strong>能击碎场上所有紫晶。<br><strong>时间回溯</strong>能让紫晶倒退，恢复一点生命。</p><p>每守住一境，点击传送门前往下一境。</p>';
      act('开始试炼',start);act('选择其他玩法',()=>showMenu('chapters'),true);break;
    case 'exit':
      $('info').innerHTML='<p>退出后，本次试炼进度将清空。</p>';act('继续试炼',closeMenu);act('返回长桥',quit,true);break;
    case 'win': case 'fail':
      $('info').innerHTML='<p>'+(which==='win'?'你守住了三处秘境。':'生命已耗尽，试炼止于'+names[world]+'。')+'</p><p>击碎 <strong>'+trial.total+' / 18</strong> 枚紫晶</p>';
      act('再试一次',start);act('返回长桥',quit,true);break;
  }
  if(!$('menu').open)$('menu').showModal();
  $('menu').scrollTop=0;(which==='chapters'?$('chapters').querySelector('button'):which==='objects'?$('info').querySelector('button'):$('actions').firstElementChild).focus({preventScroll:true})
}
function closeMenu(){
  menuType='';$('menu').close();audio.pause(false);prev=performance.now();if(resumeFocus?.focus)resumeFocus.focus({preventScroll:true});updateUI()
}
function dismiss(){
  if(menuType==='win'||menuType==='fail'||menuType==='chapterWin')return;
  if(menuType==='brief'||menuType==='start'){showMenu('chapters');return}
  if(menuType==='chapters'&&reward){home();return}
  if(menuType==='help'&&helpFrom){showMenu(helpFrom);return}
  closeMenu()
}
$('dismiss').onclick=dismiss;$('menu').oncancel=e=>{e.preventDefault();dismiss()};
$('menu').onclick=e=>{if(e.target===$('menu'))dismiss()};
$('trial').onclick=()=>chapter===6?home():showMenu(trial?'exit':'chapters');
$('extra').onclick=()=>{if(chapter>=0){if(onAction&&!menuType)onAction()}else if(!trial&&ready&&!walk)playChapter(6)};
$('pauseGame').onclick=()=>showMenu('pause');$('help').onclick=()=>showMenu('help');
function toggleAudio(){
  muted=!muted;audio.mute(muted);$('sound').innerHTML=svg(muted?'muted':'speaker');
  $('sound').setAttribute('aria-label',$('sound').title=muted?'开启声音':'关闭声音');
  if(!muted)audio.play('select');
}
$('sound').onclick=toggleAudio;
async function fullscreen(){
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('当前窗口不支持全屏')}
}
$('full').onclick=fullscreen;
if(!document.fullscreenEnabled)$('full').hidden=true;
document.addEventListener('fullscreenchange',()=>{
  const fs=!!document.fullscreenElement;$('full').innerHTML=svg(fs?'compress':'expand');$('full').setAttribute('aria-label',$('full').title=fs?'退出全屏':'全屏')
});
document.addEventListener('keydown',e=>{
  if(!ready||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
  audio.unlock();
  if(walk||menuType)return;
  if(e.key==='Escape'||e.code==='KeyP'){e.preventDefault();showMenu('pause')}
  else if(/^[1-6]$/.test(e.key)){switchSpell(+e.key-1)}
  else if(e.code==='KeyH')showMenu('help');
  else if(e.code==='KeyM')toggleAudio();
  else if(e.code==='KeyF'&&document.fullscreenEnabled)fullscreen();
  else if(e.code==='Space'&&e.target.tagName!=='BUTTON'&&!quest){
    e.preventDefault();
    if(!spell&&door)walkThrough();else if(spell===1)releasePower();else switchSpell(spell)
  }
});
window.addEventListener('resize',resize);
document.addEventListener('visibilitychange',()=>{
  prev=performance.now();
  if(document.hidden&&(quest||trial)&&!menuType&&!walk)showMenu('pause');
  audio.pause(document.hidden||!!menuType)
});
async function start(){
  resize();
  try{await Promise.all([...plates,...Object.values(assets)].map(i=>i.decode()))}
  catch{$('entrance').querySelector('span').textContent='场景加载失败';const b=document.createElement('button');b.textContent='点击重试';b.className='goldbtn';b.onclick=()=>location.reload();$('entrance').appendChild(b);return}
  for(let i=0;i<210;i++)floaties.push({x:rand(),y:rand(),z:rand(.49,1.95)});
  for(let i=0;i<48;i++)debris.push([rand(0,tau),rand(.15,.56),rand(.012,.065),rand(-.31,.24)]);
  enter(0,true);ready=true;prev=performance.now();requestAnimationFrame(frame);
  $('entrance').style.opacity=0;$('entrance').style.pointerEvents='none';setTimeout(()=>$('entrance').remove(),600)
}
start();
})();
