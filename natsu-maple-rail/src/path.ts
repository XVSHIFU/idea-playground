import * as T from 'three'
import { V, up, at } from './track'
import { toSite, platform } from './frame'
export const entry = toSite(at(195.0).to(-9.95, 1.38))
entry.y = 0.252
export const beta = 1.075,
  rise = 0.151,
  tread = 0.407,
  steps = 32,
  top = steps * rise,
  run = steps * tread
export const sh = (u: number, d: number, y = 0) => V(u, y, -d).applyAxisAngle(up, beta).add(entry)
export const proj = (x: number, z: number) => {
  const a = x - entry.x,
    b = z - entry.z
  return { u: a * Math.cos(beta) - b * Math.sin(beta), d: -a * Math.sin(beta) - b * Math.cos(beta) }
}
export const road = new T.CatmullRomCurve3([
  V(-10.44, platform(1), 1),
  V(-14, 0.017, 1),
  V(-16.67, 0.226, 3.55),
  V(-16.94, 0.434, 10),
  V(-14.04, 0.36, 17.55),
  V(-12.65, 0.22, 22.18),
  V(-13.51, 0.31, 28.65),
  V(-12.3, 0.61, 34.65),
  V(-9.4, 0.725, 40.81),
  V(-8.1, 0.583, 47.25),
  V(-8.62, 0.236, 52.22),
  V(-6.42, 0.013, 58.66),
  V(-2.11, 0.1, 63.25),
  V(2.12, 0.164, 67.27),
  V(4.45, 0.225, 71.25),
  sh(2.2, -2.5),
  sh(0, -2.9),
])
road.arcLengthDivisions = 600
export const length = road.getLength()
export function section(s: number) {
  const t = T.MathUtils.clamp(s / length, 0, 1),
    p = road.getPointAt(t),
    a = road.getTangentAt(t)
  const yaw = Math.atan2(-a.x, -a.z),
    right = V(-a.z, 0, a.x).normalize()
  return { p, yaw, side: (x: number) => p.clone().addScaledVector(right, x) }
}
const pts = Array.from({ length: 201 }, (_, i) => section((length * i) / 200).p)
export function nearest(x: number, z: number) {
  let best = 1e9,
    h = 0,
    s = 0
  for (let j = 0; j < 200; j++) {
    const a = pts[j],
      b = pts[j + 1]
    if ((x - a.x) ** 2 + (z - a.z) ** 2 > 2 * best + 1) continue
    const dx = b.x - a.x,
      dz = b.z - a.z
    const f = T.MathUtils.clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz), 0, 1)
    const e = (x - a.x - f * dx) ** 2 + (z - a.z - f * dz) ** 2
    if (e < best) {
      best = e
      s = ((j + f) * length) / 200
      h = a.y + (b.y - a.y) * f
    }
  }
  return { distance: Math.sqrt(best), s, h }
}
export const rest = section(45),
  park = rest.side(-1.365)
export function benchFootprint(x: number, z: number) {
  const dx = x - park.x,
    dz = z - park.z
  const c = Math.cos(rest.yaw),
    s = Math.sin(rest.yaw)
  const u = Math.abs(c * dx - s * dz),
    v = Math.abs(s * dx + c * dz)
  return Math.hypot(Math.max(0, u - 0.258), Math.max(0, v - 1.09)) < 0.214
}
export const siteFloor = (x: number, z: number) => {
  const { u, d } = proj(x, z),
    w = Math.abs(u)
  if (Math.abs(u + 2.42) < 0.317 && d > -3.106 && d < -1.896) return
  if (d >= -0.31 && d < run + 0.18 && u > 1.162 && u < 1.692) return
  if (d >= -4.54 && d < run && w < (d < -0.31 ? 2.65 : 1.456)) {
    // Round just the grade breaks at the first and final tread.
    const round = (v: number) => (v <= -0.42 ? 0 : v >= 0.42 ? v : (v + 0.42) ** 2 / 1.68)
    const t = d / tread + 0.46
    return entry.y + (round(t) - round(t - steps)) * rise
  }
  if (d >= run - 0.05 && d <= run + 9.82 && w <= 6.466) {
    if (u > 5.47 && Math.abs(d - run - 2.32) < 1.36) return
    if (u > 2.93 && u < 5.65 && Math.abs(d - run - 6.24) < 0.64) return
    if ((w < 1.86 && d > run + 5.974) || (w < 3.71 && d > run + 6.49)) return
    if (u < -3.45 && u > -6.15 && d > run + 2.15 && d < run + 4.32) return
    if (w > 1.516 && w < 2.426 && d < run + 0.54) return
    if (Math.hypot(w - 2.32, d - run - 4.8) < 0.66) return
    if ((d < run + 0.386 && w < 1.51) || d >= run + 0.386) return entry.y + top
  }
  const r = nearest(x, z)
  if (r.distance < 1.229 && !benchFootprint(x, z)) return r.h
}
export function bank(x: number, z: number, offset: number) {
  const { u, d } = proj(x, z),
    m = Math.abs(u),
    a = nearest(x, z),
    ease = T.MathUtils.smoothstep
  const ridge = Math.min(Math.max((offset - 13) * 0.336, -0.42), 7)
  const bump =
    0.26 * Math.sin(1.62 * x + 0.22 * z) +
    0.27 * Math.cos(0.312 * x - 0.61 * z) +
    0.12 * Math.sin(3.79 * z - 2.1 * x)
  let y = -0.077 + ridge + bump * 1.19
  if (z < 18 && x > -14.5)
    y = T.MathUtils.lerp(
      y,
      platform(z) - 0.41,
      ease(z, -23, -12) * (1 - ease(z, 12, 18)) * ease(x, -14.5, -11),
    )
  if (a.distance < 6)
    y = T.MathUtils.lerp(
      a.h - 0.135 + ease(a.distance, 1.1, 3.25) * (0.43 + bump),
      y,
      ease(a.distance, 2.65, 6),
    )
  if (m < 17 && d > -6 && d < run + 19) {
    const stair = Math.min(Math.max(d / tread, 0), steps) * rise
    const side = ease(m, 1.45, 4.21)
    const riseAway = ease(d, run + 8, run + 16)
    const base =
      entry.y +
      stair -
      0.164 +
      side * (0.68 + bump * 1.46) * (1 - ease(d, run - 2, run + 0.25)) +
      riseAway * (2.9 + bump)
    const w =
      (1 - ease(m, 3.58 + ease(d, run - 7, run) * 4, 12 + ease(d, run - 7, run) * 5)) *
      ease(d, -5.86, -1) *
      (1 - ease(d, run + 14, run + 19))
    y = T.MathUtils.lerp(y, base, w)
  }
  if (a.distance < 4.6)
    y = T.MathUtils.lerp(
      a.h - 0.233 + ease(a.distance, 1.46, 2.88) * (0.49 + bump),
      y,
      ease(a.distance, 1.955, 4.6),
    )
  if (m < 3.6 && d >= -4.6 && d < 1) y = Math.min(y, entry.y - 0.17 + (Math.max(0, d) * rise) / tread)
  return y
}
