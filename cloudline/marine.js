import * as T from 'three';
import { tideMirror } from './tidal.js';
import { cloudOcclusion, cloudShade, makeCloudBanks, sunbreaks } from './atmosphere.js';

const TAU = Math.PI * 2;
function randomSource(seed) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
}

// The two textures are made once. Wave slopes and broad / fine turbulence
// share a tile, giving us anti-aliased distant wavelets at grazing angles.
function marineTile() {
  const n = 256,
    rand = randomSource(649),
    data = new Uint8Array(n * n * 4),
    noise = new Float32Array(n * n),
    wx = new Float32Array(n * n),
    wy = new Float32Array(n * n);
  for (let size = 4; size <= 128; size *= 2) {
    const grain = Float32Array.from({ length: size * size }, rand);
    const at = (x, y) => grain[(x % size) + (y % size) * size];
    for (let y = 0; y < n; y++) {
      const v = (y * size) / n,
        j = v | 0,
        t = v - j,
        b = t * t * (3 - 2 * t);
      for (let x = 0; x < n; x++) {
        const u = (x * size) / n,
          i = u | 0,
          s = u - i,
          a = s * s * (3 - 2 * s);
        const first = at(i, j) * (1 - a) + at(i + 1, j) * a;
        const next = at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a;
        noise[y * n + x] += (first * (1 - b) + next * b - 0.5) * Math.pow(size / 4, -0.75);
      }
    }
  }
  for (let i = 0; i < 23; i++) {
    const kx = Math.round((rand() - 0.5) * (6 + i * 0.65)),
      kz = Math.round(3 + rand() * (4 + i * 1.45));
    const magnitude = Math.hypot(kx, kz),
      phase = rand() * TAU;
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const j = x + y * n;
        const q =
          Math.sin(((kx * x + kz * y) * TAU) / n + phase + noise[j] * 2.1) / (magnitude * (1 + i * 0.046));
        wx[j] += kx * q;
        wy[j] += kz * q;
      }
    }
  }
  const byte = (x) => Math.max(0, Math.min(255, 128 + x));
  for (let j = 0; j < n * n; j++) {
    data[j * 4] = byte(wx[j] * 49);
    data[j * 4 + 1] = byte(wy[j] * 23);
    data[j * 4 + 2] = byte(noise[j] * 167);
    data[j * 4 + 3] = byte(noise[(j + 13674) % (n * n)] * 167);
  }
  const tex = new T.DataTexture(data, n, n);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.generateMipmaps = true;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

