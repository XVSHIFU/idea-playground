import { furin } from './furin'
import { ajisai } from './ajisai'
import type { Surface } from './survey'
import { trail } from './trail'
import { jinja } from './jinja'
import * as T from 'three'
import { V, rng } from './track'
import { grade, benches, stop } from './site'
import { Kit, pi, bench, roof, palette } from './craft'
import type { Maps, Light } from './light'
export function station(parent: T.Group, m: Maps, l: Light, surface: Surface) {
  const paint = palette(m, l),
    root = new T.Group(),
    rnd = rng(723)
  const shrine = jinja(parent, paint, surface),
    path = trail(parent, paint, surface)
  parent.add(root)
  root.position.y = -0.032
  root.rotation.x = -Math.atan(grade)
  const k = new Kit(paint, root)
  const b = k.block.bind(k)
  b('slate', -4, -0.78, 0, 5.06, 1.42, 25.52)
  b('mortar', -3.98, -0.092, 0, 5.07, 0.18, 25.42)
  for (let i = -15; i <= 15; i++) {
    const z = i * 0.816
    b('stone', -1.69, -0.094, z, 0.508, 0.2, 0.808, rnd(0.94, 1.24), 0, 0, 0, true)
    b('chalk', -1.946, 0.006, z, 0.08, 0.011, 0.81)
    b('gold', -2.122, 0.006, z, 0.23, 0.018, 0.807, 0.89)
    for (let j = -3; j <= 3; j++)
      for (let a of [-1, 0, 1]) k.post('gold', -2.122 + a * 0.074, z + j * 0.104, 0.012, 0.008, 0.017)
    b('ink', -5.67, 0.002, z, 0.15, 0.009, 0.814)
    for (let j = -8; j <= 8; j++) b('steel', -5.67, 0.008, z + j * 0.047, 0.146, 0.009, 0.024, 0.57)
    if (i % 2 === 0) b('ink', -3.86, 0.001, z, 3.22, 0.005, 0.007)
  }
  for (let b0 of benches.slice(0, 2)) bench(k, b0.x, 0, b0.z)
  for (let s of [-1, 1]) {
    for (let i = 0; i < 6; i++) k.post('steel', -1.8 - i * 0.807, s * 12.58, 0, 1.1, 0.033)
    for (let i = 0; i < 4; i++) k.post('steel', -6.1, s * (8.23 + i * 1.45), 0, 1.1, 0.033)
    for (const h of [0.36, 0.72, 1.092]) {
      k.beam('steel', V(-1.8, h, 12.58 * s), V(-6.1, h, 12.58 * s), 0.03)
      k.beam('steel', V(-6.1, h, 12.58 * s), V(-6.1, h, 8.2 * s), 0.03)
    }
  }
  // timber wall panels and a through passage, in station coordinates
  for (const s of [-1, 1]) {
    const z = 1 + s * 4.525
    b('chalk', -8.35, 1.51, z, 4.66, 3.01, 6.362, 0.73)
    for (let x of [-6.007, -10.699]) {
      for (let j = 0; j < 30; j++)
        b('cedar', x, 0.475, z + (j - 14.5) * 0.212, 0.092, 0.95, 0.206, rnd(0.73, 1.17))
      for (const h of [0.082, 0.959, 2.36, 2.91]) b('bark', x, h, z, 0.18, 0.112, 6.37)
      for (let u = -3; u <= 3; u += 1.5) b('bark', x, 1.53, z + u, 0.16, 3.06, 0.119)
      b('bark', x, 1.61, z + s * 0.89, 0.169, 1.211, 2.794)
      for (let i = 0; i < 5; i++)
        for (let j = 0; j < 2; j++)
          b('copper', x, 1.34 + j * 0.532, z + s * 0.89 + (i - 2) * 0.525, 0.182, 0.486, 0.477, 0.56)
    }
    for (let j = 0; j < 25; j++)
      b('cedar', -6.09 - j * 0.185, 1.34, 1 + s * 1.329, 0.179, 2.68, 0.103, rnd(0.72, 1.1))
    for (const x of [-6.024, -8.332, -10.66]) b('bark', x, 1.51, 1 + s * 1.328, 0.196, 3.02, 0.193)
  }
  b('slate', -8.565, -0.532, 1, 4.604, 1.013, 15.88)
  b('mortar', -8.88, -0.395, 1, 5.91, 0.79, 2.69)
  for (const x of [-6, -10.68]) b('bark', x, 2.701, 1, 0.21, 0.578, 15.97)
  const house = new Kit(paint, root, -8.351, 0, 1, pi * 0.5)
  roof(house, 0, 3.13, 0, 16.47, 6.46, 1.391)
  house.block('station', 0, 2.641, 2.501, 2.292, 0.55, 0.075)
  house.block('station', 0, 2.641, -2.49, 2.292, 0.55, 0.076, 1, pi)
  house.block('board', 2.32, 1.46, 2.45, 0.978, 1.41, 0.061)
  house.block('forestPrint', 4.13, 1.527, 1.53, 1.32, 0.39, 0.012)
  house.block('bark', 0, 2.981, 0, 15.48, 0.091, 4.95)
  for (let x of [-2, -1, 0, 1, 2]) house.block('cedar', 0, 2.813, x, 2.66, 0.204, 0.187)
  house.finish()
  for (const z of [-8.82, -2.92, 5.22, 9.46]) {
    b('cedar', -4.79, 1.387, z, 0.146, 2.774, 0.157)
    b('slate', -4.79, 0.142, z, 0.26, 0.284, 0.26)
    b('bark', -4.391, 2.802, z, 3.18, 0.195, 0.162)
    k.beam('cedar', V(-4.79, 2.124, z), V(-3.77, 2.74, z), 0.118, 1, 3)
  }
  for (let j = 0; j < 28; j++) b('bark', -4.53, 2.966, j * 0.69 - 9.128, 3.64, 0.096, 0.096)
  b('copper', -4.531, 3.032, 0.19, 3.68, 0.088, 19.78, 1.15, 0, 0, 0.077)
  for (let x of [-2.71, -3.92, -5.1]) b('bark', x, 2.93, 0.19, 0.122, 0.18, 19.84)
  for (let z of [-6.43, 1.1, 6.87]) {
    b('steel', -3.812, 2.667, z, 0.262, 0.085, 1.684)
    b('paper', -3.81, 2.606, z, 0.168, 0.053, 1.57)
  }
  for (const z of [-9.85, 10.77]) {
    for (const a of [-1, 1]) k.post('steel', -5.31, z + a * 0.993, 0, 2.116, 0.055)
    b('ink', -5.31, 1.619, z, 0.15, 0.953, 2.364)
    b('eki', -5.214, 1.619, z, 2.312, 0.918, 0.052, 1, pi / 2)
  }
  const vend = new Kit(paint, root, -5.508, 0, 3.588, pi / 2)
  vend.block('white', 0, 0.953, 0, 1.067, 1.829, 0.739, 0.858, 0, 0, 0, true)
  vend.block('ink', 0, 1.382, 0.38, 1.012, 0.739, 0.033)
  vend.block('shelf', 0, 1.382, 0.405, 0.976, 0.681, 0.016)
  vend.block('vermilion', 0, 0.538, 0.376, 1.03, 0.884, 0.023)
  vend.block('steel', 0.34, 0.804, 0.416, 0.269, 0.297, 0.052)
  vend.block('ink', 0.36, 0.862, 0.452, 0.125, 0.048, 0.033)
  vend.block('ink', -0.08, 0.277, 0.405, 0.736, 0.181, 0.061)
  vend.block('ink', 0, 0.042, 0, 0.974, 0.091, 0.668)
  for (let j = 0; j < 3; j++) {
    const x = 0.321 * (j - 1)
    vend.block('ink', x, 0.964, 0.421, 0.201, 0.074, 0.054)
    vend.block('steel', x, 0.964, 0.457, 0.153, 0.05, 0.023, 1.15, 0, 0, 0, true)
    vend.block('gold', x, 0.965, 0.471, 0.083, 0.015, 0.009)
  }
  vend.block('steel', -0.08, 0.391, 0.423, 0.781, 0.028, 0.089)
  vend.block('ink', 0.37, 0.778, 0.452, 0.159, 0.017, 0.026)
  vend.finish()
  house.block('journeyPrint', 5.55, 1.54, 2.454, 0.789, 1.134, 0.052)
  for (const s of [-1, 1]) {
    house.block('bark', 2.32 + s * 0.52, 1.46, 2.49, 0.046, 1.521, 0.096)
    house.block('bark', 2.32, 1.46 + s * 0.732, 2.49, 1.052, 0.043, 0.08)
  }
  house.finish()
  // Station keeper's pail and bundled broom against the end wall.
  k.part('steel', new T.CylinderGeometry(0.155, 0.13, 0.27, 18), V(-5.709, 0.141, -8.164), V(1, 1, 1))
  k.post('ink', -5.709, -8.164, 0.275, 0.002, 0.142)
  k.beam('cedar', V(-5.61, 0.118, -8.73), V(-5.918, 1.419, -8.83), 0.018)
  for (let i = -7; i <= 7; i++)
    k.beam('dust', V(-5.674, 0.311, -8.737), V(-5.55, 0.023, -8.69 + i * 0.019), 0.014)
  for (let i = 0; i < 16; i++)
    k.beam(
      'ink',
      V(-3.22 - 0.047 * i, 0.0015, 5.8 + Math.cos(i) * 0.03),
      V(-3.267 - 0.047 * i, 0.0015, 5.8 + Math.cos(i + 1) * 0.03),
      0.003,
      0.7,
      3,
    )
  const animateBell = furin(root)
  const blooms = ajisai(root, paint)
  const blossom = new T.IcosahedronGeometry(1, 0)
  for (let i = 0; i < 198; i++) {
    const x = rnd(-5.9, -2.86)
    k.part(
      i % 3 ? 'dust' : 'moss',
      blossom,
      V(x, 0.007, rnd(-12, 12)),
      V(0.049, 0.007, 0.023),
      new T.Quaternion().setFromAxisAngle(V(0, 1, 0), rnd(0, 6)),
    )
  }
  k.finish()
  // Livery and running gear remain children of the train, visible from the platform.
  return (p: T.Vector3) => {
    animateBell(p, l.uTime.value)
    root.visible = p.distanceTo(stop.p) < 87
    if (root.visible)
      for (const b of blooms) {
        const bud = T.MathUtils.smoothstep(l.uTints.value.x, 0.02, 0.89)
        b.visible = bud > 0.002 && b.getWorldPosition(V()).distanceToSquared(p) < 34 ** 2
        if (b.visible) b.scale.setScalar(bud)
      }
    shrine(p)
    path(p)
  }
}
export function livery(car: T.Group, m: Maps, l: Light) {
  const k = new Kit(palette(m, l), car)
  const b = k.block.bind(k)
  b('ink', 0, -0.25, 0, 2.52, 0.402, 14.87)
  b('steel', 0, 2.44, 0, 2.79, 0.157, 15.02, 0.68, 0, 0, 0, true)
  for (const s of [-1, 1]) {
    b('ink', s * 1.356, 2.322, 0, 0.089, 0.145, 15.05)
    b('copper', s * 1.382, 2.146, 0, 0.018, 0.291, 14.938)
    for (const z of [-6.66, 0, 6.66]) {
      const len = z === 0 ? 8.847 : 1.43
      b('copper', s * 1.379, 0.396, z, 0.011, 0.782, len)
      b('chalk', s * 1.389, 0.593, z, 0.008, 0.104, len)
      b('brass', s * 1.39, 0.495, z, 0.009, 0.023, len)
      b('steel', s * 1.372, 0.028, z, 0.045, 0.068, len)
    }
    for (let i = -3; i <= 3; i++) b('copper', s * 1.376, 1.391, i * 1.47, 0.017, 1.196, 0.128)
    for (let i of [-5.136, 5.136]) {
      b('steel', s * 1.337, -0.027, i, 0.168, 0.067, 1.31)
      k.beam('ink', V(-1.21, -0.711, i), V(1.21, -0.711, i), 0.394, 1, 2)
    }
    b('copper', 0, 0.354, s * 7.486, 2.674, 0.756, 0.04)
    b('chalk', 0, 0.594, s * 7.511, 2.655, 0.102, 0.022)
    b('copper', 0, 2.14, s * 7.486, 2.741, 0.326, 0.019)
    b('nextStop', 0, 2.159, s * 7.5, 1.128, 0.256, 0.026, 1, s === 1 ? 0 : pi)
    for (let x of [-0.867, 0.867]) {
      k.beam('steel', V(x, 0.41, s * 7.507), V(x, 0.41, s * 7.586), 0.141, 1, 2)
      k.beam('paper', V(x, 0.41, s * 7.58), V(x, 0.41, s * 7.599), 0.11, 1, 2)
    }
  }
  return k.finish(false)
}
