import * as T from 'three';
import { Paint, portrait, localLight } from './tram.js';
import { smooth, V } from './line.js';

const { PI, sin, cos, abs } = Math;
const honey = 0xffc447;
const pulse = (t, start, end, up, down) => smooth((t - start) / up) * smooth((end - t) / down);
const paper = 0xffefcf,
  ink = 0x292639,
  pants = 0x34425a,
  brown = 0x73382a;
const skins = [0xffc498, 0xd58f63, 0xffc79a, 0xffc397, 0xfbb793, 0xebaa77];
const coats = [0xd54e34, 0xfbab21, 0x4fb79c, 0xffbb31, 0xdc5967, 0x648ac7];
const trims = [0x345b6c, 0x356d56, 0xdf552c, 0x196795, 0x5e3846, 0xf6aa44];
const hair = [0x4f3029, 0x28242c, 0x59352e, 0x743c28, 0x342e30, 0x543e3d];
const group = (parent, x = 0, y = 0, z = 0) => {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
};

// The cane runs from the curled fingers past the brim of the hat. Each
// coloured gore has two slopes so the far rim still reads from the cab.
function umbrella(parent, mat, color) {
  const cloth = new Paint();
  cloth.rod([0.265, 0.82, 0.227], [0.11, 2.081, 0.044], 0.014, ink);
  cloth.rod([0.269, 0.8, 0.231], [0.245, 0.99, 0.202], 0.024, brown);
  for (let i = 0; i < 10; i++) {
    const a = (i * PI) / 5;
    for (const [r1, r2, y, h] of [
      [0.01, 0.45, 1.978, 0.096],
      [0.45, 0.754, 1.824, 0.212],
    ]) {
      const wedge = new T.CylinderGeometry(r1, r2, h, 1, 1, true, a, PI / 5);
      cloth.put(wedge, i % 2 ? paper : color, V(0.11, y, 0.044));
      wedge.dispose();
    }
    cloth.orb(0.11 + 0.754 * sin(a), 1.716, 0.044 + 0.754 * cos(a), 0.019, 0.025, 0.019, ink, 0, 0, 0, 6);
  }
  return cloth.finish(mat, parent, 'Striped umbrella');
}

