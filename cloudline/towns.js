import * as T from 'three';
import { finish, streetMaterial, streetLight, windowMaterial } from './surfaces.js';
import { localLight } from './tram.js';
import { makePromenade } from './promenade.js';
import { makeShop } from './shops.js';
import { makeLanes } from './lanes.js';
import { makeRooms } from './rooms.js';
import { streetHouse } from './facades.js';
import { buildQuay, gardenFalls } from './quay.js';
import { paintCounter, buildCounter } from './counters.js';

// Height is measured from the water to the rail. Everything else is local to
// the platform, with the train's forward direction along the positive Z axis.
const names = ['盐光总站', '芒果湾', '风铃丘', '白鲸港', '云上庭院', '星灯终点站'];
const english = [
  'Saltlight Terminus',
  'Mango Tide',
  'Windbell Hill',
  'Whale Harbor',
  'Sky Garden',
  'Starlight Terminal',
];
const stationColours = ['#28675e', '#b25722', '#46754c', '#216995', '#a43b35', '#3e527e'];
const paper = '#fff4cf',
  brass = '#eab860',
  oak = '#965832',
  beamWood = '#663d2b',
  coal = '#293e44';
const skyGlass = 'glass',
  lightBox = 'lantern';
const { sin, cos, PI } = Math,
  tau = 2 * PI;
const add = (p, d) => [p[0] + d[0], p[1] + d[1], p[2] + d[2]];
const offset = (p, d, s) => [p[0] + d[0] * s, p[1] + d[1] * s, p[2] + d[2] * s];
const unit = (a) => {
  const l = Math.hypot(...a) || 1;
  return a.map((n) => n / l);
};
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// A small atlas per station keeps all its printed signs in a single draw.
function stationAtlas(index, name) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 512;
  const c = canvas.getContext('2d');
  const accent = stationColours[index];
  function text(s, x, y, size, ink, weight = 700, width = 990) {
    c.font = weight + ' ' + size + 'px "Trebuchet MS", "Microsoft YaHei", "PingFang SC", sans-serif';
    c.textBaseline = 'middle';
    c.textAlign = 'center';
    c.fillStyle = ink;
    c.fillText(s, x, y, width);
  }
  c.fillStyle = '#fff7df';
  c.fillRect(0, 0, 1024, 512);
  c.fillStyle = accent;
  c.fillRect(0, 232, 1024, 84);
  c.beginPath();
  c.arc(123, 109, 75, 0, tau);
  c.fill();
  c.strokeStyle = paper;
  c.lineWidth = 5;
  c.beginPath();
  c.arc(123, 109, 64, 0, tau);
  c.stroke();
  text('0' + (index + 1), 123, 112, 68, paper);
  text([...name].join(' '), 596, 92, 114, '#172f2c', 800, 739);
  text(english[index].toUpperCase(), 598, 191, 43, accent);
  text('◀   ' + names[(index + 5) % 6], 214, 275, 39, paper);
  text(names[(index + 1) % 6] + '   ▶', 810, 275, 39, paper);
  c.fillStyle = '#fcda90';
  c.fillRect(0, 318, 1024, 4);
  c.fillStyle = accent;
  c.fillRect(0, 328, 1024, 184);
  text('C L O U D L I N E', 780, 371, 34, '#f5d68b');
  text(
    ['售 票 处', '鲜 果 市 集', '风 铃 茶 屋', '海 港 食 堂', '云 上 茶 寮', '星 灯 书 店'][index],
    780,
    452,
    65,
    paper
  );
  text(name, 260, 404, 72, paper, 800, 490);
  text(english[index], 260, 474, 35, '#ffe49e');
  paintCounter(c, index);
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// A rotating slice through the light cone keeps the edges soft from
// the train and from the opposite quay, without a screen-space bloom pass.
function harbourBeam(root, x, y, z) {
  const light = new T.ShaderMaterial({
    uniforms: { power: { value: 0 } },
    vertexShader: `
      varying vec2 span;
      varying float opacity;
      void main() {
        span=position.xy;
        vec3 lamp=modelViewMatrix[3].xyz;
        vec3 axis=modelViewMatrix[0].xyz;
        vec3 side=cross(axis,normalize(lamp));
        opacity=(1.-smoothstep(96.,320.,length(lamp)))*smoothstep(.04,.34,length(side));
        vec3 offset = side / max(.001,length(side)) * span.y * (1.65 + 5.6 * abs(span.x));
        gl_Position=projectionMatrix*vec4(lamp+axis*span.x*64.+offset,1.);
      }`,
    fragmentShader: `
      uniform float power;
      varying vec2 span;
      varying float opacity;
      void main(){
        float d=abs(span.x);
        float profile=1.-smoothstep(.18,1.,abs(span.y));
        float a=opacity*power*profile*(1.-smoothstep(.01,1.,d))/(1.+3.2*d);
        gl_FragColor=vec4(1.,.81,.45,a);
      }`,
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    forceSinglePass: true,
  });
  const screen = new T.Mesh(new T.PlaneGeometry(2, 2, 16, 1), light);
  screen.geometry.boundingSphere = new T.Sphere(new T.Vector3(), 66);
  screen.position.set(x, y, z);
  root.add(screen);
  return (t, strength) => {
    screen.visible = strength > 0.008;
    screen.rotation.y = t * 0.36 + 1.02;
    light.uniforms.power.value = strength * 0.68;
  };
}

