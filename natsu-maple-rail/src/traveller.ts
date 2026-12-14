import * as T from 'three'
import { Tailor, type Skin, sin, cos, ss, lerp, PI, bell } from './tailor'
import { V, up } from './track'
import { portrait } from './portrait'
import { hinge, platformStride, type Stance } from './footfall'

const down = V(0, -1, 0),
  navy = 0x2d3644,
  sole = 0x8e8778,
  shoe = 0x413b33
function pleat(p: T.Vector3, a: number, y: number) {
  const k =
    sin(13 * a + 3.2 * sin(y * 7 + a)) * 0.48 + 0.26 * sin(7 * a + y * 22) + 0.26 * sin(32 * a + 16 * y)
  const f = 0.3 + 0.7 * bell((y - 0.11) / 0.21)
  p.z += 0.006 * k * f
  p.x += 0.004 * sin(a * 8 - y * 9)
  return 1 + f * 0.167 * k
}
function clothes(t: Tailor, b: Skin, shop: boolean, fabric: number, skin: number, bag: Skin, older: boolean) {
  const seam = shop ? 0xbeb19e : 0x3d5062
  const width = shop ? 0.89 : 1
  t.form(
    b,
    fabric,
    [
      [-0.004, 0.193, 0.129, 0, 0, 0.55],
      [0.008, 0.197, 0.129, 0, 0, 0.78],
      [0.017, 0.195, 0.131],
      [0.038, 0.185, 0.122],
      [0.069, 0.184, 0.123],
      [0.091, 0.179, 0.12, 0, 0, 0.86],
      [0.11, 0.184, 0.127],
      [0.135, 0.178, 0.119],
      [0.155, 0.18, 0.122],
      [0.189, 0.174, 0.116],
      [0.23, 0.177, 0.114],
      [0.28, 0.184, 0.124],
      [0.332, 0.19, 0.129],
      [0.37, 0.197, 0.127],
      [0.42, 0.218, 0.113],
      [0.443, 0.218, 0.103],
      [0.467, 0.184, 0.091],
      [0.493, 0.121, 0.076],
      [0.502, 0.081, 0.065],
      [0.501, 0.01, 0.011],
    ],
    41,
    0.864,
    (p, a, y) => {
      p.x *= width
      p.y -= 0.009 * cos(a) * ss(y, 0.46, 0.5)
      return pleat(p, a, y)
    },
  )
  t.form(
    b,
    skin,
    [
      [0.463, 0.076, 0.066],
      [0.498, 0.063, 0.058],
      [0.529, 0.054, 0.053],
      [0.57, 0.055, 0.051, 0.011],
      [0.606, 0.066, 0.059, 0.008],
    ],
    25,
    1,
    (p, a, y) => 0.56 + 0.28 * ss(y, 0.49, 0.56),
  )
  t.form(
    b,
    seam,
    [
      [0.493, 0.094, 0.078],
      [0.497, 0.092, 0.077],
      [0.506, 0.081, 0.071],
      [0.505, 0.063, 0.059],
    ],
    31,
    1,
    (p, a) => {
      p.y -= 0.012 * cos(a)
      return 1
    },
  )
  if (!shop) {
    if (older) {
      for (const side of [-1, 1]) {
        t.ribbon(
          b,
          0x9b9782,
          22,
          (u, v) =>
            V(
              side * (0.062 + 0.045 * u + 0.041 * v),
              0.473 - 0.465 * u,
              0.115 + 0.022 * sin(PI * u) - 0.016 * v,
            ),
          5,
        )
        t.tube(
          b,
          0x474e44,
          [V(0.057 * side, 0.48, 0.066), V(0.025 * side, 0.35, 0.14), V(0.066 * side, 0.012, 0.133)],
          0.004,
          19,
        )
        t.ribbon(
          b,
          0x8d8e7b,
          11,
          (u, v) => V(side * (0.092 + 0.045 * v), 0.263 + 0.068 * u, 0.132 - 0.019 * v),
          6,
        )
      }
    }
    // Woven strap over shoulder and soft gusset bag across the lap
    const strap = new T.CatmullRomCurve3([
      V(-0.151, 0.392, -0.084),
      V(-0.147, 0.477, -0.042),
      V(-0.133, 0.487, 0.039),
      V(-0.111, 0.45, 0.101),
      V(-0.063, 0.397, 0.135),
      V(0.048, 0.275, 0.137),
      V(0.138, 0.224, 0.167),
    ])
    const start = t.pos.length / 3
    t.ribbon(
      b,
      0x716452,
      28,
      (u, v) => strap.getPoint(u).add(V(0.022 * v, 0.012 * v * ss(u, 0.3, 0.7), 0)),
      4,
    )
    for (const side of [-1, 1])
      t.tube(
        b,
        0xbea57d,
        strap
          .getPoints(18)
          .map((p, i) => p.add(V(side * 0.017, side * 0.011 * ss(i / 18, 0.3, 0.7), 0.0018))),
        0.0014,
        18,
        4,
      )
    const tail = t.joint('webbing', V(0, 0.148, 0.192))
    // The top of the strap follows the clavicle, the tail follows the canvas buckle.
    for (let i = start; i < t.pos.length / 3; i++) {
      const end = ss(t.pos[i * 3], 0.043, 0.115)
      t.ids[4 * i + 1] = tail.bone
      t.weights[4 * i] = 1 - end
      t.weights[4 * i + 1] = end
    }
    return
  }
  const blue = 0x344e5e
  for (const s of [-1, 1]) {
    const line = new T.CatmullRomCurve3([
      V(0.124 * s, 0.22, -0.101),
      V(0.13 * s, 0.399, -0.103),
      V(0.128 * s, 0.489, -0.037),
      V(0.119 * s, 0.491, 0.046),
      V(0.113 * s, 0.455, 0.085),
      V(0.111 * s, 0.406, 0.116),
      V(0.095 * s, 0.373, 0.14),
    ])
    t.ribbon(b, blue, 28, (u, v) => line.getPoint(u).add(V(v * 0.019, 0, 0)), 5)
    t.ribbon(b, fabric, 6, (u, v) =>
      V(s * (0.024 + u * 0.073 + v * 0.021), 0.499 - 0.068 * u + 0.016 * v, 0.072 + 0.038 * u + 0.008 * v),
    )
  }
  const apron = (u: number, v: number) => {
    const x = v * (0.124 + 0.061 * ss(u, 0.12, 0.32) + 0.034 * u)
    return V(
      x,
      0.393 - 0.819 * u + 0.008 * sin(v * 4) * u * u,
      0.154 +
        0.012 * ss(u, 0.55, 1) -
        0.003 * bell((u - 0.24) / 0.064) -
        (0.022 + 0.052 * ss(u, 0.08, 0.28)) * v * v +
        0.007 * cos(14 * v + u * 4) * u,
    )
  }
  t.grid(
    27,
    27,
    (i, j) => t.point(b, apron(1 - i / 26, j / 13.5 - 1), blue, 0.9 + 0.13 * sin(j * 1.056 + i * 0.21)),
    false,
  )
  for (const u of [0, 0.245, 0.26, 0.98])
    t.tube(
      b,
      0x526975,
      Array.from({ length: 23 }, (_, j) => apron(u, j / 11 - 1)),
      u === 0.245 ? 0.007 : 0.002,
      24,
    )
  t.ribbon(b, 0x405d6d, 10, (u, v) => apron(0.49 - 0.106 * u, 0.4 + v * 0.255).add(V(0, 0, 0.006)), 9)
}
function pouch(t: Tailor, b: Skin) {
  const canvas = 0xbda785
  t.form(
    b,
    canvas,
    [
      [-0.086, 0.125, 0.032, 0, 0, 0.64],
      [-0.078, 0.153, 0.054],
      [-0.069, 0.163, 0.063],
      [-0.043, 0.166, 0.064],
      [0.049, 0.162, 0.063],
      [0.078, 0.151, 0.05],
      [0.086, 0.138, 0.039],
      [0.086, 0.132, 0.031],
      [0.085, 0.125, 0],
    ],
    30,
    0.36,
    pleat,
  )
  t.ribbon(
    b,
    0xcbb792,
    12,
    (u, v) =>
      V(
        v * 0.147,
        -0.015 + u * 0.103 - 0.008 * v * v,
        0.073 - 0.018 * v * v * v * v - 0.037 * ss(u, 0.76, 1),
      ),
    18,
  )
  for (const s of [-1, 1]) {
    t.tube(
      b,
      0x7a6750,
      [V(0.155 * s, -0.068, 0.051), V(0.16 * s, 0.052, 0.047), V(0.145 * s, 0.08, 0.031)],
      0.002,
    )
    t.ribbon(b, 0x776145, 5, (u, v) => V(0.095 * s + v * 0.012, -0.055 + u * 0.105, 0.072), 3)
    t.form(
      b,
      0xb3976c,
      [
        [-0.028, 0.011, 0.005, 0.078, 0.095 * s],
        [-0.014, 0.012, 0.005, 0.078, 0.095 * s],
      ],
      10,
      0.34,
    )
  }
  t.tube(b, 0x7a6750, [V(-0.145, -0.008, 0.058), V(0, -0.017, 0.074), V(0.145, -0.008, 0.058)], 0.002, 10)
}
export type Pattern = {
  head: (t: Tailor, h: Skin, c: number) => void
  palm: (t: Tailor, h: Skin, c: number, side: number) => void
  older: boolean
}
function limbs(t: Tailor, side: number, shop: boolean, skin: number, shirt: number, pattern?: Pattern) {
  const thigh = t.joint('thigh' + side, V(0.092 * side)),
    leg = t.joint('shin' + side, V(0.092 * side, -0.436))
  const foot = t.joint('shoe' + side, V(0.092 * side, -0.857))
  const upper = t.joint('sleeve' + side, V((shop ? 0.165 : 0.196) * side, 0.405)),
    arm = t.joint('arm' + side, upper.base.clone().add(V(0, -0.279)))
  const hand = t.joint('hand' + side, arm.base.clone().add(V(0, -0.248)))
  t.form(
    thigh,
    navy,
    [
      [0.072, 0.075, 0.074],
      [0.03, 0.096, 0.106],
      [0, 0.098, 0.111],
      [-0.056, 0.096, 0.106],
      [-0.152, 0.093, 0.101],
      [-0.228, 0.085, 0.087],
      [-0.312, 0.081, 0.08],
      [-0.39, 0.074, 0.077],
      [-0.421, 0.072, 0.075],
      [-0.436, 0.075, 0.077],
      [-0.451, 0.077, 0.073],
      [-0.48, 0.072, 0.073],
      [-0.526, 0.071, 0.072],
      [-0.58, 0.071, 0.074, -0.007],
      [-0.642, 0.068, 0.068, -0.008],
      [-0.728, 0.061, 0.061],
      [-0.782, 0.062, 0.061],
      [-0.794, 0.066, 0.061],
      [-0.808, 0.064, 0.06],
      [-0.833, 0.067, 0.064],
      [-0.836, 0, 0],
    ],
    23,
    0.94,
    (p, a, y) => {
      p.y += 0.004 * sin(6 * a) * bell((y + 0.78) / 0.11)
      return (
        0.89 +
        0.1 * sin(9 * a + y * 5) +
        0.11 * sin(105 * y + 3 * a) * (bell((y + 0.8) / 0.075) + bell((y + 0.43) / 0.06))
      )
    },
    leg,
    -0.436,
  )
  t.form(
    foot,
    shoe,
    [
      [-0.059, 0.055, 0.132, 0.049],
      [-0.037, 0.056, 0.132, 0.049],
      [-0.023, 0.054, 0.127, 0.046],
      [-0.016, 0.054, 0.112, 0.035],
      [0.002, 0.053, 0.085, 0.009],
      [0.024, 0.052, 0.061, -0.008],
      [0.035, 0.049, 0.054, -0.009],
      [0.036, 0.001, 0.001],
    ],
    21,
    0.74,
  )
  t.soles.push(Array.from({ length: 22 }, (_, i) => t.pos.length / 3 + 22 + i))
  t.form(
    foot,
    sole,
    [
      [-0.079, 0.001, 0.001, 0.049],
      [-0.079, 0.051, 0.126, 0.049],
      [-0.074, 0.056, 0.133, 0.049],
      [-0.057, 0.057, 0.134, 0.049],
      [-0.053, 0.054, 0.131, 0.049],
    ],
    22,
    0.72,
  )
  for (let i = 0; i < 4; i++)
    t.tube(
      foot,
      0x958573,
      [
        V(-0.031, 0.005 - 0.007 * i, 0.052 + 0.011 * i),
        V(0, 0.017 - 0.007 * i, 0.057 + 0.011 * i),
        V(0.03, 0.007 - 0.007 * i, 0.064 + 0.011 * i),
      ],
      0.0027,
      5,
    )
  const w = shop ? 0.896 : 1
  t.form(
    upper,
    shirt,
    [
      [0.055, 0.031, 0.031],
      [0.038, 0.06, 0.059],
      [0.012, 0.068, 0.073],
      [-0.018, 0.075, 0.08],
      [-0.057, 0.075, 0.079],
      [-0.127, 0.073, 0.079],
      [-0.151, 0.075, 0.079],
      [-0.17, 0.077, 0.081],
      [-0.185, 0.076, 0.08],
      [-0.184, 0.056, 0.057, 0, 0, 0.46],
    ],
    24,
    0.96,
    pleat,
  )
  // Sleeve turnback and a raised top-stitched hem.
  t.form(
    upper,
    shirt,
    [
      [-0.169, 0.078, 0.082],
      [-0.172, 0.078, 0.082, 0, 0, 0.64],
      [-0.176, 0.078, 0.083],
      [-0.185, 0.077, 0.081],
      [-0.186, 0.071, 0.074, 0, 0, 0.47],
    ],
    24,
    0.96,
    pleat,
  )
  const first = t.pos.length / 3
  t.form(
    upper,
    skin,
    [
      [-0.135, 0.058, 0.061],
      [-0.182, 0.053, 0.055, 0, 0, 0.53],
      [-0.22, 0.052, 0.053],
      [-0.26, 0.043, 0.044],
      [-0.279, 0.042, 0.043],
      [-0.298, 0.044, 0.046],
      [-0.34, 0.046, 0.048],
      [-0.391, 0.042, 0.043],
      [-0.474, 0.031, 0.031],
      [-0.497, 0.033, 0.031],
      [-0.511, 0.031, 0.029],
      [-0.527, 0.031, 0.026],
      [-0.536, 0.026, 0.022],
      [-0.547, 0.006, 0.005],
    ],
    21,
    1,
    (p) => {
      p.x *= w
      p.z *= w
      return 0.94
    },
    arm,
    -0.279,
  )
  for (let i = first; i < t.pos.length / 3; i++) {
    const j = i * 4,
      along = ss(hand.base.y - t.pos[i * 3 + 1], -0.031, 0.004)
    if (along > 0) {
      t.ids[j] = arm.bone
      t.ids[j + 1] = hand.bone
      t.weights[j] = 1 - along
      t.weights[j + 1] = along
    }
  }
  if (pattern) {
    // Soft tissue bridges the two oriented cuffs when the hand flexes.
    t.form(
      hand,
      skin,
      [
        [0.024, 0.006, 0.006],
        [0.019, 0.021, 0.019],
        [0.01, 0.028, 0.025],
        [0.001, 0.029, 0.025],
        [-0.01, 0.028, 0.024],
        [-0.019, 0.023, 0.019],
        [-0.024, 0.009, 0.006],
      ],
      18,
    )
  }
  if (pattern && side > 0 && !shop) {
    t.form(
      hand,
      0x40372e,
      [
        [0.013, 0.023, 0.019],
        [0.012, 0.036, 0.031],
        [-0.006, 0.035, 0.032],
        [-0.008, 0.025, 0.02],
      ],
      18,
    )
    t.form(
      hand,
      0x927d5e,
      [
        [0.002, 0.013, 0.006, 0.031],
        [0.016, 0.013, 0.006, 0.031],
        [0.019, 0.009, 0.004, 0.032],
      ],
      14,
      0.7,
    )
  }
  if (pattern) {
    pattern.palm(t, hand, skin, side)
    return { thigh, leg, foot, upper, arm, hand }
  }
  t.form(
    hand,
    skin,
    [
      [0.035, 0.002, 0.002],
      [0.029, 0.029, 0.022],
      [0.012, 0.032, 0.025],
      [0, 0.032, 0.024],
      [-0.037, 0.042, 0.022],
      [-0.069, 0.04, 0.02, 0.004],
      [-0.083, 0.034, 0.015, 0.006],
      [-0.087, 0.003, 0.003, 0.007],
    ],
    16,
    0.86,
  )
  for (let i = 0; i < 4; i++) {
    const x = (1.5 - i) * 0.0187,
      end = [0.148, 0.157, 0.15, 0.132][i]
    t.form(
      hand,
      skin,
      [
        [-0.066, 0.011, 0.016, 0.005, x],
        [-0.091, 0.0098, 0.012, 0.01, x],
        [-0.113, 0.0097, 0.009, 0.019, x],
        [-end + 0.007, 0.008, 0.008, 0.034, x],
        [-end, 0.003, 0.004, 0.038, x],
      ],
      9,
      1,
    )
  }
  t.tube(
    hand,
    skin,
    [V(-side * 0.025, -0.015, 0.004), V(-side * 0.041, -0.041, 0.022), V(-side * 0.045, -0.066, 0.04)],
    0.014,
    7,
    8,
    1,
    0.38,
  )
  return { thigh, leg, foot, upper, arm, hand }
}

