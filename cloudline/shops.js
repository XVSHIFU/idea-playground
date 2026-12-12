import * as T from 'three';
import { Paint, portrait, localLight } from './tram.js';
import { smooth } from './line.js';

const cream = 0xffefc7,
  honey = 0xefad4e,
  mahogany = 0x633520,
  brass = 0xd3923b;
const coats = [0x176254, 0xc96128, 0x32797c, 0xfbeac4, 0xa74141, 0x344575];
const fabric = [0xd3472c, 0x376853, 0xffbd66, 0x214f75, 0x39766e, 0xb25c41];

// The local +z axis looks out to the train. The counter surface is y=0.
export function makeShop(root, index) {
  const room = new T.Group();
  room.position.set(6.67, 2.04, -0.34);
  room.rotation.y = -Math.PI / 2;
  root.add(room);
  const light = localLight(0.92);
  const finish = fitOut(room, index);
  const activity = cabinetry(room, index, light.mat);
  const pose = keeper(room, index, light.mat);
  const detail = index === 2 ? bells(room, light.mat) : [3, 4].includes(index) ? steam(room, index) : null;
  let hello = -Infinity;
  return {
    greet(t) {
      hello = t;
    },
    update(time, night, nearby, along) {
      room.visible = nearby && Math.abs(along) < 52;
      if (!room.visible) return;
      const dt = time - hello;
      finish(night);
      if (activity) activity(time, dt);
      light.update(0.36 + night * 0.72);
      pose(time, along, dt);
      if (detail) detail(time, dt);
    },
  };
}

