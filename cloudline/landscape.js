import * as T from 'three';
import { clamp, mix, smooth, random } from './line.js';

const { PI, sin, cos, abs, max, min, exp } = Math;
const tau = PI * 2;
const rad = (t) => (t * PI) / 180;
const bump = (x, w) => exp((-x * x) / (w * w));
const rgb = (c) => [(c >> 16) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255];
const blend = (a, b, f) => a.map((n, i) => mix(n, b[i], f));
const scale = (c, f) => c.map((x) => x * f);
const tint = (color) => (Array.isArray(color) ? color : rgb(color));

// World-space surfaces use the same daylight and weather as the water.
// Lift the foot of a ridge into sea haze while keeping its crest legible.
const vertexShader = `
 attribute vec3 pigment;
 attribute float kind;
 uniform vec3 horizon,direction,cloudShade;
 uniform float night,gold,mist,rain;
#ifdef WHEEL
 uniform vec3 axle;
 uniform float clock;
 attribute vec3 radial;
#endif
 varying vec3 ink;
 void main(){
  vec3 world=position;
  #ifdef WHEEL
    float a=clock*.052;
    world+=radial*(cos(a)-1.)+cross(axle,radial)*sin(a);
  #endif
  vec3 toEye=cameraPosition-world;
  float d=length(toEye);
  float h=max(world.y,0.);
  float altitude=1.-exp(-h*.033);
  float rim=pow(max(0.,dot(-normalize(toEye),direction)),3.);
  float evening=gold*(1.-rain*.84);
  float diffuse=max(0.,dot(normal * sign(dot(toEye,normal)),direction));
  float air=1.-exp(-d*(.00108+.0044*mist+.0027*rain));
  vec3 base=pigment;
  vec3 veil=mix(horizon,cloudShade,.14);
  veil=mix(veil,vec3(.97,.71,.6),.32*evening);
  if(kind>0.5 && kind<2.){
    vec3 warm=mix(vec3(.355,.284,.416),vec3(.765,.49,.434),diffuse);
    vec3 day=base*(.84+.23*diffuse);
    warm+=.21*rim+max(vec3(0.),base-.41)*.64;
    base=mix(day,warm,evening);
    base=mix(base,vec3(.041,.088,.192)+base*vec3(.11,.139,.159),night);
    air+=.183*(1.-altitude)+.022*kind;
    float frost=smoothstep(.66,.87,pigment.r);
    base=mix(base,vec3(1.,.982,.932),frost*(1.-night)*.69);
    air*=1.-.65*frost*(1.-mist);
  }else{
    base*=.74+.27*diffuse+.08*max(0.,normal.y);
    base=mix(base,vec3(.215,.116,.195)+base*vec3(.72,.5,.47)+vec3(.23,.104,.032)*diffuse,evening);
    base=mix(base,base*vec3(.115,.169,.24)+vec3(.017,.038,.095),night);
    if(kind>2.5){
      vec3 lamp=kind>3.5?vec3(1.,.47,.29):vec3(1.,.793,.461);
      base=mix(base,lamp,max(night,evening*.35));
    }
  }
  base=mix(base,vec3(dot(base,vec3(.31,.55,.14)))*vec3(.89,.96,1.),.56*rain+.13*mist);
  ink=mix(base,veil,min(.994,air+.055*rim));
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }`;
const fragmentShader = `varying vec3 ink; void main(){ gl_FragColor=vec4(ink,1.); }`;

class MeshBatch {
  constructor() {
    this.p = [];
    this.c = [];
    this.k = [];
  }
  face(a, b, c, col, k = 0, cb = col, cc = col) {
    this.p.push(...a, ...b, ...c);
    this.c.push(...tint(col), ...tint(cb), ...tint(cc));
    this.k.push(k, k, k);
  }
  quad(a, b, c, d, col, k = 0) {
    this.face(a, b, c, col, k);
    this.face(c, d, a, col, k);
  }
  flush(scene, material) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3));
    g.setAttribute('pigment', new T.Float32BufferAttribute(this.c, 3));
    g.setAttribute('kind', new T.Float32BufferAttribute(this.k, 1));
    g.computeVertexNormals();
    g.computeBoundingSphere();
    scene.add(new T.Mesh(g, material));
    return g;
  }
}

