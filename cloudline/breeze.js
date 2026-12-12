import * as T from 'three';
import { frame, stops, mod, random, smooth, V } from './line.js';
import { Paint } from './tram.js';

const { sin, cos, abs, PI } = Math;

// Head forward along +Z. The pale mantle, dark primaries and white wing
// mirrors stay attached to one jointed surface throughout each stroke.
function gullModel() {
  const bird = new Paint();
  const white = 0xfff8e5,
    grey = 0xb5c9ce,
    black = 0x263849;
  bird.orb(0, 0, 0, 0.127, 0.117, 0.328, white, 0.057);
  bird.orb(0, 0.048, -0.066, 0.125, 0.082, 0.278, grey, -0.103);
  bird.orb(0, 0.091, 0.275, 0.103, 0.105, 0.122, white);
  bird.cyl(0, 0.078, 0.442, 0.011, 0.153, 0xf6ad26, PI / 2 + 0.102, 0, 0, 7, 3.61);
  bird.orb(0, 0.063, 0.503, 0.019, 0.021, 0.022, 0xdb6c22, 0, 0, 0, 6);
  for (const sign of [-1, 1]) {
    bird.orb(sign * 0.092, 0.117, 0.299, 0.016, 0.017, 0.017, 0x202128, 0, 0, 0, 7);
    bird.orb(sign * 0.049, -0.062, -0.275, 0.021, 0.013, 0.076, 0xd38138, 0, -0.11 * sign, 0, 6);
  }
  for (let k = -2; k <= 2; k++) {
    bird.orb(0.039 * k, 0.01, -0.339, 0.041, 0.013, 0.158, white, 0.132, -0.115 * k, 0, 6);
  }
  const fixed = bird.p.length / 3;
  for (const side of [-1, 1]) {
    // Half-span, leading edge, trailing edge, camber and half-thickness.
    const ribs = [
      [0.068, 0.129, -0.174, 0.06, 0.044],
      [0.26, 0.099, -0.226, 0.096, 0.042],
      [0.394, 0.154, -0.201, 0.102, 0.039],
      [0.544, 0.193, -0.142, 0.111, 0.033],
      [0.702, 0.174, -0.127, 0.103, 0.028],
      [0.826, 0.141, -0.164, 0.082, 0.022],
      [0.917, 0.084, -0.168, 0.057, 0.017],
      [1.026, -0.006, -0.188, 0.024, 0.011],
      [1.124, -0.137, -0.179, -0.016, 0.006],
      [1.149, -0.19, -0.19, -0.029, 0],
    ];
    // The sections wrap around the leading edge, giving the foils a
    // rounded front and thin trailing edge even in a side-on pass.
    for (let i = 1; i < ribs.length; i++) {
      const make = ([x, z, b, y, h]) => [
        [side * x, y, z],
        [side * x, y + h, 0.62 * z + 0.38 * b],
        [side * x, y - 0.65 * h, b],
        [side * x, y - 0.81 * h, 0.56 * z + 0.44 * b],
      ];
      const a = make(ribs[i - 1]),
        b = make(ribs[i]);
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute([...a, ...b].flat(), 3));
      const idx = [];
      for (let j = 0; j < 4; j++) {
        const k = (j + 1) % 4;
        idx.push(j, j + 4, k, k, j + 4, k + 4);
      }
      geo.setIndex(side > 0 ? idx : idx.reverse());
      geo.computeVertexNormals();
      bird.put(geo, i >= 7 ? black : i === 6 ? 0x839caf : grey, V());
      geo.dispose();
    }
    for (let i = 0; i < 7; i++) {
      const u = i / 6;
      bird.orb(
        side * (0.61 + u * 0.396),
        0.084 - 0.071 * u,
        -0.087 - 0.041 * u,
        0.035,
        0.008,
        0.111,
        i > 4 ? black : white,
        0.065,
        side * (-0.27 - 0.21 * u),
        0,
        6
      );
    }
    bird.orb(side * 1.061, 0.017, -0.098, 0.031, 0.013, 0.029, white, 0, 0, 0, 6);
  }
  const mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
  const geo = bird.finish(mat, new T.Group(), 'Gull').geometry;
  const wing = new Float32Array(geo.attributes.position.count);
  wing.fill(1, fixed);
  geo.setAttribute('wing', new T.BufferAttribute(wing, 1));
  // Each gull has its own stroke cycle. Rotate the wrist in shoulder
  // space, then carry the outer wing with the shoulder on the downbeat.
  mat.onBeforeCompile = (s) => {
    s.vertexShader =
      `
      attribute float wing;
      attribute vec3 stroke;
      mat2 flex(float a) {
        float c = cos(a), s = sin(a);
        return mat2(c,s,-s,c);
      }
    ` +
      s.vertexShader
        .replace(
          '#include <beginnormal_vertex>',
          `
        #include <beginnormal_vertex>
        float side = sign(position.x);
        float distal = smoothstep(.429,.637,abs(position.x));
        mat2 wrist = flex(side*stroke.y*distal);
        mat2 shoulder = flex(side*stroke.x);
        if(wing>.5) objectNormal.xy=shoulder*wrist*objectNormal.xy;
      `
        )
        .replace(
          '#include <begin_vertex>',
          `
        #include <begin_vertex>
        if(wing>.5){
          vec2 a=vec2(.074*side,.06), b=vec2(.544*side,.111);
          transformed.xy = a+shoulder*(b-a+wrist*(position.xy-b));
          transformed.z -= stroke.z*max(0.,abs(position.x)-.544);
        }
      `
        );
  };
  return { geo, mat };
}