// Rear light, carpentry and printed cloth share one map and one draw call.
// All objects in front of them are separate solids, including the shelf edges.
function fitOut(room, index) {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 384;
  const c = canvas.getContext('2d');
  const glaze = ['#23614e', '#ab6837', '#337977', '#904d30', '#7a4033', '#353a58'][index];
  const thread = ['#f7c876', '#ffebb9', '#e0f6ce', '#ffebb4', '#ffd2ad', '#f2bf7b'][index];
  function fill(color, x, y, w, h) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function oval(color, x, y, rx, ry = rx, a = 0) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, a, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }
  function line(color, w, ...p) {
    c.lineWidth = w;
    c.strokeStyle = color;
    c.beginPath();
    c.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.stroke();
  }
  function band(y, h, ...colors) {
    const g = c.createLinearGradient(0, y, 0, y + h);
    colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col));
    fill(g, 0, y, 768, h);
  }
  function star(x, y, r, ink) {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      let a = (i * Math.PI) / 5 - Math.PI / 2,
        l = i % 2 ? r * 0.43 : r;
      c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    }
    c.closePath();
    c.fillStyle = ink;
    c.fill();
  }
  function blossom(x, y, r, ink) {
    for (let k = 0; k < 5; k++) {
      const a = 1.25664 * k - 0.7;
      oval(ink, x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, r * 0.54, r * 0.4, a);
    }
    oval('#edb646', x, y, r * 0.27);
  }
  function fish(x, y, r, ink) {
    c.save();
    c.translate(x, y);
    c.scale(r, r);
    oval(ink, 0, 0, 1.25, 0.65);
    c.beginPath();
    c.moveTo(0.98, 0);
    c.lineTo(1.89, -0.63);
    c.lineTo(1.89, 0.63);
    c.closePath();
    c.fill();
    oval('#16465e', -0.66, -0.088, 0.124);
    c.restore();
  }

  // Polished panels, tile grout and light cast from the shop signs.
  fill(['#634531', '#447850', '#327375', '#bcb1a1', '#6a3025', '#282e4a'][index], 0, 0, 768, 168);
  if (index === 3) {
    for (let j = 0; j < 6; j++) {
      for (let i = -1; i < 16; i++)
        fill((i + j) % 3 ? '#d4ddce' : '#e8e8db', i * 49 + (j % 2) * 24, j * 30, 47, 28);
    }
  } else if (index === 5) {
    for (let i = 0; i < 44; i++)
      star((i * 193.5) % 768, 16 + Math.sin(i * i) * 68 + 66, i % 4 ? 2 : 5, '#eec277');
  } else {
    for (let i = 0; i < 768; i += 27) fill('#361f242e', i, 0, 2, 168);
    if (index === 1 || index === 4 || index === 2) {
      c.save();
      c.beginPath();
      if (index === 4) c.ellipse(348, 88, 193, 94, 0, 0, Math.PI * 2);
      else c.rect(26, 19, 715, 134);
      c.clip();
      band(0, 168, index === 4 ? '#ffce9a' : '#a7e0de', '#ffefc7', '#ffda96');
      for (let k = 0; k < 38; k++) {
        const d = Math.sin(k * 72.6);
        oval(['#456758', '#3b6c67', '#82a060', '#c9ce7a'][k % 4], k * 21, 141 + 31 * d, 65, 28 + 13 * d);
      }
      for (let j = 0; j < 2; j++) fill('#60382f', 15, 54 + j * 62, 751, 4);
      for (let j = 0; j < 10; j++) fill('#60382f', 39 + j * 78, 0, 6, 168);
      c.restore();
    }
  }
  for (const x of [200, 568]) {
    const light = c.createRadialGradient(x, 52, 6, x, 52, 160);
    light.addColorStop(0, '#ffe2a5db');
    light.addColorStop(0.42, '#ffbe775e');
    light.addColorStop(1, '#f0912000');
    fill(light, x - 162, 0, 324, 168);
  }
  band(0, 168, '#290e12bd', '#552e1b22', '#471c1015', '#30161bbe');

  // Paneled fronts. Thin highlights turn at the joints and fade under
  // the overhang, leaving the shopkeeper as the brightest point.
  const woods = ['#754323', '#a3683a', '#904728', '#8a3b22', '#553426', '#734936'];
  fill(index === 1 || index === 4 ? woods[index] : glaze, 0, 169, 768, 142);
  const width = [192, 48, 128, 32, 24, 192][index];
  let seed = 82 + index;
  const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  for (let i = 0; i < 768; i += width) {
    fill('#26151477', i, 169, 2, 142);
    fill('#ffda993b', i + 2, 169, 2, 142);
    fill(rnd() < 0.5 ? '#3c17190c' : '#fff4a80b', i + 4, 169, width - 4, 142);
    if (width > 100) {
      c.strokeStyle = '#ffdc9859';
      c.lineWidth = 2;
      c.strokeRect(i + 10, 180, width - 20, 119);
      c.strokeStyle = '#2a121936';
      c.strokeRect(i + 13, 183, width - 26, 113);
    }
    for (let k = 0; k < width * 0.8; k++) {
      const x = i + 4 + rnd() * (width - 9),
        y = 177 + rnd() * 93;
      line(
        k % 2 ? '#32181a16' : '#ffe4ab15',
        rnd() * 1.4,
        x,
        y,
        x + rnd() * 1.7,
        y + 11,
        x,
        y + 15 + rnd() * 32
      );
    }
  }
  if (index === 3) {
    for (let j = 0; j < 3; j++)
      for (let x = (j % 2) * 28; x < 800; x += 56)
        for (let r = 8; r <= 27; r += 6) {
          c.beginPath();
          c.arc(x, 276 + j * 15, r, Math.PI, 2 * Math.PI);
          c.lineWidth = 2;
          c.strokeStyle = '#ffcf893b';
          c.stroke();
        }
  }
  if (index === 4) {
    for (const s of [-1, 1])
      for (let i = 0; i < 17; i++) {
        const x = s === 1 ? i * 16 : 768 - i * 16,
          y = 285 - i * 5 + 11 * Math.sin(i * 0.48);
        if (i > 0) line('#30181a', 5, x - s * 17, y + 5, x, y);
        blossom(x, y + (i % 2 ? 13 : -10), 5 + rnd() * 9, i % 2 ? '#f7b19a' : '#dd806e');
      }
  }
  if (index === 5) {
    for (let i = 0; i < 19; i++) {
      const x = i * 43,
        y = 237 + 32 * Math.sin(i * 1.7);
      line('#f3cd8066', 1.5, x, y, x + 43, 237 + 32 * Math.sin((i + 1) * 1.7));
      star(x, y, 3 + rnd() * 7, '#f3cd80');
    }
  }
  band(169, 142, '#1b0f15b5', '#25131548', '#5a201500', '#27161a15', '#170b138a');

  // Dyed valance. Each strip bends slightly around its own seam.
  const dye = ['#165444', '#ce631f', '#187575', '#174972', '#a74032', '#303a69'][index];
  const n = index === 1 ? 13 : index === 0 ? 1 : 7;
  fill(dye, 0, 314, 768, 70);
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * 768) / n;
    if (index === 1 && i % 2) fill('#ffe9b9', x - 384 / n, 314, 768 / n, 70);
    if (index === 2) {
      for (let j = 0; j < 4; j++)
        oval(thread, x - 25 + j * 16, 349 + 5 * Math.sin(j * 2), 10, 4, 0.7 - j * 0.55);
    }
    if (index === 3) fish(x - 4, 347, 15, thread);
    if (index === 4) {
      blossom(x - 9, 346, 14, thread);
      blossom(x + 15, 355, 7, '#ffab7c');
    }
    if (index === 5) {
      star(x, 347, 15, thread);
      for (let s of [-1, 1]) star(x + 24 * s, 354, 5, '#fff1a4');
    }
  }
  fill(thread, 0, 372, 768, 3);
  band(314, 70, '#32171980', '#31171b05', '#ffeec51c', '#29131a22');

  const vertices = [],
    uv = [],
    tint = [];
  function strip(x, y, z, u, v, brightness = 1) {
    vertices.push(x, y, z);
    uv.push(u / 768, 1 - v / 384);
    tint.push(brightness, brightness, brightness);
  }
  function quad(a, b, d, e) {
    for (const v of [a, b, d, a, d, e]) strip(...v);
  }
  quad(
    [-2.17, -0.42, -1.68, 0, 166],
    [2.17, -0.42, -1.68, 768, 166],
    [2.17, 1.48, -1.68, 768, 1],
    [-2.17, 1.48, -1.68, 0, 1]
  );
  quad(
    [-2.156, -0.97, 0.889, 0, 309],
    [2.156, -0.97, 0.889, 768, 309],
    [2.156, -0.216, 0.889, 768, 171],
    [-2.156, -0.216, 0.889, 0, 171]
  );
  if (index !== 0)
    for (let i = 0; i < n; i++) {
      const w = 4.59 / n;
      const edge = (k, top) => {
        const a = k / 8,
          s = Math.sin(a * Math.PI);
        const x = -2.295 + i * w + 0.006 + (w - 0.012) * a;
        const z = 1.251 + 0.033 * s + 0.012 * Math.sin(a * 6.28);
        const bottom = index === 1 ? 1.041 - 0.116 * s : 0.996 - 0.046 * Math.sin(i * 4) - 0.027 * s;
        return [
          x,
          top ? 1.247 : bottom,
          z,
          (768 * (i + 0.02 + a * 0.96)) / n,
          top ? 317 : 381,
          0.78 + 0.18 * s + 0.09 * Math.sin(a * 6.28),
        ];
      };
      for (let k = 0; k < 8; k++) quad(edge(k, false), edge(k + 1, false), edge(k + 1, true), edge(k, true));
    }
  const g = new T.BufferGeometry();
  for (const [name, arr, k] of [
    ['position', vertices, 3],
    ['uv', uv, 2],
    ['color', tint, 3],
  ])
    g.setAttribute(name, new T.Float32BufferAttribute(arr, k));
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const pieces = new T.Mesh(g, new T.MeshBasicMaterial({ map, vertexColors: true, side: T.DoubleSide }));
  room.add(pieces);
  return (night) =>
    pieces.material.color.setRGB(0.88 - night * 0.24, 0.88 - night * 0.34, 0.9 - night * 0.43);
}