// Paint a seamless belt of layered cumulus from shaded scallops. Red stores
// light, green stores density, and blue is a separate field of stars.
function clouds() {
  const c = document.createElement('canvas');
  const w = (c.width = 3072),
    h = (c.height = 512);
  const ctx = c.getContext('2d'),
    rand = randomSource(11);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);
  function puff(x, y, r, ry, m, opacity) {
    if (y + ry < 0 || y - ry > h) return;
    const bright = (light) => 'rgba(' + Math.max(0, Math.min(255, light | 0)) + ',255,0,' + opacity + ')';
    const fill = ctx.createLinearGradient(x, y - ry, x, y + 0.65 * ry);
    fill.addColorStop(0, bright(m + 65));
    fill.addColorStop(0.16, bright(m + 27));
    fill.addColorStop(0.65, bright(m - 22));
    fill.addColorStop(1, bright(m - 29));
    ctx.beginPath();
    ctx.ellipse(x, y, r, ry, 0, 0, TAU);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function shelf(x, base, width, hh, opacity) {
    const lumps = [];
    for (let j = 0; j < 23; j++) {
      const a = rand() * 2 - 1;
      const r = (0.15 + rand() * 0.22) * Math.min(width, hh * 1.5);
      const rise = (0.25 + 0.68 * rand()) * hh * (1 - Math.abs(a) ** 1.6);
      lumps.push([
        x + width * a * 0.83,
        base - rise * 0.85 - r * 0.22,
        r * (0.95 + rand() * 0.47),
        r * (0.7 + rand() * 0.6),
        115 + (rise / hh) * 94 + rand() * 34,
      ]);
    }
    // Repeat wraparound towers explicitly, using the same contours.
    const parcels = [];
    for (const [x1, y1, rx, ry, m] of lumps) {
      parcels.push([x1, y1, rx, ry, m]);
      for (let k = 0; k < 6; k++) {
        const a = Math.PI * (1 + 0.98 * rand()),
          r = rx * (0.22 + rand() * 0.27);
        parcels.push([
          x1 + Math.cos(a) * rx * 0.87,
          y1 + Math.sin(a) * ry * 0.87,
          r,
          r * (0.6 + rand() * 0.3),
          m + rand() * 42 - 28,
        ]);
      }
    }
    parcels.sort((a, b) => a[1] - b[1]);
    for (let i = -1; i <= 1; i++) {
      const shift = i * w;
      if (x + shift - width * 1.6 > w || x + shift + width * 1.6 < 0) continue;
      puff(x + shift, base - hh * 0.13, width * 1.06, hh * 0.23, 99, opacity);
      for (const [px, py, rx, ry, m] of parcels) {
        const top = py - ry,
          bottom = Math.min(py + ry, base + ry * 0.12);
        puff(px + shift, (top + bottom) * 0.5, rx, (bottom - top) * 0.5, m, opacity);
      }
      for (let k = 0; k < 9; k++) {
        const a = Math.sin(74 * k + 3.3);
        puff(
          x + shift + width * a * 0.87,
          base + hh * 0.04 * Math.cos(4 * k),
          width * (0.07 + 0.21 * Math.abs(a)),
          hh * (0.03 + 0.07 * Math.abs(a)),
          105,
          opacity * 0.55
        );
      }
    }
  }
  for (let i = 0; i < 18; i++)
    shelf((i * w) / 18 + rand() * 95, h + 5, 56 + rand() * 77, 29 + rand() * 38, 0.77);
  for (const [x, y, width, height] of [
    [20, 459, 148, 129],
    [164, 468, 71, 60],
    [512, 465, 108, 112],
    [697, 466, 126, 137],
    [957, 472, 147, 88],
    [1234, 467, 158, 158],
    [1501, 445, 86, 99],
    [1707, 479, 151, 107],
    [1996, 453, 134, 178],
    [2278, 464, 101, 92],
    [2528, 458, 138, 162],
    [2736, 452, 86, 66],
    [2908, 432, 72, 115],
  ])
    shelf(x, y, width, height, 0.96);
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 2150; i++) {
    const x = rand() * w,
      y = rand() * h,
      r = 0.45 + rand() ** 5 * 1.45;
    ctx.fillStyle = 'rgba(0,0,255,' + (0.38 + rand() * 0.62) + ')';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
    if (r > 1.72) {
      ctx.fillRect(x - 0.48, y - r * 2.25, 0.96, r * 4.5);
      ctx.fillRect(x - r * 1.7, y - 0.38, r * 3.4, 0.76);
    }
  }
  const t = new T.CanvasTexture(c);
  t.wrapS = T.RepeatWrapping;
  t.flipY = true;
  return t;
}

