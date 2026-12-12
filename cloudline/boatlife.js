import * as T from 'three';
import { frame, stops, mod, smooth, clamp, V } from './line.js';
import { Paint } from './tram.js';

const TAU = Math.PI * 2,
  HALF = Math.PI / 2;
const ivory = 0xffefcf,
  navy = 0x214355,
  rail = 0xffe2ab,
  oak = 0xc98f5d,
  gold = 0xffba4e,
  red = 0xf25336;

// Stations along the keel, aft to bow. Width and sheer are shared by
// the painted strakes, the cap rail and the planked deck.
const sections = [
  [-5.6, 1.52, 0.12],
  [-4.45, 1.93, 0.04],
  [-1.9, 2.06, 0],
  [1.8, 2.06, 0.03],
  [3.45, 1.78, 0.14],
  [4.9, 1.17, 0.33],
  [5.93, 0.45, 0.51],
  [6.37, 0.018, 0.61],
];
function hull(p, colour, trim) {
  const bands = [
    [-0.72, 0.68, 0],
    [0.12, 0.92, 0.24, 0xb34431],
    [0.31, 0.96, 0.25, ivory],
    [1.07, 1, 0.94, colour],
    [1.21, 1.02, 1, trim],
    [1.36, 1, 1, colour],
    [1.45, 1.025, 1, ivory],
    [1.45, 0, 1, oak],
  ];
  function point(i, j, side) {
    const [z, w, rise] = sections[i],
      [y, width, bend] = bands[j];
    return [side * w * width, y + rise * bend, z * (j === 0 ? 0.84 : j === 1 ? 0.965 : j === 2 ? 0.985 : 1)];
  }
  for (let j = 1; j < bands.length; j++) {
    const verts = [];
    const quad = (a, b, c, d) => verts.push(...a, ...b, ...c, ...a, ...c, ...d);
    for (const side of [-1, 1]) {
      for (let i = 1; i < sections.length; i++) {
        const a = point(i - 1, j - 1, side),
          b = point(i, j - 1, side),
          c = point(i, j, side),
          d = point(i - 1, j, side);
        if (side === 1) quad(a, d, c, b);
        else quad(a, b, c, d);
      }
    }
    if (j < bands.length - 1)
      for (const i of [0, sections.length - 1]) {
        const a = point(i, j - 1, -1),
          b = point(i, j - 1, 1),
          c = point(i, j, 1),
          d = point(i, j, -1);
        if (i === 0) quad(a, d, c, b);
        else quad(a, b, c, d);
      }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
    g.computeVertexNormals();
    p.put(g, bands[j][3], V());
  }
  // Mooring bitts and a coil of line tucked inside the bow.
  for (const y of [1.92, 2.21]) p.box(0, y, -5.59, 3.04, 0.065, 0.07, rail);
  p.cyl(0, 1.87, 4.69, 0.127, 0.5, navy, 0, 0, 0, 8);
  p.cyl(0, 2.14, 4.69, 0.19, 0.077, navy, 0, 0, 0, 8);
  for (const r of [0.27, 0.39]) p.ring(0.48, 1.71, 3.92, r, 0.061, rail, HALF + 0.1, 0, 0, 10);
  for (const side of [-1, 1]) {
    for (let i = 0; i < sections.length; i++) {
      const [z, w, h] = sections[i],
        x = w * side;
      p.rod([x, 1.4 + h, z], [x, 2.09 + h, z], 0.039, ivory);
      if (!i) continue;
      const [z0, w0, h0] = sections[i - 1];
      for (const y of [1.8, 2.09])
        p.rod([x, y + h, z], [side * w0, y + h0, z0], y === 1.8 ? 0.022 : 0.038, rail, 5);
    }
    for (const z of [-3.48, -1.78, 1.82]) {
      const x = side * (z < -3 ? 2 : 2.11);
      p.rod([x, 0.98, z], [x, 1.81, z + 0.08], 0.028, rail);
      p.ring(x, 0.82, z, 0.236, 0.089, 0x263642, 0, HALF, 0, 10);
    }
  }
}