function coat(index, walker) {
  const skin = skins[index],
    color = coats[index],
    trim = trims[index];
  const body = new Paint(),
    face = new Paint();
  const eyes = walker ? face : new Paint();
  const right = walker ? body : new Paint();
  body.cyl(0, 0.742, 0, 0.186, 0.444, color, 0, 0, 0, 20, 1.22);
  body.orb(0, 0.961, 0, 0.237, 0.097, 0.178, color);
  body.cyl(0, 0.54, 0, 0.23, 0.039, trim, 0, 0, 0, 20);
  body.cyl(0, 1.04, 0, 0.087, 0.136, skin);
  body.ring(0, 1.022, 0, 0.144, 0.04, trim, PI * 0.5);
  body.ring(0, 1.007, 0, 0.176, 0.018, trim, 1.49, 0, 0);
  body.rod([-0.114, 1.016, 0.127], [0.025, 0.951, 0.202], 0.043, trim);
  body.rod([0.123, 1.012, 0.132], [0.016, 0.952, 0.198], 0.04, trim);
  body.orb(0.027, 0.954, 0.204, 0.057, 0.05, 0.042, trim);
  for (const k of [-1, 1]) {
    const p = [0.037 + 0.05 * k, 0.855 - 0.018 * k, 0.22];
    body.rod([0.033, 0.946, 0.201], p, 0.027, trim);
    body.rod(p, [p[0] + 0.006 * k, p[1] - 0.016, p[2] + 0.003], 0.027, paper);
  }
  if (!walker) {
    for (let j = 0; j < 3; ++j) {
      const y = 0.628 + j * 0.085,
        z = 0.214 - j * 0.007;
      body.orb(0, y, z, 0.022, 0.021, 0.012, brown);
      body.orb(0, y + 0.004, z + 0.007, 0.018, 0.018, 0.012, 0xffce75);
    }
  }
  right.rod([0.198, 0.969, 0], [0.296, 0.787, 0.071], 0.08, color, 10);
  right.orb(0.293, 0.791, 0.073, 0.081, 0.083, 0.078, color);
  right.rod([0.296, 0.786, 0.071], [0.272, 0.85, 0.179], 0.071, color, 10);
  right.rod([0.275, 0.843, 0.159], [0.268, 0.856, 0.185], 0.072, trim, 10);
  right.rod([0.27, 0.853, 0.18], [0.267, 0.861, 0.195], 0.067, paper, 10);
  right.orb(0.26, 0.888, 0.21, 0.067, 0.069, 0.054, skin);
  right.orb(0.225, 0.907, 0.233, 0.032, 0.034, 0.032, skin);
  if (walker) {
    body.box(0, 0.808, -0.24, 0.364, 0.419, 0.21, brown, 0.05);
    body.box(0, 0.867, -0.33, 0.36, 0.197, 0.076, 0xc17d40, 0.023);
    for (const k of [-1, 1]) {
      body.box(k * 0.093, 0.83, -0.37, 0.038, 0.176, 0.02, trim);
      body.box(k * 0.093, 0.787, -0.38, 0.051, 0.055, 0.015, 0xffb939);
    }
    body.rod([0.257, 0.883, 0.196], [0.197, 1.032, 0.051], 0.022, brown);
    body.rod([0.197, 1.032, 0.051], [0.136, 0.997, -0.191], 0.022, brown);
  }
  portrait({
    index: [0, 10, 8, 7, 5, 11][index],
    skin,
    hair: hair[index],
    scarf: trim,
    face,
    body,
    eyes,
    height: 1.04,
  });
  if (index === 1 || index === 4) face.cyl(0, 0.157, 0.018, 0.241, 0.055, trim, 0, 0, 0, 24);
  if (index === 0) {
    face.cyl(0, 0.162, 0, 0.225, 0.075, trim, 0, 0, 0, 20);
    face.cyl(0, 0.204, 0, 0.243, 0.081, trim, 0, 0, 0, 20, 0.92);
    face.orb(0, 0.129, 0.17, 0.189, 0.024, 0.124, ink);
    face.orb(0, 0.207, 0.228, 0.036, 0.036, 0.014, 0xf2bc4f);
  }
  if (index === 5) {
    face.orb(0, 0.2, 0, 0.211, 0.181, 0.201, 0x506493);
    face.cyl(0, 0.142, 0.009, 0.227, 0.072, trim, 0, 0, 0, 20);
    face.orb(0, 0.389, 0, 0.069, 0.071, 0.071, trim);
  }

  if (!walker) {
    // Round-faced enamel badge and hand stitched trim, specific to each hat.
    if (index === 0) {
      face.cyl(0, 0.173, 0, 0.233, 0.012, 0xffc044, 0, 0, 0, 24);
      face.orb(0, 0.207, 0.243, 0.019, 0.022, 0.006, paper);
    } else if (index === 1 || index === 4) {
      face.orb(-0.128, 0.188, 0.203, 0.049, 0.051, 0.031, index === 1 ? 0xffaf31 : 0xee757d);
      face.orb(-0.154, 0.236, 0.205, 0.031, 0.015, 0.012, index === 1 ? 0x8ec776 : paper, 0, 0, -0.65);
    } else if (index === 2) {
      face.orb(0.155, 0.095, 0.151, 0.052, 0.041, 0.031, 0xdf552c);
      face.orb(0.109, 0.119, 0.16, 0.045, 0.039, 0.025, 0xfb8061);
      face.orb(0.133, 0.094, 0.179, 0.027, 0.028, 0.02, honey);
    } else if (index === 3) {
      for (let j = 0; j < 6; j++) {
        const a = (j * PI) / 3;
        face.orb(-0.161 + 0.042 * cos(a), 0.209 + 0.037 * sin(a), 0.176, 0.036, 0.028, 0.022, paper, 0, 0, a);
      }
      face.orb(-0.161, 0.209, 0.199, 0.026, 0.026, 0.018, honey);
      for (const k of [-1, 1])
        for (let j = 0; j < 3; j++) {
          const x = k * (0.098 + 0.012 * j);
          face.orb(x, -0.056 + 0.008 * (j % 2), 0.193 - j * 0.007, 0.004, 0.004, 0.003, 0xae5736, 0, 0, 0, 6);
        }
    } else {
      for (let j = -2; j <= 2; j++) {
        const u = 0.166 * sin(0.34 * j),
          v = 0.181 * cos(0.34 * j);
        face.orb(u, 0.246, v, 0.009, 0.026, 0.01, 0x748abc, 0, 0, -0.13 * j, 7);
      }
      face.cyl(0, 0.132, 0.008, 0.232, 0.012, paper, 0, 0, 0, 24);
    }
  }
  return { body, face, skin, color, eyes, right };
}

