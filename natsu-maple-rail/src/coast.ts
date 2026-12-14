import * as T from 'three'
import { V, up } from './track'
import * as lake from './lakeside'
export const junction = V(-10, 0, -25)
export const harbour = V(-182, 0, -1160)
export const seaY = -5.6
const control = [
  [-10, 0, -25],
  [-10, 0, -56],
  [-15, 0.17, -96],
  [-47, 0.75, -161],
  [-68, 2.8, -234],
  [-65, 4, -305],
  [-91, 6.3, -383],
  [-149, 8.7, -476],
  [-168, 9.2, -544],
  [-167, 8.7, -617],
  [-190, 7, -698],
  [-231, 5.4, -773],
  [-243, 4.2, -841],
  [-234, 3.1, -905],
  [-200, 1.8, -999],
  [-182, 0.5, -1081],
  [-182, 0, -1124],
  [-182, 0, -1160],
]
const branch = new T.CatmullRomCurve3(control.map(([x, y, z]) => V(x, y, z)))
branch.arcLengthDivisions = 3200
branch.updateArcLengths()
export const length = branch.getLength()
export function rail(s: number) {
  const pos = (s: number) =>
    s < 0
      ? junction.clone().add(V(0, 0, -s))
      : s > length
        ? harbour.clone().add(V(0, 0, length - s))
        : branch.getPointAt(s / length)
  const p = pos(s),
    f = pos(s + 0.3)
      .sub(pos(s - 0.3))
      .normalize(),
    x = f.clone().cross(up).normalize()
  return {
    p,
    f,
    x,
    angle: Math.atan2(-f.x, -f.z),
    point: (dx: number, dy: number) => p.clone().addScaledVector(x, dx).addScaledVector(up, dy),
  }
}
export function localPose(s: number) {
  const a = rail(s + 4.9),
    b = rail(s - 4.9),
    forward = a.p.clone().sub(b.p).normalize(),
    x = forward.clone().cross(up).normalize()
  const y = x.clone().cross(forward)
  const orientation = new T.Quaternion().setFromRotationMatrix(
    new T.Matrix4().makeBasis(x, y, forward.clone().negate()),
  )
  return { p: a.p.lerp(b.p, 0.5), orientation, curv: a.f.sub(b.f).dot(x) / 9.8 }
}
export function coastPose(s: number) {
  const { p, orientation, curv } = localPose(s)
  return {
    p: lake.outer(p),
    orientation: new T.Quaternion().setFromAxisAngle(up, lake.az).multiply(orientation),
    curv,
  }
}
export const transfer = (x: number, z: number) =>
  (x >= -15.44 && x <= -12.59 && z < 1.09 && z >= -14.68) ||
  (x >= -13.95 && x <= -10.27 && Math.abs(z) < 1.01)
export const atPier = (x: number, z: number) =>
  x >= -15.72 && x <= -11.625 && Math.abs(z + 25) < 11.9 && !(x < -15.07 && Math.abs(z + 25) < 8)
