const $=s=>document.querySelector(s);
export function controls(audio,home,activate,timeOfDay){
const album=$('#album'),page=$('#pages');
const journal={
 pine:['松风','轻触老松的枝叶','松枝轻颤，惊起一行白鹭'],
 heron:['鹭影','寻找歇脚的白鹭','白鹭贴水，锦鲤闻声而来'],
 pond:['游鳞','点一点开阔的水面','水波散去，锦鲤聚在指尖'],
 lotus:['荷醒','轻触岸边的荷花','一池清芬，花开有声'],
 falls:['飞泉','寻一段落水的清泉','泉落青石，碎作一池银光'],
 bell:['檐铃','轻触亭檐下的灯笼','檐铃声远，亭中灯火可亲']
};
let found=new Set();try{let ids=JSON.parse(localStorage.getItem('songjian-tinglan:scenes:1')||'[]');found=new Set(ids.filter(k=>Object.hasOwn(journal,k)))}catch{}
let toastTimer=0;
function verse(s){
 clearTimeout(toastTimer);$('#verse').textContent=s;$('#verse').classList.add('show');
 toastTimer=setTimeout(()=>$('#verse').classList.remove('show'),3200)
}
function refresh(){
 $('#count').textContent=found.size+' / 6';
 $('#directions').textContent=found.size===6?'六景俱全。轻点笺中景物，再听一次回响。':'轻点下方景名，或回到庭园里自己寻访。';
 for(let k in journal){
  let el=page.querySelector('[data-key="'+k+'"]');
  if(!el){
   el=document.createElement('button');el.dataset.key=k;el.innerHTML='<b></b><small></small>';page.append(el);
   el.onclick=()=>{album.close();home();activate(k)}
  }
  el.classList.toggle('found',found.has(k));el.children[0].textContent=journal[k][0];
  el.children[1].textContent=journal[k][found.has(k)?2:1];
 }
}
function discover(k,quiet=false){
 let fresh=!found.has(k);
 if(fresh){
  found.add(k);refresh();try{localStorage.setItem('songjian-tinglan:scenes:1',JSON.stringify([...found]))}catch{}
  if(found.size===6){verse('六景俱全 · 一亭山水，半日闲');audio.play('complete');return}
 }
 if(!quiet&&(fresh||k!=='pond'))verse(journal[k][2]);
}
refresh();
document.querySelectorAll('[data-time]').forEach((b,i)=>b.onclick=()=>timeOfDay(i));
$('#book').onclick=()=>album.showModal();$('#close').onclick=()=>album.close();
album.onclick=e=>{if(e.target===album){let r=album.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)album.close()}};
function icon(el,id,label){el.querySelector('use').setAttribute('href','#'+id);el.setAttribute('aria-label',label);el.title=label}
$('#sound').onclick=async e=>{
 const b=$('#sound');let on=await audio.toggle();b.setAttribute('aria-pressed',on);icon(b,on?'volume':'muted',on?'关闭环境声':'开启环境声');
 if(on)audio.play('change')
};
function immersive(enable){
 document.body.classList.toggle('immersive',enable);
 icon($('#full'),enable?'restore':'expand',enable?'显示界面':'沉浸观景');
 document.querySelector('.tools').inert=enable;$('#sound').inert=enable;$('#home').inert=enable;
}
$('#full').onclick=()=>immersive(!document.body.classList.contains('immersive'));

 return {journal,discover,album,verse,immersive};
}