// Each ridge lofts an irregular crest down to its own shoreline. Cold
// shadows run down the gullies, leaving lighter spurs on the windward side.
function ridges(scene, mat) {
  const rng = random(22123);
  const knots = Array.from({ length: 1024 }, () => rng() - 0.5);
  const noise = (x) => {
    const i = Math.floor(x);
    return mix(knots[i & 1023], knots[(i + 1) & 1023], smooth(x - i));
  };
  const arcs = [
    { r: 974, n: 1280, order: 1.75, base: 75, high: 0x628cc0, low: 0x759ecd, rough: 1 },
    { r: 690, n: 1024, order: 1.36, base: 47, high: 0x427da6, low: 0x5eabbf, rough: 0.81 },
    { r: 463, n: 896, order: 1, base: 27, high: 0x30678d, low: 0x4b928b, rough: 0.52 },
  ];
  for (const [id, { r, n, order, base, high, low, rough }] of arcs.entries()) {
    let batch = new MeshBatch(),
      prev;
    for (let i = 0; i <= n; i++) {
      const a = (tau * i) / n,
        t = 300 + cos(a) * 13 + sin(a * 3) * 4 + id * 94,
        deg = (a * 180) / PI;
      const range = sin(7 * a + id * 1.9) * 0.29 + cos(13 * a + id * 2) * 0.11;
      const lobe =
        base *
        (0.79 +
          range +
          0.49 * noise(t * 0.72) +
          0.205 * noise(t * 2.6) +
          0.105 * noise(7 * t) +
          0.04 * noise(21 * t));
      const valley = bump(deg - 228 - id * 5, 13 + id * 3);
      const passes = (id === 2 ? 33 : 17) * (bump(deg - 74, 14) + bump(deg - 142, 12) + bump(deg - 283, 16));
      const ridge = lobe - 95 * valley - passes - (id > 0 ? 13 * bump(deg - 6, 12) : 0);
      const angle = deg > 180 ? deg - 360 : deg;
      const summit = angle - 7.6;
      const shoulder = abs(summit) * 0.036;
      const snowPeak =
        id === 0
          ? max(
              0,
              218 -
                205 * Math.pow(shoulder, 0.81) +
                6 * noise(t * 3.6) +
                3 * noise(12 * t) +
                26 * bump(summit - 1, 4) -
                17 * bump(summit, 0.98)
            )
          : 0;
      const snowHat = snowPeak > ridge && snowPeak > 98;
      const h = max(-4, ridge, snowPeak || -4);
      const crest = r + (noise(t + 8) * 61 + noise(t * 0.3) * 113);
      const spread = rough * (118 + 33 * sin(9 * a));
      const valleyTone = 0.894 + 0.208 * noise(t + 122) + 0.14 * noise(t * 6);
      const col = blend(rgb(low), rgb(high), 0.58 + 0.34 * noise(t * 3));
      const cut = clamp((143 + noise(t * 6) * 42 + noise(t * 22) * 18) / max(1, h), 0.27, 0.989);
      const section = (snowHat ? [0, 0.32, cut - 0.035, cut, 1] : [0, 0.25, 0.59, 0.83, 1]).map((v, q) => {
        const u = v + (q === 1 || (!snowHat && q === 2) ? 0.14 * noise(3 * t + q * 71) : 0);
        const radius = crest - spread * (1 - u) * (1.14 + 0.42 * noise(t * 4 + q * 0.28));
        const b = a + 0.053 * (1 - u) * sin(9 * a + id) + 0.014 * (1 - u) * sin(23 * a + id);
        let shade = scale(col, (valleyTone + 0.12 * noise(t * 16 + q)) * mix(1.14, 0.91, u));
        if (snowHat && q >= 3 && h > 122)
          shade = blend(shade, rgb(0xf7fbff), smooth((h - 122) / 34) * (0.91 + 0.14 * noise(18 * t)));
        return { p: [radius * cos(b), mix(-3, h, u), radius * sin(b)], c: shade };
      });
      if (prev)
        for (let k = 0; k < 4; k++) {
          const A = prev[k],
            B = section[k],
            C = section[k + 1],
            D = prev[k + 1];
          if (C.p[1] < -0.1 && D.p[1] < -0.1) continue;
          batch.face(A.p, B.p, D.p, A.c, order, B.c, D.c);
          batch.face(B.p, C.p, D.p, B.c, order, C.c, D.c);
        }
      if (i && i % (n / 8) === 0) {
        batch.flush(scene, mat);
        batch = new MeshBatch();
      }
      prev = section;
    }
  }
}

// A shared local coordinate system lets cliffs, houses and trees all sit
// on the same contour. Local +z points away from the railway.
function bay(x, z, angle = 0) {
  const c = cos(angle),
    s = sin(angle);
  const point = (u, y, w) => [x + c * u - s * w, y, z + s * u + c * w];
  const g = new MeshBatch();
  const face = (a, b, d, col, k = 0) => g.face(point(...a), point(...b), point(...d), col, k);
  const quad = (a, b, c, d, col, k = 0) => g.quad(point(...a), point(...b), point(...c), point(...d), col, k);
  function block(x, y, z, w, h, d, col, k = 0) {
    const a = x - w / 2,
      b = x + w / 2,
      l = z - d / 2,
      r = z + d / 2,
      t = y + h;
    const p = [
      [a, y, l],
      [b, y, l],
      [b, y, r],
      [a, y, r],
    ];
    const q = p.map(([x, , z]) => [x, t, z]);
    for (let i = 0; i < 4; i++) quad(p[i], q[i], q[(i + 1) % 4], p[(i + 1) % 4], col, k);
    quad(...q.slice().reverse(), col, k);
  }
  function tree(x, y, z, h, colour, slender = false) {
    const r = h * (slender ? 0.17 : 0.35);
    for (let j = 0; j < 5; j++) {
      const a = (tau * j) / 5,
        b = (tau * (j + 1)) / 5;
      const l = [x + cos(a) * r, y, z + sin(a) * r],
        m = [x + cos(b) * r, y, z + sin(b) * r];
      face(l, [x + h * 0.059, y + h, z], m, colour);
      if (!slender) face(m, [x, y - h * 0.53, z], l, colour);
    }
  }
  return { g, point, face, quad, block, tree };
}