// These shaders author their palette in display space. The material on the
// train and terrain still uses Three's normal scene-linear light calculation.
const skyVertex = `
  varying vec3 ray;
  void main(){
    ray=position;
    vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
    gl_Position=clip.xyww;
  }
`;
const skyFragment = `
  varying vec3 ray;
  uniform vec3 zenith, horizon, cloudLight, cloudShade, direction, glow;
  uniform sampler2D cloudMap, tile;
  uniform float clock, night, gold, rain, mist, windTime;
  void main(){
    vec3 d=normalize(ray);
    float up=max(0.,d.y);
    vec2 uv=vec2(atan(d.z,d.x)*.15915494+.5,asin(min(up,.9999))*.955);
    float sa=max(0.,dot(d,direction));
    float halo=pow(sa,5.);
    vec3 c=mix(horizon,zenith,1.-exp(-up*3.8));
    c=mix(c,glow,halo*(.21+.18*gold)*(1.-rain*.8));
    c+=glow*pow(sa,100.)*(.12-.05*gold)*(1.-rain*.9);
    vec2 st=uv+vec2(windTime*.00056,0.);
    // A high, more distant shelf with its own drift. Lower clouds exhibit parallax.
    st.x+=dot(cameraPosition.xz,vec2(-d.z,d.x))*.000102;
    st.y+=cameraPosition.y*.00078;
    // Do not let the panorama seam change mip level.
    float lod=max(0.,log2(max(length(dFdx(d)),length(dFdy(d)))*485.));
    vec2 n=textureLod(tile,st*vec2(9.,1.5),lod).ba-.5;
    vec2 fine=textureLod(tile,st*vec2(38.,6.33),lod).ba-.5;
    st+=(n*.049+fine*.015)*vec2(.27,.92);
    vec2 layers=textureLod(cloudMap,st,lod).rg;
    vec2 upper=textureLod(cloudMap,vec2(uv.x+.33+windTime*.00027,uv.y*1.16+.009)+n*vec2(.037,.12)+fine*.024,lod+1.4).rg;
    float curl=clamp(upper.x/max(.001,upper.y),0.,1.);
    c=mix(c,mix(cloudShade,cloudLight,.45+.51*curl),upper.g*(.184+.23*n.y)*smoothstep(.06,.2,up)*(1.-smoothstep(.49,.84,up))*(1.-.61*night));
    float opacity=layers.g*smoothstep(.001,.085,up)*(1.-smoothstep(.62,1.,up));
    // Leave a break in the moving clouds over the eastern snow peak.
    opacity*=1.-.88*smoothstep(.902,.991,dot(d,normalize(vec3(1.,.292,.141))))*(1.-rain*.65);
    float edge=clamp(layers.r/(layers.g+.001)+.27*n.x+.14*fine.y,0.,1.);
    vec3 cloud=mix(cloudShade,cloudLight,smoothstep(.19,.9,edge));
    float rim=1.-textureLod(cloudMap,st+vec2(.00065,.0075),lod+1.).g;
    cloud+=glow*rim*(.18+.22*halo)*(1.-rain)*(1.-night);
    cloud+=glow*halo*(.023+.091*edge+.046*gold)*(1.-rain*.85);
    float streak=smoothstep(.49,.83,textureLod(tile,vec2(uv.x*3.+clock*.00073,up*1.6),lod).b);
    c=mix(c,cloudLight,streak*.23*smoothstep(.13,.6,up)*(1.-up));
    c=mix(c,cloud,opacity*(1.-.49*night)*(1.-pow(sa,9.)*gold*.44));
    // Angular gaps interrupt the cone of light. Shafts fan from the solar disc.
    vec3 east=normalize(cross(vec3(0.,1.,0.),direction));
    vec3 below=cross(east,direction);
    vec2 delta=vec2(dot(d,east),dot(d,below));
    float a=atan(delta.x,delta.y);
    float bands=textureLod(tile,vec2(.17*a+windTime*.0078,.65+windTime*.0013),1.).a;
    float shafts=smoothstep(.42,.77,bands)*smoothstep(.05,.17,delta.y)*pow(sa,2.7);
    c+=glow*shafts*(.094+.074*gold)*(1.-night)*(1.-rain*.9)*(1.-opacity*.73);
    if(night>.01){
      float stars=textureLod(cloudMap,uv,lod*.67).b;
      float blink=.74+.26*sin(clock*1.7+n.x*33.+uv.y*12.);
      c+=vec3(.93,.95,1.)*stars*blink*night*(1.-opacity)*smoothstep(.05,.3,up);
    }
    float radius=.029+gold*.012;
    float r=distance(d,direction);
    float disk=1.-smoothstep(radius-.001,radius+.001,r);
    // Rim-lit cloud edges, then a clean solar disc.
    float clear=(1.-.95*rain)*(1.-.30*mist);
    c+=glow*(.17*exp(-r*11.)+.26*exp(-r*38.))*clear;
    c=mix(c,mix(vec3(1.,1.,.91),vec3(.95,.97,1.),night),disk*clear*(1.-opacity*.22));
    c=mix(c,horizon,(.27*rain+.3*mist)*(1.-.35*up));
    if(up<.012)c=mix(horizon,c,smoothstep(0.,.012,up));
    gl_FragColor=vec4(c,1.);
  }
`;