// All static wares are painted into the same mesh. The front of the sill
// is z=1.145. Stock is kept away from the swing of the server's elbow.
function cabinetry(room, index, material) {
  const rack = new Paint(),
    bulbs = new Paint();
  let activity;
  const accent = coats[index],
    iron = 0x283c42,
    teal = 0x236569,
    amber = 0xaf662f;
  const glaze = [0xd98145, 0xf6c16f, 0x4d8271, 0xd89853, 0x5c7694, 0xf5dfae];
  const shade = 0x5d331e;
  const orb = (x, y, z, a, b, d, col, r = 0, n = 8) => rack.orb(x, y, z, a, b, d, col, 0, 0, r, n);
  const shadow = (x, z, w, d, y = 0.008) => orb(x, y, z, w, 0.005, d, shade, 0, 10);
  const disc = (x, y, z, r, t, color) => rack.cyl(x, y, z, r, t, color, Math.PI / 2, 0, 0, 20);
  const lamp = (x, y, z) => {
    rack.cyl(x, (1.44 + y) * 0.5, z, 0.014, 1.44 - y, mahogany);
    rack.cyl(x, y + 0.06, z, 0.057, 0.074, brass);
    rack.cyl(x, y - 0.017, z, 0.07, 0.117, accent, 0, 0, 0, 12, 2.31);
    rack.cyl(x, y - 0.077, z, 0.166, 0.017, honey);
    bulbs.orb(x, y - 0.09, z, 0.099, 0.083, 0.099, cream);
  };
  const bloom = (x, y, z, r) => {
    for (let k = 0; k < 5; k++) {
      const a = k * 1.257;
      orb(
        x + Math.cos(a) * r * 0.59,
        y + Math.sin(a) * r * 0.59,
        z,
        r * 0.59,
        r * 0.4,
        r * 0.23,
        k % 2 ? 0xffaa98 : 0xffd1bc,
        a,
        6
      );
    }
    orb(x, y, z + r * 0.31, r * 0.26, r * 0.26, r * 0.26, honey);
  };
  const leaves = (x, y, z, r) => {
    for (const dir of [-1, 1])
      orb(
        x + dir * r * 0.49,
        y,
        z,
        r * 0.71,
        r * 0.29,
        r * 0.21,
        dir < 0 ? 0x4b7d46 : 0x77a441,
        dir * 0.59,
        6
      );
  };
  const crock = (x, y, z, r, tint) => {
    orb(x, y + r * 0.69, z, r, r * 0.69, r, tint, 0, 10);
    rack.cyl(x, y + r * 1.31, z, r * 0.67, r * 0.19, brass);
    orb(x, y + r * 1.47, z, r * 0.19, r * 0.2, r * 0.19, amber);
  };
  // A warm lip, corner brackets, routed trim and the overhang's dark return.
  rack.box(0, -0.043, 1.151, 4.57, 0.062, 0.028, index === 5 ? 0xad7948 : 0xf4bd77);
  rack.box(0, -0.183, 0.89, 4.37, 0.038, 0.056, 0x41251b);
  for (const s of [-1, 1]) {
    rack.box(s * 2.094, -0.596, 0.903, 0.084, 0.754, 0.04, mahogany);
    for (const v of [-0.916, -0.267]) disc(s * 2.094, v, 0.934, 0.024, 0.025, honey);
    rack.box(s * 2.109, 0.688, 0.16, 0.104, 1.38, 0.15, mahogany);
    rack.box(s * 2.068, 0.675, 0.227, 0.044, 1.33, 0.063, amber);
    rack.box(s * 2.109, 0.11, 0.189, 0.121, 0.074, 0.15, brass);
  }
  // A scribed shelf with a small dark reveal under its edge.
  function shelf(x, y, len) {
    rack.box(x, y - 0.045, -1.41, len, 0.09, 0.501, mahogany);
    rack.box(x, y - 0.022, -1.157, len, 0.044, 0.024, amber);
    rack.box(x, y - 0.099, -1.426, len, 0.029, 0.464, 0x42261e);
  }
  if (index === 0) {
    lamp(-1.32, 0.99, -0.77);
    lamp(0.956, 1.149, -0.41);
    for (const side of [-1, 1])
      for (let k = 0; k < 3; k++) {
        const y = k * 0.36;
        shelf(1.32 * side, y, 1.48);
        for (let i = 0; i < 3; i++) {
          const x = side * (0.813 + 0.489 * i);
          rack.box(x, y + 0.133, -1.444, 0.452, 0.245, 0.389, k % 2 ? amber : 0x98512e);
          rack.box(x, y + 0.147, -1.239, 0.262, 0.093, 0.026, brass);
          rack.box(x, y + 0.147, -1.22, 0.208, 0.057, 0.02, cream);
          disc(x, y + 0.064, -1.187, 0.027, 0.063, mahogany);
        }
      }
    for (let j = 0; j < 4; j++)
      rack.box(-0.69, 0.023 + j * 0.034, 0.768, 0.509, 0.031, 0.311, j % 2 ? honey : cream, 0, 0, 0.054 * j);
    shadow(-0.694, 0.767, 0.34, 0.219);
    // Brass date stamp and a little blue dial on the ticket dispenser.
    rack.cyl(-0.686, 0.179, 0.758, 0.101, 0.074, mahogany);
    rack.cyl(-0.686, 0.249, 0.758, 0.05, 0.109, brass);
    orb(-0.686, 0.31, 0.758, 0.081, 0.073, 0.081, 0xab3c27);
    shadow(-1.43, 0.795, 0.392, 0.278);
    rack.box(-1.43, 0.26, 0.795, 0.599, 0.518, 0.431, accent, 0.057);
    disc(-1.43, 0.473, 0.795, 0.286, 0.414, accent);
    disc(-1.43, 0.475, 1.013, 0.187, 0.038, brass);
    disc(-1.43, 0.475, 1.04, 0.155, 0.024, cream);
    for (let i = -3; i <= 3; i++)
      disc(-1.43 + Math.sin(i * 0.46) * 0.126, 0.475 + Math.cos(i * 0.46) * 0.126, 1.057, 0.013, 0.009, teal);
    rack.rod([-1.43, 0.475, 1.058], [-1.36, 0.539, 1.058], 0.011, 0xac3727);
    rack.box(-1.43, 0.224, 1.019, 0.397, 0.083, 0.059, iron);
    rack.box(-1.43, 0.158, 1.045, 0.262, 0.119, 0.024, cream, 0, -0.173);
    rack.box(-1.43, 0.151, 1.063, 0.163, 0.019, 0.013, 0xc24829);
  }
  if (index === 1) {
    // Leafy trellis and three wicker crates, with a scalloped rim.
    rack.box(0, 1.074, -0.589, 4.22, 0.073, 0.102, mahogany);
    for (let j = 0; j < 22; j++) {
      const x = -1.971 + j * 0.18,
        y = 1.027 + 0.099 * Math.sin(j * 0.931),
        z = -0.466;
      leaves(x, y, z, 0.152);
      if (j % 3 === 0) {
        rack.rod([x, y + 0.083, z], [x, y - 0.18, z], 0.012, 0x577545);
        orb(x, y - 0.156, z, 0.106, 0.127, 0.092, j % 2 ? 0xffae23 : 0xf5802e, 0.13);
        leaves(x + 0.029, y - 0.066, z + 0.055, 0.075);
      }
    }
    for (let j = 0; j < 3; j++) {
      const x = [-1.47, -0.803, 0.515][j],
        r = [0.348, 0.268, 0.292][j];
      shadow(x, 0.816, r * 1.12, r * 0.86);
      rack.cyl(x, 0.092, 0.816, r, 0.16, amber, 0, 0, 0, 14, 0.844);
      for (let i = 0; i < 3; i++)
        rack.ring(
          x,
          0.066 + i * 0.051,
          0.816,
          r * (0.887 + 0.053 * i),
          0.016,
          i === 1 ? mahogany : 0xe3a45d,
          Math.PI / 2
        );
      for (let k = 0; k < 6; k++) {
        const x1 = x + Math.cos(k * 1.257) * r * (k === 5 ? 0 : 0.594),
          y = k === 5 ? 0.349 : 0.219,
          z = 0.816 + Math.sin(k * 1.257) * r * 0.59;
        const a = r * 0.353;
        orb(
          x1,
          y,
          z,
          a,
          a * (j === 0 ? 1.23 : 1),
          a,
          [0xffad22, 0xb8cf41, 0xf58561][j],
          0.33 * Math.sin(k),
          10
        );
        if (k % 2) leaves(x1, y + a, z, 0.061);
        orb(x1 - a * 0.301, y + a * 0.439, z + a * 0.856, a * 0.162, a * 0.093, 0.009, 0xffe8ad);
      }
    }
  }
  if (index === 2) {
    // The bell maker keeps hand tools and painted wind bells on a narrow rail.
    rack.box(0, 0.899, -0.491, 4.168, 0.063, 0.045, mahogany);
    for (let j = 0; j < 8; j++) {
      const x = ((j % 4) * 0.359 + 0.603) * (j < 4 ? -1 : 1),
        y = 0.5 + 0.137 * Math.sin(j * 1.552);
      rack.rod([x, 0.931, -0.495], [x, y, -0.495], 0.009, mahogany);
      rack.cyl(x, y, -0.495, 0.067, 0.121, glaze[j % 6], 0, 0, 0, 10, 1.53);
      rack.cyl(x, y - 0.065, -0.495, 0.108, 0.017, honey);
      rack.box(x, y - 0.172, -0.495, 0.049, 0.199, 0.014, cream);
    }
    for (const x of [-1.078, -0.679, 0.501]) {
      const c = glaze[Math.abs(Math.floor(x * 8)) % 6];
      shadow(x, 0.795, 0.194, 0.131);
      rack.cyl(x, 0.048, 0.795, 0.172, 0.077, mahogany);
      rack.cyl(x, 0.145, 0.795, 0.09, 0.147, c, 0, 0, 0, 14, 1.566);
      rack.cyl(x, 0.089, 0.795, 0.153, 0.021, honey);
      rack.ring(x, 0.259, 0.795, 0.047, 0.016, brass);
      disc(x, 0.149, 0.915, 0.029, 0.01, cream);
    }
    // Tiny pinwheel on the sill, with coloured paper blades.
    const u = -1.399;
    rack.cyl(u, 0.259, 0.818, 0.021, 0.517, mahogany);
    rack.cyl(u, 0.073, 0.818, 0.136, 0.118, accent);
    const prop = new Paint();
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI * 0.5 + 0.366;
      prop.orb(
        0.108 * Math.cos(a),
        0.108 * Math.sin(a),
        0,
        0.124,
        0.06,
        0.036,
        [0x6195a5, honey, 0xf8b275, 0x568562][i],
        0,
        0,
        a + 0.25
      );
    }
    const blades = prop.finish(material, room, 'Paper windmill');
    blades.position.set(u, 0.454, 0.808);
    activity = (time, dt) => {
      blades.rotation.z = 2.42 * time + 0.344 * Math.sin(2.98 * time) + Math.PI * 2 * smooth(dt / 2.6);
    };
    disc(u, 0.454, 0.865, 0.045, 0.034, honey);
  }

  if (index === 3) {
    lamp(-1.722, 1.06, -0.938);
    lamp(1.656, 1.033, -0.726);
    // Copper pans hang from hooks, above the blue and white china.
    rack.rod([-1.98, 0.974, -1.561], [1.972, 0.974, -1.561], 0.022, mahogany);
    for (const j of [0, 1, 3, 4]) {
      const x = [-1.789, -1.253, -0.924, 0.914, 1.338][j],
        y = 0.587 + 0.085 * Math.sin(j * 4),
        r = 0.19 + 0.04 * Math.cos(j * 4);
      rack.rod([x, 0.996, -1.498], [x, y, -1.498], 0.034, mahogany);
      disc(x, y, -1.448, r, 0.094, 0xba6027);
      disc(x, y, -1.393, r * 0.79, 0.028, 0xe6a155);
      rack.ring(x, y, -1.37, r * 0.793, 0.014, 0xffc67c);
      shelf(x, -0.023, 0.47);
      for (let k = 0; k < 3; k++)
        rack.cyl(x, 0.041 + k * 0.069, -1.329, 0.153, 0.095, k % 2 ? 0x2e6489 : cream, 0, 0, 0, 12, 0.713);
    }
    for (const [j, x] of [-1.462, -0.788, 0.519].entries()) {
      shadow(x, 0.826, 0.299, 0.221, 0.047);
      const bowl = [0xd94d29, 0xf9e8cc, 0x315677][j];
      rack.cyl(x, 0.089, 0.826, 0.119, 0.049, mahogany);
      rack.cyl(x, 0.167, 0.826, 0.226, 0.157, bowl, 0, 0, 0, 16, 0.45);
      rack.cyl(x, 0.234, 0.826, 0.23, 0.039, j === 1 ? 0x285a72 : cream, 0, 0, 0, 16, 0.962);
      rack.cyl(x, 0.247, 0.826, 0.234, 0.015, honey, 0, 0, 0, 16);
      orb(x, 0.244, 0.826, 0.21, 0.063, 0.194, 0xffdfa2, 0, 12);
      const direction = j ? 1 : -1;
      for (let i = 0; i < 3; i++) {
        const a = x + (i - 1) * 0.087;
        orb(
          a,
          0.303 - 0.023 * Math.abs(i - 1),
          0.822,
          0.061,
          0.035,
          0.081,
          i === 1 ? 0xf68641 : 0x548747,
          -0.326
        );
      }
      if (j !== 1)
        for (let i = 0; i < 2; i++) {
          const u = x + direction * (0.064 + 0.032 * i);
          rack.rod([u, 0.217, 0.813], [u + 0.162 * direction, 0.511, 0.79], 0.012, mahogany);
          rack.rod(
            [u + 0.14 * direction, 0.475, 0.789],
            [u + 0.162 * direction, 0.511, 0.789],
            0.014,
            0xbb4430
          );
        }
    }
  }
  if (index === 4) {
    // Round window framed by the flowering branch.
    for (let j = 0; j < 16; j++) {
      const x = -1.822 + 0.115 * j,
        y = 0.461 + 0.055 * j + 0.086 * Math.sin(j * 0.476),
        z = -0.623;
      if (j < 15)
        rack.rod(
          [x, y, z],
          [x + 0.115, 0.516 + 0.055 * j + 0.086 * Math.sin((j + 1) * 0.476), z],
          0.046 - 0.002 * j,
          mahogany
        );
      if (j % 2) leaves(x, y + 0.05, z + 0.089, 0.098);
      bloom(x + 0.029, y + (j % 2 ? 0.112 : -0.073), z + 0.121, 0.062 + 0.031 * Math.sin(j * 3.917));
    }
    shelf(1.28, 0.214, 1.394);
    shelf(1.39, 0.65, 1.2);
    for (let k = 0; k < 2; k++)
      for (let i = 0; i < 3; i++)
        crock(0.84 + 0.399 * i + k * 0.092, 0.214 + 0.436 * k, -1.348, 0.173, glaze[(k * 2 + i) % 6]);
    shadow(-1.04, 0.828, 0.321, 0.213);
    crock(-1.04, 0, 0.828, 0.254, teal);
    rack.ring(-1.275, 0.211, 0.818, 0.12, 0.024, teal);
    rack.rod([-0.889, 0.147, 0.812], [-0.678, 0.29, 0.812], 0.067, teal);
    rack.cyl(-0.692, 0.288, 0.811, 0.077, 0.024, honey, 0, 0, -0.448);
    for (let i = 0; i < 3; i++) {
      const x = -0.372 + 0.321 * i;
      shadow(x, 0.836, 0.144, 0.089);
      rack.cyl(x, 0.032, 0.84, 0.137, 0.023, mahogany);
      rack.cyl(x, 0.102, 0.84, 0.099, 0.133, i % 2 ? 0xa4c693 : cream, 0, 0, 0, 12, 0.64);
      rack.cyl(x, 0.16, 0.84, 0.102, 0.015, 0xc88339);
      rack.cyl(x, 0.173, 0.84, 0.093, 0.016, 0x79954b);
    }
    bloom(-1.071, 0.168, 1.083, 0.068);
    for (let i = 0; i < 4; i++)
      bloom(
        -1.697 + 0.099 * Math.sin(i * 1.77),
        0.52 + 0.119 * Math.cos(i * 1.67),
        0.849 + 0.083 * Math.sin(i),
        0.086
      );
  }
  if (index === 5) {
    for (const s of [-1, 1])
      for (let i = 0; i < 3; i++) {
        const y = 0.014 + 0.396 * i;
        shelf(s * 1.42, y, 1.193);
        for (let j = 0; j < 8; j++) {
          const x = s * (0.923 + j * 0.126),
            h = 0.296 + 0.071 * Math.sin(j * 4.127 + i * 2.31);
          rack.box(x, y + h * 0.5, -1.37, 0.116, h, 0.269, glaze[(j + i) % 6]);
          rack.box(x, y + h * 0.64, -1.228, 0.097, 0.014, 0.026, cream);
        }
      }
    // Gold constellation chains; a napping shop cat guards the window display.
    for (const side of [-1, 1])
      for (let k = 0; k < 2; k++) {
        const x = (0.825 + 0.362 * k) * side,
          y = 0.652 + 0.253 * k;
        rack.rod([x, 1.42, -0.539], [x, y, -0.539], 0.007, brass);
        for (let s = 0; s < 5; s++) {
          const a = s * Math.PI * 0.4 + Math.PI * 0.5;
          bulbs.orb(
            x + 0.061 * Math.cos(a),
            y + 0.061 * Math.sin(a),
            -0.531,
            0.085,
            0.032,
            0.026,
            0xffd87d,
            0,
            0,
            a,
            6
          );
        }
      }
    shadow(-1.318, 0.733, 0.671, 0.221);
    for (let k = 0; k < 4; k++) {
      const x = -1.316 + 0.037 * Math.sin(k * 4.27),
        y = 0.049 + k * 0.095,
        z = 0.76 - 0.012 * Math.cos(k);
      rack.box(x, y, z, 1.157 - k * 0.076, 0.094, 0.432, [0x567769, 0x9d5033, 0x314e73, 0xb58b59][k]);
      rack.box(x, y, z + 0.216, 0.986 - k * 0.076, 0.056, 0.009, cream);
      for (const s of [-1, 1]) rack.box(x + 0.374 * s, y, z + 0.226, 0.014, 0.091, 0.014, honey);
    }
    const fur = 0x3b3642,
      cat = new Paint();
    const nap = (x, y, z, r, h, d, col, a = 0, n = 8) =>
      cat.orb(x + 1.319, y - 0.381, z - 0.78, r, h, d, col, 0, 0, a, n);
    nap(-1.347, 0.525, 0.78, 0.414, 0.183, 0.192, fur, 0.035, 12);
    nap(-1.071, 0.555, 0.889, 0.192, 0.168, 0.153, fur, 0, 12);
    for (const side of [-1, 1]) {
      const x = -1.071 + 0.119 * side;
      cat.cyl(x + 1.319, 0.311, 0.11, 0.003, 0.162, fur, 0, 0, -0.29 * side, 7, 28);
      cat.cyl(x + 1.319, 0.309, 0.158, 0.002, 0.111, 0xeaa27e, 0, 0, -0.28 * side, 6, 20);
      nap(-1.071 + 0.074 * side, 0.509, 1.038, 0.054, 0.011, 0.012, cream, side * 0.109);
      nap(-1.18 + 0.081 * side, 0.41, 0.957, 0.075, 0.04, 0.058, cream);
    }
    nap(-1.071, 0.481, 1.056, 0.029, 0.019, 0.014, 0xea9473);
    const kitten = cat.finish(material, room, 'Bookshop cat');
    kitten.position.set(-1.319, 0.381, 0.78);
    activity = (time, dt) => {
      kitten.scale.y =
        1 + 0.036 * Math.sin(3 * time) + 0.078 * smooth(dt / 0.27) * smooth((1.27 - dt) / 0.54);
      kitten.rotation.z = 0.012 * Math.cos(1.49 * time);
    };
    rack.tube(
      [
        [-1.665, 0.59, 0.805],
        [-1.775, 0.493, 0.879],
        [-1.629, 0.437, 0.964],
        [-1.442, 0.463, 0.943],
      ],
      0.039,
      fur,
      9
    );
  }
  rack.finish(material, room, 'Workshop and counter');
  if (bulbs.p.length) bulbs.finish(new T.MeshBasicMaterial({ vertexColors: true }), room, 'Pendant lights');
  return activity;
}