// Each bay has its own palette, roof profiles and clearings. The intervals are
// measured in radii so the houses stay on the two shelves of the headland.
const hamlets = {
  temple: {
    plaster: [0xffedc8, 0xe2b173, 0xad4728],
    tiles: [0x25425a, 0x394c5a],
    roofs: ['hip', 'ridge'],
    lanes: [
      [-0.71, -0.25],
      [-0.17, 0.19],
      [0.36, 0.65],
    ],
  },
  belfry: {
    plaster: [0xffcf86, 0xf39c65, 0xffedb8, 0xffb98d],
    tiles: [0xaf4228, 0xd8632e],
    roofs: ['peak', 'ridge', 'hip'],
    lanes: [
      [-0.69, -0.36],
      [-0.22, 0.31],
      [0.39, 0.73],
    ],
  },
  terrace: {
    plaster: [0xfffafa, 0xfff5db, 0xccdfe2],
    tiles: [0x166aa9, 0x248dcd],
    roofs: ['flat', 'flat', 'hip'],
    lanes: [
      [-0.65, -0.29],
      [-0.18, 0.36],
      [0.42, 0.73],
    ],
  },
  wharf: {
    plaster: [0xe9934a, 0xbc5332, 0xf3d291],
    tiles: [0x305267, 0x804545],
    roofs: ['peak', 'peak', 'ridge'],
    lanes: [
      [-0.7, -0.21],
      [-0.08, 0.15],
      [0.23, 0.58],
    ],
  },
  inn: {
    plaster: [0xffefc2, 0xda966a, 0xf2c782],
    tiles: [0x3d526d, 0x8c4640],
    roofs: ['peak', 'peak', 'hip'],
    lanes: [
      [-0.62, -0.32],
      [-0.23, 0.25],
      [0.4, 0.68],
    ],
  },
  fair: {
    plaster: [0xe77045, 0xffbd54, 0xfbe3bb, 0x3e8c91],
    tiles: [0x27425a, 0xbb4630],
    roofs: ['peak', 'ridge', 'peak'],
    lanes: [
      [-0.72, -0.24],
      [-0.12, 0.14],
      [0.5, 0.7],
    ],
  },
};

// Narrow girders on the seaward face of a structure.
function strut({ quad }, x, y, u, v, z, width, color, k = 0) {
  const f = (width * 0.5) / Math.hypot(u - x, v - y),
    a = (y - v) * f,
    b = (u - x) * f;
  quad([x - a, y - b, z], [x + a, y + b, z], [u + a, v + b, z], [u - a, v - b, z], color, k);
}