// A one-piece cabin shell for each deck, with separate illuminated panes.
function cabin(p, glass, y, z, w, l, height, colour, n) {
  const top = y + height,
    mid = top - 0.55;
  p.box(0, y + height / 2, z, w, height, l, ivory, 0.1);
  p.box(0, y + 0.21, z, w + 0.05, 0.17, l + 0.06, colour);
  p.box(0, top + 0.03, z, w + 0.52, 0.17, l + 0.62, colour, 0.065);
  p.box(0, top + 0.145, z, w + 0.35, 0.084, l + 0.42, ivory);
  for (const s of [-1, 1]) {
    const x = s * (w / 2 + 0.01),
      front = z + s * (l / 2 + 0.018);
    for (let i = 0; i < n; i++) {
      const a = z + l * ((i + 0.5) / n - 0.5);
      p.box(x, mid, a, 0.055, 0.83, (l - 0.31) / n, navy);
      glass.box(x * 1.025, mid, a, 0.044, 0.68, (l - 0.31) / n - 0.16, ivory);
    }
    p.box(0, mid, front, w - 0.14, 0.86, 0.052, navy);
    for (let j = -1; j <= 1; j++)
      glass.box((j * (w - 0.18)) / 3, mid, front + 0.024 * s, (w - 0.56) / 3, 0.68, 0.058, ivory);
  }
}

