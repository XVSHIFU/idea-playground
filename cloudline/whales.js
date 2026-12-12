import * as T from 'three';
import { V, frame, stops, tunnelEnd } from './line.js';

const TAU = Math.PI * 2;
const sat = (x) => Math.max(0, Math.min(1, x));

// Loft the body along the swimming axis (+Z). Each flipper and fluke has
// a curved leading edge, a thinner trailing edge and an elliptical section.
function cetacean(white) {
  const positions = [],
    colors = [],
    indices = [];
  const back = new T.Color(white ? 0xf2fbfa : 0x226688);
  const side = new T.Color(white ? 0xfff9e5 : 0x77c1cf);
  const belly = new T.Color(white ? 0xb4cdd5 : 0xfffae9);
  const edge = new T.Color(white ? 0xb1d7de : 0x295171);
  const line = new T.Color(0x132938),
    ivory = new T.Color(0xfffffa);
  function loft(rows, n, point) {
    const base = positions.length / 3;
    for (let j = 0; j < rows.length; j++) {
      for (let i = 0; i < n; i++) {
        const a = (TAU * i) / n;
        const [x, y, z, color] = point(rows[j], Math.cos(a), Math.sin(a));
        positions.push(x, y, z);
        colors.push(color.r, color.g, color.b);
        if (j === 0) continue;
        const k = base + (j - 1) * n,
          l = k + i,
          r = k + ((i + 1) % n);
        indices.push(l, r, l + n, r, r + n, l + n);
      }
    }
  }
  function orb(x, y, z, rx, ry, rz, tint) {
    const a = Array.from({ length: 8 }, (_, i) => (i / 7 - 0.5) * Math.PI);
    loft(a, 10, (v, c, s) => [
      x + rx * Math.cos(v) * c,
      y + ry * Math.cos(v) * s,
      z + rz * Math.sin(v),
      tint,
    ]);
  }

  const profile = white
    ? [
        [-1.64, -0.19, 0.014, 0.01],
        [-1.48, -0.17, 0.124, 0.075],
        [-1.25, -0.12, 0.14, 0.145],
        [-1.01, -0.025, 0.185, 0.21],
        [-0.7, 0.025, 0.246, 0.287],
        [-0.48, 0.034, 0.318, 0.358],
        [-0.16, 0.036, 0.388, 0.412],
        [0.2, 0.031, 0.423, 0.43],
        [0.53, 0.018, 0.405, 0.397],
        [0.81, 0.016, 0.31, 0.325],
        [0.96, 0.024, 0.29, 0.32],
        [1.17, 0.032, 0.315, 0.321],
        [1.31, 0.021, 0.303, 0.319],
        [1.42, -0.019, 0.259, 0.263],
        [1.48, -0.081, 0.195, 0.166],
        [1.56, -0.104, 0.143, 0.101],
        [1.61, -0.102, 0.02, 0.014],
      ]
    : [
        [-1.58, -0.2, 0.034, 0.01],
        [-1.4, -0.18, 0.092, 0.064],
        [-1.19, -0.105, 0.119, 0.136],
        [-0.98, -0.018, 0.146, 0.168],
        [-0.63, 0.029, 0.211, 0.237],
        [-0.24, 0.047, 0.297, 0.314],
        [0.16, 0.051, 0.323, 0.339],
        [0.48, 0.029, 0.307, 0.329],
        [0.77, 0.006, 0.271, 0.28],
        [0.96, -0.012, 0.239, 0.258],
        [1.1, -0.034, 0.195, 0.222],
        [1.22, -0.069, 0.155, 0.144],
        [1.27, -0.097, 0.139, 0.096],
        [1.43, -0.111, 0.108, 0.079],
        [1.56, -0.111, 0.081, 0.065],
        [1.61, -0.11, 0.038, 0.036],
        [1.63, -0.105, 0.002, 0.001],
      ];
  loft(profile, 22, ([z, y, rx, ry], c, s) => {
    const v = s + 0.14 * Math.sin(z * 3.3) - 0.045;
    const tint = side.clone().lerp(back, sat(v * 1.74 + 0.32));
    tint.lerp(belly, sat((-v - 0.21) * (white ? 1.3 : 6)));
    return [rx * c, y + ry * s, z, tint];
  });

  for (const sign of [-1, 1]) {
    // Horizontal split tail, swept backwards to the tips.
    loft(
      [
        [0, -1.448, 0.158, 0.058],
        [0.19, -1.474, 0.207, 0.064],
        [0.34, -1.502, 0.159, 0.047],
        [0.48, -1.613, 0.096, 0.029],
        [0.59, -1.78, 0.005, 0.005],
      ],
      10,
      ([x, z, rz, ry], c, s) => [x * sign, -0.18 + ry * s + x * x * 0.19, z + rz * c, s > 0.25 ? back : edge]
    );
    // Pectoral fins.
    loft(
      [
        [0.18, 0.66, 0.126, 0.077],
        [0.36, 0.53, 0.129, 0.056],
        [0.47, 0.384, 0.118, 0.038],
        [0.57, 0.21, 0.094, 0.029],
        [0.624, 0.064, 0.007, 0.005],
      ],
      10,
      ([x, z, rz, ry], c, s) => [x * sign, -0.09 - x * 0.44 + s * ry, z + c * rz, white ? side : edge]
    );
    const x = white ? 0.299 : 0.243,
      z = white ? 1.064 : 0.93,
      y = white ? -0.059 : -0.029;
    orb(sign * x, y, z, 0.024, 0.048, 0.046, line);
    orb(sign * (x + 0.019), y + 0.014, z + 0.008, 0.008, 0.014, 0.014, ivory);
    const smile = white
      ? [
          [0.245, -0.105, 1.39],
          [0.196, -0.126, 1.48],
          [0.139, -0.117, 1.56],
          [0.066, -0.107, 1.6],
        ]
      : [
          [0.188, -0.084, 1.096],
          [0.158, -0.122, 1.2],
          [0.132, -0.133, 1.275],
          [0.096, -0.13, 1.45],
          [0.07, -0.118, 1.57],
        ];
    loft(smile, 5, ([x, y, z], c, s) => [x * sign + c * 0.01, y + s * 0.012, z, line]);
  }
  // A beluga has no dorsal fin. Its broad melon and rounded crown are
  // shaped by the last cross sections above.
  if (!white)
    loft(
      [
        [0.294, -0.18, 0.32, 0.078],
        [0.396, -0.191, 0.212, 0.048],
        [0.53, -0.215, 0.136, 0.038],
        [0.654, -0.278, 0.086, 0.024],
        [0.732, -0.407, 0.008, 0.004],
      ],
      10,
      ([y, z, rz, rx], c, s) => [rx * c, y, z + rz * s, back]
    );
  else orb(0, 0.377, 0.657, 0.045, 0.012, 0.053, edge);

  const g = new T.BufferGeometry();
  const pos = new T.Float32BufferAttribute(positions, 3).setUsage(T.DynamicDrawUsage);
  g.setAttribute('position', pos);
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  const normals = g.attributes.normal.array.slice();
  const mesh = new T.Mesh(
    g,
    new T.MeshPhongMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      shininess: 27,
      specular: 0x7b9dad,
      emissive: white ? 0x393f42 : 0x041015,
    })
  );
  mesh.rotation.order = 'YXZ';
  mesh.frustumCulled = false;
  mesh.name = white ? '海湾白鲸' : '跃浪海豚';
  const tail = [];
  for (let i = 0; i < positions.length; i += 3) {
    const s = sat((-positions[i + 2] - 0.2) / 1.23);
    if (s > 0) tail.push([i, s * s * (3 - 2 * s)]);
  }
  function flex(bend) {
    const n = g.attributes.normal;
    for (const [i, k] of tail) {
      const y = positions[i + 1],
        z = positions[i + 2] + 0.5;
      const a = bend * k,
        c = Math.cos(a),
        s = Math.sin(a);
      pos.array[i + 1] = c * y - s * z;
      pos.array[i + 2] = s * y + c * z - 0.5;
      n.array[i + 1] = c * normals[i + 1] - s * normals[i + 2];
      n.array[i + 2] = s * normals[i + 1] + c * normals[i + 2];
    }
    pos.needsUpdate = n.needsUpdate = true;
  }
  return { mesh, flex };
}

