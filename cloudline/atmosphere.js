import * as T from 'three';
import { random } from './line.js';

// World-space gaps in a cloud deck. Project the same moving pattern onto
// the mountain slopes, buildings, rail cars and sea, toward the light.
export const cloudOcclusion = `
  float coverAt(vec3 p, vec3 sun, sampler2D tile, float time){
    vec2 wind=vec2(.0072,-.0026)*time;
    vec2 q=(p.xz+sun.xz*(48.-p.y)/max(.38,sun.y))*.0057 + wind;
    vec2 n=textureLod(tile,q,1.).ba;
    return smoothstep(.37,.73,n.x*.78+n.y*.22);
  }
`;
export function cloudShade(uniforms) {
  const done = new Set();
  return (material) => {
    if (!material || done.has(material) || !material.isMeshLambertMaterial) return;
    done.add(material);
    const old = material.onBeforeCompile,
      id = material.customProgramCacheKey();
    material.customProgramCacheKey = () => id + '-deck';
    material.onBeforeCompile = (s, r) => {
      old.call(material, s, r);
      Object.assign(s.uniforms, {
        shadowTile: uniforms.tile,
        cloudClock: uniforms.windTime,
        toSun: uniforms.direction,
        deckStrength: uniforms.daylight,
      });
      s.vertexShader =
        `
        uniform sampler2D shadowTile;
        uniform float cloudClock,deckStrength;
        uniform vec3 toSun;
        varying float deck;
        ${cloudOcclusion}
      ` +
        s.vertexShader.replace(
          '#include <project_vertex>',
          `
        #include <project_vertex>
        vec3 skyPoint=(modelMatrix*vec4(transformed,1.)).xyz;
        deck=coverAt(skyPoint,toSun,shadowTile,cloudClock)*deckStrength;
      `
        );
      s.fragmentShader =
        'varying float deck;\n' +
        s.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
        outgoingLight *= 1.-vec3(.29,.215,.137)*deck;
        #include <opaque_fragment>
      `
        );
    };
  };
}

// A low bank of sea cloud lies beneath the high viaduct. Integrate the
// density along each view ray inside an ellipsoid; the transit through it
// gives a different silhouette on the climb and from across the harbour.
const bankVertex = `
  attribute vec3 radii,origin;
  uniform float windTime;
  varying vec3 ray,centre,size;
  void main() {
    centre=origin+vec3(5.4*sin(windTime*.047+origin.x*.019),.53*sin(windTime*.09+origin.z),2.8*cos(windTime*.054));
    size=radii;
    vec3 p=centre+position*size;
    ray=p-cameraPosition;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`;
const bankFragment = `
  uniform vec3 direction,cloudLight,cloudShade,horizon,glow;
  uniform sampler2D tile;
  uniform float night,gold,mist,rain,windTime;
  varying vec3 ray,centre,size;
  void main(){
    vec3 v=normalize(ray);
    vec3 e=(cameraPosition-centre)/size;
    vec3 w=v/size;
    float inv=1./dot(w,w);
    float foot=-dot(w,e)*inv;
    vec3 nearPoint=e+w*foot;
    float span=1.-dot(nearPoint,nearPoint);
    if(span<=0.||foot<0.)discard;
    float lengthToEdge=sqrt(span*inv);
    float light=0., density=0.;
    vec2 wind=windTime*vec2(.28,-.091);
    for(int i=0;i<5;i++){
      float z=(float(i)-2.)*.4;
      vec3 local=nearPoint+w*lengthToEdge*z;
      vec3 p=centre+local*size;
      vec2 st=(p.xz+wind+vec2(p.y*.78,-p.y*.31))*.017;
      vec2 n=texture2D(tile,st).ba;
      float detail=texture2D(tile,st*3.1+local.xy*.17).a;
      float d = 1.-dot(local,local) + .77*(n.x-.55)+.47*(n.y-.5)+.24*(detail-.5);
      float segment=smoothstep(.12,.81,d);
      float l= .46+.53*local.y+.24*dot(direction,local)+.18*(n.x-.5);
      density+=segment;
      light+=segment*l;
    }
    float veil=(1.-smoothstep(180.,450.,foot))*smoothstep(9.,38.,foot);
    float h=smoothstep(.05,.66,light/max(.001,density));
    vec3 c=mix(cloudShade,cloudLight,h);
    c+=glow*.13*pow(max(0.,dot(v,direction)),5.);
    c=mix(c,horizon,smoothstep(85.,420.,foot)*.62);
    float alpha=(1.-exp(-density*lengthToEdge*.033))*veil;
    gl_FragColor=vec4(c,alpha*(.61+.29*mist-.17*night)*smoothstep(.0,.3,span));
  }`;
export function makeCloudBanks(scene, uniforms) {
  const orig = [],
    radii = [],
    rng = random(394);
  for (const [x, y, z, r, h, n] of [
    [-215, 14, -75, 45, 7, 9],
    [-235, 16, 46, 41, 9, 10],
    [-277, 16, 21, 62, 9, 7],
    [-138, 14, -59, 22, 5, 5],
    [-130, 12, 53, 35, 6, 6],
    [150, 6, -159, 28, 4, 6],
    [99, 6, -173, 21, 3, 5],
    [-52, 21, -357, 135, 11, 6],
    [287, 17, 215, 134, 13, 6],
    [383, 14, -116, 128, 12, 8],
    [-301, 18, -241, 82, 10, 6],
    [-301, 19, 206, 105, 14, 7],
  ]) {
    for (let j = 0; j < n; j++) {
      const u = j / (n - 1) - 0.5;
      orig.push(x + r * u * 1.68, y + (rng() - 0.54) * h, z + (rng() - 0.5) * r * 0.63);
      const s = 0.62 + rng() * 0.64;
      radii.push(s * r * 0.5, s * h, s * r * 0.35);
    }
  }
  const geometry = new T.InstancedBufferGeometry();
  const sphere = new T.SphereGeometry(1.02, 14, 9);
  geometry.index = sphere.index;
  geometry.setAttribute('position', sphere.attributes.position);
  geometry.setAttribute('radii', new T.InstancedBufferAttribute(new Float32Array(radii), 3));
  geometry.setAttribute('origin', new T.InstancedBufferAttribute(new Float32Array(orig), 3));
  geometry.instanceCount = orig.length / 3;
  const bank = new T.Mesh(
    geometry,
    new T.ShaderMaterial({
      vertexShader: bankVertex,
      fragmentShader: bankFragment,
      uniforms,
      depthWrite: false,
      transparent: true,
      side: T.FrontSide,
    })
  );
  bank.name = 'Mountain fog';
  bank.renderOrder = -3;
  bank.frustumCulled = false;
  scene.add(bank);
  return bank;
}

// Thin plumes carry the prevailing sea breeze into the roofline. One draw
// for the whole line; each chimney has its own fire and billow phase.
export function hearths(scene, towns, uniforms) {
  const p = [],
    particles = [];
  for (const town of towns) {
    town.root.updateMatrix();
    for (const origin of town.chimneys) {
      const world = new T.Vector3(...origin).applyMatrix4(town.root.matrix);
      if (Math.abs(Math.sin(world.x * 1.58)) < 0.48) continue;
      for (let k = 0; k < 9; k++) {
        p.push(world.x, world.y, world.z);
        particles.push(k / 9, world.x * 1.34 + world.z);
      }
    }
  }
  if (!particles.length) return;
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  g.setAttribute('plume', new T.Float32BufferAttribute(particles, 2));
  const smoke = new T.Points(
    g,
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `
      uniform float windTime,gold,night,rain,daylight;
      uniform vec2 bufferSize;
      attribute vec2 plume;
      varying float opacity;
      void main(){
        float t=windTime;
        float age=fract(.223*t+plume.x+plume.y);
        vec3 pos=position+vec3(-3.68*age*age,4.23*age,-age*age*1.32);
        pos.xz+=age*vec2(.36*sin(1.8*t-4.*age+plume.y),.46*cos(t+plume.y+3.*age));
        vec4 q=viewMatrix*vec4(pos,1.);
        gl_Position=projectionMatrix*q;
        float flame=.18+.74*smoothstep(-.44,.67,sin(.36*t+plume.y));
        opacity=.44*flame*smoothstep(0.,.18,age)*(1.-smoothstep(.31,1.,age))*(.54+gold*.49+.29*rain-.28*night);
        opacity*=1.-smoothstep(90.,172.,-q.z);
        gl_PointSize=min(104.,bufferSize.y*projectionMatrix[1][1]*(.15+age*.96)/max(.1,-q.z));
      }`,
      fragmentShader: `
      uniform float gold,night;
      varying float opacity;
      void main(){
        float r=length(gl_PointCoord-.5);
        vec3 shade=mix(vec3(.97,.97,1.),vec3(1.,.88,.73),gold)-vec3(.45,.36,.23)*night;
        gl_FragColor=vec4(shade,(1.-smoothstep(.04,.5,r))*opacity);
      }`,
    })
  );
  smoke.name = 'Chimney smoke';
  smoke.renderOrder = -1;
  scene.add(smoke);
}

// Slant the illuminated air in the sun's direction. Each tuft intersects
// the water at a pool of warm light, with a soft falloff above the surface.
export function sunbreaks(scene, uniforms) {
  const g = new T.InstancedBufferGeometry();
  const strip = new T.PlaneGeometry(2, 2, 1, 5);
  g.index = strip.index;
  g.setAttribute('position', strip.attributes.position);
  const landing = [
    61, 205, 22, 82, 226, 60, 18, 65, 188, -170, 28, 91, 36, -219, 21, 72, -139, -207, 29, 70, -254, -66, 22,
    100, -237, 103, 24, 92, -58, 200, 18, 69, -63, 42, 13, 61, 94, -43, 15, 52,
  ];
  uniforms.shafts = { value: new Float32Array(landing) };
  g.instanceCount = landing.length / 4;
  g.setAttribute('foot', new T.InstancedBufferAttribute(uniforms.shafts.value, 4));
  const beams = new T.Mesh(
    g,
    new T.ShaderMaterial({
      uniforms,
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      forceSinglePass: true,
      vertexShader: `
      attribute vec4 foot;
      uniform vec3 direction;
      uniform float windTime;
      varying vec2 st;
      varying float gain;
      void main(){
        float h=position.y*.5+.5;
        vec3 origin=vec3(foot.x,0.,foot.y);
        vec3 sun=normalize(vec3(direction.x,max(direction.y,.5),direction.z));
        vec3 axis=cross(sun,normalize(origin-cameraPosition));
        origin.xz+=vec2(-6.,2.4)*sin(.143*windTime+foot.x);
        vec3 span=axis/max(.01,length(axis));
        vec3 p=origin+sun*h*foot.w+span*(1.-.37*h)*foot.z*position.x;
        float d=length(cameraPosition-p);
        st=vec2(position.x,h);
        gain=smoothstep(.2,.84,length(axis))*smoothstep(24.,70.,d)*(1.-smoothstep(176.,290.,d));
        gain*=.74+.26*sin(.26*windTime+foot.x);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
      fragmentShader: `
      varying vec2 st;
      varying float gain;
      uniform vec3 glow;
      uniform float daylight,windTime;
      void main(){
        float u=st.x+sin(windTime*.29)*.096;
        float band=.43*exp(-7.*u*u)+.39*exp(-95.*(u+.25)*(u+.25))+.17*exp(-1060.*(u+.39)*(u+.39))+.24*exp(-120.*(u-.36)*(u-.36));
        float fade=smoothstep(0.,.18,st.y)*(1.-smoothstep(.48,1.,st.y));
        gl_FragColor=vec4(glow,daylight*gain*band*fade*.205);
      }`,
    })
  );
  beams.renderOrder = -2;
  beams.frustumCulled = false;
  beams.name = 'Sunbreaks';
  scene.add(beams);
  return beams;
}