function boat(colour, trim, ferry, solid, lights) {
  const group = new T.Group();
  const p = new Paint(),
    glass = new Paint();
  hull(p, colour, trim);
  if (ferry) {
    cabin(p, glass, 1.45, -0.61, 3.2, 7.03, 1.88, colour, 6);
    cabin(p, glass, 3.52, 1.55, 2.46, 2.07, 1.58, colour, 2);
    // Upper promenade, two long benches and a banded exhaust stack.
    for (const s of [-1, 1]) {
      p.box(s * 0.94, 3.82, -1.77, 0.49, 0.16, 3.3, oak);
      for (const z of [-0.26, -3.18]) p.box(s * 0.94, 3.68, z, 0.35, 0.31, 0.12, navy);
      p.box(s * 1.16, 4.11, -1.77, 0.116, 0.41, 3.3, oak);
      for (let i = 0; i < 6; i++) p.cyl(s * 1.68, 3.84, 0.37 - i * 0.9, 0.033, 0.85, ivory, 0, 0, 0, 6);
      for (const y of [3.95, 4.25]) p.box(s * 1.68, y, -1.88, 0.06, 0.072, 4.57, rail);
    }
    for (const [h, r, len, c] of [
      [4.32, 0.44, 1.76, trim],
      [4.88, 0.46, 0.19, ivory],
      [5.25, 0.48, 0.44, navy],
    ])
      p.cyl(0, h, -1.66 - 0.22 * (h - 4.32), r, len, c, -0.22);
    for (const y of [3.95, 4.25]) p.box(0, y, -4.14, 3.4, 0.07, 0.062, rail);
    // A passenger in a straw hat by the stern.
    p.cyl(0.65, 3.92, -3.77, 0.24, 0.96, red, 0, 0, 0, 8, 1.45);
    p.cyl(0.65, 4.22, -3.77, 0.279, 0.087, ivory);
    for (const s of [-1, 1]) {
      p.rod([0.65 + s * 0.2, 4.25, -3.78], [0.65 + s * 0.34, 4.18, -4.09], 0.087, red);
      p.orb(0.65 + s * 0.34, 4.18, -4.095, 0.086, 0.083, 0.091, 0xedaf7b, 0, 0, 0, 6);
    }
    p.orb(0.65, 4.535, -3.68, 0.25, 0.28, 0.219, 0x653e2c, 0, 0, 0, 7);
    p.orb(0.65, 4.57, -3.77, 0.237, 0.25, 0.237, 0xedaf7b, 0, 0, 0, 7);
    p.cyl(0.65, 4.738, -3.77, 0.415, 0.068, gold);
    p.cyl(0.65, 4.831, -3.77, 0.208, 0.16, oak);
    // Bags waiting to be unloaded, in the shade of the rear windows.
    for (let i = 0; i < 2; i++) {
      const x = -0.71 + 0.72 * i;
      p.box(x, 1.79, -4.73, 0.64, 0.54, 0.44, i === 0 ? 0x9b492f : 0x256460, 0.05);
      p.ring(x, 2.06, -4.73, 0.093, 0.024, navy, 0, 0, 0, 7);
      for (const a of [-0.18, 0.18]) p.box(x + a, 1.79, -4.73, 0.046, 0.551, 0.45, rail);
    }
  } else {
    cabin(p, glass, 1.45, 1.16, 2.69, 2.69, 1.96, trim, 2);
    // A net drum suspended between the stern posts, and two catch boxes.
    p.cyl(0, 2.08, -2.94, 0.52, 2.53, 0x4c8576, 0, 0, HALF);
    for (let i = -4; i <= 4; i++) p.cyl(i * 0.286, 2.08, -2.94, 0.55, 0.055, rail, 0, 0, HALF);
    p.box(0, 4.36, -3.33, 3.29, 0.15, 0.22, trim);
    for (const s of [-1, 1]) {
      p.cyl(s * 1.23, 2.08, -2.94, 0.66, 0.14, navy, 0, 0, HALF);
      p.rod([s * 1.46, 1.48, -2.84], [s * 1.46, 4.35, -3.33], 0.078, trim);
      p.rod([s * 1.46, 1.48, -4.82], [s * 1.46, 4.35, -3.33], 0.051, rail);
      p.rod([s * 1.46, 4.35, -3.33], [0, 5.34, 1.45], 0.024, navy, 5);
      for (let i = 0; i < 3; i++)
        p.orb(s * (1.12 - i * 0.39), 4.01, -3.35, 0.182, 0.22, 0.182, i === 1 ? ivory : red, 0, 0, 0, 6);
      p.box(s * 0.79, 1.8, -1.12, 1.28, 0.64, 1.11, 0x2e8697);
      p.box(s * 0.79, 2.08, -1.12, 1.36, 0.09, 1.18, ivory);
      p.box(s * 0.79, 2.123, -1.12, 1.22, 0.047, 1.02, 0x416074);
      for (let i = 0; i < 3; i++)
        p.orb(s * 0.79, 2.17, -1.44 + i * 0.31, 0.44, 0.093, 0.12, 0xadd5cc, 0, 0.3 * i, 0, 6);
    }
    p.cyl(-0.65, 3.97, 0.25, 0.146, 1.1, navy, -0.21);
    // The deckhand at the winch wears a yellow oilskin and a knit cap.
    p.cyl(-0.56, 2.06, -3.87, 0.29, 1.12, gold, 0, 0, 0, 8, 1.16);
    p.orb(-0.56, 2.75, -3.87, 0.24, 0.26, 0.235, 0xdb9055, 0, 0, 0, 7);
    p.orb(-0.56, 2.91, -3.87, 0.275, 0.19, 0.26, navy, 0, 0, 0, 7);
    for (const s of [-1, 1])
      p.rod([-0.56 + 0.23 * s, 2.43, -3.86], [-0.56 + 0.32 * s, 2.28, -3.46], 0.105, gold);
  }
  const top = ferry ? 6.6 : 5.95;
  p.cyl(0, top - 1.03, 1.45, 0.049, 2.06, navy, 0, 0, 0, 7, 1.86);
  p.box(0, top - 0.72, 1.45, 1.68, 0.073, 0.09, ivory);
  glass.orb(0, top + 0.05, 1.45, 0.118, 0.164, 0.118, ivory, 0, 0, 0, 7);
  p.rod([0, top - 0.72, 1.45], [0, 2.72, 6.25], 0.017, navy, 5);
  // Fold the pennant around its halyard.
  p.box(-0.047, top - 0.31, 1.135, 0.045, 0.46, 0.65, red, 0, 0.15);
  p.box(-0.043, top - 0.31, 0.575, 0.045, 0.44, 0.515, red, 0.06, -0.22);
  p.box(-0.032, top - 0.31, 1.21, 0.055, 0.46, 0.166, ivory, 0, 0.15);
  for (const s of [-1, 1]) {
    const x = s * (ferry ? 1.74 : 1.52);
    glass.orb(s * 0.79, top - 0.61, 1.45, 0.1, 0.117, 0.097, ivory, 0, 0, 0, 6);
    p.ring(x, 2.29, ferry ? -2.92 : 0.34, 0.327, 0.105, red, 0, HALF);
    for (let i = 0; i < 4; i++) {
      const a = i * HALF + 0.76;
      p.cyl(
        x,
        2.29 + 0.327 * Math.cos(a),
        (ferry ? -2.92 : 0.34) + 0.327 * Math.sin(a),
        0.11,
        0.13,
        ivory,
        a + HALF,
        0,
        0,
        6
      );
    }
  }
  p.finish(solid, group, ferry ? '海峡渡轮' : '归港渔船');
  const panes = glass.finish(lights, group, '船舱与桅灯').geometry.attributes;
  // Keep a little sky at the top of each pane, even in the small reflections.
  for (let i = 0; i < panes.position.count; i++) {
    const y = panes.position.getY(i);
    const lower = y < 3.85,
      base = ferry ? (lower ? 2.78 : 4.55) : 2.86;
    const v = y > (ferry ? 5.2 : 4.1) ? 2.4 : y > base ? 1.3 : 0.63;
    panes.color.setXYZ(i, v, v, v);
  }
  return group;
}