// A small object gives each greeting its own silhouette.
function stock(hand, index) {
  switch (index) {
    case 0: // stamped ticket
      hand.box(0, 0.455, 0.075, 0.255, 0.154, 0.021, cream, 0.008);
      hand.box(-0.073, 0.455, 0.088, 0.013, 0.15, 0.009, 0xce553e);
      hand.orb(0.074, 0.472, 0.094, 0.034, 0.034, 0.008, 0xce553e);
      for (let i = 0; i < 2; i++) hand.box(-0.015, 0.43 + i * 0.045, 0.091, 0.066, 0.011, 0.008, mahogany);
      break;
    case 1:
      hand.orb(0, 0.469, 0.062, 0.109, 0.145, 0.117, 0xffad20, 0, 0, -0.32, 14);
      hand.orb(0.081, 0.607, 0.093, 0.089, 0.031, 0.049, 0x519055, 0, 0, 0.52);
      break;
    case 2:
      hand.rod([0, 0.33, 0.062], [0, 0.544, 0.062], 0.017, brass);
      hand.cyl(0, 0.559, 0.062, 0.062, 0.137, 0x479a9c, 0, 0, 0, 12, 1.79);
      hand.cyl(0, 0.49, 0.062, 0.117, 0.02, honey);
      hand.orb(0, 0.64, 0.062, 0.024, 0.027, 0.024, honey);
      break;
    case 3:
      hand.rod([0, 0.28, 0.087], [0, 0.595, 0.087], 0.023, 0x85442b);
      hand.orb(0, 0.608, 0.087, 0.09, 0.126, 0.038, 0xd59456, 0, 0, 0.08);
      break;
    case 4:
      hand.rod([0, 0.295, 0.065], [0.016, 0.61, 0.056], 0.012, 0x386845);
      for (const side of [-1, 1])
        hand.orb(side * 0.066, 0.473, 0.054, 0.083, 0.033, 0.029, 0x649446, 0, 0, side * 0.55);
      for (let k = 0; k < 5; k++)
        hand.orb(
          0.078 * Math.cos(k * 1.257),
          0.616 + 0.078 * Math.sin(k * 1.257),
          0.067,
          0.069,
          0.068,
          0.028,
          0xff9f99
        );
      hand.orb(0, 0.616, 0.089, 0.05, 0.05, 0.026, honey);
      break;
    case 5:
      hand.box(0, 0.505, 0.069, 0.225, 0.274, 0.056, 0x204270, 0.011);
      hand.box(-0.085, 0.505, 0.098, 0.018, 0.258, 0.009, honey);
      hand.orb(0.023, 0.53, 0.097, 0.063, 0.063, 0.009, honey);
      hand.orb(0.045, 0.546, 0.099, 0.051, 0.051, 0.011, 0x204270);
      hand.box(0.014, 0.424, 0.102, 0.126, 0.012, 0.009, cream);
  }
}

