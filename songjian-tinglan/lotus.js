import * as THREE from 'three';

const {sin,cos,PI}=Math,TAU=2*PI;
const C=h=>new THREE.Color(h);
const mix=(a,b,t)=>a+(b-a)*t;

function batch(){
  const base=[],open=[],indices=[],colors=[];
  function vertex(p,c,q=p){
    base.push(...p);open.push(...q);colors.push(c.r,c.g,c.b);
    return base.length/3-1;
  }
  function quad(i,j,k,l){indices.push(i,j,k,i,k,l)}
  function finish(material,morph=false){
    const meshData=points=>{
      const g=new THREE.BufferGeometry();
      g.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
      g.setIndex(indices);g.computeVertexNormals();return g;
    };
    const g=meshData(base);
    g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    if(morph){
      const other=meshData(open);
      for(const key of ['position','normal'])g.morphAttributes[key]=[other.attributes[key]];
    }
    g.computeBoundingSphere();
    const mesh=new THREE.Mesh(g,material);
    mesh.receiveShadow=true;
    return mesh;
  }
  return {vertex,quad,finish};
}

export function makeLotus(seed=1){
  let s=(seed+35)*53233;
  const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
  const root=new THREE.Group(),green=batch(),floral=batch();
  root.name='荷塘';
  // Each entry describes a horizontal section of a stem, droplet or seed head.
  function lathe(group,rings,n){
    let previous,current;
    for(const [x,y,z,r,c] of rings){
      for(let j=0;j<n;j++){
        const angle=TAU*j/n;
        const k=group.vertex([x+sin(angle)*r,y,z+cos(angle)*r],c);
        if(!j)current=k;
      }
      if(previous!==undefined)for(let j=0;j<n;j++) {
        const next=(j+1)%n;
        group.quad(previous+j,previous+next,current+next,current+j);
      }
      previous=current;
    }
  }
  function stalk(x,y,z,r){
    const dx=(rnd()-.5)*.20,dz=(rnd()-.5)*.15;
    lathe(green,[
      [x+dx,-.015,z+dz,r,C(0x34594a)],
      [x+dx*.34,y*.56,z+dz*.36,r*.87,C(0x5b823b)],
      [x,y,z,r*.92,C(0x9fa844)]
    ],5);
  }
  function pad(x,z,R,y,raised){
    const angle=TAU*rnd(),tip=raised?.46+rnd()*.24:.04;
    const skew=.79+.23*rnd(),cut=.025+rnd()*.28,phase=TAU*rnd();
    const emerald=C(0x23665a).lerp(C(0x91af47),rnd()*.83);
    const n=R>.17?32:20;
    let last;
    for(const amount of [0.003,.44,.84,1]){
      for(let j=0;j<=n;j++){
        const a=angle+(TAU-cut)*j/n;
        const scallop=1+.043*sin(5*a+phase)+.029*sin(8*a)-.12*(j===0||j===n);
        const r=amount*R*scallop;
        const pleat=.7*sin(4*a+phase)+.38*sin(9*a+phase);
        const cup=raised?.31:.028;
        const h=y+r*(cos(a-angle)*tip+cup*amount+pleat*amount*(raised?.1:.023));
        const tint=emerald.clone().multiplyScalar(.62+amount*.42+.1*cos(3*a+phase));
        if(j%4===0)tint.lerp(C(0xb8cc6e),(.1+.09*(1-amount)));
        if(amount===1)tint.lerp(C(0xbed267),.11);
        if(amount<.01)tint.lerp(C(0xc8cc71),.48);
        const i=green.vertex([x+r*sin(a),h,z+r*skew*cos(a)],tint);
        if(last!==undefined&&j>0)green.quad(i-n-2,i-1,i,i-n-1);
      }
      last=amount;
    }
    if(raised)stalk(x,y+.005,z,.009);
  }

  // A loose crescent of leaves with smaller pads breaking away from its ends.
  const pads=[];
  const sign=rnd()<.5?1:-1;
  for(let i=0;i<280&&pads.length<27;i++){
    const x=(rnd()-.5)*2.63;
    const z=(rnd()-.5)*.79+.31*(x*x/1.85-.44);
    const r=Math.min(1.44-Math.abs(x),.62-Math.abs(z),(.19+.091*rnd())*(1-.58*(i/65>.99?1:i/65))*(1-.22*Math.abs(x)));
    if(r<.064||pads.some(([a,b,c])=>Math.hypot(a-x,(b-z)*1.1)<.90*(c+r)))continue;
    pads.push([x,z,r]);
    pad(x,z,r,.023+.009*rnd(),false);
  }
  pad(-sign*.41,-.22,.285,.153,true);
  pad(sign*.62,-.27,.24,.197,true);

  function lotus(x,y,z,scale,opening,full,lean,hero=false){
    stalk(x,y+.02,z,.014*scale);
    const offset=rnd()*TAU, blush=rnd();
    const heart=C(0xffd796),ivory=C(0xfff5e9).lerp(C(0xffc2da),blush*.56);
    const edge=C(0xfa6b99).lerp(C(0xc93368),blush*.56);
    // Petals interpolate between a curved closed bud and spreading layers.
    // The inner petals stay upright even in a fully opened flower.
    const layers=hero?[11,9,7,5]:[8,7,5];
    for(let l=0;l<layers.length;l++){
      const count=layers[l],f=l/(layers.length-1);
      const n=hero?6:4,m=hero?4:3;
      for(let i=0;i<count;i++){
        const angle=offset+TAU*(i+(l%2)*.45)/count+.09*rnd();
        const sn=sin(angle),co=cos(angle);
        const variation=.91+.16*rnd(),twist=.26*(rnd()-.5);
        const length=(.266-.088*f)*variation;
        const flare=(.079-.03*f)*(1+.1*(rnd()-.5));
        const tipshade=ivory.clone().lerp(edge,.13*rnd());
        for(let u=0;u<=n;u++){
          const t=u/n,bow=sin(PI*t),width=flare*(.025+Math.pow(bow,.79));
          for(let j=0;j<=m;j++){
            const w=j/m*2-1,w2=w*w;
            function position(spread){
              const amount=spread*(1-.53*f);
              const side=width*w*(.76+.24*amount)+twist*t*.075;
              let radius=.022-.008*f+length*mix(.263*bow+.068*t,t,amount);
              radius-=.015*w2*bow;
              let height=.016*f+length*mix(.956*t,.15*t+.17*t*t+.10*bow,amount);
              height+=.027*w2*bow+.01*w*bow;
              const xx=sn*radius+co*side, zz=co*radius-sn*side;
              return [x+scale*(xx+lean*height),y+scale*(height-lean*xx-.085*zz),z+scale*(zz+.085*height)];
            }
            const tint=heart.clone().lerp(tipshade,Math.min(1,t*2.55));
            tint.lerp(edge,Math.min(1,.73*Math.pow(t,3)+w2*.19+.12*(1-f)));
            tint.multiplyScalar((.63+.42*Math.min(1,t*3))*(.97+.045*cos(w*PI*2)));
            const k=floral.vertex(position(opening),tint,position(full));
            if(j>0&&u>0)floral.quad(k-m-2,k-1,k,k-m-1);
          }
        }
      }
    }
    const stemColor=C(0xc88f20),gold=C(0xffc236),light=C(0xffeb83);
    const ring=(a,r,h,d,c)=>[x+(r*sin(a)+lean*h)*scale,y+h*scale,z+(r*cos(a)+.085*h)*scale,d*scale,c];
    lathe(floral,[ring(0,0,.022,.014,stemColor),ring(0,0,.075,.037,gold),ring(0,0,.079,.0001,light)],10);
    const numStamens=hero?22:11;
    for(let j=0;j<numStamens;j++){
      const a=TAU*j/numStamens,r=.045+.013*rnd(),h=.08+.028*rnd();
      lathe(floral,[ring(a,.018,.026,.003,stemColor),ring(a,r,h-.012,.005,gold),ring(a,r,h,.006,light),ring(a,r,h+.005,.001,gold)],3);
    }
  }
  lotus(0,.291,0,1,.78,1,.04,true);
  lotus(-sign*(.70+rnd()*.14),.183+rnd()*.1,.035,.69,.12,.95,-sign*.16);
  lotus(sign*.91,.137+rnd()*.072,.095,.63,.43,.92,sign*.14);
  lotus(sign*.36,.36,-.195,.58,0,.67,sign*.12);
  lotus(-sign*1.126,.145,.214,.40,.015,.27,-sign*.16);

  const leaves=green.finish(new THREE.MeshPhongMaterial({vertexColors:true,side:THREE.DoubleSide,shininess:30,specular:0x1c2b21}));
  const petals=floral.finish(new THREE.MeshPhongMaterial({vertexColors:true,side:THREE.DoubleSide,shininess:13,specular:0x2e191f,emissive:0x471420}),true);
  leaves.name='荷叶';petals.name='莲花';root.add(leaves,petals);
  const phase=rnd()*TAU;
  function update(t,bloom=0){
    const pulse=.5+.5*sin(.79*t+phase);
    petals.morphTargetInfluences[0]=Math.min(1,Math.max(0,bloom)*.985+.015*pulse);
    petals.position.y=(pulse-.5)*.005;
    leaves.position.y=.002*sin(t*.88+phase);
  }
  update(0);
  return {root,update};
}
