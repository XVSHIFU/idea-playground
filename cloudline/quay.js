import * as T from 'three';
import { finish } from './surfaces.js';

// The two station approaches share only the shelf footprint. The low ports
// have boathouses under the promenade, while the high route follows cliffs.
export function buildQuay({ index, height, sea, strata, box, beam, quad, tri, lightBox, skyGlass, accent }) {
  let seed = 4829 + index * 7727;
  const rand = (a, b) => a + (b - a) * ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const between = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const raise = ([x, y, z], h) => [x, y + h, z];
  const stone = ['#a08a74', '#b17c51', '#827b74', '#98837a', '#837775', '#747379'][index];
  const trim = ['#ecd39e', '#ffe0a7', '#dec79e', '#efe0bd', '#dfc5a0', '#c6bdab'][index];
  // Small angular clumps sit above the ledges and trail over their edges.
  // Use our own stream so planting a bush never changes the rest of the island.
  function leaves([x, y, z], size, color) {
    const ring = Array.from({ length: 5 }, (_, k) => {
      const angle = k * 1.257;
      return [x + Math.cos(angle) * size, y + rand(-0.2, 0.2) * size, z + Math.sin(angle) * size * 0.86];
    });
    const crown = [x + 0.24 * size, y + 0.712 * size, z - 0.12 * size],
      base = [x, y - 0.82 * size, z];
    for (let i = 0; i < 5; i++) {
      const a = ring[i],
        b = ring[(i + 1) % 5];
      tri(b, a, crown, color, rand(0.86, 1.12));
      tri(a, b, base, color, 0.65);
    }
  }
  function cliff(sign) {
    // Follow the actual uneven mesh. Where the rock face bends seaward, narrow
    // ribs run all the way down into the foam; their tops form planted shelves.
    const steps = height > 20 ? 3 : 2,
      count = 21;
    const columns = [];
    for (let j = 0; j <= count; j++) {
      const k = 20 - sign * (1.32 + (j * (index === 2 && sign < 0 ? 5.47 : 7.4)) / count);
      const i = Math.floor(k);
      const shore = strata.map((row) => between(row[i], row[i + 1], k - i));
      const normal = [(shore[5][0] - 34) / 29, 0, shore[5][2] / 35];
      const face = (row, t, h, depth) => {
        const pos = between(shore[row], shore[row + 1], t);
        const lift = index === 2 && sign < 0 && j >= count - 2 ? depth * (count - j) * 0.46 : depth;
        return [
          Math.max(Math.abs(pos[2]) < 14 ? 4.03 : 3.58, pos[0] + normal[0] * lift),
          h,
          pos[2] + normal[2] * lift,
        ];
      };
      const ridge = rand(0.39, 1.35) + (j % 2) * 1.15 + (Math.sin((j + index) * 0.71) + 1) * 0.79;
      let p = [face(0, 0.32, sea - 0.4, ridge + 0.53), face(1, 0.65, sea + rand(0.4, 1.47), ridge + 0.71)];
      for (let level = 0; level < steps; level++) {
        const t = (level + 0.85) / steps;
        const y = Math.min(
          -0.4,
          sea * (1 - t) +
            rand(-0.76, 0.84) +
            Math.sin(j * 0.54 + sign * 1.1 + level) * 1.42 +
            Math.cos(j * 0.29 + level) * 1.04
        );
        const d = ridge + rand(-0.47, 0.86) + 0.67 * Math.cos(level * 2 + j * 0.48);
        const z = 2 + 2 * t,
          u = Math.floor(z);
        p.push(face(u, z - u, y - 0.53, d), face(u, z - u, y, d + 0.13), face(u, z - u, y + 0.4, d - 1.13));
      }
      p.push(face(4, 0.77, rand(0.22, 0.72), 0.32));
      columns.push(p);
    }
    for (let j = 0; j < count; j++) {
      const a = columns[j],
        b = columns[j + 1];
      const tint = ['#857c72', '#82786b', '#706e67', '#96866d', '#9d8970'][Math.floor(rand(0, 5))];
      for (let i = 0; i < a.length - 1; i++) {
        const shelf = i > 1 && i % 3 === 0;
        const edge = i === a.length - 2;
        const color =
          i === 0 ? '#526566' : edge ? '#70924b' : shelf ? '#819550' : i % 3 === 2 ? '#af9c79' : tint;
        quad(a[i], a[i + 1], b[i + 1], b[i], color, rand(0.81, 1.04));
        if ((shelf || edge) && rand(0, 1) < (edge ? 0.76 : 0.48)) {
          const p = between(a[i + 1], b[i + 1], 0.41);
          const size = rand(0.92, 1.86);
          leaves(p, size, rand(0, 1) > 0.5 ? '#476e42' : '#547d4b');
          if (rand(0, 1) > 0.26) leaves(raise(a[i], 0.28), size * 0.79, '#819f47');
          if (!edge && rand(0, 1) > 0.6) leaves(raise(a[i], -0.87), size * 0.68, '#647f42');
        }
      }
    }
  }
  function harbour(sign) {
    // Two bays per run. Recessed gates, arch rings and parapets turn with the
    // seawall. Negative depth goes inland towards the foundations.
    const path = [
      [4.58, 14.1],
      [5.98, 22.3],
      [8.92, 29.47],
      [18.9, 34.57],
    ];
    const deck = sea + 1.22;
    for (let j = 0; j < 3; j++) {
      const [x, z] = path[j],
        [ex, ez] = path[j + 1];
      const length = Math.hypot(ex - x, ez - z),
        ux = (ex - x) / length,
        uz = (ez - z) / length;
      const p = (s, y, d = 0) => [x + s * ux - d * uz, y, sign * (z + s * uz + d * ux)];
      const band = (lo, hi, color, d = 0) =>
        quad(p(0, lo, d), p(length, lo, d), p(length, hi, d), p(0, hi, d), color, 1, finish.masonry);
      const walk = (y, inset, outset, color) =>
        quad(
          p(0, y, inset),
          p(length, y, inset),
          p(length, y, outset),
          p(0, y, outset),
          color,
          1,
          finish.masonry
        );
      band(sea - 0.55, deck, '#655f59');
      band(deck, 0.57, stone);
      walk(0.842, -5.3, 0.14, '#c4a987');
      band(0.21, 0.842, trim, 0.14);
      band(-0.09, 0.21, '#685345', 0.08);
      walk(deck, -0.2, 0.84, '#b7825e');
      band(deck - 0.33, deck, '#835138', 0.84);
      for (let k = 0; k < 2; k++) {
        const center = length * (0.25 + 0.5 * k),
          radius = length * 0.178;
        const spring = -1.02 - radius;
        const at = (u, y, d = 0.045) => p(center + u, y, d);
        const round = (a, r, d) => at(r * Math.cos(a), spring + r * Math.sin(a), d);
        const shutter =
          (k + j + index) % 3 === 0
            ? accent
            : ['#4b665d', '#8d5838', '#35494c', '#455e60', '#35494c', '#3b4257'][index];
        quad(
          at(-radius, deck),
          at(radius, deck),
          at(radius, spring),
          at(-radius, spring),
          shutter,
          1,
          finish.siding
        );
        const windowY = spring - (index === 5 ? 2.16 : 1.06);
        const span = (u, v, lo, hi, d, c) => quad(at(u, lo, d), at(v, lo, d), at(v, hi, d), at(u, hi, d), c);
        span(-radius, radius, windowY - 0.14, spring, 0.064, '#363d3c');
        for (let m = 0; m < 4; m++) {
          const u = radius * (m * 0.46 - 0.9);
          span(
            u,
            u + 0.405 * radius,
            windowY,
            spring - 0.15,
            0.099,
            index === 5 || (j === 2 && k === 0) ? skyGlass : '#638385'
          );
        }
        span(-radius, radius, deck + 0.18, deck + 0.31, 0.13, '#292d27');
        span(-0.05, 0.05, deck, windowY, 0.129, '#382f28');
        if (index === 1 || index === 5) {
          for (let m = 0; m < 2; m++) {
            const y = deck + (windowY - deck) * (0.31 + m * 0.31);
            span(-radius, radius, y, y + 0.085, 0.111, '#342c29');
          }
        } else {
          for (const side of [-1, 1]) {
            const u = side * radius * 0.92;
            quad(
              at(u, deck + 0.33, 0.114),
              at(u, deck + 0.54, 0.114),
              at(0, windowY - 0.24, 0.114),
              at(0, windowY - 0.45, 0.114),
              '#4b4033'
            );
          }
        }
        for (let n = 0; n < 8; n++) {
          const u = (n * Math.PI) / 8,
            v = ((n + 1) * Math.PI) / 8;
          tri(
            at(0, spring),
            round(u, radius, 0.045),
            round(v, radius, 0.045),
            j === 2 ? skyGlass : '#253e40'
          );
          quad(
            round(u, radius, 0.19),
            round(v, radius, 0.19),
            round(v, radius + 0.29, 0.19),
            round(u, radius + 0.29, 0.19),
            trim,
            n % 3 === 1 ? 0.85 : 1
          );
          quad(
            round(u, radius, 0.19),
            round(v, radius, 0.19),
            round(v, radius, 0.045),
            round(u, radius, 0.045),
            '#775c45'
          );
        }
        for (const side of [-1, 1]) {
          const u = side * (radius + 0.14);
          beam(at(u, spring, 0.14), at(u, deck, 0.14), 0.29, trim);
          beam(at(side * 0.57 * radius, deck, 0.07), at(side * 0.57 * radius, spring, 0.07), 0.08, '#202e2e');
        }
        beam(at(-radius, spring, 0.1), at(radius, spring, 0.1), 0.14, '#524439');
        const marker = at(-length * 0.25, 0.82, 0.04);
        box(marker[0], 1.36, marker[2], 0.27, 1.1, 0.27, stone);
        box(marker[0], 1.92, marker[2], 0.39, 0.16, 0.39, trim);
        if (k === 0 && index !== 1) box(marker[0], 2.18, marker[2], 0.26, 0.4, 0.26, lightBox);
        if (k === 1 && j !== 1) {
          const lamp = at(-length * 0.25, spring + 0.31, 0.31);
          box(lamp[0], lamp[1], lamp[2], 0.34, 0.62, 0.34, lightBox);
          box(lamp[0], lamp[1] + 0.35, lamp[2], 0.55, 0.14, 0.55, accent);
        }
        const post = at(-length * 0.25, sea + 0.55, 0.63);
        box(post[0], post[1], post[2], 0.32, 2.65, 0.32, '#604537');
      }
      for (const y of [1.28, 1.81]) beam(p(0, y), p(length, y), 0.1, accent);
      if (j === 2) {
        const end = p(length, 1.36);
        box(...end, 0.27, 1.1, 0.27, stone);
        quad(
          p(length, sea - 0.48),
          p(length, 0.84),
          p(length, 0.84, -5.3),
          p(length, sea - 0.48, -5.3),
          stone
        );
        if (sign < 0) {
          box(19.08, deck - 0.16, -35.74, 1.87, 0.34, 2.72, '#966647');
          box(18.45, sea + 0.77, -36.84, 0.28, 2.4, 0.28, '#604537');
        }
      }
      if (j === 0) {
        quad(p(0, sea - 0.48), p(0, 0.84), p(0, 0.84, -5.3), p(0, sea - 0.48, -5.3), stone);
      }
      if (j === 1 || j === 2) {
        const trimPos = p(0.96, 0.89, -1.58);
        leaves(raise(trimPos, 0.19), 0.72, '#517741');
        leaves(p(2.13, 1.19, -1.61), 1.07, '#7c9845');
      }
    }
  }
  // Connect the upper forecourt to the same landing used by the marina.
  function stairRails(side) {
    const x = 28 + side * 7;
    const slope = (height - 0.54) / 12;
    const wood = '#835639';
    for (const edge of [-1, 1]) {
      const point = (step, h) => [x + edge * 1.12, 0.89 - step * slope + h, side * (31.11 + step * 0.479)];
      for (let i = 0; i < 12; i += 3) beam(point(i, -0.22), point(i, 1.07), 0.112, wood);
      beam(point(11, -0.22), point(11, 1.07), 0.112, wood);
      beam(point(0, 1.05), point(11, 1.05), 0.134, trim);
    }
  }
  for (const sign of [-1, 1]) {
    if (index !== 4) stairRails(sign);
    if (height > 14) cliff(sign);
    else harbour(sign);
  }
}