export const bridgeWay = (x: number, z: number) => transfer(x, z) || atPier(x, z)
export const sharedFloor = (x: number, z: number) => (bridgeWay(x, z) ? -0.032 : lake.floor(x, z))
export function lead(p: T.Vector3, second: boolean) {
  const list: T.Vector3[] = []
  const on = bridgeWay(p.x, p.z) && p.z < -0.8
  if (on !== second) {
    if (on) list.push(V(-14, 0, p.z), V(-14, 0, 0), V(-10.65, 0, 0))
    else {
      const part = lake.wayHome(p)
      if (p.x < -10.5 && p.z > 1.22) list.push(...part.slice(0, -4))
      else if (p.x >= -5.91) list.push(V(-3.35, 0, p.z), V(-3.35))
      list.push(V(-10.6), V(-14))
    }
  }
  if (second) {
    if (on) list.push(V(-14, 0, p.z))
    if (!on && p.x < -11.3 && p.z > -0.8 && p.z < 1.21 && p.x > -15.73) list.splice(0, list.length, V(-14))
    list.push(V(-14, 0, -19.865), V(-11.88, 0, -19.865), V(-10.21, 0, -19.865))
    return list
  }
  if (on) return [...list, V(-3.35), V(-3.35, 0, -5.135), V(-0.24, 0, -5.135)]
  return lake.wayHome(p)
}
export function beachX(z: number) {
  return (
    -96.4 +
    2.6 * Math.sin(z * 0.057) +
    1.47 * Math.cos(z * 0.119) +
    Math.min(32, Math.max(0, -z - 36) * 0.278) +
    Math.min(40, Math.max(0, z - 201) * 0.46)
  )
}
export function landY(x: number, z: number) {
  const sand = beachX(z)
  const hill = -0.24 - 4.12 * T.MathUtils.smoothstep(-x, 4, 70)
  const port = T.MathUtils.smoothstep(z, 80, 96)
  return T.MathUtils.lerp(
    hill,
    seaY - 0.025 + (x - sand) * 0.083,
    T.MathUtils.smoothstep(-x, 73, 95) * (1 - port),
  )
}
const points = [
  [-3.4, 0],
  [-13, 0],
  [-22, 0],
  [-30, 0],
  [-47, 1],
  [-66, 9],
  [-75, 9],
  [-89, 11],
  [-91, 29],
  [-92, 49],
  [-84, 66],
  [-82, 87],
  [-82, 105],
  [-99, 105],
  [-124, 105],
  [-124, 156],
  [-103, 158],
  [-80, 159],
  [-65, 149],
  [-56, 118],
  [-47, 92],
  [-38, 75],
  [-24, 57],
  [-19, 25],
  [-13, 0],
  [-3.4, 0],
]
export const dockPath = points.map(([x, z], i) =>
  V(x, i >= 12 && i <= 17 ? -4.129 : i === 11 ? -4.14 : landY(x, z) + 0.218, z),
)
export const shop = [V(-30, dockPath[3].y, 0), V(-30, dockPath[3].y, -4.25), V(-30, dockPath[3].y, -7.73)]
export const walkLength = dockPath.slice(1).reduce((sum, p, j) => sum + p.distanceTo(dockPath[j]), 0)
export const segments = [
  ...dockPath
    .slice(1)
    .map((b, i) => ({ a: dockPath[i], b, i, r: i >= 6 && i <= 9 ? 3.2 : i >= 12 && i <= 16 ? 1.83 : 2.09 })),
  ...shop.slice(1).map((b, i) => ({ a: shop[i], b, i: 25 + i, r: 1.3 })),
]
export function nearest(x: number, z: number) {
  let best = Infinity,
    id = 0,
    dist = 0,
    y = 0,
    angle = 0,
    r = 0
  for (const a of segments) {
    const u = a.b.x - a.a.x,
      v = a.b.z - a.a.z,
      t = T.MathUtils.clamp(((x - a.a.x) * u + (z - a.a.z) * v) / (u * u + v * v), 0, 1)
    const d = Math.hypot(x - a.a.x - t * u, z - a.a.z - t * v)
    if (d - a.r < best) {
      best = d - a.r
      id = a.i
      dist = d
      r = a.r
      y = T.MathUtils.lerp(a.a.y, a.b.y, t)
      angle = Math.atan2(-v, u)
    }
  }
  return { id, dist, y, angle, r }
}
export const seaSeats = [
  [-5.4, -6.57],
  [-50, -0.04],
  [-80.69, 76],
  [-108, 159.32],
  [-23.87, 46],
].map(([x, z]) => ({ x, z, yaw: Math.PI / 2 }))
export const openShop = (h: number) => h >= 6 && h < 20
export const indoors = (x: number, z: number) => Math.abs(x + 30) < 4.06 && z < -4.22 && z > -10.71
export const counter = (x: number, z: number) => Math.abs(x + 30) < 2.73 && z < -7.2 && z >= -9.51
export const lodging = (x: number, z: number) => Math.abs(x + 67) < 4 && z >= 67.45 && z < 78.45
export const foyer = (x: number, z: number) => x >= -82.8 && x <= -64 && Math.abs(z - 66) < 1.6
export const roomSeats = [
  { x: -69.95, z: 74.8, yaw: 1.57 },
  { x: -64.83, z: 76.35, yaw: 1.57 },
]
export const inLobby = (x: number, z: number) => x > -9.77 && x < -5.9 && z > 1.5 && z < 7
export const mat = -3.88
export function quayFloor(x: number, z: number) {
  if (x < -5.27 && x > -6.39 && Math.abs(z - 2.26) < 0.51) return
  if (foyer(x, z)) return T.MathUtils.lerp(dockPath[10].y, -4.078, T.MathUtils.smoothstep(x, -82, -69))
  if (lodging(x, z)) {
    if (z < 70.44) {
      if (Math.abs(x + 67) > (z < 68 || z > 69.9 ? 0.67 : 1.29)) return
      return -4.078 + 0.198 * T.MathUtils.smoothstep(z, 68.5, 69.58)
    }
    if (
      z > 78.02 ||
      x < -70.58 ||
      x > -63.44 ||
      (Math.abs(x + 67.89) < 1.15 && Math.abs(z - 74) < 0.81) ||
      (Math.abs(x + 64.92) < 0.85 && Math.abs(z - 76.12) < 1.42) ||
      Math.hypot(x + 65.95, z - 77.32) < 0.55
    )
      return
    return mat
  }
  if (x > -1.63 || seaSeats.some((b) => Math.abs(x - b.x) < 0.6 && Math.abs(z - b.z) < 1.32)) return
  if (x >= -6.05 && Math.abs(z) < 12.2) return -0.032
  if (x >= -11.65 && Math.abs(z) > 1.32) return
  if (indoors(x, z) && z > -9.38) {
    if (x < -33.02 && Math.abs(z + 6.88) < 1.1) return
    return shop[0].y
  }
  const a = nearest(x, z)
  if (a.dist > a.r - 0.27) return
  if (a.id >= 25 && z < -3 && Math.abs(x + 30) > 0.94) return
  return a.y
}
export function townReturn(p: T.Vector3): T.Vector3[] {
  if (foyer(p.x, p.z) || lodging(p.x, p.z)) {
    const entry = p.z > 67.5 ? [V(-67, 0, 69), V(-67, 0, 66)] : [V(p.x, 0, 66)]
    if (p.z > 70) entry.unshift(V(-67, 0, 71.7))
    if (p.z >= 73 && p.x < -68) entry.unshift(V(-69.9, 0, 72.24))
    else if (p.z > 73) entry.unshift(V(-66.51, 0, 72.26))
    return [...entry, dockPath[10], ...townReturn(dockPath[10])]
  }
  const { id } = nearest(p.x, p.z)
  const path =
    id >= 25
      ? [shop[2], shop[1], ...dockPath.slice(0, 4).reverse()]
      : id <= 11
        ? dockPath.slice(0, id + 1).reverse()
        : dockPath.slice(id + 1)
  if (p.x >= -6) path.splice(0, path.length, V(-3.35, 0, p.z))
  return path.concat([V(-3.35, 0, -5.135), V(-0.26, 0, -5.135)])
}
export const shiomi = {
  name: '汐見',
  m: -1,
  platform: (z: number) => -0.032,
  walkFloor: quayFloor,
  nearBench: (x: number, z: number) =>
    [...seaSeats, ...roomSeats].find((b) => Math.hypot(x - b.x, z - b.z) < 1.6),
  timetable: { x: -5.79, z: 4 },
  atLanding: (p: T.Vector3) => p.clone(),
  inCar: (p: T.Vector3) => p.clone(),
  returnWaypoints: townReturn,
  dockRotation: new T.Quaternion(),
  board: 'tideBoard',
  sign: 'tide',
  cue: 'seaArrive',
  next: 0,
}
export type Route = {
  s: number
  dir: number
  quiet: boolean
  unmanned?: boolean
  rider?: boolean
  aboard: number
}
