import * as THREE from 'three';

const V = THREE.Vector3, TAU = 2 * Math.PI;
const up = new V(0,1,0);
function randomStream(seed) {
  let state = (seed | 0) ^ 0x21ac019;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

// The same needle sprays are used on distant trees. Draw the small twigs and
// individual needles into a mipmapped mask once, without depending on a canvas.
let needleMap, barkMap;
function sprays() {
  if (needleMap) return needleMap;
  const n = 256, pixels = new Uint8Array(n*n*4), random = randomStream(33);
  function stroke(x,y,tx,ty,width,light,wood=false) {
    const dx=tx-x, dy=ty-y, length=Math.hypot(dx,dy) || 1;
    const steps=Math.ceil(length*1.35);
    for(let k=0;k<=steps;k++){
      const u = k/steps, radius = width*(1-.72*u)+.34;
      const a = x + dx*u, b = y + dy*u;
      const c = Math.min(254,light*(.8+.25*u));
      for(let j=Math.max(1,Math.floor(b-radius));j<=Math.min(n-2,b+radius);j++)
        for(let i=Math.max(1,Math.floor(a-radius));i<=Math.min(n-2,a+radius);i++){
          const q = (i-a)*(i-a)+(j-b)*(j-b);
          if(q>radius*radius) continue;
          const p = (n*j+i)*4;
          pixels[p]=c;
          pixels[p+1]=wood?c*.62:c;
          pixels[p+2]=wood?c*.72:c*.91;
          pixels[p+3]=255;
        }
    }
  }
  stroke(128,2,121,199,4,151,true);
  for(const [x,y,tx,ty,r] of [
    [127,26,60,88,42],[126,47,186,114,50],[125,64,95,156,44],
    [123,104,155,165,51],[122,144,74,183,43],[121,159,128,201,43]
  ]){
    stroke(x,y,tx,ty,2.5,155,true);
    const head = Math.atan2(tx-x,ty-y);
    for(let k=0;k<150;k++){
      const t=Math.sqrt(random()), px=x+(tx-x)*t, py=y+(ty-y)*t;
      const a=head+(random()-.5)*(2.45+.71*t);
      const l=r*(.50+random()*.62)*(1.14-t*.16);
      stroke(px,py,px+Math.sin(a)*l,py+Math.cos(a)*l,1.3+random()*.56,153+random()*68+29*t);
    }
  }
  needleMap = new THREE.DataTexture(pixels,n,n);
  needleMap.magFilter = THREE.LinearFilter;
  needleMap.minFilter = THREE.LinearMipmapLinearFilter;
  needleMap.generateMipmaps = true;
  needleMap.needsUpdate = true;
  return needleMap;
}

function bark() {
  if (barkMap) return barkMap;
  const n=256, px=new Uint8Array(n*n*4), random=randomStream(81);
  const layers = [[18,4],[35,9],[93,28]].map(([nx,ny])=>{
    const q=Array.from({length:nx*ny},random);
    return (u,v)=>{
      const x=u*nx,y=v*ny, a=Math.floor(x),b=Math.floor(y),s=x-a,t=y-b;
      const get=(i,j)=>q[((i+nx)%nx)+nx*((j+ny)%ny)];
      return (1-t)*((1-s)*get(a,b)+s*get(a+1,b))+t*((1-s)*get(a,b+1)+s*get(a+1,b+1));
    };
  });
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const u=i/n, v=j/n;
    const a=layers[0](u,v), b=layers[1](u+.035*a,v), c=layers[2](u+.02*b,v);
    let h=.5*a+.35*b+.15*c;
    const crack=Math.abs(h-.44);
    const k=(i+j*n)*4;
    const val=(124+102*h+random()*35)*(crack<.042?.48+crack*11:1);
    px[k]=val; px[k+1]=val*.985; px[k+2]=val*.98; px[k+3]=255;
  }
  barkMap = new THREE.DataTexture(px,n,n);
  barkMap.wrapS=barkMap.wrapT=THREE.RepeatWrapping;
  barkMap.magFilter = THREE.LinearFilter;
  barkMap.minFilter = THREE.LinearMipmapLinearFilter;
  barkMap.generateMipmaps=true;
  barkMap.needsUpdate=true;
  return barkMap;
}

