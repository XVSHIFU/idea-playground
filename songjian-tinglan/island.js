import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {makePine} from './pine.js';
const {PI,sin,cos,max,min,abs,exp,pow,sqrt}=Math, TAU=2*PI;
const V=T.Vector3, C=T.Color, clamp=(x,a=0,b=1)=>min(b,max(a,x));
let seed=84199;
function rand(){return ((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296}
const range=(a,b)=>a+rand()*(b-a),pick=a=>a[Math.floor(rand()*a.length)];
function path(u){return .59+.48*u+1.77*sin(u*1.62)*sin(u*2.08)+.36*sin(u*4.7)}
function waterX(z){return -1.8-.18*(z-1.3)+.05*sin(z*4)}
function height(x,z){
 let dx=x-.2,dz=z+.86, r=sqrt((dx*.85)**2+dz**2),a=Math.atan2(x,z);
 const u=clamp((z-1.16)/3.68);
 let rough= .121*sin(2*x+z*3)+.17*sin(1.8*x-.45*z)*cos(2*z)+.075*cos(4*x+5*z)+.07*sin(6*x-4*z);
 let e=sqrt((x/6.33)**2+(z/4.67)**2)+sin(3*a+1.6)*.045+sin(7*a+.3)*.033;
 let y=clamp((1.05-e)*1.38)**1.23*1.81-.21+rough;
 y=max(y,2.135-max(0,r-1.89)*.81+rough*clamp(r-1.8));
 y+=.56*exp(-((x-4)**2+(z+1.36)**2)*.34);
 let walk=clamp(1-(abs(x-path(u))-.53)*1.58)*clamp((5.25-z)*3)*clamp((z-.91)*4);
 y=y*(1-walk)+(1.965-2.1*u+.065*sin(x*3+z))*walk;
 let stream=clamp(1-(abs(x-waterX(z))-.26)*2)*clamp((z-.56)*3.75)*clamp((4.04-z)*2.);
 y=y*(1-stream)+stream*(z<1.72?1.53:z<2.81?.74:-.18);
 return y;
}
function grain(){
 const n=512,tex=new Uint8Array(n*n*4),base=new Float32Array(n*n);
 for(let k=1;k<=64;k*=2){
   let grid=new Float32Array((n/k)**2).map(()=>rand()-.5);
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){
     let u=Math.floor(i/k),v=Math.floor(j/k),du=i/k-u,dv=j/k-v,s=n/k;
     let a=grid[u*s+v],b=grid[((u+1)%s)*s+v],c=grid[u*s+(v+1)%s],d=grid[((u+1)%s)*s+(v+1)%s];
     base[i*n+j]+=((a*(1-du)+b*du)*(1-dv)+(c*(1-du)+d*du)*dv)*(.82+Math.log2(k)*.15);
   }
 }
 base.forEach((v,i)=>{let t=clamp(196+v*39+15*sin(4*v),93,255);tex.set([t,t,t,255],i*4)});
 let b=new T.DataTexture(tex,n,n);b.wrapS=b.wrapT=T.RepeatWrapping;b.minFilter=T.LinearMipMapLinearFilter;b.magFilter=T.LinearFilter;b.generateMipmaps=true;b.needsUpdate=true;return b
}
function paint(g,fn,uvScale=.44){
 if(g.index)g=g.toNonIndexed();
 const p=g.attributes.position,n=p.count,cols=[],uv=[];
 for(let i=0;i<n;i++){
   let x=p.getX(i),y=p.getY(i),z=p.getZ(i),col=fn(x,y,z,i);
   cols.push(col.r,col.g,col.b);uv.push((x+.51*y)*uvScale,(z-.73*y)*uvScale)
 }
 g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 return g
}
function boulder(x,y,z,sx,sy,sz,mode=0){
 const rock=new T.DodecahedronGeometry(1,sx>.7?1:0);
 let attr=rock.attributes.position,off=rand()*90;
 for(let i=0;i<attr.count;i++){
   let xx=attr.getX(i),yy=attr.getY(i),zz=attr.getZ(i);
   let l=1+.12*cos(xx*6+zz*7+off)*sin(yy*9-off)+.087*cos(zz*8+xx*23+off);
   const fl=t=>Math.sign(t)*abs(t)**.76;
   attr.setXYZ(i,fl(xx)*l+.11*yy,fl(yy)*l,fl(zz)*l)
 }
 rock.scale(sx,sy,sz);rock.rotateZ(range(-.32,.33));rock.rotateY(range(0,PI));rock.translate(x,y,z);
 rock.computeVertexNormals();
 const color=new C(pick([0x96968a,0xa8a495,0x79817c,0x8b8d81,0x717a78,0xbcb6a7,0x787e7e]));
 const moss=new C(pick([0x9ba54b,0x657e39,0x728843,0xa1ac57]));
 return paint(rock,(xx,yy,zz)=>{
  const t=(yy-y)/sy,m=sin(xx*6+zz*5)+.65*cos(zz*9-xx*3);
  return color.clone().lerp(moss,mode===1?0:.88*clamp((t+m*.265-.48)*3)).multiplyScalar(clamp(.7+t*.31+.12*m,.35,1.25)*clamp(.61+yy*1.65,.5,1))
 },.66)
}
function stonestep(i){
 let u=i/15,z=1.17+3.68*u,x=path(u),y=2.18-2.06*u;
 let ang=Math.atan2(path(u+.024)-path(u-.024),.048*3.68);
 let w=range(.65,.79),d=range(.224,.25);
 const shape=new T.Shape();let p=range(.035,.085);
 shape.moveTo(-w+p,-d);shape.lineTo(w-p,-d);shape.lineTo(w,-d+p);shape.lineTo(w,d-p);shape.lineTo(w-p,d);shape.lineTo(-w+p,d);shape.lineTo(-w,d-p);shape.lineTo(-w,-d+p);shape.closePath();
 let slab=new T.ExtrudeGeometry(shape,{depth:.21,bevelSize:.025,bevelThickness:.025,bevelSegments:1});
 slab.rotateX(-PI/2);slab.rotateY(ang+range(-.065,.065));slab.translate(x,y-.23,z);
 let col=new C(pick([0xd0c7ad,0xbcb7a5,0xd5cfbb,0xc9bfaa]));
 return paint(slab,(a,b,c)=>col.clone().multiplyScalar(clamp(1.28+(b-y)*4,.44,1.25)))
}
function grass(scene){
 let pts=[],cols=[],idx=0;
 function tri(a,b,c,d,e,f){pts.push(...a,...b,...c);cols.push(d.r,d.g,d.b,e.r,e.g,e.b,f.r,f.g,f.b);idx++}
 function blade(x,y,z,ang,h,w,col){
   let co=cos(ang),si=sin(ang),s=range(.17,.97)*h;
   let b=[x-w*co,y-.042,z+w*si],a=[x+w*co,y-.042,z-w*si],tip=[x+s*si,y+h,z+s*co];
   let base=col.clone().multiplyScalar(.22);
   tri(a,b,tip,base,base,col);
 }
 for(let i=0;i<4400;i++){
  let x=range(-6.4,6.4),z=range(-4.6,4.6),y=height(x,z);
  if(y<.028||Math.hypot(x-.2,z+.86)<1.93||z>.64&&abs(x-waterX(z))<.47||z>1&&abs(x-path(clamp((z-1.16)/3.68)))<.77)continue;
  let h=range(.045,.262)*(.95+.4*cos(x*5+z)),c=new C(pick([0x97bc4c,0x9fa745,0xbac968,0x778c31,0x6eae54,0xbbc467]));
  for(let j=0;j<8;j++){
    let dx=x+range(-.13,.13),dz=z+range(-.1,.1);
    blade(dx,height(dx,dz),dz,range(0,TAU),h*range(.55,1.4),range(.012,.029),c)
  }
 }
 // Dwarf azaleas and broad-leaved shrubs in drifts
 for(let k=0;k<173;k++){
  let x=range(-6.4,6.4),z=range(-4.2,4.4),y=height(x,z);
  if(y<.025||Math.hypot(x-.2,z+.86)<2.4||z>.5&&abs(x-waterX(z))<.79||z>1&&abs(x-path(clamp((z-1.16)/3.68)))<1)continue;
  let r=range(.23,.7),c=new C(pick([0x548044,0x7d9937,0x476e31,0x86ad38,0x628532,0x427041,0x92b147]));
  let flower=rand()<.29?new C(pick([0xffcccc,0xfff9db,0xf78580,0xffc361])):null;
  for(let j=0;j<175;j++){
    let a=rand()*TAU,b=rand(),s=r*sqrt(1-b*b)*range(.55,1);
    let f=x+s*cos(a),g=y+b*r*.87,h=z+s*sin(a);
    let col=c.clone().multiplyScalar(.34+1.18*b+rand()*.32),ang=rand()*TAU;
    blade(f,g,h,ang,.052+rand()*.15,.04+rand()*.045,col);
    if(flower&&rand()<.16){
      let rr=range(.028,.058);
      for(let m=0;m<4;m++){let w=PI*m*.5;
       tri([f,g+.15,h],[f+rr*cos(w),g+.177,h+rr*sin(w)],[f+rr*cos(w+1.2),g+.181,h+rr*sin(w+1.2)],flower,flower,flower)}
    }
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.computeVertexNormals();
 let normal=g.attributes.normal;
 for(let i=0;i<normal.count;i++){normal.setXYZ(i,normal.getX(i)*.44,.89,normal.getZ(i)*.44)}
 const mesh=new T.Mesh(g,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}));mesh.material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;', 'normal = normalize(normal);'))};
 mesh.receiveShadow=true;scene.add(mesh)
}
function lantern(scene,x,y,z,scale){
 let root=new T.Group();root.position.set(x,y,z);root.scale.setScalar(scale);scene.add(root);
 let stone=new T.MeshStandardMaterial({color:0x96978c,roughness:1}),lit=new T.MeshLambertMaterial({color:0xffdc86,emissive:0xff9638});
 function seg(yt,a,b,h,mat=stone,n=6){
  let m=new T.Mesh(new T.CylinderGeometry(a,b,h,n),mat);m.position.y=yt;m.castShadow=true;m.receiveShadow=true;root.add(m);return m;
 }
 seg(.09,.21,.31,.25);seg(.405,.09,.125,.42);seg(.65,.27,.1,.14);seg(.75,.235,.27,.065);
 seg(.928,.178,.176,.31,lit);
 for(let i=0;i<6;i++){let p=seg(.93,.027,.027,.34);p.position.x=sin(i*PI/3)*.19;p.position.z=cos(i*PI/3)*.19}
 seg(1.132,.38,.27,.115);seg(1.25,.117,.38,.132);seg(1.36,.065,.125,.094);seg(1.44,.08,.065,.11);seg(1.56,.005,.08,.13);
 return lit
}
export function island(scene){
 let gs=[];
 const tex=grain();
 const material=new T.MeshStandardMaterial({map:tex,roughness:1,vertexColors:true,bumpMap:tex,bumpScale:.058});
 let hill=new T.PlaneGeometry(14.5,11,142,110).rotateX(-PI*.5),p=hill.attributes.position;
 for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i),y=height(x,z);p.setY(i,y)}
 hill.computeVertexNormals();
 let g=paint(hill,(x,y,z,i)=>{
  let base=new C(0x819642).lerp(new C(0xa6a84f),.5+.44*sin(x*1.7+z*2.7));
  let dirt=new C(0x655f46),slope=y<0?.8:clamp((.8-hill.attributes.normal.getY(hill.index.getX(i)))*2.6);
  return base.lerp(dirt,slope).multiplyScalar((.87+.15*cos(7*x+z)+.1*sin(x+z*9))*clamp(.63+y,.5,1))
 });
 gs.push(g);
 for(let i=0;i<335;i++){
  let a=TAU*(i+rand())/335,r=range(.865,1.075);
  let x=6.1*r*sin(a),z=4.46*r*cos(a);
  if(z>1&&abs(x-path(clamp((z-1.16)/3.68)))<.92||z>1&&abs(x-waterX(z))<.58)continue;
  let s=range(.12,.6)*range(.5,1.31);
  gs.push(boulder(x,max(-.17,height(x,z)*.91),z,s,s*range(.34,.82),s*range(.47,1.25)))
 }
 for(let i=0;i<142;i++){
  let a=rand()*TAU,r=range(.32,.97);
  let x=6.2*r*sin(a),z=4.45*r*cos(a);
  if(z>.58&&abs(x-waterX(z))<1.02||z>1&&abs(x-path(clamp((z-1.16)/3.68)))<1.33||Math.hypot(x-.2,z+.86)<2.31)continue;
  let s=range(.15,.78);
  gs.push(boulder(x,height(x,z)-.053,z,s,s*range(.51,1.19),s*range(.55,1.27)))
 }
 for(let i=0;i<16;i++)gs.push(stonestep(i));
 for(let i=0;i<20;i++){
   const u=.08+i/21,z=1.16+3.68*u;
   for(let side of [-1,1]){
    const x=path(u)+side*(1.06+rand()*.24);
    let s=range(.19,.42);
    gs.push(boulder(x,2.01-u*2.15,z,s,.82*s,s))
   }
 }
 for(let i=0;i<17;i++){
  let z=1.16+i*.178;
  for(let side of [-1,1]){
   let s=range(.23,.51),x=waterX(z)+side*(.42+s*.96);
   gs.push(boulder(x,max(-.08,1.6-(z-1.42)*.76)+range(-.13,.06),z,s,s*range(.68,1.35),s*range(.8,1.25)))
  }
 }
 for(let a of [[-4.4,.34,2.28,1.32,.79,.8],[-5.43,.15,2.6,.81,.46,.69],[4.85,.12,2.06,1.07,.53,.87],[4.28,.31,-.2,.86,1.1,1.1],[-3.86,.9,-.26,.76,1.39,1.1],[-3.53,.92,.28,.69,1.68,.7],[.21,.6,2.57,.65,.78,.67],[-1.82,1,1.45,.78,.7,.54],[-2.04,.46,2.42,.72,.38,.54]])gs.push(boulder(...a));
 let terrain=new T.Mesh(mergeGeometries(gs),material);
 gs.forEach(s=>s.dispose());terrain.castShadow=terrain.receiveShadow=true;scene.add(terrain);
 grass(scene);
 const pines=[];let tree=makePine(1);tree.position.set(-1.99,1.88,-1.24);tree.scale.setScalar(.925);tree.rotation.y=.15;scene.add(tree);
 for(let [x,z,s,a] of [[-4.3,-1.85,.43,-.33],[-4.91,.61,.225,.4],[-3.04,1.45,.23,.07],[4.38,-2.04,.56,3.6],[4.92,.75,.38,2.86],[3.7,1.23,.24,3.3],[-1.43,-3.36,.33,-1.9],[3.37,-2.5,.37,1.2],[-2.6,-3,.29,.75]]){
   let b=makePine(Math.floor(rand()*82),true);b.position.set(x,height(x,z)-.07,z);b.scale.setScalar(s);b.rotation.y=a;scene.add(b);pines.push(b)
 }
 let lamps=[[.02,1.56,1.96,.86],[3.17,.35,3.25,.75],[-4.31,1.03,2.3,.67]].map(a=>lantern(scene,...a));
 return {terrain,tree,lamps,pines}
}