export function cutSuit(shop = false, pattern?: Pattern) {
  const older = !!pattern?.older
  const t = new Tailor(),
    skin = shop ? 0xe4b49a : older ? 0xbf9074 : 0xd7a486,
    shirt = shop ? 0xeae4d6 : older ? 0x868574 : 0x627689
  const seat = t.joint('pelvis'),
    body = t.joint('spine'),
    head = t.joint('head', V(0, 0.654, 0.026)),
    bag = t.joint('canvas')
  t.form(seat, navy, [
    [-0.087, 0.133, 0.077],
    [-0.056, 0.178, 0.101],
    [-0.005, 0.181, 0.107],
    [0.074, 0.165, 0.101],
  ])
  clothes(t, body, shop, shirt, skin, bag, older)
  if (!shop) pouch(t, bag)
  if (pattern) pattern.head(t, head, skin)
  else portrait(t, head, shop, skin)
  if (older) {
    t.tube(
      bag,
      0x364657,
      [V(-0.178, -0.048, 0.066), V(0, -0.046, 0.084), V(0.174, -0.049, 0.066)],
      0.023,
      20,
      10,
    )
    t.tube(
      bag,
      0x352e27,
      [V(-0.197, -0.05, 0.061), V(-0.186, -0.05, 0.064), V(-0.146, -0.048, 0.074)],
      0.016,
      6,
      9,
    )
    for (const s of [-1, 1])
      t.tube(
        bag,
        0x7d827c,
        [V(0.119 * s, -0.017, 0.078), V(0.119 * s, -0.047, 0.104), V(0.119 * s, -0.071, 0.075)],
        0.004,
      )
  }
  for (const side of [-1, 1]) limbs(t, side, shop, skin, shirt, pattern)
  const model = t.mesh()
  model.userData.soles = t.soles
  model.userData.far = t.far
  model.userData.dressed = !!pattern
  model.userData.older = older
  return model
}
export type Actor = ReturnType<typeof cutSuit>
export function traveller(parent: T.Object3D, shop = false, prepared?: Actor) {
  const model = prepared ?? cutSuit(shop)
  const full = model.geometry,
    far = new T.BufferGeometry()
  far.attributes = full.attributes
  far.setIndex(model.userData.far)
  delete model.userData.far
  const joint = (name: string) => {
    const bone = model.skeleton.bones.findIndex((b) => b.name === name)
    return { bone, base: V().setFromMatrixPosition(model.skeleton.boneInverses[bone].clone().invert()) }
  }
  const head = joint('head'),
    body = joint('spine'),
    bag = joint('canvas'),
    tail = shop ? null : joint('webbing')
  const arms = [-1, 1].map((s) => ({
    thigh: joint('thigh' + s),
    leg: joint('shin' + s),
    foot: joint('shoe' + s),
    upper: joint('sleeve' + s),
    arm: joint('arm' + s),
    hand: joint('hand' + s),
  }))
  const lid = model.skeleton.getBoneByName('lids'),
    pupil = model.skeleton.getBoneByName('pupil')
  model.castShadow = model.receiveShadow = true
  model.frustumCulled = false
  model.material.shadowSide = T.FrontSide
  function detailAt(distance: number) {
    if (distance > 3.91) model.geometry = far
    else if (distance < 3.5) model.geometry = full
  }
  model.name = shop ? '汐見・店員' : '青楓線・旅客'
  parent.add(model)
  const bone = (b: Skin) => model.skeleton.bones[b.bone]
  function aim(b: Skin, start: T.Vector3, end: T.Vector3, l: number) {
    const vec = end.clone().sub(start),
      joint = bone(b)
    joint.position.copy(start)
    joint.scale.y = vec.length() / l
    joint.quaternion.setFromUnitVectors(down, vec.normalize())
  }
  function pose(s: Stance, clock: number, metres = 0) {
    const { sit, hip, a, feet, swing } = s
    model.position.copy(hip)
    model.rotation.y = a
    const lean = sin(sit * PI),
      breath = sin(clock * 1.36 + 0.36 * sin(clock * 0.73)),
      rest = s.settle,
      look = ss(metres, 648, 682) * (1 - ss(metres, 739, 770)) * sit,
      shift = ss(metres, 438, 447) * (1 - ss(metres, 454, 470)) * sit,
      lower = shop ? ss(clock % 31, 17, 18) * (1 - ss(clock % 31, 21, 22)) : 0
    const trunk = bone(body)
    trunk.rotation.set(
      0.024 + 0.045 * sit + 0.31 * lean + 0.004 * breath + 0.03 * shift + 0.06 * lower + 0.033 * (sit - rest),
      shop ? 0.025 : -0.07 * sit + 0.042 * swing,
      0.02 * sit,
      'YXZ',
    )
    const h = bone(head)
    h.position.copy(head.base).applyQuaternion(trunk.quaternion)
    h.rotation.set(
      0.07 + 0.17 * lean - 0.024 * sit - 0.058 * look + 0.25 * lower + 0.068 * shift + 0.008 * breath,
      shop ? 0.037 + 0.023 * sin(clock * 0.49) : -0.33 * sit - 0.036 - 0.24 * look,
      0.016 - 0.049 * sit,
      'YXZ',
    )
    const cycle = clock % 38.7
    const shut = [1.2, 5.72, 12.5, 15.02, 20.34, 27.91, 34.74].reduce(
      (max, t) => Math.max(max, bell((cycle - t) / 0.071)),
      0,
    )
    const gaze = 0.0016 * sin(clock * 0.79 + 0.55 * sin(clock * 0.27)) - 0.001 * look
    for (const b of [lid, pupil])
      if (b) {
        b.position
          .copy(h.position)
          .add(
            (b === lid
              ? V(0, -0.006 * shut, 0.00045 * shut)
              : V(gaze, -0.0008 - 0.001 * lower, 0)
            ).applyQuaternion(h.quaternion),
          )
        b.quaternion.copy(h.quaternion)
      }
    bone(bag).position.set(
      0.034 * (1 - sit),
      0.15 + 0.025 * sit + 0.077 * lean + 0.058 * (sit - rest),
      0.192 + 0.067 * sit + 0.071 * lean,
    )
    bone(bag).rotation.set(0.02 + 0.074 * sit, -0.076 * sit, -0.024 * swing - 0.044 * sit)
    const canvas = bone(bag)
    canvas.scale.set(1 + 0.03 * rest, 1 - 0.094 * rest, 1 + 0.046 * rest)
    if (tail) bone(tail).position.copy(canvas.position)
    if (tail) bone(tail).quaternion.copy(canvas.quaternion)
    for (let i = 0; i < 2; i++) {
      const side = i * 2 - 1,
        { thigh, leg, foot, upper, arm, hand } = arms[i]
      const ankle = feet[i].sole.clone().sub(hip).applyAxisAngle(up, -a).add(V(0, 0.079))
      const inseam = model.userData.older ? 0.982 : 1
      const knee = hinge(thigh.base, ankle, V(side * 0.073, 0, 1), 0.436 * inseam, 0.421 * inseam)
      aim(thigh, thigh.base, knee, 0.436)
      aim(leg, knee, ankle, 0.421)
      bone(foot).position.copy(ankle)
      bone(foot).rotation.y = feet[i].angle - a
      const shoulder = upper.base.clone().applyQuaternion(trunk.quaternion)
      const wrist = shop
        ? V(side * 0.135, -0.016 + 0.025 * side, 0.268 + side * 0.046)
        : V(side * 0.239, -0.095, 0.05 - 0.138 * side * swing).lerp(
            V(0.174 * side, 0.277 - 0.02 * side, 0.317 + 0.004 * side),
            sit,
          )
      wrist.z += 0.067 * lean
      wrist.y += 0.061 * lean
      // Local -Y runs down the fingers, local -Z through the palm. Lock the
      // padded knuckle row, not the wrist, to the top and the side of the bag.
      const onTop = side < 0
      const fingers = onTop ? V(0.74, -0.415, 0.55) : V(-0.225, -0.75, 0.56)
      const outward = onTop ? V(0, 1, 0.18) : V(0.87, 0.12, 0.58)
      const yy = fingers.normalize().negate(),
        xx = yy.clone().cross(outward).normalize(),
        zz = xx.clone().cross(yy)
      const target = canvas.quaternion
        .clone()
        .multiply(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(xx, yy, zz)))
      const anchor = (onTop ? V(-0.082, 0.091, 0.02) : V(0.163, 0.042, 0.033))
        .multiply(canvas.scale)
        .applyQuaternion(canvas.quaternion)
        .add(canvas.position)
      const grip = V(0, -0.064, -0.019)
      if (!shop) wrist.lerp(anchor.clone().sub(grip.clone().applyQuaternion(target)), sit)
      else {
        wrist.y += 0.043 * lower
        wrist.z += 0.068 * lower
      }
      const elbow = hinge(
        shoulder,
        wrist,
        V(side * (0.27 + 0.37 * sit), -0.91 + 0.43 * sit, -1 + 0.26 * sit),
        0.279,
        0.248,
      )
      aim(upper, shoulder, elbow, 0.279)
      aim(arm, elbow, wrist, 0.248)
      const tip = shop
        ? V(-side * 0.104, -0.033, 0.064)
        : V(-side * 0.007, -0.13, 0.013).lerp(V(-side * 0.099, -0.061, 0.019), sit)
      const palm = bone(hand)
      palm.position.copy(wrist)
      palm.quaternion.setFromUnitVectors(down, tip.normalize())
      palm.rotateY(-side * (shop ? 2.65 : 1.5))
      if (!shop) palm.quaternion.slerp(target, sit)
    }
  }
  const standing = platformStride(0)
  return {
    model,
    dispose() {
      parent.remove(model)
      full.dispose()
      far.dispose()
      model.material.dispose()
      model.skeleton.dispose()
    },
    pose,
    detailAt,
    serve(x: number, y: number, z: number, time: number) {
      pose(standing, time)
      model.position.set(x, y + 0.91, z)
      model.rotation.y = 0.107
    },
  }
}