function settle(bay, style, { w, d, h, top, shift, rng }) {
  const { block, quad, face, tree } = bay;
  const { plaster, tiles, roofs, lanes } = hamlets[style];
  const pick = (colors) => colors[Math.floor(rng(0, colors.length))];
  const slate = 0x253f55,
    milk = 0xffebbc,
    gold = 0xffaf37,
    scarlet = 0xc23e1b;
  const light = (u, b, z, l, t, lit = true) =>
    quad(
      [u - l / 2, b, z],
      [u - l / 2, b + t, z],
      [u + l / 2, b + t, z],
      [u + l / 2, b, z],
      0x1b3c54,
      lit ? 3 : 0
    );
  function roof(u, y, z, a, b, peak, col, kind, wall) {
    const A = [u - a, y, z - b],
      B = [u + a, y, z - b],
      C = [u + a, y, z + b],
      D = [u - a, y, z + b];
    if (kind === 'peak') {
      const F = [u, y + peak, z - b],
        R = [u, y + peak, z + b];
      face(A, B, F, wall);
      face(C, D, R, wall);
      quad(A, F, R, D, col);
      quad(C, R, F, B, col);
      // Bargeboards outline a gable at a distance.
      for (const end of [A, B]) strut(bay, end[0], y, u, y + peak, z - b - 0.17, 0.33, col);
    } else {
      const span = kind === 'spire' ? 0 : kind === 'hip' ? a * 0.4 : a;
      const L = [u - span, y + peak, z],
        R = [u + span, y + peak, z];
      if (span === 0) {
        face(A, L, B, col);
        face(C, R, D, col);
      } else {
        quad(A, L, R, B, col);
        quad(C, R, L, D, col);
      }
      face(A, D, L, kind === 'ridge' ? wall : col);
      face(B, R, C, kind === 'ridge' ? wall : col);
    }
  }
  function house(u, y, z, size, n, wall = pick(plaster), kind = pick(roofs), tile = pick(tiles)) {
    const depth = size * 0.44,
      cap = y + n * 2.31;
    block(u, y - 1.4, z, size, cap - y + 1.4, depth * 2, wall);
    if (kind === 'flat') {
      block(u, cap, z, size + 0.12, 0.38, depth * 2 + 0.12, milk);
    } else {
      const high = kind === 'peak' ? 0.43 : kind === 'spire' ? 1.26 : 0.235;
      roof(u, cap, z, size * 0.565, depth + 0.32, size * high, tile, kind, wall);
    }
    const cols = Math.max(2, Math.floor(size / 2));
    for (let i = 0; i < n; i++) {
      const py = y + i * 2.31 + 0.51;
      for (let j = 0; j < cols; j++) {
        const px = u + ((j + 0.5) / cols - 0.5) * size;
        const door = !i && !j;
        const lit = rng(0, 1) > 0.39 || (style === 'fair' && !door);
        light(px, door ? y : py, z - depth - 0.19, door ? 1.21 : 0.92, door ? 1.74 : 1.2, lit);
      }
    }
    if (kind === 'peak') light(u, cap + 0.32, z - depth - 0.51, 0.74, 0.69);
    return cap;
  }

  function lane(left, right, high) {
    const lo = high ? shift * 0.84 * w : 0;
    let x = left * w + lo;
    const end = right * w + lo;
    while (end - x > 3.5) {
      const width = min(end - x, rng(4.25, style === 'wharf' ? 8.6 : 6.7));
      const center = x + width / 2,
        t = (center - lo) / w;
      const y = high ? top + (h - top) * 0.45 : top;
      const z = d * ((high ? -0.183 : -0.63) + 0.51 * t * t + rng(-0.053, 0.038));
      const floors = rng(0, 1) < 0.36 ? 1 : rng(0, 1) < 0.73 ? 2 : 3;
      house(center, y, z, width, floors);
      x += width + rng(0.47, 1.63);
    }
    for (let i = 0; i < 3; i++) {
      const t = left - 0.014 - i * 0.025;
      tree(
        t * w + lo,
        (high ? top + (h - top) * 0.4 : top) - 0.41,
        d * ((high ? -0.18 : -0.55) + 0.53 * t * t),
        rng(4.2, 9.7),
        i === 0 ? 0x154940 : 0x2c6a47,
        true
      );
    }
  }
  for (const [a, b] of lanes) lane(a, b, false);
  lane(-0.39, -0.12, true);
  lane(0.11, 0.35, true);

  // Quays are offset from the hill towns. Short wooden fingers leave open
  // water either side so individual silhouettes read through the window.
  const port = style === 'wharf',
    fair = style === 'fair';
  const qx = (port ? 0.18 : fair ? -0.11 : -0.06) * w;
  const length = (port ? 0.92 : fair ? 0.84 : 0.6) * w,
    shore = -d * 1.08;
  block(qx, -0.4, shore + 3.1, length, 2.06, 6.2, 0x94765c);
  block(qx, 1.66, shore + 3.1, length + 0.22, 0.38, 6.55, 0xd3b079);
  for (const sign of [-1, 1]) {
    const px = qx + sign * length * 0.41;
    block(px, -0.19, shore - 3, 1.9, 1.56, 7, 0x854934);
    block(px, 1.36, shore - 3, 2.14, 0.29, 7.2, 0xf2b46c);
    block(px, 1.65, shore - 6, 0.54, 1.33, 0.56, slate);
    block(px, 2.98, shore - 6, 0.67, 0.63, 0.67, milk, 3);
  }
  if (port || fair) {
    const left = qx - length * 0.46;
    for (let i = 0; i < (fair ? 6 : 4); i++)
      house(
        left + 5.65 * i,
        2.04,
        shore + 2.29,
        4.96,
        i % 3 === 0 ? 2 : 1,
        plaster[i % plaster.length],
        'peak'
      );
  } else {
    house(qx, 2.04, shore + 2.8, 6.33, 1, milk, 'hip');
  }

  const mid = top + (h - top) * 0.45;
  const crest = shift * 0.84 * w;
  if (style === 'temple') {
    // A lacquered pagoda climbing out of the cedar grove above the torii.
    const x = crest - 7,
      z = 0.22 * d;
    block(x, mid - 3, z, 11, h - mid + 3, 11, 0x755344);
    for (let i = 0; i < 4; i++) {
      const y = h + i * 4.46,
        r = 7.65 - i * 0.82;
      block(x, y - 0.1, z, r * 1.08, 2.62, r * 1.08, scarlet);
      block(x, y + 0.18, z, r * 1.19, 0.39, r * 1.19, gold, 3);
      for (let j = -1; j <= 1; j++) light(x + j * r * 0.32, y + 0.81, z - r * 0.54 - 0.19, 1.13, 1.28);
      // Upturned eaves catch the last light above the cliffs.
      for (let side = 0; side < 4; side++) {
        const eave = (t, v, b) => [
          x + cos((side * PI) / 2) * t + sin((side * PI) / 2) * b,
          y + v,
          z + sin((side * PI) / 2) * t - cos((side * PI) / 2) * b,
        ];
        for (const j of [-1, 1]) {
          const end = eave(r * j, 3.36, r),
            low = eave(0, 2.41, r),
            tip = eave(0, 5.7, 0);
          face(low, tip, end, slate);
          quad(low, end, eave(r * j, 2.99, r), eave(0, 2.04, r), gold);
        }
      }
    }
    block(x, h + 18, z, 0.58, 5, 0.58, 0xb07729);
    block(x, h + 22, z, 1.04, 1, 1.04, gold, 3);
  } else if (style === 'belfry') {
    const x = crest - 4,
      z = -0.13 * d;
    const y = house(x, mid, z, 6.72, 5, 0xffbf70, 'spire', 0x286b66);
    block(x, y - 3.39, z, 7.18, 0.68, 6.57, milk);
    block(x, y - 2.7, z - 3.02, 3.39, 2.48, 0.35, slate);
    block(x, y - 2.19, z - 3.29, 1.51, 1.81, 0.31, gold, 3);
    house(x + 6.91, mid, z - 1, 7.3, 2, milk, 'ridge');
  } else if (style === 'terrace') {
    for (const [x, y, z, r] of [
      [crest + 5, mid, -0.12 * d, 4.27],
      [-w * 0.52, top, -0.53 * d, 3],
    ]) {
      const cap = house(x, y, z, r * 2.05, 4, 0xfff8ee, 'flat');
      const dome = (s, t) => [
        x + r * cos(s) * cos(t),
        cap + 0.35 + 1.09 * r * sin(t),
        z + r * sin(s) * cos(t),
      ];
      for (let j = 0; j < 12; j++) {
        const a = (j * tau) / 12,
          b = ((j + 1) * tau) / 12;
        for (let i = 0; i < 3; i++) {
          const up = (i * PI) / 6;
          if (i === 2) face(dome(a, up), dome(b, up), dome(a, PI / 2), 0x0863b7);
          else quad(dome(a, up), dome(b, up), dome(b, up + PI / 6), dome(a, up + PI / 6), 0x0863b7);
        }
      }
      block(x, cap + r + 0.21, z, 0.46, 1.76, 0.46, gold, 3);
    }
  } else if (port) {
    const x = qx + length * 0.15,
      z = shore + 1.41;
    for (const s of [-1, 1]) strut(bay, x + s * 5, 2, x + s * 2.41, 13, z, 1.22, 0xb64422);
    block(x, 12, z, 8.3, 1.7, 2.3, scarlet);
    block(x, 13.7, z, 5.8, 3.47, 3, gold);
    light(x + 0.49, 14.63, z - 1.55, 3.71, 1.74);
    strut(bay, x - 3, 15, x + 1, 23, z, 1, scarlet);
    strut(bay, x + 2, 15, x + 1, 23, z, 1, scarlet);
    strut(bay, x - 5, 13.41, x + 14, 27, z, 1.33, 0xf48022);
    strut(bay, x - 5, 13.41, x + 1, 23, z, 0.38, slate);
    strut(bay, x + 1, 23, x + 14, 27, z, 0.35, slate);
    block(x + 14, 15, z, 0.28, 12, 0.29, slate);
    block(x + 14, 13.82, z, 1.25, 1.51, 1.1, gold, 3);
  } else if (style === 'inn') {
    const x = crest,
      z = -d * 0.14;
    house(x, mid, z, 14.3, 4, 0xffdba8, 'hip', slate);
    for (const i of [-1, 1]) house(x + i * 6.27, mid, z - 4.31, 5.5, i === -1 ? 5 : 6, milk, 'spire', slate);
  }
}

