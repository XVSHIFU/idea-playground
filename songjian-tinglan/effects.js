import * as T from 'three';
const {sin,cos,PI,pow,random}=Math;
const V=T.Vector3;
export function effects(scene){
 function soft(size,fade){
  const c=document.createElement('canvas');c.width=c.height=size;let g=c.getContext('2d'),grad=g.createRadialGradient(size/2,size/2,0,size/2,size/2,size/2);
  for(let [r,a] of fade)grad.addColorStop(r,'rgba(255,255,255,'+a+')');g.fillStyle=grad;g.fillRect(0,0,size,size);return new T.CanvasTexture(c)
 }
 const halo=soft(96,[[0,1],[.07,.92],[.22,.35],[.48,.09],[1,0]]);
 const cloud=soft(128,[[0,.76],[.5,.38],[1,0]]);
 const glows=[];
 for(let p of [[.02,2.37,1.96],[3.17,1.06,3.25],[-4.31,1.67,2.3]]){
   let m=new T.Sprite(new T.SpriteMaterial({map:halo,color:0xffae45,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));
   m.position.set(...p);m.position.z+=.14;m.scale.setScalar(1.45);glows.push(m);scene.add(m)
 }
 const mists=new T.Group();scene.add(mists);
 const mmat=new T.SpriteMaterial({map:cloud,color:0xecfaff,transparent:true,depthWrite:false,opacity:.16});
 for(let i=0;i<93;i++){
  let m=new T.Sprite(mmat);
  let x=(random()-.5)*66,z=-7-random()*12;
  if(i<25){z=-7+random()*14;x=(i%2?-1:1)*(8.8+random()*12)}
  m.position.set(x,.2+random()*1.4,z);m.scale.set(4+random()*13,.39+random()*1.42,1);m.userData.x=x;mists.add(m)
 }
 let fireGeo=new T.BufferGeometry(),fp=new Float32Array(124*3),seeds=Array.from(fp,()=>random());
 fireGeo.setAttribute('position',new T.BufferAttribute(fp,3));
 const fire=new T.Points(fireGeo,new T.PointsMaterial({map:halo,transparent:true,blending:T.AdditiveBlending,depthWrite:false,color:0xffe56b,size:.32}));
 fire.frustumCulled=false;scene.add(fire);
 const needles=new T.InstancedMesh(new T.IcosahedronGeometry(.052),new T.MeshLambertMaterial({color:0xb6b643}),52);
 needles.frustumCulled=false;scene.add(needles);let d=new T.Object3D();
 // Two separate steps of the stream. Each ribbon has a ballistic lip.
 const falls=new T.Group();scene.add(falls);
 const lines=[
 [[-1.84,1.77,1],[-1.81,1.77,1.7],[-1.87,1.71,1.97],[-2,.96,2.28],[-2.03,.935,2.41]],
 [[-2.03,.935,2.38],[-2.05,.927,2.86],[-2.09,.81,3.11],[-2.19,.055,3.47],[-2.2,.015,3.69]]];
 const uni={t:{value:0},night:{value:0},power:{value:0}};
 let fallmat=new T.ShaderMaterial({uniforms:uni,side:T.DoubleSide,transparent:true,depthWrite:false,vertexShader:`
 varying vec2 v;
 void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 v;uniform float t,night,power;
 float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.54); }
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 float a=noise(vec2(v.x*19.,v.y*3.6-t*2.9)),b=noise(vec2(v.x*51.,v.y*6.-t*5.4));
 float f=smoothstep(.13,.9,a*.7+b*.5);
 float edge=smoothstep(.0,.15,min(v.x,1.-v.x)+.09*a);
 vec3 col=mix(vec3(.2,.57,.61),vec3(.94,1.,.98),clamp(f+.19*power+.29*v.y,.0,1.));
 gl_FragColor=vec4(col*mix(vec3(1.),vec3(.43,.65,.87),night),(.68+.25*f)*edge);
 }
 `});
 for(let arr of lines){
  let curve=new T.CatmullRomCurve3(arr.map(p=>new V(...p)));
  let geo=new T.PlaneGeometry(1,1,16,34);let p=geo.attributes.position,uv=geo.attributes.uv;
  for(let i=0;i<p.count;i++){
   let r=uv.getY(i),w=uv.getX(i)-.5,c=curve.getPointAt(r);p.setXYZ(i,c.x+w*(.89-.12*sin(PI*r)+.13*cos(8*r)),c.y+.036*cos(27*w+r*2),c.z+.042*sin(16*w+3*r))
  }
  geo.computeVertexNormals();falls.add(new T.Mesh(geo,fallmat))
 }
 const foam=new T.InstancedMesh(new T.IcosahedronGeometry(1),new T.MeshLambertMaterial({color:0xe6f9f5,transparent:true,opacity:.72}),135);
 foam.frustumCulled=false;falls.add(foam);
 return {falls,update(t,dark,bulb,age,power,w){
   uni.t.value=t;uni.night.value=dark;uni.power.value=power;
   glows.forEach((m,i)=>m.material.opacity=Math.max(bulb*.68,Math.min(1,Math.max(0,(dark-.11-i*.11)*2.3)))*(.9+.062*sin(t*5+i)));
   mmat.opacity=w[0]*.174+w[1]*.037+w[2]*.098+w[3]*.063;
   mmat.color.setRGB(1,.979-.21*w[2],.965-.33*w[2]);
   for(let m of mists.children)m.position.x=m.userData.x+3*sin(t*.053+m.position.z*.44);
   fire.material.opacity=.13+.86*dark+.39*w[2];
   for(let i=0;i<fp.length;i+=3){
     fp[i]=(seeds[i]-.5)*14+sin(t*.57+i)*.47;fp[i+1]=.46+seeds[i+1]*3.63+.5*cos(i+t*.82);fp[i+2]=seeds[i+2]*6.3-.65+.52*cos(t*.28+i)
   }
   fireGeo.attributes.position.needsUpdate=true;
   needles.visible=age<6;
   if(needles.visible){
    for(let i=0;i<52;i++){
     let dt=Math.max(0,age-(i%8)*.091);
     let h=4.74+seeds[i]*2.55-dt*1.6;
     d.position.set(-2.18-seeds[i+66]*3.36+.51*dt+.5*sin(2*dt+i),h,-1.24+seeds[i+33]*2+dt*.52);
     d.rotation.set(t*2+i,t*1.2-i*.5,t*.83+i);d.scale.set(.3,.23,h>1.22?1.75:0);d.updateMatrix();needles.setMatrixAt(i,d.matrix)
    }needles.instanceMatrix.needsUpdate=true;
   }
   for(let i=0;i<135;i++){
    let j=i%2,s=(t*(1.4+seeds[i]*.88)+seeds[i+33])%1,sz=.018+seeds[i+26]*.044;
    d.position.set((j?-2.19:-2.04)+(seeds[i]-.5)*.94,(j?.03:.93)+s*(1-s)*(.32+.82*seeds[i+11]+power), (j?3.44:2.24)+.5*s*seeds[i+121]);
    d.scale.set(sz,sz*.68,sz).multiplyScalar(1-s*.8);d.updateMatrix();foam.setMatrixAt(i,d.matrix)
   }foam.instanceMatrix.needsUpdate=true;
  }}
}
