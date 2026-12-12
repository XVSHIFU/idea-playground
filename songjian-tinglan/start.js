const canvas=document.querySelector('#view');
async function start(){
 let context;
 try{context=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'})}catch{}
 if(context)await import('./main.js');
 else await import('./watercolor.js');
}
start().catch(err=>{
 console.error(err);
 let msg=document.querySelector('#load span');if(msg)msg.textContent='载入遇到问题，请刷新重试';
});
