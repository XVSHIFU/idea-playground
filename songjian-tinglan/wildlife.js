import * as THREE from 'three';

const {sin,cos,PI}=Math, TAU=2*PI;
const X=new THREE.Vector3(1,0,0), Y=new THREE.Vector3(0,1,0);
const clamp=n=>Math.max(0,Math.min(1,n));
const ease=n=>(n=clamp(n),n*n*(3-2*n));
const mix=(a,b,u)=>a+(b-a)*u;
const color=c=>new THREE.Color(c);

// A loft follows a centerline, with a separate pair of radii at each knot.
// Rings share their seam vertices so the sun moves smoothly over the forms.
function lofts(){
  const points=[],colors=[],indices=[];
  function add(knots,n,tint,axis=X,subdiv=1){
    let path=knots;
    if(subdiv>1){
      path=[];
      for(let i=0;i<knots.length-1;i++){
        const a=knots[Math.max(i-1,0)],b=knots[i],c=knots[i+1],d=knots[Math.min(i+2,knots.length-1)];
        for(let j=0;j<subdiv;j++){
          const t=j/subdiv;
          path.push(b.map((v,k)=>v+.5*t*((c[k]-a[k])+t*((2*a[k]-5*v+4*c[k]-d[k])+t*(3*v-a[k]-3*c[k]+d[k])))));
        }
      }
      path.push(knots.at(-1));
    }
    const base=points.length/3, fixed=typeof tint==='function'?null:color(tint);
    const tangent=new THREE.Vector3(),side=new THREE.Vector3(),up=new THREE.Vector3(),p=new THREE.Vector3();
    path.forEach((q,i)=>{
      const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];
      tangent.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();
      up.crossVectors(tangent,Math.abs(axis.dot(tangent))>.99?Y:axis).normalize();
      side.crossVectors(up,tangent);
      for(let j=0;j<n;j++){
        const ang=j*TAU/n;
        p.set(q[0],q[1],q[2]).addScaledVector(side,Math.max(.00002,q[3])*cos(ang)).addScaledVector(up,Math.max(.00002,q[4]??q[3])*sin(ang));
        points.push(p.x,p.y,p.z);
        const c=fixed||tint(p,i/(path.length-1),ang);
        colors.push(c.r,c.g,c.b);
        if(i>0){
          const k=base+(i-1)*n, u=k+j, v=k+(j+1)%n;
          indices.push(u,v,u+n,v,v+n,u+n);
        }
      }
    });
  }
  function oval(x,y,z,rx,ry,rz,tint,n=10,m=6){
    const rings=[];
    for(let j=0;j<=m;j++){
      const t=PI*j/m;
      rings.push([x,y,z-rz*cos(t),rx*sin(t),ry*sin(t)]);
    }
    add(rings,n,tint);
  }
  function mesh(radius,fish=false){
    const geom=new THREE.BufferGeometry();
    const attr=new THREE.Float32BufferAttribute(points,3).setUsage(THREE.DynamicDrawUsage);
    geom.setAttribute('position',attr);
    geom.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    geom.setIndex(indices);
    geom.computeVertexNormals();
    geom.attributes.normal.setUsage(THREE.DynamicDrawUsage);
    geom.boundingSphere=new THREE.Sphere(new THREE.Vector3(),radius);
    const obj=new THREE.Mesh(geom,new THREE.MeshPhongMaterial({
      vertexColors:true,side:THREE.DoubleSide,shininess:fish?45:9,specular:fish?0x533b2a:0x181916,
    }));
    obj.castShadow=!fish;
    obj.receiveShadow=true;
    return obj;
  }
  return {points,add,oval,mesh};
}