export function makeTown(index, name = names[index], height = 8) {
  const root = new T.Group();
  root.name = name;
  let seed = 9182 + index * 987;
  const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const range = (a, b) => a + (b - a) * random();
  const pick = (a) => a[Math.floor(random() * a.length)];
  const accent = stationColours[index],
    sea = -height;
  const roofColor = ['#40706f', '#b45432', '#527664', '#37566c', '#405b57', '#3a4e71'][index];
  const grass = ['#94b453', '#98ba4a', '#aabe57', '#89a556', '#9fbb68', '#90ab5c'][index];
  const colors = new Map();
  // Keep surface scatter independent of structural details.
  let scatterSeed = 1832 + index * 317;
  const scatter = (a, b) =>
    a + ((b - a) * ((scatterSeed = (scatterSeed * 48271) % 2147483647) - 1)) / 2147483646;
  function rgb(c) {
    if (!colors.has(c)) colors.set(c, new T.Color(c));
    return colors.get(c);
  }

  // Bake the many small architectural parts into colored triangle batches.
  // Windows and lamps stay separate so a single uniform can bring each to life.
  const lightField = streetLight();
  const rooms = makeRooms(root, index, lightField);
  const chimneys = [];
  const chimney = (x, y, z) => chimneys.push([x, y, z]);
  const batch = () => ({ positions: [], colors: [], uv: [], coating: [] });
  const landscape = batch(),
    details = batch(),
    windows = batch(),
    bulbs = batch(),
    counter = batch(),
    signs = batch();
  let layer = landscape;
  let beacon;
  const rotors = [],
    emitters = [];
  const woodTints = new Set([beamWood, oak, '#714433', '#a46240', '#7a4c34', '#604537', '#b7825e']);
  function tri(a, b, c, tint, shade = 1, skin) {
    const target = tint === skyGlass ? windows : tint === lightBox ? bulbs : layer;
    target.positions.push(...a, ...b, ...c);
    if (target === windows) {
      target.uv.push(0, 0, 1, 0, 1, 1);
    }
    if (target === layer) {
      const { r, g, b: v } = rgb(tint);
      if (skin == null)
        skin =
          g > r * 1.15 && g > v * 1.27 ? finish.foliage : woodTints.has(tint) ? finish.timber : finish.lime;
      target.coating.push(skin, skin, skin);
      for (let i = 0; i < 3; i++) target.colors.push(r * shade, g * shade, v * shade);
    }
  }
  function quad(a, b, c, d, tint, shade, skin) {
    tri(a, b, c, tint, shade, skin);
    tri(c, d, a, tint, shade, skin);
    if (tint === skyGlass) {
      const uv = windows.uv;
      uv.splice(uv.length - 6, 6, 1, 1, 0, 1, 0, 0);
    }
  }
  function merge(data, material, at = [0, 0, 0]) {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(data.positions, 3));
    if (data.colors.length) geo.setAttribute('color', new T.Float32BufferAttribute(data.colors, 3));
    if (data.uv.length) geo.setAttribute('uv', new T.Float32BufferAttribute(data.uv, 2));
    if (data.coating.length) geo.setAttribute('coating', new T.Uint8BufferAttribute(data.coating, 1));
    if (data === windows) {
      const occupancy = new Float32Array(data.positions.length / 3);
      // Assign a constant level to both triangles of each pane.
      for (let j = 0; j < occupancy.length; j += 3) {
        const paired = data.uv[j * 2] === 1;
        const level = paired ? occupancy[j - 1] : 0.12 + 0.88 * Math.abs(sin(j * 247.3 + index * 17));
        occupancy.fill(level, j, j + 3);
      }
      geo.setAttribute('occupancy', new T.BufferAttribute(occupancy, 1));
    }
    geo.computeVertexNormals();
    const obj = new T.Mesh(geo, material);
    obj.position.set(...at);
    obj.castShadow = obj.receiveShadow = true;
    root.add(obj);
    return obj;
  }
  // Cuboids are built from half-axes, so braces and roofs can run at any angle.
  function prism(p, u, v, w, tint, skin) {
    const base = offset(offset(offset(p, u, -1), v, -1), w, -1);
    const a = offset(base, u, 2),
      b = offset(a, w, 2),
      c = offset(base, w, 2);
    const d = offset(base, v, 2),
      e = offset(a, v, 2),
      f = offset(b, v, 2),
      g = offset(c, v, 2);
    quad(base, a, b, c, tint, 0.76);
    quad(g, f, e, d, tint, 1, skin);
    quad(base, d, e, a, tint, 0.95);
    quad(a, e, f, b, tint, 0.89);
    quad(b, f, g, c, tint, 0.96);
    quad(c, g, d, base, tint);
  }
  function box(x, y, z, w, h, d, tint, yaw = 0, skin) {
    prism(
      [x, y, z],
      [(cos(yaw) * w) / 2, 0, (-sin(yaw) * w) / 2],
      [0, h / 2, 0],
      [(sin(yaw) * d) / 2, 0, (cos(yaw) * d) / 2],
      tint,
      skin
    );
  }
  function beam(a, b, w, tint, depth = w) {
    const delta = b.map((n, i) => n - a[i]);
    const u = unit(cross(delta, Math.abs(delta[1]) < 0.9 * Math.hypot(...delta) ? [0, 1, 0] : [0, 0, 1]));
    const v = unit(cross(u, delta));
    prism(
      offset(a, delta, 0.5),
      u.map((q) => (q * w) / 2),
      delta.map((q) => q / 2),
      v.map((q) => (q * depth) / 2),
      tint
    );
  }
  function ring(x, y, z, rx, rz, n, angle = 0) {
    return Array.from({ length: n }, (_, j) => [
      x + cos((j * tau) / n + angle) * rx,
      y,
      z + sin((j * tau) / n + angle) * rz,
    ]);
  }
  function connect(a, b, tint, variation = 0) {
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length;
      quad(a[i], b[i], b[j], a[j], tint, variation ? range(1 - variation, 1 + variation) : 1);
    }
  }
  function cap(a, p, tint) {
    for (let i = 0; i < a.length; i++) tri(a[(i + 1) % a.length], a[i], p, tint);
  }
  function cone(x, y, z, r1, r2, h, tint, n = 10, top = true) {
    const low = ring(x, y, z, r1, r1, n),
      hi = ring(x, y + h, z, r2, r2, n);
    if (r2) connect(low, hi, tint);
    if (top || !r2) cap(r2 ? hi : low, [x, y + h, z], tint);
  }
  function oval(x, y, z, w, d, tint, n = 9) {
    cap(ring(x, y, z, w, d, n), [x, y, z], tint);
  }
  function blob(x, y, z, rx, ry, rz, tint, n = 6) {
    const a = ring(x, y - 0.36 * ry, z, rx * 0.87, rz * 0.87, n);
    const b = ring(x, y + 0.31 * ry, z, rx, rz, n, (0.5 * PI) / n);
    connect(a, b, tint, 0.09);
    cap(b, [x, y + ry, z], tint);
    cap(a, [x, y - ry, z], tint);
  }
  function sign(x, y, z, d, h, y0 = 0, y1 = 318, x0 = 0, x1 = 1024) {
    const a = [x, y - h / 2, z - d / 2],
      b = [x, y - h / 2, z + d / 2],
      c = [x, y + h / 2, z + d / 2],
      e = [x, y + h / 2, z - d / 2];
    signs.positions.push(...a, ...b, ...c, ...c, ...e, ...a);
    const l = x0 / 2048,
      r = x1 / 2048,
      t = 1 - y0 / 512,
      u = 1 - y1 / 512;
    signs.uv.push(l, u, r, u, r, t, r, t, l, t, l, u);
  }

  function roof(x, y, z, w, d, rise, tint, ribs = false) {
    // Gable ridge along the length of the platform.
    const left = x - w / 2,
      right = x + w / 2,
      near = z - d / 2,
      far = z + d / 2;
    for (const side of [-1, 1]) {
      const edge = side > 0 ? right : left;
      const run = edge - x;
      const ridge = y + rise;
      const normal = unit([rise * side, Math.abs(run), 0]);
      prism(
        [x + run / 2, y + rise / 2, z],
        [Math.abs(run) / 2, (-rise * side) / 2, 0],
        normal.map((n) => n * 0.1),
        [0, 0, d / 2],
        tint,
        finish.canopy
      );
      box(edge, y - 0.12, z, 0.18, 0.23, d, beamWood);
      if (ribs)
        for (let vz = near; vz <= far + 0.01; vz += 0.69)
          beam(
            [x, ridge + 0.11, vz],
            [edge, y + 0.11, vz],
            0.055,
            tint == roofColor ? '#6f928c' : tint,
            0.043
          );
      for (const vz of [near, far]) beam([x, ridge, vz], [edge, y, vz], 0.11, paper, 0.14);
    }
    box(x, y + rise + 0.11, z, 0.25, 0.17, d + 0.3, tint);
    for (const side of [-1, 1]) {
      const vz = z + side * (d / 2 - 0.46);
      tri([left, y - 0.07, vz], [x, y + rise, vz], [right, y - 0.07, vz], paper, 0.75);
    }
  }

  function lamp(x, y, z, h = 3.6) {
    lightField.lamp(x, y + 0.86, z, 3.64, 4.5, 3.64, 1);
    lightField.shadow(x, y, z, 0.87, 1.9, 0.87, 0.52);
    cone(x, y, z, 0.19, 0.14, 0.36, coal, 7);
    cone(x, y + 0.3, z, 0.08, 0.062, h - 0.26, coal, 7);
    cone(x, y + h - 0.29, z, 0.12, 0.22, 0.15, brass, 7);
    cone(x, y + h - 0.16, z, 0.21, 0.29, 0.52, lightBox, 6);
    cone(x, y + h + 0.36, z, 0.39, 0.1, 0.22, coal, 7);
    cone(x, y + h + 0.58, z, 0.055, 0, 0.12, brass, 7);
    emitters.push([x, y + h + 0.04, z]);
  }
  function flowerbox(x, y, z, w, d) {
    const saved = layer;
    layer = details;
    box(x, y + 0.22, z, w, 0.44, d, '#a46240');
    box(x, y + 0.415, z, w + 0.09, 0.09, d + 0.08, '#d88b57');
    box(x, y + 0.49, z, w - 0.045, 0.12, d - 0.02, '#598044');
    for (let j = 0; j < 9; j++) {
      const center = [x + range(-0.44, 0.44) * w, y + range(0.52, 0.78), z + range(-0.46, 0.46) * d];
      const col = pick(['#ff8b66', '#ffd25a', '#fff5dd', '#f86958', '#de5e83']);

      const petal = [center[0] - 0.17, center[1] - 0.014, center[2]];
      const around = (a, r) => [petal[0] + r * 0.43 * cos(a), petal[1] + r * cos(a), petal[2] + r * sin(a)];
      for (let k = 0; k < 5; k++) {
        const t = (k * tau) / 5;
        quad(petal, around(t - 0.57, 0.091), around(t, 0.139), around(t + 0.57, 0.091), col);
        tri(around(t, 0.052), around(t + tau / 5, 0.052), [petal[0] - 0.046, petal[1], petal[2]], '#ffd862');
      }
      const a = ring(...center, 0.153, 0.128, 5);
      cap(a, offset(center, [0, 1, 0], 0.076), '#82a53a');
      cap(a, offset(center, [0, -1, 0], 0.17), '#4a7734');
    }
    layer = saved;
  }

  function ribbon(x1, z1, x2, z2, h, sag, n, lanterns = false) {
    let previous = [x1, h, z1];
    const point = (u) => [x1 + (x2 - x1) * u, h - 4 * sag * u * (1 - u), z1 + (z2 - z1) * u];
    for (let i = 1; i <= n; i++) {
      const p = point(i / n);
      beam(previous, p, 0.028, coal);
      if (lanterns) {
        if (i < n) {
          const [x, y, z] = p;
          blob(x, y - 0.26, z, 0.19, 0.26, 0.19, i % 2 ? '#ea583d' : lightBox);
          box(x, y - 0.51, z, 0.16, 0.065, 0.16, coal);
          if (i % 2 === 0) emitters.push([x, y - 0.25, z]);
        }
      } else {
        const mid = point((i - 0.5) / n);
        tri(
          point((i - 0.9) / n),
          point((i - 0.1) / n),
          [mid[0] - 0.08, mid[1] - 0.55, mid[2] + 0.15],
          ['#ed7050', '#fff7de', '#428e93', '#ffd76b'][i % 4]
        );
      }
      previous = p;
    }
  }
  function bench(z) {
    const x = 4.81;
    for (const dz of [-1.16, 1.16]) {
      box(x, 1.095, z + dz, 0.57, 0.47, 0.11, coal);
      box(x + 0.31, 1.63, z + dz, 0.065, 0.93, 0.082, coal);
    }
    for (let j = 0; j < 4; j++) box(x - 0.24 + j * 0.16, 1.35, z, 0.145, 0.067, 2.8, oak);
    for (let j = 0; j < 3; j++) box(x + 0.3, 1.615 + j * 0.17, z, 0.078, 0.148, 2.8, j % 2 ? oak : '#bb7648');
  }
  function station() {
    lightField.shadow(6.51, 0.86, 0, 1.85, 2.74, 1.39, 0.69, 1.32, 9.41);
    lightField.shadow(4.86, 0.86, 0, 1.9, 3.32, 1.5, 0.4, 2.72, 12.8);
    lightField.lamp(4.6, 1.58, 0, 3.6, 3.64, 3.13, 0.58, 1.34, 3.67);
    for (const z of [-6.55, -2.36, 2.36, 6.55])
      for (const x of [3.59, 6.25]) lightField.shadow(x, 0.8, z, 1.02, 1.5, 1.02, 0.48);
    // Sitting just above the waves, the pier is supported on cross-braced piles.
    for (let z = -13.4; z < 14; z += 4.46) {
      for (const x of [2.09, 5.93]) {
        box(x, sea / 2, z, 0.38, height + 1, 0.45, beamWood);
        box(x, -0.22, z, 0.49, 0.22, 0.59, coal);
        box(x, -height * 0.82, z, 0.52, 0.67, 0.65, '#73624e');
        if (z < 12) {
          beam([x, 0.01, z], [x, -3.48, z + 4.45], 0.19, oak);
          beam([x, -3.48, z], [x, 0.01, z + 4.45], 0.19, oak);
        }
      }
      box(4.22, 0.12, z, 5.16, 0.38, 0.53, beamWood);
    }
    box(4.38, 0.46, 0, 5.54, 0.52, 28, beamWood);
    for (let j = 0; j < 80; j++) {
      const z = -14 + (j + 0.5) * 0.35;

      const timber = pick(['#d59764', '#cd9466', '#dfad7e', '#de9f69']);
      box(4.34, 0.785, z, 5.54, 0.15, 0.34, timber, 0, finish.deck);
      // Patches of soft shade under the canopy and grain across the boards.
      if (Math.abs(z) < 7.32) {
        const x = 2.6 + Math.max(0, -z) * 0.08;
        quad(
          [x, 0.862, z - 0.166],
          [x, 0.862, z + 0.166],
          [7, 0.862, z + 0.166],
          [7, 0.862, z - 0.166],
          timber,
          0.71,
          finish.deck
        );
      }
      layer = details;
      for (let k = 0; k < 3; k++) {
        const x = scatter(1.93, 4.8),
          p = z + scatter(-0.13, 0.13);
        tri(
          [x, 0.864, p],
          [x + scatter(0.51, 2.15), 0.864, p + 0.014],
          [x + 0.4, 0.864, p + 0.023],
          timber,
          Math.abs(z) < 7.32 ? 0.44 : 0.79
        );
      }
      layer = landscape;
    }
    box(1.735, 0.865, 0, 0.27, 0.014, 28, '#f3c75f');
    box(1.607, 0.596, 0, 0.055, 0.25, 28, accent);
    for (const z of [-13.9, 13.9]) {
      for (const x of [3.26, 4.9, 6.5]) box(x, 1.45, z, 0.095, 1.18, 0.122, coal);
      for (const y of [1.35, 1.93]) box(4.89, y, z, 3.34, 0.09, 0.095, paper);
    }
    // Thin painted columns keep the view through the shelter open.
    for (const z of [-6.55, -2.36, 2.36, 6.55]) {
      for (const x of [3.59, 6.25]) {
        box(x, 2.62, z, 0.19, 3.52, 0.19, accent);
        box(x, 1.09, z, 0.29, 0.46, 0.29, coal);
        box(x, 1.39, z, 0.24, 0.12, 0.24, brass);
        box(x, 4.15, z, 0.26, 0.25, 0.26, paper);
        for (const side of [-1, 1]) beam([x, 3.51, z], [x, 4.22, z + 0.78 * side], 0.115, accent);
      }
      box(4.68, 4.26, z, 5.22, 0.25, 0.19, paper);
    }
    for (const x of [3.59, 6.25]) box(x, 4.33, 0, 0.24, 0.23, 14.7, accent);
    roof(4.76, 4.49, 0, 5.54, 14.86, 1.02, roofColor, true);
    for (const z of [-5.1, 0, 5.1]) {
      box(4.65, 4.04, z, 0.37, 0.11, 1.24, lightBox);
      emitters.push([4.65, 3.86, z]);
    }
    for (const z of [-10.03, 10.03]) {
      // Painted boards use high contrast and are angled square to the train.
      for (const dz of [-1.49, 1.49]) {
        box(3.79, 2.29, z + dz, 0.14, 2.85, 0.14, accent);
        box(3.79, 1.06, z + dz, 0.24, 0.4, 0.24, coal);
      }
      box(3.73, 2.83, z, 0.19, 1.19, 3.61, beamWood);
      box(3.67, 3.46, z, 0.42, 0.12, 3.8, roofColor);
      sign(3.625, 2.83, z, 3.48, 1.075);
      lamp(3.79, 0.86, z + Math.sign(z) * 2.71, 2.9);
      flowerbox(3.91, 0.86, z, 0.7, 2.25);
    }
    const centre = -0.37;
    for (const dz of [-1.03, 1.03]) box(3.5, 4.116, centre + dz, 0.06, 0.49, 0.06, brass);
    box(3.48, 3.573, centre, 0.24, 0.831, 2.69, brass);
    sign(3.35, 3.573, centre, 2.59, 0.754, 328, 512, 0, 515);
    for (const z of [-4.45, 4.45]) bench(z);
    // Ticket house and its timetable windows.
    // Leave the service window open into a two-metre-deep shop.
    box(9.61, 2.76, 0, 2.33, 3.84, 9.25, paper);
    box(7.49, 2.76, -3.55, 1.93, 3.84, 2.15, paper);
    box(7.49, 2.76, 3.2175, 1.93, 3.84, 2.815, paper);
    box(7.49, 4.073, -0.3325, 1.93, 1.214, 4.285, paper);
    box(8.61, 1.36, 0, 4.35, 1.05, 9.37, accent);
    for (const z of [-4.5, -2.56, 1.89, 4.5]) box(6.48, 2.75, z, 0.19, 3.81, 0.21, beamWood);
    box(6.48, 2.85, 3.11, 0.11, 3.27, 1.91, accent);
    box(6.41, 3.05, 3.11, 0.05, 1.55, 1.54, skyGlass);
    box(6.3, 2.34, 2.45, 0.1, 0.13, 0.11, brass);
    box(6.47, 3.477, -0.34, 0.19, 0.12, 4.56, beamWood);
    box(6.5, 1.8, -0.34, 0.12, 0.35, 4.56, beamWood);
    box(6.29, 1.97, -0.34, 0.57, 0.14, 4.61, oak);
    box(6.4, 3.93, -0.34, 0.17, 0.87, 3.13, brass);
    sign(6.306, 3.93, -0.34, 3.05, 0.79, 328, 512, 522, 1024);
    roof(8.75, 4.77, 0, 5.59, 10.65, 1.24, roofColor, true);

    for (const side of [-1, 1]) {
      ribbon(3.48, side * 2.39, 3.48, side * 6.55, 4.23, 0.24, 5, index === 5 || index === 4);
      flowerbox(3.69, 0.86, side * 7.39, 0.65, 1.02);
      // Dark contact at the bench feet.
      oval(4.95, 0.868, side * 4.44, 0.66, 1.54, '#855133', 8);
      oval(3.83, 0.867, side * 10, 0.74, 1.37, '#a1663c', 8);
    }
    layer = counter;
    buildCounter({ index, box, cone, quad, sign, beam, blob, lightBox });
    layer = landscape;
    littleClock(3.22, 3.59, -2.34, 0.38);
    beam([3.21, 3.65, -2.36], [3.6, 3.65, -2.36], 0.075, brass);
  }

  function coast() {
    // Gently irregular basalt strata under a flat, buildable coastal shelf.
    const strata = [];
    const perimeter = Array.from({ length: 40 }, (_, j) => {
      const a = (tau * j) / 40,
        ca = cos(a),
        sa = sin(a);
      return [34 + ca * range(28.8, 29.8), sa * range(34.2, 36)];
    });

    for (const [level, k] of [
      [sea - 0.9, 1.17],
      [sea + 0.39, 1.145],
      [sea + 0.85, 1.098],
      [sea * 0.58, 1.049],
      [0.12, 1.003],
      [0.81, 1],
    ]) {
      strata.push(
        perimeter.map(([x, z]) => {
          const lip = level < -0.5 ? scatter(-1.53, 1.83) : 0;
          const p = z * k + lip * 0.79,
            u = 34 + (x - 34) * k + lip;
          const yy =
            level === 0.81 ? 0.81 : level + range(-0.19, 0.13) + (level === 0.12 ? scatter(-2.1, 0.39) : 0);
          return [Math.max(u, Math.abs(p) > 29 ? 16.1 : Math.abs(p) > 16 ? 8.4 : 4.05), yy, p];
        })
      );
    }
    ['#7b8177', '#e5ce95', '#9f9273', '#a69b82', '#8a9d49'].forEach((c, i) =>
      connect(strata[i], strata[i + 1], c, 0.145)
    );
    cap(strata[5], [34, 0.81, 0], grass);

    // Layered offshore columns, shoreline rocks and scrub break up the cliff.
    for (let j = 0; j < 40; j++) {
      const [x, , z] = strata[3][j];
      if (x < 10 || (Math.abs(x - 28) < 12 && Math.abs(z) > 28)) continue;
      const slope = height > 11 ? 1.22 : 0.94;
      const u = x + scatter(-1.18, 1.18),
        v = z + scatter(-1.1, 1.1);
      if (u < 12 || (Math.abs(v) > 25 && u < 20)) continue;
      const r = scatter(1.12, 2.65) * slope;
      const crown = sea * scatter(0.06, 0.7);
      const low = ring(u, sea - 0.6, v, r * 1.2, r * 1.57, 6);
      const high = ring(u, crown, v, r * 0.96, r * 1.14, 6, 0.14);
      const tint = ['#898675', '#a19785', '#a39174', '#9c876b'][j % 4];
      connect(low, high, tint);
      cap(high, [u, crown + 1.19, v], j % 2 === 0 ? grass : '#c1b795');
      const bushX = (u + 34) * 0.5,
        bushZ = v * 0.82;
      if (Math.abs(bushZ) > 20 && j % 2 === 0) blob(bushX, 0.98, bushZ, 1.71, 0.82, 1.45, '#80a43f');
    }
    for (let j = 0; j < 39; j++) {
      const [x, , z] = strata[1][j];
      const r = range(1.1, 3.15);

      if (x > 20 && j % 4 !== 0) {
        const rockH = range(1, 2.88),
          tint = pick(['#817964', '#ac9c7f', '#c5b48d']);
        if (Math.abs(x - 29) > 12 || Math.abs(z) < 28) blob(x, sea + 0.05, z, r, rockH, r, tint);
      }
      if (x > 20) {
        const [u, , p] = strata[1][j + 1];
        for (let m = 0; m < 2; m++) {
          const k = 1.06 + 0.045 * m;
          const at = (t) => [34 + (x + (u - x) * t - 34) * k, sea + 0.13, (z + (p - z) * t) * k];
          if (random() > 0.22)
            beam(
              at(0.025),
              at(range(0.6, 1.08)),
              m === 0 ? 0.16 : 0.08,
              m === 0 ? '#d1f8ed' : '#8fdacf',
              0.04
            );
        }
      }
    }
    for (const z of [-7.5, 7.5]) {
      box(20, 0.804, z, 28, 0.03, 2.7, '#dbc48a');
      for (let j = 0; j < 8; j++) box(8 + j * 1.46, 0.827, z, 1, 0.04, 1.88, '#f0dbb0');
    }
    box(12.4, 0.8, 0, 2.38, 0.043, 38, '#e0c894');
    buildQuay({ index, height, sea, strata, box, beam, quad, tri, lightBox, skyGlass, accent });
  }

  function terrace(x, y, z, rx, rz, h, tint) {
    const a = ring(x, y - 0.05, z, rx, rz, 19),
      b = ring(x, y + h * 0.67, z, rx * 0.89, rz * 0.89, 19),
      c = ring(x, y + h, z, rx * 0.79, rz * 0.79, 19);
    for (const p of a) {
      p[0] += scatter(-1.34, 0.98);
      p[2] += scatter(-1.16, 0.93);
    }
    for (const p of b) {
      p[1] += scatter(-0.9, 0.36);
      p[2] += scatter(-0.7, 0.55);
    }
    connect(a, b, '#ad9e71', 0.155);
    connect(b, c, tint, 0.12);
    cap(c, [x, y + h, z], tint);
    for (let j = 0; j < 19; j++) {
      const [u, , v] = b[j];
      if (u <= x + 3 && Math.abs(v) > 2.81) {
        blob(u, y + h * 0.62, v, 1.54, 1.28, 1.44, j % 2 ? '#648d48' : '#7c9a38');
      }
    }
  }
  function tree(x, y, z, s = 1, kind = 0) {
    lightField.shadow(x, y + 0.25, z, s * 2.31, s * 2.73, s * 2.31, 0.92);
    oval(x, y + 0.021, z, s * 1.48, s * 1.68, '#6a873f');
    box(x, y + 1.53 * s, z, s * 0.35, s * 3.1, s * 0.36, '#795438');
    const palette =
      kind === 1
        ? ['#f9a6b2', '#e98494', '#ffc1be', '#f5a3ad']
        : ['#559252', '#679f48', '#76a646', '#3a8050'];
    if (kind === 2) {
      for (let j = 0; j < 3; j++)
        cone(
          x,
          y + (1.3 + 1.1 * j) * s,
          z,
          (1.65 - j * 0.32) * s,
          0,
          (2.9 - 0.23 * j) * s,
          j === 0 ? '#336848' : j === 1 ? '#407a4d' : '#578749',
          8
        );
      return;
    }
    for (const [a, b, c, r] of [
      [-0.69, 2.89, 0.48, 1.32],
      [0.33, 3.13, -0.78, 1.53],
      [0.87, 3.02, 0.64, 1.27],
      [0, 4.15, 0, 1.4],
    ]) {
      const canopy = pick(palette);
      blob(x + a * s, y + b * s, z + c * s, r * s, 1.19 * s, r * s, canopy, 6);
      if (x < 25 || kind === 1) {
        layer = details;
        const angle = b * 4.1 + c + x * 0.64;
        const dx = cos(angle) * r,
          dz = sin(angle) * r;
        beam([x, y + 1.58 * s, z], [x + a * s, y + (b - 0.16) * s, z + c * s], 0.122 * s, beamWood);
        blob(
          x + (a + 0.86 * dx) * s,
          y + (b + 0.41) * s,
          z + (c + 0.75 * dz) * s,
          0.86 * s,
          0.76 * s,
          0.93 * s,
          kind === 1 ? '#ffb5bf' : '#81a955',
          5
        );
        blob(
          x + (a - 0.6 * dz) * s,
          y + (b - 0.47) * s,
          z + (c + 0.86 * dx) * s,
          0.83 * s,
          0.68 * s,
          0.78 * s,
          kind === 1 ? '#df7183' : '#3f7849',
          5
        );
        layer = landscape;
      }
    }
    if (kind === 1)
      for (let i = 0; i < 7; i++) {
        const a = range(0, tau),
          r = range(1.03, 2.12) * s;
        oval(x + cos(a) * r, y + 0.05, z + sin(a) * r, 0.14, 0.14, pick(palette), 5);
      }
  }
  function palm(x, y, z, s = 1) {
    const top = [x + 0.65 * s, y + 6.15 * s, z + 0.4 * s];
    beam([x, y, z], [x - 0.23 * s, y + 3.05 * s, z], s * 0.41, '#9a6942');
    beam([x - 0.23 * s, y + 2.91 * s, z], top, 0.33 * s, '#a67754');
    blob(...top, 0.48, 0.52, 0.48, '#bd873c');
    for (let j = 0; j < 10; j++) {
      const a = (j * tau) / 10,
        t = range(0.67, 1.24),
        h = range(0.37, 1.48);
      const at = (r, u, k = 0) => [
        top[0] + (r * t * cos(a) + k * sin(a)) * s,
        top[1] + u * s,
        top[2] + (r * t * sin(a) - k * cos(a)) * s,
      ];
      const tint = pick(['#487f40', '#76a638', '#5e9337']);
      const tip = at(3.29, h - 1.85);
      for (const side of [-1, 1]) {
        const mid = at(1.89, h - 0.35, side * 0.58);
        tri(at(0, 0), mid, at(1.55, h), tint, side < 0 ? 0.79 : 1.13);
        tri(mid, tip, at(1.55, h), tint, side < 0 ? 0.84 : 1.06);
      }
    }
  }

  // Tilt the blossoms towards the track. A stem and two leaves also
  // give the beds a silhouette when seen at eye level through the window.
  function bloom(x, base, z, height, r, color) {
    const tilt = 0.56 + 0.2 * cos(z * 12 + x),
      drift = r * 0.34 * sin(x * 6 + z * 8);
    const mid = [x - r * 0.21, base + height, z + drift];
    const at = (a, size, depth = 0) => [
      mid[0] + tilt * cos(a) * size - depth,
      mid[1] + sin(a) * size * 0.18 + cos(a) * size * (1 - tilt * 0.46) + depth * 0.6,
      mid[2] + sin(a) * size,
    ];
    const leaf = '#54803a';
    quad([x, base, z - 0.023], [x, base, z + 0.023], add(mid, [0, 0, 0.017]), add(mid, [0, 0, -0.017]), leaf);
    for (const side of [-1, 1]) {
      const tip = [x - r * 0.35, base + height * 0.62, z + side * r * 1.2];
      tri(
        [x, base, z],
        [x - r * 0.57, base + height * 0.25, z + side * r * 0.71],
        tip,
        side < 0 ? leaf : '#8aa938'
      );
    }
    for (let j = 0; j < 5; j++) {
      const a = (tau * j) / 5 + x;
      quad(mid, at(a - 0.54, r * 0.62), at(a, r, 0.04), at(a + 0.54, r * 0.62), color, 1.16 - 0.13 * cos(a));
    }
    const core = (a) => at(a, r * 0.34, r * 0.18);
    quad(core(0), core(PI * 0.5), core(PI), core(PI * 1.5), '#f5ac27');
  }
  function home(x, y, z, w, h, d, tint = null, use = 'house') {
    lightField.shadow(x, y + 0.09, z, 1.96, 2.04, 1.96, 0.79, w - 0.31, d - 0.31);
    lightField.shadow(x, y + h, z, 1.49, 1.57, 1.49, 0.54, w - 0.34, d - 0.34);
    if (use !== 'house') lightField.lamp(x - w * 0.5 - 0.8, y + 1.25, z, 3.5, 3.42, 3.85, 0.72);
    streetHouse(
      { tri, quad, box, oval, bloom, pick, index, accent, roofColor, rooms, chimney },
      x,
      y,
      z,
      w,
      h,
      d,
      tint,
      use
    );
  }
  function littleClock(x, y, z, r) {
    const at = (t, a, b) => [x + t, y + cos(a) * b, z + sin(a) * b];
    for (let j = 0; j < 24; j++) {
      const a = (j * tau) / 24,
        b = ((j + 1) * tau) / 24;
      tri(at(-0.12, a, 0), at(-0.12, a, r), at(-0.12, b, r), lightBox);
      quad(at(-0.14, a, r), at(-0.14, b, r), at(-0.14, b, r * 1.14), at(-0.14, a, r * 1.14), coal);
      if (j % 2 === 0) beam(at(-0.16, a, r * 0.77), at(-0.16, a, r * 0.95), 0.06 * r, accent);
    }
    beam(at(-0.19, 0, 0), at(-0.19, 1.05, r * 0.78), 0.078 * r, coal);
    beam(at(-0.19, 0, 0), at(-0.19, -1, r * 0.61), 0.11 * r, coal);
  }
  function clockTower(x, y, z, s = 1) {
    box(x, y + 6 * s, z, 5.15 * s, 12 * s, 5.15 * s, paper);
    for (const v of [3.75, 7.46, 11.5]) {
      box(x, y + v * s, z, 5.5 * s, 0.4 * s, 5.5 * s, accent);
      box(x, y + (v - 0.31) * s, z, 5.33 * s, 0.19 * s, 5.33 * s, brass);
    }
    for (const dz of [-1.31, 1.31]) {
      box(x - 2.59 * s, y + 5.86 * s, z + s * dz, 0.15, 1.94 * s, 0.96 * s, skyGlass);
      for (const sign of [-1, 1])
        box(x + dz * s, y + 9.5 * s, z + sign * 2.59 * s, 1.14 * s, 2.5 * s, 0.12, skyGlass);
    }
    littleClock(x - 2.59 * s, y + 9.54 * s, z, 1.43 * s);
    cone(x, y + 12 * s, z, 4.23 * s, 1.5 * s, 3.64 * s, roofColor, 8);
    cone(x, y + 15.64 * s, z, 1.29 * s, 1.29 * s, 1.38 * s, lightBox, 8);
    cone(x, y + 17 * s, z, 1.74 * s, 0, 2.83 * s, roofColor, 8);
    cone(x, y + 19.4 * s, z, 0.12 * s, 0.065 * s, 1.68 * s, brass, 7);
    tri([x, y + 21 * s, z], [x, y + 20.1 * s, z], [x + 0.48 * s, y + 20.78 * s, z + 2.35 * s], '#d34833');
  }
  function market(z, k) {
    const x = 11;
    box(x, 1.49, z, 2.33, 1.34, 4.68, oak);
    box(x, 2.17, z, 2.53, 0.17, 4.95, '#e2ae74');
    for (const dz of [-2.18, 2.18]) box(x + 1, 2.72, z + dz, 0.12, 3.9, 0.12, beamWood);
    for (let j = 0; j < 11; j++) {
      const vz = z + (j - 5) * 0.5;
      const tint = j % 2 ? paper : k ? '#dc6332' : '#efaf2e';
      beam([x - 1.8, 3.48, vz], [x + 1.4, 4.76, vz], 0.5, tint, 0.1);
      box(x - 1.79, 3.36, vz, 0.08, 0.3, 0.5, tint);
    }
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 6; j++) {
        const dz = -1.77 + i * 1.09 + (j % 3) * 0.28;
        blob(
          x - 0.76 + Math.floor(j / 3) * 0.5,
          2.47,
          z + dz,
          0.22,
          0.24,
          0.23,
          ['#f8b92d', '#eb6a31', '#99ac3b', '#ffc432'][i],
          5
        );
      }
  }
  function mill(x, y, z, s) {
    cone(x, y, z, 2.73 * s, 1.72 * s, 7.76 * s, paper, 12);
    cone(x, y + 7.71 * s, z, 2.24 * s, 0, 3.45 * s, '#ae5136', 10);
    box(x - 2.55 * s, y + 1 * s, z, 0.29 * s, 2.02 * s, 1.4 * s, accent);
    const blade = batch();
    layer = blade;
    for (let j = 0; j < 4; j++) {
      const a = (j * PI) / 2;
      const at = (u, v) => [0, (u * cos(a) - v * sin(a)) * s, (u * sin(a) + v * cos(a)) * s];
      beam(at(0, 0), at(5.76, 0), 0.19 * s, beamWood);
      quad(at(1.42, 0.08), at(5.74, 0.08), at(5.74, 1.24), at(1.42, 0.79), paper);
      for (let k = 0; k < 4; k++)
        beam(at(2.29 + k * 0.98, 0.04), at(2.29 + k * 0.98, 0.79 + 0.13 * k), 0.059 * s, oak);
    }
    blob(0, 0, 0, 0.64 * s, 0.66 * s, 0.66 * s, accent);
    rotors.push({ blade, pos: [x - 2.75 * s, y + 6.48 * s, z], spin: range(0.24, 0.5) });
    layer = landscape;
  }
  function lighthouse(x, y, z, s = 1) {
    for (let i = 0; i < 5; i++)
      cone(
        x,
        y + i * 3.47 * s,
        z,
        (3.23 - 0.23 * i) * s,
        (3 - 0.23 * i) * s,
        3.48 * s,
        i % 2 ? '#c53f2b' : paper,
        14
      );
    box(x - 3.14 * s, y + 1.36 * s, z, 0.28 * s, 2.77 * s, 1.58 * s, accent);
    for (let i = 0; i < 3; i++)
      box(x - (2.88 - 0.42 * i) * s, y + (4.1 + i * 4.25) * s, z, 0.16 * s, 1.44 * s, 0.86 * s, skyGlass);
    cone(x, y + 17.31 * s, z, 3.24 * s, 3.24 * s, 0.65 * s, coal, 16);
    for (let i = 0; i < 14; i++) {
      const a = (i * tau) / 14,
        b = ((i + 1) * tau) / 14;
      const at = (u, v) => [x + 3.09 * s * cos(u), y + v * s, z + 3.09 * s * sin(u)];
      beam(at(a, 17.78), at(a, 19.29), 0.096 * s, coal);
      beam(at(a, 19.29), at(b, 19.29), 0.11 * s, coal);
    }
    cone(x, y + 17.92 * s, z, 1.95 * s, 1.95 * s, 3.18 * s, lightBox, 12);
    for (let i = 0; i < 8; i++) {
      const a = (i * PI) / 4;
      box(x + 2 * s * cos(a), y + 19.6 * s, z + 2 * s * sin(a), 0.14 * s, 3.39 * s, 0.14 * s, coal);
    }
    cone(x, y + 21.08 * s, z, 2.76 * s, 0.51 * s, 2.39 * s, '#b13225', 14);
    cone(x, y + 23.4 * s, z, 0.2 * s, 0.04 * s, 2.58 * s, brass, 8);
    if (s > 1) beacon = harbourBeam(root, x, y + 19.6 * s, z);
    emitters.push([x - 1.99 * s, y + 19.51 * s, z]);
  }
  function shrine(x, y, z) {
    for (let j = 0; j < 3; j++) {
      const d = 11.5 - j * 2,
        u = y + j * 4;
      box(x, u + 1.91, z, d - 2, 3.9, d - 2, '#b4472e');
      for (let m = -2; m <= 2; m++) {
        const p = z + (m * (d - 2)) / 5;
        box(x - d / 2 + 0.96, u + 1.71, p, 0.1, 2.72, (d - 2) / 6, skyGlass);
      }
      const a = ring(x, u + 3.31, z, d * 0.91, d * 0.91, 4, PI / 4);
      const b = ring(x, u + 3.39, z, d * 0.91, d * 0.91, 4, PI / 4);
      const c = ring(x, u + 5.03, z, d * 0.46, d * 0.46, 4, PI / 4);
      connect(a, b, brass);
      connect(b, c, '#294952');
      cap(c, [x, u + 6.3, z], '#294952');
    }
    cone(x, y + 13.9, z, 0.32, 0.055, 5.8, brass, 8);
    for (let i = 0; i < 7; i++)
      cone(x, y + 14.36 + i * 0.51, z, 0.96 - i * 0.1, 0.47 - i * 0.05, 0.22, brass, 8);
    const q = 18.74;
    for (const side of [-1, 1]) {
      cone(q, 0.83, side * 3.3, 0.54, 0.39, 7.83, '#c4462c');
      cone(q, 0.85, side * 3.3, 0.6, 0.59, 1.54, coal);
    }
    box(q, 6.31, 0, 0.69, 0.55, 9.21, '#c4462c');
    box(q, 8.11, 0, 1.16, 0.73, 10.32, '#c4462c');
    box(q, 8.71, 0, 1.49, 0.53, 11.91, coal);
    box(q, 7.29, 0, 0.45, 1.66, 0.94, accent);
    for (const side of [-1, 1]) beam([q, 8.71, side * 5.61], [q, 9.11, side * 6.79], 1.47, coal, 0.54);
  }
  function observatory(x, y, z) {
    cone(x, y, z, 7.1, 6.52, 7.5, '#f4d7a0', 18);
    cone(x, y + 7.33, z, 7.26, 7.26, 0.66, accent, 20);
    for (let i = 0; i < 14; i++) {
      const a = (i * tau) / 14;
      const bar = (r, v, d, h, w, tint) => box(x + r * cos(a), y + v, z + r * sin(a), d, h, w, tint, -a);
      bar(6.88, 4.2, 0.62, 4.21, 1.84, accent);
      bar(7.22, 4.2, 0.1, 3.84, 1.55, lightBox);
      bar(7.29, 4.2, 0.08, 3.85, 0.092, accent);
      bar(7.29, 5.27, 0.08, 0.13, 1.56, accent);
      bar(7.2, 2.21, 0.54, 0.21, 2.22, brass);
    }
    for (let i = 0; i < 7; i++) {
      const a = (i * PI) / 14,
        b = ((i + 1) * PI) / 14;
      cone(
        x,
        y + 7.98 + 6.6 * sin(a),
        z,
        6.72 * cos(a),
        6.72 * cos(b),
        6.6 * (sin(b) - sin(a)),
        roofColor,
        18
      );
    }
    for (let i = 0; i < 9; i++) {
      const angle = (i * tau) / 9;
      const seam = (t) => [
        x + 6.75 * cos(t) * cos(angle),
        y + 7.98 + 6.62 * sin(t),
        z + 6.75 * cos(t) * sin(angle),
      ];
      for (let j = 0; j < 7; j++) beam(seam((j * PI) / 14), seam(((j + 1) * PI) / 14), 0.117, '#92784f');
    }
    cone(x, y + 14.47, z, 0.97, 0.51, 0.56, brass, 12);
    cone(x, y + 7.88, z, 7.33, 7.18, 0.22, brass, 24);
    for (let i = 0; i < 5; i++) {
      const a = (i * tau) / 5;
      const at = (r, t) => [x - 0.21, y + 17.5 + r * cos(t), z + r * sin(t)];
      quad(at(0, 0), at(0.97, a - PI / 5), at(2.48, a), at(0.97, a + PI / 5), lightBox);
    }
    cone(x, y + 14.55, z, 0.14, 0.12, 2.7, brass, 6);
    emitters.push([x - 0.28, y + 17.5, z]);
  }
  function marina() {
    for (const side of [-1, 1]) {
      const x = 28 + side * 7,
        z = side * 42.6;
      for (let i = 0; i < 12; i++) {
        const h = (i * (height - 0.54)) / 12;
        box(x, 0.84 - h - 0.34, side * (31.11 + i * 0.479), 2.52, 0.73, 0.57, '#aa7852');
      }
      beam([x, 0.03, side * 31], [x, sea + 0.57, side * 37], 2.55, beamWood, 0.31);
      box(x, sea + 1.35, z, 3.79, 0.42, 13.32, '#b57a49');
      for (const dx of [-1.68, 1.68])
        for (let i = 0; i < 4; i++) box(x + dx, sea + 0.55, z - 5 + i * 3.44, 0.27, 3.3, 0.27, beamWood);
      for (let i = 0; i < 17; i++) box(x, sea + 1.57, z - 6 + i * 0.75, 3.76, 0.052, 0.66, '#d79f68');
      const u = x + 4.54;
      connect(ring(u, sea - 0.28, z, 1.09, 2.31, 8), ring(u, sea + 0.86, z, 1.47, 3.38, 8), paper);
      oval(u, sea + 0.86, z, 1.47, 3.38, oak, 8);
      box(u, sea + 4.28, z, 0.12, 7, 0.12, oak);
      tri([u, sea + 7.61, z], [u + 0.05, sea + 1.64, z - 0.14], [u + 0.2, sea + 1.94, z - 2.93], paper);
      tri(
        [u, sea + 6.63, z],
        [u + 0.05, sea + 1.62, z + 0.14],
        [u + 0.2, sea + 1.79, z + 2.98],
        index % 2 ? '#e67545' : paper
      );
    }
  }

  coast();
  const falls = index === 4 ? gardenFalls(root, { height, box, beam, blob, cone, oval }) : null;
  station();
  const rise = [5.25, 3.4, 6.5, 6.7, 7.5, 4][index];
  const y = 0.81 + rise;
  terrace(39, 0.79, 0, 19.8, 22.9, rise, grass);
  terrace(43, y - 0.03, 0, 11.43, 15.1, 3, grass);

  // Two flights link the station forecourt to the hilltop.
  for (let j = 0; j < 16; j++) {
    const h = (rise * (j + 1)) / 16;
    box(14.87 + j * 0.53, 0.81 + h / 2, 0, 0.567, h, 4.29, '#ddc18f');
    box(14.62 + j * 0.53, 0.81 + h, 0, 0.083, 0.083, 4.34, paper);
  }
  box(26.2, y + 0.04, 0, 6.65, 0.133, 4.28, '#e9ce99');
  for (let j = 0; j < 9; j++)
    box(27.11 + j * 0.46, y + (j + 1) * 0.17, 0, 0.53, (j + 1) * 0.34, 4.16, '#dcb17c');
  if (index === 0) {
    clockTower(40, y + 3, 0, 1.16);
    for (const side of [-1, 1]) home(42, y + 3, side * 7.59, 7, 6.89, 7.25, accent);
    for (const z of [16.6, -16.6]) ribbon(11, z, 27, z, 6.9, 1.66, 15);
  } else if (index === 1) {
    for (let i = 0; i < 3; i++) market(11.73 - i * 11.73, i % 2);
    for (const side of [-1, 1]) market(17.18 * side, 1);

    home(41, y + 3, 0, 10, 9, 13, '#bd5933', 'market');
    // A rooftop fruit sign marks the island market.
    blob(41, y + 16.2, 0, 2.16, 3.04, 2.57, '#ffa72e', 10);
    beam([41, y + 18.84, 0], [41, y + 20.07, -0.45], 0.25, oak);
    blob(41, y + 19.77, 0.82, 0.83, 0.51, 1.63, '#65aa43');
    for (const z of [-11.96, 12.07]) palm(35, y, z, 1.27);
    for (const z of [-22, -9.44, 8.7, 23]) palm(16, 0.83, z, range(0.85, 1.21));
    palm(7.9, 0.83, -12.18);
    palm(7.87, 0.83, 13.38);
  } else if (index === 2) {
    mill(41, y + 3, 1, 1.54);
    mill(32, y, -12.16, 0.88);
    mill(33, y, 11.5, 0.95);
    for (const z of [-13, 13]) {
      box(8.5, 3.36, z, 0.15, 5.2, 0.15, beamWood);
      box(18.83, 3.36, z, 0.15, 5.2, 0.15, beamWood);
      ribbon(8.5, z, 18.83, z, 5.92, 1.34, 11);
    }
  } else if (index === 3) {
    lighthouse(41, y + 3, -1.1, 1.15);
    home(42.6, y + 3, 7.2, 6.27, 5.6, 5.16, '#b5492f');
    lighthouse(23, 0.84, 23, 0.43);
  } else if (index === 4) {
    shrine(42, y + 3, 0);
    for (const side of [-1, 1]) {
      for (let j = 0; j < 4; j++)
        tree(17 + j * 3.87, 0.83 + (rise * Math.max(0, j - 1)) / 2, side * 4.6, range(0.86, 1.18), 1);
      ribbon(15, side * 11, 30, side * 11, 7.6, 0.89, 12, true);
      box(15, 4.06, side * 11, 0.16, 7.48, 0.16, accent);
      box(30, 5.17, side * 11, 0.17, 5.3, 0.17, accent);
    }
  } else {
    observatory(42, y + 3, 0);
    clockTower(22, 0.84, -19, 0.75);
    for (let j = 0; j < 3; j++) {
      const u = 8.1 + j * 4.9;
      for (const side of [-1, 1]) box(u, 4.42, side * 13, 0.17, 7.29, 0.17, coal);
      ribbon(u, -13, u, 13, 8.03, 2.39, 21, true);
    }
  }

  if (index !== 4) marina();
  for (let j = 0; j < 36; j++) {
    const a = (tau * j) / 36;
    const x = 34 + cos(a) * 27.09,
      z = sin(a) * 32.81;
    if (x < 11 || (Math.abs(x - 28) < 11 && Math.abs(z) > 27)) continue;
    blob(
      x,
      1 + scatter(-0.09, 0.44),
      z,
      scatter(0.86, 1.89),
      scatter(0.73, 2.11),
      scatter(0.7, 1.38),
      j % 3 === 0 ? '#5a8142' : '#77a14c'
    );
    if (j % 3 === 1 && x > 18) {
      const k = scatter(1.2, 1.67);
      cone(x, 0.84, z, 0.29, 0.25, 3 * k, oak, 5);
      for (let m = 0; m < 3; m++)
        cone(
          x,
          1 + (1 + m) * k,
          z,
          k * (1.47 - 0.29 * m),
          0,
          k * 2.72,
          m % 2 === 1 ? '#4d804e' : '#3d754c',
          6
        );
    }
  }
  for (const side of [-1, 1]) {
    if (index !== 4 && index !== 1) home(16, 0.84, side * 4.55, 5.33, 4.18, 4.28, roofColor, 'arcade');
    if (index !== 2 && index !== 4) home(28.9, y, side * 8.65, 5.8, range(4.4, 6.45), 6.3);
    home(index === 5 ? 17 : 16, 0.84, side * 13.4, 4.8, range(3.7, 7.28), 6.19, null, 'shop');
    if (index !== 3 && index !== 5)
      home(20.7, 0.84, side * 21.7, 5.7, range(3.41, 5.55), 6.12, null, 'corner');
    for (let j = 0; j < 4; j++) {
      const x = 28 + j * 7.5;
      home(
        x,
        0.82,
        side * [23.4, 26.85, 24.75, 21.92][j],
        range(4.41, 6.22),
        range(3.55, 7.78),
        5.8,
        null,
        j === 0 ? 'quay' : 'house'
      );
      tree(
        x + 3.3,
        0.84,
        side * (20 + sin(j) * 2.8),
        range(0.85, 1.54),
        index === 4 ? 1 : j % 3 === 0 ? 2 : 0
      );
    }
    for (let j = 0; j < 7; j++) {
      const a = (j * PI) / 12,
        x = 39 + cos(a) * 12,
        z = side * (5 + sin(a) * 11.29);
      tree(x, y, z, range(0.78, 1.35), index === 4 ? 1 : j % 2 === 0 ? 2 : 0);
    }
    if (index !== 1) {
      tree(7.5, 0.83, side * 11.61, 1.46, index === 4 ? 1 : 0);
      tree(9.94, 0.83, side * 15.86, 1.13, index === 4 ? 1 : 2);
    }
    tree(12, 0.83, side * 20.61, 1.18);
    for (let i = 0; i < 4; i++) {
      const x = 16 + i * 4.32,
        z = side * 4.16;
      if (index !== 4) lamp(x, 0.8 + Math.max(0, i - 1) * rise * 0.34, z, 2.55);
    }
    layer = details;
    const petals =
      index === 2 ? ['#fcffec', '#f6cb3f', '#fff0ba'] : ['#f9746e', '#fff0a3', '#ffcd45', '#f86489'];
    for (let j = 0; j < (index === 2 ? 181 : 54); j++) {
      const x = range(8, 21.8),
        z = side * range(5.12, 19.45);
      if (Math.abs(z) > 15 && x < 9) continue;
      const w = range(0.1, 0.27),
        h = range(0.98, 1.37);

      const color = pick(petals);
      // Keep the delivery route clear without shifting later seeded positions.
      const hill = index === 2 || index === 4;
      if (hill ? x < 12.83 && Math.abs(z) < 10.32 : x < 9.48 && Math.abs(z) > 6.4) continue;
      if (x < 18.45 || Math.abs(z) > 12) bloom(x, 0.8, z, h - 0.8, w, color);
    }
    layer = landscape;
  }

  for (const [x, y, z] of emitters) lightField.lamp(x, y, z, 2.1, 2.95, 2.1, 0.76);
  const finishTown = streetMaterial(lightField);
  const solid = finishTown.solid;
  const paned = windowMaterial();
  const lit = new T.MeshLambertMaterial({ color: '#fff0bf', emissive: '#ffb857', side: T.DoubleSide });
  const boards = new T.MeshBasicMaterial({ map: stationAtlas(index, name), side: T.DoubleSide });
  // Keep small props at the tail of the same draw call. Across a bay
  // they cover less than a pixel, so omit them without hiding the town.
  const structural = landscape.positions.length / 3;
  for (const key of ['positions', 'colors', 'coating'])
    for (const value of details[key]) landscape[key].push(value);
  const building = merge(landscape, solid);
  const glass = merge(windows, paned);
  const lamps = merge(bulbs, lit);
  rooms.build();
  const print = merge(signs, boards);
  const spill = localLight(0.51);
  spill.mat.side = T.DoubleSide;
  const sill = merge(counter, spill.mat);
  for (const rotor of rotors) rotor.mesh = merge(rotor.blade, solid, rotor.pos);
  const halo = document.createElement('canvas');
  halo.width = halo.height = 64;
  const c = halo.getContext('2d'),
    g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,219,132,.9)');
  g.addColorStop(0.29, 'rgba(255,158,54,.36)');
  g.addColorStop(1, 'rgba(255,125,65,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
  const glow = new T.PointsMaterial({
    map: new T.CanvasTexture(halo),
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    size: 4.75,
  });
  const dots = new T.BufferGeometry();
  dots.setAttribute('position', new T.Float32BufferAttribute(emitters.flat(), 3));
  const haze = new T.Points(dots, glow);
  root.add(haze);
  const promenade = makePromenade(root, index);
  const lanes = makeLanes(root, index);
  const shop = makeShop(root, index);
  function update(
    time,
    night,
    eye,
    rain = 0,
    localZ = Infinity,
    elapsed = Infinity,
    reduced = false,
    visibility = night,
    phase = 1,
    laneClock = time
  ) {
    if (beacon) beacon(reduced ? 0 : time, visibility);
    finishTown.update(night, rain);
    const nearby = !eye || eye.distanceToSquared(root.position) < 132 * 132;
    rooms.update(time, night, nearby, reduced, phase, paned, eye);
    lanes(laneClock, nearby, rain, night, reduced, phase);
    building.geometry.setDrawRange(0, nearby ? Infinity : structural);
    print.visible = sill.visible = nearby;
    if (nearby) spill.update(night);
    promenade(time, nearby, rain, localZ, elapsed, reduced, night);
    shop.update(time, night, nearby, localZ);
    if (falls) falls(time);
    for (const rotor of rotors) rotor.mesh.rotation.x = time * rotor.spin + rotor.pos[2];
    paned.emissiveIntensity = 0.015 + night * 1.48;
    lit.emissiveIntensity = 0.14 + night * 2.03;
    boards.color.setScalar(1 - night * 0.29);
    glow.opacity = night * 0.95;
    haze.visible = night > 0.04;
  }
  update(0, 0);
  function reflect(include) {
    include(building);
    include(glass, 'window');
    include(lamps, 'bulb');
    for (const r of rotors) include(r.mesh);
  }
  return { root, update, greet: shop.greet, reflect, chimneys };
}