function keeper(room, index, material) {
  const dummy = new Paint(),
    head = new Paint(),
    eyes = new Paint(),
    body = new Paint(),
    arm = new Paint();
  const skin = [0xffcd99, 0xe8995e, 0xffc093, 0xffb883, 0xffc896, 0xfac594][index],
    hair = [0x4d2922, 0xb9966c, 0x251f2b, 0x423234, 0xc5b9a6, 0x673832][index],
    coat = coats[index],
    scarf = fabric[index];
  // Use the same eyes, hair and face proportions as on the train. Keep
  // the travellers' bags out of the shopkeeper's working space.
  portrait({
    body: dummy,
    face: head,
    eyes,
    index: [6, 2, 5, 6, 3, 10][index],
    skin,
    hair,
    scarf,
    height: 0.32,
  });
  if (index === 0) {
    head.cyl(0, 0.194, 0, 0.234, 0.117, coat, 0, 0, 0, 18, 0.9);
    head.orb(0, 0.159, 0.149, 0.19, 0.024, 0.139, 0x19362e);
    head.cyl(0, 0.17, 0, 0.226, 0.024, honey, 0, 0, 0, 18);
    head.orb(0, 0.214, 0.224, 0.041, 0.042, 0.012, honey);
    head.orb(0, 0.121, -0.2, 0.111, 0.129, 0.11, hair);
  }
  if (index === 3) {
    head.cyl(0, 0.185, 0, 0.217, 0.095, cream, 0, 0, 0, 18, 0.99);
    for (let i = -1; i <= 1; i++) head.orb(i * 0.13, 0.246, 0, 0.126, 0.105, 0.197, 0xfff5dc);
    head.cyl(0, 0.166, 0, 0.221, 0.023, scarf, 0, 0, 0, 18);
  }
  if (index === 5) {
    head.orb(0, 0.203, 0, 0.248, 0.092, 0.238, 0x983a2a, 0, 0, -0.12, 16);
    head.orb(0.024, 0.293, 0.023, 0.026, 0.029, 0.029, honey);
  }
  if (index === 4) {
    for (let k = 0; k < 5; k++)
      head.orb(
        0.168 + 0.033 * Math.cos(k * 1.257),
        0.108 + 0.032 * Math.sin(k * 1.257),
        0.166,
        0.025,
        0.024,
        0.018,
        0xff8f8a
      );
    head.orb(0.168, 0.108, 0.174, 0.021, 0.021, 0.021, cream);
  }
  body.cyl(0, 0.029, 0, 0.222, 0.554, coat, 0, 0, 0, 14, 1.13);
  body.orb(0, 0.277, 0, 0.277, 0.115, 0.184, coat);
  body.cyl(0, 0.369, 0, 0.087, 0.145, skin);
  body.box(0, 0.051, 0.222, 0.329, 0.35, 0.057, scarf, 0.014);
  for (const s of [-1, 1]) {
    body.rod([s * 0.107, 0.354, 0.124], [s * 0.123, 0.19, 0.227], 0.023, scarf);
    body.orb(s * 0.121, 0.18, 0.256, 0.019, 0.019, 0.012, honey);
  }
  if (index === 0) {
    body.rod([-0.084, 0.358, 0.163], [0, 0.255, 0.211], 0.034, scarf);
    body.rod([0.084, 0.358, 0.163], [0, 0.255, 0.211], 0.034, scarf);
  }
  body.rod([0.206, 0.285, 0], [0.343, 0.094, 0.13], 0.091, coat);
  body.orb(0.343, 0.094, 0.13, 0.092, 0.088, 0.093, coat);
  body.rod([0.343, 0.094, 0.13], [0.275, 0.095, 0.332], 0.077, coat);
  body.orb(0.262, 0.094, 0.378, 0.073, 0.074, 0.091, skin);
  body.rod([-0.21, 0.273, 0], [-0.407, 0.111, 0.113], 0.088, coat);
  body.orb(-0.407, 0.111, 0.113, 0.088, 0.089, 0.087, coat);
  arm.rod([0, 0, 0], [0, 0.218, 0.051], 0.081, coat);
  arm.cyl(0, 0.207, 0.049, 0.084, 0.042, cream, 0.184);
  arm.orb(0, 0.289, 0.068, 0.079, 0.085, 0.072, skin);
  arm.orb(0.057, 0.294, 0.093, 0.034, 0.052, 0.04, skin, 0, 0, -0.45);
  stock(arm, index);
  const base = new T.Group();
  base.position.set(index === 2 ? 0.03 : 0.057, 0, 0);
  room.add(base);
  const headMesh = head.finish(material, base, 'Shopkeeper');
  headMesh.scale.setScalar(1.19);
  const lids = eyes.finish(material, headMesh, 'Eyes');
  body.finish(material, base, 'Apron');
  const hand = arm.finish(material, base, 'Greeting');
  hand.position.set(-0.407, 0.111, 0.113);
  // Resting activities follow different rhythms. The welcome interrupts
  // the work, then blends back into the same uninterrupted local clock.
  const grinning = new Paint();
  for (const s of [-1, 1])
    grinning.tube(
      [
        [s * 0.045, -0.043, 0.205],
        [s * 0.079, -0.023, 0.2],
        [s * 0.113, -0.039, 0.179],
      ],
      0.007,
      0x38242b,
      6
    );
  const crescents = grinning.finish(material, headMesh, 'Smile');
  const cadence = [2.1, 1.2, 2.75, 2.36, 1.04, 1.32][index];
  const height = [0.608, 0.575, 0.619, 0.621, 0.561, 0.587][index];
  const turn = [-0.083, -0.131, 0.159, -0.139, 0.083, 0.09][index];
  const tilt = [-0.072, 0.117, -0.092, 0.102, -0.171, 0.064][index];
  hand.rotation.order = 'ZXY';
  return (time, along, dt) => {
    const phase = time * cadence + index * 1.76;
    const wave = Math.sin(phase);
    const present = smooth((dt - 0.064) / 0.405) * smooth((2.54 - dt) / 0.54);
    const nod = smooth(dt / 0.269) * smooth((0.681 - dt) / 0.41);
    const contact = smooth((9 - Math.abs(along)) / 7);
    const work = (1 - present) * smooth(0.56 + 0.82 * Math.cos(phase * 0.54));
    const rhythm = Math.sin(Math.min(3, dt) * [6.64, 4.72, 13.6, 5.41, 3.63, 4.1][index]);
    const breath = Math.sin(time * 2.09 + index);
    const turnToWork = work * [-0.24, -0.334, -0.18, -0.37, -0.33, -0.29][index];
    // Ticket checking, inspecting fruit, testing bells, stirring, smelling
    // a blossom and reading. The hand and its prop pivot around the elbow.
    let bend = 0,
      sway = 0,
      reach = 0;
    switch (index) {
      case 0:
        bend = 1.11 + 0.23 * Math.sin(phase * 2.1);
        sway = -0.21 * work;
        break;
      case 1:
        bend = 1.004 - 0.294 * work;
        sway = -0.235 * work;
        reach = 0.29 * wave;
        break;
      case 2:
        bend = 0.762 + 0.125 * wave;
        sway = 0.267 * Math.sin(phase * 1.81);
        break;
      case 3:
        bend = 1.172 + 0.063 * wave;
        reach = -0.421 + 0.138 * Math.sin(phase * 1.782);
        sway = 0.08 * Math.cos(phase * 1.782);
        break;
      case 4:
        bend = 0.802 - 0.531 * work;
        sway = -0.298 * work;
        break;
      case 5:
        bend = 0.985 - 0.04 * work;
        sway = -0.517 * work;
        reach = 0.383 * work;
        break;
    }
    const lift = [0.24, 0.137, 0.18, 0.162, 0.279, 0.099][index];
    const arc = [0.19, 0.102, 0.348, 0.118, 0.086, 0.107][index];
    hand.rotation.x = bend * (1 - present) + present * (lift + 0.046 * rhythm);
    hand.rotation.z = sway * (1 - present) + present * (0.209 + arc * rhythm);
    hand.rotation.y = reach * (1 - present);
    base.rotation.y = turn * (1 - present) + 0.05 * breath + 0.065 * rhythm * present;
    base.position.y = 0.009 + 0.008 * breath + 0.014 * present;
    base.position.z = 0.016 * wave + 0.064 * present;
    headMesh.position.y = height - 0.016 * work - 0.046 * nod + 0.022 * present;
    headMesh.position.z = 0.025 * work + 0.052 * nod;
    headMesh.rotation.y =
      turnToWork + (1 - present) * (0.462 * Math.tanh(along * 0.22) - turn * 0.74) + 0.044 * Math.cos(phase);
    headMesh.rotation.x =
      0.086 + 0.249 * work + 0.27 * nod + 0.171 * (1 - contact) - 0.062 * present + 0.024 * breath;
    headMesh.rotation.z = 0.047 * wave + tilt * present;
    const cycle = (time + index * 1.08) % (3.87 + index * 0.157);
    lids.scale.y = 0.05 + 0.95 * Math.min(1, Math.abs(cycle - 0.12) * 11.2);
    lids.position.y = -0.033 * (1 - lids.scale.y);
    crescents.visible = (dt > 0.588 && dt < 1.298) || (index === 4 && work > 0.934);
    lids.visible = !crescents.visible;
  };
}

