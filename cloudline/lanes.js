import * as T from 'three';
import { Paint, portrait, localLight } from './tram.js';
import { clamp, smooth, V } from './line.js';

const { abs, atan2, cos, PI, sin, sqrt } = Math;
const ink = 0x242933,
  cream = 0xffefca,
  chrome = 0xa2b9ae,
  saddle = 0x7e3924,
  brass = 0xe69537;
const radius = 0.324,
  axle = 0.532;
const kits = [
  // rider, jacket, scarf, enamel, hair, skin
  [1, 0x166f73, 0xea462c, 0xd73d29, 0x503222, 0xffc396],
  [2, 0xe9582d, 0xffc22b, 0x166e68, 0x472824, 0xda966e],
  [7, 0x458290, 0xe74637, 0xd53c35, 0x773621, 0xffc392],
  [10, 0xffaa1f, 0x225988, 0x27898b, 0x3c2829, 0xe7a173],
  [3, 0xc44465, 0xffcc64, 0x247867, 0x65515b, 0xffc9a3],
  [5, 0x496ba8, 0xfe8150, 0xef923e, 0x391f24, 0xf5b387],
];

function group(parent, z = 0) {
  const part = new T.Group();
  parent.add(part);
  part.position.z = z;
  return part;
}

// In the hill towns the lane bends inland at the cliff. The four low
// towns have a way around the end of the platform rail, down to the quay.
function deliveryRound(index) {
  const hillside = index === 2 || index === 4;
  const side = [-1, 1, -1, -1, 1, 1][index];
  const path = hillside
    ? [
        [7.11, 8.16],
        [7.44, 9.42],
        [8.8, 9.69],
        [10.55, 9.34],
        [11.58, 7.87],
        [11.47, 4.4],
        [11.56, -2.3],
        [11.17, -5.63],
        [9.35, -6.44],
        [8.87, -7.57],
        [9.78, -8.31],
        [11.62, -7.81],
        [12.18, -5.03],
        [12.07, 0.24],
        [11.94, 5.22],
        [11.53, 6.7],
        [10.3, 7.06],
        [8.1, 7.02],
      ]
    : [
        [5.16, 9.11],
        [5.28, 11.23],
        [6.8, 12.76],
        [7.24, 14.32],
        [6.88, 16.7],
        [6.62, 19.6],
        [6.97, 20.98],
        [8.07, 21.56],
        [9.25, 21.05],
        [9.61, 19.45],
        [7.94, 17.98],
        [7.32, 16.72],
        [7.36, 15.54],
        [8.78, 13.58],
        [8.91, 9.67],
        [8.4, 7.77],
        [7.2, 7.18],
        [5.8, 7.53],
      ];
  const lane = new T.CatmullRomCurve3(
    path.map(([x, z]) => V(x, 0, z * side)),
    true
  );
  const length = lane.getLength();
  function sample(distance, p) {
    lane.getPointAt((((distance / length) % 1) + 1) % 1, p);
    const z = abs(p.z);
    const planks = smooth((7.21 - p.x) / 0.23) * smooth((14.1 - z) / 0.19);
    const paving = hillside ? 0 : smooth((z + 0.171 * (p.x - 4.58) - 13.93) / 0.27);
    const road = Math.max(smooth((1.1 - abs(z - 7.5)) / 0.27), paving);
    const floor = 0.81 + 0.011 * smooth((p.x - 11.1) * 5);
    p.y = T.MathUtils.lerp(T.MathUtils.lerp(floor, 0.842, road), 0.86, planks);
  }
  const rear = V(),
    front = V(),
    ahead = V();
  // Integrate travel time along the curve once, limiting lateral
  // acceleration in the bends. Wheel and pedal phases follow metres.
  const n = 192,
    speeds = [],
    seconds = [0];
  // Synchronise the scenic camera to the open section of the lane.
  const focal = hillside ? V(9.65, 0.842, 7.03 * side) : V(6.77, 0.842, 17.64 * side);
  let nearest = Infinity,
    arrival = 0;
  for (let j = 0; j < n; j++) {
    const s = ((j + 0.5) * length) / n;
    sample(s - 0.8, rear);
    sample(s, front);
    sample(s + 0.8, ahead);
    const turn = Math.hypot(rear.x + ahead.x - 2 * front.x, rear.z + ahead.z - 2 * front.z) / (0.8 * 0.8);
    const speed = clamp(sqrt(2.26 / (0.01 + turn)), 1.22, 3.38 - 0.12 * (index % 3));
    speeds.push(speed);
    seconds.push(seconds[j] + length / n / speed);
    const d = front.distanceToSquared(focal);
    if (d < nearest) {
      nearest = d;
      arrival = (seconds[j] + seconds[j + 1]) * 0.5;
    }
  }
  return (time, bike) => {
    time += arrival - (hillside ? 6.91 : 3);
    const cycles = Math.floor(time / seconds[n]);
    const t = time - cycles * seconds[n];
    let lo = 0,
      hi = n;
    while (hi - lo > 1) {
      const j = (lo + hi) >> 1;
      if (seconds[j] > t) hi = j;
      else lo = j;
    }
    const dt = seconds[hi] - seconds[lo];
    const u = (t - seconds[lo]) / dt;
    const distance = length * (cycles + (lo + u) / n);
    // Blend the sampled speeds across each join so the rider banks smoothly.
    const speed = (speeds[lo] + T.MathUtils.lerp(speeds[(lo + n - 1) % n], speeds[hi % n], u)) * 0.5;
    sample(distance - axle, rear);
    sample(distance + axle, front);
    sample(distance + axle * 3, ahead);
    bike.position.lerpVectors(front, rear, 0.5);
    const yaw = atan2(front.x - rear.x, front.z - rear.z);
    const curve = atan2(ahead.x - front.x, ahead.z - front.z) - yaw;
    bike.rotation.set(atan2(rear.y - front.y, 2 * axle), yaw, 0, 'YXZ');
    return { distance, speed, turn: atan2(sin(curve), cos(curve)) };
  };
}