// Folded mail, a mango ice, a pinwheel, a whale plush, a bloom and a star.
function souvenir(person, mat, index) {
  const gift = new Paint();
  const blue = 0x3987bf,
    orange = 0xffab28,
    red = 0xe14535;
  if (index === 0) {
    gift.box(0.299, 1.012, 0.214, 0.346, 0.208, 0.019, paper, 0.007);
    for (const k of [-1, 1]) gift.rod([0.299, 1, 0.23], [0.299 + k * 0.169, 1.113, 0.23], 0.006, brown);
    gift.orb(0.299, 1.007, 0.232, 0.027, 0.027, 0.009, red);
  } else if (index === 3) {
    gift.orb(0.331, 1.044, 0.218, 0.212, 0.132, 0.142, blue);
    gift.orb(0.306, 0.987, 0.226, 0.188, 0.085, 0.131, paper);
    gift.orb(0.318, 1.024, 0.337, 0.075, 0.03, 0.046, blue, 0, 0, 0.35);
    for (const k of [-1, 1])
      gift.orb(0.55, 1.126 + 0.015 * k, 0.222 + k * 0.047, 0.046, 0.078, 0.031, blue, 0.6 * k, 0, -0.68);
    gift.orb(0.218, 1.053, 0.334, 0.017, 0.021, 0.014, ink);
    gift.orb(0.214, 1.06, 0.347, 0.005, 0.006, 0.005, paper);
  } else {
    const green = 0x4b8540;
    gift.rod(
      [0.241, 0.803, 0.21],
      [0.338, index === 1 ? 1.079 : 1.169, 0.237],
      0.015,
      index === 4 ? green : brown
    );
    if (index === 1) {
      gift.box(0.313, 1.064, 0.222, 0.137, 0.218, 0.079, orange, 0.034, 0, 0, -0.245);
      gift.box(0.326, 1.111, 0.225, 0.139, 0.026, 0.082, paper, 0.009, 0, 0, -0.245);
    } else if (index === 2) {
      const windmill = new Paint();
      for (let i = 0; i < 4; i++) {
        const a = (i * PI) / 2;
        windmill.orb(
          0.094 * cos(a),
          0.094 * sin(a),
          0,
          0.102,
          0.045,
          0.017,
          [red, orange, blue, paper][i],
          0,
          0,
          a + 0.29
        );
      }
      windmill.orb(0, 0, 0.019, 0.039, 0.039, 0.021, orange);
      const wheel = windmill.finish(mat, person, 'Pinwheel');
      wheel.position.set(0.338, 1.169, 0.261);
      const shaft = gift.finish(mat, person, 'Pinwheel handle');
      return (t, rainy) => {
        wheel.visible = shaft.visible = !rainy;
        wheel.rotation.z = 2.9 * t + 0.39 * sin(t * 2.6);
      };
    } else if (index === 4) {
      gift.orb(0.371, 1.027, 0.227, 0.089, 0.026, 0.025, green, 0, 0, 0.43);
      for (let i = 0; i < 7; i++) {
        const a = (i * PI * 2) / 7;
        gift.orb(0.338 + 0.079 * cos(a), 1.169 + 0.079 * sin(a), 0.237, 0.067, 0.038, 0.024, paper, 0, 0, a);
      }
      gift.orb(0.338, 1.169, 0.254, 0.057, 0.057, 0.029, orange);
    } else {
      for (let i = 0; i < 5; ++i) {
        const a = (i * PI * 2) / 5;
        gift.cyl(0.338 - 0.048 * sin(a), 1.169 + 0.048 * cos(a), 0.237, 0.007, 0.225, orange, 0, 0, a, 6, 12);
      }
      gift.orb(0.338, 1.169, 0.311, 0.041, 0.041, 0.019, paper);
    }
  }
  const prop = gift.finish(mat, person, 'Island keepsake');
  return (t, rainy) => {
    prop.visible = !rainy;
  };
}

