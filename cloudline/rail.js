import * as T from 'three';
import { V, frame, at, length, stops, tunnelStart, tunnelEnd, random, clamp, mix, smooth } from './line.js';
const TAU = Math.PI * 2,
  rand = random(5042),
  R = (a, b) => mix(a, b, rand()),
  pick = (a) => a[Math.floor(rand() * a.length)];
const up = V(0, 1, 0),
  unit = new T.BoxGeometry(),
  peg = new T.CylinderGeometry(1, 1, 1, 8),
  stone = new T.DodecahedronGeometry(1),
  cone = new T.ConeGeometry(1, 1, 7);
const base = new T.MeshLambertMaterial({ vertexColors: true }),
  plain = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide });
// Merge the fixed parts of each span by colour. Every frame only the visible
// sectors need to be drawn, including the wire and timber sleepers.
export class Parts {
  pos = [];
  norm = [];
  col = [];
  idx = [];
  geom(g, c, p, sz, q) {
    const j = this.pos.length / 3,
      color = new T.Color(c),
      { position, normal } = g.attributes;
    const vec = V(),
      n = V(),
      mat = new T.Matrix4().compose(p, q || new T.Quaternion(), sz);
    const rot = new T.Matrix3().getNormalMatrix(mat);
    for (let i = 0; i < position.count; i++) {
      vec.fromBufferAttribute(position, i).applyMatrix4(mat);
      n.fromBufferAttribute(normal, i).applyNormalMatrix(rot);
      this.pos.push(vec.x, vec.y, vec.z);
      this.norm.push(n.x, n.y, n.z);
      this.col.push(color.r, color.g, color.b);
    }
    if (g.index) {
      for (let i = 0; i < g.index.count; i++) this.idx.push(j + g.index.getX(i));
    } else for (let i = 0; i < position.count; i++) this.idx.push(j + i);
  }
  box(p, w, h, d, c, q) {
    this.geom(unit, c, p, V(w, h, d), q);
  }
  rod(a, b, r, c, g = peg) {
    const v = b.clone().sub(a),
      l = v.length();
    this.geom(
      g,
      c,
      a.clone().lerp(b, 0.5),
      V(r, l, r),
      new T.Quaternion().setFromUnitVectors(up, v.normalize())
    );
  }
  bar(a, b, w, c) {
    const v = b.clone().sub(a),
      l = v.length();
    this.box(a.clone().lerp(b, 0.5), w, l, w, c, new T.Quaternion().setFromUnitVectors(up, v.normalize()));
  }
  rock(p, x, y, z, c) {
    this.geom(
      stone,
      c,
      p,
      V(x, y, z),
      new T.Quaternion().setFromEuler(new T.Euler(R(-0.23, 0.23), R(0, 6), R(-0.22, 0.22)))
    );
  }
  add(parent, material = base) {
    const g = new T.BufferGeometry();
    for (const [key, a] of [
      ['position', this.pos],
      ['normal', this.norm],
      ['color', this.col],
    ])
      g.setAttribute(key, new T.Float32BufferAttribute(a, 3));
    g.setIndex(this.idx);
    const mesh = new T.Mesh(g, material);
    parent.add(mesh);
    return mesh;
  }
}
function buildBridge(scene) {
  const step = length / Math.round(length / 0.86),
    n = Math.round(length / step);
  const wood = ['#725145', '#8a6046', '#9a7051', '#96634b'],
    red = '#ad543e',
    green = '#336569',
    dark = '#34494b';
  let g = new Parts();
  for (let i = 0; i < n; i++) {
    const a = frame(i * step);
    g.box(a.local(0, -0.204), 2.9, 0.145, 0.26, pick(wood), a.q);
    if (i % 3 === 0) {
      const seg = Math.min(3, n - i) * step,
        j = frame(i * step + seg / 2);
      const block = (x, y, w, h, c) => g.box(j.local(x, y), w, h, seg + 0.035, c, j.q);
      block(0, -0.38, 2.93, 0.24, '#526264');
      for (const side of [-1, 1]) {
        block(0.78 * side, -0.075, 0.137, 0.16, '#514441');
        block(0.78 * side, -0.002, 0.104, 0.022, '#f3debd');
        block(1.38 * side, -0.68, 0.25, 0.6, green);
        block(1.38 * side, -1, 0.32, 0.095, '#244a50');
        block(1.48 * side, -0.42, 0.11, 0.1, '#d9c3a0');
      }
      block(0, 5.15, 0.022, 0.027, '#48453c');
      block(0.02, 5.87, 0.023, 0.021, '#48453c');
    }
    if (i % 24 === 8) {
      const y0 = -a.p.y - 1.3;
      g.box(a.local(0, -1.1), 3.8, 0.54, 1.8, '#c3b9a0', a.q);
      for (const d of [-1, 1]) {
        g.rod(a.local(d * 1.3, -1.3), a.local(d * 1.3, y0), 0.41, '#b59a80');
        g.rod(a.local(d * 1.3, y0 + 2), a.local(d * 1.3, y0), 0.66, '#73665b');
        g.bar(a.local(d * 1.3, -1.38), a.local(-d * 1.3, -5.7), 0.18, d === 1 ? red : '#894739');
        for (const k of [-1, 1]) g.bar(a.local(d * 1.32, -1.02, k * 4), a.local(d * 1.32, -4), 0.17, green);
      }
      if (i * step < tunnelStart - 2 || i * step > tunnelEnd + 2) {
        const atStop = stops.some((st) => Math.abs(st.s - i * step) < 15 || Math.abs(length - i * step) < 15);
        if (!atStop) {
          const x = 1.82;
          g.bar(a.local(x, -0.9), a.local(x, 6.34), 0.13, green);
          g.bar(a.local(x, 6.06), a.local(-0.45 * Math.sign(x), 6.06), 0.105, green);
          g.bar(a.local(x, 5.25), a.local(x * 0.4, 6.03), 0.074, green);
          g.bar(a.local(0, 6.05), a.local(0, 5.12), 0.04, dark);
          g.box(a.local(x, 1.1), 0.17, 0.44, 0.16, '#ffcb62', a.q);
          g.box(a.local(x * 0.96, -0.6), 0.56, 0.46, 0.52, dark, a.q);
        }
      }
    }
    if (i % 12 === 4) g.bar(a.local(0, 5.15), a.local(0, 5.88), 0.018, '#4b4842');
    if (i % 108 === 107 || i === n - 1) {
      g.add(scene);
      g = new Parts();
    }
  }
}
function tunnel(scene) {
  const rock = new Parts(),
    g = new Parts(),
    bulbs = new Parts();
  const green = ['#447663', '#50894f', '#648f54', '#7c9e54', '#547e46', '#9aaa5e'];
  const stones = ['#746e69', '#aa9383', '#6e7068', '#98817a', '#84786a'];
  for (let i = 0; i < 17; i++) {
    const a = frame(mix(tunnelStart + 4, tunnelEnd - 4, i / 16));
    for (const k of [-1, 1]) {
      const rad = R(5, 10),
        x = k * (rad + 4.9);
      rock.rock(a.local(x, -a.p.y * 0.3), rad, a.p.y + R(3, 8), 7, pick(stones));
      for (let j = 0; j < 13; j++) {
        rock.rock(a.local(x + R(-4, 4), R(8, 14), R(-3, 3)), R(1.6, 5), R(2, 5), R(1.7, 5), pick(green));
      }
    }
    rock.rock(a.local(0, 14), 9, 5.5, 5, pick(stones));
    rock.rock(a.local(R(-4, 4), 19), 6, 4, 5, pick(green));
  }
  for (let i = 0; i < 28; i++) {
    const s = mix(tunnelStart, tunnelEnd, (i + 0.5) / 28),
      a = frame(s);
    const rib = i % 4 === 0 || i === 27;
    const p = rib ? '#554e4a' : '#282833';
    for (let k = -1; k <= 1; k += 2) {
      g.box(a.local(3.44 * k, 1), rib ? 0.67 : 0.45, 4.9, 1.72, p, a.q);
      if (rib) bulbs.box(a.local(3.07 * k, 2.5), 0.11, 0.18, 0.86, '#ffd593', a.q);
    }
    g.box(a.local(0, -0.6), 7, 0.31, 1.65, p, a.q);
    for (let j = 0; j < 14; j++) {
      const ang = ((j + 0.5) * Math.PI) / 14;
      g.box(
        a.local(3.44 * Math.cos(ang), 3.39 + 3.44 * Math.sin(ang)),
        rib ? 0.72 : 0.48,
        0.91,
        1.74,
        p,
        a.q.clone().multiply(new T.Quaternion().setFromAxisAngle(V(0, 0, 1), ang))
      );
    }
  }
  for (const s of [tunnelStart, tunnelEnd]) {
    const a = frame(s);
    for (const k of [-1, 1]) {
      g.box(a.local(5.6 * k, 2.9), 4.85, 11, 1.55, '#795f50', a.q);
      for (let i = 0; i < 6; i++) g.box(a.local(3.44 * k, i * 0.64), 0.89, 0.61, 2.1, '#ba9b78', a.q);
    }
    for (let j = 0; j < 18; j++) {
      const ang = ((j + 0.5) * Math.PI) / 18;
      g.box(
        a.local(3.53 * Math.cos(ang), 3.39 + 3.53 * Math.sin(ang)),
        1,
        0.636,
        2.15,
        j % 2 ? '#bea787' : '#b1977d',
        a.q.clone().multiply(new T.Quaternion().setFromAxisAngle(V(0, 0, 1), ang))
      );
    }
    g.box(a.local(0, 7.87), 12, 1.74, 1.65, '#807365', a.q);
    g.box(a.local(0, 8.75), 16, 0.45, 2.1, '#bda279', a.q);
  }
  rock.add(scene);
  g.add(scene);
  bulbs.add(scene, plain);
}
function coast(scene) {
  for (let j = 0; j < 22; j++) {
    const g = new Parts(),
      a = (j * TAU) / 22,
      r = R(356, 540);
    const x = r * Math.sin(a),
      z = r * Math.cos(a),
      h = R(12, 56);
    for (let i = 0; i < 13; i++) {
      const dx = R(-70, 70),
        dz = R(-54, 54),
        y = h * (0.96 - Math.abs(dx) / 107);
      g.rock(
        V(x + dx, -4, z + dz),
        R(22, 62),
        y,
        R(24, 55),
        pick(['#477977', '#56786a', '#708970', '#749679'])
      );
      if (i % 2 === 0) g.rock(V(x + dx, 0, z + dz), 44, y * 0.43, 43, '#679069');
    }
    g.add(scene);
  }
  for (let i = 0; i < 15; i++) {
    const g = new Parts(),
      s = (i / 15) * length;
    const p = frame(s).local(i % 3 === 1 ? R(83, 119) : -R(61, 125), 0);
    const size = R(0.52, 1.55);
    p.y = 0;
    g.rock(p, 15 * size, 4 * size, 19 * size, '#afa18b');
    g.rock(p, 13 * size, 6 * size, 17 * size, '#738d55');
    for (let j = 0; j < 34; j++) {
      let x = R(-11, 11) * size,
        z = R(-13, 13) * size,
        y = 6 * size * Math.sqrt(Math.max(0, 1 - (x * x + z * z) / (size * size * 200)));
      const q = V(p.x + x, y, p.z + z);
      if (!y || j % 13 === 0) g.rock(q, 4, 3, 6, '#8a8d82');
      else if (j % 6 !== 0) g.rock(q, 2, R(2, 6), 2, pick(['#3e7662', '#58824b', '#81a357']));
      else {
        g.box(q, 3.8, 5, 4.8, '#ffedcc');
        g.geom(cone, '#c67047', q.clone().add(V(0, 3.2)), V(4, 2.5, 4));
      }
    }
    g.add(scene);
  }
}
function sailingBoat(scene, i) {
  const group = new T.Group(),
    hull = new Parts();
  hull.rock(V(0, 0.33, 0), 1.05, 0.84, 3.6, i % 2 ? '#c04b30' : '#faf3bc');
  hull.box(V(0, 0.91, 0), 1.64, 0.18, 5.03, '#ece3cb');
  if (i % 3 === 1) {
    hull.box(V(0, 1.58, 1), 1.59, 1.17, 1.96, '#ffedd2');
    hull.box(V(0, 1.9, 1), 1.63, 0.43, 2.02, '#244452');
    hull.box(V(0, 2.28, 1), 1.83, 0.24, 2.19, '#23727b');
    hull.rod(V(0, 2.32, 1), V(0, 4.16, 1), 0.047, '#49463d');
    hull.box(V(0.36, 3.91, 1), 0.71, 0.37, 0.031, '#d3522b');
    for (const x of [-0.74, 0.74]) {
      hull.rod(V(x, 1, -0.44), V(x, 3.3, -1.46), 0.049, '#46453e');
      hull.rod(V(x, 3.3, -1.46), V(x, 1, -2.26), 0.017, '#514238');
      hull.box(V(x, 1.19, -1.22), 0.32, 0.31, 1.16, '#286963');
    }
    hull.rod(V(-0.79, 3.3, -1.46), V(0.79, 3.3, -1.46), 0.042, '#bb5530');
    for (let j = 0; j < 4; j++)
      hull.box(V(0, 1.15, -0.7 - j * 0.43), 0.79, 0.35, 0.4, j % 2 ? '#de8c31' : '#ffedbb');
  } else {
    hull.rod(V(0, 1, 0), V(0, 8, 0), 0.067, '#65503e');
    const sail = new T.BufferGeometry();
    sail.setAttribute(
      'position',
      new T.Float32BufferAttribute(
        [0, 1.52, 0, 0, 7.96, 0, 0, 1.55, -3.11, 0, 1.49, 0.3, 0, 7.32, 0.2, 0, 1.37, 2.58],
        3
      )
    );
    sail.computeVertexNormals();
    group.add(
      new T.Mesh(
        sail,
        new T.MeshLambertMaterial({ color: i % 3 === 0 ? '#ffd4a0' : '#fff9e7', side: T.DoubleSide })
      )
    );
  }
  hull.add(group);
  scene.add(group);
  const p = frame((length * (i + 0.25)) / 11).local(-R(29, 117), 0),
    yaw = R(-2, 2);
  return (t) => {
    group.position.set(
      p.x + Math.cos(t * 0.036 + i) * 16,
      0.07 + Math.sin(t * 1.8 + i) * 0.1,
      p.z + Math.sin(t * 0.042 + i) * 14
    );
    group.rotation.set(0.025 * Math.cos(t), yaw + Math.sin(t * 0.045) * 0.3, 0.13 * Math.sin(t * 1.5 + i));
  };
}
function birds(scene) {
  const geometry = new T.BufferGeometry(),
    m = new T.MeshBasicMaterial({ color: '#fff8de', side: T.DoubleSide });
  const p = new T.BufferAttribute(new Float32Array(18 * 6 * 3 * 3), 3);
  geometry.setAttribute('position', p);
  const mesh = new T.Mesh(geometry, m);
  mesh.frustumCulled = false;
  scene.add(mesh);
  return (time, s, eye) => {
    let j = 0;
    for (let i = 0; i < 18; i++) {
      const u = (Math.floor(i / 6) * length) / 3 + 41 + time * 5.1,
        a = frame(u + 6 * (i % 6));
      const v = a.local(
        -18 - (i % 3) * 2 + Math.sin(time * 0.67 + i) * 3,
        9 + Math.cos(i * 3 + time) * 2 + (i % 3),
        0
      );
      const size = eye ? smooth((eye.distanceTo(v) - 4) / 11) : 1;
      for (const dir of [-1, 1]) {
        const w = Math.sin(time * 5 + i) * 0.57;
        const x = v.x,
          z = v.z,
          y = v.y;
        const h = [x + dir * 0.52, y + 0.2 + w * 0.31, z],
          k = [x + dir * 0.6, y + 0.16 + w * 0.3, z - 0.19],
          b = [x, y - 0.06, z + 0.21];
        for (const vert of [b, h, k, b, k, [x, y, z - 0.36], h, k, [x + dir * 1.14, y + w, z - 0.22]])
          p.setXYZ(j++, x + (vert[0] - x) * size, y + (vert[1] - y) * size, z + (vert[2] - z) * size);
      }
    }
    p.needsUpdate = true;
  };
}
export function makeRail(scene) {
  buildBridge(scene);
  tunnel(scene);
  coast(scene);
  const ships = Array.from({ length: 11 }, (_, i) => sailingBoat(scene, i)),
    flock = birds(scene);
  return (t, s, eye) => {
    flock(t, s, eye);
    for (const ship of ships) ship(t);
  };
}