function wheels(parent, fork, mat) {
  const p = new Paint();
  p.ring(0, 0, 0, 0.294, 0.03, ink, 0, PI / 2, 0, 28);
  p.ring(0, 0, 0, 0.266, 0.012, cream, 0, PI / 2, 0, 28);
  p.cyl(0, 0, 0, 0.041, 0.14, chrome, 0, 0, PI / 2);
  for (let i = 0; i < 10; i++) {
    const a = (i * PI) / 5;
    p.rod([0, 0, 0], [0, 0.265 * cos(a), 0.265 * sin(a)], 0.006, chrome, 4);
  }
  p.orb(0, 0.193, 0, 0.017, 0.027, 0.048, brass, 0, 0, 0, 7);
  const back = p.finish(mat, parent, 'Rear wheel');
  back.position.set(0, radius, -axle);
  const front = back.clone();
  front.name = 'Front wheel';
  front.position.set(0, radius, 0);
  fork.add(front);
  return [back, front];
}

function basket(p, index) {
  const wicker = 0xab5e2b,
    rim = 0xf6b75f;
  p.box(0, 0.872, 0.112, 0.45, 0.245, 0.339, wicker, 0.036);
  for (let i = 0; i < 3; i++) p.box(0, 0.803 + i * 0.085, 0.112, 0.466, 0.036, 0.356, rim, 0.018);
  for (const k of [-1, 1]) {
    p.box(0.203 * k, 0.894, 0.112, 0.028, 0.233, 0.361, 0xce7d3d, 0.012);
    p.box(0.116 * k, 0.894, 0.112, 0.027, 0.235, 0.36, 0xce7d3d, 0.01);
  }
  if (index === 2 || index === 4) {
    // Mixed bunches, tied low enough for the rider to see the road.
    for (let i = 0; i < 7; i++) {
      const a = (2 * PI * i) / 7;
      const x = 0.206 * sin(a),
        z = 0.12 + 0.147 * cos(a),
        y = 1.136 + 0.069 * sin(3 * a);
      p.rod([0, 0.943, 0.119], [x, y, z], 0.014, 0x487446, 5);
      p.orb(
        x,
        1.052,
        z,
        0.056,
        0.109,
        0.045,
        i % 2 ? 0x8faf3a : 0x427948,
        cos(a) * 0.75,
        0,
        -sin(a) * 0.79,
        7
      );
      const petals = index === 4 ? (i % 2 ? 0xff6892 : 0xffc0c0) : i % 2 ? cream : 0xffc128;
      for (let j = 0; j < 5; j++) {
        const h = j * PI * 0.4;
        p.orb(
          x + 0.055 * cos(a) * cos(h),
          y + 0.05 * sin(h),
          z - 0.055 * sin(a) * cos(h),
          0.049,
          0.049,
          0.041,
          petals,
          0,
          0,
          0,
          6
        );
      }
      p.orb(x + 0.034 * sin(a), y, z + 0.034 * cos(a), 0.039, 0.041, 0.039, 0xff882f, 0, 0, 0, 7);
    }
  } else if (index === 1) {
    for (let i = 0; i < 8; i++) {
      const x = ((i % 3) - 1) * 0.135 + (i >= 6 ? 0.063 : 0),
        y = i >= 6 ? 1.116 : 1.021,
        z = i >= 6 ? 0.104 : i < 3 ? 0.035 : 0.181;
      p.orb(x, y, z, 0.084, 0.079, 0.084, i % 2 ? 0xfa7619 : 0xffac12);
      p.orb(x + 0.041, y + 0.078, z, 0.06, 0.018, 0.031, 0x528332, 0, 0, 0.26, 7);
    }
  } else if (index === 3) {
    for (let i = -1; i <= 1; i++) {
      p.orb(0.127 * i, 1.085, 0.112, 0.073, 0.214, 0.071, 0xd07a2c, 0.235, 0, -0.25 * i);
      for (let j = 0; j < 3; j++)
        p.orb(
          i * (0.126 + 0.013 * j),
          1.092 + 0.058 * j,
          0.182 + 0.01 * j,
          0.045,
          0.013,
          0.013,
          0xffcd73,
          0,
          0,
          0.18,
          7
        );
    }
  } else {
    p.box(0, 1.034, 0.111, 0.39, 0.214, 0.265, cream, 0.014, -0.08, 0.08);
    p.box(0.058, 1.039, 0.111, 0.048, 0.216, 0.273, index === 5 ? 0x4a83ce : 0xd43624, 0.004, -0.08, 0.08);
    p.box(0, 1.039, 0.101, 0.397, 0.215, 0.044, index === 5 ? 0x4a83ce : 0xd43624, 0.004, -0.08, 0.08);
  }
}