// Animate about the hips, shoulder, elbow and wrist. Shoes stay on the pier.
function greeter(root, index, mat) {
  const hip = group(root, 0, 0.535, 0),
    person = group(hip, 0, -0.535, 0);
  const { body, face, color, skin, eyes, right } = coat(index, false);
  const knit = index === 2 || index === 5;
  const boots = index === 1 || index === 4;
  const trim = trims[index];
  if (index === 0) {
    body.rod([-0.136, 1.02, 0.131], [-0.017, 0.832, 0.23], 0.023, brown);
    body.rod([-0.017, 0.832, 0.23], [0.124, 0.624, 0.184], 0.023, brown);
    body.box(0.144, 0.614, 0.182, 0.223, 0.155, 0.106, brown, 0.018, 0, 0.37);
    body.box(0.154, 0.648, 0.208, 0.229, 0.093, 0.091, 0xad633d, 0.014, 0, 0.37);
    body.orb(0.174, 0.622, 0.249, 0.018, 0.017, 0.014, 0xf4bd45);
  } else if (knit) {
    for (let j = 0; j < 3; j++)
      body.cyl(0, 0.628 + 0.087 * j, 0, 0.224 - 0.007 * j, 0.031, paper, 0, 0, 0, 20, 1.012);
  } else if (boots) {
    body.cyl(0, 0.58, 0, 0.229, 0.287, trim, 0, 0, 0, 22, 1.135);
    body.box(0, 0.783, 0.206, 0.247, 0.174, 0.036, trim, 0.011);
    body.box(0, 0.793, 0.228, 0.144, 0.014, 0.014, paper, 0.006);
    for (const k of [-1, 1]) {
      body.rod([0.139 * k, 1.019, 0.112], [0.094 * k, 0.815, 0.209], 0.026, trim);
      body.orb(0.093 * k, 0.831, 0.235, 0.018, 0.018, 0.009, honey);
    }
  }
  const legs = new Paint();
  for (const k of [-1, 1]) {
    if (index === 3) {
      body.box(0.117 * k, 0.68, 0.181, 0.096, 0.096, 0.026, trim, 0.013, 0, k * 0.56);
      body.orb(0.125 * k, 0.699, 0.202, 0.013, 0.013, 0.009, honey);
    }
    const x = 0.135 * k,
      z = k === 1 ? 0.043 : -0.025;
    const toe = 0.163 * k;
    legs.rod([x, 0.108, z], [0.093 * k, 0.58, 0], 0.082, pants, 12);
    if (boots) {
      legs.rod([x, 0.083, z], [0.124 * k, 0.316, z * 0.57], 0.092, brown, 14);
      legs.cyl(0.124 * k, 0.305, z * 0.57, 0.102, 0.048, 0x994a2b, 0, 0, 0, 14);
      legs.orb(0.124 * k, 0.289, z * 0.57 + 0.101, 0.022, 0.018, 0.008, honey);
    } else {
      legs.cyl(0.128 * k, 0.202, z * 0.83, 0.093, 0.068, 0x526580, 0, 0, 0, 14);
      legs.cyl(0.132 * k, 0.151, z * 0.9, 0.088, 0.049, paper, 0, 0, 0, 14);
    }
    legs.orb(x, 0.079, z + 0.042, 0.102, 0.081, 0.162, brown, 0, toe, 0, 14);
    legs.orb(x, 0.037, z + 0.042, 0.106, 0.037, 0.164, paper, 0, toe, 0, 14);
    legs.orb(x + 0.021 * k, 0.077, z + 0.155, 0.084, 0.053, 0.066, boots ? 0x994a2b : 0xb55b39, 0, toe);
    if (!boots)
      for (let j = 0; j < 2; j++)
        legs.rod(
          [x - 0.032 + 0.015 * k, 0.162 - 0.008 * j, z + 0.087 + 0.022 * j],
          [x + 0.032 + 0.015 * k, 0.162 - 0.008 * j, z + 0.087 + 0.022 * j],
          0.006,
          paper
        );
  }
  legs.finish(mat, root, 'Laced boots');
  body.finish(mat, person, 'Platform neighbour');
  const head = face.finish(mat, person, 'Looking for the tram');
  head.position.y = 1.26;
  const pupils = eyes.finish(mat, head, 'Blink');
  const smile = new Paint();
  for (const k of [-1, 1]) {
    smile.tube(
      [
        [k * 0.048, -0.034, 0.21],
        [k * 0.08, -0.018, 0.204],
        [k * 0.112, -0.034, 0.19],
      ],
      0.007,
      ink,
      6
    );
  }
  const mouth = new T.Shape()
    .moveTo(-0.041, -0.101)
    .quadraticCurveTo(0, -0.105, 0.041, -0.101)
    .bezierCurveTo(0.032, -0.148, -0.032, -0.148, -0.041, -0.101);
  const smileShape = new T.ShapeGeometry(mouth, 8);
  smile.put(smileShape, 0x752d2c, V(0, 0, 0.2));
  smileShape.dispose();
  smile.orb(0, -0.125, 0.201, 0.023, 0.008, 0.005, 0xf28a7f);
  const grin = smile.finish(mat, head, 'Laugh');
  const upper = new Paint(),
    lower = new Paint(),
    palm = new Paint();
  upper.rod([0, 0, 0], [0, -0.194, 0], 0.082, color, 12);
  upper.orb(0, 0, 0, 0.083, 0.083, 0.083, color);
  upper.orb(0, -0.195, 0, 0.082, 0.082, 0.082, color);
  lower.cyl(0, -0.083, 0, 0.081, 0.208, color, 0, 0, 0, 12, 0.834);
  lower.cyl(0, -0.164, 0, 0.074, 0.024, trim);
  lower.cyl(0, -0.19, 0, 0.07, 0.033, paper);
  palm.orb(0, -0.045, 0, 0.059, 0.069, 0.036, skin, 0, 0, 0, 12);
  palm.orb(0.049, -0.058, 0.012, 0.025, 0.048, 0.024, skin, 0, 0, 0.69);
  for (let j = 0; j < 4; j++) {
    const x = (j - 1.5) * 0.027;
    palm.orb(
      x,
      -0.099 + 0.007 * Math.abs(j - 1.8),
      0,
      0.0155,
      0.035 + 0.012 * Math.cos((j - 1.65) * 1.03),
      0.017,
      skin,
      0,
      0,
      x * 5.3,
      8
    );
  }
  const shoulder = upper.finish(mat, person, 'Waving sleeve');
  shoulder.position.set(-0.203, 0.962, 0);
  const elbow = lower.finish(mat, shoulder, 'Cuff');
  elbow.position.y = -0.195;
  const wrist = palm.finish(mat, elbow, 'Waving hand');
  wrist.position.y = -0.203;
  const carry = group(person, 0.198, 0.969, 0);
  const keepsake = group(carry, -0.198, -0.969, 0);
  right.finish(mat, keepsake, 'Handful of souvenirs');
  const parasol = umbrella(keepsake, mat, color);
  const offer = souvenir(keepsake, mat, index);
  return (t, gaze, attention, rainy, hello, glance, cycle, reduced) => {
    const react = pulse(hello, 0, 3.38, 0.21, 0.54),
      back = pulse(hello, 2.33, 3.34, 0.34, 0.39);
    const nod = pulse(hello, 0.02, 0.64, 0.19, 0.32) + 0.7 * pulse(hello, 2.53, 3.17, 0.22, 0.36);
    const idle = pulse(cycle, 0, 5.27, 0.8, 0.66) + pulse(cycle, 7.28, 10.67, 0.69, 0.77);
    const greeting = attention * (0.12 + 0.88 * idle) * (1 - react) + react * (1 - 0.9 * glance);
    const breath = sin(t * 2.13 + index);
    const swing = reduced
      ? 0
      : sin(hello * 13.7) * pulse(hello, 0.095, 1.84, 0.22, 0.3) + sin(hello * 14.55) * back;
    const reach = reduced ? 0.02 : 0.125 * react + 0.071 * back;
    const sway = Math.sin(t * 1.64 + index * 0.3);
    offer(t, rainy);
    hip.rotation.set(
      0.017 + 0.011 * breath + 0.114 * glance + 0.093 * nod,
      gaze * 0.121 + 0.08 * glance,
      0.035 * sway + 0.048 * reach - 0.093 * glance + 0.052 * react,
      'YXZ'
    );
    hip.position.x = 0.019 * sway + 0.014 * glance - 0.012 * react;
    hip.position.y = 0.539 + 0.004 * breath + 0.014 * react - 0.026 * nod;
    head.rotation.set(
      -0.064 + 0.022 * cos(t * 2) + 0.422 * glance + 0.171 * nod,
      gaze * 0.63 * (1 - glance) + 0.52 * glance + 0.041 * cos(t * 2.22),
      -0.049 + 0.053 * sin(t * 2.74) - 0.149 * react + 0.171 * glance,
      'YXZ'
    );
    const blink = (t + index * 0.76) % 4.08;
    pupils.scale.y = 0.06 + 0.94 * smooth(abs(blink - 0.13) / 0.094);
    pupils.position.y = -(1 - pupils.scale.y) * 0.032;
    grin.visible = (hello > 0.32 && hello < 1.39) || (hello > 2.63 && hello < 2.94);
    pupils.visible = !grin.visible;
    const dangle = 0.5 + 0.5 * cos(t * 2.42);
    const shake = 0.26 * sin(t * 7.61) * idle * (1 - react) + 0.35 * swing;
    shoulder.rotation.set(
      -0.18 - 0.08 * greeting,
      0,
      -0.215 - 1.729 * greeting - reach - 0.062 * sway,
      'ZXY'
    );
    elbow.rotation.set(-0.21, 0, -0.172 - 0.678 * greeting + shake, 'ZXY');
    wrist.rotation.set(0.126, 0.084 + 0.126 * sway, 0.61 * shake - 0.12 * dangle + reach, 'ZXY');
    // Hold the umbrella steady above the hat. The lighter keepsakes follow
    // through with the shoulder and are lifted for the return greeting.
    carry.rotation.x = rainy
      ? -0.018 * breath
      : -0.083 * dangle - 0.34 * react * (1 - glance) + 0.047 * glance;
    carry.rotation.z = rainy ? 0.022 * sway : 0.079 * breath + 0.233 * react * (1 - glance);
    carry.rotation.y = rainy ? 0 : 0.29 * react + 0.157 * glance;
    parasol.visible = rainy;
  };
}

