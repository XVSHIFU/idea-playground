import * as T from 'three';
import { stops, frame, remaining, length as lineLength, clamp, smooth, mod } from './line.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// The rail top is y = 0. In car coordinates +Z is forward and +X faces
// the platform. Each rigid assembly is one mesh, with painted vertices.
const HALF = Math.PI / 2,
  TAU = Math.PI * 2;
const axis = new T.Vector3(0, 1, 0);
const V = (x, y, z) => new T.Vector3(x, y, z);
const colors = new Map();
function pigment(tint) {
  if (!colors.has(tint)) colors.set(tint, new T.Color(tint));
  return colors.get(tint);
}
const baseBox = new T.BoxGeometry();
const geoms = new Map();
function cached(k, construct) {
  if (!geoms.has(k)) geoms.set(k, construct());
  return geoms.get(k);
}
const unit = V(1, 1, 1);
const rotation = (a, b, c) => new T.Quaternion().setFromEuler(new T.Euler(a, b, c));
export class Paint {
  p = [];
  n = [];
  c = [];
  idx = [];
  put(g, t, location, size = unit, orient = new T.Quaternion()) {
    const mat = new T.Matrix4().compose(location, orient, size);
    const norm = new T.Matrix3().getNormalMatrix(mat);
    const { position, normal } = g.attributes,
      color = pigment(t),
      u = new T.Vector3(),
      base = this.p.length / 3;
    for (let i = 0; i < position.count; i++) {
      u.fromBufferAttribute(position, i).applyMatrix4(mat);
      this.p.push(u.x, u.y, u.z);
      u.fromBufferAttribute(normal, i).applyNormalMatrix(norm);
      this.n.push(u.x, u.y, u.z);
      const brightness = 1 + Math.min(0, u.y) * 0.28;
      this.c.push(color.r * brightness, color.g * brightness, color.b * brightness);
      if (!g.index) this.idx.push(base + i);
    }
    if (g.index) for (const id of g.index.array) this.idx.push(base + id);
  }
  box(x, y, z, w, h, l, c, r = 0, rx = 0, ry = 0, rz = 0) {
    const geom = r ? cached([w, h, l, r].join(':'), () => new RoundedBoxGeometry(w, h, l, 1, r)) : baseBox;
    this.put(geom, c, V(x, y, z), r ? unit : V(w, h, l), rotation(rx, ry, rz));
  }
  cyl(x, y, z, r, h, c, rx = 0, ry = 0, rz = 0, n = 12, rb = 1) {
    const g = cached('c' + n + ':' + rb, () => new T.CylinderGeometry(1, rb, 1, n));
    this.put(g, c, V(x, y, z), V(r, h, r), rotation(rx, ry, rz));
  }
  orb(x, y, z, w, h, d, c, rx = 0, ry = 0, rz = 0, n = 10) {
    const g = cached('o' + n, () => new T.SphereGeometry(1, n, Math.max(5, Math.floor(0.65 * n))));
    this.put(g, c, V(x, y, z), V(w, h, d), rotation(rx, ry, rz));
  }
  ring(x, y, z, r, t, c, rx = 0, ry = 0, rz = 0, n = 16) {
    const g = cached('r' + n + ':' + t / r, () => new T.TorusGeometry(1, t / r, 5, n));
    this.put(g, c, V(x, y, z), V(r, r, r), rotation(rx, ry, rz));
  }
  rod(a, b, r, c, n = 7) {
    const p = V(...a),
      q = V(...b),
      d = q.clone().sub(p),
      l = d.length();
    if (!l) return;
    this.put(
      cached('c' + n + ':1', () => new T.CylinderGeometry(1, 1, 1, n)),
      c,
      p.lerp(q, 0.5),
      V(r, l, r),
      new T.Quaternion().setFromUnitVectors(axis, d.normalize())
    );
  }
  tube(points, r, c, n = 14) {
    const path = new T.CatmullRomCurve3(points.map((p) => V(...p)));
    this.put(new T.TubeGeometry(path, n, r, 5), c, V(0, 0, 0));
  }
  add(other, x = 0, y = 0, z = 0) {
    const base = this.p.length / 3;
    for (const id of other.idx) this.idx.push(id + base);
    for (let i = 0; i < other.p.length; i += 3) {
      this.p.push(other.p[i] + x, other.p[i + 1] + y, other.p[i + 2] + z);
      this.n.push(other.n[i], other.n[i + 1], other.n[i + 2]);
      this.c.push(other.c[i], other.c[i + 1], other.c[i + 2]);
    }
  }
  finish(material, parent, name, cast = false) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    const mesh = new T.Mesh(g, material);
    mesh.name = name;
    mesh.castShadow = cast;
    parent.add(mesh);
    this.p = this.n = this.c = this.idx = null;
    return mesh;
  }
}
const cream = 0xffefc3,
  trim = 0xe6c179,
  gold = 0xe8af52,
  brass = 0xb67e43,
  pale = 0xf8dc91;
const spruce = 0x135649,
  dark = 0x103b37,
  turq = 0x207960,
  midnight = 0x243135,
  coal = 0x22212a,
  iron = 0x425055;
const red = 0xad4333,
  walnut = 0x633c30,
  cedar = 0x975335,
  oak = 0xc78547,
  leather = 0x743930;