function seaBirds(world) {
  const { geo, mat } = gullModel();
  const banks = [
    // Station, distance along track, seaward distance, turn radii, phase, angular velocity.
    [0, 0, 27, 15, 22, -0.45, 0.356],
    [1, 0, 26, 13, 24, 0.98, -0.327],
    [2, 0, 33, 17, 25, -2.06, 0.304],
    [3, -36, 32, 16, 24, 2.8, -0.29],
  ].map(([id, ds, x, w, d, start, rate]) => ({
    anchor: frame(stops[id].s + ds),
    x,
    w,
    d,
    start,
    rate,
  }));
  const flights = [
    [0, 0, 0, 1],
    [-0.189, 3.1, -0.61, 0.84],
    [-0.397, -1.6, 1.42, 0.91],
    [-0.645, 4.14, 0.65, 0.77],
  ];
  const capacity = banks.length * flights.length;
  const strokes = new T.InstancedBufferAttribute(new Float32Array(capacity * 3), 3);
  geo.setAttribute('stroke', strokes);
  const flock = new T.InstancedMesh(geo, mat, capacity);
  flock.name = 'Coasting gulls';
  flock.frustumCulled = false;
  flock.instanceMatrix.setUsage(T.DynamicDrawUsage);
  strokes.setUsage(T.DynamicDrawUsage);
  world.add(flock);
  const gull = new T.Object3D(),
    look = V(),
    delta = V();
  return (time, camera, night, rain) => {
    const eye = camera.position;
    camera.getWorldDirection(look);
    const clear = (1 - smooth((night - 0.25) * 2.5)) * (1 - smooth((rain - 0.15) * 1.41));
    let count = 0;
    if (clear > 0.01)
      for (const { anchor, x, w, d, start, rate } of banks) {
        if (anchor.p.distanceToSquared(eye) > 176 * 176) continue;
        for (const [i, [lag, off, dip, scale]] of flights.entries()) {
          const drift = time * 0.71 + start + i * 2.726;
          const angle = start + rate * time + lag * Math.sign(rate) + 0.032 * sin(drift * 0.61);
          const sweep = cos(angle),
            arc = sin(angle);
          const u = -x + off + w * sweep,
            z = d * arc;
          const beat = time * (12.3 + i * 0.31) + i * 2.12;
          const lift = smooth((cos(drift + 0.41) + 0.27) * 1.65);
          const y = 2.13 + dip + 2.97 * sin(angle + 1.29) + 0.42 * sin(drift) - 0.055 * lift * sin(beat);
          gull.position.copy(anchor.p).addScaledVector(anchor.r, u).addScaledVector(anchor.f, z);
          gull.position.y += y;
          delta.subVectors(gull.position, eye);
          if (delta.dot(look) < -1.5) continue;
          const range = delta.length();
          const size = scale * clear * smooth((range - 3.8) / 5) * smooth((117 - range) / 34);
          if (size < 0.01) continue;
          const yaw = Math.atan2(-rate * w * arc, rate * d * sweep);
          gull.rotation.set(
            -0.135 * Math.sign(rate) * cos(angle + 1.29) - 0.038 * cos(drift),
            yaw,
            rate * (1.4 + 0.22 * arc * arc) + 0.093 * sin(drift),
            'YXZ'
          );
          gull.quaternion.premultiply(anchor.q);
          gull.scale.setScalar(size);
          gull.updateMatrix();
          flock.setMatrixAt(count, gull.matrix);
          strokes.setXYZ(
            count++,
            0.07 + 0.62 * lift * sin(beat),
            -0.15 - 0.58 * lift * cos(beat - 0.31),
            0.12 + lift * (0.21 + 0.17 * cos(beat))
          );
        }
      }
    flock.visible = count > 0;
    flock.count = count;
    if (count) strokes.needsUpdate = flock.instanceMatrix.needsUpdate = true;
  };
}