// A narrow strip draped over the same waves as marine.js. In wake space
// uv.x is signed distance from the keel and uv.y is distance aft of the bow.
const wakeVertex = `
  uniform float clock;
  varying vec2 metres;
  void main(){
    metres=uv;
    vec2 xz=position.xz;
    float roll=sin(dot(xz,vec2(.27,.38))+clock*1.18)*.109
       +sin(dot(xz,vec2(-.595,.32))+clock*1.42)*.062
       +sin(dot(xz,vec2(-.12,1.38))-clock*1.86)*.035;
    float water=roll*(1.-smoothstep(38.,128.,length(cameraPosition.xz-xz)));
    gl_Position=projectionMatrix*viewMatrix*vec4(xz.x,water+.068,xz.y,1.);
    // Bias towards the lens without raising the foam above the waterline.
    // The ocean uses longer triangles than this strip at grazing angles.
    gl_Position.z+=projectionMatrix[3].z*.008;
  }`;
const wakeFragment = `
  uniform float power, clock, night, fade;
  varying vec2 metres;
  void main() {
    float aft=metres.y, side=abs(metres.x), flow=aft-4.8*clock;
    float ripple=.44*sin(flow*2.7+metres.x)+.38*sin(metres.x*4.5-flow*1.3)
                +.24*cos(6.8*metres.x-flow*3.8);
    float off=side-min(.76*aft,1.03+.215*aft)+.22*ripple;
    float edge=1.-smoothstep(.07,.37+aft*.02,abs(off));
    float wash=(1.-smoothstep(.68,2.55+.055*aft,side))*smoothstep(10.,13.,aft);
    float fizz=.62+.2*ripple+.18*sin(6.*off+flow+2.*ripple);
    float foam=(edge*fizz+.76*wash*fizz*fizz)*power;
    float shade=(1.-smoothstep(1.8,3.15,side))*smoothstep(1.,4.,aft)*(1.-smoothstep(11.,13.,aft));
    float alpha=(foam+.22*shade)*smoothstep(-.5,1.,aft)*(1.-smoothstep(6.,36.,aft));
    vec3 tint=mix(vec3(.58,.93,.92),vec3(.12,.43,.56),night);
    gl_FragColor=vec4(mix(vec3(.024,.18,.17),tint,smoothstep(.0,.27,foam)),alpha*fade);
    #include <colorspace_fragment>
  }`;