// A low step-through frame leaves room for the knees and for two
// panniers over the back axle. The front basket turns with the fork.
function bicycle(frame, fork, mat, index) {
  const [, jacket, scarf, enamel] = kits[index];
  const main = new Paint(),
    handle = new Paint(),
    crank = new Paint();
  for (const k of [-1, 1]) {
    const hub = [k * 0.07, radius, -axle];
    main.rod(hub, [k * 0.044, 0.36, 0], 0.019, enamel);
    main.rod(hub, [k * 0.035, 0.728, -0.127], 0.018, enamel);
    main.rod(hub, [k * 0.084, 0.711, -0.727], 0.012, chrome);
    main.box(0.142 * k, 0.601, -0.602, 0.15, 0.282, 0.337, saddle, 0.034);
    main.box(0.145 * k, 0.711, -0.602, 0.171, 0.103, 0.35, enamel, 0.027);
    main.box(0.23 * k, 0.673, -0.602, 0.016, 0.104, 0.051, 0xd77c42, 0.008);
    main.orb(0.243 * k, 0.645, -0.602, 0.01, 0.021, 0.021, brass, 0, 0, 0, 6);
    handle.rod([k * 0.072, radius, 0], [k * 0.045, 0.686, -0.048], 0.022, enamel);
    handle.rod([k * 0.05, 0.411, -0.01], [k * 0.13, 0.77, 0.162], 0.009, chrome);
    handle.rod([0, 1.032, -0.076], [k * 0.219, 1.108, -0.15], 0.017, chrome);
    handle.rod([k * 0.183, 1.098, -0.143], [k * 0.302, 1.118, -0.18], 0.025, saddle);
    crank.rod([0.088 * k, 0, 0], [0.088 * k, 0.154 * k, 0], 0.019, ink);
    crank.rod([0.084 * k, 0.154 * k, 0], [0.161 * k, 0.154 * k, 0], 0.021, chrome);
  }
  main.rod([0, 0.36, 0], [0, 0.859, -0.159], 0.031, enamel);
  main.rod([0, 0.735, -0.135], [0, 0.932, -0.18], 0.018, chrome);
  main.tube(
    [
      [0, 0.36, 0],
      [0, 0.4, 0.212],
      [0, 0.762, 0.457],
    ],
    0.032,
    enamel,
    9
  );
  main.rod([-0.05, 0.395, 0], [-0.05, 0.369, -axle], 0.041, 0x58615a);
  main.orb(0, 0.9, -0.161, 0.135, 0.052, 0.163, saddle);
  main.ring(0.068, 0.356, 0, 0.098, 0.016, ink, 0, PI / 2);
  main.box(0, 0.712, -0.573, 0.26, 0.029, 0.438, chrome, 0.01);
  main.box(0, 0.705, -0.791, 0.115, 0.072, 0.053, 0xdf3022, 0.017);
  main.tube(
    [
      [0, 0.387, -0.868],
      [0, 0.602, -0.777],
      [0, 0.669, -axle],
      [0, 0.576, -0.287],
    ],
    0.027,
    enamel
  );
  main.rod([0, 0.682, 0.464], [0, 0.947, 0.458], 0.042, enamel);
  handle.rod([0, 0.641, -0.046], [0, 1.038, -0.076], 0.025, chrome);
  handle.orb(0.14, 1.129, -0.128, 0.045, 0.032, 0.045, brass);
  handle.rod([0, 0.707, 0.132], [0, 0.713, 0.243], 0.061, ink);
  basket(handle, index);

  // Seat, jacket and neckerchief, inclined towards the bars.
  main.orb(0, 1.003, -0.163, 0.183, 0.121, 0.137, 0x334256);
  main.cyl(0, 1.215, -0.086, 0.175, 0.385, jacket, 0.36, 0, 0, 12, 1.14);
  main.orb(0, 1.366, -0.027, 0.217, 0.108, 0.177, jacket, 0.31);
  main.cyl(0, 1.45, 0.015, 0.089, 0.126, 0xffbd91, 0.31);
  main.ring(0, 1.442, 0.016, 0.132, 0.038, scarf, PI * 0.5 + 0.16);
  main.tube(
    [
      [0, 1.446, -0.119],
      [-0.061, 1.371, -0.249],
      [-0.089, 1.394, -0.402],
    ],
    0.043,
    scarf,
    7
  );
  for (const k of [-1, 1]) {
    main.rod([0.129 * k, 1.395, 0.109], [0.169 * k, 1.09, -0.023], 0.021, saddle);
    main.rod([0.118 * k, 1.386, -0.163], [0.142 * k, 1.161, -0.229], 0.016, saddle);
  }
  main.box(0, 1.227, -0.286, 0.259, 0.25, 0.142, 0x984934, 0.033, 0.32);
  for (let i = 0; i < 3; i++)
    main.orb(0, 1.327 - i * 0.09, 0.148 - i * 0.034, 0.02, 0.02, 0.015, brass, 0, 0, 0, 7);
  main.box(0, 1.289, -0.31, 0.282, 0.103, 0.14, 0xdf8039, 0.021, 0.32);
  main.orb(0, 1.245, -0.399, 0.019, 0.019, 0.01, brass);
  main.finish(mat, frame, 'Enamel step-through');
  handle.finish(mat, fork, 'Steering and delivery basket');
  const pedals = crank.finish(mat, frame, 'Pedals');
  pedals.position.y = 0.356;
  const glow = new Paint();
  glow.orb(0, 0.716, 0.244, 0.052, 0.052, 0.034, 0xffed9d);
  const lamp = glow.finish(new T.MeshBasicMaterial({ vertexColors: true }), fork, 'Headlamp');
  const [back, front] = wheels(frame, fork, mat);
  return (distance, angle, lit) => {
    back.rotation.x = front.rotation.x = distance / radius;
    pedals.rotation.x = angle;
    lamp.material.color.setScalar(0.58 + lit * 2.4);
  };
}

