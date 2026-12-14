import { Vector3, MathUtils as M, Quaternion } from 'three'
import { V, up, carPose, wrap } from './track'
import { loop, STOP } from './frame'

// All sound, art, walking and camera positions on this bank use one survey.
export const LAKE = 935
export const dock = carPose(LAKE)
const t = V(0, 0, 1).applyQuaternion(dock.orientation)
export const az = Math.atan2(t.x, t.z)
export const grade = t.y / Math.hypot(t.x, t.z)
export const deck = (z: number) => grade * z - 0.032
export const rot = new Quaternion().setFromAxisAngle(up, -az).multiply(dock.orientation)
export const outer = (p: Vector3) => p.clone().applyAxisAngle(up, az).add(dock.p)
export const local = (p: Vector3) => p.clone().sub(dock.p).applyAxisAngle(up, -az)
export const lakeAt = (m: number) => Math.abs(wrap(m, loop) - LAKE) < 0.02
export const nextLake = (m: number) => wrap(m, loop) > STOP + 0.01 && wrap(m, loop) < LAKE + 0.01
export const water = -7.46
export const river = (x: number) =>
  86.77 +
  0.55 * x -
  11.6 * Math.exp(-(((x + 7) / 16) ** 2)) +
  Math.sin((x - 25) * 0.216) * 1.37 +
  Math.sin((x - 25) * 0.504) * 0.34 +
  M.smoothstep(x, -4, 14) * (25 - x) * 0.853
export const shore = (z: number) =>
  -39 +
  5.13 * Math.exp(-(((z - 48) / 10) ** 2)) +
  6 * Math.exp(-(((z - 82) / 12) ** 2)) +
  2.45 * Math.sin(z * 0.098) +
  1.27 * Math.cos(z * 0.216) -
  0.008 * Math.max(0, z - 113) ** 2 -
  0.022 * Math.min(0, z + 6) ** 2
export const width = (x: number) =>
  4.49 + 0.63 * Math.sin(0.33 * x) + 0.36 * Math.sin(x * 0.75) + M.smoothstep(-x, 19, 44) * 4.3
export const level = (x: number) =>
  water +
  M.smoothstep(x, -39, 43) * 1.56 +
  M.smoothstep(x, -27, -25) * 0.14 +
  M.smoothstep(x, 5, 8) * 0.18 +
  M.smoothstep(x, 29, 30) * 0.23