const seaVertex = `
  uniform float clock;
  uniform mat4 shoreProjection;
  varying vec3 mirrorCoord;
  varying vec3 world;
  void main(){
    vec2 p=position.xy;
    // Keep most triangles near the observer and allow a kilometre of sea
    // between the islands and the horizon without a distant geometry seam.
    vec2 xz=cameraPosition.xz+p*(36.+1510.*dot(p,p));
    float roll=sin(dot(xz,vec2(.27,.38))+clock*1.18)*.109
       +sin(dot(xz,vec2(-.595,.32))+clock*1.42)*.062
       +sin(dot(xz,vec2(-.12,1.38))-clock*1.86)*.035;
    world=vec3(xz.x,roll*(1.-smoothstep(38.,128.,length(cameraPosition.xz-xz))),xz.y);
    vec4 q=shoreProjection*vec4(xz.x,0.,xz.y,1.);
    mirrorCoord=vec3(q.xy,q.w);
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`;
const seaFragment = `
  uniform sampler2D tile, shoreMap,cloudMap;
  uniform float windTime,daylight;
  uniform vec4 shafts[10];
  uniform vec3 cloudLight,cloudShade;
  ${cloudOcclusion}
  varying vec3 mirrorCoord;
  uniform vec3 seaDeep, seaLight, horizon, glow, direction;
  uniform float clock, gold, night, rain, mist;
  uniform vec2 islands[6];
  varying vec3 world;
  void main(){
    vec2 p=world.xz;
    vec3 eye=cameraPosition-world;
    float d=length(eye);
    eye/=d;
    vec2 wind=vec2(.17,-.61)*clock;
    vec4 swell=texture2D(tile,(p+wind*.78)/28.);
    vec2 bias=(swell.ba-.5)*.055;
    vec2 crest=texture2D(tile,(p-wind*.37)/7.+bias).rg-.5;
    vec2 crossing=texture2D(tile,(p.yx+wind*.37)/14.-bias).gr-.5;
    vec2 slope=(swell.rg-.5)*.51+crest*.41+crossing*.27;
    vec3 normal=normalize(vec3(slope.x,1.,slope.y));
    vec2 drift=texture2D(tile,p*.0027+vec2(.25,-.1)+wind*.002).ba;
    float depth=100000.;
    vec2 local=vec2(0.);
    for(int i=0;i<6;i++){
      vec2 offset=p-islands[i];
      float d2=dot(offset,offset);
      if(d2<depth){depth=d2;local=offset;}
    }
    float gap=max(0.,sqrt(depth)-31.);
    float shallows=1.-smoothstep(1.,28.,gap);
    float clouds=smoothstep(.14,.9,drift.x);
    float shadow=coverAt(world,direction,tile,windTime)*daylight;
    float ripple=slope.x*.33+slope.y*.95;
    float hue=clamp(.135+clouds*.56+.15*drift.y+.15*swell.b+ripple*.65,0.,1.);
    vec3 c=mix(seaDeep,seaLight,hue);
    c+=vec3(.085,.205,.084)*shallows*(1.-night);
    // A mat of shaded water under the coast. Break its reach up with the
    // same slopes as the sun glitter, so it moves with the swell.
    float shore=1.-smoothstep(0.,16.,gap+ripple*6.);
    float bank=clamp(dot(local,eye.xz)*.03,0.,1.);
    c*=1.-shore*(.22+.14*bank+.23*ripple);
    float fresnel=pow(1.-clamp(dot(normal,eye),0.,1.),4.);
    c=mix(c,horizon,.37*fresnel+.1*smoothstep(0.,128.,d));
    c*=vec3(1.)-vec3(.35,.23,.135)*shadow;
    // Clouds and shafts are seen in the water in the opposite direction.
    vec3 ray=reflect(-eye,normalize(vec3(slope.x*.23,1.,slope.y*.26)));
    vec2 arch=vec2(.5+.159155*atan(ray.z,ray.x)+windTime*.00056,asin(clamp(ray.y,0.,.99))*.955);
    arch+=vec2(dot(cameraPosition.xz,vec2(-ray.z,ray.x))*.000102,cameraPosition.y*.00078);
    vec2 cloud=textureLod(cloudMap,arch,2.2).rg;
    vec3 shade=mix(cloudShade,cloudLight,clamp(cloud.r/(cloud.g+.02),0.,1.));
    c=mix(c,shade,cloud.g*smoothstep(.04,.23,ray.y)*(.16+.125*fresnel)*(.8+gold*.52)*(1.-night*.68));
    // Sample the low-res island silhouettes through two crossing swells.
    // The map is cleared to transparent black, so its soft edges already
    // carry the correct coverage for a premultiplied blend.
    vec2 uv=.5+.5*mirrorCoord.xy/max(.01,mirrorCoord.z);
    float nearWater=1.-smoothstep(20.,125.,d);
    uv+=vec2(.012*dot(slope,vec2(-eye.z,eye.x)),.051*ripple+.013*crest.x)*mix(1.,.65,nearWater);
    vec4 ink=texture2D(shoreMap,uv);
    float weight=(.43+.35*fresnel+.11*nearWater)*smoothstep(1.,8.,d)*(1.-.48*mist-.18*rain);
    vec2 edge=abs(uv-.5);
    weight*=1.-smoothstep(.47,.5,max(edge.x,edge.y));
    // Keep the yellow lights visible even when they only fill part of a texel.
    ink.rgb+=vec3(.64,.37,.11)*night*max(0.,ink.r-ink.b);
    c+=weight*(ink.rgb*vec3(.91,.94,.99)-ink.a*c);
    if(daylight>.01){
      float pool=0.;
      for(int i=0;i<10;i++){
        vec4 foot=shafts[i];
        vec2 delta=(p-foot.xy+vec2(6.,-2.4)*sin(.143*windTime+foot.x))/foot.z;
        float footprint=max(0.,1.-dot(delta,delta)+.27*ripple);
        pool+=footprint*footprint*(.76+.24*sin(.26*windTime+foot.x));
      }
      c+=glow*daylight*pool*(.16+.28*ripple+.145*smoothstep(.13,.34,ripple+.12*crest.x));
    }
    // Anisotropic reflected light breaks into individual glitter paths.
    vec3 hvec=normalize(eye+direction);
    float reflection=max(0.,dot(hvec,normal));
    float sparkle=pow(reflection,320.);
    float path=pow(max(hvec.y,0.),12.);
    float skim=max(dot(-eye.xz,normalize(direction.xz)),0.);
    float warm=pow(skim,10.)*gold;
    c=mix(c,glow,(warm*.23+.15*path)*(1.-rain*.8));
    c+=glow*(.18*path+.09*warm+sparkle*1.47)*(1.-rain*.82)*(1.-night*.1);
    float fleck=smoothstep(.273,.42,ripple+.15*crest.x);
    c+=vec3(.67,.89,.93)*fleck*(1.-night*.85)*(1.-rain*.74);
    c+=vec3(.93,.92,.79)*smoothstep(.73,1.,sparkle)*(.71-.55*rain);
    // The pin lights near each harbour stretch toward the observer
    // and break up as a wave passes in front of them.
    if(night>.01&&gap<32.){
      float lateral=dot(local,vec2(-eye.z,eye.x));
      float lights=pow(.5+.5*cos(lateral*.98+ripple*5.4),19.);
      float fragment=smoothstep(-.02,.21,ripple+.12*(swell.a-.5));
      c+=vec3(1.,.68,.27)*lights*(.16+fragment)*night*bank*shallows;
    }
    float haze=1.-exp(-d*(.0012+mist*.007+rain*.004));
    c=mix(c,horizon,max(haze,smoothstep(350.,1050.,d)));
    gl_FragColor=vec4(c,1.);
  }
`;