function companion(parent, index, mat) {
  const pet = group(parent, 0.637, 0, 0.156);
  const cat = index === 1 || index === 2 || index === 4;
  const fur = [0xc57239, 0x49424a, 0xe18934, 0xc67231, 0xad9584, 0x443839][index];
  const dark = [0x854128, 0x312a35, 0x994d28, 0x984322, 0x66524e, 0x30282e][index];
  const coral = 0xed8278;
  const body = new Paint(),
    face = new Paint(),
    eyes = new Paint(),
    tailPaint = new Paint(),
    paw = new Paint(),
    smile = new Paint();
  body.orb(0, 0.252, -0.047, 0.17, 0.232, 0.208, fur, 0.31);
  body.orb(0, 0.279, 0.036, 0.141, 0.199, 0.136, paper);
  const collar = [0x1e6965, 0xcf402b, 0x308487, 0xbc3528, 0x527863, 0xbd3d40][index];
  body.ring(0, 0.412, 0.032, 0.151, 0.032, collar, PI / 2);
  body.rod([0, 0.416, 0.192], [0, 0.38, 0.201], 0.009, honey);
  body.orb(0, 0.362, 0.196, 0.037, 0.036, 0.028, honey);
  body.orb(-0.012, 0.373, 0.221, 0.009, 0.008, 0.004, paper);
  body.orb(0, 0.354, 0.222, 0.009, 0.007, 0.004, brown);
  face.orb(0, 0, 0, 0.234, 0.204, 0.207, fur, 0, 0, 0, 22);
  const ears = [];
  for (const k of [-1, 1]) {
    body.orb(k * 0.124, 0.126, -0.069, 0.103, 0.125, 0.158, fur);
    body.orb(k * 0.132, 0.046, 0.026, 0.068, 0.049, 0.086, paper);
    const stationary = k === -1;
    const leg = stationary ? body : paw;
    const x = stationary ? -0.089 : 0,
      y = stationary ? 0.299 : 0,
      z = stationary ? 0.109 : 0;
    leg.orb(x, y - 0.105, z, 0.059, 0.161, 0.064, fur, -0.095);
    leg.orb(x, y - 0.216, z + 0.013, 0.055, 0.071, 0.058, paper);
    leg.orb(x, y - 0.248, z + 0.036, 0.073, 0.053, 0.087, paper, 0, 0, 0, 12);
    for (let j = -1; j <= 1; j++)
      leg.orb(x + j * 0.041, y - 0.249, z + 0.092, 0.032, 0.038, 0.039, paper, 0, 0, 0, 8);
    face.orb(k * 0.112, -0.072, 0.104, 0.119, 0.099, 0.082, paper, 0, k * 0.495, 0.225 * k, 14);
    const ear = new Paint();
    ear.cyl(0, 0.067, 0, 0.011, 0.207, fur, 0, 0, 0, 9, 8.93);
    ear.cyl(0, 0.071, 0.03, 0.006, 0.145, coral, 0, 0, 0, 7, 9.6);
    ear.orb(0, 0.163, 0, 0.014, 0.017, 0.014, fur);
    if (index === 1 || index === 3) ear.orb(0, 0.169, 0, 0.013, 0.015, 0.013, dark);
    ears.push(ear.finish(mat, pet, 'Listening ear'));
    const ex = k * 0.086;
    eyes.orb(ex, 0.008, 0.189, 0.031, 0.037, 0.018, ink, 0, 0.29 * k, 0, 12);
    eyes.orb(ex, -0.002, 0.201, 0.024, 0.023, 0.009, cat ? 0x608774 : 0x864a29, 0, 0.29 * k, 0, 10);
    eyes.orb(ex, 0.009, 0.206, 0.017, 0.023, 0.009, ink, 0, 0.29 * k, 0, 10);
    eyes.orb(ex - 0.008, 0.021, 0.214, 0.009, 0.011, 0.005, 0xfff9ed, 0, 0, 0, 8);
    eyes.orb(ex + 0.012, -0.001, 0.212, 0.004, 0.004, 0.003, paper, 0, 0, 0, 6);
    smile.tube(
      [
        [k * 0.052, 0.001, 0.207],
        [ex, 0.021, 0.201],
        [k * 0.119, 0.002, 0.185],
      ],
      0.008,
      ink,
      7
    );
    if (cat) {
      for (let j = -1; j <= 1; j++) {
        face.rod(
          [k * 0.105, -0.058, 0.192],
          [k * (0.294 - 0.016 * abs(j)), -0.067 + j * 0.043, 0.146],
          0.0032,
          paper,
          4
        );
        face.orb(
          k * (0.066 + 0.013 * j),
          -0.069 + 0.01 * j,
          0.218,
          0.004,
          0.004,
          0.004,
          0x946a57,
          0,
          0,
          0,
          6
        );
      }
      face.tube(
        [
          [0, -0.056, 0.238],
          [0.038 * k, -0.078, 0.232],
          [0.069 * k, -0.064, 0.218],
        ],
        0.005,
        0x733b37,
        6
      );
      face.orb(k * 0.138, -0.051, 0.168, 0.036, 0.014, 0.009, 0xf3b498, 0, k * 0.65, 0, 8);
      if (index !== 1) {
        face.orb(0.054 * k, 0.116, 0.154, 0.013, 0.048, 0.014, dark, -0.63, 0, -k * 0.27);
        face.orb(k * 0.151, 0.071, 0.128, 0.037, 0.012, 0.023, dark, 0.21, k * 0.73, -k * 0.16);
      }
    } else {
      face.orb(k * 0.087, 0.073, 0.176, 0.035, 0.019, 0.016, paper, 0, 0.3 * k, 0.097 * k);
      face.orb(k * 0.063, -0.074, 0.192, 0.061, 0.049, 0.051, paper, 0, k * 0.435, -0.51 * k);
    }
  }
  if (cat) {
    if (index === 1) face.orb(0, 0.029, 0.195, 0.044, 0.071, 0.013, paper, -0.191);
    else face.orb(0, 0.081, 0.179, 0.013, 0.06, 0.016, dark, -0.48);
    face.orb(0, -0.016, 0.192, 0.04, 0.073, 0.024, paper);
  } else {
    face.orb(0, -0.115, 0.19, 0.075, 0.063, 0.042, ink);
    face.orb(0, -0.152, 0.223, 0.039, 0.052, 0.018, 0xed776d);
    face.rod([0, -0.137, 0.241], [0, -0.165, 0.242], 0.003, 0xc6575c);
  }
  face.orb(0, -0.05, 0.194, 0.1, 0.073, cat ? 0.036 : 0.073, paper, 0, 0, 0, 16);
  const nose = cat ? 0.23 : 0.265;
  face.orb(0, -0.028, nose, cat ? 0.031 : 0.043, 0.028, 0.023, cat ? 0xb96465 : ink, 0, 0, 0, 12);
  face.orb(-0.012, -0.018, nose + 0.021, 0.009, 0.004, 0.003, cat ? 0xffaaa8 : 0x645c67);
  // The hinged foreleg exposes the paw pads when the animal waves back.
  paw.orb(0, -0.29, 0.038, 0.038, 0.014, 0.035, coral);
  for (let j = -1; j <= 1; j++) paw.orb(j * 0.035, -0.282, 0.096, 0.015, 0.012, 0.016, coral);
  tailPaint.tube(
    [
      [0, 0, 0],
      [0.156, 0.072, -0.073],
      [0.258, 0.199, -0.043],
      [0.239, 0.321, -0.05],
    ],
    cat ? 0.036 : 0.062,
    fur
  );
  tailPaint.orb(0.237, 0.333, -0.05, cat ? 0.04 : 0.065, cat ? 0.061 : 0.08, cat ? 0.043 : 0.067, paper);
  body.finish(mat, pet, 'Station pet');
  const raised = paw.finish(mat, pet, 'Offering a paw');
  raised.position.set(0.086, 0.299, 0.111);
  const head = face.finish(mat, pet, 'Listening');
  for (let i = 0; i < 2; i++) {
    head.add(ears[i]);
    ears[i].position.set((i ? 1 : -1) * 0.139, 0.122, -0.011);
  }
  const pupils = eyes.finish(mat, head, 'Bright eyes');
  const happy = smile.finish(mat, head, 'Happy squint');
  const tail = tailPaint.finish(mat, pet, 'Wagging tail');
  tail.position.set(0.083, 0.162, -0.143);
  if (cat) pet.scale.setScalar(0.833);
  return (t, gaze, attention, hello, lookUp, cycle, reduced) => {
    const reach = pulse(hello, 0.19, 2.2, 0.41, 0.52);
    const play = pulse(hello, 0.06, 3.3, 0.17, 0.45);
    const stretch = pulse(cycle, 5.4, 7.44, 0.81, 0.77) * (1 - play);
    const kick = reduced ? 0 : sin(hello * (cat ? 10.4 : 13.9));
    const blink = (t * 1.033 + index * 0.71) % 4.6;
    const breathe = sin(t * (cat ? 2.98 : 3.67));
    const tilt = (cat ? 1 : -1) * sin(t * 1.41);
    head.position.set(
      -0.038 * reach - 0.023 * stretch,
      0.565 + 0.006 * breathe + 0.041 * play + 0.035 * stretch,
      0.055 - 0.023 * lookUp + 0.019 * play
    );
    head.rotation.set(
      -0.23 - 0.048 * sin(t * 2) - 0.519 * lookUp - 0.072 * reach,
      (gaze * 0.85 - 0.24) * (1 - lookUp) - 0.693 * lookUp + 0.061 * sin(t * 1.61),
      0.127 * tilt + 0.157 * reach + 0.05 * lookUp,
      'YXZ'
    );
    const twitch = pulse(hello, 0.02, 0.39, 0.11, 0.16) + pulse(cycle, 4.19, 4.52, 0.09, 0.21);
    ears[0].rotation.z = 0.327 + 0.058 * breathe + 0.336 * twitch;
    ears[1].rotation.z = -0.304 + 0.045 * tilt - 0.123 * twitch - 0.117 * lookUp;
    pupils.scale.y = 0.061 + 0.939 * smooth(abs(blink - 0.22) / 0.139);
    happy.visible = hello > 0.62 && hello < 1.28;
    pupils.visible = !happy.visible;
    raised.rotation.set(-reach * (1.55 + 0.143 * kick), 0.08 * reach, reach * (0.32 + 0.358 * kick), 'XZY');
    tail.rotation.y = (0.212 + 0.3 * attention + 0.18 * play) * sin(t * (cat ? 2.58 : 9.9)) - 0.11;
    tail.rotation.z = 0.273 * cos(t * (cat ? 2.77 : 9.9)) - 0.18 * play;
  };
}