function cyclist(frame, mat, index) {
  const [style, jacket, scarf, , hair, skin] = kits[index];
  const face = new Paint(),
    eyes = new Paint(),
    cape = new Paint();
  portrait({ body: new Paint(), face, eyes, index: style, height: 1, skin, hair, scarf });
  if ([1, 5, 10].includes(style)) {
    face.orb(0, 0.181, -0.015, 0.235, 0.127, 0.244, scarf, 0, 0, 0, 16);
    face.cyl(0, 0.14, -0.012, 0.235, 0.047, scarf, 0, 0, 0, 20);
    face.ring(0, 0.169, -0.012, 0.234, 0.008, cream, PI / 2, 0, 0, 24);
    face.orb(0, 0.126, 0.185, 0.192, 0.019, 0.135, scarf, 0.055);
    face.orb(0, 0.217, 0.224, 0.034, 0.034, 0.014, brass, 0, 0, 0, 8);
  }
  const head = face.finish(mat, frame, 'Local courier');
  const gaze = eyes.finish(mat, head, 'Glance');
  const yellow = 0xffb41f;
  cape.cyl(0, 1.308, -0.058, 0.151, 0.336, yellow, 0.291, 0, 0, 16, 2.33);
  cape.cyl(0, 1.158, -0.103, 0.341, 0.026, cream, 0.291, 0, 0, 16, 1.036);
  cape.orb(0, 1.486, -0.147, 0.209, 0.137, 0.153, yellow, 0.33);
  cape.ring(0, 1.466, 0.014, 0.144, 0.037, yellow, PI * 0.5 + 0.13);
  const coat = cape.finish(mat, frame, 'Oilskin');
  const pants = 0x334256;
  const shoe = new Paint(),
    upper = new Paint(),
    sleeve = new Paint(),
    shoulder = new Paint();
  shoe.box(0, -0.063, 0.018, 0.113, 0.034, 0.154, ink, 0.013);
  shoe.box(0, -0.039, 0.009, 0.127, 0.032, 0.228, cream, 0.014);
  shoe.orb(0, 0.002, 0.006, 0.064, 0.061, 0.116, scarf);
  shoe.box(0, 0.048, 0.053, 0.118, 0.017, 0.031, cream, 0.007, 0.357);
  upper.cyl(0, 0.01, 0, 0.084, 1, pants, 0, 0, 0, 9, 0.79);
  upper.orb(0, -0.475, 0, 0.068, 0.171, 0.069, pants, 0, 0, 0, 8);
  shoulder.cyl(0, 0, 0, 0.078, 1, jacket, 0, 0, 0, 9, 0.93);
  shoulder.orb(0, 0.5, 0, 0.077, 0.316, 0.077, jacket, 0, 0, 0, 8);
  sleeve.cyl(0, 0, 0, 0.074, 1, jacket, 0, 0, 0, 9, 0.9);
  sleeve.orb(0, 0.492, 0, 0.075, 0.29, 0.075, jacket, 0, 0, 0, 8);
  sleeve.cyl(0, -0.405, 0, 0.069, 0.178, cream, 0, 0, 0, 9);
  sleeve.orb(0, -0.58, 0, 0.057, 0.249, 0.059, skin, 0, 0, 0, 8);
  const make = (p, n, label) => {
    const template = p.finish(mat, frame, label);
    template.removeFromParent();
    const mesh = new T.InstancedMesh(template.geometry, mat, n);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.name = label;
    mesh.boundingSphere = new T.Sphere(V(0, 1, 0), 1.28);
    frame.add(mesh);
    return mesh;
  };
  const legs = make(upper, 4, 'Trouser legs'),
    arms = make(sleeve, 2, 'Sleeves'),
    shoulders = make(shoulder, 2, 'Upper arms'),
    shoes = make(shoe, 2, 'Shoes');
  const up = V(0, 1, 0),
    temp = new T.Object3D(),
    axis = V(),
    a = V(),
    b = V(),
    knee = V();
  function segment(mesh, i, hi, lo) {
    axis.subVectors(hi, lo);
    temp.position.lerpVectors(hi, lo, 0.5);
    temp.scale.set(1, axis.length(), 1);
    temp.quaternion.setFromUnitVectors(up, axis.normalize());
    temp.updateMatrix();
    mesh.setMatrixAt(i, temp.matrix);
  }
  return (angle, steer, glance, rain, time) => {
    coat.visible = rain;
    const blink = smooth((0.128 - abs(((time + index * 0.317) % 3.71) - 1.24)) / 0.103);
    gaze.scale.y = 1 - 0.938 * blink;
    gaze.position.y = -0.031 * blink;
    head.position.set(0.009 * sin(angle), 1.654 + 0.01 * cos(2 * angle), 0.074);
    head.rotation.set(0.06 + 0.028 * sin(angle * 2), steer * 0.71 + glance, -0.044 * sin(angle), 'YXZ');
    // The ankle stays on the crank. Find the other corner of the
    // two-link triangle in the vertical plane, always knee forwards.
    for (let i = 0; i < 2; i++) {
      const k = 2 * i - 1;
      a.set(k * 0.135, 1.001, -0.156);
      b.set(k * 0.135, 0.418 + 0.154 * k * cos(angle), 0.154 * k * sin(angle));
      temp.scale.setScalar(1);
      temp.rotation.set(-0.119 * k * cos(angle), 0, 0);
      temp.position.copy(b);
      temp.updateMatrix();
      shoes.setMatrixAt(i, temp.matrix);
      axis.subVectors(a, b);
      const reach = axis.length();
      const bend = sqrt(Math.max(0, 0.395 ** 2 - 0.25 * reach ** 2)) / reach;
      knee.lerpVectors(a, b, 0.5);
      knee.y -= axis.z * bend;
      knee.z += axis.y * bend;
      segment(legs, 2 * i, a, knee);
      segment(legs, 2 * i + 1, knee, b);
      a.set(k * 0.16, 1.368, -0.014);
      b.set(k * 0.244, 1.121, -0.16).applyAxisAngle(up, steer);
      b.z += axle;
      const elbow = knee.lerpVectors(a, b, 0.5);
      elbow.y -= 0.069;
      elbow.z -= 0.053;
      elbow.x += k * 0.029;
      segment(shoulders, i, a, elbow);
      segment(arms, i, elbow, b);
    }
    shoulders.instanceMatrix.needsUpdate =
      legs.instanceMatrix.needsUpdate =
      arms.instanceMatrix.needsUpdate =
      shoes.instanceMatrix.needsUpdate =
        true;
  };
}