function bells(room, mat) {
  const chimes = [-1.835, -1.099, 0.861].map((x, i) => {
    const bell = new Paint();
    const h = 0.204 + 0.112 * (i % 2);
    const color = [0x6ad4c1, 0xf29f43, 0x75c1df][i];
    bell.rod([0, 0, 0], [0, -h - 0.3, 0], 0.008, mahogany);
    bell.orb(0, -h, 0, 0.113, 0.109, 0.113, color);
    bell.cyl(0, -h - 0.079, 0, 0.097, 0.083, color, 0, 0, 0, 12, 1.21);
    bell.cyl(0, -h - 0.112, 0, 0.123, 0.022, cream);
    bell.orb(-0.033, -h + 0.024, 0.1, 0.029, 0.026, 0.009, cream);
    bell.box(0, -h - 0.355, 0, 0.088, 0.283, 0.01, cream);
    bell.box(0, -h - 0.382, 0.007, 0.051, 0.113, 0.008, color);
    const m = bell.finish(mat, room, 'Glass chime');
    m.position.set(x, 1.176, 1.02);
    return m;
  });
  return (time, dt) =>
    chimes.forEach((chime, i) => {
      const breeze =
        0.122 + 0.066 * Math.cos(2.4 * time) + 0.275 * smooth(dt / 0.39) * smooth((2.9 - dt) / 2.51);
      chime.rotation.z = breeze * Math.sin(time * (4.75 - 0.42 * i) + i * 3.6);
      chime.rotation.y = 0.75 * Math.sin(time * 2.26 + i * 1.713);
    });
}