// A small camera-relative curtain. The empty centre leaves the carriage dry.
function shower(uniforms) {
  const positions = [],
    ends = [],
    rand = randomSource(211);
  for (let i = 0; i < 1150; i++) {
    const x = rand() * 40 - 20,
      y = rand() * 26 - 13,
      z = rand() * 40 - 20;
    if (x * x + z * z < 6) continue;
    positions.push(x, y, z, x, y, z);
    ends.push(0, 0.46 + rand() * 0.31);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute('tip', new T.Float32BufferAttribute(ends, 1));
  const material = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: `
      uniform float clock;
      attribute float tip;
      varying float fade;
      void main(){
        vec3 p=position;
        p.y=mod(p.y-clock*16.,26.)-13.+tip;
        p.x-=p.y*.23;
        fade=(1.-smoothstep(9.,20.,length(p.xz)))*smoothstep(2.8,6.,length(p.xz));
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);
      }
    `,
    fragmentShader: `
      uniform float rain,night;
      varying float fade;
      void main(){gl_FragColor=vec4(.86,.94,1.,fade*rain*(.43-night*.19));}
    `,
  });
  const lines = new T.LineSegments(geo, material);
  lines.frustumCulled = false;
  return lines;
}

const colors = {
  zenith: [0x636ca8, 0x1172c6, 0x5f5796, 0x051533],
  horizon: [0xffd5a9, 0xace6f8, 0xff9e5f, 0x405677],
  cloudLight: [0xfff5cd, 0xfffef7, 0xffd8a1, 0x5e7296],
  cloudShade: [0xc28c98, 0x89c1ef, 0xc7667a, 0x273358],
  glow: [0xffbe7a, 0xffffe3, 0xffa94d, 0x91caff],
  seaDeep: [0x474275, 0x074d8d, 0x2b376c, 0x02142f],
  seaLight: [0xa2909f, 0x12adb8, 0x925e7b, 0x14446b],
  hemi: [0xffefd0, 0xfffdf8, 0xffded9, 0x92b3f6],
  ground: [0xab8a94, 0xb6b7c9, 0xa8899e, 0x526186],
  solar: [0xffcf9c, 0xfff4e4, 0xffb072, 0xa1c6ff],
};
const rainTints = {
  zenith: 0x404f6e,
  horizon: 0xabb9c4,
  cloudLight: 0x98adbb,
  cloudShade: 0x54677f,
  glow: 0x7992ac,
  seaDeep: 0x122b4b,
  seaLight: 0x437487,
  hemi: 0xc9def0,
  ground: 0x738491,
  solar: 0xbfe4fa,
};
function swatch(hex) {
  return new T.Vector3((hex >> 16) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255);
}
const headings = [
  [0.92, 0.17, -0.35],
  [0.6, 0.72, 0.48],
  [-0.78, 0.12, -0.62],
  [-0.28, 0.54, 0.78],
].map((v) => new T.Vector3(...v).normalize());
const palette = Object.keys(colors).map((key) => ({
  key,
  day: colors[key].map(swatch),
  storm: swatch(rainTints[key]),
}));
const fromDisplay = (out, v) => out.setRGB(v.x, v.y, v.z, T.SRGBColorSpace);
const clamp01 = (n) => Math.max(0, Math.min(1, n));