// The two dark patches meet the tyres while the larger one softly
// anchors the rider. The headlamp shines on the pavement ahead.
function ground(parent, fork) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 128;
  const c = canvas.getContext('2d');
  for (const [z, width, height, alpha] of [
    [64, 32, 62, 0.33],
    [30, 7, 16, 0.67],
    [98, 7, 16, 0.67],
  ]) {
    c.save();
    c.translate(32, z);
    c.scale(width, height);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, 'rgba(0,0,0,' + alpha + ')');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  }
  const mat = new T.MeshBasicMaterial({
    map: new T.CanvasTexture(canvas),
    transparent: true,
    depthWrite: false,
  });
  const shade = new T.Mesh(new T.PlaneGeometry(1, 2), mat);
  shade.position.y = 0.009;
  shade.rotation.x = -PI / 2;
  parent.add(shade);
  const pool = document.createElement('canvas');
  pool.width = 64;
  pool.height = 128;
  const lamp = pool.getContext('2d');
  const spot = lamp.createRadialGradient(32, 64, 0, 32, 64, 33);
  spot.addColorStop(0, '#ffbd69');
  spot.addColorStop(1, 'rgba(255,185,110,0)');
  lamp.fillStyle = spot;
  lamp.fillRect(0, 0, 64, 128);
  const light = new T.Mesh(
    new T.PlaneGeometry(1.12, 4.3),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(pool),
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    })
  );
  parent.add(light);
  const halo = new T.Sprite(
    new T.SpriteMaterial({
      map: light.material.map,
      depthWrite: false,
      transparent: true,
      blending: T.AdditiveBlending,
    })
  );
  halo.position.set(0, 0.716, 0.287);
  halo.scale.set(0.386, 0.482, 1);
  fork.add(halo);
  return (steer, level) => {
    halo.visible = light.visible = level > 0.02;
    halo.material.opacity = 0.77 * level;
    light.material.opacity = 0.44 * level;
    light.position.set(1.21 * sin(steer), 0.017, axle + 1.21 * cos(steer));
    light.rotation.set(-PI / 2, steer, 0, 'YXZ');
  };
}