function walker(parent, index, side, mat, shadow) {
  const upper = group(parent);
  const { body, face, skin, color } = coat((index + 2) % 6, true);
  body.add(face, 0, 1.26, 0);
  body.finish(mat, upper, 'Seafront walker');
  const arm = new Paint();
  arm.cyl(0, -0.151, 0, 0.073, 0.353, color, 0, 0, 0, 8, 0.82);
  arm.orb(0, -0.354, 0.015, 0.067, 0.078, 0.065, skin);
  const hand = arm.finish(mat, upper, 'Swinging arm');
  hand.position.set(-0.225, 0.964, 0);
  const parasol = umbrella(upper, mat, color);
  const legs = new Paint(),
    boots = new Paint();
  legs.cyl(0, 0, 0, 0.079, 1, pants, 0, 0, 0, 8);
  boots.orb(0, 0.077, 0.038, 0.085, 0.071, 0.142, brown);
  boots.orb(0, 0.033, 0.038, 0.087, 0.033, 0.145, paper);
  function parts(paint, count, label) {
    const { geometry } = paint.finish(mat, new T.Group(), label);
    const mesh = new T.InstancedMesh(geometry, mat, count);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.frustumCulled = false;
    mesh.name = label;
    parent.add(mesh);
    return mesh;
  }
  const shoes = parts(boots, 2, 'Boots'),
    trousers = parts(legs, 4, 'Trouser legs');
  const temp = new T.Object3D(),
    up = V(0, 1, 0),
    axis = V();
  function segment(i, top, bottom) {
    axis.subVectors(top, bottom);
    temp.position.lerpVectors(top, bottom, 0.5);
    temp.scale.set(1, axis.length() + 0.078, 1);
    temp.quaternion.setFromUnitVectors(up, axis.normalize());
    temp.updateMatrix();
    trousers.setMatrixAt(i, temp.matrix);
  }

  // The low ports have a paved waterfront. High stations use the sheltered
  // path behind the station boards instead of walking off the cliff.
  const port = index !== 2 && index !== 4;
  const slope = port ? 1.4 / 8.2 : 0;
  const x = port ? 5.71 : 5.23,
    z = port ? 14.98 : 7.52;
  const floor = port ? 0.842 : 0.86;
  const stride = port ? 0.523 : 0.467;
  const walk = 12,
    turn = 4,
    half = walk + turn;
  function pose(out, tick, lateral = 0) {
    const cycle = (tick + 2 * half) % (2 * half);
    const back = cycle >= half;
    const at = cycle % half;
    const station = Math.min(at, walk);
    const offset = (back ? walk - station : station) * stride;
    const start = Math.atan2(slope, side);
    const dir = start - side * PI * ((back ? 1 : 0) + smooth((at - walk) / turn));
    out.set(x + offset * slope + lateral * cos(dir), floor, side * (z + offset) - lateral * sin(dir));
    return dir;
  }
  const foot = V(),
    next = V(),
    hip = V(),
    knee = V();
  return (time, rainy) => {
    const phase = time * 2.017 + index * 5.35;
    const step = Math.floor(phase),
      progress = phase - step;
    const heading = pose(upper.position, phase - 0.5);
    const swing = sin((phase - 0.5) * PI);
    shadow.position.copy(upper.position);

    upper.position.y += 0.0125 - 0.022 * cos(phase * PI * 2);
    upper.rotation.set(0.036, heading + swing * 0.074, 0.022 * swing, 'YXZ');
    hand.rotation.x = -swing * 0.468 - 0.17;
    parasol.visible = rainy;
    // Each foot keeps its world-space contact while the other lifts,
    // including on the four short footsteps that turn the walker around.
    for (let i = 0; i < 2; ++i) {
      const k = i ? 1 : -1;
      const moving = step % 2 !== i;
      const from = moving ? step - 1 : step;
      const yaw = pose(foot, from, 0.107 * k);
      const target = pose(next, from + 2, 0.107 * k);
      const t = moving ? smooth(progress) : 0;
      foot.lerp(next, t);
      if (moving) foot.y += 0.092 * sin(PI * progress);
      temp.position.copy(foot);
      temp.scale.setScalar(1);
      temp.rotation.set(0, yaw + Math.atan2(sin(target - yaw), cos(target - yaw)) * t, 0);
      temp.updateMatrix();
      shoes.setMatrixAt(i, temp.matrix);
      hip.copy(upper.position);
      hip.x += 0.105 * k * cos(heading);
      hip.y += 0.56;
      hip.z -= 0.105 * k * sin(heading);
      foot.y += 0.112;
      knee.lerpVectors(hip, foot, 0.5);
      const bend = Math.sqrt(Math.max(0, 0.257 ** 2 - hip.distanceToSquared(foot) * 0.25));
      knee.x += bend * sin(heading);
      knee.z += bend * cos(heading);
      segment(2 * i, hip, knee);
      segment(2 * i + 1, knee, foot);
    }
    shoes.instanceMatrix.needsUpdate = trousers.instanceMatrix.needsUpdate = true;
  };
}