export const crossing = river(-6)
export const railBenches = [
  { x: -8.99, z: 4.32, yaw: -Math.PI / 2 },
  { x: -5.15, z: -6.4, yaw: -Math.PI / 2 },
  { x: -35.96, z: 48, yaw: 2.33 },
  { x: -47.57, z: 87.53, yaw: 2.42 },
]
export const board = { x: -5.81, z: 4.48 }
export const pierStart = V(-33, -6.69, 79)
export const pierEnd = V(-48, -6.69, 89)
const p = (x: number, y: number, z: number) => V(x, y, z)
export const street = [
  p(-3.35, deck(0), 0),
  p(-11, deck(0), 0),
  p(-15, -0.45, 3),
  p(-16, -1.31, 14),
  p(-14, -2.21, 26),
  p(-12, -3.14, 37),
  p(-14.3, -3.96, 50),
  p(-11, -4.6, 57),
  p(-6, -5.37, crossing - 9),
]
export const foot = [street.at(-1)!, p(-6, -5.37, crossing + 9)]
export const beach = [foot[1], p(-12, -5.78, 82.5), p(-21, -6.16, 81.8), p(-27, -6.55, 80), pierStart]
export const pier = [pierStart, pierEnd]
export const bank = [
  street.at(-1)!,
  p(-14, -5.87, 61),
  p(-24, -6.35, 58.5),
  p(-32, -6.43, 55),
  p(-35, -6.5, 48),
  p(-33.5, -6.32, 40),
  p(-30, -5.24, 30),
  p(-30, -3.86, 20),
  p(-28, -2.22, 10),
  p(-22, -1.13, 5.2),
  street[2],
]
export const lines = [street, foot, beach, pier, bank]
export const outbound = [...street, ...foot.slice(1), ...beach.slice(1), pierEnd]
export const inbound = [
  ...pier.slice(0, -1).reverse(),
  ...beach.slice(0, -1).reverse(),
  ...bank,
  ...street.slice(0, 2).reverse(),
]
export const lengthOf = (a: Vector3[]) => a.slice(1).reduce((n, v, i) => n + a[i].distanceTo(v), 0)
export const pieces = lines.flatMap((path, j) =>
  path.slice(1).map((b, i) => {
    const a = path[i],
      x = b.x - a.x,
      z = b.z - a.z,
      dd = x * x + z * z
    return { a, b, j, x, z, dd, r: [1.48, 1.18, 1.53, 1.65, 1.42][j] }
  }),
)
export function project(x: number, z: number) {
  let ds = Infinity,
    y = 0,
    id = 0,
    r = 0,
    angle = 0,
    t = 0
  for (const e of pieces) {
    const u = M.clamp(((x - e.a.x) * e.x + (z - e.a.z) * e.z) / e.dd, 0, 1)
    const q = (x - e.a.x - u * e.x) ** 2 + (z - e.a.z - u * e.z) ** 2
    if (q < ds) {
      ds = q
      y = M.lerp(e.a.y, e.b.y, u)
      id = e.j
      r = e.r
      angle = Math.atan2(e.x, e.z)
      t = u
    }
  }
  return { d: Math.sqrt(ds), y, id, r, angle, t }
}
export const houses = [
  [-7.42, 17, 7.8, 7, 0.14],
  [-22.95, 16, 7.3, 6, -0.118],
  [-21, 33, 8.6, 7.8, 0.04],
  [-5.15, 43, 7.13, 8, -0.14],
  [-22, 49, 8.5, 7, 0.25],
  [-3.81, 55, 6.5, 5.72, 0.11],
]
export function floor(x: number, z: number) {
  if (x < -5.1 && x > -6.22 && Math.abs(z - 6.1) < 0.51) return
  if (x > -9.9 && x < -5.93 && z > 1.1 && z < 7.31) {
    if (
      (z < 1.96 && Math.abs(x + 7.15) > 0.69) ||
      x < -9.37 ||
      z > 6.68 ||
      x > -6.27 ||
      (x < -8.52 && Math.abs(z - 4.32) < 1.41)
    )
      return
    return -0.032
  }
  if (x >= -5.91 && x <= -1.665 && Math.abs(z) < 12.36) {
    if (x < -4.61 && (Math.abs(z + 6.4) < 1.48 || Math.abs(z - 8.5) < 1.45 || Math.abs(z + 10) < 1.41)) return
    if (x < -5.37 && Math.abs(z) > 1.24) return
    if (x < -4.38 && Math.abs(Math.abs(z) - 3.11) < 0.42) return
    return deck(z)
  }
  const a = project(x, z)
  if (a.d > a.r - 0.263 || (x > -5.82 && z < 9)) return
  if (z < 1.5 && Math.abs(z) > 1.23 && x > -11) return
  if (a.id === 3) {
    if ((x + 48) * -0.832 + (z - 89) * 0.555 > -0.32) return
    if (Math.hypot(x + 47.57, z - 87.53) < 0.73) return
  }
  if (Math.abs(z - 48) < 1.16 && x < -35.44) return
  return a.y
}
export function wayHome(p: Vector3) {
  const { id } = project(p.x, p.z)
  let path = outbound
  if (id === 4) path = street.slice(0, 2).concat(bank.slice(1).reverse())
  const seq = [V(-3.35, 0, -5.135), ...path]
  let best = Infinity,
    start = 0
  for (let k = 1; k < seq.length; k++) {
    const a = seq[k - 1],
      b = seq[k],
      s = b.clone().sub(a)
    s.y = 0
    const q = a.clone().addScaledVector(s, M.clamp(p.clone().sub(a).dot(s) / s.lengthSq(), 0, 1))
    const d = Math.hypot(q.x - p.x, q.z - p.z)
    if (d < best) {
      best = d
      start = k - 1
    }
  }
  if (p.x > -5.92) start = p.z < -1 ? 0 : 1
  const targets = seq.slice(0, start + 1).reverse()
  if (p.x > -5.92) targets.unshift(V(-3.35, 0, p.z))
  return targets.concat([V(-1.92, 0, -5.135), V(-0.24, 0, -5.135)])
}

