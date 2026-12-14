import * as T from 'three'
import { V, rng, up } from './track'
import { az, dock, outer, local } from './lakeside'
import {
  junction,
  harbour,
  length,
  rail,
  beachX,
  landY,
  seaY,
  segments,
  seaSeats,
  shop,
  openShop,
  nearest,
} from './coast'
import { Kit, bench, roof, palette, pi, type Paint } from './craft'
import type { Light, Maps } from './light'
import type { planting } from './forest'
import { basin } from './basin'
import { ocean } from './ocean'
import type { Shade } from './shower'
import { town } from './town'
type Seed = ReturnType<typeof planting>
const ss = T.MathUtils.smoothstep
// Shared frond geometry. Each opposite pair grows shorter towards the tip.
export const frond = (() => {
  const p: number[] = []
  for (let i = 0; i < 9; i++) {
    const t = i / 9,
      r = 0.028 + 0.13 * Math.sin(Math.PI * (0.24 + 0.74 * t)),
      y = 0.065 + 0.57 * t - 0.274 * t * t
    for (const s of [1, -1]) {
      const a = V(0, y, t * 0.43),
        b = V(s * r, y + 0.047, t * 0.43 + 0.091),
        c = V(0, y + 0.031, t * 0.43 + 0.064)
      const m = a
        .clone()
        .lerp(b, 0.42)
        .add(V(0, 0.026, 0.028))
      for (const d of [a, b, m, m, b, c, c, a, m]) p.push(...d.toArray())
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  g.setAttribute(
    'uv',
    new T.Float32BufferAttribute(
      p.flatMap((a, i) => (i % 3 === 0 ? [a, p[i + 2]] : [])),
      2,
    ),
  )
  g.computeVertexNormals()
  return g
})()
const gravel = new T.IcosahedronGeometry(1, 0)
export function platform(parent: T.Group, paint: Paint, end: boolean) {
  const k = new Kit(paint, parent),
    b = k.block.bind(k)
  b('slate', -3.97, -1, 0, 4.97, 1.89, 25)
  b('mortar', -3.97, -0.113, 0, 4.95, 0.16, 25)
  for (let i = -12; i <= 12; i++) {
    b('gold', -2, -0.025, i, 0.207, 0.017, 0.95)
    b('chalk', -1.584, -0.024, i, 0.079, 0.017, 0.97)
    b('ink', -3.89, -0.034, i, 4.68, 0.006, 0.015)
    if (i % 4 === 0 && Math.abs(i) > 1) {
      b('cedar', -5.94, 1.54, i, 0.142, 3.213, 0.16)
      b('brass', -4.21, 2.76, i, 4.6, 0.146, 0.147)
      b('paper', -3.53, 2.619, i, 0.158, 0.118, 1.38)
      k.beam('copper', V(-5.94, 1.72, i), V(-4.51, 2.75, i), 0.059, 1, 3)
    }
  }
  for (let side of [-1, 1]) {
    b('bark', -6.231, 0.57, side * 6.87, 0.24, 1.56, 10.19)
    b('cedar', -6.11, 1.44, side * 6.87, 0.086, 0.068, 10.31)
    b(end ? 'shiomi' : 'lineB', -5.96, 2.04, side * 7.93, 2.69, 0.78, 0.08, 1.08, pi / 2)
    if (!end && side > 0) continue
    b('steel', -3.9, 0.575, side * 12.39, 4.76, 0.083, 0.055)
    for (let x of [-6.2, -4, -1.83]) k.post('steel', x, side * 12.39, -0.04, 1.17, 0.04)
    b('steel', -3.9, 1.11, side * 12.39, 4.68, 0.05, 0.051)
  }
  roof(k, -4.13, 2.94, 0, 5.42, 24.96, 0.69, false)
  if (!end) {
    b('slate', -3.884, -0.37, 18.23, 2.83, 0.674, 14.75)
    b('slate', -2, -0.37, 25, 6.35, 0.674, 2.68)
    for (let j = 12; j < 25; j += 0.273) b('cedar', -3.9, -0.047, j, 2.76, 0.039, 0.256, 1.72)
    for (let z = 12; z <= 26; z += 3) {
      for (let x of [-5.22, -2.53]) {
        b('copper', x, 1.33, z, 0.088, 2.8, 0.112)
        if (z <= 21) b('steel', x, 0.91, z + 1.5, 0.058, 0.064, 3.01)
      }
      b('brass', -3.88, 2.56, z, 3, 0.092, 0.122)
    }
    b('roof', -3.899, 2.7, 18.86, 3.213, 0.12, 14.4)
    b('toTide', -3.94, 2.09, 21.86, 2.23, 0.623, 0.104, 1)
    b('toMaple', -3.94, 2.114, 21.78, 2.23, 0.623, 0.044, 1, pi)
    k.post('bark', -2.978, 26.4, -0.62, 2.05, 0.058)
    b('toTide', -2.978, 1.47, 26.4, 2.57, 0.72, 0.08, 1, pi / 2)
    b('tide', -3.96, 2.22, 5.811, 1.87, 0.522, 0.086, 1)
    b('toMaple', -3.96, 2.22, 5.732, 1.87, 0.522, 0.043, 1, pi)
    b('toTide', 1.16, 2.09, 23.53, 1.623, 0.46, 0.08, 1, pi / 2)
    b('brass', 1.155, 1.036, 23.525, 0.078, 2.173, 0.077)
  } else {
    for (let z of [-1.69, 1.69]) {
      b('chalk', -8.05, 1.36, z, 4.11, 2.81, 0.23)
      b('cedar', -8.05, 0.481, z * 0.91, 4.19, 1.19, 0.163)
      for (let x of [-6.27, -8.21, -10.02]) b('bark', x, 1.44, z * 0.86, 0.18, 3.09, 0.19)
    }
    b('mortar', -8.35, -0.138, 0, 5.55, 0.214, 4.04)
    roof(k, -8.21, 3, 0, 5.63, 4.82, 1.18)
    b('shiomi', -10.211, 2.39, 0, 2.41, 0.69, 0.094, 1, -pi / 2)
    b('toSand', -6, 2.32, 0, 2.16, 0.648, 0.073, 1, pi / 2)
    b('tideBoard', -5.864, 1.681, 4, 0.93, 1.38, 0.052, 1, pi / 2)
  }
  return k.finish()
}
function trees(parent: T.Group, g: Seed, data: number[][], near = false) {
  const r = rng(221)
  for (let i = 0; i < 5; i++) {
    const arr = data.filter((p) => p[3] === i)
    if (!arr.length) continue
    for (let j = 0; j < 2; j++) {
      const inst = new T.InstancedMesh(g.blueprints[near ? 0 : 1][i][j], j ? g.foliage : g.wood, arr.length)
      arr.forEach(([x, y, z, k, size, a], n) => {
        inst.setMatrixAt(
          n,
          new T.Matrix4()
            .makeRotationY(a)
            .scale(V(size, size * (0.94 + 0.122 * Math.cos(x)), size))
            .setPosition(x, y - 0.16, z),
        )
        inst.setColorAt(n, new T.Color(0.77 + 0.3 * r(), 0.88 + 0.2 * r(), 0.99))
      })
      parent.add(inst)
    }
  }
}
export function meshGrid(
  root: T.Group,
  m: T.Material,
  columns: number[],
  rows: number[],
  position: (x: number, z: number) => T.Vector3,
) {
  const geo = new T.PlaneGeometry(1, 1, columns.length - 1, rows.length - 1)
  rows.forEach((z, j) =>
    columns.forEach((x, i) => {
      const p = position(x, z)
      geo.attributes.position.setXYZ(j * columns.length + i, p.x, p.y, p.z)
      geo.attributes.uv.setXY(j * columns.length + i, p.x, p.z)
    }),
  )
  geo.computeVertexNormals()
  const mesh = new T.Mesh(geo, m)
  mesh.receiveShadow = true
  root.add(mesh)
  return mesh
}
export function shoreline(scene: T.Scene, m: Maps, l: Light, g: Seed, roofs: Shade[]) {
  const root = new T.Group()
  scene.add(root)
  root.position.copy(dock.p)
  root.rotation.y = az
  const paint = palette(m, l),
    connection = new T.Group()
  connection.position.copy(junction)
  root.add(connection)
  platform(connection, paint, false)
  roofs.push(
    [outer(junction.clone().add(V(-4, 3))), az, 2.81, 12.47],
    [outer(V(-13.92, 2.7, -6.2)), az, 1.65, 7.18],
  )
  const area = new T.Group()
  root.add(area)
  area.position.copy(harbour)
  const pool = basin(area, l),
    sea = ocean(area, l, pool)
  // Headlands rising from the same sea, in world coordinates.
  for (const [x, z, w, h] of [
    [-182, 425, 156, 29],
    [-194, -59, 123, 21],
    [-155, 729, 113, 27],
    [-94, 767, 88, 49],
    [-194, 168, 36, 6],
  ]) {
    const m = meshGrid(
      area,
      paint('moss'),
      Array.from({ length: 20 }, (_, i) => i / 9.5 - 1),
      Array.from({ length: 50 }, (_, i) => i / 24.5 - 1),
      (a, b) => {
        const t =
          (1 - a * a - b * b) *
          (0.62 +
            0.16 * Math.cos(a * 7 + b * 10) +
            0.11 * Math.sin(a * 12 - b * 18) +
            0.06 * Math.sin(a * 33 + b * 34))
        return V(x + a * w * 0.47, seaY - 1.2 + h * t, z + b * w)
      },
    )
    m.castShadow = false
  }
  const tiles = new Map<number, T.Group>()
  const grade = (x: number, s: number) => {
    const e = Math.abs(x),
      a = ss(s, 286, 443) * (1 - ss(s, 527, 692)),
      v = ss(s, 568, 726)
    const ridge =
      4.8 * Math.sin(s * 0.033 + x * 0.085) +
      1.55 * Math.sin(x * 0.46 + s * 0.099) +
      1.04 * Math.sin(x * 0.13 - s * 0.239)
    if (e < 2) return -1.54 + 0.009 * Math.sin(s)
    if (s < 51 && e < 9) return -1.66
    const shoulder = x > 0 ? 0.42 + 0.82 * v : 1 - v
    const pass = ss(e, 3, 22 + a * 6) * (3.9 + ridge * 0.59 + 13 * a + 12 * v)
    const far = ss(e, 35, 100) * (19 + 18 * a + 2.41 * ridge + 9 * Math.cos(s * 0.054))
    const field = ss(s, 64, 149) * (1 - ss(s, 291, 358))
    // Blend the first cutting into the surveyed lakeside. The old end of the
    // 123 m cross-section was a free vertical strip above the river mouth.
    const shelf = ss(s, -10, 86 + 0.26 * e)
    const surf =
      -1.59 +
      shoulder * (pass * (1 - field) + far) * shelf +
      field * ss(e, 4, 43) * 0.77 -
      9.2 * (1 - shelf) * ss(e, 18, 94)
    if (x < 0) {
      const direct = rail(s).point(x, 0)
      const strand = beachX(direct.z - harbour.z) + harbour.x
      const meanY = seaY - direct.y
      const cliff = ss(strand + 1 - direct.x, -22, 0)
      return T.MathUtils.lerp(surf, meanY - 1.17, cliff * v)
    }
    return surf
  }
  function tile(i: number) {
    const part = new T.Group(),
      k = new Kit(paint, part),
      b = k.block.bind(k),
      r = rng(41192 + i * 193)
    const from = i * 50 - 10,
      to = Math.min(length + 10, from + 50)
    const plants: number[][] = []
    root.add(part)
    const cols = [
      -123, -95, -70, -58, -46, -37, -30, -24, -19, -15, -12, -9, -7, -5, -3, -1.65, 0, 1.65, 3, 5, 8, 11, 15,
      19, 24, 30, 37, 46, 58, 70, 95, 123,
    ]
    if (from < length - 176)
      meshGrid(
        part,
        paint('moss'),
        cols,
        Array.from({ length: 25 }, (_, j) => to - ((to - from) * j) / 24),
        (x, z) => rail(z).point(x, grade(x, z)),
      )
    const ballast = meshGrid(
      part,
      paint('slate'),
      [-2.35, -1.62, -1.31, 1.31, 1.62, 2.35],
      Array.from({ length: 26 }, (_, j) => to - ((to - from) * j) / 25),
      (x, z) => rail(z).point(x, -1.293 - 0.34 * ss(Math.abs(x), 1.31, 2.35)),
    )
    // The approach rises above the lots at Shiomi. Close the seaward face down to
    // the actual ground, including the view from the inn across the cutting.
    if (to > length - 188 && from < length - 14) {
      const start = Math.max(from, length - 188),
        end = Math.min(to, length - 14)
      const rows = Array.from({ length: 27 }, (_, j) => end - ((end - start) * j) / 26)
      meshGrid(part, paint('stone'), [-3.85, -2.67, -2.06, 2.06, 2.67, 3.85], rows, (x, z) =>
        rail(z).point(x, Math.abs(x) > 3 ? -6.6 : Math.abs(x) > 2.1 ? -2.15 : -1.49),
      )
      for (let z = start; z < end; z += 4) {
        const x = rail(z).point(-2.38, -1.59),
          y = rail(Math.min(end, z + 4)).point(-2.38, -1.59)
        k.beam('slate', x, y, 0.118, 0.92, 3)
        k.post('slate', x.x, x.z, x.y - 2.05, 2.1, 0.14)
      }
    }
    for (let s = from; s < to; s += 0.66666666667) {
      const a = rail(s)
      b('bark', a.p.x, a.p.y - 1.251, a.p.z, 2.21, 0.113, 0.242, 1, a.angle)
    }
    for (let s = from; s < to; s += 2.5)
      for (let x of [-0.536, 0.536]) {
        const e = rail(s).point(x, -1.127),
          f = rail(Math.min(s + 2.5, to)).point(x, -1.127)
        k.beam('steel', e, f, 0.119, 0.89, 3)
        k.beam('white', e.clone().add(V(0, 0.066)), f.clone().add(V(0, 0.066)), 0.063, 0.71, 3)
      }
    for (let s = from; s < to; s += 25) {
      const a = rail(s),
        pole = a.point(s % 100 < 46 || s < 53 || s > length - 39 ? 2.22 : -2.68, 0)
      if (s > 15 && s < length - 13) {
        k.post('slate', pole.x, pole.z, pole.y - 2.38, 8.08, 0.126)
        k.beam('steel', pole.clone().add(V(0, 4.73)), a.point(0, 4.57), 0.049)
      }
      const next = rail(Math.min(s + 25, to))
      for (let h of [3.893, 4.49]) k.beam('ink', a.point(0, h), next.point(0, h), 0.011)
      if (s > 132 && s < 310)
        for (let j of [-1, 1]) {
          const p = a.point(j * 16, grade(j * 16, s) + 0.061)
          b(j === 1 ? 'moss' : 'gold', p.x, p.y, p.z, 21, 0.11, 24.8, j === 1 ? 0.773 : 0.54, a.angle)
          for (let q = -10; q <= 10; q += 2) {
            const f = a.point(j * 16 + q, grade(j * 16 + q, s) + 0.148)
            b('leaf', f.x, f.y, f.z, 0.25, 0.17, 23.97, 0.84, a.angle)
          }
        }
    }
    if (from > 550 && from < length - 48) {
      for (let s = from; s < to; s += 2.5) {
        const p = rail(s).point(-2.61, -1.31),
          q = rail(s + 2.5).point(-2.61, -1.31)
        k.post('slate', p.x, p.z, p.y - 0.86, 1.86, 0.068)
        for (let h of [0.71, 1.41]) k.beam('steel', p.clone().add(V(0, h)), q.clone().add(V(0, h)), 0.042)
      }
      if (i % 3 !== 2 && from < length - 210) {
        const a = rail(from + 26),
          x = -13 - r() * 9,
          y = -2.77 + r() * 0.42,
          p = a.point(x, y)
        b('chalk', p.x, p.y - 0.913, p.z, 6.21, 7.39, 9, 1, a.angle)
        const bay = a.point(x + 3.19, y + 1.51)
        b('pane', bay.x, bay.y, bay.z, 0.114, 1.15, 7.42, 0.94, a.angle)
        for (let l = -3; l <= 3; l++)
          k.post('bark', bay.x + 0.08 + l * a.f.x, bay.z + l * a.f.z, bay.y - 0.56, 1.19, 0.041)
        b('cedar', p.x, p.y + 1.209, p.z, 6.39, 1.76, 9.13, 1, a.angle)
        for (let n of [-1, 1])
          b('roof', p.x + 1.86 * n, p.y + 3.159, p.z, 4.41, 0.18, 10.2, 0.87, a.angle, 0, -n * 0.26)
      }
    }
    for (let j = 0; j < 116; j++) {
      const s = r(from, to),
        x = r(4.68, 49) * (r() < 0.49 ? -1 : 1)
      if (
        s < 62 ||
        s > length - 170 ||
        (s < 299 && s > 105 && Math.abs(x) < 28) ||
        (x < 0 && s > 642 && (r() < 0.967 || x < -28)) ||
        (Math.abs(x) < 7 && r() < 0.63)
      )
        continue
      if (s < 133 && Math.abs(x) < 8.1) continue
      const loc = rail(s).point(x, grade(x, s))
      if (loc.y < seaY) continue
      plants.push([loc.x, loc.y, loc.z, r() < 0.48 ? 3 : j % 3, r(0.41, 1.22), r(0, 6)])
    }
    if (to > 51 && from < 359) {
      const pick = rng(811 + i * 67)
      for (const sign of [-1, 1]) {
        for (let u = Math.max(from, 52); u < to; u += pick(0.18, 0.5)) {
          const x = sign * pick(1.65, 3.72),
            h = grade(x, u)
          const y = Math.max(h, -1.293 - 0.34 * ss(Math.abs(x), 1.31, 2.35))
          const size = pick(0.041, 0.184),
            p = rail(u).point(x, y - 0.017)
          k.part(
            pick() < 0.42 ? 'stone' : 'slate',
            gravel,
            p,
            V(size * 1.296, size * 0.69, size),
            new T.Quaternion().setFromEuler(new T.Euler(pick(-0.2, 0.48), pick() * 6, 0.27)),
            pick(0.37, 0.91),
          )
        }
        for (let u = Math.max(from, 54); u < to; u += pick(1.9, 4.71)) {
          const x = sign * pick(2.95, 4.96),
            p = rail(u).point(x, grade(x, u) - 0.029)
          const shade = pick(0.55, 1.1)
          for (let j = 0; j < 7; j++) {
            const size = pick(0.64, 1.84)
            k.part(
              j % 3 ? 'leaf' : 'moss',
              frond,
              p,
              V(size, size * pick(0.76, 1.13), size),
              new T.Quaternion().setFromEuler(new T.Euler(pick(-0.41, 0.26), j * 2.4, 0.12, 'YXZ')),
              shade * pick(0.69, 1.37),
            )
          }
        }
        for (let j = 0; j < 4; j++) {
          const u = pick(Math.max(56, from), to),
            x = sign * pick(4.08, 6.23)
          if (u > 115 && u < 305 && j % 3 !== 0) continue
          const p = rail(u).point(x, grade(x, u))
          plants.push([p.x, p.y, p.z, 4, pick(0.45, 1.18), pick(0, 6.2)])
          if (j === 3 || (j === 1 && u < 128)) {
            const dx = sign * pick(8.19, 12.97),
              q = rail(u).point(dx, grade(dx, u))
            plants.push([q.x, q.y, q.z, j === 1 ? 0 : 2, pick(0.75, 1.02), pick(0, 6.2)])
          }
        }
      }
    }
    trees(part, g, plants)
    k.finish(false)
    tiles.set(i, part)
    return part
  }
  let port: ReturnType<typeof town> | undefined
  const max = Math.floor((length + 10) / 50)
  return (
    eye: T.Vector3,
    s: number,
    tier: number,
    hour: number,
    renderer: T.WebGLRenderer,
    view: T.PerspectiveCamera,
    photo: boolean,
    f?: import('./calendar').Moment['suite'],
  ) => {
    const p = local(eye)
    const near = eye.distanceToSquared(dock.p) < 220 ** 2
    root.visible = s >= 0 || near
    if (!root.visible) return
    const centre = Math.round(Math.max(0, s) / 50)
    connection.visible = near
    const units = tier === 0 ? 2 : 3
    for (let i = 0; i <= max; i++) {
      if (Math.abs(i - centre) <= units && !(s < 0 && i > 1)) {
        const part = tiles.get(i) ?? tile(i)
        part.visible = true
      } else if (tiles.has(i)) {
        const part = tiles.get(i)!
        part.visible = false
        if (Math.abs(i - centre) > units + 2) {
          part.traverse((o) => {
            if (o instanceof T.InstancedMesh) o.dispose()
            else if (o instanceof T.Mesh) o.geometry.dispose()
          })
          tiles.delete(i)
          root.remove(part)
        }
      }
    }
    area.visible = s > 324
    sea.visible = s > 387
    if (s > length - 410 && !port)
      port = town(area, paint, l, (a, plants, close) => trees(a, g, plants, close), roofs)
    if (port) {
      port(p.sub(harbour), tier, hour, s > length - 362, f)
      if (s > length - 100) pool.update(scene, renderer, view, p, tier, photo)
      else pool.uniforms.hasPier.value = 0
    }
  }
}