export function localLight(strength) {
  const warm = { value: new T.Vector3(0.15, 0.13, 0.11) };
  const mat = new T.MeshLambertMaterial({ vertexColors: true });
  mat.userData.warm = warm;
  mat.onBeforeCompile = (s) => {
    s.uniforms.bulb = warm;
    s.fragmentShader =
      'uniform vec3 bulb;\n' +
      s.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        'totalEmissiveRadiance += diffuseColor.rgb * bulb;'
      );
  };
  return {
    mat,
    update(level) {
      warm.value.set(
        0.13 + strength * level,
        0.127 + strength * 0.68 * level,
        0.137 + strength * 0.36 * level
      );
    },
  };
}
function sign(parent, w, h, cw, ch, faces, paint, unlit = true) {
  const art = document.createElement('canvas');
  art.width = cw;
  art.height = ch;
  const texture = new T.CanvasTexture(art);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  const C = unlit ? T.MeshBasicMaterial : T.MeshLambertMaterial;
  const mat = new C({ map: texture, alphaTest: 0.27 });
  const quad = new T.PlaneGeometry(w, h);
  for (const [x, y, z, ry = 0, rx = 0] of faces) {
    const label = new T.Mesh(quad, mat);
    label.position.set(x, y, z);
    label.rotation.set(rx, ry, 0, 'YXZ');
    parent.add(label);
  }
  const repaint = (label) => {
    paint(art.getContext('2d'), label);
    texture.needsUpdate = true;
  };
  repaint('芒果湾');
  return repaint;
}
function fixtures(parent) {
  const destination = sign(
    parent,
    1.61,
    0.28,
    768,
    136,
    [
      [0, 3.09, 5.209],
      [0, 3.09, -5.209, Math.PI],
      [1.408, 3.01, 0, HALF],
      [-1.408, 3.01, 0, -HALF],
    ],
    (c, title) => {
      c.fillStyle = '#102d2e';
      c.fillRect(0, 0, 768, 136);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.strokeStyle = '#f7d57c';
      c.lineWidth = 4;
      c.strokeRect(9, 9, 750, 118);
      c.fillStyle = '#ffc762';
      c.font = 'bold 68px Trebuchet MS,sans-serif';
      c.fillText('07', 81, 71);
      c.fillRect(153, 23, 4, 90);
      c.font = 'bold 82px "Microsoft YaHei","PingFang SC",sans-serif';
      c.fillStyle = '#fff3cd';
      c.fillText([...title].join(' '), 455, 72, 560);
    }
  );
  sign(
    parent,
    1.57,
    0.38,
    768,
    188,
    [
      [1.386, 1.12, 0, HALF],
      [-1.386, 1.12, 0, -HALF],
    ],
    (c) => {
      c.clearRect(0, 0, 768, 188);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = '#ffe0a3';
      c.font = 'bold 70px Georgia,serif';
      c.fillText('C L O U D L I N E', 384, 61);
      c.font = 'bold 47px "Microsoft YaHei",sans-serif';
      c.fillText('海  岸  線   ·   0 7', 384, 134);
    }
  );
  sign(
    parent,
    0.43,
    0.43,
    160,
    160,
    [
      [0, 1.23, 5.209],
      [0, 1.23, -5.209, Math.PI],
    ],
    (c) => {
      c.clearRect(0, 0, 160, 160);
      for (const [radius, color] of [
        [78, '#ffd07a'],
        [71, '#9d3b2b'],
        [61, '#ffdd8a'],
        [57, '#a54c30'],
      ]) {
        c.beginPath();
        c.arc(80, 80, radius, 0, TAU);
        c.fillStyle = color;
        c.fill();
      }
      c.fillStyle = '#ffecca';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = 'bold 83px Georgia, serif';
      c.fillText('07', 80, 84);
    }
  );
  return destination;
}
function buildShell(shell, paint, glass, lum) {
  // Lower skirts and textured ribs leave a real opening at both doorways.
  shell.box(0, 0.74, 0, 2.7, 0.18, 10.2, dark, 0.055);
  shell.box(0, 0.82, 0, 2.69, 0.07, 10.18, walnut);
  shell.box(0, 0.55, 0, 2.31, 0.26, 9.82, midnight, 0.064);
  for (let i = -3; i <= 3; i++) {
    shell.box(0, 0.38, i * 0.48, 1.96, 0.32, 0.45, i % 2 ? iron : midnight, 0.04);
  }
  for (const j of [-1, 1]) {
    const z = j * 2.94;
    shell.box(0, 0.41, z, 2.12, 0.22, 2.75, coal, 0.054);
    for (const x of [-1, 1]) {
      for (const dz of [-0.8, 0.8]) {
        const q = z + dz;
        shell.cyl(x * 0.78, 0.344, q, 0.344, 0.163, iron, 0, 0, HALF, 24);
        shell.cyl(x * 0.683, 0.344, q, 0.367, 0.045, coal, 0, 0, HALF, 24);
        shell.cyl(x * 0.914, 0.344, q, 0.37 * 0.72, 0.102, coal, 0, 0, HALF, 14);
        shell.ring(x * 0.87, 0.344, q, 0.297, 0.024, 0x7a8a83, 0, HALF);
        shell.cyl(x * 1.14, 0.345, q, 0.113, 0.19, iron, 0, 0, HALF);
        shell.cyl(x * 1.247, 0.345, q, 0.068, 0.02, brass, 0, 0, HALF);
        shell.box(x * 1.07, 0.365, q, 0.15, 0.31, 0.34, midnight, 0.048);
      }
      shell.box(x * 1.1, 0.395, z, 0.17, 0.19, 1.85, iron, 0.031);
      shell.box(x * 1.143, 0.27, z, 0.11, 0.08, 0.81, coal, 0.023);
      for (let k = -1; k <= 1; k++)
        for (let p = -1; p <= 1; p++) shell.cyl(x * 1.141, 0.4 + p * 0.065, z + k * 0.215, 0.09, 0.035, coal);
    }
    shell.box(0, 0.556, 5.135 * j, 1.61, 0.261, 0.15, iron, 0.052);
    shell.box(0, 0.61, 5.27 * j, 0.41, 0.173, 0.291, midnight, 0.041);
    shell.box(0, 0.369, 5.112 * j, 1.67, 0.063, 0.16, midnight);
    for (let i = -5; i <= 5; i++) shell.box(i * 0.15, 0.414, j * 5.135, 0.054, 0.242, 0.07, iron);
  }
  for (const side of [-1, 1]) {
    for (const j of [-1, 1]) {
      shell.box(side * 1.32, 0.71, 3.48 * j, 0.277, 0.113, 1.28, iron, 0.022);
      shell.box(side * 1.41, 0.763, 3.48 * j, 0.104, 0.032, 1.23, trim);
    }
    // Doorway-free sections with deep timber sills, sash rails and narrow brass lining.
    const panels = [
      [0, 5.69, 6],
      [-4.495, 0.795, 1],
      [4.495, 0.795, 1],
    ];
    if (side === -1) panels.push([-3.48, 1.26, 1], [3.48, 1.26, 1]);
    for (const [center, len, n] of panels) {
      paint.box(side * 1.303, 1.185, center, 0.135, 0.69, len, turq);
      shell.box(side * 1.38, 1.473, center, 0.026, 0.038, len, pale);
      shell.box(side * 1.378, 0.96, center, 0.022, 0.019, len, gold);
      shell.box(side * 1.364, 0.804, center, 0.038, 0.075, len, dark);
      shell.box(side * 1.33, 1.534, center, 0.154, 0.074, len, cream);
      shell.box(side * 1.336, 2.785, center, 0.113, 0.108, len, cream);
      shell.box(side * 1.363, 1.59, center, 0.093, 0.041, len, brass);
      shell.box(side * 1.272, 1.563, center, 0.139, 0.057, len, cedar);
      for (let i = 0; i < n; i++) {
        const span = len / n,
          z = center - len / 2 + (i + 0.5) * span;
        glass.box(side * 1.346, 2.16, z, 0.009, 1.155, span - 0.081, cream);
        shell.box(side * 1.36, 2.5, z, 0.062, 0.041, span, dark);
        shell.box(side * 1.36, 2.529, z, 0.061, 0.015, span, oak);
        for (const k of [-1, 1]) {
          const b = z + k * (span / 2 - 0.025);
          shell.box(side * 1.345, 2.166, b, 0.104, 1.202, 0.048, cream);
          shell.box(side * 1.345, 2.163, b - 0.032 * k, 0.09, 1.14, 0.022, dark);
          shell.box(side * 1.286, 2.151, b, 0.04, 1.17, 0.049, cedar);
        }
        if (Math.abs(z) > 0.853)
          for (const k of [-1, 1])
            shell.orb(side * 1.373, 1.382, z + k * (span * 0.39), 0.013, 0.017, 0.017, trim, 0, 0, 0, 6);
      }
    }
    shell.box(side * 1.308, 3.01, 0, 0.119, 0.375, 9.879, cream);
    shell.box(side * 1.32, 3.204, 0, 0.179, 0.068, 9.974, dark);
    shell.box(side * 1.319, 3.175, 0, 0.16, 0.029, 9.966, gold);
    shell.box(side * 1.372, 3.01, 0, 0.064, 0.33, 1.675, brass, 0.031);
    for (const j of [-1, 1]) {
      for (let k = -3; k <= 3; k++)
        shell.box(side * 1.377, 3, 1.924 * j + k * 0.091, 0.026, 0.128, 0.044, 0x93683c);
    }
  }
  for (const dir of [-1, 1]) {
    const z = dir * 5.082;
    paint.box(0, 1.185, z, 2.383, 0.702, 0.205, turq, 0.071);
    shell.box(0, 1.501, z, 2.32, 0.091, 0.232, cream, 0.035);
    shell.box(0, 1.42, z, 2.37, 0.035, 0.232, pale);
    shell.box(0, 0.957, z, 2.36, 0.028, 0.227, gold);
    shell.box(0, 0.817, z, 2.286, 0.115, 0.217, dark, 0.044);
    shell.box(0, 3.049, z, 2.332, 0.396, 0.165, cream, 0.062);
    shell.box(0, 3.093, dir * 5.167, 1.666, 0.345, 0.076, brass, 0.04);
    shell.box(0, 3.252, z, 2.48, 0.068, 0.175, dark, 0.026);
    shell.box(0, 2.836, z, 2.291, 0.098, 0.138, dark, 0.015);
    shell.box(0, 1.585, z, 2.302, 0.081, 0.161, dark, 0.022);
    shell.box(0, 1.658, z, 2.279, 0.05, 0.131, brass);
    glass.box(0, 2.242, dir * 5.077, 2.208, 1.238, 0.012, cream);
    for (const x of [-1, 1]) {
      // Recessed corner posts with wraparound ivory caps.
      const q = dir * 4.938;
      paint.cyl(x * 1.126, 1.167, q, 0.247, 0.686, turq, 0, 0, 0, 20);
      shell.cyl(x * 1.126, 1.446, q, 0.25, 0.039, pale, 0, 0, 0, 20);
      shell.cyl(x * 1.126, 0.95, q, 0.251, 0.033, gold, 0, 0, 0, 20);
      shell.cyl(x * 1.126, 0.827, q, 0.243, 0.138, dark, 0, 0, 0, 20);
      shell.cyl(x * 1.166, 2.342, q, 0.217, 1.676, cream, 0, 0, 0, 20);
      shell.cyl(x * 1.157, 3.211, q, 0.258, 0.094, dark);
      shell.box(x * 0.585, 2.23, z, 0.073, 1.192, 0.136, dark);
      shell.box(x * 0.585, 2.234, dir * 5.16, 0.026, 1.18, 0.023, trim);
      shell.box(x * 0.992, 2.23, z, 0.09, 1.27, 0.144, dark);
      shell.cyl(x * 0.818, 1.206, dir * 5.179, 0.192, 0.095, midnight, HALF, 0, 0, 22);
      shell.cyl(x * 0.818, 1.206, dir * 5.247, 0.15, 0.114, brass, HALF, 0, 0, 22);
      shell.ring(x * 0.818, 1.206, dir * 5.307, 0.137, 0.021, pale);
      lum.orb(x * 0.818, 1.206, dir * 5.303, 0.129, 0.129, 0.047, dir > 0 ? 0xffedb0 : 0xff5031);
      shell.rod([x * 0.21, 1.175, dir * 5.197], [x * 0.56, 1.218, dir * 5.197], 0.017, gold);
      shell.rod([x * 0.23, 1.107, dir * 5.197], [x * 0.41, 1.13, dir * 5.197], 0.012, pale);
    }
    if (dir < 0) {
      shell.rod([-0.434, 1.67, dir * 5.177], [0.18, 1.75, dir * 5.177], 0.012, midnight);
      shell.rod([-0.052, 1.755, dir * 5.191], [0.44, 1.755, dir * 5.191], 0.018, coal);
    }
    shell.box(-0.443, 1.679, dir * 5.183, 0.102, 0.094, 0.089, iron, 0.023);
    for (const x of [-1, 1]) {
      shell.rod([1.16 * x, 2.95, dir * 4.92], [1.557 * x, 2.918, dir * 5.017], 0.023, iron);
      shell.rod([1.557 * x, 2.918, dir * 5.017], [1.557 * x, 2.678, dir * 5.082], 0.023, iron);
      shell.box(1.557 * x, 2.607, dir * 5.082, 0.166, 0.245, 0.073, dark, 0.036);
      shell.box(1.557 * x, 2.607, dir * 5.04, 0.136, 0.206, 0.019, 0x94bbb7, 0.008);
    }
  }
}