// Fine-grid shoreline. The centre of the bridge follows the stream at the
// surveyed rail crossing. Do not raise the riverbed under a floating deck.
const alignment = [
  [-80, 9],
  [-55, 3.58],
  [-35, 0.68],
  [0, 0],
  [15, 0.08],
  [25, 0.47],
  [40, 2.1],
  [55, 5.2],
  [74, 11.4],
  [86, 17],
  [100, 24.8],
  [114, 33],
  [143, 51],
  [180, 84],
]
export function rightOfWay(z: number) {
  let j = 1
  while (j < alignment.length - 1 && alignment[j][0] < z) j++
  const [a, x] = alignment[j - 1],
    [b, y] = alignment[j]
  return M.lerp(x, y, (z - a) / (b - a))
}
export function bankY(x: number, z: number) {
  const ss = M.smoothstep,
    d = rightOfWay(z) - x,
    r = Math.abs(z - river(x)) - width(x),
    b = x - shore(z)
  const noise =
    Math.sin(0.27 * x - 0.41 * z) * 0.17 +
    0.056 * Math.sin(x * 2.1 + z * 0.84) +
    0.25 * Math.sin(x * 0.67 + z * 0.1)
  const edge = level(x)
  let h = -0.31 - 0.079 * Math.max(0, z) - 0.02 * Math.max(0, -x - 14) + noise
  h = Math.max(h, water + 0.49 + noise)
  if (z > 109) h += ss(z, 109, 137) * (3.5 + noise * 1.7)
  h = M.lerp(-1.93 + ss(-d, 3, 28) * (8 + noise * 7), h, ss(d, 1, 8))
  if (x < -3 && x > -46 && z > -2 && z < 87) {
    const q = project(x, z)
    if (q.id !== 1 && q.id !== 3) h = M.lerp(q.y - 0.115 + noise * 0.12, h, ss(q.d, q.r + 0.4, 5.6))
  }
  if (z < 0) h += ss(-z, 13, 54) * (6 + noise * 3)
  h = M.lerp(edge - 0.47 + noise * 0.31, h, ss(r, -1.35, Math.min(8.8, 3.4 + Math.max(0, x) * 0.17)))
  if (x > 5 && x < 54) h = Math.min(h, edge - 0.34 + Math.max(r + 0.4, 0) * 0.244 + noise * 0.41)
  h = M.lerp(water - 0.23 + noise * 0.21 + Math.min(0, b) * 0.33, h, ss(b, -0.9, 4.2))
  if (Math.abs(d) < 4 && z < 86) h = Math.min(h, -1.71)
  if (x < -34.88 && Math.abs(z - 48) < 8) h = Math.min(h, -6.54 + Math.min(0, b) * 0.36)
  if (x < -34.6 && z > 51 && z < 57) h = Math.max(h, -6.623 - 0.23 * ((x + 36.33) ** 2 + (z - 53.83) ** 2))
  if (x < -38 && z > 87) h = Math.min(h, water - 0.35)
  if (x > 0 && z > 71 && z < 120) h = Math.min(h, edge - 0.39 + Math.max(0, r + 0.9) * 0.26)
  if (x > -2 && x < 30 && z > 73)
    h = Math.min(h, edge + 0.53 + 0.12 * Math.abs(z - 77 - 0.936 * x) + noise * 0.29)
  if (z > 130) h = M.lerp(h, -15, ss(z, 130, 153))
  if (x > -4 && x < 4 && Math.abs(z - river(x)) < width(x) + 2.3)
    h = Math.min(h, edge - 0.23 + Math.max(0, r) * 0.32)
  if (z < 1.1 && x > -31 && x < 4) {
    const d = Math.abs(x + 10 + Math.max(0, -z - 52) * 0.114)
    h = M.lerp(
      Math.min(h, -1.53),
      h,
      ss(d, 6.71, 18.86) * ss(-z, 14, 46) + ss(d, 10, 19) * (1 - ss(-z, 14, 46)),
    )
  }
  if (z < -48) h = M.lerp(h, Math.min(h, -1.69), ss(-z, 48, 71))
  return h
}
