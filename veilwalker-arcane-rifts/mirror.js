/* Octagonal mirror passage. Screen-space ring sizes describe the silhouette;
   vertices sit on receding planes and carry their actual projective depth. */
(() => {
  'use strict';
  const clamp = (v,lo,hi) => Math.max(lo,Math.min(hi,v));
  const TAU=Math.PI*2, da=TAU/8, edge=Math.tan(da*.5);
  let gpu, tried=false;
  const vert = `
    attribute vec3 pos;
    attribute vec2 uv,local;
    attribute vec4 panel;
    varying vec2 vUV, vLocal;
    varying vec4 vPanel;
    void main() {
      gl_Position=vec4(pos.xy*pos.z,0.,pos.z);
      vUV=uv; vLocal=local; vPanel=panel;
    }`;
  const frag = `
    precision mediump float;
    uniform sampler2D scene;
    uniform float pulse;
    varying vec2 vUV, vLocal;
    varying vec4 vPanel;
    void main() {
      vec2 st = vLocal;
      vec2 margin = min(st,1.0-st)*vec2(mix(vPanel.x,vPanel.y,st.y),vPanel.z);
      float d = min(margin.x, margin.y);
      float ridge = 1.0-smoothstep(.28,1.15,d);
      float bevel = 1.0-smoothstep(0.0,5.0,d);
      float flash = max(0.0,cos(pulse + 4.3*st.y-2.7*st.x+vPanel.w));
      flash *= flash; flash *= flash; flash *= flash;
      vec3 light = vec3(.39,.78,1.0);
      vec3 c = texture2D(scene,vUV).rgb;
      float shade = .91+.115*cos(vPanel.w+st.x*.85)+.035*st.y;
      c *= shade*vec3(.9,.995,1.06);
      c += light*(.021+.077*flash);
      c *= 1.-.27*bevel;
      c += (.24+.31*flash)*light*bevel*bevel+(.42+.37*flash)*vec3(.83,.95,1.)*ridge;
      gl_FragColor = vec4(c,1.0);
    }`;
  function init() {
    const el=document.createElement('canvas');
    const gl=el.getContext('webgl',{alpha:true, antialias:false, depth:false, stencil:false, preserveDrawingBuffer:false});
    if (!gl) return null;
    const p=gl.createProgram();
    for (const [type,src] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]) {
      const s=gl.createShader(type);
      gl.shaderSource(s,src); gl.compileShader(s);
      if (!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
      gl.attachShader(p,s); gl.deleteShader(s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    gl.useProgram(p);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    let offset=0;
    for (const [attr,n] of [['pos',3],['uv',2],['local',2],['panel',4]]) {
      const i=gl.getAttribLocation(p,attr);
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i,n,gl.FLOAT,false,44,offset);
      offset+=n*4;
    }
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    el.addEventListener('webglcontextrestored',()=>{gpu=null;tried=false});
    return {gl,el,pulse:gl.getUniformLocation(p,'pulse'),data:new Float32Array(8*4*6*11)};
  }
  // Affine approximation for canvases without WebGL. Draw only the portion
  // of the source image used by each triangle, especially on mobile devices.
  function paintTriangle(ctx,img,a,b,c,iw,ih) {
    const u=a.u*iw,v=a.v*ih;
    const du=(b.u-a.u)*iw, dv=(b.v-a.v)*ih;
    const eu=(c.u-a.u)*iw, ev=(c.v-a.v)*ih;
    const det=du*ev-eu*dv;
    if(Math.abs(det)<.01) return;
    const m=((b.x-a.x)*ev-(c.x-a.x)*dv)/det;
    const n=((b.y-a.y)*ev-(c.y-a.y)*dv)/det;
    const r=((c.x-a.x)*du-(b.x-a.x)*eu)/det;
    const s=((c.y-a.y)*du-(b.y-a.y)*eu)/det;
    const x0=Math.min(u,u+du,u+eu), y0=Math.min(v,v+dv,v+ev);
    const sw=Math.max(u,u+du,u+eu)-x0, sh=Math.max(v,v+dv,v+ev)-y0;
    ctx.save();
    ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.lineTo(c.x,c.y); ctx.closePath(); ctx.clip();
    ctx.transform(m,n,r,s,a.x-m*u-r*v,a.y-n*u-s*v);
    ctx.drawImage(img,x0,y0,sw,sh,x0,y0,sw,sh);
    ctx.restore();
  }
  function render(ctx,img,w,h,k,t,fx,fy,accelerate) {
    const iw=img.naturalWidth||img.width, ih=img.naturalHeight||img.height;
    if (!iw||!ih||!w||!h) return;
    const unit=Math.min(w,h), ax=clamp(Math.sqrt(w/h),1,1.27), ay=clamp(Math.sqrt(h/w),1,1.27);
    const sx=ax*unit, sy=ay*unit;
    const cover=1.04*Math.max(w/iw,h/ih);
    const dx=clamp(fx/w-.5,-.5,.5), dy=clamp(fy/h-.5,-.5,.5);
    const cx=w*(.5+.14*dx*k),cy=h*(.47+.115*dy*k);
    const spin=.22*Math.sin(t*.46)+.13*k+.27*Math.sin(k*Math.PI)+.17*dx*k;
    const reach=Math.hypot(w/sx,h/sy)*.64;
    const inner=.184+.012*Math.cos(t*.89)+.035*dy;
    const a=inner+(reach-inner)*Math.pow(1-k,1.45);
    const heights=[a,a+.28+.029*Math.sin(t*.72),a+.57+.035*Math.cos(t*.57),a+.97,Math.max(reach,a+1.38)];
    const tilt=Math.min(1,.515/a);
    const twist=[0,.195*Math.sin(t*.64+.77)+.10,-.20*Math.sin(t*.47),.12*Math.cos(t*.53),0];
    const depths=[1,.702,.502,.384,.292];
    const source=[Math.min(a,.34),-.472+.028*Math.cos(t*.44),.391,-.435,.375];
    const rings=[];
    let cursor=0;
    if(accelerate) {
      const {gl,el}=gpu;
      const scale=Math.min(1.45,window.devicePixelRatio||1,Math.sqrt(1630000/(w*h)));
      const W=Math.max(1,Math.round(w*scale)), H=Math.max(1,Math.round(h*scale));
      if(el.width!==W || el.height!==H){el.width=W;el.height=H}
      gl.viewport(0,0,W,H);
      gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT);
      if(gpu.image!==img) {
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
        if(gl.getError()!==gl.NO_ERROR) throw Error('Texture unavailable');
        gpu.image=img;
      }
      gl.uniform1f(gpu.pulse,(t*1.42)%TAU);
    }
    // A rotating, expanding stack of hinged frames. Adjacent facets share
    // world corners but look into different reflected regions of the scene.
    for(let j=0;j<5;j++) {
      const ring=[];
      for(let i=0;i<8;i++) {
        const theta=(i-.5)*da+spin+twist[j]*tilt;
        const z=depths[j]*(1+.072*tilt*Math.sin(theta*2+t*.68+j*.41));
        const r=heights[j]*depths[j]/(z*Math.cos(da*.5));
        ring.push({x:cx+sx*r*Math.cos(theta),y:cy+sy*r*Math.sin(theta),z});
      }
      rings.push(ring);
    }
    for(let i=0;i<8;i++) {
      const normal=i*da+spin;
      const c=Math.cos(normal), s=Math.sin(normal);
      function vertex(j,side) {
        const p=rings[j][(i+side)%8], sign=side*2-1;
        const across=(j===0?source[j]:.33+.045*j)*edge*sign;
        const along=source[j];
        const x=j===0?cx+(p.x-cx)*source[0]/a:cx+sx*(along*c-across*s);
        const y=j===0?cy+(p.y-cy)*source[0]/a:cy+sy*(along*s+across*c);
        return {x:p.x,y:p.y,z:p.z,u:clamp(.5+(x-w*.5)/(cover*iw),.0001,.9999),v:clamp(.5+(y-h*.5)/(cover*ih),.0001,.9999)};
      }
      let p=vertex(0,0),q=vertex(0,1);
      for(let j=1;j<5;j++) {
        const r=vertex(j,1),s0=vertex(j,0);
        const x0=Math.min(p.x,q.x,r.x,s0.x), y0=Math.min(p.y,q.y,r.y,s0.y);
        const x1=Math.max(p.x,q.x,r.x,s0.x), y1=Math.max(p.y,q.y,r.y,s0.y);
        if (x1>=0 && y1>=0 && x0<=w && y0<=h) {
          const phase=i*1.67+j*4.31+.7*Math.sin(t*.78);
          if(accelerate) {
            const data=gpu.data;
            const span0=Math.hypot(p.x-q.x,p.y-q.y),span1=Math.hypot(r.x-s0.x,r.y-s0.y),length=(heights[j]-heights[j-1])*unit;
            function emit(v,u,l) {
              data[cursor++]=2*v.x/w-1; data[cursor++]=1-2*v.y/h; data[cursor++]=v.z;
              data[cursor++]=v.u; data[cursor++]=v.v;
              data[cursor++]=u; data[cursor++]=l;
              data[cursor++]=span0; data[cursor++]=span1;
              data[cursor++]=length; data[cursor++]=phase;
            }
            emit(p,0,0); emit(q,1,0); emit(r,1,1);
            emit(p,0,0); emit(r,1,1); emit(s0,0,1);
          } else {
            paintTriangle(ctx,img,p,q,r,iw,ih);
            paintTriangle(ctx,img,p,r,s0,iw,ih);
            ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y);
            ctx.lineTo(r.x,r.y); ctx.lineTo(s0.x,s0.y); ctx.closePath();
            ctx.fillStyle='rgba(77,166,255,'+(.085+.04*Math.cos(phase))+')'; ctx.fill();
            ctx.strokeStyle='rgba(88,173,254,.2)'; ctx.lineWidth=4; ctx.stroke();
            ctx.strokeStyle='rgba(207,246,255,.8)'; ctx.lineWidth=.85; ctx.stroke();
          }
        }
        p=s0; q=r;
      }
    }
    if(accelerate && cursor) {
      const {gl,el,data}=gpu;
      gl.bufferData(gl.ARRAY_BUFFER,data.subarray(0,cursor),gl.STREAM_DRAW);
      gl.drawArrays(gl.TRIANGLES,0,cursor/11);
      ctx.drawImage(el,0,0,w,h);
    }
  }
  function draw(ctx,img,w,h,amount,time,fx=w/2,fy=h/2) {
    if (!img || !(amount>0))return;
    if (!tried) {
      tried=true;
      try {gpu=init()} catch (_) {gpu=null}
    }
    ctx.save();
    ctx.globalAlpha*=clamp(amount*3,0,1);
    const args=[ctx,img,w,h,clamp(amount,0,1),time,fx,fy];
    try {
      if(gpu && !gpu.gl.isContextLost()) {
        try {render(...args,true);return}
        catch (_) {gpu=null}
      }
      render(...args,false);
    } finally {ctx.restore()}
  }
  window.MirrorSpace={draw,reset(){if(gpu)gpu.image=null}};
})();