// On dry days a child waits outside the market or the windmill shop.
// The pinwheel coasts between gusts, and the free hand greets the rider.
function pinwheel(root, index, mat) {
  const market = index === 1;
  const kid = group(root);
  kid.position.set(market ? 8.89 : 12.73, market ? 0.842 : 0.821, market ? 16.72 : -8.82);
  const tint = market ? 0x2a8783 : 0xe2682c;
  const face = new Paint(),
    body = new Paint(),
    hand = new Paint(),
    paper = new Paint();
  const skin = 0xf8b88a;
  portrait({
    body: new Paint(),
    face,
    eyes: face,
    index: market ? 7 : 6,
    height: 0.5,
    skin,
    hair: 0x52301d,
    scarf: tint,
  });
  const head = face.finish(mat, kid, 'Watching the delivery');
  head.position.set(0, 0.945, 0);
  head.scale.setScalar(0.94);
  body.cyl(0, 0.58, 0, 0.141, 0.389, tint, 0, 0, 0, 12, 1.28);
  body.orb(0, 0.716, 0, 0.183, 0.087, 0.137, tint);
  body.ring(0, 0.747, 0.002, 0.114, 0.031, cream, PI / 2);
  body.cyl(0, 0.454, 0, 0.172, 0.039, cream);
  for (let k of [-1, 1]) {
    body.rod([0.076 * k, 0.398, 0], [0.115 * k, 0.116, 0.024 * k], 0.063, ink);
    body.orb(0.117 * k, 0.066, 0.026 + 0.027 * k, 0.081, 0.071, 0.117, 0xb13825);
    body.box(0.117 * k, 0.021, 0.026 + 0.027 * k, 0.158, 0.042, 0.218, cream, 0.018);
  }
  body.rod([0.142, 0.694, 0.012], [0.217, 0.539, 0.18], 0.062, tint);
  body.orb(0.217, 0.539, 0.18, 0.061, 0.061, 0.058, skin);
  body.rod([0.194, 0.431, 0.178], [0.331, 0.888, 0.228], 0.014, brass);
  body.finish(mat, kid, 'Pinwheel keeper');
  const pivot = group(kid);
  pivot.position.set(-0.137, 0.704, 0.011);
  hand.rod([0, 0, 0], [-0.097, -0.198, 0.022], 0.06, tint);
  hand.orb(-0.115, -0.241, 0.031, 0.066, 0.081, 0.053, skin);
  hand.finish(mat, pivot, 'A little wave');
  for (let i = 0; i < 5; i++) {
    const a = i * PI * 0.4;
    paper.orb(
      0.093 * sin(a),
      0.093 * cos(a),
      0,
      0.053,
      0.105,
      0.019,
      [0xea452e, 0xffb027, cream, 0x257885, 0xfc7a52][i],
      0,
      0.314,
      -a - 0.33,
      7
    );
  }
  paper.orb(0, 0, 0.018, 0.041, 0.041, 0.041, brass);
  const toy = paper.finish(mat, kid, 'Paper pinwheel');
  toy.position.set(0.331, 0.888, 0.252);
  const shadow = new T.Mesh(
    new T.CircleGeometry(0.26, 13),
    new T.MeshBasicMaterial({ color: 0x402813, transparent: true, opacity: 0.22, depthWrite: false })
  );
  shadow.rotation.x = -PI / 2;
  shadow.position.y = 0.008;
  kid.add(shadow);
  const yaw = market ? -0.94 : -1.22;
  return (time, bike, rain, night) => {
    kid.visible = rain < 0.33 && night < 0.65;
    if (!kid.visible) return;
    const x = bike.position.x - kid.position.x,
      z = bike.position.z - kid.position.z;
    const close = smooth((5 - Math.hypot(x, z)) * 0.375);
    const glance = sin(atan2(x, z) - yaw) * close;
    kid.rotation.y = yaw + glance * 0.39;
    head.rotation.set(-0.118 - 0.026 * sin(time * 3), glance * 0.74, 0.062 * cos(time * 2.5));
    pivot.rotation.z = -0.123 - close * (1.607 + 0.321 * sin(time * 7.3));
    toy.rotation.z = 2.8 * time + 0.744 * sin(time * 2.57);
  };
}