// Steam stays attached to the bowls and the tea pot in world space.
function steam(room, index) {
  const pots =
    index === 3
      ? [
          [-1.462, 0.289],
          [-0.788, 0.289],
          [0.519, 0.289],
        ]
      : [
          [-0.666, 0.287],
          [-0.051, 0.169],
        ];
  const geom = new T.BufferGeometry();
  const vert = [],
    ids = [];
  for (const [x, y] of pots) {
    for (let i = 0; i <= 12; i++) {
      const n = vert.length / 3,
        f = i / 12;
      vert.push(x, y, f, x, y, -f);
      if (i !== 12) ids.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
    }
  }
  geom.setIndex(ids);
  geom.setAttribute('position', new T.Float32BufferAttribute(vert, 3));
  const mat = new T.ShaderMaterial({
    depthWrite: false,
    transparent: true,
    side: T.DoubleSide,
    uniforms: { clock: { value: 0 } },
    vertexShader: `
      uniform float clock;
      varying vec2 v;
      void main(){
        float f=abs(position.z);
        float t=clock*2.5-position.x*17.;
        float side=mod(float(gl_VertexID),2.)*2.-1.;
        v=vec2(side,f);
        float wave=sin(f*7.-t)+.4*cos(f*11.-t*1.5);
        vec3 p=vec3(position.x+.045*f*wave+side*(.018+.068*f), position.y+f*.431, .802+.025*wave);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader: `varying vec2 v;
      void main(){
        float steam=(1.-abs(v.x))*(1.-v.y)*smoothstep(0.,.2,v.y);
        gl_FragColor=vec4(1.,.954,.844,steam*.52);
      }`,
  });
  mat.forceSinglePass = true;
  room.add(new T.Mesh(geom, mat));
  return (t) => (mat.uniforms.clock.value = t);
}
