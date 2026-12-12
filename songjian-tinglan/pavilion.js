import * as THREE from 'three';

// A six-sided, single-eave pavilion. All measures are local to the stone plinth.
// Each rigid collection is batched in place. The bells and lamps keep their pivots.
export function makePavilion() {
  const {sin, cos, PI, sqrt} = Math, T = 2*PI, A = T/6, H = sqrt(.75);
  const root = new THREE.Group();
  root.name = '松间亭';
  const v=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
  const up=v(0,1,0);
  const colors=new Map();
  function ink(c, k=1) {
    if (!colors.has(c)) colors.set(c, new THREE.Color(c));
    return colors.get(c).clone().multiplyScalar(k);
  }
  // Local coordinates of a bay. x follows the front beam and d measures depth.
  const at=(a,x,y,d)=>v(cos(a)*x+sin(a)*d,y,-sin(a)*x+cos(a)*d);
  function batch(){return {p:[],n:[],c:[]}}
  let b=batch();
  function vertex(p,n,c){
    b.p.push(p.x,p.y,p.z); b.n.push(n.x,n.y,n.z); b.c.push(c.r,c.g,c.b);
  }
  const norm=(p,q,r)=>q.clone().sub(p).cross(r.clone().sub(p)).normalize();
  function tri(p,q,r,c,n=norm(p,q,r)){
    vertex(p,n,c); vertex(q,n,c); vertex(r,n,c)
  }
  function face(p,q,r,s,c,np=norm(p,q,r),nq=np,nr=np,ns=np){
    vertex(p,np,c);vertex(q,nq,c);vertex(r,nr,c);
    vertex(p,np,c);vertex(r,nr,c);vertex(s,ns,c)
  }
  function assemble(parent,name,mat,cast=true,cache=false){
    const g=new THREE.BufferGeometry();
    for(const [k,arr] of [['position',b.p],['normal',b.n],['color',b.c]])
      g.setAttribute(k,new THREE.Float32BufferAttribute(arr,3));
    const mesh=new THREE.Mesh(g,mat);
    mesh.castShadow=cast;mesh.receiveShadow=cast;mesh.name=name; parent.add(mesh);
    if(!cache) b=batch();
    return mesh;
  }
  const makeMat=(roughness,metalness=0)=>new THREE.MeshStandardMaterial({
      side:THREE.DoubleSide, vertexColors:true,roughness,metalness
  });
  const wood=makeMat(.72), stone=makeMat(.9), roof=makeMat(.52,.08), metal=makeMat(.44,.32);
  const sienna=ink(0x873c24), coating=ink(0xae5431), walnut=ink(0x52271c),
    dark=ink(0x361d18), jade=ink(0x235051), blue=ink(0x333f46),
    amber=ink(0xcca45b), golden=ink(0xf3c77d), ochre=ink(0xa36b34),
    mortar=ink(0x8e8677),chalk=ink(0xd8d1ba),limestone=ink(0xb5ae99);
  // Turned mouldings. Each profile carries the colour of the course above it.
  function turn(o,profile,N=12,phase=0,smooth=true,cap=true){
    const point=(j,i)=>at(phase+j*T/N,0,profile[i][0],profile[i][1]).add(o);
    for(let j=0;j<N;j++){
      let p=point(j,0), q=point(j+1,0);
      if(cap && profile[0][1])tri(o.clone().setY(p.y),q,p,profile[0][2]);
      for(let i=1;i<profile.length;i++){
        const r=point(j+1,i),s=point(j,i),c=profile[i-1][2];
        if(smooth){
          const dr=profile[i][1]-profile[i-1][1],dy=profile[i][0]-profile[i-1][0];
          const a=at(phase+j*T/N,0,-dr,dy).normalize(), d=at(phase+(j+1)*T/N,0,-dr,dy).normalize();
          face(p,q,r,s,c,a,d,d,a)
        }else face(p,q,r,s,c);
        p=s;q=r;
      }
      if(cap && profile[profile.length-1][1]) tri(o.clone().setY(p.y),p,q,profile[profile.length-2][2],up);
    }
  }
  const ring=(p,y,h,r,c,n=12)=>turn(p,[[y,r,c],[y+h,r]],n);
  function box(a,x,y,z,w,h,d,c,roll=0) {
    let a1=at(a,w*.5*cos(roll),w*.5*sin(roll),0),a2=at(a,-h*.5*sin(roll),h*.5*cos(roll),0),
      a3=at(a,0,0,d*.5), o=at(a,x,y,z);
    const pts=[];
    for(let i=0;i<8;i++)pts.push(o.clone().addScaledVector(a1,i&1?1:-1).addScaledVector(a2,i&2?1:-1).addScaledVector(a3,i&4?1:-1));
    for(const [i,j,k,l] of [[0,2,3,1],[4,5,7,6],[1,3,7,5],[0,4,6,2],[2,6,7,3],[0,1,5,4]])face(pts[i],pts[j],pts[k],pts[l],c);
  }
  // A strip with constant section swept along a meridian or curved fascia.
  function rod(points,r,c,N=6,vertical=false,cap=true){
    let prev=null,lastX=null;
    for(let i=0;i<points.length;i++){
      let p=points[i],t=points[Math.min(i+1,points.length-1)].clone().sub(points[Math.max(0,i-1)]).normalize();
      let x=t.clone().cross(vertical?v(1):up).normalize();
      if(lastX && x.dot(lastX)<0) x.negate();
      lastX=x;
      const y=t.clone().cross(x);
      const rad=typeof r==='function'?r(i):r;
      let pts=[];
      for(let j=0;j<N;j++){
        let dir=x.clone().multiplyScalar(cos(j*T/N)).addScaledVector(y,sin(j*T/N));
        pts.push(p.clone().addScaledVector(dir,rad));
      }
      for(let j=0;j<N;j++){
        let k=(j+1)%N;
        if(prev)face(prev[j],prev[k],pts[k],pts[j],c);
        if(cap && i===0)tri(p,pts[k],pts[j],c);
        if(cap && i===points.length-1)tri(p,pts[j],pts[k],c);
      }
      prev=pts;
    }
  }
  // Foundation courses and the inset flagstones.
  turn(v(),[[-.11,1.91,mortar],[.04,1.91,limestone],[.07,1.86,mortar],[.16,1.86,mortar],
      [.18,1.925,limestone],[.225,1.925,chalk],[.25,1.895]],6,A/2,false);
  for(let i=0;i<6;i++){
    const a=i*A;
    for(let j=-2;j<=2;j++){
      const x=j*.362;
      box(a,x,.108,1.61,.353,.068,.012,ink(0xb1a592,1+.11*cos(i+j*7)));
      box(a,x,.25,1.53,.357,.006,.21,ink(0xcac4b0,.93+.08*cos(i-j*4)));
    }
    for(let j=1;j<5;j++){
      const r1=(j-1)*.407, r2=j*.407;
      const p=at(a,-r1*.5,.252,r1*H), q=at(a,r1*.5,.252,r1*H);
      const s=at(a,-r2*.5,.252,r2*H), r=at(a,r2*.5,.252,r2*H);
      const slab=ink(0xc2b8a5,.96+.08*sin(i+j*5));
      if(j===1) tri(p,s,r,slab,up);
      else face(p,s,r,q,slab,up);
    }
    const o=at(a+A/2,0,0,1.51);
    turn(o,[[.25,.15,mortar],[.29,.15,chalk],[.309,.126,limestone],[.352,.123,chalk],[.378,.14,chalk],[.39,.14]],10);
  }
  box(0,0,.06,1.88,1.26,.12,.49,limestone);
  box(0,0,.117,1.88,1.28,.024,.49,chalk);
  box(0,0,.18,1.755,1.2,.11,.25,limestone);
  box(0,0,.239,1.755,1.22,.022,.26,chalk);
  assemble(root,'石台',stone);

  const span=1.51, z=span*H;
  for(let i=0;i<6;i++){
    const a=i*A, e=a+A/2, post=at(e,0,0,span);
    turn(post,[[.38,.104,dark],[.435,.104,ochre],[.45,.1,sienna],[.48,.088,sienna],[1.93,.078,amber],
      [1.949,.079,sienna],[2.025,.105,walnut],[2.065,.11]],14);
    box(a,0,2.09,z,1.58,.115,.147,sienna);
    box(a,0,2.099,z+.074,1.45,.064,.009,jade);
    box(a,0,2.1,z+.08,1.3,.013,.006,amber);
    box(a,0,2.158,z,1.6,.034,.176,ochre);
    box(a,0,2.279,z+.043,1.76,.11,.195,sienna);
    box(a,0,2.331,z+.058,1.79,.035,.219,dark);
    box(a,0,2.415,z+.17,1.91,.14,.185,walnut);
    // Crown block and stepped, interlocking bracket arms.
    for(let j=0;j<4;j++){
      let y=2.055+j*.098;
      box(e,0,y,1.505+j*.084,.255+j*.095,.087,.255+j*.166,[sienna,jade,coating,walnut][j]);
      box(e,0,y+.035,1.51+j*.084,.28+j*.095,.023,.276+j*.166,[ochre,amber,ochre,coating][j]);
      for(let s of [-1,1])box(e,s*(.09+j*.045),y+.06,1.55+j*.13,.091,.071,.151,coating);
    }
    for(let s of [-1,1]){
      // Carved diagonal corner braces with nested diamond fretwork.
      box(a,s*.538,1.933,z,.37,.056,.082,sienna,-s*.75);
      box(a,s*.552,1.964,z+.043,.325,.015,.012,amber,-s*.75);
      box(a,s*.605,1.994,z,.14,.065,.073,walnut);
      box(a,s*.673,1.839,z,.074,.057,.091,walnut);
      for(let k=0;k<3;k++) {
        box(a,s*(.24+k*.113),2.202,z+.034,.068,.068,.058,coating,PI/4);
        box(a,s*(.24+k*.113),2.202,z+.067,.034,.034,.019,amber,PI/4);
      }
    }
    box(a,0,2.161,z+.126,.368,.177,.044,amber);
    box(a,0,2.161,z+.131,.345,.156,.05,jade);
    for(let k=-1;k<=1;k++)box(a,.081*k,2.16,z+.161,.049,.049,.011,golden,PI/4);
    if(i===0)continue;
    // Continuous side seats and open balustrades.
    box(a,0,.542,z-.072,1.4,.062,.25,sienna);
    box(a,0,.505,z+.052,1.4,.023,.025,ochre);
    box(a,0,.817,z+.025,1.4,.067,.081,coating);
    box(a,0,.778,z+.031,1.4,.022,.068,walnut);
    for(const s of [-1,1]){
      box(a,s*.51,.383,z-.051,.078,.275,.147,walnut);
      box(a,s*.463,.684,z+.024,.055,.234,.063,sienna);
    }
    for(let k=-2;k<=2;k++){
      let x=k*.252;
      for(const s of [-1,1]){
        box(a,x+s*.047,.73,z+.023,.143,.02,.032,sienna,-s*PI/4);
        box(a,x+s*.047,.623,z+.023,.143,.02,.032,sienna,s*PI/4);
      }
      box(a,x,.676,z+.023,.054,.054,.027,ochre,PI/4);
    }
  }
  // Tea table, three stools and cups.
  turn(v(0,0,-.14),[[.25,.21,walnut],[.318,.19,sienna],[.344,.1,sienna],[.615,.13,walnut],[.66,.341,sienna],[.695,.351,ochre],[.71,.351]],8,A/2,false);
  for(let i=0;i<3;i++){
    const stool=at(i*2*A+PI,0,0,.61); stool.z-=.14;
    turn(stool,[[.25,.114,walnut],[.29,.097,sienna],[.43,.091,walnut],[.463,.139,coating],[.496,.14]],8);
    const cup=at(i*2*A+PI,0,0,.195); cup.z-=.14;
    turn(cup,[[.709,.024,chalk],[.755,.043,ochre],[.755,.031,walnut],[.744,.027]],8);
  }
  const teapot=v(0,0,-.14);
  turn(teapot,[[.71,.052,jade],[.748,.08,jade],[.79,.065,amber],[.798,.059,jade],[.814,.019,amber],[.83,.015]],10);
  rod([v(.06,.75,-.14),v(.099,.768,-.14),v(.123,.808,-.14)],j=>.019-j*.004,jade,6);
  assemble(root,'木构与茶席',wood);

  // Concave sweep along each slope, and progressively more lift at the hips.
  // u is transverse, r is measured along the roof from apex to drip line.
  const R=2.49;
  const height=(u,r)=>2.43+1.265*Math.pow(1-r,2.16)+.426*u**4*r**4;
  const roofPt=(a,u,r,h=0)=>at(a,R*.5*r*u,height(u,r)+h,R*H*r);
  const roofN=(a,u,r)=>at(a,-(4*.426*u**3*r**3)/(.5*R),1,(2.16*1.265*(1-r)**1.16)/(R*H)).normalize();
  for(let i=0;i<6;i++){
    const a=i*A, e=a+A/2;
    const nr=16,nu=20;
    for(let k=0;k<nu;k++) {
      let u=k*2/nu-1,w=u+2/nu;
      const c=ink(0x41545e, .92+.11*sin(k*7+i*3));
      const ridge=[],soffit=[];
      for(let j=0;j<=nr;j++) {
        let r=.0475+.9525*j/nr, p=roofPt(a,u,r), q=roofPt(a,w,r);
        ridge.push(roofPt(a,u,r,.007));
        soffit.push(roofPt(a,u,r,-.114));
        if(j<nr) {
          let f=.0475+.9525*(j+1)/nr;
          face(p,roofPt(a,u,f),roofPt(a,w,f),q,c,
            roofN(a,u,r),roofN(a,u,f),roofN(a,w,f),roofN(a,w,r));
          if(j>=7){
            // Fine horizontal lips at the lower end of each overlapping tile.
            face(p,roofPt(a,u,r+.006,.009),roofPt(a,w,r+.006,.009),q,blue);
          }
          if(k%2===0){
            face(roofPt(a,u,r,-.091),roofPt(a,u+4/nu,r,-.091),roofPt(a,u+4/nu,f,-.091),
                 roofPt(a,u,f,-.091),j<11?dark:walnut);
          }
        }
      }
      if(k>0) {
        rod(ridge,j=>.004+.02*(j/nr)**.61,ink(0x607884,.9+.125*sin(k*11+i*5)),5);
        if(k%2===0)rod(soffit.slice(8),j=>.018+.0015*j,coating,4);
        let p=roofPt(a,u,1,.008);
        rod([p,p.clone().add(at(a,u*.014,0,.027))],.029,blue,8);
        rod([p.clone().add(at(a,u*.014,0,.027)),p.clone().add(at(a,u*.015,0,.03))],.014,ink(0x95a6a0),6);
      }
      const p=roofPt(a,u,1), q=roofPt(a,w,1);
      face(p,roofPt(a,u,1,-.111),roofPt(a,w,1,-.111),q,blue);
    }
    const edge=Array.from({length:nu+1},(_,j)=>roofPt(a,j*2/nu-1,1,-.102));
    rod(edge,.04,ink(0x233841),6);
    edge.forEach(p=>p.y-=.033);
    rod(edge,.013,ochre,5);
    edge.forEach(p=>p.y-=.034);
    rod(edge,.033,sienna,5);
    const hip=Array.from({length:23},(_,j)=>roofPt(a,1,.03+.97*j/22,.054));
    hip.push(at(e,0,3.012,2.59),at(e,0,3.16,2.652),at(e,0,3.238,2.673));
    rod(hip,j=>j<22?.067:.073-(j-22)*.021,ink(0x243843),8);
    rod(hip.map(p=>p.clone().addScaledVector(up,.058)),j=>j<22?.027:.024-(j-22)*.006,ink(0x708593),6);
    rod(hip.slice(11,23).map(p=>p.clone().addScaledVector(up,-.079)),.068,ink(0x293740),5);
    rod(hip.slice(12,23).map(p=>p.clone().addScaledVector(up,-.145)),.049,sienna,6);
    // Small ceramic scroll immediately within each raised corner.
    const curl=[at(e,0,2.92,2.53),at(e,0,3.008,2.506),at(e,0,3.039,2.435),
         at(e,0,2.988,2.388),at(e,0,2.963,2.42)];
    rod(curl,j=>.036-j*.006,blue,6);
  }
  turn(v(),[[3.47,.228,blue],[3.624,.208,blue],[3.652,.243,ink(0x577078)],[3.7,.208,blue],
    [3.73,.152,ochre],[3.766,.166,blue],[3.786,.134,blue],[3.841,.114,amber],[3.866,.126,blue],
    [3.92,.168,ink(0x364e57)],[3.992,.159,blue],[4.055,.087,ochre],[4.078,.079,blue],
    [4.131,.043,blue],[4.235,.007]],16);
  assemble(root,'六角攒尖瓦顶',roof);

  // Hanging bronze bells, reused geometry with independent pivots.
  const bell=new THREE.Group();
  ring(v(),-.15,.154,.008,walnut,6);
  turn(v(),[[-.235,.062,amber],[-.217,.061,ochre],[-.191,.044,ochre],
    [-.156,.041,amber],[-.134,.014]],8);
  ring(v(),-.29,.062,.005,ochre,4);
  box(0,0,-.329,0,.053,.11,.005,ink(0xf3d799),.06);
  assemble(bell,'檐铃',metal,false);
  const bells=[];
  for(let i=0;i<6;i++){
    const obj=i===0?bell:bell.clone();
    obj.position.copy(at(i*A+A/2,0,2.67,2.44));
    obj.rotation.y=A*i+A/2;root.add(obj);bells.push(obj);
  }
  // Silk lamps with scalloped ribs and a silk fringe.
  const lamp=new THREE.Group(), silk=makeMat(.74);
  silk.emissive.set(0xff7e1c);
  const shape=[[-.413,.066,ink(0xa12812)],[-.393,.103,ink(0xd94413)],
    [-.35,.125,ink(0xef5716)],[-.276,.13,ink(0xf4681d)],
    [-.206,.125,ink(0xd94214)],[-.163,.104,ink(0xb73418)],[-.141,.068]];
  turn(v(),shape,16);
  assemble(lamp,'纱灯',silk,false);
  ring(v(),-.16,.167,.008,dark,6);
  ring(v(),-.155,.038,.068,amber);
  ring(v(),-.427,.029,.068,ochre);
  ring(v(),-.458,.035,.026,amber,8);
  turn(v(),[[-.606,.023,ink(0xb6270c)],[-.473,.012,ink(0xc43817)],[-.455,.016]],7);
  for(let k=0;k<8;k++)
    rod(shape.map(([y,r])=>at(k*T/8,0,y,r+.001)),.0034,ochre,4,true);
  assemble(lamp,'灯穗',metal,false);
  const px=new Uint8Array(64*64*4);
  for(let i=0;i<64*64;i++){
    const d=((i%64-31.5)**2+((i>>6)-31.5)**2)/1024;
    px.set([255,255,255,Math.round(255*Math.max(0,(Math.exp(-5*d)-.007)))],4*i);
  }
  const tex=new THREE.DataTexture(px,64,64); tex.magFilter=THREE.LinearFilter; tex.needsUpdate=true;
  const aura=new THREE.SpriteMaterial({map:tex,color:0xff962a,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false});
  const glow=new THREE.Sprite(aura);glow.position.set(0,-.275,0);glow.scale.set(1.28,1.36,1);lamp.add(glow);
  const lamps=[];
  for(const s of [-1,1])for(const d of [-1,1]){
    const obj=lamps.length?lamp.clone():lamp;
    obj.position.set(s*.85,2.253,d*1.55);obj.scale.setScalar(d<0?.88:1.15);
    root.add(obj);lamps.push(obj);
  }
  function update(t,night,lit,chime){
    const power=Math.min(1,night*.53+lit);
    silk.emissiveIntensity=.074+power*(1.84+.076*sin(t*7.2)+.041*cos(t*9.7));
    aura.opacity=power*(.48+.04*sin(t*5));
    for(let i=0;i<lamps.length;i++){
      lamps[i].rotation.z=.035*sin(t*1.74+i)+.095*chime*sin(t*5+i);
      lamps[i].rotation.x=.02*cos(t*1.11+i*.67);
    }
    for(let i=0;i<bells.length;i++){
      bells[i].rotation.z=.059*sin(t*2.07+i)+.54*chime*sin(t*10+i*2.5);
      bells[i].rotation.x=.04*sin(t*1.69-i)+.23*chime*cos(t*9+i);
    }
  }
  update(0,0,0,0);
  return {root,update};
}