// The spokes and cabins share one rotating mesh. A spoke vertex rotates
// about the hub. Every vertex on a cabin uses the same hanger displacement,
// so the floor stays level while the train and wheel move independently.
function ferrisWheel(scene, mat, terrain, rotor) {
  const X = 16,
    Y = 26.1,
    Z = -15.6,
    R = 16.3,
    count = 14;
  const red = 0xdc4024,
    ivory = 0xffefb6,
    ink = 0x284259;
  const { point, block, g, quad } = rotor;
  const centre = new T.Vector3(...point(X, Y, Z));
  const axle = new T.Vector3(...point(X, Y, Z + 1)).sub(centre).normalize();
  const radial = [];
  const hinge = (x, y) => new T.Vector3(...point(x, y, Z)).sub(centre);
  const rim = (a, r = R) => [X + r * cos(a), Y + r * sin(a)];
  terrain.block(X, 0.55, Z, 20, 4.62, 7.8, 0x9a765c);
  terrain.block(X, 5.17, Z, 20.14, 0.73, 7.85, ivory);
  for (const dz of [-2.13, 2.13]) {
    for (const dx of [-8.4, 8.4]) {
      strut(terrain, X + dx, 5.9, X, Y, Z + dz, 1.11, ink);
      strut(terrain, X + dx, 5.9, X, Y, Z + dz - 0.16, 0.51, ivory, 3);
    }
  }
  for (let i = 0; i < count * 4; i++) {
    const a = (i * tau) / (count * 4),
      b = ((i + 1) * tau) / (count * 4);
    strut(rotor, ...rim(a), ...rim(b), Z - 0.83, 0.73, red, 4);
    strut(rotor, ...rim(a), ...rim(b), Z + 0.83, 0.65, ink);
    quad([...rim(a), Z - 0.83], [...rim(b), Z - 0.83], [...rim(b), Z + 0.83], [...rim(a), Z + 0.83], red);
    strut(rotor, ...rim(a, R - 1.62), ...rim(b, R - 1.62), Z, 0.33, ivory);
    if (i % 4 === 0) strut(rotor, X, Y, ...rim(a), Z + 0.18, 0.33, ivory);
    else if (i % 4 === 2)
      for (const sign of [-1, 1])
        strut(rotor, ...rim(a, R - 1.65), ...rim(a + (sign * PI) / count), Z, 0.34, ivory, 3);
  }
  // Project along the axle into the plane of the wheel.
  const delta = new T.Vector3();
  for (let i = 0; i < g.p.length; i += 3) {
    delta.fromArray(g.p, i).sub(centre).projectOnPlane(axle).toArray(radial, i);
  }
  for (let i = 0; i < count; i++) {
    const [x, y] = rim((i * tau) / count);
    const body = [red, 0x179baa, 0xffb41a, 0xff805c][i % 4];
    const p = hinge(x, y);
    block(x, y - 2.53, Z, 2.14, 1.94, 2.3, body);
    block(x, y - 0.59, Z, 2.48, 0.43, 2.47, ivory, 3);
    quad(
      [x - 0.79, y - 1.83, Z - 1.29],
      [x - 0.79, y - 0.87, Z - 1.29],
      [x + 0.79, y - 0.87, Z - 1.29],
      [x + 0.79, y - 1.83, Z - 1.29],
      ink,
      3
    );
    while (radial.length < g.p.length) p.toArray(radial, radial.length);
  }
  for (let j = 0; j < 16; j++) {
    const a = (j * tau) / 16,
      b = ((j + 1) * tau) / 16;
    terrain.face([X, Y, Z - 2.78], [...rim(a, 2.39), Z - 2.78], [...rim(b, 2.39), Z - 2.78], red, 4);
  }
  const star = (i) => [...rim(PI / 2 + (i * PI) / 5, i % 2 ? 0.84 : 2.13), Z - 2.96];
  for (let j = 0; j < 10; j++) terrain.face([X, Y, Z - 2.96], star(j), star(j + 1), ivory, 3);
  const material = new T.ShaderMaterial({
    vertexShader,
    fragmentShader,
    side: T.DoubleSide,
    uniforms: { ...mat.uniforms, axle: { value: axle } },
    defines: { WHEEL: 1 },
  });
  const geometry = g.flush(scene, material);
  geometry.setAttribute('radial', new T.Float32BufferAttribute(radial, 3));
  geometry.boundingSphere.set(centre, R + 3.3);
}