export function makeEgret(seed=0){
  const root=new THREE.Group(), s=lofts(), off=2.39996*seed;
  const white=0xfffcf1,ivory=0xfffefb,silver=0xe1ebf2,feet=0xe3a332;
  const {add,oval,points}=s;
  // White mantle, breast, tail and the down covering the tops of the legs.
  add([[0,.011,-.257,0,0],[0,.022,-.188,.039,.036],[0,.017,-.101,.074,.072],
       [0,-.001,-.004,.093,.103],[0,-.009,.07,.081,.1],[0,.008,.13,.052,.067],[0,.022,.157,0,0]],
      16,p=>color(silver).lerp(color(white),ease(.55+p.y*6)),X,3);
  for(let i=-3;i<=3;i++){
    const k=i/3;
    add([[.029*k,.048,-.08,.006,.023],[.042*k,.049-.014*k*k,-.193,.007,.021],[.05*k,.021,-.282+.027*k*k,.001,.0004]],
      6,i%2?silver:white,Y,2);
  }
  const neckStart=points.length;
  function neck(g,flying){
    const path=flying?
      [[0,-.012,.084,.074,.078],[0,-.016,.162,.062,.063],[0,.009,.202,.044,.04],
       [0,.048,.195,.032,.033],[0,.078,.158,.027,.027],[0,.112,.165,.025,.025],
       [0,.13,.207,.031,.032],[0,.132,.25,.039,.04]]:
      [[0,-.012,.084,.074,.078],[0,.063,.121,.059,.062],[0,.119,.161,.043,.041],
       [0,.178,.151,.029,.032],[0,.252,.091,.024,.026],[0,.34,.097,.022,.022],
       [0,.397,.144,.029,.028],[0,.422,.196,.035,.038]];
    g.add(path,11,(p,t)=>color(silver).lerp(color(ivory),ease(.12+t*2.7)),X,3);
  }
  neck(s,false);
  const extended=lofts();
  neck(extended,true);
  const folded=extended.points;
  const headStart=points.length;
  // The occipital plumes point in the opposite direction to the tapered bill.
  oval(0,.423,.198,.046,.048,.062,ivory,14,9);
  for(const d of [-1,1]){
    add([[d*.015,.451,.194,.011],[d*.022,.452,.147,.009],[d*.014,.437,.086,.004],[d*.012,.416,.047,.0002]],5,white,X,2);
    oval(d*.037,.427,.218,.011,.012,.014,0xe7a42c);
    oval(d*.044,.429,.221,.007,.0085,.0085,0x18222a);
    oval(d*.049,.433,.223,.002,.002,.002,ivory,6,4);
  }
  add([[0,.421,.226,.023,.02],[0,.416,.26,.018,.014],[0,.413,.32,.009,.008],[0,.408,.404,0,0]],
      9,(p,t)=>color(0xf9b635).lerp(color(0x7f421f),ease((t-.7)*4)),X,2);
  add([[0,.414,.254,.016,.002],[0,.41,.316,.009,.0015],[0,.408,.395,.0001,.0001]],6,0x945328);
  const thighStart=points.length;
  for(const d of [-1,1]){
    const x=d*.034;
    add([[x,-.033,-.025,.023],[x,-.088,-.035,.024],[x,-.132,-.043,.012],[x,-.153,-.047,.007]],8,silver);
    add([[x,-.102,-.037,.009],[x,-.235,-.064,.0056],[x,-.249,-.067,.008],[x,-.26,-.069,.004]],7,0x363a3c);
  }
  const shinStart=points.length;
  for(const d of [-1,1]){
    const x=d*.034;
    add([[x,-.25,-.067,.0066],[d*.04,-.387,-.015,.005],[d*.043,-.429,.001,.004]],7,0x373c3d);
    for(const i of [-1,0,1]){
      add([[d*.043,-.425,.001,.005],[d*.043+i*.012,-.434,.025,.0035],
           [d*.043+i*.038,-.436,.088-Math.abs(i)*.027,.0007]],5,feet);
    }
    add([[d*.043,-.427,.002,.004],[d*.05,-.436,-.04,.0008]],5,feet);
  }
  const wingStart=points.length;
  // Each wing has a cambered web, an overlapping row of secondaries, and
  // long individually swept primaries opening into a slotted fan.
  for(const d of [-1,1]){
    add([[.035*d,.032,.021,.049,.099],[.135*d,.049,.005,.047,.139],
         [.291*d,.047,-.023,.035,.133],[.455*d,.043,.033,.026,.111],
         [.56*d,.034,.051,.02,.088],[.705*d,.02,.036,.011,.047],
         [.778*d,.003,.005,0,0]],12,p=>color(silver).lerp(color(white),ease((p.y+.025)*12)),Y,3);
    for(let j=0;j<10;j++){
      const u=j/9, x=.067+.348*u, z=.051-.064*sin(u*PI);
      const tx=x+.022+.077*u, tz=-.198-.047*sin(u*PI)+.04*u;
      add([[d*x,.031,z,.009,.019],[d*(x+.012),.029,z-.1,.012,.039],
           [d*(tx-.004),.006+.009*u,tz+.034,.008,.035],[d*tx,-.009+u*.016,tz,.0001,.001]],
          6,j%2?0xeaf1f3:0xf6f7f6,Y);
    }
    for(let j=0;j<9;j++){
      const u=j/8, x=.373+.145*u, z=-.018+.12*u;
      const tx=.551+.273*sin(1.58*u), tz=-.169+.27*u-.063*sin(PI*u);
      add([[d*x,.037,z,.01,.019],[d*mix(x,tx,.44),.032+u*.019,mix(z,tz,.35),.012,.044],
           [d*mix(x,tx,.85),.004+u*.017,mix(z,tz,.81),.008,.029],
           [d*tx,-.018+.019*u,tz,0,0]],6,j%2?0xf5f8f9:0xe8f1f5,Y,2);
    }
    for(let j=0;j<10;j++){
      const u=j/9,x=.108+u*.455,z=.077-.096*sin(PI*u)+.032*u;
      add([[d*x,.061,z,.008,.024],[d*(x+.038),.074,z-.054,.013,.048],
           [d*(x+.068+.037*u),.043,z-.151+.03*u,.0005,.001]],5,j%2?0xfdfdfa:0xf4f5f0,Y);
    }
  }
  const bird=s.mesh(1.1), pos=bird.geometry.attributes.position;
  root.add(bird);
  // Rig the two hinges of each wing with smooth bend zones. Each side uses
  // the same bone angles, reflected about the sagittal plane.
  const vertices=pos.array, rest=vertices.slice(), weights=[];
  for(let j=wingStart;j<rest.length;j+=3){
    const x=Math.abs(rest[j]);
    const elbow=ease((x-.245)/.093),wrist=ease((x-.425)/.111);
    weights.push([1-elbow,elbow-wrist,wrist]);
  }
  const bones=[0,0,0].map(()=>({x:0,y:0,c:0,s:0}));
  function bend(i,pivot,angle){
    const b=bones[i], parent=bones[i-1];
    b.c=cos(angle);b.s=sin(angle);
    b.x=parent?parent.x+pivot*(parent.c-b.c):.055*(1-b.c);
    b.y=parent?parent.y+pivot*(parent.s-b.s):-.055*b.s;
  }
  const norm=bird.geometry.attributes.normal, nn=norm.array, baseNormals=nn.slice();
  let last=-1;
  function update(t,amount=0){
    const f=ease(amount), beat=t*(7.6+.18*sin(off))+off;
    const glide=ease((sin(t*1.04+off)+.3)*1.9);
    const amp=1-.77*glide, wave=sin(beat);
    const breathe=.004*sin(t*1.95+off)*(1-f);
    const turn=(.18*sin(t*1.07+off)+.39*sin(.53*t+off))*(1-f);
    bird.position.y=.44*(1-f)+breathe+f*.021*wave*amp;
    bird.rotation.x=-.027*amp*f*cos(beat);
    const v=vertices, r=rest;
    // Flexible neck contracts towards the chest, while the bill stays level.
    if(f<1||last!==1){
      for(let i=neckStart;i<headStart;i+=3){
        const a=turn*ease((r[i+1]-.16)/.26),x=r[i],z=r[i+2]-.13;
        const c=cos(a),s=sin(a);
        if(f===0){
          nn[i]=baseNormals[i]*c+baseNormals[i+2]*s;
          nn[i+2]=baseNormals[i+2]*c-baseNormals[i]*s;
        }
        v[i]=x*c+z*s;
        v[i+1]=mix(r[i+1],folded[i-neckStart+1],f);
        v[i+2]=mix(.13+z*c-x*s,folded[i-neckStart+2],f);
      }
      const ct=cos(turn),st=sin(turn);
      for(let i=headStart;i<thighStart;i+=3){
        const x=r[i],z=r[i+2]-.13;
        if(f===0){
          nn[i]=baseNormals[i]*ct+baseNormals[i+2]*st;
          nn[i+2]=baseNormals[i+2]*ct-baseNormals[i]*st;
        }
        v[i]=x*ct+z*st;
        v[i+1]=r[i+1]-.291*f;
        v[i+2]=.13+z*ct-x*st+.052*f;
      }
    }
    if(f!==last){
      // Hock flexes during lift-off before the legs trail behind the tail.
      const a=1.33*f,b=1.872*f-.42*sin(PI*f),ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b);
      const ky=-.046-.204*ca+.042*sa,kz=-.025-.204*sa-.042*ca;
      for(let i=thighStart;i<wingStart;i+=3){
        const knee=i>=shinStart;
        let y=r[i+1]+(knee?.25:.046),z=r[i+2]+(knee?.067:.025);
        if(knee&&r[i+1]<-.428){
          const dy=y+.18,dz=z-.068;
          y=-.18+dy*cos(1.22*f)-dz*sin(1.22*f);
          z=.068+dy*sin(1.22*f)+dz*cos(1.22*f);
        }
        v[i+1]=(knee?ky:-.046)+y*(knee?cb:ca)-z*(knee?sb:sa);
        v[i+2]=(knee?kz:-.025)+y*(knee?sb:sa)+z*(knee?cb:ca);
      }
    }
    if(f>0||f!==last){
      bend(0,.055,.128+amp*.91*wave);
      bend(1,.293,.193+amp*1.09*sin(beat-.45));
      bend(2,.481,.025+amp*1.24*sin(beat-.89));
      for(let i=wingStart,j=0;i<v.length;i+=3,j++){
        const side=Math.sign(r[i]),x=Math.abs(r[i]),y=r[i+1],z=r[i+2],k=x/.826;
        let dx=0,dy=0,rc=0,rs=0;
        for(let n=0;n<3;n++){
          const w=weights[j][n],b=bones[n];
          if(!w) continue;
          rc+=w*b.c;rs+=w*b.s;
          dx+=w*(b.x+x*b.c-y*b.s);
          dy+=w*(b.y+x*b.s+y*b.c);
        }
        if(f===1&&last===1){
          nn[i]=baseNormals[i]*rc-side*baseNormals[i+1]*rs;
          nn[i+1]=baseNormals[i+1]*rc+side*baseNormals[i]*rs;
          nn[i+2]=baseNormals[i+2];
        }
        v[i]=side*mix(.073+.017*sin(PI*k)-.05*k*k+.3*y,dx,f);
        v[i+1]=mix(.025-.334*z-.036*k,dy,f);
        v[i+2]=mix(.12-.425*k+.111*z,z-.035*k*amp*cos(beat),f);
      }
    }
    if(last!==f||(f>0&&f<1)) bird.geometry.computeVertexNormals();
    last=f;
    norm.needsUpdate=pos.needsUpdate=true;
  }
  update(0,0);
  return {root,update};
}

