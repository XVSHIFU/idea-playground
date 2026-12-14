import { surge } from './tide'
import { fleetAt } from './skiff'
import { inn, refreshment } from './lodging'
import * as T from 'three'
import { V, up, rng } from './track'
import { outer, az } from './lakeside'
import { harbour, seaY, segments, shop, seaSeats, openShop, landY, nearest, beachX } from './coast'
import { Kit, bench, roof, pi, type Paint } from './craft'
import type { Light } from './light'
import type { Shade } from './shower'
import { meshGrid, platform, frond } from './shore'
const ss = T.MathUtils.smoothstep
const newLeaf = new T.IcosahedronGeometry(1, 1)
const tire = new T.TorusGeometry(0.307, 0.024, 6, 28)
export function bike(k: Kit, x: number, y: number, z: number, a: number) {
  const p = (u: number, v: number) =>
    V(u, v)
      .applyAxisAngle(up, a)
      .add(V(x, y, z))
  const bar = (u: number, v: number, r: number, s: number, m = 'copper', w = 0.018) =>
    k.beam(m, p(u, v), p(r, s), w)
  for (const t of [-0.527, 0.527]) {
    k.part('ink', tire, p(t, 0.335), V(1, 1, 1), new T.Quaternion().setFromAxisAngle(up, a))
    for (let n = 0; n < 8; n++)
      bar(t, 0.335, t + 0.3 * Math.sin((n * pi) / 4), 0.335 + 0.3 * Math.cos((n * pi) / 4), 'steel', 0.005)
  }
  bar(0.527, 0.335, 0.342, 0.989)
  bar(-0.527, 0.335, 0, 0.291)
  bar(0.352, 0.87, 0, 0.291, 'vermilion', 0.026)
  bar(-0.53, 0.33, -0.185, 0.812)
  bar(-0.189, 0.871, 0, 0.291, 'vermilion', 0.026)
  bar(-0.18, 0.75, 0.32, 0.78, 'vermilion')
  const c = p(0.342, 1)
  k.block('ink', c.x, c.y, c.z, 0.034, 0.048, 0.512, 1, a)
  const b = p(-0.18, 0.869)
  k.block('bark', b.x, b.y, b.z, 0.245, 0.069, 0.15, 1, a)
}
export function town(
  parent: T.Group,
  paint: Paint,
  l: Light,
  plants: (p: T.Group, d: number[][], near?: boolean) => void,
  roofs: Shade[],
) {
  const root = new T.Group()
  parent.add(root)
  platform(root, paint, true)
  const roofAt = (x: number, y: number, z: number, w: number, d: number, a = 0) =>
    roofs.push([outer(harbour.clone().add(V(x, y, z))), az + a, w / 2, d / 2])
  roofAt(-4, 2.95, 0, 5.42, 24.9)
  roofAt(-8, 3, 0, 5.71, 4.99)
  const k = new Kit(paint, root),
    b = k.block.bind(k),
    r = rng(451504)
  const hill = (x: number, z: number) => {
    const beach = beachX(z),
      delta = x - beach
    const rail = Math.abs(x + Math.max(0, z - 58) ** 1.72 * 0.0059)
    let y = landY(x, z)
    if (x < -70 && z > 89 && z < 175) y -= 4.7 * ss(-x, 75, 82) * ss(z, 89, 103) * (1 - ss(z, 156, 175))
    if (x < -69) y = Math.min(y, seaY - 0.09 + Math.max(delta - 5.1, 0) * 0.105 + Math.min(0, delta) * 0.181)
    if (x > -38) y -= 1.57 * (1 - ss(rail, 2.1, 4.6))
    y +=
      ss(Math.max(x, -z - 30), 5, 93) *
      (31 + 8 * Math.sin(x * 0.06 + z * 0.071) + 3 * Math.sin(x * 0.163 + z * 0.191))
    return y
  }
  const grid = (a: number, n: number, d: number) => Array.from({ length: n }, (_, i) => a + i * d)
  meshGrid(root, paint('moss'), grid(-75, 102, 2), grid(-148, 182, 2), (x, z) => V(x, hill(x, z), z))
  meshGrid(root, paint('dust'), grid(-127, 28, 2), grid(-148, 182, 2), (x, z) => V(x, hill(x, z) + 0.008, z))
  const shrubs: number[][] = []
  for (let i = 0; i < 490; i++) {
    const x = r(-76, 67),
      z = r(-85, 183)
    if (
      x < 6 &&
      ((z < 161 && Math.abs(x) < 8) ||
        (x < -5 && z > -19 && z < 28) ||
        (z >= 161 && x > -44) ||
        (x < -18 && r() < 0.85))
    )
      continue
    const q = nearest(x, z)
    if (q.dist < q.r + 1.62) continue
    shrubs.push([x, hill(x, z), z, i % 5, r(0.43, 1.15), r(0, 6)])
  }
  plants(
    root,
    shrubs.filter(([x, , z]) => x > -58 || z < 60 || z > 83),
  )
  const edge: number[][] = []
  for (let i = 0; i < 82; i++) {
    const z = r(-56, 167),
      x = z < 13 ? r(-78, -57) : r(-75.6, -70.5)
    if (nearest(x, z).dist > 4.42 && (z < 109 || z > 150))
      edge.push([x, hill(x, z), z, 3, r(0.31, 0.72), r(0, 6)])
  }
  plants(
    root,
    edge.filter(([, , z]) => z < 59 || z > 83),
  )
  for (const { a, b: q, i, r: w } of segments) {
    if (i === 24) continue
    const v = q.clone().sub(a),
      p = a.clone().lerp(q, 0.5),
      angle = Math.atan2(v.x, v.z),
      pitch = -Math.atan2(v.y, Math.hypot(v.x, v.z))
    const port = i >= 12 && i <= 16,
      beach = i >= 6 && i <= 9
    if (beach) continue
    const h = port ? 2.05 : beach ? 0.21 : 0.32
    b(
      port ? 'stone' : beach ? 'dust' : 'slate',
      p.x,
      p.y - h / 2 - 0.001 * i * 0.041,
      p.z,
      w * 2,
      h,
      v.length() + 0.57,
      port ? 0.74 : beach ? 1.54 : 1,
      angle,
      pitch,
    )
    if (!beach) {
      for (let side of [-1, 1]) {
        const x = p.x + side * (w - 0.122) * Math.cos(angle),
          z = p.z - side * (w - 0.122) * Math.sin(angle)
        b(port ? 'mortar' : 'stone', x, p.y + 0.007, z, 0.241, 0.084, v.length(), 0.94, angle, pitch)
        if (i > 0 && i <= 5) {
          const dx = -side * 0.292 * Math.cos(angle),
            dz = side * 0.292 * Math.sin(angle)
          b('ink', x + dx, p.y + 0.014, z + dz, 0.249, 0.026, v.length(), 0.84, angle, pitch)
          for (let m = 0.16; m < v.length(); m += 0.141) {
            const c = a.clone().lerp(q, m / v.length())
            b(
              'slate',
              x + dx + c.x - p.x,
              c.y + 0.034,
              z + dz + c.z - p.z,
              0.255,
              0.03,
              0.052,
              1.25,
              angle,
              pitch,
            )
          }
        }
        if (!port && i !== 0)
          b(
            'chalk',
            x - side * 0.19 * Math.cos(angle),
            p.y + 0.016,
            z + side * 0.19 * Math.sin(angle),
            0.077,
            0.018,
            v.length(),
            0.91,
            angle,
            pitch,
          )
        if (port)
          for (let j = 0; j < v.length(); j += 4.2) {
            const c = a.clone().lerp(q, j / v.length())
            const u = c.x + side * (w - 0.23) * Math.cos(angle),
              t = c.z - side * (w - 0.23) * Math.sin(angle)
            k.post('ink', u, t, c.y - 0.21, 0.56, 0.105)
            k.post('steel', u, t, c.y + 0.294, 0.062, 0.147)
            if (side === -1 || i === 14) b('slate', u, c.y - 0.51, t, 0.79, 1.34, 0.86, 0.79, angle)
          }
      }
    }
    if (i < 5 || (i > 17 && i < 24) || i === 11 || i === 16 || i === 14 || i === 12) {
      const x = p.x + 2.37 * Math.cos(angle),
        z = p.z - 2.37 * Math.sin(angle)
      if (i === 0) continue
      k.post('copper', x, z, p.y - 1.83, 6.03, 0.082)
      k.beam('steel', V(x, p.y + 4.16, z), V(x - 0.81, p.y + 4.38, z), 0.046)
      b('ink', x - 0.81, p.y + 4.35, z, 0.68, 0.11, 0.34)
      b('paper', x - 0.81, p.y + 4.24, z, 0.61, 0.136, 0.29)
      b('gold', x, p.y + 0.811, z, 0.184, 0.298, 0.184)
    }
  }
  b('cedar', -9.65, -0.89, -4.4, 0.11, 3.97, 4.5)
  for (let z of [3.1, 4.26, 5.31]) bike(k, -10.51, landY(-10, z), z, 0.11 + z * 0.053)
  const blocks = [
    [-18, -9, 9, 8],
    [-43, -9, 11, 8],
    [-56, -5, 10, 9],
    [-69, -3, 10, 8],
    [-22, 12, 6, 8],
    [-35, 11, 10, 9],
    [-50, 16, 10, 9],
    [-62, 23, 9, 11],
    [-55, 38, 9, 9],
    [-46, 38, 7, 8],
    [-39, 58, 8, 8],
    [-17, 66, 9, 8],
    [-34, 89, 9, 9],
    [-40, 104, 9, 9],
    [-64, 105, 8, 10],
    [-71, 122, 7, 9],
    [-72, 136, 6, 9],
    [-44, 136, 9, 9],
    [-14, 35, 6, 8],
    [-51, 165, 9, 7],
    [-67, 73, 8, 11],
    [-62, 56, 9, 9],
  ]
  for (let i = 0; i < blocks.length; i++) {
    const [x, z, w, d] = blocks[i],
      y = hill(x, z),
      n = i % 4 === 0 ? 2 : 1
    if (x === -67 && z === 73) continue
    const h = n * 3.1
    b('chalk', x, y + h * 0.5 - 0.46, z, w, h + 0.92, d, r(0.58, 1))
    b(i % 2 ? 'cedar' : 'bark', x, y + 0.44, z, w + 0.1, 1.01, d + 0.1, 1.22)
    b('stone', x, y - 0.26, z, w + 0.17, 0.693, d + 0.17, 0.78)
    for (const side of [-1, 1]) {
      b('ink', x, y + h - 0.042, z + side * (d * 0.5 + 0.036), w + 0.21, 0.186, 0.12)
      if (i % 3 !== 1) {
        b(
          'steel',
          x + side * (0.5 * w - 0.191),
          y + h * 0.486,
          z + side * (d * 0.5 + 0.125),
          0.081,
          h,
          0.086,
          0.58,
        )
      }
    }
    roof(k, x, y + h + 0.09, z, w + 0.97, d + 1.24, r(0.82, 1.89), i < 9)
    roofAt(x, y + h, z, w + 0.97, d + 1.23)
    for (let s of [-1, 1]) {
      const f = z + s * (d / 2 + 0.086)
      for (let j = 0; j < n; j++) {
        b('cedar', x, y + j * 3 + 2.688, f, w + 0.51, 0.143, 0.72, 1.06, 0, s * 0.177)
        for (let v of [-0.302, 0, 0.302]) {
          const xx = x + w * v
          b('bark', xx, y + 1.721 + j * 3, f, w * 0.25, 1.47, 0.14)
          b('pane', xx, y + 1.721 + j * 3, f + s * 0.1, w * 0.228, 1.333, 0.051, r(0.54, 1.33))
          if ((i + j * 2 + Math.floor(v * 10)) % 3 === 0) {
            for (let l = 0; l < 4; l++)
              b('cedar', xx, y + 2.302 + j * 3 - l * 0.125, f + s * 0.161, w * 0.231, 0.108, 0.074, 1.215)
          } else if (i % 2)
            b('chalk', xx - 0.057 * w, y + 1.71 + j * 3, f + s * 0.144, 0.052 * w, 1.28, 0.024, 0.617)
          b('steel', xx, y + 1.731 + j * 3, f + s * 0.137, 0.067, 1.442, 0.059)
          b('chalk', xx - 0.064 * w, y + 1.731 + j * 3, f + s * 0.13, w * 0.063, 1.331, 0.055, 0.51)
        }
        b('pane', x + w * 0.5 * s, y + 1.68 + j * 3, z, 0.061, 1.38, d * 0.54)
        b('cedar', x + (w * 0.5 + 0.09) * s, y + 1.68 + j * 3, z, 0.067, 1.44, 0.088)
      }
      k.post('slate', x - w * 0.47, f, y, h, 0.067)
      if (i < 8)
        for (let index = 0; index < 4; index++) {
          const xx = x + 1.27 + index * 0.401,
            zz = f + s * 0.45
          k.post('vermilion', xx, zz, hill(xx, zz), 0.348, 0.157)
          for (let g = 0; g < 6; g++)
            b('leaf', xx, hill(xx, zz) + 0.395, zz, 0.096, 0.37, 0.071, r(0.5, 1.32), g * 1.274, r(0.17, 1.27))
        }
    }
  }
  // Leave the sightline between the inn and the net shed open towards the railway.
  const edgeRng = rng(4929)
  for (let i = 0; i < 13; i++) {
    const x = -58.9,
      z = 79.1 + i * 1.49,
      y = hill(x, z)
    k.post('bark', x, z, y - 0.4, 1.31, 0.055, 0.77)
    if (i < 12) for (const h of [0.32, 0.77]) b('cedar', x - 0.04, y + h, z + 0.745, 0.073, 0.081, 1.53, 0.91)
    for (let j = 0; j < 6; j++) {
      const z1 = z + edgeRng(-0.82, 0.82),
        x1 = x + edgeRng(-1.62, 0.84),
        s = edgeRng(0.43, 0.91)
      for (let leaf = 0; leaf < 9; leaf++) {
        const size = s * edgeRng(1.14, 2.28)
        k.part(
          'leaf',
          frond,
          V(x1, hill(x1, z1) - 0.04, z1),
          V(size, size * edgeRng(0.75, 1.34), size),
          new T.Quaternion().setFromEuler(
            new T.Euler(edgeRng(-0.33, 0.43), leaf * 2.4 + z1, edgeRng(-0.17, 0.24), 'YXZ'),
          ),
          edgeRng(0.31, 1.36),
        )
      }
    }
  }
  // A drying rack on the garden side of the low house.
  for (const x of [-44.8, -40.1]) {
    const z = 98.9,
      y = hill(x, z)
    k.post('cedar', x, z, y - 0.25, 2.61, 0.056)
    b('cedar', x, y + 2.12, z, 0.073, 0.067, 0.81)
  }
  for (const offset of [-0.21, 0.21]) {
    const a = V(-44.81, hill(-44.81, 98.9) + 2.15, 98.9 + offset)
    const end = V(-40.11, hill(-40.11, 98.9) + 2.15, 98.9 + offset)
    k.beam('steel', a, end, 0.032)
    for (let i = 0; i < 4; i++) {
      const mid = a.clone().lerp(end, 0.18 + i * 0.214)
      b(i % 2 ? 'dust' : 'chalk', mid.x, mid.y - 0.43, mid.z, 0.83, 0.86, 0.04, 0.69 + i * 0.086, 0, 0.067 * i)
    }
  }
  const room = inn(root, paint),
    store = refreshment(root, paint)
  roofAt(-67, -0.94, 73, 9.44, 12.25)
  const y = shop[0].y
  b('cedar', -30, y - 0.406, -7.92, 8.92, 0.809, 7.7)
  for (let x of [-34.29, -25.71]) {
    b('chalk', x, y + 1.55, -7.93, 0.255, 3.29, 7.63)
    b('bark', x, y + 1.46, -4.083, 0.284, 3.22, 0.292)
  }
  b('cedar', -30, y + 1.5, -11.68, 8.9, 3.33, 0.312)
  for (let x of [-32.76, -27.24]) {
    b('cedar', x, y + 1.36, -4.18, 3.03, 3.18, 0.16)
    b('pane', x, y + 1.42, -4.062, 2.89, 1.76, 0.08)
    b('brass', x, y + 1.41, -3.99, 0.078, 1.87, 0.088)
    b('journeyPrint', x, y + 1.46, -3.956, 0.81, 1.21, 0.06)
  }
  b('cedar', -30, y + 0.43, -9.943, 7.72, 0.92, 0.87)
  b('dust', -30, y + 0.94, -9.943, 7.93, 0.12, 1.05)
  for (let h of [0.55, 1.43, 2.162]) {
    b('bark', -30, y + h, -11.1, 7.6, 0.089, 0.469)
    b('cedar', -30, y + h - 0.044, -10.877, 7.55, 0.087, 0.054)
    for (let n = 0; n < 32; n++) {
      const x = -33.48 + n * 0.223,
        u = (n + Math.floor(h * 10)) % 11
      const wy = y + h + 0.044
      if (u === 6 || (u === 7 && h > 2)) continue
      if (u < 3 || u > 8) {
        const hh = u > 8 ? 0.241 : 0.313
        b(u > 8 ? 'vermilion' : 'dust', x, wy + hh / 2, -11.058, 0.187, hh, 0.176, 0.89)
        b(u > 8 ? 'chalk' : 'ink', x, wy + hh * 0.62, -10.964, 0.161, 0.068, 0.012)
        b('gold', x, wy + hh * 0.69, -10.959, 0.14, 0.008, 0.008)
        continue
      }
      const h0 = (u < 6 ? 0.183 : 0.108) + 0.018 * Math.sin(n)
      const glaze = u < 6 ? 'copper' : 'vermilion',
        z = -11.05 + Math.cos(n * 1.8) * 0.034
      k.post(glaze, x, z, wy, h0, 0.069)
      k.post('chalk', x, z, wy + 0.021, 0.077, 0.071)
      k.post(glaze, x, z, wy + h0 - 0.004, 0.056, 0.031)
      k.post('brass', x, z, wy + h0 + 0.05, 0.021, 0.036)
    }
    for (let n = 0; n < 6; n++) {
      const x = -33.3 + n * 1.21
      b('chalk', x, y + h, -10.839, 0.193, 0.081, 0.012)
      b('bark', x, y + h, -10.83, 0.121, 0.014, 0.008)
    }
  }
  for (const x of [-33.728, -31.5, -28.6, -26.28]) b('cedar', x, y + 1.426, -11.131, 0.091, 2.786, 0.402)
  for (const s of [-1, 1]) {
    const x = -30 + 3.01 * s
    b('stone', x, y + 0.074, -4, 3.182, 0.167, 0.36, 0.77)
    b('ink', x, y + 2.448, -3.948, 2.85, 0.17, 0.163, 0.79)
    for (let n = 0; n < 5; n++) b('cedar', x + 0.492 * (n - 2), y + 0.31, -3.972, 0.054, 0.39, 0.131)
    b('copper', x + s * 1.169, y + 1.462, -3.904, 0.075, 2.954, 0.097)
    const pot = x - 0.696 * s
    k.post('vermilion', pot, -3.667, y, 0.266, 0.216, 0.66)
    k.post('ink', pot, -3.667, y + 0.26, 0.019, 0.205)
    for (let n = 0; n < 11; n++) {
      const o = n * 2.4,
        point = V(pot + 0.177 * Math.cos(o), y + 0.52 + 0.151 * Math.sin(o * 3), -3.667 + 0.142 * Math.sin(o))
      k.beam('moss', V(pot, y + 0.22, -3.667), point, 0.022)
      k.part(
        'leaf',
        newLeaf,
        point,
        V(0.091, 0.042, 0.17),
        new T.Quaternion().setFromEuler(new T.Euler(0.8, o, 0.28)),
        0.8 + 0.34 * Math.sin(o),
      )
    }
  }
  b('steel', -30, y + 0.011, -4.046, 2.489, 0.022, 0.239)
  for (let i = -1; i < 2; i++) b('ink', -30, y + 0.024, -4.046 + i * 0.061, 2.481, 0.006, 0.012)
  for (let i = 0; i < 3; i++) b('drink' + i, -31.38 + i * 1.38, y + 0.5, -9.46, 0.55, 0.75, 0.061)
  b('seaShop', -30, y + 2.55, -10.94, 2.89, 0.793, 0.056)
  b('paper', -30, y + 2.909, -8.35, 1.83, 0.083, 0.15)
  b('seaShop', -30, y + 2.911, -3.58, 4.352, 0.95, 0.169)
  b('seaShop', -25.398, y + 2.599, -3.42, 2.8, 0.86, 0.098, 1, pi / 2)
  roof(k, -30, y + 3.24, -7.93, 10.11, 9.21, 1.46)
  roofAt(-30, y + 3.24, -7.6, 10, 9.84)
  const doors = new Kit(paint, root, -30, y, -4.19)
  doors.block('cedar', 0, 1.21, 0, 2.54, 2.45, 0.127)
  doors.block('shut', 0, 1.51, 0.1, 1.06, 0.4, 0.08)
  const shutter = doors.finish()
  for (const { x, z } of seaSeats) {
    const y = x > -6 ? -0.032 : nearest(x, z).y
    const seat = new Kit(paint, root, x, y, z, pi)
    bench(seat, 0, 0, 0)
    seat.finish()
    if (x < -6) {
      b('stone', x, y - 0.54, z, 0.996, 1.08, 2.59)
      b('roof', x + 0.42, y + 2.375, z, 2.77, 0.136, 4.224)
      for (let side of [-1, 1]) b('bark', x + 0.425, y + 0.931, z + side * 1.92, 0.113, 2.92, 0.16)
      roofAt(x + 0.42, y + 2.38, z, 2.77, 4.23)
    }
  }
  for (const [x, z, a] of [
    [-15, -2.31, pi / 2],
    [-71, 6.27, pi / 2],
    [-85, 82, 0.05],
    [-74, 158, -pi / 2],
    [-23, 34, pi],
  ]) {
    const h = hill(x, z)
    k.post('cedar', x, z, h - 0.42, 2.65, 0.054)
    b(z < 9 ? 'toSand' : 'toStation', x, h + 1.88, z, 2.1, 0.648, 0.086, 1, a)
  }
  // Inner jetty follows the same survey as the walkable deck.
  // Setback fences, scattered marram and tide-line stones.
  const stone = new T.DodecahedronGeometry(1)
  for (let n = 0; n < 370; n++) {
    const z = r(-35, 86),
      x = beachX(z) + r(-1, 17),
      h = hill(x, z)
    if (nearest(x, z).dist < 3.05) continue
    const s = r(0.033, 0.294)
    k.part(
      'stone',
      stone,
      V(x, h, z),
      V(s, s * 0.63, s * 1.23),
      new T.Quaternion().setFromAxisAngle(up, x),
      r(0.28, 0.94),
    )
    if (x > beachX(z) + 10)
      for (let j = 0; j < 6; j++)
        b('leaf', x, h + 0.145, z, 0.045, r(0.27, 0.63), 0.037, 0.86, j * 0.98, r(0.24, 1.1))
  }
  b('stone', -78, -5.8, 130, 8, 3.13, 57)
  b('slate', -128, -5.91, 131, 3, 4.73, 59)
  for (let j = 0; j < 27; j++)
    b('stone', -129.326, -5.42, 104 + j * 2.099, 2.72, 1.77, 2.15, 0.9, pi * r(), r(-0.71, 0.52), r(-0.3, 0.4))
  for (const z of [105, 155]) {
    k.post('chalk', -127.75, z, -4.15, 4.31, 0.307)
    k.post('vermilion', -127.75, z, -1.328, 0.718, 0.326)
    k.post('paper', -127.75, z, 0.182, 0.714, 0.28)
  }
  // A tidal shelf below the coping. Shells gather in pockets between joints.
  for (const [x, z, dx, dz] of [
    [-82.01, 107, 0, 1],
    [-122.16, 107, 0, 1],
    [-122, 106.83, 1, 0],
    [-122, 154.8, 1, 0],
  ]) {
    for (let j = 0; j < 20; j++) {
      const u = x + dx * (j * 2 + 0.986),
        v = z + dz * (j * 2 + 0.986)
      const top = seaY + r(0.17, 0.37)
      b('slate', u, top - 0.32, v, dx * 1.95 + 0.083, 0.64, dz * 1.95 + 0.083, r(0.25, 0.47))
      if (j % 3 === 2) b('ink', u, seaY + 0.71, v, 0.085 + dx * 0.1, 1.28, 0.085 + dz * 0.1, 0.53)
      for (let i = 0; i < 13; i++) {
        const a = r(-1, 1),
          q = r(0.014, 0.067)
        k.part(
          'mortar',
          stone,
          V(u + dx * a, top + r(-0.23, 0.03), v + dz * a),
          V(q * 1.23, q * 0.67, q),
          new T.Quaternion().setFromAxisAngle(up, a * 2),
          r(0.47, 0.98),
        )
      }
    }
  }
  // Working quay, outside the walkable edge.
  for (let j = 0; j < 14; j++) {
    const z = 109 + j * 2.84
    k.post('bark', -80.7, z, -4.4, 1.46, 0.085)
    k.beam('steel', V(-80.7, -3, z), V(-80.7, -3, z + 2.86), 0.036)
    b('mortar', -81.1, -4.16, z, 2.08, 0.16, 2.84, 0.54)
    if (j % 3 === 0)
      for (let m = 0; m < 3; m++) {
        const x = -80.8 + m * 0.82
        b('copper', x, -3.87, z, 0.78, 0.44, 0.64, 0.76)
        for (const s of [-1, 1]) b('bark', x, -3.735, z + s * 0.31, 0.83, 0.037, 0.057)
      }
  }
  k.finish()
  const fleet = fleetAt(root, paint)
  const net = new Kit(paint, root),
    awning = new Kit(paint, root)
  for (const z of [109, 116, 131, 139]) {
    const x = -79.8
    for (const end of [z, z + 3.8]) k.post('cedar', x, end, -4.21, 2.61, 0.057)
    for (let i = 0; i < 30; i++) {
      const v = z + (3.8 * i) / 29,
        a = V(x, -1.68, v),
        b = V(x - 0.18, -3.14 + 0.16 * Math.sin(i * 0.24), v)
      net.beam('leaf', a, b, 0.016)
      if (i % 3 === 1) net.post('chalk', x, v, -1.73, 0.136, 0.066)
      awning.block(i % 6 === 0 ? 'chalk' : 'copper', x - 0.84, -1.59, v, 2.26, 0.074, 0.136, 0.83, 0, 0, 0.24)
      awning.block('ink', x - 1.91, -2.04, v, 0.058, 0.4, 0.131)
    }
    for (let j = 0; j < 12; j++)
      net.beam(
        'leaf',
        V(x - 0.014 * j, -1.7 - j * 0.101, z),
        V(x - 0.014 * j, -1.7 - j * 0.101, z + 3.8),
        0.015,
      )
    k.beam('steel', V(x, -1.68, z), V(x, -1.68, z + 3.8), 0.031)
  }
  k.finish()
  const netGroup = net.finish(),
    shadeGroup = awning.finish()
  const reed = new T.PlaneGeometry(0.034, 0.78, 1, 3)
  reed.translate(0, 0.39, 0)
  const reeds = new T.MeshStandardMaterial({ color: 0x827641, side: T.DoubleSide })
  reeds.onBeforeCompile = (s) => {
    s.uniforms.uTime = l.uTime
    s.uniforms.uTints = l.uTints
    s.vertexShader =
      'uniform float uTime;uniform vec4 uTints;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
    float wn=instanceMatrix[3].z*1.71;
    transformed.x+=position.y*position.y*(.26+.17*sin(wn-uTime*2.1)+.38*uTints.z);`,
      )
  }
  const stalks = new T.InstancedMesh(reed, reeds, 328),
    a = new T.Object3D()
  for (let i = 0; i < 328; i++) {
    const z = 109 + Math.floor(i / 20) * 2.46 + r(-0.52, 0.52)
    a.position.set(-81.46 + r(-0.24, 0.28), -4.14, z)
    a.rotation.set(r(-0.29, 0.35), r(0, pi), r(-0.39, 0.42))
    a.scale.set(1, r(0.46, 1.32), 1)
    a.updateMatrix()
    stalks.setMatrixAt(i, a.matrix)
  }
  root.add(stalks)
  root.traverse((o) => {
    if (o instanceof T.Mesh) o.layers.enable(4)
  })
  const flag = new T.PlaneGeometry(1.38, 1.88, 8, 8)
  const cloth = new T.MeshStandardMaterial({
    map: (paint('seaShop') as T.MeshStandardMaterial).map,
    side: T.DoubleSide,
  })
  cloth.onBeforeCompile = (s) => {
    s.uniforms.uTime = l.uTime
    s.vertexShader =
      'uniform float uTime;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
 transformed.z+=.16*(.94-position.y)*sin(position.x*3.+position.y*2.8+3.4*uTime);`,
      )
  }
  const banner = new T.Mesh(flag, cloth)
  banner.position.set(-33.45, y + 1.83, -3.46)
  root.add(banner)
  const line = new T.Mesh(new T.PlaneGeometry(4, 1.4, 16, 5), cloth)
  line.position.set(-69, -1.74, 129)
  line.rotation.y = -pi / 2
  root.add(line)
  return (p: T.Vector3, tier: number, hour: number, on: boolean, f?: import('./calendar').Moment['suite']) => {
    root.visible = on
    if (!on) return
    netGroup.visible = l.uTints.value.y > 0.03
    shadeGroup.visible = l.uTints.value.x > 0.03
    netGroup.scale.y = Math.max(0.01, l.uTints.value.y)
    netGroup.position.y = -1.68 * (1 - netGroup.scale.y)
    shadeGroup.scale.x = Math.max(0.01, l.uTints.value.x)
    shadeGroup.position.x = -79.8 * (1 - shadeGroup.scale.x)
    reeds.color
      .setHex(0x56672b)
      .lerp(new T.Color(0xb08a3e), l.uTints.value.z)
      .lerp(new T.Color(0x776957), l.uTints.value.w)
    shutter.visible =
      !openShop(hour) && !f?.inside && !(Math.abs(p.x + 30) < 1.45 && Math.abs(p.z + 4.16) < 0.48)
    room(p, f)
    store(p, hour, f)
    fleet.forEach((o, j) => {
      o.visible = o.position.distanceToSquared(p) < (tier ? 155 : 91) ** 2
      const tide = surge(l.uTime.value, j, l.uStorm.value.z)
      o.position.y = seaY - 0.038 + tide.lift
      o.position.z = j < 3 ? 111.6 + tide.drift : 149.4 - tide.drift
      o.rotation.z = tide.heel
      o.rotation.x = tide.trim
      o.userData.tension = tide.strain
      if (o.visible) for (const line of o.userData.lines) line(o)
    })
  }
}