function makeWake(scene, sample) {
  const columns = 9;
  const positions = new T.BufferAttribute(new Float32Array(37 * columns * 3), 3).setUsage(T.DynamicDrawUsage);
  const uv = [],
    idx = [];
  for (let i = 0; i <= 36; i++) {
    const width = 3.4 + 0.223 * i;
    for (let k = 0; k < columns; k++) {
      const j = i * columns + k;
      uv.push(width * ((k * 2) / (columns - 1) - 1), i);
      if (i && k) idx.push(j - columns - 1, j - columns, j - 1, j - 1, j - columns, j);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', positions);
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  const u = { clock: { value: 0 }, power: { value: 0 }, night: { value: 0 }, fade: { value: 1 } };
  const wake = new T.Mesh(
    g,
    new T.ShaderMaterial({
      uniforms: u,
      vertexShader: wakeVertex,
      fragmentShader: wakeFragment,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
    })
  );
  wake.material.forceSinglePass = true;
  wake.name = '船尾浪';
  wake.frustumCulled = false;
  scene.add(wake);
  const p = V(),
    next = V(),
    dir = V(),
    back = V();
  return (distance, forward, origin, size, power, time, night, fade) => {
    wake.visible = fade > 0;
    if (!wake.visible) return;
    u.fade.value = fade;
    u.clock.value = time;
    u.night.value = night;
    u.power.value = power;
    // Keep the wash snug to the bow. Follow the curved course once clear
    // of the propeller so the wake trails behind turns instead of swinging.
    p.copy(origin).addScaledVector(forward, 6.4 * size);
    dir.copy(forward);
    for (let i = 0; i <= 36; i++) {
      if (i > 10) {
        // Limit curvature to keep the inner edge from folding at tight turns.
        const at = distance - (i - 6.4) * size,
          limit = 0.76 / (3.4 + 0.223 * i);
        sample(at + 3, next)
          .sub(sample(at - 3, back))
          .normalize();
        const bend = clamp(dir.z * next.x - dir.x * next.z, -limit, limit);
        dir.set(dir.x + bend * dir.z, 0, dir.z - bend * dir.x).normalize();
      }
      for (let k = 0; k < columns; k++) {
        const j = i * columns + k,
          offset = uv[j * 2] * size;
        positions.setXYZ(j, p.x + offset * dir.z, 0, p.z - offset * dir.x);
      }
      p.addScaledVector(dir, -size);
    }
    positions.needsUpdate = true;
  };
}

// Routes use the same seaward and along-track axes as the station views.
// The first point is the slowest part of each circuit, by the harbour wall
// where there is one. The inner channel at Whale Harbor belongs to dolphins.
// The trawler crosses the window on the first automatic trip at sunset,
// then turns back toward the port cranes.
const routes = [
  {
    station: 0,
    offset: 0,
    ferry: true,
    colours: [0x187c78, 0xf19c32],
    size: 1,
    period: 85,
    crossing: 1.55,
    points: [
      [73, -19],
      [56, -36],
      [33, -32],
      [23, -10],
      [23, 12],
      [34, 31],
      [49, 32],
      [52, 12],
      [64, -2],
    ],
  },
  {
    station: 2,
    offset: 0,
    ferry: false,
    colours: [0x1d5f7e, 0xffa736],
    size: 1.04,
    period: 51,
    crossing: 6.99,
    points: [
      [76, 27],
      [67, 8],
      [59, -25],
      [44, -40],
      [36, -36],
      [37, -16],
      [41, 2],
      [46, 29],
      [54, 42],
      [70, 43],
    ],
  },
  {
    station: 3,
    offset: -36,
    ferry: false,
    colours: [0xc34a32, 0x227e83],
    size: 1.26,
    period: 71,
    crossing: 9.7,
    points: [
      [163, -16],
      [150, -31],
      [114, -43],
      [75, -48],
      [62, -32],
      [59, -3],
      [59, 21],
      [63, 40],
      [79, 57],
      [112, 59],
      [130, 39],
      [135, 10],
      [152, 1],
    ],
  },
  {
    station: 5,
    offset: -15,
    ferry: true,
    colours: [0x20466e, 0xde5037],
    size: 1.15,
    period: 67.35,
    crossing: 9,
    points: [
      [87, -20],
      [77, -42],
      [53, -52],
      [35, -38],
      [31, -13],
      [31.8, 1.6],
      [43, 6.5],
      [62, 4],
      [79, -3],
    ],
  },
];
function launch(scene, root, windowColour, route) {
  const solid = new T.MeshLambertMaterial({ vertexColors: true, alphaHash: true });
  const lights = new T.MeshBasicMaterial({ vertexColors: true, alphaHash: true });
  lights.color = windowColour;
  const { station, offset, points, colours, ferry, size, period, crossing } = route;
  const hull = boat(...colours, ferry, solid, lights);
  root.add(hull);
  hull.name = stops[station].name;
  hull.scale.setScalar(size);
  const anchor = frame(stops[station].s + offset);
  const path = new T.CatmullRomCurve3(
    points.map(([x, z]) => anchor.local(-x, 0, z).setY(0)),
    true
  );
  // Equal-distance samples are shared by the boat's motion and its wake.
  const length = path.getLength(),
    count = Math.ceil(length * 1.6),
    samples = path.getSpacedPoints(count);
  function sample(d, out) {
    const f = mod(d / length, 1) * count,
      i = Math.floor(f);
    return out.copy(samples[i]).lerp(samples[i + 1], f - i);
  }
  const wake = makeWake(scene, sample);
  const forward = V(),
    p = V(),
    q = V(),
    fwd = anchor.f.clone().setY(0).normalize();
  let at = 0;
  for (let i = 1; i < count; i++) {
    if (
      p.subVectors(samples[i - 1], anchor.p).dot(fwd) <= 0 &&
      p.subVectors(samples[i], anchor.p).dot(fwd) > 0
    ) {
      at = i / count;
      break;
    }
  }
  const progress = (t) => t - (0.81 * Math.sin(TAU * t)) / TAU;
  let lo = 0,
    hi = 1;
  for (let i = 0; i < 12; i++) {
    const t = (lo + hi) * 0.5;
    if (progress(t) < at) lo = t;
    else hi = t;
  }
  const start = (lo + hi) * 0.5;
  hull.rotation.order = 'YXZ';
  return (time, camera, night, rain, reduced, waterTime) => {
    const t = start + (reduced ? 0 : (time - crossing) / period);
    const d = length * progress(t),
      power = (1 - 0.81 * Math.cos(t * TAU)) / 1.81;
    sample(d, hull.position);
    const distance = hull.position.distanceTo(camera.position);
    forward.subVectors(sample(d + 1.8, p), sample(d - 1.8, q)).normalize();
    const { x, z } = hull.position;
    // On a low orbit the lens can cross a shipping lane. Fade against a
    // capsule along the keel, keeping the side view from the tram untouched.
    const delta = p.subVectors(camera.position, hull.position).divideScalar(size);
    const side = delta.x * forward.z - delta.z * forward.x;
    const end = Math.max(0, Math.abs(delta.dot(forward)) - 4.1);
    const above = Math.max(0, delta.y - 4.9);
    const separation = Math.sqrt(side * side + end * end + above * above);
    const fade = smooth((separation - 2.45) / 2.1);
    solid.opacity = lights.opacity = fade;
    hull.visible = distance < 265 && fade > 0;
    const roll = reduced ? 0 : Math.sin(x * 0.27 + z * 0.38 + waterTime * 1.18);
    const chop = reduced ? 0 : Math.sin(-x * 0.595 + z * 0.32 + waterTime * 1.42);
    hull.position.y = (0.067 * roll + 0.031 * chop) * (1 - smooth((distance - 38) / 90));
    hull.rotation.set(
      0.022 * chop - 0.012 * power,
      Math.atan2(forward.x, forward.z),
      (0.026 + 0.016 * rain) * roll
    );
    wake(d, forward, hull.position, size, reduced ? 0 : power, waterTime, night, distance < 159 ? fade : 0);
  };
}

export function makeBoatLife(scene) {
  const root = new T.Group();
  root.name = '近海航线';
  scene.add(root);
  const windowColour = new T.Color();
  const sky = new T.Color(0x458599),
    amber = new T.Color(0xffc464);
  const fleet = routes.map((route) => launch(scene, root, windowColour, route));
  function update(time, camera, phase, rain, reduced, waterTime = time) {
    const night = 1 - smooth(Math.abs(phase - 3));
    windowColour
      .copy(sky)
      .lerp(amber, Math.max(0.38 * rain, smooth((phase - 1.53) * 2.25) * smooth((4 - phase) * 2)));
    for (const move of fleet) move(time, camera, night, rain, reduced, waterTime);
  }
  update.root = root;
  return update;
}