function buildRoof(s) {
  const arched = new T.Shape();
  arched.moveTo(-1.373, 3.219);
  arched.lineTo(1.373, 3.219);
  arched.quadraticCurveTo(1.39, 3.628, 0, 3.628);
  arched.quadraticCurveTo(-1.39, 3.628, -1.373, 3.219);
  const tiles = new T.ExtrudeGeometry(arched, {
    depth: 10.24,
    bevelThickness: 0.094,
    bevelSize: 0.042,
    bevelSegments: 3,
    curveSegments: 12,
  });
  s.put(tiles, 0xf6e3b7, V(0, 0, -5.12));
  for (const d of [-1, 1]) {
    s.box(1.37 * d, 3.218, 0, 0.104, 0.07, 10.141, 0xb6a080, 0.03);
    s.rod([d * 0.5, 3.681, -4.31], [d * 0.5, 3.681, 4.31], 0.034, iron);
    for (const j of [-1, 1])
      s.box(1.315 * d, 3.249, 4.98 * j, 0.182, 0.09, 0.365, 0xb39b7c, 0.035, 0, 0.13 * d * j);
  }
  for (const z of [-4.15, -2.88, -1.54, 1.54, 2.88, 4.15]) {
    s.box(0, 3.645, z, 0.99, 0.135, 0.728, 0x73817c, 0.066);
    for (let i = -2; i <= 2; i++) s.box(0, 3.741, z + i * 0.115, 0.765, 0.067, 0.086, 0xa1b0a6, 0.026);
  }
  s.box(0, 3.66, 0, 1.34, 0.091, 1.766, 0x5b6665, 0.032);
  for (const d of [-1, 1]) {
    for (const z of [-0.699, 0.699]) {
      s.cyl(d * 0.434, 3.779, z, 0.093, 0.18, walnut);
      for (let i = -1; i <= 1; i++) s.cyl(d * 0.434, 3.78 + 0.056 * i, z, 0.119, 0.027, 0x864235);
    }
    s.rod([d * 0.434, 3.89, -0.769], [d * 0.434, 3.89, 0.769], 0.042, midnight);
    for (const j of [-1, 1]) {
      s.rod([d * 0.4, 3.895, j * 0.397], [d * 0.36, 4.404, j * 1.104], 0.039, iron);
      s.rod([d * 0.36, 4.404, j * 1.104], [d * 0.322, 5.057, j * 0.089], 0.037, iron);
      s.rod([0, 5.021, j * 0.04], [d * 0.91, 5.12, j * 0.118], 0.023, midnight);
      s.cyl(d * 0.36, 4.404, j * 1.104, 0.073, 0.117, midnight, 0, 0, HALF);
      s.rod([d * 0.505, 3.93, j * 0.156], [d * 0.505, 4.11, j * 0.69], 0.021, brass);
    }
  }
  for (const j of [-1, 1]) {
    s.rod([-0.397, 3.895, j * 0.397], [0.397, 3.895, j * 0.397], 0.036, iron);
    s.rod([-0.36, 4.404, j * 1.104], [0.36, 4.404, j * 1.104], 0.023, iron);
    s.rod([-1.055, 5.122, j * 0.114], [1.055, 5.122, j * 0.114], 0.03, midnight);
  }
}
function makeDoors(parent, finish, glass) {
  const opened = [];
  for (const z of [-3.48, 3.48])
    for (const k of [-1, 1]) {
      const leaf = new T.Group();
      leaf.position.set(1.36, 0, z + k * 0.312);
      parent.add(leaf);
      const s = new Paint(),
        pane = new Paint();
      s.box(0, 1.229, 0, 0.075, 0.728, 0.62, 0x247364, 0.015);
      s.box(0.043, 1.191, 0, 0.017, 0.492, 0.468, dark);
      s.box(0.055, 1.191, 0, 0.016, 0.452, 0.433, turq);
      s.box(0, 1.616, 0, 0.075, 0.081, 0.62, brass);
      s.box(0, 2.746, 0, 0.075, 0.16, 0.62, cream);
      for (const j of [-1, 1]) {
        s.box(0, 2.181, j * 0.282, 0.072, 1.171, 0.057, cream);
        s.box(0.006, 2.159, j * 0.242, 0.072, 1.043, 0.021, walnut);
      }
      s.box(0, 1.847, -k * 0.307, 0.072, 1.988, 0.022, midnight);
      s.box(0.048, 1.681, -k * 0.255, 0.061, 0.376, 0.036, gold, 0.013);
      s.box(0.04, 1.482, 0, 0.021, 0.035, 0.614, pale);
      pane.box(0, 2.16, 0, 0.01, 1.086, 0.519, cream);
      s.finish(finish, leaf, 'Sliding door');
      pane.finish(glass, leaf, 'Door glass');
      opened.push({ leaf, z: z + k * 0.312, k });
    }
  return opened;
}
function cabin(s, lum) {
  // Honey-coloured planks, joint strips, brass thresholds and two longitudinal benches.
  for (let i = -6; i <= 6; i++)
    s.box(i * 0.201, 0.846, 0, 0.199, 0.028, 10.072, [0xa86841, 0xbd7a4e, 0xb67846][(i + 6) % 3]);
  for (const x of [-0.543, 0.543]) s.box(x, 0.862, 0, 0.016, 0.006, 8.67, trim);
  for (let i = -4; i <= 4; i++) s.box(0, 0.864, i * 1.01, 2.294, 0.006, 0.009, walnut);
  for (const z of [-3.48, 3.48]) {
    s.box(1.03, 0.871, z, 0.815, 0.028, 1.206, 0x4b5049);
    for (let i = -3; i <= 3; i++) s.box(1.03 + i * 0.091, 0.888, z, 0.017, 0.011, 1.132, 0x63695c);
    s.box(1.386, 0.888, z, 0.071, 0.046, 1.213, trim);
  }
  for (const side of [-1, 1]) {
    s.box(side * 1.176, 1.221, 0, 0.135, 0.649, 5.576, cedar, 0.021);
    s.box(side * 0.995, 1.03, 0, 0.568, 0.316, 5.495, walnut, 0.044);
    s.box(side * 0.97, 1.188, 0, 0.661, 0.062, 5.543, oak, 0.026);
    s.box(side * 1.2, 1.489, 0, 0.116, 0.281, 5.455, leather, 0.052);
    for (let i = 0; i < 6; i++) {
      const z = (i - 2.5) * 0.91;
      s.box(side * 0.953, 1.27, z, 0.645, 0.133, 0.903, 0x994e3b, 0.066);
      s.box(side * 0.952, 1.229, z, 0.649, 0.021, 0.905, 0xd4975a, 0.01);
    }
    for (const z of [-2.779, 2.779]) {
      s.box(side * 0.952, 1.21, z, 0.686, 0.661, 0.057, cedar, 0.041);
      s.box(side * 0.952, 1.537, z, 0.727, 0.062, 0.096, brass, 0.027);
      s.rod([side * 0.646, 1.521, z], [side * 0.646, 3.04, z], 0.03, trim);
      s.rod([side * 1.224, 1.574, z], [side * 1.224, 2.797, z], 0.019, brass);
      s.rod([side * 0.646, 2.779, z], [side * 1.224, 2.779, z], 0.024, brass);
    }
    s.box(side * 1.22, 2.923, 0, 0.132, 0.312, 9.99, walnut);
    s.box(side * 1.181, 2.808, 0, 0.121, 0.054, 9.979, oak);
    s.box(side * 1.198, 3.072, 0, 0.054, 0.065, 10.016, brass);
    for (let i = 0; i < 5; i++)
      s.rod(
        [side * (0.787 + 0.11 * i), 2.708, -2.783],
        [side * (0.787 + 0.11 * i), 2.708, 2.783],
        0.014,
        brass
      );
    for (const z of [-2.639, -0.927, 0.927, 2.639]) {
      s.rod([side * 0.765, 2.698, z], [side * 1.222, 2.961, z], 0.019, oak);
      s.rod([side * 0.56, 2.87, z], [side * 1.218, 2.87, z], 0.016, brass);
    }
    // Each strap loops over a rail with a porcelain grip.
    s.rod([side * 0.565, 2.865, -3.958], [side * 0.565, 2.865, 3.958], 0.021, brass);
    for (let i = -4; i <= 4; i++) {
      if (i === 0 || Math.abs(i) === 3) continue;
      const z = i * 0.818;
      s.box(side * 0.565, 2.736, z, 0.023, 0.258, 0.04, 0xb79161, 0.005);
      s.ring(side * 0.565, 2.54, z, 0.072, 0.014, cream, 0, HALF + 0.08 * i);
      s.cyl(side * 0.565, 2.609, z, 0.03, 0.054, brass);
    }
    for (const j of [-1, 1]) {
      const z = j * (side < 0 ? 0.29 : 1.975);
      s.box(side * 0.996, 2.862, z, 0.328, 0.265, 0.639, side < 0 ? leather : spruce, 0.04);
      for (const d of [-1, 1]) s.box(side * 0.996, 2.869, z + 0.19 * d, 0.337, 0.27, 0.05, oak, 0.014);
      s.box(side * 0.82, 2.99, z, 0.054, 0.04, 0.175, trim, 0.014);
    }
    s.box(side * 0.714, 3.134, 0, 0.842, 0.115, 10.016, 0xe9bf83);
    s.box(side * 0.32, 3.083, 0, 0.067, 0.074, 10.035, walnut);
    s.box(side * 0.926, 3.08, 0, 0.061, 0.061, 10.035, oak);
  }
  for (const x of [-0.44, 0.44]) {
    s.rod([x, 3.088, -5], [x, 3.088, 5], 0.023, oak);
    for (let i = 0; i < 5; i++) s.box(x, 3.085, -4 + 2 * i, 0.421, 0.037, 0.754, 0xdebb86, 0.016);
  }
  s.box(0, 3.181, 0, 0.64, 0.097, 10.061, 0xffe6b2);
  for (const z of [-4, -2, 0, 2, 4]) {
    s.box(0, 3.022, z, 0.576, 0.062, 0.236, brass, 0.024);
    lum.box(0, 2.972, z, 0.509, 0.061, 0.182, 0xffedb6, 0.026);
  }
  for (const end of [-1, 1]) {
    const z = end * 4.889;
    s.box(0, 1.216, z, 2.344, 0.717, 0.226, walnut, 0.038);
    s.box(0, 1.59, z, 2.332, 0.057, 0.317, cedar, 0.022);
    s.box(0, 1.21, z - end * 0.126, 2.129, 0.51, 0.026, cedar, 0.013);
    for (let i = -7; i <= 7; i++) s.box(i * 0.132, 1.203, z - end * 0.141, 0.01, 0.439, 0.009, walnut);
    s.box(0, 2.99, z, 2.345, 0.252, 0.201, cedar, 0.034);
  }
}
function instruments(root, s, lum) {
  const wiper = new T.Group();
  wiper.position.set(-0.437, 1.68, 5.167);
  root.add(wiper);
  const blade = new Paint();
  blade.rod([0, 0, 0], [0.488, 0.055, 0.018], 0.014, midnight);
  blade.rod([0.19, 0.058, 0.026], [0.898, 0.058, 0.026], 0.017, coal);
  blade.finish(new T.MeshLambertMaterial({ vertexColors: true }), wiper, 'Rain wiper');
  s.box(0, 1.564, 4.722, 1.67, 0.128, 0.46, walnut, 0.054);
  s.box(0, 1.634, 4.722, 1.586, 0.031, 0.445, 0x425450, 0.014);
  for (const x of [-0.38, 0, 0.38]) {
    s.cyl(x, 1.694, 4.719, 0.15, 0.092, brass, -0.591, 0, 0, 24);
    s.cyl(x, 1.708, 4.708, 0.133, 0.089, midnight, -0.591, 0, 0, 24);
    s.cyl(x, 1.716, 4.701, 0.111, 0.092, cream, -0.591, 0, 0, 24);
    for (let k = -4; k <= 4; k++) {
      const a = k * 0.55;
      s.rod(
        [x + 0.08 * Math.sin(a), 1.76 + 0.044 * Math.cos(a), 4.673 + 0.067 * Math.cos(a)],
        [x + 0.093 * Math.sin(a), 1.76 + 0.052 * Math.cos(a), 4.673 + 0.078 * Math.cos(a)],
        0.004,
        midnight,
        5
      );
    }
  }
  const needles = [];
  for (const x of [-0.38, 0, 0.38]) {
    const pivot = new T.Group();
    pivot.position.set(x, 1.763, 4.67);
    pivot.rotation.x = -0.591;
    root.add(pivot);
    const p = new Paint();
    p.rod([0, 0, -0.012], [0, 0, 0.084], 0.006, red);
    p.cyl(0, 0, 0, 0.013, 0.014, coal);
    p.finish(new T.MeshBasicMaterial({ vertexColors: true }), pivot, 'Instrument hand');
    needles.push(pivot);
  }
  const lever = new T.Group();
  lever.position.set(0.646, 1.656, 4.704);
  root.add(lever);
  const p = new Paint();
  p.cyl(0, 0.08, 0, 0.019, 0.179, brass);
  p.cyl(0, 0.16, 0, 0.03, 0.116, leather, 0, 0, HALF);
  p.finish(new T.MeshLambertMaterial({ vertexColors: true }), lever, 'Controller');
  s.cyl(0.646, 1.648, 4.704, 0.094, 0.048, iron);
  for (let j = -1; j <= 1; j++) {
    s.cyl(-0.642, 1.657, 4.704 + j * 0.111, 0.046, 0.024, midnight);
    lum.cyl(-0.642, 1.681, 4.704 + j * 0.111, 0.03, 0.019, [0xc65a3d, 0xffc147, 0x6fd3b7][j + 1]);
  }
  return { needles, lever, wiper };
}
const passengers = [
  // Window, coat, hair, detail. First four are the regulars on every run.
  [-1, 0.455, 0x4287b4, 0x532b23, 0xffac34],
  [1, -2.275, 0xd98047, 0x392e2a, 0x327a75],
  [1, 1.365, 0x507e75, 0xb9b6ac, 0x9a3d39],
  [-1, -2.275, 0xe7ac4c, 0xd0b9a7, 0xfde4ae],
  [-1, 2.275, 0xac5049, 0x35272c, 0xffb565],
  [1, -0.455, 0x416086, 0x615250, 0x779c78],
  [-1, -0.455, 0x428f90, 0x29292d, 0xd5794c],
  [1, -1.365, 0xac5862, 0x30232a, 0xfeeebb],
  [-1, 1.365, 0x664d75, 0x393542, 0x80c3af],
  [1, 0.455, 0xecc47d, 0x60342a, 0x497c83],
  [-1, -1.365, 0x39725e, 0x483634, 0xdea760],
  [1, 2.275, 0x6167a1, 0x472a27, 0xd37155],
];
export function portrait({ body, face, eyes, index, height, skin, hair, scarf, girl, sleepy }) {
  const eye = 0x392529;
  face.orb(0, 0.016, -0.012, 0.211, 0.232, 0.194, hair, 0, 0, 0, 14);
  face.orb(0, -0.022, 0.042, 0.188, 0.187, 0.169, skin, 0, 0, 0, 16);
  face.orb(0, 0.116, 0.01, 0.213, 0.139, 0.196, hair, 0, 0, 0, 12);
  for (const k of [-1, 1]) {
    face.orb(k * 0.184, -0.041, 0.063, 0.029, 0.044, 0.022, skin);
    face.orb(k * 0.163, 0.051, 0.095, 0.039, girl ? 0.137 : 0.1, 0.054, hair, 0, 0, 0.121 * k);
    face.orb(k * 0.116, -0.079, 0.159, 0.033, 0.016, 0.009, 0xea8d77, 0, 0.64 * k, 0, 8);
    face.orb(k * 0.081, 0.03, 0.194, 0.036, 0.006, 0.005, hair, 0, 0.34 * k, k * 0.086, 8);
    if (sleepy) {
      face.tube(
        [
          [k * 0.05, -0.033, 0.202],
          [k * 0.08, -0.048, 0.191],
          [k * 0.116, -0.037, 0.173],
        ],
        0.006,
        eye,
        6
      );
    } else {
      eyes.orb(k * 0.078, -0.033, 0.193, 0.025, 0.038, 0.012, eye, 0, 0.38 * k, 0, 9);
      eyes.orb(k * 0.079, -0.043, 0.201, 0.018, 0.022, 0.006, 0x91502c, 0, 0.4 * k, 0, 7);
      eyes.orb(k * 0.076 - 0.004, -0.019, 0.206, 0.008, 0.01, 0.004, 0xfff9e8, 0, 0.4 * k, 0, 7);
      eyes.orb(k * 0.081, -0.004, 0.194, 0.026, 0.008, 0.006, eye, 0, 0.4 * k, 0, 7);
    }
    if (index === 3 || index === 5 || index === 10)
      face.ring(k * 0.079, -0.027, 0.204, 0.061, 0.005, brass, 0, k * 0.247);
  }
  if (index === 3 || index === 5 || index === 10)
    face.rod([-0.021, -0.022, 0.223], [0.021, -0.022, 0.223], 0.004, brass);
  face.tube(
    [
      [-0.029, -0.107, 0.194],
      [0, -0.116, 0.195],
      [0.029, -0.107, 0.194],
    ],
    0.0054,
    0x963f37,
    7
  );
  face.orb(0, -0.066, 0.207, 0.011, 0.009, 0.009, 0xefaa7d, 0, 0, 0, 7);
  for (let j = -2; j <= 2; j++) {
    const a = j * 0.058;
    face.orb(
      a,
      0.116 - 0.007 * Math.abs(j),
      0.181 - a * a * 2.03,
      0.043,
      0.078 + 0.008 * (j % 2),
      0.038,
      hair,
      0.18,
      j * 0.19,
      -0.345 + 0.07 * j,
      9
    );
  }
  if (index === 1) {
    // Mail carrier's satchel with leather flap and brass stud.
    body.rod([-0.13, height, 0.118], [0.17, 0.12, 0.168], 0.027, walnut);
    body.box(0.106, 0.168, 0.219, 0.243, 0.119, 0.089, leather, 0.021);
    body.box(0.106, 0.196, 0.261, 0.248, 0.086, 0.02, cedar, 0.01);
    body.orb(0.106, 0.176, 0.274, 0.017, 0.016, 0.009, gold, 0, 0, 0, 7);
  }
  if (index === 2) {
    for (const j of [-1, 1])
      face.orb(0.044 * j, -0.091, 0.196, 0.057, 0.019, 0.029, hair, 0, 0.126 * j, 0.21 * j, 8);
    face.cyl(0, 0.171, 0.004, 0.258, 0.025, 0xbc7c3c, 0, 0, 0, 20);
    face.orb(0, 0.214, 0, 0.188, 0.119, 0.199, 0xd89a4e);
    face.cyl(0, 0.206, 0, 0.212, 0.051, spruce, 0, 0, 0, 20);
    body.box(0, 0.17, 0.223, 0.292, 0.142, 0.146, oak, 0.024);
    for (const x of [-1, 0, 1])
      body.orb(x * 0.084, 0.256, 0.221, 0.041, 0.056, 0.046, 0xff9d2e, 0, 0, x * 0.33, 8);
  } else if (index === 3) {
    face.orb(0.014, 0.121, -0.164, 0.122, 0.119, 0.101, hair);
    body.cyl(0, 0.186, 0.226, 0.119, 0.126, 0xb96945, 0, 0, 0, 10, 0.74);
    for (let i = -1; i <= 1; i++) {
      body.orb(0.055 * i, 0.284, 0.226, 0.035, 0.094, 0.028, 0x558e56, 0, 0, i * -0.53, 8);
      body.orb(0.046 * i, 0.334, 0.238, 0.033, 0.029, 0.033, i == 0 ? cream : 0xf09c67, 0, 0, 0, 8);
    }
  } else if (girl || [4, 7].includes(index)) {
    for (const j of [-1, 1]) {
      face.orb(j * 0.159, -0.106, -0.101, 0.059, 0.145, 0.071, hair, 0.11, 0, j * 0.24);
      face.orb(j * 0.141, -0.027, -0.111, 0.066, 0.047, 0.076, red);
    }
    face.cyl(0, 0.174, 0.006, 0.284, 0.025, 0xf5c767, 0, 0, 0, 24);
    face.orb(0, 0.206, 0, 0.203, 0.135, 0.201, 0xf4bf59, 0, 0, 0, 16);
    face.cyl(0, 0.217, 0, 0.211, 0.051, red, 0, 0, 0, 32, 1.02);
    face.orb(0.195, 0.209, 0.078, 0.035, 0.035, 0.026, cream);
    face.orb(0.206, 0.213, 0.084, 0.017, 0.017, 0.024, gold);
  } else if (index % 3 === 1 || index === 5) {
    face.orb(0, 0.165, -0.023, 0.219, 0.13, 0.223, scarf, 0, 0, 0, 12);
    face.orb(0, 0.129, 0.153, 0.187, 0.022, 0.129, scarf, 0.058);
  } else if (index % 3 === 2) face.orb(0, 0.164, -0.18, 0.111, 0.124, 0.107, hair);
}
function rider(root, mat, index) {
  const [side, z, tint, hair, scarf] = passengers[index],
    girl = index === 0,
    sleepy = index === 2 || index === 9;
  const skin = [0xffc996, 0xd09166, 0xffc398, 0xf2a97c, 0xffd5b0][index % 5];
  const cabinSeat = new T.Group(),
    head = new T.Group(),
    arm = new T.Group();
  root.add(cabinSeat);
  cabinSeat.add(head);
  cabinSeat.add(arm);
  cabinSeat.position.set(side * 0.948, 1.334, z);
  cabinSeat.rotation.y = girl ? -0.72 : -side * HALF;
  const body = new Paint(),
    face = new Paint(),
    eyes = new Paint(),
    hand = new Paint();
  const height = girl ? 0.415 : 0.47 + (index % 3) * 0.038;
  const pants = [0x42364d, 0x344457, 0x614536][index % 3];
  body.orb(0, 0.044, 0.021, 0.197, 0.092, 0.173, pants);
  body.cyl(0, height * 0.51, 0.003, 0.161, height * 0.85, tint, 0, 0, 0, 12, 1.13);
  body.orb(0, height - 0.045, 0, 0.213, 0.093, 0.153, tint);
  body.cyl(0, height + 0.033, 0, 0.084, 0.142, skin);
  body.ring(0, height + 0.025, 0, 0.115, 0.038, scarf, HALF);
  body.rod([-0.062, height + 0.013, 0.122], [0.039, height - 0.126, 0.16], 0.028, scarf);
  body.rod([0.063, height + 0.013, 0.122], [0.039, height - 0.126, 0.16], 0.032, scarf);
  for (let i = 1; i <= 2; i++)
    body.orb(0, height * 0.18 + i * 0.073, 0.176, 0.016, 0.016, 0.011, pale, 0, 0, 0, 6);
  for (const k of [-1, 1]) {
    const x = k * 0.1;
    if (girl) {
      body.rod([x, 0.115, 0.075], [x, 0.068, -0.037], 0.086, tint);
      body.rod([x, 0.052, -0.049], [x, 0.044, -0.211], 0.064, cream);
      body.orb(x, 0.043, -0.213, 0.074, 0.067, 0.073, walnut);
    } else {
      body.rod([x, 0.073, 0.024], [x, 0.055, 0.375], 0.086, pants);
      body.orb(x, 0.04, 0.359, 0.087, 0.099, 0.098, pants, 0, 0, 0, 8);
      body.rod([x, 0.056, 0.359], [x, -0.341, 0.422], 0.076, pants);
      body.orb(x, -0.371, 0.462, 0.084, 0.072, 0.145, walnut);
      body.orb(x, -0.415, 0.466, 0.085, 0.033, 0.141, coal);
      body.orb(x, -0.47, 0.466, 0.101, 0.004, 0.157, 0x774324, 0, 0, 0, 8);
    }
    if (k === (girl ? -1 : 1)) {
      arm.position.set(girl ? -0.176 : k * 0.176, height - 0.038, 0);
      hand.rod([0, 0, 0], [k * 0.044, -0.189, 0.114], 0.07, tint);
      hand.orb(k * 0.044, -0.184, 0.114, 0.067, 0.071, 0.068, tint, 0, 0, 0, 8);
      hand.rod([k * 0.044, -0.189, 0.114], [0.002, -0.223, 0.259], 0.057, cream);
      hand.orb(-k * 0.005, -0.22, 0.284, 0.055, 0.061, 0.061, skin);
      hand.orb(-k * 0.04, -0.203, 0.266, 0.029, 0.043, 0.035, skin);
    } else {
      body.rod([k * 0.18, height - 0.032, 0], [k * 0.218, height - 0.25, 0.124], 0.071, tint);
      body.orb(k * 0.218, height - 0.25, 0.124, 0.068, 0.072, 0.065, tint, 0, 0, 0, 8);
      body.rod([k * 0.218, height - 0.25, 0.124], [k * 0.146, 0.173, 0.238], 0.059, tint);
      body.orb(k * 0.146, 0.17, 0.238, 0.056, 0.053, 0.062, skin);
    }
  }
  head.position.y = height + 0.224;
  portrait({ body, face, eyes, index, height, skin, hair, scarf, girl, sleepy });
  if (![0, 1, 4, 7].includes(index)) {
    body.add(hand, arm.position.x, arm.position.y, arm.position.z);
  } else hand.finish(mat, arm, 'Hand');
  body.finish(mat, cabinSeat, 'Traveller');
  face.finish(mat, head, 'Traveller head');
  const blink = !sleepy && eyes.finish(mat, head, 'Eyes');
  let lookOut = 0,
    last = NaN;
  return function pose({ time = 0, whale = false, door = 0, inside, eye: pos, passengers: n = 8 }) {
    const dt = Number.isFinite(last) ? Math.max(0, time - last) : 1;
    last = time;
    lookOut = T.MathUtils.damp(lookOut, whale ? 1 : 0, 6, dt);
    const p = cabinSeat.position;
    cabinSeat.visible =
      index < n && !(inside && pos && Math.hypot((pos.x ?? pos[0]) - p.x, (pos.z ?? pos[2]) - p.z) < 0.472);
    if (!cabinSeat.visible) return;
    const phase = time * 1.55 + index * 3.74;
    head.rotation.y = girl
      ? 0.626 + 0.145 * Math.sin(time * 0.64) - lookOut * 0.885
      : Math.cos(phase * 0.34) * 0.44;
    head.rotation.x = sleepy
      ? 0.276 + 0.112 * Math.sin(phase * 0.85)
      : girl && whale
        ? 0.117
        : Math.sin(phase) * 0.039 - 0.046;
    head.rotation.z = 0.047 * Math.cos(phase * 0.7);
    if (blink) {
      const cycle = (time + index * 2.18) % (3.28 + index * 0.113);
      blink.scale.y = 0.06 + 0.94 * Math.min(1, Math.abs(cycle - 0.092) * 12.5);
      blink.position.y = -(1 - blink.scale.y) * 0.034;
    }
    const wave = girl ? lookOut : [1, 4, 7].includes(index) ? door : 0;
    arm.rotation.x = -wave * ((girl ? 1.492 : 1.756) + 0.089 * Math.cos(time * 9.14));
    arm.rotation.z = (girl ? -1 : 1) * wave * (0.394 + 0.263 * Math.sin(time * 8.6));
    head.position.y = height + 0.224 + 0.005 * Math.cos(phase) + wave * 0.018;
  };
}