// A single streamed mesh holds all expanding rings. Spray is instanced
// separately so each drop can follow its own ballistic path.
function makeSurf(group) {
  const g = new T.BufferGeometry();
  const vertices = new T.BufferAttribute(new Float32Array(18000 * 3), 3).setUsage(T.DynamicDrawUsage);
  g.setAttribute('position', vertices);
  const rings = new T.Mesh(
    g,
    new T.MeshBasicMaterial({
      color: 0xe4fffd,
      side: T.DoubleSide,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    })
  );
  const mist = new T.InstancedMesh(
    new T.OctahedronGeometry(1),
    new T.MeshBasicMaterial({ color: 0xf5ffff }),
    420
  );
  mist.instanceMatrix.setUsage(T.DynamicDrawUsage);
  rings.frustumCulled = mist.frustumCulled = false;
  // A soft, elongated shadow gives a jumping dolphin a legible height
  // against the sea even when the renderer has shadow maps disabled.
  const mask = new Uint8Array(32 * 32 * 4).fill(255);
  for (let i = 0; i < 1024; i++) {
    const r = Math.hypot((i % 32) - 15.5, Math.floor(i / 32) - 15.5) / 15.5;
    mask[4 * i + 3] = 255 * sat(1 - r * r) ** 2;
  }
  const texture = new T.DataTexture(mask, 32, 32);
  texture.magFilter = T.LinearFilter;
  texture.needsUpdate = true;
  const shadows = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({
      map: texture,
      color: 0x112e45,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
    }),
    5
  );
  shadows.frustumCulled = false;
  shadows.renderOrder = -1;
  group.add(rings, mist, shadows);
  const tr = new T.Matrix4();
  const data = Array.from({ length: 120 }, (_, i) => {
    const a = i * 2.39996;
    return {
      x: Math.cos(a),
      z: Math.sin(a),
      v: 0.55 + 0.45 * Math.sin(i * 7.38) ** 2,
      s: 0.55 + 0.45 * Math.cos(i * 39) ** 2,
      r: 0.03 + 0.05 * Math.cos(i * 23) ** 2,
    };
  });
  let n = 0,
    m = 0,
    h = 0;
  function shadow(p, angle, scale) {
    const w = scale * sat(p.y / scale + 1);
    if (w < 0.05) return;
    tr.makeRotationY(angle)
      .scale(V(1.7 * w, 1, 4.2 * w))
      .setPosition(p.x, 0.095, p.z);
    shadows.setMatrixAt(h++, tr);
  }
  function foam(x, z, r, wide, seed) {
    if (r < 0.1 || n > vertices.count - 288) return;
    for (let i = 0; i < 48; i++) {
      const a = (i * TAU) / 48 + seed,
        b = a + TAU / 48;
      if (Math.sin(i * 13.91 + seed) > 0.78) continue;
      const s = r + Math.sin(a * 5.0 + seed) * 0.065;
      const t = r + Math.sin(b * 5.0 + seed) * 0.065;
      const w = wide * (0.72 + 0.28 * Math.cos(i * 8 + seed));
      const ax = Math.cos(a),
        az = Math.sin(a),
        bx = Math.cos(b),
        bz = Math.sin(b);
      const a1 = x + s * ax,
        a2 = z + s * az,
        b1 = x + t * bx,
        b2 = z + t * bz;
      const y = 0.113;
      vertices.setXYZ(n++, a1, y, a2);
      vertices.setXYZ(n++, b1, y, b2);
      vertices.setXYZ(n++, a1 + w * ax, y, a2 + w * az);
      vertices.setXYZ(n++, b1, y, b2);
      vertices.setXYZ(n++, b1 + w * bx, y, b2 + w * bz);
      vertices.setXYZ(n++, a1 + w * ax, y, a2 + w * az);
    }
  }
  function splash(p, age, scale, spout = false) {
    if (age < 0 || age > 1.64) return;
    if (!spout) {
      foam(p.x, p.z, (0.13 + age * 1.76) * scale, 0.16 * (1 - age / 1.64) * scale, scale * 7);
      foam(p.x, p.z, (0.08 + age * 1.23) * scale, 0.112 * (1 - age / 1.64) * scale, scale * 1.3);
    }
    for (let i = 0; i < (spout ? 114 : 40) && m < mist.instanceMatrix.count; i++) {
      const q = data[i];
      const d = age - (i % 11) * 0.01 * (spout ? 4.1 : 1);
      if (d < 0) continue;
      const y = p.y + (spout ? 8.9 : 5.4) * q.v * d - 4.9 * d * d;
      if (y < 0.01) continue;
      const r = (spout ? 0.27 + 2.1 * d * d : 0.13 + 2.39 * d) * q.s * scale;
      const size = (spout ? 1.22 : 1) * q.r * scale * (1 - sat(d / (spout ? 1.4 : 1.06)));
      tr.makeScale(size, size * (spout ? 2 : 1.38), size);
      tr.setPosition(p.x + q.x * r, y, p.z + q.z * r);
      mist.setMatrixAt(m++, tr);
    }
  }
  return {
    reset() {
      n = m = h = 0;
    },
    splash,
    foam,
    shadow,
    finish() {
      rings.visible = n > 0;
      mist.visible = m > 0;
      g.setDrawRange(0, n);
      vertices.needsUpdate = true;
      mist.count = m;
      mist.instanceMatrix.needsUpdate = true;
      shadows.count = h;
      shadows.instanceMatrix.needsUpdate = true;
    },
  };
}