// Kohaku koi. White areas are continuous beneath the vermilion markings;
// the marks are evaluated on the actual three-dimensional skin coordinates.
export function makeKoi(seed=0){
  const s=lofts(), {add,oval}=s, root=new THREE.Group(), phase=seed*2.39996;
  const pearl=color(0xfff3d6),red=color([0xef531e,0xe33c12,0xff8c1a,0xde3515][Math.floor(Math.abs(seed))%4]);
  const ink=color(0x382e2a), shadow=color(0xdec6a3);
  const patches=[
    [.014*sin(phase),.242,.061,.065],
    [.041*cos(phase),.124+.019*sin(phase),.091,.064],
    [-.043*sin(phase+.6),.013+.033*sin(phase),.082,.077],
    [.031*sin(phase*2),-.117,.051,.06]
  ];
  function skin(p,t,a){
    const {x,y,z}=p;
    let field=2;
    for(const [u,v,w,h] of patches){
      const dx=(x-u)/w,dz=(z-v)/h;
      field=Math.min(field,dx*dx+dz*dz);
    }
    const noise=.19*sin(76*z+phase+43*x)+.22*cos(x*58-42*z+phase)+.12*sin(x*127+z*98+phase);
    const mark=ease((1-field+noise)*6+.3)*ease((y+.038)*19);
    const out=shadow.clone().lerp(pearl,ease(.65+5*y)).lerp(red,mark);
    if(seed%4===3){
      const spot=sin(62*z-43*x+phase)*cos(x*40+25*z);
      out.lerp(ink,ease((spot-.58)*5)*ease(y*20));
    }
    const scales=.035*cos(28*a)*sin(186*z+2.1*cos(14*a));
    return out.multiplyScalar(1+scales+.08*sin(a));
  }
  add([[0,.016,-.273,.009,.013],[0,.007,-.223,.017,.036],[0,0,-.171,.032,.048],
       [0,-.003,-.083,.061,.077],[0,.001,.033,.091,.103],
       [0,.005,.122,.097,.106],[0,.003,.195,.082,.084],
       [0,-.012,.253,.068,.067],[0,-.019,.308,.046,.04],
       [0,-.023,.334,.028,.026],[0,-.025,.349,.001,.001]],24,skin,X,4);
  const fin=(p,t)=>color(0xf9e9c9).lerp(color(0xf4c8a1),.32+.22*sin(p.z*62)+.22*cos(p.x*93)).lerp(red,.35*(1-t));
  // Upright dorsal fin, folded just off the center of the back.
  add([[0,.039,-.181,.001,.002],[.008,.063,-.119,.004,.027],[.009,.099,-.067,.006,.041],
       [.007,.119,.021,.007,.033],[0,.108,.092,.005,.014],[0,.092,.131,.001,.001]],7,fin,X,2);
  for(const d of [-1,1]){
    // Twin caudal lobes open vertically and fan out horizontally towards the tip.
    add([[0,.008,-.19,.016,.021],[.002,.01+d*.008,-.259,.011,.033],
         [d*.015,.009+d*.034,-.346,.009,.049],[d*.027,d*.074,-.414,.005,.032],
         [d*.042,d*.101,-.48+.012*d,.0001,.001]],8,fin,X,3);
    add([[d*.063,0,-.003,.011,.015],[d*.092,-.028,-.077,.009,.023],[d*.112,-.022,-.147,.001,.002]],7,fin,Y,2);
    add([[d*.06,-.023,.153,.013,.014],[d*.097,-.028,.112,.016,.044],[d*.146,-.023,.066,.009,.045],
         [d*.175,-.009,.043,.005,.026],[d*.18,-.008,.031,.0002,.002]],8,fin,Y,3);
    for(let j=0;j<6;j++){
      const u=j/5;
      add([[d*.087,-.012,.122,.001],[d*(.126+.014*u),-.01,.058+.061*u,.0016],
           [d*(.143+.033*sin(u*PI)),-.008,.013+.073*u,.0001]],4,0xfff4d4);
    }
    oval(d*.064,.015,.258,.013,.013,.018,0xd79435);
    oval(d*.069,.019,.261,.009,.012,.011,0x24242a);
    oval(d*.071,.028,.264,.003,.003,.003,0xfffcf5,6,4);
    add([[d*.026,-.032,.321,.0036],[d*.043,-.038,.326,.0025],[d*.073,-.044,.303,.0003]],5,0xe5bd7e,X,2);
  }
  oval(0,-.028,.341,.024,.013,.011,0xf6b79a,9,5);
  const fish=s.mesh(.57,true),pos=fish.geometry.attributes.position;
  root.add(fish);
  const r=pos.array.slice(),v=pos.array;
  const normals=fish.geometry.attributes.normal, nn=normals.array, original=nn.slice();
  let wave=phase, previous;
  // Tabulate displacement along the spine once per frame, rotating each
  // cross-section into the local tangent to keep the body volume intact.
  const W=64, lane=new Float32Array(W+2), dx=new Float32Array(W+2), dz=new Float32Array(W+2);
  function update(t,amount=0){
    const a=clamp(amount),speed=4.42+.53*sin(phase)+a*5.1;
    wave+=previous===undefined?0:Math.max(0,Math.min(.2,t-previous))*speed;
    previous=t;
    let z=.36;
    for(let j=0;j<=W+1;j++){
      const u=j/W, size=.008+.098*u*u*u*(1+.56*a);
      lane[j]=size*sin(wave-7.6*u);
      if(j){
        const k=(lane[j]-lane[j-1])*W/.88;
        dx[j-1]=k/Math.sqrt(1+k*k);
        dz[j-1]=z;
        z-=.88/W/Math.sqrt(1+k*k);
      }
    }
    for(let i=0;i<v.length;i+=3){
      const x=r[i], y=r[i+1], z=r[i+2], u=(.36-z)*W/.88, j=Math.floor(u), h=u-j;
      const angle=mix(dx[j],dx[j+1],h);
      const fin=Math.max(0,Math.abs(x)-.096);
      const c=Math.sqrt(1-angle*angle);
      nn[i]=original[i]*c-original[i+2]*angle;
      nn[i+2]=original[i]*angle+original[i+2]*c;
      v[i]=mix(lane[j],lane[j+1],h)+x*c;
      v[i+1]=y+.32*fin*sin(wave*1.14+z*8)+.045*x*sin(wave+z*6);
      v[i+2]=mix(dz[j],dz[j+1],h)+x*angle;
    }
    normals.needsUpdate=pos.needsUpdate=true;
  }
  update(0,0);
  return {root,update};
}
