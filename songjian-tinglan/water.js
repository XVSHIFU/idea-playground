import * as T from 'three';
let seed=234;
function rnd(){return ((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296}
const tau=Math.PI*2;
function randline(n){
 let a=Array.from({length:n},()=>rnd()*2-1);
 return x=>{x=(x+10)*n;let i=Math.floor(x),q=x-i;q=q*q*(3-2*q);return a[i%n]*(1-q)+a[(i+1)%n]*q}
}
function landscape(){
 const c=document.createElement('canvas'),w=c.width=8192,h=c.height=960,g=c.getContext('2d');
 const gray=(v,a=1)=>'rgba('+[v,v,v,a].join(',')+')';
 g.fillStyle='white';g.fillRect(0,0,w,h);
 for(let l=0;l<5;l++){
  const noises=[20,45,100,185,470,1100,2800].map(n=>randline(Math.round(n*(1-l*.12))));
  let ys=[];
  for(let x=0;x<w;x++){
   let u=x/w,d=(u-.5)*6.2832;
   const v=noises.reduce((v,f,j)=>v+[.41,.245,.105,.06,.026,.011,.006][j]*f(u),0);
   let crest=Math.pow(.5+.5*Math.cos(d*(12-l*2)+1.7+l*2.7),3);
   let amp=(.40+.22*crest+v)*[487,449,335,260,198][l];
   let clear=1-.78*Math.exp(-Math.pow((d-.25)/.144,2));
   if(l>=2)clear*=1-.57*Math.exp(-Math.pow((d+.25)/.24,2));
   if(l==4)clear*=1-.95*Math.exp(-Math.pow((d-.04)/.42,2));
   ys.push(915-(38-l*7)-Math.max(0,amp)*clear);
  }
  let color=[178,143,108,61,30][l];
  for(let x=0;x<w;x++){
   let y=ys[x],p=ys[(x+w-10)%w]-ys[(x+10)%w];
   let shade=Math.min(18,Math.max(-14,-p*.21))+rnd()*5;
   const lg=g.createLinearGradient(x,y,x+(rnd()-.5)*3,922);
   lg.addColorStop(0,gray(color+shade));lg.addColorStop(.48,gray(Math.round(color*.82+24+shade*.6)));lg.addColorStop(1,gray(Math.round(color*.58+98)));
   g.fillStyle=lg;g.fillRect(x,y,1,h-y);
   if(l>0){
    let height=(.15+rnd()**3)*(.5+l**2*.96),sz=height*(.14+rnd()*.25);
    g.fillStyle=gray(Math.round(color+shade*.6));
    g.beginPath();g.moveTo(x,y-height);g.lineTo(x+sz,y+2);g.lineTo(x-sz,y+2);g.fill();
    if(l>2&&height>6){for(let k=0;k<5;k++){g.fillRect(x-(.3+rnd()*.85)*sz,y-height*(k+2)/8,sz*(.5+rnd()),1.6)}}
   }
  }
  if(l===2||l===3) for(let a of l===2?[-.41,.83,2.9,-1.6]:[.46,-1.08,1.9]){
    let x=Math.floor(w*(.5+a/tau));for(let i=x-36;i<x+38;i++)if(ys[i]<ys[x])x=i;
    let y=ys[x]+2;g.save();g.translate(x,y);g.scale(l==2?.6:.9,l==2?.6:.9);
    g.fillStyle=gray(color-5);
    for(let i=0;i<6;i++){
      let r=9-i*.86;g.fillRect(-r*.59,-9-i*8,r*1.18,11);
      g.beginPath();g.moveTo(-r-3,-8-i*8-3);g.quadraticCurveTo(-r-1,-5-i*8,0,-15-i*8);g.quadraticCurveTo(r+1,-5-i*8,r+3,-8-i*8-3);g.lineTo(r,-7-i*8);g.lineTo(-r,-7-i*8);g.fill()
    }
    g.fillRect(-.7,-64,1.4,16);g.restore();
  }
  for(let i=0;i<95;i++){
   let x=w*rnd(),y=917-rnd()**1.45*(280-l*50);
   g.save();g.translate(x,y);g.scale(1,.025+rnd()*.115);
   const r=130+rnd()*520,gr=g.createRadialGradient(0,0,1,0,0,r);
   gr.addColorStop(0,gray(247,.13+rnd()*.31));gr.addColorStop(1,gray(247,0));g.fillStyle=gr;g.fillRect(-r,-r,2*r,2*r);g.restore()
  }
 }
 const map=new T.CanvasTexture(c);map.wrapS=T.RepeatWrapping;return map;
}
function noiseTexture(){
 const n=256,a=new Uint8Array(n*n*4);for(let i=0;i<a.length;i++)a[i]=rnd()*255;
 const map=new T.DataTexture(a,n,n,T.RGBAFormat);map.wrapS=map.wrapT=T.RepeatWrapping;map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipMapLinearFilter;map.generateMipmaps=true;map.needsUpdate=true;return map;
}
const common=`
uniform sampler2D tex;
uniform float tm,night;
uniform vec3 topColor, haze, ridges, sunColor,deep;
varying vec3 wp;
float noise(vec2 p){ return texture2D(tex,p/256.).r; }
float cloud(vec2 p){
  float f=.52*noise(p);p=2.06*p+14.;
  f+=.25*noise(p);p=2.13*p;f+=.135*noise(p);p=2.12*p;f+=.075*noise(p);return f;
}
const vec2 solar=vec2(.273,-.962);
`;
const vertexShader=`varying vec3 wp;
void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`;
const sky=`
uniform sampler2D hills;
void main(){
 vec2 d=normalize(wp.xz);float u=atan(d.x,-d.y)/6.2831853+.5;
 float v=(wp.y+1.)/20.;
 vec2 uv=vec2(u,v);
 float mountain=texture2D(hills,uv).r;
 mountain=.46*mountain+.27*texture2D(hills,uv+vec2(.00032,.0008)).r+.27*texture2D(hills,uv-vec2(.00032,.0008)).r;
 float h=wp.y;
 float altitude=smoothstep(-.7,14.,h);
 float light=length(d-solar);
 float rd=length(vec2(light,(h-6.15)/34.));
 float glow=exp(-3.9*rd);
 vec3 air=mix(haze,topColor,smoothstep(-2.,12.,h));
 float n=cloud(vec2(u*36.+tm*.005,h*.62));
 air=mix(air,haze,smoothstep(.54,.77,n)*.43);
 air=mix(air, sunColor,glow*.86);
 vec2 pt=uv*vec2(3500.,590.);
 vec4 ran=texture2D(tex,(floor(pt)+.5)/256.);
 float star=smoothstep(.984,1.,ran.g)*(1.-smoothstep(.02,.28,length(fract(pt)-.5)))*(.65+.3*cos(tm*2.+ran.r*73.));
 air+=star*night;
 air+=sunColor*(.4*exp(-rd*23.)+1.-smoothstep(.0215,.0225,rd));
 float mist=clamp(.04+exp(-max(0.,h)*.94)*.78+(cloud(vec2(u*65.-tm*.01,h*1.25))-.41)*.68*exp(-max(0.,h)*.25),.0,1.);
 vec3 hill=mix(ridges,haze,clamp(mountain*.88+mist*.82,.01,1.));
 hill=mix(hill,sunColor,glow*(.04+mountain*.52));
 vec3 col=mix(hill,air,smoothstep(.80,.997,mountain));
 col=mix(col,haze,(1.-smoothstep(-.18,1.35,h))*.93);
 gl_FragColor=vec4(col,1.);
}`;
const lake=`
uniform sampler2D mirror;
uniform mat4 reflected;
uniform vec4 ripples[12];
uniform float bright;
float wave(vec2 p){
 float t=tm*.24;
 return noise(p*vec2(1.8,9.)+vec2(t,t))*.45+noise(p*vec2(5.,24.)-vec2(t*1.5,t*2.4))*.31+noise(p*vec2(12.,56.)+vec2(t*3.,-t*1.2))*.24;
}
void main(){
 vec2 p=wp.xz;
 vec2 normalDir=normalize(cameraPosition.xz+.00001);
 vec2 q=vec2(dot(p,vec2(normalDir.y,-normalDir.x)),dot(p,normalDir));
 float a=wave(q), b=wave(q+vec2(.043,.068));
 vec2 delta=vec2(b-.5,a-.5)*vec2(.014,.041);
 float crest=0.;
 for(int i=0;i<12;i++){
  vec4 r=ripples[i];float age=tm-r.z;if(age<0. || age>4.)continue;
  vec2 v=p-r.xy;float dd=length(v);float k=dd-age*1.08;
  float env=exp(-7.*k*k)*(1.-smoothstep(.15,4.,age))*min(1.,age*12.)*r.w;
  float phase=22.*k;
  delta+=.014*env*sin(phase)*normalize(v+.001);
  crest+=env*pow(max(cos(phase),0.),5.)*.38;
 }
 vec4 pt=reflected*vec4(wp,1.);
 vec2 uv=pt.xy/pt.w*.5+.5;
 vec3 refl=texture2D(mirror,clamp(uv+delta,.002,.998)).rgb;
 float dist=length(cameraPosition-wp);
 float fresnel=pow(1.-abs(normalize(cameraPosition-wp).y),2.);
 float distant=smoothstep(27.,51.,dist);
 vec3 water=mix(deep,haze,.075+.32*distant+.07*cloud(wp.xz*.4+tm*.013));
 refl=mix(sqrt(refl)*.82,refl,smoothstep(.09,.55,refl.g));
 vec3 col=mix(water,refl,clamp(.42+fresnel*.59+.08*(a-.5),.28,.9));
 col+=(a-.5)*.087;
 float sunPath=abs(dot(normalDir,solar)+.96);
 float side=abs(q.x-9.28)/(1.+.09*dist);
 float path=exp(-side*side*.92-14.*sunPath);
 float spec=smoothstep(.66,.88,a)*smoothstep(.38,.85,b);
 col+=sunColor*(spec*(.45+path*3.)+path*.09)*(.28+(1.-night)*.76);
 col+=vec3(.83,.96,1.)*(crest+smoothstep(.853,.94,a)*.42);
 col=mix(col,haze,smoothstep(35.,56.,dist)*.92);
 gl_FragColor=vec4(col,1.);
}`;
const vec=h=>new T.Vector3(...h.match(/../g).map(v=>parseInt(v,16)/255));
const palettes=[
 ['719bab','fdeacf','2d5673','ffedc6','124055'],
 ['5ca5d6','e2f3f5','225873','fff6e0','0c5268'],
 ['846989','ffc7a1','4d435f','ffc889','302c4a'],
 ['0d1836','647e9e','182641','cbeaff','061531']
].map(arr=>arr.map(vec));
export function makeWorld(scene){
 const uniforms={tm:{value:0},tex:{value:noiseTexture()},hills:{value:landscape()},night:{value:0},bright:{value:0},mirror:{value:null},reflected:{value:new T.Matrix4()},ripples:{value:Array.from({length:12},()=>new T.Vector4(0,0,-99,0))}};
 const names=['topColor','haze','ridges','sunColor','deep'];
 names.forEach((name,i)=>uniforms[name]={value:palettes[0][i].clone()});
 const dome=new T.Mesh(new T.CylinderGeometry(34,34,174,176,1,true),new T.ShaderMaterial({uniforms,vertexShader,fragmentShader:common+sky,side:T.BackSide}));
 dome.position.y=4;dome.receiveShadow=false;dome.frustumCulled=false;scene.add(dome);
 const water=new T.Mesh(new T.PlaneGeometry(75,75).rotateX(-Math.PI*.5),new T.ShaderMaterial({uniforms,vertexShader,fragmentShader:common+lake}));
 water.renderOrder=1;scene.add(water);
 const renderTarget=new T.WebGLRenderTarget(1024,650,{colorSpace:T.NoColorSpace});
 const cam=new T.PerspectiveCamera(),aim=new T.Vector3();
 let next=0;
 function mirror(renderer,camera){
   cam.copy(camera);cam.position.y*=-1;
   camera.getWorldDirection(aim);aim.y*=-1;cam.up.set(0,-1,0);cam.lookAt(aim.add(cam.position));cam.updateMatrixWorld();
   uniforms.reflected.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
   water.visible=false;renderer.setRenderTarget(renderTarget);
   renderer.render(scene,cam);renderer.setRenderTarget(null);uniforms.mirror.value=renderTarget.texture;
   water.visible=true;
 }
 return {water,mirror,resize(w,h){let f=Math.min(.83,1280/Math.max(w,h));renderTarget.setSize(Math.floor(w*f),Math.floor(h*f))},
  ripple(x,z,t,power=1){uniforms.ripples.value[next].set(x,z,t,power);next=(next+1)%12},
  update(t,weights,bright){
   uniforms.tm.value=t;uniforms.night.value=weights[3];uniforms.bright.value=bright;
   names.forEach((name,i)=>{let v=uniforms[name].value;v.setScalar(0);weights.forEach((w,j)=>v.addScaledVector(palettes[j][i],w))})
  }};
}