function promontory(scene, mat, source, seed) {
  const [x, z, az, w, d, h, style = 'pine'] = source;
  const randomFloat = random(seed),
    rng = (a, b) => a + (b - a) * randomFloat();
  const terrain = bay(x, z, rad(az + 180));
  const { g, quad, face, block, tree } = terrain;
  const n = w < 23 ? 23 : 44;
  const shelved = Object.hasOwn(hamlets, style),
    steep = style === 'stacks';
  const tint = steep ? 0xb19578 : 0x947f70;
  const pine = [0x2a6457, 0x377256, 0x588448, 0x668a50, 0x255d50];
  const contour = Array.from({ length: n }, (_, i) => {
    const a = (tau * i) / n;
    const f = 1 + 0.06 * sin(5 * a + seed) + 0.11 * sin(3 * a + 0.52 * seed) + rng(-0.07, 0.07);
    return [cos(a) * f, sin(a) * f];
  });
  let last;
  const top = shelved ? min(h * 0.31, 5.2) : steep ? h * 0.81 : h * 0.46;
  const shift = rng(-0.24, 0.24);
  const levels = [
    [1.15, -0.9, 0x579e9d],
    [1.115, 0.19, 0xe9e1b0],
    [1.014, 0.83, tint],
    [0.975, top * 0.67, tint],
    [0.91, top - 0.35, steep ? 0x9b916a : 0x708d53],
    [0.88, top, 0x9aa556],
    [0.61, top + 0.035, 0x447955],
    [0.57, top + (h - top) * 0.43, 0x698b51],
    [0.36, top + (h - top) * 0.48, 0x457247],
    [0.29, h * 0.88, 0x659055],
    [0.115, h, 0x709249],
    [0, h + 0.12, 0x74934e],
  ];
  const surface = [];
  for (const [layer, [r, y, c]] of levels.entries()) {
    const lift = layer >= 6 ? (layer === 6 ? 0.23 : 0.28) : 0;
    const shape = contour.map(([u, v], j) => {
      const dy =
        layer <= 1
          ? 0
          : layer === 5 || layer === 6
            ? 0
            : layer > 6
              ? min(h * 0.12, h * r * 0.24)
              : min(0.51, h * 0.06);
      const yy = y + dy * (0.65 * sin(5 * j + 3 * layer) + 0.31 * sin(j * 3));
      return [w * (u * r + shift * lift * 3), yy, d * (r * v + lift)];
    });
    if (last)
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        const shade = 0.94 + rng(-0.065, 0.094);
        const a = last[i],
          b = shape[i],
          e = last[j],
          f = shape[j];
        quad(a, b, f, e, scale(rgb(c), shade));
        if (layer === 1 && i % 4 !== 0) {
          const pad = (p) => [p[0] * 1.018, 0.135, p[2] * 1.018];
          quad([b[0], 0.16, b[2]], pad(b), pad(f), [f[0], 0.16, f[2]], 0xc1e6d7);
        }
        if (layer === 3 && randomFloat() < 0.62) {
          const s = rng(0.55, 1.3);
          const k = [a[0] * 1.044, a[1] + s, a[2] * 1.044];
          face([a[0] * 1.09, -0.24, a[2] * 1.09], k, [e[0] * 1.08, -0.24, e[2] * 1.08], 0xb9ad88);
          face(k, b, f, tint);
          face(k, f, [e[0] * 1.08, -0.24, e[2] * 1.08], tint);
        }
        if ((layer === 7 || layer === 9 || layer === 10) && i % 2 === 0) surface.push(b);
      }
    last = shape;
  }
  for (let i = 0; i < surface.length; i++) {
    const [u, v, a] = surface[i];
    if (randomFloat() < (steep ? 0.69 : 0.105)) continue;
    const tall = style === 'grove' || i % 6 === 0;
    const H = rng(1.6, 4.2) * (tall ? 1.83 : 1) * min(1, w / 15);
    tree(u, v - H * 0.18, a, H, pine[i % 5], tall);
  }
  if (shelved) {
    settle(terrain, style, { w, d, h, top, shift, rng });
    if (style === 'fair') ferrisWheel(scene, mat, terrain, bay(x, z, rad(az + 180)));
  } else if (style === 'gate') {
    // A vermilion gate on the wash rocks, seen from Saltlight.
    const z = -d * 1.45;
    for (const q of [-1, 1]) {
      block(q * 2.88, -0.45, z, 0.64, 7.83, 0.67, 0xb3452b);
      block(q * 2.88, -0.45, z, 0.97, 1.58, 1.06, 0x344755);
    }
    block(0, 5.41, z, 9, 0.42, 0.52, 0xba4423);
    block(0, 5.61, z, 0.79, 1.65, 0.62, 0x873d28);
    block(0, 7.14, z, 10.85, 0.38, 1, 0xe06c2d);
    block(0, 7.51, z, 11.56, 0.41, 1.27, 0x24404b);
  } else if (style === 'light') {
    block(0, h, 0.28 * d, 2.6, 9, 2.7, 0xfff2df);
    block(0, h + 4, 0.28 * d, 2.67, 2, 2.78, 0xc3492d);
    block(0, h + 9, 0.28 * d, 3.8, 0.6, 3.8, 0x24404b);
    block(0, h + 9.6, 0.28 * d, 2.37, 2, 2.37, 0xfbd79a, 3);
    block(0, h + 11.6, 0.28 * d, 3.1, 0.68, 3.1, 0xa04230);
  }
  g.flush(scene, mat);
}