function batch(){
  const positions=[],colors=[],normals=[],uvs=[],index=[];
  return {
    vertex(p,n,c,u,v){
      positions.push(p.x,p.y,p.z);
      normals.push(n.x,n.y,n.z); colors.push(c.r,c.g,c.b); uvs.push(u,v);
      return positions.length/3-1;
    },
    face(a,b,c,d){index.push(a,b,d,b,c,d);},
    cap(center,count){
      for(let j=center-count-1;j<center-1;j++)index.push(center,j,j+1);
    },
    mesh(material){
      const geo=new THREE.BufferGeometry();
      for(const [key,arr,size] of [['position',positions,3],['normal',normals,3],['uv',uvs,2],['color',colors,3]])
        geo.setAttribute(key,new THREE.Float32BufferAttribute(arr,size));
      geo.setIndex(index);
      const mesh=new THREE.Mesh(geo,material);
      mesh.castShadow = mesh.receiveShadow = true;
      return mesh;
    }
  };
}

export function makePine(seed=1, simple=false){
  const root=new THREE.Group(), wood=batch(), needles=batch();
  root.name='山松';
  const rand=randomStream(seed), r=(a=0,b=1)=>a+(b-a)*rand();
  const ash=new THREE.Color(0x92786a), barkBrown=new THREE.Color(0x664233);
  const cut=new THREE.Color(0xb58b50);
  function limb(pts, radii, sides, detail=1) {
    const curve=new THREE.CatmullRomCurve3(pts);
    const rings=(pts.length-1)*detail, rough=r(0,TAU), off=r();
    const base=ash.clone().lerp(barkBrown,r(.18,.86));
    const ridges=Array.from({length:sides},()=>r(.86,1.11));
    let tangent, across, previous, dist=0;
    const tiling=Math.max(.45,radii[0]*TAU);
    for(let i=0; i<=rings; i++){
      const t=i/rings, at=curve.getPoint(t);
      const ri=Math.min(radii.length-2, Math.floor(i/detail));
      const radius=THREE.MathUtils.lerp(radii[ri],radii[ri+1],i/detail-ri);
      if(previous) dist+=at.distanceTo(previous);
      tangent=curve.getTangent(t);
      if(!across) across=new V(.07,.15,1);
      across.addScaledVector(tangent,-across.dot(tangent)).normalize();
      const side=new V().crossVectors(tangent,across);
      for(let j=0;j<=sides;j++){
        const a=TAU*j/sides+.19*Math.sin(rough+t*3.7)+t*.4;
        const n=across.clone().multiplyScalar(Math.cos(a)).addScaledVector(side,Math.sin(a));
        const q=(.55+.45*ridges[j%sides])*(1+.044*Math.sin(3*a+dist*2.3)+.05*Math.sin(5*a+dist*4));
        const p=at.clone().addScaledVector(n,radius*q);
        n.addScaledVector(tangent,.085).normalize();
        const color=base.clone().multiplyScalar((.84+.16*n.y)*(.8+1.9*(ridges[j%sides]-.81))*(.89+.14*Math.sin(rough+i*.89+j)));
        if(i===rings && radius>.01)color.lerp(cut,.7);
        const id=wood.vertex(p,n,color,off+j/sides,dist/tiling);
        if(j&&i)wood.face(id-sides-2,id-sides-1,id,id-1);
      }
      if(i===rings && radius>.009)wood.cap(wood.vertex(at,tangent,cut,.5,.5),sides);
      previous=at;
    }
  }
  const branch=(pts,sides=8,d=2)=>limb(pts.map(([x,y,z])=>new V(x,y,z)),pts.map(p=>p[3]),simple?Math.max(3,Math.floor(sides*.56)):sides,simple?1:d);

  branch([
    [0,-.075,0,.405],[.11,.2,.02,.32],[.34,.66,.02,.278],[.41,1.04,-.04,.254],
    [.30,1.36,-.05,.239],[.04,1.65,-.06,.224],[-.27,1.96,-.09,.21],[-.32,2.16,-.08,.204],
    [-.21,2.38,-.12,.184],[-.04,2.68,-.18,.157],[-.11,3.02,-.18,.146],[-.47,3.37,-.10,.127],
    [-.60,3.65,.08,.105],[-.66,3.96,.12,.088],[-.99,4.15,.17,.085],[-1.01,4.38,.10,.082],
    [-.91,4.61,-.11,.065],[-.90,4.95,-.17,.051],[-1.25,5.26,-.07,.034],[-1.26,5.48,-.02,.009]
  ],18,3);
  for(let i=0;i<(simple?5:10);i++){
    const a=i*2.39996+r(-.2,.2),x=Math.cos(a),z=Math.sin(a),l=r(.65,1.22);
    branch([[.2,.49,0,.117],[.105+.22*x,.20,.21*z,.127],[.395*x,.1,.4*z,.1],
      [.68*l*x-.11*z,.04,.68*l*z+.11*x,.05],[l*x,-.088,l*z,.011]],7,2);
  }

  // A long, low bough dipping over the water, with two side fans.
  branch([[.18,1.54,-.04,.134],[-.23,1.93,.05,.153],[-.68,2.23,.09,.14],[-1.05,2.43,.02,.123],
    [-1.48,2.58,.01,.115],[-1.84,2.52,.18,.098],[-2.18,2.57,.25,.083],[-2.63,2.44,.22,.072],
    [-2.96,2.54,.34,.056],[-3.44,2.75,.28,.039],[-3.87,2.96,.18,.01]],11);
  branch([[-1.77,2.55,.14,.069],[-2.11,2.33,.61,.059],[-2.44,2.4,.78,.04],[-2.78,2.56,1.14,.022],[-2.96,2.83,1.19,.01]]);
  branch([[-1.22,2.49,.03,.062],[-1.6,2.59,-.33,.048],[-1.72,2.8,-.36,.033],[-2.06,3.04,-.26,.01]]);
  branch([[-.31,2.1,-.08,.117],[.1,2.37,-.24,.109],[.43,2.45,-.38,.086],[.55,2.92,-.55,.07],
    [.77,3.07,-.61,.06],[1.24,3.27,-.55,.039],[1.39,3.56,-.53,.014]],10);
  branch([[.45,2.66,-.43,.049],[.77,2.77,-.17,.038],[.94,2.69,.26,.032],[1.29,2.87,.59,.021],[1.4,3.14,.65,.008]]);
  branch([[-.1,2.94,-.19,.106],[-.43,3.22,-.64,.093],[-.99,3.35,-.71,.078],[-1.43,3.62,-.86,.063],
    [-1.85,3.58,-.92,.057],[-2.18,3.83,-.86,.052],[-2.58,3.87,-.97,.042],[-2.87,4.23,-.81,.015]],9);
  branch([[-1.18,3.48,-.74,.051],[-1.33,3.23,-1.1,.04],[-1.6,3.25,-1.41,.031],[-1.83,3.53,-1.58,.01]]);
  branch([[-.45,3.37,-.11,.081],[-.75,3.36,.4,.058],[-.86,3.55,.83,.05],[-1.32,3.6,1.02,.039],[-1.56,3.89,1.32,.01]]);
  branch([[-.66,3.95,.1,.078],[-.3,4.09,-.01,.055],[.09,4.15,-.08,.042],[.26,4.48,.01,.036],[.73,4.72,.08,.01]]);
  branch([[-1,4.36,.13,.066],[-1.4,4.38,-.24,.047],[-1.62,4.61,-.56,.034],[-1.95,4.98,-.97,.012]]);
  branch([[-.93,4.52,-.02,.049],[-.9,4.36,.52,.038],[-.56,4.49,.64,.025],[-.44,4.83,.88,.01]]);
  branch([[-1.19,4.38,-.11,.044],[-1.68,4.23,.17,.037],[-2.04,4.43,.26,.026],[-2.23,4.68,.45,.006]]);
  branch([[-.06,2.67,-.15,.077],[.2,2.89,-.67,.064],[.17,3.44,-.93,.042],[-.09,3.79,-1.17,.033],[-.2,4.04,-1.42,.007]]);

  if(!simple){
    branch([[.36,.79,-.07,.075],[.12,1.12,.12,.069],[-.08,1.45,.12,.024]],7);
    branch([[-1,2.41,.02,.042],[-1.23,2.3,.15,.034],[-1.3,2.12,.41,.029],[-1.61,2.04,.56,.018]],6);
    branch([[-1.42,2.07,.46,.014],[-1.51,2.2,.54,.008],[-1.75,2.19,.65,.003]],4);
    branch([[.14,2.41,-.26,.027],[.45,2.26,-.03,.018],[.68,2.33,.04,.014],[.75,2.45,.08,.004]],6);
    branch([[-2.6,2.44,.22,.03],[-2.97,2.34,.13,.025],[-3.13,2.36,.09,.016],[-3.39,2.26,.14,.005]],6);
    branch([[-.48,3.35,-.09,.03],[-.27,3.43,.41,.022],[.04,3.72,.55,.012],[.26,3.69,.78,.004]],5);
    branch([[-.27,3.43,.41,.016],[-.04,3.47,.68,.01],[.02,3.55,.75,.004]],4);
  }

  // Each fan is constructed as a whorl of shoots. Heights vary by both
  // shoot and needle cluster so the tree reads as loose layers from all angles.
  const shade = new THREE.Color(0x173b2e), middle=new THREE.Color(0x417039), sun=new THREE.Color(0x96b84f);
  function spray(start,dir,normal,length,c,roll) {
    const side=new V().crossVectors(dir,up).normalize().applyAxisAngle(dir,roll).multiplyScalar(length*r(.4,.60));
    const tip = start.clone().addScaledVector(dir,length);
    const bottom=c.clone().multiplyScalar(.35);
    const id=needles.vertex(start.clone().sub(side),normal,bottom,0,0);
    needles.vertex(start.clone().add(side),normal,bottom,1,0);
    needles.vertex(tip.clone().add(side),normal,c,1,1);
    needles.vertex(tip.clone().sub(side),normal,c,0,1);
    needles.face(id,id+1,id+2,id+3);
  }

  function pad(x,y,z,rx,rz,h,tilt,origin){
    const n=simple?6:10, yaw=r(0,TAU), bias=r(-.07,.07);
    const base=new V(...origin), size=(rx+rz)*.5;
    const count=Math.ceil((simple?9:20)*(rx+rz));
    const fanPhase=r(0,TAU);
    for(let i=0;i<n;i++){
      const a=TAU*(i+.5)/n+yaw;
      const dx=Math.cos(a)*rx, dz=Math.sin(a)*rz;
      const knuckle=new V(x+dx*.37,y-.18+tilt*dx*.37,z+dz*.37);
      const elbow=knuckle.clone().lerp(base,.48).add(new V(r(-.08,.08),r(-.125,-.02),r(-.08,.08)));
      const joint=new V(x+dx*.72,y+tilt*dx*.72-.028,z+dz*.72);
      if(!simple)limb([base,elbow,knuckle,joint],[.025,.022,.017,.008],5);
      else if(i%2===0)limb([base,knuckle,joint],[.027,.019,.006],3);

      for(let k=i;k<count;k+=n){
        const rad=Math.sqrt((k+r(.25,.9))/count);
        const az=a+r(-.32,.32);
        const radius=rad*(.89+.08*Math.sin(az*5+fanPhase)+r(-.09,.10));
        const ex=rx*Math.cos(az)*radius, ez=rz*Math.sin(az)*radius;
        const amount=Math.sqrt(Math.max(0,1-radius*radius));
        const height=h*(amount-.63)+r(-.119,.087)+.054*Math.sin(az*3+fanPhase);
        const p=new V(x+ex,y+height+tilt*ex,z+ez);
        if(!simple){
          const src=rad>.54?joint:knuckle;
          const mid=src.clone().lerp(p,.62).add(new V(r(-.07,.07),-.073,r(-.07,.07)));
          limb([src,mid,p],[.012,.008,.003],3);
        }
        const value=Math.min(.99,Math.max(0,.44+height*1.2+(y-3.9)*.088+bias+r(-.17,.15)));
        const color=value<.48 ? shade.clone().lerp(middle,value/.48):middle.clone().lerp(sun,(value-.48)/.52);
        const intensity=r(.78,1.26), branches=simple?7:18;
        const scale=(simple?1.45:1)*(.59+size*.43)*r(.87,1.16);
        for(let j=0;j<branches;j++) {
          const dirA=az+2.39996*j+r(-.28,.28);
          const elev=r(.06,1.1)+(j%6===0?.33:0);
          const dir=new V(Math.cos(dirA)*Math.cos(elev),Math.sin(elev),Math.sin(dirA)*Math.cos(elev));
          dir.x+=ex*.56;dir.z+=ez*.57;dir.normalize();
          const normal=new V(dir.x+ex,1.05+dir.y*.92,dir.z+ez).normalize();
          const l=scale*r(.226,.408);
          const q=color.clone().multiplyScalar(intensity*r(.69,1.31)*(.78+dir.y*.44));
          if(rand()<.09)q.lerp(sun,.25);
          spray(p,dir,normal,l,q,j*.85+r(-.4,.4));
        }
      }
    }
  }

  pad(-3.48,3.00,.25,.8,.67,.39,.16,[-3.44,2.75,.28]);
  pad(-2.87,2.78,1.16,.71,.47,.36,-.12,[-2.78,2.56,1.14]);
  pad(-2.15,3.07,-.27,.74,.69,.43,-.12,[-1.72,2.8,-.36]);
  pad(1.23,3.56,-.58,.77,.81,.42,-.09,[1.24,3.27,-.55]);
  pad(1.31,3.12,.61,.52,.6,.28,.08,[1.29,2.87,.59]);
  pad(-2.76,4.14,-.9,.86,.73,.42,.12,[-2.58,3.87,-.97]);
  pad(-1.69,3.53,-1.48,.65,.58,.38,.10,[-1.60,3.25,-1.41]);
  pad(-1.56,3.85,1.29,.80,.54,.36,.12,[-1.32,3.60,1.02]);
  pad(.41,4.72,.01,.93,.72,.53,-.19,[.26,4.48,.01]);
  pad(-1.96,4.98,-.95,.89,.72,.38,.19,[-1.62,4.61,-.56]);
  pad(-.47,4.77,.88,.68,.58,.35,.07,[-.56,4.49,.64]);
  pad(-2.21,4.59,.46,.68,.70,.43,.14,[-2.04,4.43,.26]);
  pad(-.23,4.02,-1.35,.75,.62,.38,-.05,[-.09,3.79,-1.17]);
  pad(-1.13,5.44,-.13,1.04,.85,.51,.09,[-1.25,5.26,-.07]);

  const trunk=wood.mesh(new THREE.MeshStandardMaterial({vertexColors:true,map:bark(),roughness:.94}));
  const foliage=new THREE.MeshStandardMaterial({vertexColors:true,map:sprays(),alphaTest:.32,side:THREE.DoubleSide,roughness:.9});
  // Normals describe a whole spray, not the paper-thin plane holding its mask.
  foliage.onBeforeCompile=(shader)=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',THREE.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;', ''));
  };
  const crown=needles.mesh(foliage);
  trunk.name='松干';crown.name='松针';
  root.add(trunk,crown);
  return root;
}