// One feathered ground patch per set of feet. Alpha is baked into
// concentric rings, so these work without a shadow pass or a new texture.
function footfall(root, material, spots) {
  const positions = [],
    colors = [],
    indices = [];
  const slices = 16;
  for (const [x, z, rx, rz] of spots) {
    const start = positions.length / 3;
    for (const [r, a] of [
      [0, 0.73],
      [0.36, 0.57],
      [0.68, 0.23],
      [1, 0],
    ]) {
      for (let i = 0; i < slices; i++) {
        const angle = (i * PI * 2) / slices;
        const j = positions.length / 3,
          next = j + (i === slices - 1 ? 1 - slices : 1);
        positions.push(x + rx * r * cos(angle), 0.006, z + rz * r * sin(angle));
        colors.push(1, 1, 1, a);
        if (j >= start + slices) indices.push(j - slices, next - slices, j, next - slices, next, j);
      }
    }
  }
  const geom = new T.BufferGeometry();
  geom.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new T.Float32BufferAttribute(colors, 4));
  geom.setIndex(indices);
  const mesh = new T.Mesh(geom, material);
  mesh.name = 'Contact shadow';
  root.add(mesh);
  return mesh;
}

export function makePromenade(root, index) {
  const scene = group(root);
  scene.name = 'Quayside neighbours';
  const { mat, update: light } = localLight(0.36);
  mat.side = T.DoubleSide;
  const side = [1, -1, 1, 1, -1, -1][index];
  const welcome = group(scene, 2.801, 0.86, -12.42 * side);
  welcome.rotation.y = -PI / 2;
  welcome.scale.x = side;
  const wave = greeter(welcome, index, mat);
  const listen = companion(welcome, index, mat);
  const shadowMat = new T.MeshBasicMaterial({
    color: 0x3c221e,
    transparent: true,
    vertexColors: true,
    depthWrite: false,
  });
  footfall(welcome, shadowMat, [
    [-0.135, 0.01, 0.176, 0.264],
    [0.135, 0.09, 0.177, 0.264],
    [0.637, 0.18, 0.34, 0.369],
  ]);
  const walk = walker(scene, index, side, mat, footfall(scene, shadowMat, [[0, 0, 0.286, 0.414]]));
  return (time, nearby, rain = 0, localZ = 0, elapsed = Infinity, reduced = false, night = 0) => {
    scene.visible = nearby;
    if (!nearby) return;
    light(night);
    const t = (reduced ? 0 : time) + 1.81 * index;
    const dz = (localZ - welcome.position.z) * side;
    const gaze = Math.atan2(dz - 0.47 * side, 2.8);
    const attention = smooth((24 - abs(dz)) / 10);
    const hello = Math.min(3.5, Math.max(0, elapsed));
    // A glance leads the animal's answer by about a quarter-second.
    const cycle = reduced ? 2 : (t + index * 0.73) % 10.7;
    const busy = pulse(hello, 0, 3.4, 0.17, 0.5);
    const glance =
      busy * pulse(hello, 1.58, 2.89, 0.35, 0.37) + (1 - busy) * pulse(cycle, 5.1, 7.16, 0.51, 0.58);
    const lookUp =
      busy * pulse(hello, 1.78, 3.04, 0.36, 0.31) + (1 - busy) * pulse(cycle, 5.38, 7.44, 0.49, 0.52);
    wave(t, gaze, attention, rain > 0.3, hello, reduced ? 0 : glance, cycle, reduced);
    listen(t, gaze, attention, hello, reduced ? 0 : lookUp, cycle, reduced);
    walk(reduced ? 0 : time, rain > 0.3);
  };
}