export function makeWildlife(scene) {
  const group = new T.Group(),
    surf = makeSurf(group);
  scene.add(group);
  group.visible = false;
  const pod = [
    // offshore distance, lead, size, clock offset, interval, flight
    [16.4, 3.4, 1.15, 0.57, 3.32, 1.91],
    [22.4, 7.8, 1.02, 2.85, 3.74, 1.84],
    [19.3, -4.2, 0.89, 1.4, 3.35, 1.76],
    [25.6, 1.3, 1.12, 2.15, 3.63, 1.92],
    [32.6, 1.0, 2.39, 8.94, 10.4, 6.8],
  ].map(([away, lead, scale, offset, period, duration], i) => {
    const body = cetacean(i === 4);
    body.mesh.scale.setScalar(scale);
    group.add(body.mesh);
    return { ...body, i, away, lead, scale, offset, period, duration, white: i === 4 };
  });
  let lastS,
    lastTime,
    origin,
    pace = 6;
  const bursts = [];
  function spray(p, t, scale, spout = false) {
    bursts.push({ p, t, scale, spout });
  }
  function course(a, t, s, cycle) {
    const { i, away, lead, white, duration } = a;
    const wind = cycle * 1.93 + i * 2.36;
    // A leap is locked to its takeoff point in world space. It doesn't
    // move with the camera if the driver brakes halfway through an arc.
    const mid = frame(s + lead + Math.sin(wind) * 2.1 + pace * (duration * 0.5 - t));
    const reach = away + Math.cos(wind * 2.6) * 1.47;
    const center = mid.local(-reach, 0, 0);
    center.y = 0;
    const heading = mid.f.clone().addScaledVector(mid.r, 0.23 * Math.sin(wind));
    heading.y = 0;
    heading.normalize();
    a.cycle = cycle;
    a.dir = heading;
    a.center = center;
    a.speed = Math.min(white ? 9.4 : 12.4, Math.max(white ? 3.9 : 6.6, pace + (white ? -0.5 : 1.45)));
    a.mesh.rotation.y = Math.atan2(heading.x, heading.z);
  }
  return (time, s) => {
    if (s < tunnelEnd - 1 || s > stops[3].s + 38) {
      group.visible = false;
      return;
    }
    if (!group.visible || time < lastTime || time - lastTime > 1 || Math.abs(s - lastS) > 25) {
      origin = time;
      pace = 6;
      bursts.length = 0;
      for (const a of pod) a.cycle = null;
    } else if (time > lastTime) {
      const dt = time - lastTime;
      pace += (Math.min(16, Math.max(0, (s - lastS) / dt)) - pace) * (1 - Math.exp(-dt * 4));
    }
    lastS = s;
    lastTime = time;
    group.visible = true;
    surf.reset();
    const elapsed = time - origin;
    for (const a of pod) {
      const { mesh, scale, duration, white, i } = a;
      const phase = elapsed + a.offset,
        cycle = Math.floor(phase / a.period),
        t = phase - cycle * a.period;
      if (a.cycle !== cycle) {
        course(a, t, s, cycle);
        if (!white) {
          for (const u of [0.17, duration - 0.135]) {
            const spot = a.center.clone().addScaledVector(a.dir, (u - duration * 0.5) * a.speed);
            spray(spot, time - t + u, u < 1 ? scale * 0.77 : scale);
          }
        } else a.blew = false;
      }
      const f = t / duration;
      mesh.visible = f < 1;
      if (!mesh.visible) continue;
      const p = mesh.position.copy(a.center).addScaledVector(a.dir, (t - duration * 0.5) * a.speed);
      if (white) {
        p.y = -1.89 + 2.16 * Math.sin(f * Math.PI) - 2.8 * Math.pow(f, 9);
        mesh.rotation.x = -0.37 * Math.cos(f * Math.PI) + 0.27 * Math.pow(f, 5);
        mesh.rotation.z = 0.078 * Math.sin(t * 1.9);
        a.flex(0.18 * Math.sin(t * 3) - 0.16 + 0.67 * Math.pow(f, 5));
        if (f > 0.408 && !a.blew) {
          const hole = p.clone().addScaledVector(a.dir, 0.64 * scale);
          hole.y += 0.35 * scale;
          spray(hole, time, 1.04, true);
          a.blew = true;
        }
        if (p.y > -0.86) {
          for (let j = 0; j < 3; j++) {
            const k = (t * 0.8 + j / 3) % 1,
              d = a.dir;
            surf.foam(p.x - d.x * k * 6, p.z - d.z * k * 6, 0.74 + k * 1.97, 0.107 * (1 - k), 5 * j + 1);
          }
        }
      } else {
        p.y = 4.9 * t * (duration - t) - 0.9 - 0.96 * Math.pow(Math.abs(2 * f - 1), 6);
        mesh.rotation.x = -Math.atan2(4.9 * (duration - 2 * t), a.speed);
        mesh.rotation.z = 0.14 * Math.sin(t * 3 + i);
        a.flex(0.24 * Math.cos(t * 4.4) - 0.23);
      }
      surf.shadow(p, mesh.rotation.y, scale);
    }
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i],
        age = time - b.t;
      if (age > 1.64) bursts.splice(i, 1);
      else surf.splash(b.p, age, b.scale, b.spout);
    }
    surf.finish();
  };
}