export function makeMarine(scene, renderer) {
  const uniforms = {
    clock: { value: 0 },
    windTime: { value: 0 },
    daylight: { value: 1 },
    night: { value: 0 },
    gold: { value: 0 },
    rain: { value: 0 },
    mist: { value: 0 },
    direction: { value: new T.Vector3() },
    tile: { value: marineTile() },
    cloudMap: { value: clouds() },
    islands: { value: Array.from({ length: 6 }, () => new T.Vector2(1e5, 1e5)) },
  };
  for (const { key } of palette) uniforms[key] = { value: new T.Vector3() };
  uniforms.bufferSize = { value: new T.Vector2() };
  const shafts = sunbreaks(scene, uniforms);
  const mirror = tideMirror(renderer, uniforms);
  const sky = new T.Mesh(
    new T.SphereGeometry(1, 32, 16),
    new T.ShaderMaterial({
      uniforms,
      vertexShader: skyVertex,
      fragmentShader: skyFragment,
      side: T.BackSide,
      depthWrite: false,
    })
  );
  const ocean = new T.Mesh(
    new T.PlaneGeometry(2, 2, 82, 82),
    new T.ShaderMaterial({
      uniforms: { ...uniforms, ...mirror.uniforms },
      vertexShader: seaVertex,
      fragmentShader: seaFragment,
      side: T.BackSide,
    })
  );
  const drops = shower(uniforms);
  const fill = new T.HemisphereLight(0xfffdf8, 0xb6b7c9, 1.93);
  const sun = new T.DirectionalLight(0xfff4e4, 2.04);
  const fog = (scene.fog = new T.FogExp2(0xa7e2eb, 0.0028));
  sky.frustumCulled = ocean.frustumCulled = false;
  ocean.renderOrder = 10;
  sky.renderOrder = 11;
  sky.name = 'Coastal sky';
  ocean.name = 'Sea';
  drops.name = 'Shower';
  scene.add(sky, ocean, drops, fill, sun);
  const banks = makeCloudBanks(scene, uniforms);
  function setIslands(centers) {
    const m = uniforms.islands.value;
    for (let j = 0; j < m.length; j++) {
      const center = centers[j];
      m[j].set(center?.x ?? 1e5, center?.z ?? 1e5);
    }
  }

  function update({ time = 0, phase = 1, weather = 0, tunnel = 0, reduced = false } = {}) {
    const p = ((phase % 4) + 4) % 4,
      i = Math.floor(p),
      j = (i + 1) % 4;
    const t = p - i,
      blend = t * t * (3 - 2 * t);
    const at = (a, b, c, d) => {
      const v = [a, b, c, d];
      return v[i] + (v[j] - v[i]) * blend;
    };
    const mist = clamp01(weather),
      rain = clamp01(weather - 1);
    const night = at(0, 0, 0, 1);
    const gold = at(0.79, 0, 1, 0);
    uniforms.clock.value = time;
    uniforms.windTime.value = reduced ? 6 : time;
    uniforms.daylight.value = (1 - night) * (1 - rain * 0.87) * (1 - mist * 0.29) * (1 - tunnel);
    banks.visible = tunnel < 0.76;
    shafts.visible = uniforms.daylight.value > 0.01;
    renderer.getDrawingBufferSize(uniforms.bufferSize.value);
    uniforms.rain.value = rain;
    uniforms.mist.value = mist * (1 - rain * 0.55);
    uniforms.night.value = night;
    uniforms.gold.value = gold;
    for (const { key, day, storm } of palette) {
      const v = uniforms[key].value;
      v.copy(day[i])
        .lerp(day[j], blend)
        .lerp(storm, rain * (1 - night * 0.69));
    }
    const from = headings[i],
      to = headings[j],
      dir = uniforms.direction.value;
    dir.copy(from).lerp(to, blend).normalize();
    sun.position.copy(dir).multiplyScalar(280);
    fromDisplay(sun.color, uniforms.solar.value);
    fromDisplay(fill.color, uniforms.hemi.value);
    fromDisplay(fill.groundColor, uniforms.ground.value);
    fill.intensity = at(1.72, 1.93, 1.97, 0.7) * (1 - 0.92 * tunnel) * (1 + 0.1 * rain);
    sun.intensity = at(1.53, 2.04, 1.87, 0.76) * (1 - 0.95 * tunnel) * (1 - 0.84 * rain) * (1 - 0.24 * mist);
    fromDisplay(fog.color, uniforms.horizon.value);
    fog.density = 0.0024 + mist * 0.0052 - rain * 0.0017;
    drops.visible = rain > 0.01 && tunnel < 0.25;
  }
  update();
  return {
    update,
    setIslands,
    setCoast: mirror.setCoast,
    shade: cloudShade(uniforms),
    mirror,
    sun,
    fill,
    ocean,
    sky,
    drops,
  };
}