// The distant road between the two western settlements has a single
// suspended span. The deck, rails, cables and hangers share one mesh.
function suspensionBridge(scene, mat) {
  const { g, quad, block, point } = bay(-359, -35, -PI / 2),
    lights = [];
  const metal = 0x4b6f81,
    pier = 0xb6bdaa;
  block(0, 11.48, 0, 223, 0.91, 4.4, metal);
  block(0, 12.39, 0, 223, 0.34, 4.6, 0xeee1ca);
  for (const x of [-92, -68, 68, 92]) block(x, -1, 0, 1.53, 12.5, 3.27, pier);
  for (const x of [-46, 46]) {
    block(x, -1, 0, 4.72, 3.4, 9, pier);
    block(x, 2.4, 0, 2.18, 9.2, 7.6, pier);
    for (const j of [-1, 1]) {
      block(x - 1.02 * j, 11.52, -2.68, 1.1, 26, 1.14, 0xd1d5bf);
      block(x - 1.02 * j, 11.52, 2.68, 1.1, 26, 1.14, 0xd1d5bf);
    }
    for (const y of [18, 29, 36]) block(x, y, 0, 2.72, 1.37, 6.29, pier);
  }
  const c = (x) => (abs(x) <= 46 ? 16 + 21 * (x / 46) ** 2 : 12.9 + 24.1 * ((abs(x) - 102) / 56) ** 2);
  for (const z of [-2.65, 2.65]) {
    for (let i = -51; i < 51; i++) {
      const x = i * 2,
        t = x + 2;
      quad([x, c(x), z], [x, c(x) + 0.32, z], [t, c(t) + 0.32, z], [t, c(t), z], metal);
      if (i % 2 === 0) {
        if (z > 0) lights.push(...point(x, c(x) + 0.47, z), ...point(x, 13.34, z));
        quad([x, 12, z], [x, c(x), z], [x + 0.11, c(x), z], [x + 0.11, 12, z], 0x688196);
        block(x, 12.64, z, 0.23, 0.5, 0.25, 0xeff0e6, 3);
      }
    }
  }
  g.flush(scene, mat);
  const lamps = new T.BufferGeometry();
  lamps.setAttribute('position', new T.Float32BufferAttribute(lights, 3));
  const lanterns = new T.Points(
    lamps,
    new T.ShaderMaterial({
      uniforms: mat.uniforms,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `
    varying float haze;
    uniform float mist,rain;
    void main(){
     vec4 view=modelViewMatrix*vec4(position,1.);
     gl_Position=projectionMatrix*view;
     gl_PointSize=clamp(1240./-view.z,2.,11.);
     haze=exp(view.z*(.0016+mist*.008+rain*.003));
    }`,
      fragmentShader: `
    uniform float night,gold;
    varying float haze;
    void main(){
     float radius=length(gl_PointCoord-.5);
     float glow=(1.-smoothstep(.01,.48,radius))*.38+1.-smoothstep(.0,.17,radius);
     gl_FragColor=vec4(1.,.73,.37,glow*haze*(night+.36*gold));
    }`,
    })
  );
  scene.add(lanterns);
}