// Swept, cupped petals fall from the flowering terrace towards the sea.
// Separate currents keep them outside the car and out of the covered shop.
function blossoms(world) {
  const geo = new T.BufferGeometry();
  const rim = [
    [0, -1, 0],
    [0.48, -0.32, 0.19],
    [0.65, 0.32, 0.26],
    [0.5, 0.88, 0.39],
    [0.18, 1, 0.4],
    [0, 0.71, 0.32],
    [-0.2, 0.98, 0.36],
    [-0.55, 0.8, 0.29],
    [-0.61, 0.21, 0.33],
    [-0.43, -0.44, 0.21],
  ];
  geo.setAttribute('position', new T.Float32BufferAttribute([[0, 0, -0.12], ...rim].flat(), 3));
  geo.setIndex(rim.flatMap((_, i) => [0, i + 1, ((i + 1) % rim.length) + 1]));
  geo.computeVertexNormals();
  const rand = random(431);
  const seeds = Array.from({ length: 165 }, (_, i) => {
    const sea = i < 65;
    return {
      sea,
      x: sea ? -3 - rand() * 8 : 3.09 + rand() * 5.8,
      z: sea ? (rand() - 0.5) * 42 : (i % 3 ? -1 : 1) * (9 + rand() * 15),
      phase: rand(),
      speed: 0.105 + 0.04 * rand(),
      spin: rand() * 2 * PI,
      span: 0.039 + rand() * 0.046,
    };
  });
  const mesh = new T.InstancedMesh(
    geo,
    new T.MeshLambertMaterial({
      side: T.DoubleSide,
      emissive: 0xcc8696,
    }),
    seeds.length
  );
  mesh.name = 'Sky Garden petals';
  const place = frame(stops[4].s);
  mesh.quaternion.copy(place.q);
  mesh.position.copy(place.p);
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  world.add(mesh);
  for (let i = 0; i < seeds.length; i++) {
    mesh.setColorAt(i, new T.Color([0xffd6df, 0xffa7b0, 0xffeef0, 0xffabbc][i % 4]));
  }
  const petal = new T.Object3D();
  return (time, s, night, rain) => {
    const gust = smooth((82 - abs(s - stops[4].s)) / 28) * (1 - 0.66 * rain);
    mesh.visible = gust > 0.01;
    if (!mesh.visible) return;
    mesh.material.emissiveIntensity = 0.14 + night * 0.89;
    let i = 0;
    for (const { sea, x, z, phase, speed, spin, span } of seeds) {
      const age = (time * speed + phase) % 1;
      const wave = age * PI * 4 + spin;
      const fall = 1 - age;
      petal.position.set(
        x + (sea ? -3 : 0.61) * age + 0.36 * sin(wave) + 0.29 * cos(time * 0.86),
        (sea ? -1.5 : 0.86) + fall * 6.56 + 0.27 * sin(wave + age * 5),
        z + 1.96 * (age - 0.5) + 0.51 * cos(wave) + 0.22 * sin(time + spin)
      );
      petal.rotation.set(wave * 0.56, spin + age * 11.97, 1.57 + sin(wave * 0.75));
      petal.scale.setScalar(span * gust * smooth(age * 7) * smooth(fall * 6));
      petal.updateMatrix();
      mesh.setMatrixAt(i++, petal.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
}

// A short, tapering trail over the wheel every dozen seconds. Its path
// stays in the sky above Starlight, independent of camera rotation.
function shootingStar(world) {
  const geom = new T.BufferGeometry(),
    colors = [],
    points = [],
    idx = [];
  const push = (x, y, c) => {
    points.push(x, y, 0);
    colors.push(c * 0.85, c * 0.94, c);
  };
  for (let i = 0; i <= 10; i++) {
    const f = i / 10;
    const br = f * f;
    for (const y of [-1, 0, 1]) push((f - 1) * 110, y * (0.24 + 0.52 * f), y === 0 ? br : 0);
    if (!i) continue;
    const n = i * 3;
    for (let k = n; k < n + 2; k++) idx.push(k - 3, k, k + 1, k - 3, k + 1, k - 2);
  }
  // Soft radial falloff, then a few tiny grains trailing the core.
  const rings = [
    [0, 1.32],
    [1.11, 0.93],
    [2.5, 0.12],
    [4.35, 0.016],
    [7.5, 0.002],
    [11, 0],
  ];
  for (const [x, y, r] of [
    [0, 0, 1],
    [-12, 2.65, 0.177],
    [-24, -2.6, 0.12],
    [-37, 2, 0.13],
  ]) {
    for (const [j, [radius, br]] of rings.entries()) {
      const a = points.length / 3;
      for (let i = 0; i < 12; i++) {
        const angle = (i * PI) / 6;
        push(x + cos(angle) * radius * r, y + sin(angle) * radius * r, br);
        if (!j) continue;
        const v = a + i,
          w = a + ((i + 1) % 12);
        idx.push(v, w, w - 12, w - 12, v - 12, v);
      }
    }
  }
  geom.setAttribute('position', new T.Float32BufferAttribute(points, 3));
  geom.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  geom.setIndex(idx);
  const star = new T.Mesh(
    geom,
    new T.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      fog: false,
    })
  );
  star.material.forceSinglePass = true;
  star.name = 'Starlight meteor';
  const sky = new T.Group(),
    place = frame(stops[5].s - 15);
  sky.quaternion.copy(place.q);
  sky.position.copy(place.p);
  sky.add(star);
  world.add(sky);
  return (t, s, night, rain) => {
    const elapsed = mod(t - 8.22, 12.9);
    const light = smooth((night - 0.61) * 3) * smooth((101 - abs(s - stops[5].s)) / 44) * (1 - rain);
    star.visible = light > 0.01 && elapsed < 1.63;
    if (!star.visible) return;
    const drop = elapsed / 1.63;
    const cycle = Math.floor((t - 8.22) / 12.9);
    const tilt = 0.297 + 0.061 * sin(cycle * 2.15);
    const arc = cos(cycle * 3.7) * 5;
    star.rotation.set(0, PI / 2, -tilt, 'YXZ');
    star.position.set(-315, 149 + arc - 262 * drop * Math.sin(tilt), 131 - 262 * drop * Math.cos(tilt));
    star.scale.x = 0.08 + 0.92 * smooth(drop * 3.55);
    star.material.opacity = light * smooth(drop * 5) * smooth((1 - drop) * 3.2);
  };
}

export function makeBreeze(world) {
  const flock = seaBirds(world),
    petals = blossoms(world),
    streak = shootingStar(world);
  return (time, s, camera, night, rain, reduced) => {
    const t = reduced ? 2 : time;
    flock(t, camera, night, rain);
    petals(t, s, night, rain);
    streak(t, s, night, rain);
  };
}
