import type { Surface } from './survey'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { bench, Kit, pi, roof, type Paint } from './craft'
import { V, up, rng, at } from './track'
import { entry, beta, tread, rise, steps, top, run, section, bank } from './path'
import { toWorld, toSite } from './frame'
const rnd = rng(1384)
export function flagstones() {
  return Array.from({ length: 9 }, (_, i) => {
    const g = mergeVertices(new RoundedBoxGeometry(1, 1, 1, 2, 0.065 + i * 0.005))
    const a = g.attributes.position
    const sx = rnd(-0.39, 0.42),
      sy = rnd(-0.41, 0.38),
      n = 12 + i * 3
    for (let j = 0; j < a.count; j++) {
      const x = a.getX(j),
        y = a.getY(j),
        z = a.getZ(j)
      const chip = Math.exp(-((x - sx) ** 2 + (z - 0.5) ** 2) * 192)
      const pit = Math.exp(-((z - sy) ** 2 + (x + 0.5) ** 2) * 122)
      const wear = 0.033 * Math.exp(-9 * x * x) * Math.max(0, z) * Math.max(0, y + 0.52)
      const wave = 0.014 * Math.sin(x * n + 0.83 * i) * Math.cos(z * n)
      a.setXYZ(
        j,
        x + 0.026 * pit + 0.008 * Math.sin(z * 23 + i),
        y + wave - wear - 0.143 * chip - 0.092 * pit,
        z - wear - 0.096 * chip + 0.009 * Math.cos(x * n),
      )
    }
    g.computeVertexNormals()
    g.userData.slab = true
    return g
  })
}
const stone = flagstones()
const fallen = new T.OctahedronGeometry(1)
const scatter = rng(1114)
const cone = new T.CylinderGeometry(0.079, 0.468, 0.21, 4, 1, false, Math.PI / 4)
const knob = new T.SphereGeometry(1, 10, 7)
const gem = new T.IcosahedronGeometry(1, 1)
function lantern(k: Kit, x: number, h: number, z: number, i: number) {
  const c = rnd(0.744, 1.048) * (0.95 + 0.111 * Math.sin(x * 5 + z + i)),
    y = h + 1.71 + rnd(-0.029, 0.042)
  const b = k.block.bind(k)
  b('slate', x, h - 0.124, z, 0.407, 0.676, 0.412, 0.8, 0, 0, 0, true)
  b('stone', x, h + 0.233, z, 0.326, 0.084, 0.326, 1, 0, 0, 0, true)
  b('vermilion', x, (y + h + 0.206) / 2, z, 0.158, y - h - 0.206, 0.158, c, 0, 0, 0, true)
  for (const s of [-1, 1]) {
    for (let j = 0; j < 4; j++)
      b(
        'dust',
        x + s * 0.077,
        h + scatter(0.46, 1.439),
        z + scatter(-0.071, 0.067),
        0.005,
        scatter(0.031, 0.106),
        0.011,
        0.78,
        0,
        0.048,
      )
    b('copper', x, y - 0.312, z + 0.084 * s, 0.173, 0.021, 0.011, 0.68)
  }
  for (const c of [-1, 1]) {
    b('brass', x + c * 0.053, h + 0.341, z + 0.094, 0.027, 0.025, 0.009)
    b('copper', x, y + 0.019, z + c * 0.26, 0.464, 0.043, 0.012, 0.96)
    b('ink', x + c * 0.224, y + 0.013, z, 0.033, 0.042, 0.49)
  }
  b('copper', x, h + 0.323, z, 0.182, 0.137, 0.18, 0.74)
  for (const a of [-1, 1]) {
    b('vermilion', x, y - 0.169, z + a * 0.123, 0.071, 0.289, 0.084, c, 0, a * 0.611)
    b('vermilion', x + a * 0.117, y - 0.174, z, 0.085, 0.259, 0.068, c, 0, 0, -a * 0.614)
  }
  b('vermilion', x, y - 0.042, z, 0.59, 0.102, 0.572, c * 0.81)
  b('vermilion', x, y + 0.029, z, 0.5, 0.062, 0.493, c)
  b('paper', x, y + 0.27, z, 0.361, 0.401, 0.357, 0.821 * c + 0.09)
  for (const a of [-1, 1]) {
    b('vermilion', x, y + 0.255, z + a * 0.197, 0.411, 0.021, 0.022, c * 0.9)
    b('vermilion', x + a * 0.197, y + 0.255, z, 0.022, 0.021, 0.411, c * 0.9)
    for (const j of [-1, 1]) b('vermilion', x + a * 0.195, y + 0.264, z + j * 0.195, 0.046, 0.459, 0.046, c)
    b('vermilion', x + a * 0.19, y + 0.26, z, 0.017, 0.415, 0.018, c * 0.77)
    b('vermilion', x, y + 0.26, z + a * 0.19, 0.018, 0.416, 0.017, c * 0.77)
  }
  b('vermilion', x, y + 0.486, z, 0.49, 0.068, 0.496, c * 0.68)
  b('bark', x, y + 0.53, z, 0.635, 0.046, 0.634, 0.623)
  b('roof', x, y + 0.565, z, 0.714, 0.045, 0.714, 0.68)
  k.part('roof', cone, V(x, y + 0.689, z), V(1.08, 1, 1.08), undefined, 0.91)
  b('copper', x, y + 0.805, z, 0.127, 0.063, 0.129, 0.83)
  k.part('copper', knob, V(x, y + 0.873, z), V(0.046, 0.08, 0.046))
}
function shimenawa(k: Kit, width: number, y: number, z: number) {
  const loc = (t: number, q: number) =>
    V(
      width * (t - 0.5),
      y + 0.32 * ((2 * t - 1) ** 2 - 1) + 0.023 * Math.cos(q + t * 81),
      z + 0.029 * Math.sin(q + t * 81),
    )
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 98; i++)
      k.beam('dust', loc(i / 98, j * 2.094), loc((i + 1) / 98, j * 2.094), 0.027, 1.29)
  for (let i = 1; i < 12; i++) {
    let p = loc(i / 12, 0)
    if (i % 2 === 1) {
      for (let j = 0; j < 4; j++) {
        const s = j % 2 ? 1 : -1
        k.block(
          'paper',
          p.x + s * 0.028,
          p.y - 0.086 - j * 0.089,
          p.z,
          0.068,
          0.137,
          0.012,
          1,
          0,
          0,
          s * 0.56,
        )
      }
    } else
      for (let j = -3; j <= 3; j++)
        k.beam('dust', p, V(p.x + j * 0.019, p.y - 0.267 + rnd(-0.046, 0.046), z + 0.01), 0.012, 1.26)
  }
}
function gate(k: Kit) {
  const b = k.block.bind(k)
  for (const a of [-1, 1]) {
    const x = a * 1.976
    b('stone', x, top + 0.1, -run, 0.652, 0.285, 0.632, 0.89, 0, 0, 0, true)
    b('bark', x, top + 1.586, -run, 0.305, 2.97, 0.305, 1.26)
    b('copper', x, top + 0.337, -run, 0.337, 0.229, 0.345)
    for (let i = 0; i < 3; i++) {
      b('cedar', x, top + 2.466 + i * 0.166, -run, 0.586 + i * 0.185, 0.134, 0.384 + i * 0.145)
      b('bark', x, top + 2.517 + i * 0.166, -run, 0.371, 0.106, 0.982 + 0.127 * i)
    }
  }
  b('bark', 0, top + 2.572, -run, 4.99, 0.242, 0.274)
  b('cedar', 0, top + 2.845, -run, 5.246, 0.188, 0.327)
  b('brass', 0, top + 2.575, -run + 0.149, 0.861, 0.29, 0.04)
  b('shrineSign', 0, top + 2.576, -run + 0.182, 0.818, 0.25, 0.035)
  roof(k, 0, top + 3.005, -run, 5.624, 3.03, 1.047)
  shimenawa(k, 3.78, top + 2.535, -run + 0.139)
}
function court(k: Kit) {
  const b = k.block.bind(k)
  b('stone', 0, top - 0.492, -run - 4.87, 13.62, 0.941, 10.22)
  for (let i = -6; i <= 6; i++)
    for (let j = 0; j < 11; j++) {
      const p = V(i * 1.028, top - 0.08, -run - 0.455 - 0.908 * j)
      k.part(
        Math.abs(i) < 2 ? 'mortar' : 'stone',
        stone[Math.floor(rnd(0, 9))],
        p,
        V(1.016, 0.145, 0.902),
        undefined,
        rnd(0.75, 1.1),
      )
    }
  for (let s of [-1, 1]) {
    for (let j = 0; j < 10; j++) k.post('bark', s * 6.74, -run - 0.18 - 1.113 * j, top, 1.04, 0.066)
    for (let y of [0.384, 0.862]) b('cedar', 6.74 * s, top + y, -run - 5, 0.1, 0.126, 10.063)
    for (let j = 0; j < 6; j++) k.post('bark', s * (2.24 + j * 0.88), -run - 10.06, top, 1.09, 0.066)
    b('cedar', s * 4.59, top + 0.78, -run - 10, 4.67, 0.136, 0.121)
    b('cedar', s * 4.59, top + 0.396, -run - 10, 4.67, 0.116, 0.121)
    b('slate', 4.46 * s, top + 0.074, -run, 0.36 * 13, 0.17, 0.32)
    for (let j = 0; j < 6; j++) k.post('bark', s * (2.2 + j * 0.885), -run + 0.044, top, 0.93, 0.064)
    b('bark', 4.44 * s, top + 0.858, -run, 4.55, 0.077, 0.07)
  }
  const z = -run - 9.233
  b('slate', 0, top + 0.178, z, 6.98, 0.391, 5.04)
  b('cedar', 0, top + 0.441, z, 6.736, 0.22, 4.84, 0.96)
  for (let j = 0; j < 4; j++)
    b('stone', 0, top + 0.054 + 0.132 * j, z + 2.834 - 0.195 * j, 3.25, 0.136, 0.42, 0.964)
  b('bark', 0, top + 1.912, z - 0.406, 6.28, 2.813, 3.08)
  for (let a = -3; a <= 3; a++) {
    const x = a * 0.997
    b('cedar', x, top + 1.897, z + 1.178, 0.167, 2.92, 0.19)
    b('copper', x, top + 0.703, z + 1.181, 0.183, 0.225, 0.207)
    if (a === 3) break
    b('paper', x + 0.5, top + 2.219, z + 1.146, 0.872, 1.079, 0.014, 0.488)
    for (let j = 1; j < 10; j++) b('bark', x + j * 0.099, top + 2.181, z + 1.174, 0.031, 1.178, 0.056)
    for (let j = 0; j < 4; j++) b('cedar', x + 0.5, top + 1.612 + 0.38 * j, z + 1.189, 0.926, 0.044, 0.063)
    b('cedar', x + 0.5, top + 1.047, z + 1.141, 0.793, 0.746, 0.075, 0.763)
  }
  for (let s of [-1, 1])
    for (let a of [-1, 1]) {
      const x = s * 2.75
      k.post('cedar', x, z + a * 2.077, top + 0.436, 3, 0.135)
      b('bark', x, top + 3.114, z + a * 2.072, 0.77, 0.299, 0.54)
      b('copper', x, top + 0.764, z + a * 2.078, 0.29, 0.274, 0.286)
    }
  b('cedar', 0, top + 3.1, z + 2.087, 6.66, 0.262, 0.314)
  roof(k, 0, top + 3.429, z, 8.37, 6.424, 1.809)
  shimenawa(k, 5.5, top + 3.055, z + 2.223)
  k.part('brass', knob, V(0, top + 2.487, z + 2.233), V(0.198, 0.202, 0.198))
  for (let side of [-1, 1])
    for (let i = 0; i < 4; i++) {
      const x = side * 2.75
      b('cedar', x, top + 2.69 + i * 0.14, z + 2.11, 0.43 + i * 0.16, 0.117, 0.44 + i * 0.18, 1.25)
      b('brass', x, top + 2.695 + i * 0.14, z + 2.345 + i * 0.09, 0.105, 0.078, 0.022)
    }
  for (let i = 0; i < 27; i++) {
    b('cedar', (i - 13) * 0.296, top + 3.219, z + 3.01, 0.112, 0.136, 0.52, 0.98, 0, 0.504)
    b('copper', (i - 13) * 0.296, top + 3.104, z + 3.241, 0.104, 0.071, 0.07)
  }
  for (let side of [-1, 1]) b('brass', side * 0.583, top + 0.924, z + 2.612, 0.056, 0.631, 0.02)
  for (let h of [0.7, 1.162]) b('bark', 0, top + h, z + 2.611, 1.31, 0.072, 0.032)
  b('cedar', 0, top + 0.919, z + 2.32, 1.29, 0.659, 0.563)
  for (let i = -5; i <= 5; i++) b('bark', 0.113 * i, top + 1.28, z + 2.318, 0.063, 0.035, 0.583)
  // stone tōrō and covered washing basin
  for (const s of [-1, 1]) {
    const x = s * 2.32,
      q = -run - 4.8
    for (const [h, r, w] of [
      [0.08, 0.411, 0.16],
      [0.224, 0.322, 0.13],
      [0.592, 0.164, 0.66],
      [0.921, 0.311, 0.094],
      [1.035, 0.375, 0.151],
    ])
      k.post('stone', x, q, top + h - w / 2, w, r)
    b('ink', x, top + 1.318, q, 0.39, 0.443, 0.39)
    for (const a of [-1, 1])
      for (const e of [-1, 1]) b('stone', x + a * 0.194, top + 1.32, q + e * 0.194, 0.1, 0.488, 0.1)
    k.part('slate', cone, V(x, top + 1.709, q), V(1.45, 1.656, 1.45))
    k.part('stone', knob, V(x, top + 1.973, q), V(0.125, 0.17, 0.125))
  }
  const bx = -4.81,
    q = -run - 3.26
  for (const a of [-1, 1])
    for (const e of [-1, 1]) b('bark', bx + a * 1.048, top + 1.264, q + e * 0.747, 0.122, 2.537, 0.122)
  roof(k, bx, top + 2.487, q, 2.883, 2.43, 0.757)
  b('slate', bx, top + 0.391, q, 1.94, 0.716, 1.178, 0.85, 0, 0, 0, true)
  b('copper', bx, top + 0.75, q, 1.611, 0.037, 0.911)
  for (const s of [-1, 1]) {
    b('stone', bx + s * 0.889, top + 0.795, q, 0.167, 0.181, 1.137)
    b('stone', bx, top + 0.795, q + s * 0.517, 1.756, 0.181, 0.146)
  }
  k.beam('moss', V(bx - 0.74, top + 0.958, q - 0.425), V(bx + 0.73, top + 0.968, q - 0.421), 0.043, 1.71)
  for (let i = -1; i <= 1; i++) {
    k.beam(
      'dust',
      V(bx + 0.346 * i, top + 0.902, q + 0.635),
      V(bx + 0.346 * i, top + 0.969, q - 0.428),
      0.019,
      1.5,
    )
    k.post('brass', bx + 0.346 * i, q - 0.389, top + 0.941, 0.109, 0.088)
  }
}
export function jinja(parent: T.Group, paint: Paint, surface: Surface) {
  const mount = new T.Group()
  mount.position.copy(entry)
  mount.rotation.y = beta
  parent.add(mount)
  const posts = new Kit(paint, parent)
  for (const [i, a] of [59.36, 62.21, 65.41, 68.81, 71.12, 73.77, 76.5, 79.05, 81.82].entries()) {
    const p = section(a).side(1.893)
    const ground = surface(p.x, p.z) ?? p.y - 0.27
    const base = Math.max(p.y - 0.036, ground)
    posts.block('slate', p.x, base - 0.252, p.z, 0.45, 0.592, 0.45, 0.79)
    lantern(posts, p.x, base, p.z, i)
  }
  for (const [i, s] of [165.7, 168.5, 199.52, 202.61, 205.42, 208.47, 211.6, 214.51, 217.2].entries()) {
    const dist = i < 2 ? 7.6 : 5.53
    const p = toSite(at(s).to(-dist, 0))
    const h = surface(p.x, p.z) ?? bank(p.x, p.z, dist)
    posts.block('slate', p.x, h - 0.38, p.z, 0.616, 0.853, 0.598, 0.774, 0.11, 0, 0, true)
    lantern(posts, p.x, h, p.z, i)
  }
  posts.finish()
  const k = new Kit(paint, mount),
    details = new Kit(paint, mount)
  const right = 1.42
  for (let j = 0; j < steps; j++) {
    const d = (j + 0.5) * tread,
      y = rise * (j + 1)
    // Fine fractures start at a weathered edge and die out towards the tread.
    if (j % 3 !== 1) {
      let pos = V(Math.sin(j * 34) * 1.46, y + 0.003, -d + 0.196)
      for (let n = 0; n < 6; n++) {
        const v = pos.clone().add(V(0.042 * Math.sin(11 * n + j), 0, -0.047))
        details.beam('ink', pos, v, 0.0039 - 0.0004 * n, 0.63, 3)
        pos = v
      }
    }
    const count = j % 3 === 0 ? 4 : 3
    let x = -1.81
    for (let i = 0; i < count; i++) {
      const w = i === count - 1 ? 1.81 - x : (3.62 / count) * rnd(0.82, 1.13)
      k.part(
        j % 5 === 1 ? 'slate' : 'stone',
        stone[(j + i * 2) % 9],
        V(x + w / 2, y - 0.144 + rnd(-0.007, 0.005), -d),
        V(w - 0.009, 0.287, tread + 0.015 + 0.015 * Math.sin(j * 14.41 + i * 21.2)),
        undefined,
        rnd(0.64, 1.197),
      )
      if (Math.abs(x) > 1.04) {
        const k0 = Math.sin(31 * j + 9 * i)
        details.beam(
          'moss',
          V(x + 0.01, y - 0.005, -d - 0.184),
          V(x + 0.046, y + 0.003, -d - 0.032 + 0.09 * k0),
          0.011 + 0.004 * k0,
          0.78,
          1,
        )
      }
      x += w
    }
    for (const s of [-1, 1]) {
      k.part(
        'slate',
        stone[j % 9],
        V(s * 1.906, y - 0.108, -d),
        V(0.302, 0.325, tread + 0.005),
        undefined,
        rnd(0.615, 0.922),
      )
      // Deposits collect at the back of a tread, away from the walking line.
      const pocket = scatter(0.89, 1.43)
      for (let l = 0; l < 5; l++) {
        const w = scatter(0.029, 0.079),
          a = scatter(0, pi * 2)
        details.part(
          l % 3 ? 'dust' : 'moss',
          fallen,
          V(s * (pocket + scatter(-0.071, 0.221)), y + 0.011, -d + scatter(-0.132, 0.063)),
          V(w, 0.008, 0.44 * w),
          new T.Quaternion().setFromEuler(new T.Euler(0.084, a, 0.062)),
          scatter(0.55, 1.25),
        )
      }
      if (j % 4 !== 1)
        details.part(
          'moss',
          gem,
          V(s * 1.555, y - 0.011, -d - 0.142),
          V(scatter(0.117, 0.243), 0.04, 0.076),
          undefined,
          0.707,
        )
      if (j % 3 === 0) {
        const plinth = y + 0.015 * Math.sin(j * 1.63 + s)
        lantern(k, s * (2.124 + rnd(-0.048, 0.035)), plinth, -d + 0.057 * Math.sin(j * 2.19 + s), j)
      }
      for (let n = 0; n < 6; n++) {
        details.part(
          'moss',
          gem,
          V(s * rnd(1.21, 1.854), y - 0.011, -d + rnd(-0.202, -0.123)),
          V(rnd(0.058, 0.149), 0.028, rnd(0.04, 0.114)),
          undefined,
          rnd(0.43, 1.36),
        )
      }
    }
    if (j % 3 === 0) {
      k.post('vermilion', right, -d, y, 0.949, 0.028, 0.67)
      k.post('slate', right, -d, y, 0.101, 0.051)
    }
  }
  k.beam('vermilion', V(right, 0.984, 0.111), V(right, top + 1.051, -run - 0.061), 0.038, 0.66)
  k.beam('bark', V(right, 1.011, 0.111), V(right, top + 1.078, -run - 0.061), 0.031, 1.1)
  for (let j = 0; j < 6; j++)
    for (let i = -2; i < 3; i++)
      k.part(
        'stone',
        stone[(j + i + 4) % 9],
        V(1.12 * i, -0.096, 0.389 + j * 0.784),
        V(1.115, 0.18, 0.777),
        undefined,
        rnd(0.77, 1.15),
      )
  const seat = new Kit(paint, mount, 6.02, top, -run - 2.32, Math.PI)
  bench(seat, 0, 0, 0)
  seat.finish()
  // Ema rack and fortune drawer stand on the east side of the courtyard.
  const a = 4.27,
    z = -run - 6.24
  for (const s of [-1, 1]) {
    k.post('cedar', a + s * 1.025, z, top, 2.139, 0.074)
    k.block('stone', a + s * 1.025, top + 0.136, z, 0.233, 0.281, 0.237, 1, 0, 0, 0, true)
    k.block('copper', a, top + 2.093, z + s * 0.165, 2.48, 0.065, 0.41, 1, 0, s * 0.42)
  }
  for (let j = 0; j < 2; j++) {
    k.block('bark', a, top + 1.88 - j * 0.348, z, 2.241, 0.107, 0.097)
    for (let q = -4; q <= 4; q++) {
      const y = top + 1.837 - j * 0.348,
        x = a + q * 0.213
      const n = Math.sin(j + q * 8) * 0.06
      k.beam('vermilion', V(x, y, z + 0.074), V(x + n, y - 0.089, z + 0.127), 0.005)
      k.block('ema', x + n, y - 0.146, z + 0.128, 0.17, 0.121, 0.019, 1.26, 0, 0, n * 3)
    }
  }
  k.block('bark', a, top + 0.404, z + 0.089, 1.204, 0.766, 0.524)
  k.block('cedar', a, top + 0.803, z + 0.087, 1.36, 0.094, 0.654)
  k.block('kuji', a, top + 0.558, z + 0.369, 0.81, 0.33, 0.034)
  for (const s of [-1, 1]) k.post('vermilion', a + s * 0.31, z + 0.138, top + 0.854, 0.31, 0.102)
  for (let i = -6; i <= 6; i++)
    k.block(
      'paper',
      a + (i % 2 ? 0.312 : -0.312) + 0.012 * i,
      top + 1.17,
      z + 0.125 + 0.024 * Math.sin(i * 2.63),
      0.018,
      0.12,
      0.045,
      1,
      0,
      0,
      -i * 0.043,
    )
  gate(k)
  court(k)
  k.finish()
  details.finish(false)
  const hub = toWorld(entry)
  return (p: T.Vector3) => {
    const d = p.distanceTo(hub)
    mount.visible = d < 116
    posts.root.visible = d < 87
    details.root.visible = d < 43
  }
}