function tidalArch(scene, mat) {
  const { g, quad, tree, point: place } = bay(163, -227, rad(27));
  // Link two truncated, wind-sculpted stacks over the channel.
  const wall = 0x9c8875;
  const seed = random(8361);
  // Aprons of tilted strata and smaller stacks break up the two feet.
  function basalt(x, z, r, h, j) {
    const levels = [
      [-0.6, 1.42, 0x789e9e],
      [0.27, 1.33, 0xd4d8b9],
      [h * 0.12, 1.22, 0x8e786e],
      [h * 0.57, 0.94, 0x998678],
      [h * 0.64, 0.99, 0xc59769],
      [h * 0.92, 0.83, 0xa8967d],
      [h, 0.65, h > 8 ? 0x658041 : 0xc1a786],
    ];
    let prev;
    const n = 7;
    const corners = Array.from({ length: n }, (_, k) => 1 + 0.21 * seed());
    for (const [y, s, c] of levels) {
      const p = corners.map((v, k) => {
        const a = (tau * k) / n + j * 0.61;
        return [x + r * s * v * cos(a) + y * 0.16, y + sin(a) * y * 0.083, z + r * s * v * sin(a)];
      });
      if (prev) for (let k = 0; k < n; k++) quad(p[k], p[(k + 1) % n], prev[(k + 1) % n], prev[k], c);
      prev = p;
    }
    for (let k = 0; k < n; k++)
      g.face(
        ...[prev[k], prev[(k + 1) % n], [x + 0.16 * h, h + 0.16, z]].map((t) => place(...t)),
        h > 8 ? 0x789844 : 0xb9a58a
      );
    if (h > 8) tree(x + 0.14 * h, h, z, 1.46 + seed() * 2.67, 0x34674e);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const u = 12 + i * 2.17;
      basalt(
        side * u,
        -5.08 + seed() * 2,
        2.1 + seed() * 1.77,
        (5.74 + seed() * 10.5) * smooth((34 - u) / 10),
        i
      );
    }
    for (let i = 0; i < 15; i++)
      basalt(side * (10 + seed() * 21), -7.7 - seed() * 4, 1 + seed() * 2.1, 0.89 + seed() * 2.73, i);
  }
  let last;
  for (let i = 0; i <= 38; i++) {
    const a = (i * PI) / 38,
      x = -25 * cos(a);
    const ceiling = abs(x) < 12 ? 1.6 + 9.6 * Math.sqrt(1 - (x / 12) ** 2) - 0.5 * cos(5 * i) : -1.43;
    const h =
      max(ceiling + 4.62, 7.6 + 10.21 * bump(x - 14, 9) + 14.5 * bump(x + 15, 9) + 4.2 * bump(x, 8)) +
      1.34 * sin(7 * a) +
      cos(4.17 * i) * 0.55;
    const edge = 3.87 + 1.64 * sin(7 * a + 0.43) + sin(i * 21.38) * 0.77;
    const k = [
      [x, ceiling, -edge - 1.51],
      [x + 0.7 * sin(i), h - 1.85, -edge - 0.92],
      [x, h, -edge * 0.65],
      [x, h + 0.32, 1],
      [x, h - 0.8, edge],
      [x, ceiling, edge],
    ];
    if (last)
      for (let n = 0; n < 6; n++) {
        const m = (n + 1) % 6;
        quad(
          last[n],
          k[n],
          k[m],
          last[m],
          n === 2 || n === 3 ? 0x799148 : n === 5 ? 0x655c5a : n === 1 ? 0xb49d71 : wall
        );
      }
    if (i > 3 && i < 31 && i % 2 === 0)
      tree(x, h - 0.23, 0, 2.1 + 2.32 * abs(sin(i * 42)), i % 4 ? 0x3d6b4c : 0x4d803f, true);
    if (i === 0 || i === 38) quad(k[0], k[1], k[4], k[5], wall);
    last = k;
  }
  g.flush(scene, mat);
}

export function makeLandscape(scene, marine) {
  const mat = new T.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: marine.sky.material.uniforms,
    side: T.DoubleSide,
  });
  ridges(scene, mat);
  const coast = new T.Group();
  scene.add(coast);
  const groups = [
    // world x, z, coast direction, two radii, height and settlement
    [121, 241, 160, 22, 14, 9, 'gate'],
    [227, 302, 123, 69, 34, 28, 'temple'],
    [-17, 323, 180, 69, 34, 23, 'grove'],
    [334, 148, 110, 50, 24, 18, 'belfry'],
    [313, 89, 107, 37, 18, 9.2],
    [317, -56, 82, 61, 24, 21, 'terrace'],
    [307, -137, 52, 38, 21, 26, 'grove'],
    [267, -321, 38, 39, 26, 17, 'pine'],
    [209, -240, 31, 10, 10, 15, 'stacks'],
    [69, -291, 11, 34, 18, 12, 'light'],
    [-77, -344, -24, 67, 31, 17, 'wharf'],
    [-211, -318, -48, 33, 19, 5.5],
    [-251, -181, -71, 45, 24, 14.3, 'grove'],
    [-362, -156, -75, 46, 25, 18, 'pine'],
    [-364, 81, -96, 46, 30, 24, 'inn'],
    [-255, 141, -136, 24, 17, 13, 'light'],
    [-197, 210, -138, 52, 21, 20, 'fair'],
    [-94, 319, -170, 33, 19, 14, 'grove'],
    [-27, 34, 195, 28, 19, 12, 'pine'],
    [26, -19, 29, 24, 19, 17, 'grove'],
  ];
  groups.forEach((source, i) => promontory(coast, mat, source, 715 + i * 71631));
  suspensionBridge(coast, mat);
  tidalArch(coast, mat);
  marine.setCoast?.(coast);
}