function decorate(group, mat, light, festival) {
  const s = new Paint(),
    shine = new Paint();
  for (const side of [-1, 1]) {
    const x = side * 1.433;
    for (let i = 0; i < 12; i++) {
      const z = (i - 5.5) * 0.714;
      const y = 3.207 - 0.078 * Math.cos(i * Math.PI);
      if (i > 0) s.rod([x, 3.207 + 0.078 * Math.cos(i * Math.PI), z - 0.714], [x, y, z], 0.012, walnut);
      if (!festival && i % 3 === 1) {
        s.cyl(x, 3.105, z, 0.075, 0.19, brass, 0, 0, 0, 8);
        shine.orb(x, 3.1, z, 0.098, 0.108, 0.098, 0xffaf49);
      }
      if (festival) {
        s.cyl(
          x,
          y - 0.131,
          z,
          0.013,
          0.254,
          i % 3 === 0 ? red : i % 3 === 1 ? cream : 0x4592ba,
          0,
          0,
          0,
          4,
          9
        );
      } else
        for (let j = -1; j <= 1; j++) {
          s.orb(x, y - 0.058, z + 0.12 * j, 0.057, 0.094, 0.041, j === 0 ? 0x73b674 : 0x467842, 0.42 * j);
        }
    }
    if (!festival)
      for (const z of [-2.156, -1.377, 1.377, 2.156]) {
        s.box(side * 1.406, 1.494, z, 0.178, 0.196, 0.645, cedar, 0.032);
        s.box(side * 1.417, 1.514, z, 0.181, 0.031, 0.658, oak);
        for (let i = -2; i <= 2; i++) {
          s.orb(side * 1.42, 1.602, z + 0.114 * i, 0.087, 0.137 + 0.024 * (i % 2), 0.072, 0x518755, 0.28 * i);
          s.orb(
            side * 1.46,
            1.68,
            z + 0.115 * i,
            0.059,
            0.064,
            0.057,
            [cream, 0xf27a50, 0xffcb44][(i + 2) % 3]
          );
        }
      }
  }
  if (festival) {
    for (const k of [-1, 1])
      for (const j of [-1, 1]) {
        s.cyl(k * 0.948, 3.301, j * 5.115, 0.067, 0.102, brass, 0, 0, 0, 12);
        shine.orb(k * 0.948, 3.384, j * 5.115, 0.066, 0.083, 0.066, 0x79fff6);
      }
  } else {
    s.box(0.02, 3.881, -2.89, 0.868, 0.37, 1.3, leather, 0.064);
    for (const i of [-1, 1]) s.box(0.02, 3.89, -2.89 + i * 0.381, 0.884, 0.375, 0.066, trim, 0.015);
  }
  s.finish(mat, group, 'Travel kit');
  shine.finish(light, group, 'Festival lamps');
}