// A stream runs off the western garden terrace. Sample the path in units
// of time, so the ribbons accelerate as they fall from the ledge.
export function gardenFalls(root, { height, box, beam, blob, cone, oval }) {
  const seed = [];
  const vertices = [],
    uv = [],
    faces = [];
  function stream(center, w, v0, phase) {
    const offset = vertices.length / 3;
    for (let i = 0; i <= 26; i++) {
      const t = i / 26;
      const y = 1.056 - (height + 1.37) * t * t;
      const z = -34.85 - v0 * t;
      for (let j = 0; j <= 7; j++) {
        const v = j / 7,
          dx = v - 0.5;
        vertices.push(
          center + dx * w * (1.04 + 0.37 * t) + 0.11 * Math.sin(j * 4 + t * 2),
          y + 0.082 * Math.sin(j * 8 + phase),
          z + 0.19 * Math.cos(j * 3 + phase) + 0.47 * dx
        );
        uv.push(v, t);
        if (j < 7 && i < 26) {
          const a = offset + i * 8 + j;
          faces.push(a, a + 8, a + 1, a + 1, a + 8, a + 9);
        }
      }
    }
    for (let j = 0; j < 8; j++) {
      const h = 0.97 - 0.069 * j;
      seed.push([center + w * (j / 7 - 0.5), -34.85 - v0 - 0.8 * Math.sin(j), h]);
    }
  }
  stream(28.4, 5.07, 10.4, 0.5);
  stream(32.61, 1.7, 9.12, 7);
  stream(25.25, 0.84, 8.99, 4);
  // Short mill race and footbridge, framed by split stone outcrops.
  box(29, 0.874, -31.12, 8.72, 0.17, 8.08, '#59bfc9');
  for (let k = 0; k < 32; k++) {
    const x = 23.61 + k * 0.349;
    box(x, 1.441, -31.58, 0.341, 0.17, 2.38, k % 2 ? '#a34525' : '#c46132');
    if (k % 5 === 0) for (const z of [-32.66, -30.48]) box(x, 1.997, z, 0.25, 1.32, 0.23, '#b9331f');
  }
  for (const z of [-32.66, -30.48]) box(29, 2.51, z, 11.03, 0.19, 0.17, '#c93d23');
  for (const side of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const x = 29 + side * (6.65 + i * 1.86),
        z = -35.41 + Math.cos(i * 2.92) * 1.3 + i * 0.32;
      const h = height - i * 0.41 - (i % 3) * 2;
      cone(x, -height - 0.36, z, 4.18, 1.63, h, '#786f64', 7);
      cone(x, -height + h - 0.56, z, 2.2, 2.13, 0.71, '#64804a', 7);
      for (let j = 0; j < 4; j++)
        blob(
          x + Math.cos(j * 3),
          -height + h + 0.07 - j * 0.61,
          z - 1.02 - 0.36 * j,
          1.36,
          1.08,
          1.52,
          j % 2 ? '#618243' : '#799648',
          5
        );
    }
  }
  for (let i = 0; i < 11; i++)
    oval(
      28.27 + Math.sin(i * 1.74) * (i % 4) * 1.51,
      -height + 0.17 + i * 0.022,
      -44.14 - Math.cos(2 * i) * 2.1,
      2.62 + (i % 3) * 0.53,
      1.86,
      i % 2 ? '#93dfdb' : '#d8f4e4'
    );
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(faces);
  const mat = new T.MeshLambertMaterial({
    side: T.DoubleSide,
    color: 0xb3eff4,
    emissive: 0x357e91,
    emissiveIntensity: 0.18,
  });
  const clock = { value: 0 };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.flowTime = clock;
    shader.vertexShader =
      'uniform float flowTime; varying vec2 rush;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
   rush=uv;
   vec3 transformed=position;
   transformed.x+=.15*sin(uv.y*19.-flowTime*7.4+33.*uv.x)*uv.y;
  `
      );
    shader.fragmentShader =
      'varying vec2 rush; uniform float flowTime;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
   float t=rush.y-flowTime*.404;
   float f=.7*sin(t*19.+sin(rush.x*38.+t*8.)*1.56)+.4*cos(t*27.+24.*rush.x)+.44*sin(t*8.1+17.*rush.x);
   float foam=.85*smoothstep(-.89,1.43,f)+smoothstep(.72,.996,rush.y)*.58;
   diffuseColor.rgb=mix(vec3(.228,.65,.73),vec3(.96,1.,.99),min(foam,1.));
  `
      );
  };
  geo.computeVertexNormals();
  root.add(new T.Mesh(geo, mat));
  const spray = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.MeshLambertMaterial({ color: 0xe6f6f1 }),
    seed.length
  );
  const matrix = new T.Matrix4();
  root.add(spray);
  return (time) => {
    clock.value = time;
    seed.forEach(([x, z, h], i) => {
      const t = (time * 0.94 + i * 0.237) % 1,
        s = 0.18 + Math.sin(t * Math.PI) * 0.62;
      matrix.makeScale(s * 1.43, s, s);
      matrix.setPosition(x + 0.72 * Math.sin(i) * t, -height + 0.38 + h * t * (1 - t) * 4, z - t * 2.19);
      spray.setMatrixAt(i, matrix);
    });
    spray.instanceMatrix.needsUpdate = true;
  };
}