export function makeLanes(root, index) {
  const light = localLight(0.445);
  const street = group(root),
    bike = group(street),
    frame = group(bike),
    fork = group(frame, axle);
  bike.name = 'Delivery bicycle';
  const ride = deliveryRound(index),
    spin = bicycle(frame, fork, light.mat, index),
    pedal = cyclist(frame, light.mat, index);
  const contact = ground(bike, fork);
  const child = index === 1 || index === 2 ? pinwheel(street, index, light.mat) : null;
  const hill = index === 2 || index === 4;
  let lastTime, lastLight, lastRain, lastNight;
  return (time, nearby, rain = 0, night = 0, reduced = false, phase = 1) => {
    street.visible = nearby;
    if (!nearby) return;
    const t = reduced ? (hill ? 6.91 : 3) : time;
    const lit = Math.max(night, 0.56 * rain, 0.52 * smooth((phase - 1.55) * 1.94));
    if (t === lastTime && lit === lastLight && rain === lastRain && night === lastNight) return;
    lastTime = t;
    lastLight = lit;
    lastRain = rain;
    lastNight = night;
    light.update(night);
    const { distance, speed, turn } = ride(t, bike);
    const steer = clamp(turn, -0.55, 0.55);
    const angle = distance / (radius * 1.86);
    const glance = clamp((13.55 - abs(bike.position.z)) * 0.4) * clamp((7.1 - bike.position.x) * 0.74);
    frame.rotation.z = -Math.atan(clamp((turn * speed * speed) / 10.4, -0.25, 0.25)) + 0.014 * sin(angle);
    fork.rotation.y = steer;
    spin(distance, angle, lit);
    const cameraGlance = hill
      ? smooth((11.2 - bike.position.x) / 1.4) * smooth((abs(bike.position.z) - 5.9) * 1.3)
      : smooth((abs(bike.position.z) - 14.85) * 0.59);
    const azimuth =
      atan2(
        (hill ? 5.92 : 5.62) - bike.position.x,
        (hill ? 11.34 : 21.35) * Math.sign(bike.position.z) - bike.position.z
      ) - bike.rotation.y;
    const toViewer = sin(azimuth) * smooth(cos(azimuth) + 0.46) * cameraGlance;
    pedal(angle, steer, -0.41 * glance * cos(bike.rotation.y) + 0.59 * toViewer, rain > 0.33, t);
    contact(steer, lit);
    child?.(t, bike, rain, night);
  };
}