export function makeTram() {
  const root = new T.Group();
  root.name = 'Cloudline No. 07';
  const trimLight = localLight(0.19),
    warm = localLight(0.73),
    bodyLight = localLight(0.21);
  const lamps = new T.MeshBasicMaterial({ vertexColors: true });
  const glass = new T.MeshPhongMaterial({
    color: 0xa3e0de,
    opacity: 0.21,
    transparent: true,
    depthWrite: false,
    shininess: 95,
    specular: 0xd9fbff,
  });
  const shell = new Paint(),
    paint = new Paint(),
    pane = new Paint(),
    lum = new Paint(),
    inside = new Paint();
  buildShell(shell, paint, pane, lum);
  buildRoof(shell);
  cabin(inside, lum);
  const controls = instruments(root, inside, lum);
  // A grazing-angle gleam for the glazing, while the near windows stay clear.
  const rainState = { value: new T.Vector3() };
  glass.onBeforeCompile = (shader) => {
    shader.uniforms.weatherGlass = rainState;
    shader.vertexShader =
      'varying vec3 panePos;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\npanePos=position;');
    shader.fragmentShader =
      `varying vec3 panePos;
    uniform vec3 weatherGlass;
    // A bead starts slowly, then gathers speed and leaves a faint trail.
    vec2 beads(vec2 uv,float clock){
      vec2 ij=floor(uv);
      float seed=fract(sin(dot(ij,vec2(123.31,73.97)))*1837.7);
      float t=fract(clock*(.15+.36*seed)+seed*5.23);
      vec2 v=fract(uv)-vec2(.18+.62*seed, .9-.76*t*t);
      v.x+=.022*sin(11.*v.y+seed*35.);
      v*=1.07+.67*fract(13.*seed);
      float d=length(v*vec2(1.,1.36));
      float fade=smoothstep(.0,.17,t)*(1.-smoothstep(.84,1.,t));
      float rim=1.-smoothstep(.017,.053,abs(d-.067));
      float gleam=1.-smoothstep(.009,.04,length(v-vec2(.022,-.032)));
      float streak=(1.-smoothstep(.0,.042,abs(v.x)))*smoothstep(.03,.08,v.y)*(1.-smoothstep(.12,.4,v.y));
      return vec2(rim*.21+gleam*.83+streak*.19,1.-smoothstep(.044,.12,d))*fade;
    }
    ` + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
   vec3 look=normalize(vViewPosition);
   vec3 refl=inverseTransformDirection(reflect(-look,normal),viewMatrix);
   float sheen=1.-smoothstep(.03,.062,abs(fract((refl.x+refl.z*.5)*1.2+.4*refl.y)-.5));
   float edge=pow(1.-clamp(dot(normal,look),0.,1.),2.);
   outgoingLight+=vec3(.68,.79,.88)*(edge*.61+.47*sheen);
   diffuseColor.a*=.69+.74*edge+.29*sheen;
   if(weatherGlass.y>.01){
     bool front=abs(panePos.z)>5.;
     vec2 coord=vec2(front?panePos.x:panePos.z,panePos.y);
     if(!front)coord.x-=coord.y*.014*weatherGlass.z;
     vec2 wet=beads(coord*vec2(14.,5.6),weatherGlass.x)+.54*beads(coord*vec2(27.,12.4)+1.56,weatherGlass.x*.53);
     wet*=weatherGlass.y*(front?.47:1.);
     outgoingLight=mix(outgoingLight,vec3(.15,.26,.33),clamp(wet.y,0.,1.)) + vec3(.68,.84,.91)*wet.x;
     diffuseColor.a=min(.86,diffuseColor.a+.73*wet.x+.22*wet.y);
   }
   #include <opaque_fragment>
  `
    );
  };
  const body = shell.finish(trimLight.mat, root, 'Cloudline No.07', true);
  const enamel = paint.finish(bodyLight.mat, root, 'Sea enamel', true);
  const panes = pane.finish(glass, root, 'Window panes');
  inside.finish(warm.mat, root, 'Wood, brass and porcelain');
  const bulbs = lum.finish(lamps, root, 'Headlights and cabin lamps');
  const doors = makeDoors(root, trimLight.mat, glass);
  const destination = fixtures(root);
  const regulars = passengers.map((_, i) => rider(root, warm.mat, i));
  const kits = [null, new T.Group(), new T.Group()];
  root.add(...kits.slice(1));
  decorate(kits[1], trimLight.mat, lamps, false);
  decorate(kits[2], trimLight.mat, lamps, true);
  let previousSign = '',
    previousKit = null;
  const glow = document.createElement('canvas');
  glow.width = glow.height = 96;
  const c = glow.getContext('2d'),
    g = c.createRadialGradient(48, 48, 1, 48, 48, 48);
  for (const [a, b] of [
    [0, 1],
    [0.16, 0.81],
    [0.35, 0.29],
    [0.58, 0.09],
    [1, 0],
  ])
    g.addColorStop(a, 'rgba(255,221,145,' + b + ')');
  c.fillStyle = g;
  c.fillRect(0, 0, 96, 96);
  const glowMat = new T.SpriteMaterial({
    map: new T.CanvasTexture(glow),
    blending: T.AdditiveBlending,
    depthWrite: false,
    transparent: true,
  });
  for (const x of [-0.818, 0.818]) {
    const sprite = new T.Sprite(glowMat);
    sprite.position.set(x, 1.206, 5.362);
    sprite.scale.setScalar(1.1);
    root.add(sprite);
  }
  function update(state) {
    const {
      time = 0,
      night = 0,
      door = 0,
      speed = 0,
      kit = 0,
      next = '芒果湾',
      tunnel = 0,
      inside = false,
    } = state;
    const bright = Math.max(night, tunnel),
      angle = T.MathUtils.clamp(speed / 16, 0, 1);
    trimLight.update(bright);
    warm.update(bright);
    bodyLight.update(bright);
    rainState.value.set(time, (state.rain || 0) * (1 - tunnel), speed);
    glass.opacity = inside ? 0.052 : 0.182 + bright * 0.056;
    glowMat.opacity = (inside ? 0 : 0.226) + bright * 0.63;
    for (const d of doors) {
      d.leaf.position.z = d.z + d.k * 0.593 * door;
      d.leaf.position.x = 1.36 + Math.min(1, door * 7) * 0.074;
    }
    for (const r of regulars) r(state);
    controls.needles.forEach(
      (p, i) =>
        (p.rotation.y =
          (i === 1 ? angle : 0.29 + angle * 0.33 + Math.sin(time * 4 + i) * 0.026) * 4.28 - 2.14)
    );
    controls.wiper.rotation.z = state.rain ? 0.71 * (1 + Math.sin(time * 3.96)) : 0;
    controls.lever.rotation.x = 0.295 - angle * 0.587;
    if (previousSign !== next) {
      destination(next);
      previousSign = next;
    }
    if (previousKit !== kit) {
      bodyLight.mat.color.set(kit === 2 ? 0x99a6ff : 0xffffff);
      kits[1].visible = kit === 1;
      kits[2].visible = kit === 2;
      previousKit = kit;
    }
  }
  update({ time: 0, passengers: 8 });
  function reflect(include) {
    include(body);
    include(enamel);
    include(panes, 'window');
    include(bulbs, 'bulb');
    for (const { leaf } of doors)
      for (const piece of leaf.children) include(piece, piece.material === glass ? 'window' : 'solid');
  }
  return { root, update, reflect };
}

// Two doors serve separate queues. Every stop uses the same seven travellers,
// placed in that platform's rail frame. Off-screen stations cost no draw calls.
export function makeBoarding(scene) {
  const platform = new T.Group();
  platform.name = 'Platform passengers';
  scene.add(platform);
  const carriages = stops.map((s) => frame(s.s));
  const mat = localLight(0.21);
  mat.update(0.18);
  const temporary = new T.Group();
  function instances(paint, name, n, material = mat.mat) {
    const temp = paint.finish(material, temporary, name);
    const m = new T.InstancedMesh(temp.geometry, material, n);
    m.name = name;
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    // Moving instances share the platform's coarse distance cull.
    m.frustumCulled = false;
    platform.add(m);
    return m;
  }
  const leg = new Paint(),
    arm = new Paint(),
    shade = new Paint();
  leg.cyl(0, -0.254, 0, 0.078, 0.501, 0x38435a, 0, 0, 0, 8, 0.8);
  leg.orb(0, -0.509, 0.037, 0.076, 0.067, 0.124, walnut, 0, 0, 0, 8);
  leg.orb(0, -0.546, 0.036, 0.079, 0.028, 0.128, midnight, 0, 0, 0, 8);
  arm.cyl(0, -0.149, 0, 0.066, 0.304, cream, 0, 0, 0, 8, 0.75);
  arm.orb(0, -0.333, 0.009, 0.052, 0.068, 0.054, 0xf1af89, 0, 0, 0, 8);
  shade.orb(0, 0, 0, 0.246, 0.003, 0.159, 0x50362a);
  const feet = instances(leg, 'Walking feet', 14);
  const sleeves = instances(arm, 'Swinging sleeves', 14);
  const shadows = instances(
    shade,
    'Soft shadows',
    7,
    new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.39, depthWrite: false })
  );
  const actors = [4, 6, 8, 10, 5, 7, 11].map((index, i) => {
    const [, , tint, hair, scarf] = passengers[index],
      height = 0.427 + (i % 3) * 0.035;
    const body = new Paint(),
      face = new Paint(),
      skin = [0xf9c395, 0xe7a275, 0xfbcfad][i % 3];
    body.orb(0, 0.013, 0, 0.188, 0.085, 0.147, 0x38435a, 0, 0, 0, 8);
    body.cyl(0, height * 0.476, 0, 0.159, height * 0.95, tint, 0, 0, 0, 10, 1.18);
    body.orb(0, height - 0.039, 0, 0.209, 0.071, 0.144, tint);
    body.cyl(0, height + 0.035, 0, 0.067, 0.121, skin);
    body.ring(0, height + 0.004, 0, 0.117, 0.034, scarf, HALF);
    body.rod([-0.094, height, 0.079], [0.048, height - 0.167, 0.159], 0.029, scarf);
    body.rod([0.084, height, 0.103], [0.049, height - 0.164, 0.161], 0.025, scarf);
    body.box(0, 0.181, -0.16, 0.268, 0.301, 0.156, i % 2 ? spruce : leather, 0.047);
    body.box(0, 0.217, -0.229, 0.235, 0.115, 0.057, oak, 0.018);
    for (const k of [-1, 1]) {
      body.box(k * 0.102, 0.172, -0.254, 0.03, 0.222, 0.021, brass);
      body.orb(0.176 * k, height - 0.068, 0, 0.07, 0.095, 0.068, tint, 0, 0, 0, 8);
    }
    portrait({ body, face, eyes: face, index, height, skin, hair, scarf, girl: false, sleepy: false });
    body.add(face, 0, height + 0.21, 0);
    const mesh = body.finish(mat.mat, platform, 'Boarding ' + (i + 1));
    const size = [0.965, 1.035, 0.939, 0.976, 0.959, 1.039, 1.013][i];
    mesh.scale.setScalar(size);
    return { mesh, height, size };
  });
  const mat4 = new T.Matrix4(),
    loc = V(0, 0, 0),
    rot = new T.Quaternion(),
    euler = new T.Euler();
  const joint = (obj, i, x, y, z, angle, yaw, scale) => {
    loc.set(x, y, z);
    rot.setFromEuler(euler.set(angle, yaw, 0, 'YXZ'));
    obj.setMatrixAt(i, mat4.compose(loc, rot, scale));
  };
  // The stride follows distance walked, so pausing doesn't leave a shuffling crowd.
  let station = -1,
    finalDwell = 4.25,
    departing = -1,
    closingTime = 0;
  return function updateBoarding({ car, time = 0 }) {
    const dock = car.stage === 'dock',
      closed = car.stage === 'closing',
      past = mod(car.s - stops[car.origin].s, lineLength);
    const previous = !dock && !closed && past < 36;
    const visible = previous || dock || closed || remaining(car) < 88;
    platform.visible = visible;
    if (!visible) return;
    const id = previous ? car.origin : car.next;
    if (id !== station) {
      platform.position.copy(carriages[id].p);
      platform.quaternion.copy(carriages[id].q);
      station = id;
    }
    if (dock) finalDwell = Math.max(4.25, car.dwell);
    if (closed) {
      departing = id;
      closingTime = time - car.dwell;
    }
    if (car.stage === 'ready' || (!previous && !closed)) departing = -1;
    const t = dock ? car.dwell : closed || departing === id ? finalDwell + time - closingTime : 0;
    let n = 0;
    for (const [i, { mesh, height, size }] of actors.entries()) {
      const entering = i < 4,
        k = i % 2 ? 1 : -1;
      const z0 = 3.48 * k;
      let x,
        z,
        yaw,
        distance = 0,
        swing = 0;
      if (previous && departing !== id) {
        mesh.visible = i < 3;
        if (!mesh.visible) continue;
        x = 2.52 + i * 0.312;
        z = i === 2 ? 5.76 : z0 - (i ? 1 : 0);
        yaw = -HALF + 0.13 * Math.sin(time * 1.3 + i);
      } else if (entering) {
        const row = i >> 1,
          begin = 1.899 + 0.421 * row,
          duration = 1.367 + 0.304 * row;
        const f = clamp((t - begin) / duration);
        mesh.visible = f < 1;
        if (!mesh.visible) continue;
        const align = smooth(f / 0.315),
          cross = smooth((f - 0.179) / 0.821);
        x = 2.433 + row * 0.651 - (2.246 + row * 0.651) * cross;
        z = z0 - k * ((1 - align) * (0.844 + row * 0.489) + smooth((f - 0.778) / 0.222) * 0.398);
        yaw = -HALF + k * 0.91 * (1 - align) - k * 0.94 * smooth((f - 0.748) / 0.252);
        distance = align * 0.73 + cross * (2.13 + row * 0.65);
        swing = smooth(f * 8) * smooth((1 - f) * 7);
      } else {
        const elapsed = t - [0.69, 0.947, 1.418][i - 4];
        mesh.visible = elapsed >= 0;
        if (!mesh.visible) continue;
        const stopAt = i === 6 ? 8.55 : 9.84;
        const distanceOut = Math.min(stopAt, elapsed * 1.705),
          bend = smooth((distanceOut - 1.643) / 0.728);
        x = 0.441 + Math.min(distanceOut, 2.088) + Math.min(1, Math.max(0, distanceOut - 1.75)) * 0.18;
        z = z0 + k * Math.max(0, distanceOut - 1.761);
        yaw = HALF - k * HALF * bend;
        distance = distanceOut;
        swing = smooth(elapsed * 7) * smooth((stopAt - distance) * 5);
      }
      const cycle = distance * 6.54,
        step = Math.sin(cycle) * swing;
      const y =
        0.874 + 0.573 * size + 0.017 * swing * Math.sin(cycle * 2) + 0.004 * Math.sin(time * 1.66 + i);
      mesh.position.set(x, y, z);
      mesh.rotation.set(0.028 * swing, yaw + 0.051 * step, 0.014 * step, 'YXZ');
      joint(shadows, n, x, 0.879, z, 0, yaw, mesh.scale);
      for (let j = 0; j < 2; j++) {
        const side = (2 * j - 1) * size;
        joint(
          feet,
          n * 2 + j,
          x + 0.083 * side * Math.cos(yaw),
          y,
          z - 0.083 * side * Math.sin(yaw),
          side * step * 0.421,
          yaw,
          mesh.scale
        );
        joint(
          sleeves,
          n * 2 + j,
          x + 0.191 * side * Math.cos(yaw),
          y + (height - 0.053) * size,
          z - 0.191 * side * Math.sin(yaw),
          -side * step * 0.604 - 0.111,
          yaw,
          mesh.scale
        );
      }
      n++;
    }
    shadows.count = n;
    feet.count = sleeves.count = n * 2;
    for (const m of [shadows, feet, sleeves]) m.instanceMatrix.needsUpdate = true;
  };
}
