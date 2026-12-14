import { julySky } from './sky'
import { cellCuller } from './cells'
import { grove } from './grove'
import { survey } from './survey'
import { modifyLand, districtSection } from './district'
import * as T from 'three'
import { V, at, rng, L, up, tau, sectors, center } from './track'
import { makeCuller } from './stream'
import { woodland, type Light } from './light'
let rand = rng(89025)
const unit = (a: number, h = 0) => V(Math.cos(a), h, Math.sin(a)).normalize()
type P = T.Vector3
export class Batch {
  xyz: number[] = []
  norm: number[] = []
  uv: number[] = []
  colors: number[] = []
  indices: number[] = []
  v(p: P, n: P, u: number, v: number, tint: P) {
    this.xyz.push(p.x, p.y, p.z)
    this.norm.push(n.x, n.y, n.z)
    this.uv.push(u, v)
    this.colors.push(tint.x, tint.y, tint.z)
  }
  quad(i: number, k: number) {
    this.indices.push(i, i + 1, i + k, i + k, i + 1, i + k + 1)
  }
  get len() {
    return this.xyz.length / 3
  }
  line(a: P, b: P, r: number, r2: number, tint: P, div = 6) {
    const dir = b.clone().sub(a),
      length = dir.length()
    dir.normalize()
    const x = dir
        .clone()
        .cross(Math.abs(dir.y) < 0.91 ? up : V(0, 0, 1))
        .normalize(),
      z = dir.clone().cross(x)
    for (let j = 0; j <= div; j++) {
      const t = (j * tau) / div,
        n = x.clone().multiplyScalar(Math.sin(t)).addScaledVector(z, Math.cos(t))
      if (j) this.quad(this.len - 2, 2)
      this.v(a.clone().addScaledVector(n, r), n, j / div, 0, tint)
      this.v(b.clone().addScaledVector(n, r2), n, j / div, length / 3, tint)
    }
  }
  // One indexed, continuous trunk. The bark's V coordinate follows the arc, never
  // restarts at a knot. Both a limb and its first twig share their attachment.
  trunk(path: P[], r: number, tip: number, div = 7, cedar = false) {
    let v = rand(0, 5),
      t = rand(0, tau),
      count = path.length
    let u = unit(t)
    const groove = Array.from({ length: div }, () => rand(0.914, 1.084))
    for (let j = 0; j < count; j++) {
      const ax = path[Math.min(count - 1, j + 1)]
        .clone()
        .sub(path[Math.max(0, j - 1)])
        .normalize()
      const front = ax.clone().cross(u).normalize()
      u = front.clone().cross(ax).normalize()
      const q = j / (count - 1),
        w = tip + (r - tip) * (1 - q) ** 0.82
      if (j) v += path[j].distanceTo(path[j - 1]) * 0.735
      for (let k = 0; k <= div; k++) {
        const a = (tau * k) / div
        const n = u.clone().multiplyScalar(Math.cos(a)).addScaledVector(front, Math.sin(a))
        const p = path[j].clone().addScaledVector(n, w * groove[k % div])
        if (k && j) this.quad(this.len - div - 2, div + 1)
        this.v(p, n, (k / div) * Math.max(1, Math.round(r * 4.3)), v, V(cedar ? 2.6 : 1, 0.75 + q * 0.24, 0.92))
      }
    }
  }
  // Local u goes across the blade, v follows its midrib. A folded leaf is
  // pinned at its petiole (u=.5,v=.264). No camera-facing geometry here.
  blade(root: P, dir: P, h: number, w: number, id: number, tint: P, roll: number, fold = true) {
    const axis = dir
      .clone()
      .cross(Math.abs(dir.y) > 0.99 ? V(0, 0, 1) : up)
      .normalize()
      .applyAxisAngle(dir, roll)
    const normal = axis.clone().cross(dir).normalize()
    const x = (id % 4) * 0.25,
      y = 0.75 - Math.floor(id / 4) * 0.25
    const z0 = id < 4 ? 0.264 : id > 11 ? 0.5 : 0.008
    const seg = fold ? 2 : 1
    for (let j = 0; j <= seg; j++) {
      const f = j / seg - z0
      const p = root.clone().addScaledVector(dir, f * h)
      const droop = id < 4 ? 0.32 : id > 11 ? 0.0 : 0.224
      if (fold) p.y -= droop * f * f * h
      for (let k = 0; k <= (id < 4 && fold ? 2 : 1); k++) {
        const a = k / (id < 4 && fold ? 2 : 1),
          xv = a - 0.5,
          step = id < 4 && fold ? 3 : 2
        const pt = p.clone().addScaledVector(axis, xv * w)
        if (id < 4) pt.y -= Math.abs(xv) * w * 0.173
        const n = normal
          .clone()
          .addScaledVector(dir, f * droop)
          .addScaledVector(axis, xv * 0.46)
          .normalize()
        if (k && j) this.quad(this.len - step - 1, step)
        this.v(pt, n, x + 0.001 + 0.248 * a, y + 0.001 + 0.248 * (j / seg), tint)
      }
    }
  }
  build() {
    const g = new T.BufferGeometry()
    for (const [k, a, n] of [
      ['position', this.xyz, 3],
      ['normal', this.norm, 3],
      ['uv', this.uv, 2],
      ['color', this.colors, 3],
    ] as const)
      g.setAttribute(k, new T.Float32BufferAttribute(a, n))
    g.setIndex(this.indices)
    g.computeBoundingSphere()
    return g
  }
}
function tree(style: number, lod: number) {
  const bark = new Batch(),
    leaf = new Batch(),
    cedar = style === 3,
    bush = style === 4,
    low = style === 0 || style === 1,
    detail = low && !lod,
    h = bush ? 1.48 : cedar ? 16.8 : low ? rand(5.1, 6.34) : 10.5,
    r = bush ? 0.031 : cedar ? 0.244 : low ? rand(0.085, 0.137) : 0.214
  const steps = bush ? 4 : cedar ? 13 : 9,
    spine = [V()]
  let phi = rand(0, tau),
    drift = unit(rand(0, tau)).multiplyScalar(cedar ? 0.021 : rand(0.044, 0.139))
  for (let j = 0; j < steps; j++) {
    if (!cedar) drift.addScaledVector(unit(rand(0, tau)), 0.066).clampLength(0, 0.214)
    spine.push(
      spine[j]
        .clone()
        .addScaledVector(up, h / steps)
        .addScaledVector(drift, h / steps),
    )
  }
  bark.trunk(spine, r, 0.012, lod ? 6 : bush ? 5 : 12, cedar)
  const startRoots = bark.indices.length
  if (!bush && !lod)
    for (let j = 0; j < 6; j++) {
      const d = unit(phi + (tau * j) / 6)
      bark.trunk(
        [
          spine[0].clone().lerp(spine[1], 0.64),
          d
            .clone()
            .multiplyScalar(r * 1.04)
            .addScaledVector(up, 0.17),
          d.multiplyScalar(r * 3.63).addScaledVector(up, -0.038),
        ],
        r * 0.62,
        0.017,
        5,
        cedar,
      )
    }
  const endRoots = bark.indices.length
  const branchTint = (green: number) => V(rand(0.76, 1.12), green, rand(0.68, 1.2))
  const br = V(0.88, 0.61, 0.64)
  // Each compound sprig carries opposite pairs of individual leaves on
  // articulated petioles. Outer tips bend under their weight.
  function sprig(origin: P, angle: number, el: number, l: number, light: number) {
    let p = origin
    for (let j = 0; j < 4; j++) {
      const a = angle + rand(-0.14, 0.14)
      const q = p.clone().addScaledVector(unit(a, el + 0.15 - 0.11 * j), l * 0.25)
      bark.line(p, q, 0.0045 - 0.0008 * j, 0.0036 - 0.0008 * j, br, 3)
      for (let k of [-1, 1]) {
        let yaw = a + k * rand(0.66, 1.46) * (j === 3 ? 0.52 : 1)
        const tip = q.clone().addScaledVector(unit(yaw, rand(-0.33, 0.49)), rand(0.028, 0.069))
        bark.line(q, tip, 0.0016, 0.00072, br, 3)
        let id = Math.floor(rand(0, 4))
        let size = rand(0.105, 0.173)
        leaf.blade(
          tip,
          unit(yaw + rand(-0.36, 0.36), rand(-0.82, 0.46)),
          size,
          size * rand(0.92, 1.16),
          id,
          branchTint(light * rand(0.69, 1.27)),
          rand(-1.15, 1.22),
        )
      }
      p = q
    }
  }
  for (let j = 1; j <= steps; j++) {
    const f = j / steps
    if (cedar) {
      if (f < 0.29) continue
      for (let k = 0; k < (lod ? 6 : 10); k++) {
        phi += 2.38
        const len = rand(1.5, 3.01) * (1.48 - f)
        const axis = unit(phi, rand(-0.71, 0.32) + f * 0.37)
        const root = spine[j].clone().lerp(spine[j - 1], (Math.sin(k * 2 + j) + 1) * 0.449)
        const rot = rand(-1.39, 1.41)
        leaf.blade(root, axis, len * 1.14, len * 1.06, 10, V(0.71, 0.37 + 0.49 * f, 1.22), rot, !lod)
        leaf.blade(
          root,
          unit(phi + 0.39, -0.74 + 0.28 * Math.sin(j - k)),
          len * 0.89,
          len * 0.9,
          10,
          V(0.71, 0.33 + 0.35 * f, 0.987),
          -rot * 0.83,
          !lod,
        )
      }
      continue
    }
    if (!bush && j < (style === 0 ? 2 : style === 1 ? 3 : 4)) continue
    for (let i = 0; i < (bush ? 3 : 2); i++) {
      phi += rand(1.97, 2.97)
      let p = spine[j],
        a = phi
      const len = (bush ? rand(0.42, 0.68) : low ? rand(0.98, 1.64) : rand(1.71, 2.64)) * (1.38 - 0.68 * f)
      const reach = rand(-0.21, 0.71)
      const path = [p]
      for (let k = 0; k < 4; k++) {
        a += rand(-0.51, 0.51)
        p = p.clone().addScaledVector(unit(a, reach + rand(-0.32, 0.32) + (k === 0 ? 0.46 : -0.11)), len * 0.25)
        path.push(p)
      }
      const value = (bush ? 0.53 + 0.37 * f : 0.59 + 0.56 * f) * rand(0.81, 1.22)
      bark.trunk(path, r * 0.47 * (1.18 - f), 0.005, lod ? 3 : 5)
      for (let k = 1; k <= 4; k++) {
        const from = path[k],
          ang = a + (k % 2 ? 1 : -1) * rand(0.54, 1.29),
          long = len * rand(0.19, 0.5)
        const elbow = from.clone().addScaledVector(unit(ang, rand(-0.05, 0.73)), long * 0.64)
        const tip = elbow.clone().addScaledVector(unit(ang + rand(-0.63, 0.63), rand(-0.31, 0.42)), long * 0.59)
        if (!lod) bark.trunk([from, elbow, tip], bush ? 0.006 : 0.013, 0.0033, 3)
        if (lod) {
          const scale = (bush ? 0.88 : low ? 1.24 : 2.06) * rand(0.83, 1.1)
          leaf.blade(
            from,
            unit(ang, rand(-0.52, 0.43)),
            scale,
            scale * 0.97,
            (k % 2) + 8,
            branchTint(value),
            rand(-1.26, 1.16),
            false,
          )
          continue
        }
        const singles = detail && j < 7 && k > 1
        for (let v = 0; v < 3; v++) {
          const head = ang + rand(-1.23, 1.23),
            el = rand(-0.49, 0.7),
            origin = v === 0 ? elbow : tip
          if (singles && v === 2) {
            sprig(origin, head, el * 0.48, rand(0.21, 0.395), value)
          } else {
            const d = unit(head, el)
            const l = (bush ? 0.43 : low ? 0.695 : 1.222) * rand(0.73, 1.32)
            const id = (low || bush ? 4 : 8) + Math.floor(rand(0, low || bush ? 4 : 2))
            leaf.blade(
              origin,
              d,
              l,
              l * rand(0.89, 1.12),
              id,
              branchTint(value * rand(0.79, 1.19)),
              rand(-1.35, 1.28),
              !bush,
            )
          }
        }
      }
    }
  }
  if (detail) {
    // Short, drooping lateral shoots in the passenger's sightline. These are
    // fully articulated, including the tertiary twigs, even when seen edge-on.
    const resume = rand
    rand = rng(759835 + 31 * style)
    for (let n = 0; n < 6; n++) {
      let p = spine[3 + (n % 3)],
        a = (tau * n) / 6 + rand(-0.36, 0.25)
      for (let j = 0; j < 5; j++) {
        a += rand(-0.35, 0.33)
        const q = p.clone().addScaledVector(unit(a, 0.55 - 0.185 * j), rand(0.29, 0.44))
        bark.line(p, q, 0.034 - 0.0056 * j, 0.029 - 0.0056 * j, V(1, 0.72, 0.73), 5)
        if (j > 1)
          for (const side of [-1, 1]) {
            const angle = a + side * rand(0.52, 1.24)
            const end = q.clone().addScaledVector(unit(angle, rand(-0.46, 0.22)), rand(0.18, 0.42))
            bark.line(q, end, 0.007, 0.003, br, 4)
            sprig(end, angle, rand(-0.392, 0.18), rand(0.238, 0.35), rand(0.83, 1.07))
            sprig(end, angle + side * 0.57, rand(-0.25, 0.31), rand(0.23, 0.334), rand(0.78, 1.21))
          }
        p = q
      }
    }
    rand = resume
  }
  const stem = bark.build()
  stem.userData.roots = [startRoots, endRoots]
  const crown = leaf.build()
  if (cedar) {
    const c = crown.attributes.color
    for (let i = 0; i < c.count; i++) c.setX(i, -1)
  }
  crown.userData.tree = style
  return [stem, crown]
}
const ease = T.MathUtils.smoothstep
function clearing(s: number, side: number) {
  const a = ((((s / L) % 1) + 1) % 1) * 120
  // The uphill (sunward) gap starts earlier. The valley opens on the left.
  return side < 0 ? ease(a, 59, 72) * (1 - ease(a, 92, 103)) : ease(a, 29, 43) * (1 - ease(a, 60, 73))
}
export function ground(s: number, x: number) {
  const a = (s / L) * tau,
    b = Math.abs(x),
    d = Math.max(0, b - 1.95),
    gl = clearing(s, x)
  const fold =
    0.41 * Math.sin(4 * a + x * 0.44) +
    0.24 * Math.sin(7 * a - 0.71 * x) +
    0.148 * Math.sin(13 * a + 1.1 * x) +
    0.067 * Math.sin(37 * a - 0.94 * x)
  const slope =
    x < 0
      ? 0.171 + 0.115 * Math.cos(a * 2.0 + 0.2) - 0.61 * gl
      : 0.249 + 0.153 * Math.cos(3 * a - 1.51) - 0.43 * gl
  let base = -0.61 + fold * ease(d, 0, 3.52) + d * slope + 0.38 * Math.sin(x * 1.45 + a * 5) * ease(d, 1, 5)
  if (b > 13) {
    const ravine = x < 0 ? -11.2 : -2
    base = T.MathUtils.lerp(
      base,
      ravine +
        2.31 * Math.cos(a * 2 - x * 0.14) +
        1.44 * Math.sin(3 * a + x * 0.34) +
        2.2 * Math.cos(7 * a + x * 0.23),
      ease(b, 13, 35),
    )
    // Staggered ridgelines with overlapping foothills, viewed across the cut.
    const crest = (c: number, w: number) => Math.exp(-(((b - c) / w) ** 2))
    base +=
      crest(47 + 7 * Math.sin(3 * a), 9) * (9.2 + 3.68 * Math.sin(2 * a + 0.2) + 3 * Math.cos(4 * a - 0.73))
    base += crest(84 + 8 * Math.sin(a * 3), 15) * (20.6 + 4.7 * Math.cos(2 * a) + 4.03 * Math.sin(5 * a + 0.26))
    base += crest(133 + 9 * Math.cos(2 * a), 23) * (31 + 6.5 * Math.cos(a - 0.26) + 4 * Math.sin(4 * a))
    base += fold * 2.12 + 0.41 * Math.sin(21 * a + x * 0.99)
  }
  if (b > 146 && x < 0)
    base +=
      Math.exp(-(((b - 178) / 14) ** 2)) *
      (55.5 + 4.8 * Math.sin(a * 2 + 0.3) + 4 * Math.cos(a * 3 - 0.94) + 2.39 * Math.sin(5 * a + 1.3))
  return base
}
// The next ridge has a finer contour and a belt of conifers. Fade this
// geometric detail into its lower-resolution profile at long sight distances.
function summit(s: number, x: number) {
  const a = (s / L) * tau
  const broad = 38.7 + 3.34 * Math.sin(a * 2 + 0.59) + 2.31 * Math.cos(a * 3 - 0.63)
  const flutes =
    1.12 * Math.sin(a * 6 + 0.62) +
    0.88 * Math.sin(a * 9 - 1.65) +
    0.58 * Math.sin(a * 17 + 0.41) +
    0.38 * Math.cos(a * 29 - 1.1) +
    0.213 * Math.cos(a * 45)
  return broad + flutes - 0.123 * (x + 178) ** 2
}
export function terrain(special = false, zone = 0) {
  // Openings are index-only cuts in a shared vertex page.
  const gaps: Record<number, number[]> = special ? { 6: [], 7: [] } : { 4: [] }
  const land = new Batch(),
    rail = new Batch()
  const cross = [0, 0.74, 1.19, 1.46, 1.77, 2, 2.3, 2.75]
  for (let i = 3; i <= 160; i += i < 12 ? 0.66 : i < 32 ? 1.32 : i < 66 ? 1.9 : 3.4) cross.push(i)
  const xs = [
    -204,
    -197,
    -191,
    -186,
    -183,
    -180,
    -178,
    -176,
    -173,
    -170,
    -167,
    -164,
    -161,
    ...cross
      .slice(1)
      .reverse()
      .map((a) => -a),
    ...cross,
  ]
  for (let i = 0; i <= 230; i++) {
    const s = (i * L) / 230,
      t = at(s)
    for (let j = 0; j < xs.length; j++) {
      const x = xs[j],
        b = Math.abs(x),
        track = b <= 2
      const y = track ? -0.218 - Math.max(0, b - 1.15) * 0.45 : ground(s, x)
      const p = landPos(s, x, y)
      if (i && j) land.quad(land.len - xs.length - 1, xs.length)
      const c = V(track ? 2 : 1, rand(0.72, 1.21), rand(0.81, 1.21))
      if (x <= -173 && x >= -186) c.z = summit(s, x) - y
      else if (x < -140) c.z = 0
      land.v(p, up, x, s, c)
    }
  }

  const grey = V(0.277, 0.282, 0.261),
    rust = V(0.137, 0.065, 0.039),
    wood = V(0.204, 0.161, 0.135),
    char = V(0.038, 0.04, 0.037)
  for (let a of [-1, 1]) {
    let prev = at(0).to(0.7175 * a, 0)
    for (let i = 1; i <= 240; i++) {
      let p = at((i * L) / 240).to(0.7175 * a, 0)
      rail.line(prev, p, 0.039, 0.039, grey)
      rail.line(
        prev.clone().addScaledVector(up, -0.064),
        p.clone().addScaledVector(up, -0.064),
        0.036,
        0.036,
        rust,
        4,
      )
      prev = p
    }
  }
  for (let i = 0; i < 180; i++) {
    let s = (i * L) / 180,
      t = at(s)
    const n = rail.len
    for (let [x, z] of [
      [-1.154, -0.104],
      [1.154, -0.104],
      [-1.154, 0.104],
      [1.154, 0.104],
    ])
      rail.v(t.to(x, -0.112).addScaledVector(t.f, z), up, 0, 0, wood)
    rail.quad(n, 2)
    for (const side of [-1, 1]) {
      const v = rail.len
      for (const y of [-0.112, -0.231])
        for (const k of [-1, 1])
          rail.v(
            t.to(k * 1.154, y).addScaledVector(t.f, side * 0.104),
            t.f.clone().multiplyScalar(side),
            k,
            y,
            wood.clone().multiplyScalar(0.38),
          )
      rail.quad(v, 2)
      const a = rail.len
      for (const y of [-0.112, -0.231])
        for (const k of [-1, 1])
          rail.v(
            t.to(1.154 * side, y).addScaledVector(t.f, k * 0.104),
            t.across.clone().multiplyScalar(side),
            k,
            y,
            wood.clone().multiplyScalar(0.58),
          )
      rail.quad(a, 2)
    }
    for (let k of [-1, 1]) rail.line(t.to(0.59 * k, -0.106), t.to(0.837 * k, -0.106), 0.026, 0.026, char, 4)
  }
  for (let i = 0; i < 6; i++) {
    let s = (i * L) / 6 + 8,
      t = at(s),
      x = special || i % 3 ? 2.83 : -2.83
    const gate = rail.indices.length
    if (!(zone === 4 && s > 46 && s < 97)) {
      const pole = V(0.28, 0.247, 0.184)
      rail.line(t.to(x, -0.64), t.to(x, 6.94), 0.148, 0.092, pole, 10)
      for (let y of [0.51, 2.34, 5.57, 6.07]) rail.line(t.to(x, y), t.to(x, y + 0.087), 0.147, 0.147, char, 9)
      for (let j = 0; j < 4; j++)
        rail.line(
          t.to(x, 0.61 + 0.205 * j),
          t.to(x, 0.704 + 0.205 * j),
          0.148,
          0.148,
          V(0.72, 0.497, 0.044),
          10,
        )
      rail.line(t.to(x, 5.73), t.to(-0.49 * Math.sign(x), 5.73), 0.043, 0.043, grey)
      rail.line(t.to(x, 4.41), t.to(0.94 * Math.sign(x), 5.73), 0.034, 0.034, grey)
      rail.line(t.to(0, 5.73), t.to(0, 5.12), 0.016, 0.016, char)
      for (let b = 0; b < 5; b++)
        rail.line(
          t.to(0.62 * Math.sign(x), 5.62 - b * 0.073),
          t.to(0.62 * Math.sign(x), 5.67 - b * 0.073),
          0.076,
          0.069,
          grey,
          8,
        )
    }
    if (!special && s > 46 && s < 97) gaps[4].push(gate, rail.indices.length)
    for (let k = 0; k < 12; k++) {
      const pt = (v: number, h: number) =>
        at(s + (v * L) / 6).to(0, h - (h > 5.5 ? 0.31 : 0.056) * Math.sin(v * Math.PI))
      for (let h of [5.12, 5.76]) rail.line(pt(k / 12, h), pt((k + 1) / 12, h), 0.01, 0.01, char, 4)
    }
  }
  // Raised ballast points break up the silhouette at the edge of the bed.
  for (let i = 0; i < 11740; i++) {
    const s = rand(0, L),
      x = rand(-1.958, 1.958)
    if (zone * L + s >= 814 && zone * L + s <= 846) continue
    if (Math.abs(x) < 1.12 && Math.abs(((s + L / 360) % (L / 180)) - L / 360) < 0.1) continue
    const t = at(s),
      r = rand(0.026, 0.074)
    const y = -0.222 - Math.max(0, Math.abs(x) - 1.15) * 0.45
    const center = t.to(x, y),
      tint = V(0.132, 0.129, 0.12).multiplyScalar(rand(0.51, 1.76))
    if (special)
      for (const id of [6, 7])
        if (id * L + s >= 814 && id * L + s <= 846) gaps[id].push(rail.indices.length, rail.indices.length + 9)
    const n = rail.len
    rail.v(center.clone().addScaledVector(up, r * rand(0.41, 1.08)), up, x, s, tint)
    for (let j = 0; j < 4; j++) {
      const angle = (j * tau) / 3 + i
      const d = unit(angle, 0.14)
      rail.v(
        center.clone().addScaledVector(d, r).addScaledVector(up, -0.025),
        d,
        x,
        s,
        tint.clone().multiplyScalar(0.47),
      )
      if (j) rail.indices.push(n, n + j, n + j + 1)
    }
  }
  const terrain = land.build()
  terrain.computeVertexNormals()
  const line = rail.build()
  line.userData.gaps = gaps
  return [terrain, line]
}
function groveSkyline() {
  const tops = new Batch()
  for (let side of [-1, 1]) {
    const limit = side < 0 ? 154 : 100
    // Several overlapping tree lines. Centre every crown on its hillside, not the horizon.
    for (let i = 0; i < (side < 0 ? 8500 : 2780); i++) {
      const s = rand(0, L),
        x = (side < 0 && i > 7100 ? rand(25, 64) : rand(18, limit)) * side
      const pos = landPos(s, x, ground(s, x))
      const cedar = rand() < 0.26,
        ang = rand(0, tau)
      const height = (cedar ? rand(3.3, 6.78) : rand(2.65, 4.91)) * (1 - 0.28 * ease(Math.abs(x), 45, 140))
      const light = (0.95 + 0.34 * Math.cos(2.6 * x + s * 0.51) + rand(-0.33, 0.36)) * (cedar ? 0.74 : 1)
      const tint = V(rand(0.6, 0.97), light, rand(0.77, 1.18))
      const id = 12 + Math.floor(rand(0, 4))
      for (let j = 0; j < 3; j++) {
        const t = ang + j * 2.34,
          stem = height * (1 - j * 0.165)
        const p = pos
          .clone()
          .addScaledVector(up, stem * 0.55)
          .addScaledVector(unit(t), j * 0.492)
        const dir = V(0.21 * Math.cos(t), 1, 0.21 * Math.sin(t)).normalize()
        tops.blade(p, dir, stem * 1.18, stem * (cedar ? 0.61 : 1.115), id, tint, t, false)
      }
    }
  }
  for (let i = 0; i < 1740; i++) {
    const s = rand(0, L),
      x = rand(-179.7, -174.8)
    const h = rand(1.46, 4.49),
      pos = landPos(s, x, summit(s, x) + h * 0.264)
    const jitter = rand(-0.135, 0.135)
    const dir = V(jitter, 1, 0.062).normalize()
    const w = rand(1.24, 3.07)
    for (const t of [0, 1.84])
      tops.blade(pos, dir, h, w, 12 + Math.floor(rand(0, 4)), V(2, rand(0.27, 1.71), 1), t, false)
  }
  return tops.build()
}
function landPos(s: number, x: number, y: number) {
  const t = at(s),
    f = ease(Math.abs(x), 12, 40)
  const a = ((s / L) * tau) / sectors
  return t.to(x, y).lerp(
    t.p
      .clone()
      .addScaledVector(V(Math.cos(a), 0, Math.sin(a)), x)
      .addScaledVector(up, y),
    f,
  )
}
function boulder() {
  const g = new T.IcosahedronGeometry(1, 2)
  const pts = g.attributes.position
  for (let i = 0; i < pts.count; i++) {
    const x = pts.getX(i),
      y = pts.getY(i),
      z = pts.getZ(i)
    const n =
      1 +
      0.107 * Math.sin(3 * x + 4 * y) * Math.cos(6 * z - 1) +
      0.054 * Math.sin(12 * x - 4 * y) * Math.sin(14 * z + 1)
    pts.setXYZ(i, x * n + 0.22 * y, y * n, z * n)
  }
  g.computeVertexNormals()
  g.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(pts.count * 3).fill(1), 3))
  return g
}
type Chunk = { near: T.Group; far: T.Group; mid: P; transition?: { weight: number } }
// Also used by the offline sun-transmission baker. Keep the botanical seed
// and each uninterrupted 120 m sector identical in the renderer and the bake.
export function planting(light: Light, strip = false) {
  rand = rng(89025)
  const wood = woodland(light, 'wood'),
    foliage = woodland(light, 'leaf'),
    rockMat = woodland(light, 'rock')
  const blueprints = Array.from({ length: 2 }, (_, lod) =>
    Array.from({ length: 5 }, (_, style) => tree(style, lod)),
  )
  const units: Chunk[] = [],
    stone = boulder()
  const n = 12
  for (let q = 0; q < n; q++) {
    const groups = [new T.Group(), new T.Group()]
    const start = (q * L) / n,
      end = start + L / n
    const mid = at((start + end) / 2).p
    const plants: Array<[T.Matrix4, T.Color][]> = [[], [], [], [], []]
    const rocks: T.Matrix4[] = [],
      cover = new Batch(),
      skyline = new Batch(),
      trunks = new Batch()
    const obj = new T.Object3D()
    for (let side of [-1, 1]) {
      const add = (s: number, d: number, kind: number, size: number) => {
        const x = side * d,
          t = at(s)
        obj.position.copy(t.to(x, ground(s, x) - 0.21))
        obj.rotation.set(rand(-0.034, 0.034), rand(0, tau), rand(-0.039, 0.039))
        obj.scale.set(size * rand(0.88, 1.1), size * rand(0.78, 1.31), size)
        obj.updateMatrix()
        const value = rand(0.76, 1.17)
        plants[kind].push([obj.matrix.clone(), new T.Color(rand(0.91, 1.08), value, rand(0.86, 1.1))])
      }
      // Trunks and foliage enclose the first and last bends. The understory
      // thins first, and the upper crowns separate above the valley.
      for (let j = 0; j < (side > 0 ? 5 : 8); j++) {
        const s = rand(start, end),
          u = clearing(s, side)
        const first = side < 0 && s < 34
        if (rand() < u * (side > 0 ? 1.24 : 0.981)) continue
        const near = j < 4
        const dense = side < 0 && s > 29 && s < 66
        const d = near ? rand(first ? 3.68 : 4.08, 6.51) : rand(6.89, 14.25)
        const cedar = rand() < (first ? 0.52 : dense ? 0.108 : 0.27)
        const style = cedar ? 3 : near ? Math.floor(rand(0, 2)) : 2
        add(s, d, style, near && !cedar ? rand(0.77, 1.07) : rand(0.76, 1.32))
      }
      for (let j = 0; j < (side > 0 ? 4 : 7); j++) {
        const s = rand(start, end),
          d = rand(12.31, 27.6)
        if (rand() < clearing(s, side) * 1.19) continue
        add(s, d, rand() < 0.63 ? 3 : 2, rand(0.88, 1.49))
      }
      // Smaller maples in the sun-facing tier. Several are rooted below
      // track level so their tips, not just their trunks, pass the glass.
      if (side > 0) {
        for (const s of [36.3, 42.8, 57.6, 61.9, 73, 86, 93, 97, 113])
          if (s >= start && s < end) add(s, 4.6, 0, 0.94)
      }
      if (side < 0) {
        for (const s of [3, 13.4, 24, 33, 36, 41, 45, 49.6, 54.3, 59, 64, 68, 73, 94, 99, 107, 115]) {
          if (s >= start && s < end) add(s, rand(3.92, 5.35), 0, rand(0.76, 0.92))
        }
      }
      for (let j = 0; j < 12; j++) {
        const s = rand(start, end),
          x = rand(2.9, 9.9)
        if (rand() < 0.69 * clearing(s, side)) continue
        add(s, x, 4, rand(0.52, 1.26))
      }
      for (let j = 0; j < 32; j++) {
        const s = rand(start, end),
          x = side * rand(2.22, 11.41)
        const t = at(s),
          clump = j < 7 && Math.abs(x) > 4
        const z = clump ? rand(0.98, 2.19) : rand(0.151, 0.89)
        obj.position.copy(t.to(x, ground(s, x) - 0.16 * z))
        obj.scale.set(z * rand(0.65, 1.12), z * rand(0.39, 0.99), z * rand(0.53, 1.3))
        obj.rotation.set(rand(-0.59, 0.59), rand(0, tau), rand(-0.44, 0.44))
        obj.updateMatrix()
        rocks.push(obj.matrix.clone())
      }
      for (let j = 0; j < 141; j++) {
        const s = rand(start, end),
          x = side * rand(1.98, 5.23)
        const p = at(s).to(x, ground(s, x) - 0.067)
        const w = rand(0.24, 0.88) * (0.77 + 0.28 * Math.sin(0.86 * s + x))
        let a = rand(0, tau)
        for (let k = 0; k < 5; k++) {
          const h = w * rand(0.66, 1.43)
          a += 2.38
          cover.blade(
            p,
            unit(a, rand(0.45, 3.58)),
            h,
            h * rand(0.49, 1.21),
            k < 4 ? 11 : 7,
            V(0.93, rand(0.49, 0.92), 1),
            rand(-0.76, 0.7),
            true,
          )
        }
      }
      for (let j = 0; j < (side > 0 ? 11 : 22); j++) {
        const s = rand(start, end),
          x = side * rand(15, 34)
        if (rand() < clearing(s, side) * 1.31) continue
        const b = landPos(s, x, ground(s, x) - 0.81),
          t = b.clone().addScaledVector(up, rand(9, 18))
        const endPt = t.clone().addScaledVector(unit(rand(0, tau)), rand(0.1, 0.69))
        trunks.line(b, endPt, rand(0.097, 0.362), 0.022, V(2.44, 0.8, 0.86), 5)
        for (let i = 0; i < 4; i++)
          skyline.blade(
            endPt,
            unit(i * 1.78, rand(0.61, 2.4)),
            3.3,
            3.7,
            8 + (i % 2),
            V(0.79, 0.68, 0.96),
            0.87 * i,
          )
      }
      if (side === -1 && strip) {
        rocks.length =
          cover.xyz.length =
          cover.norm.length =
          cover.uv.length =
          cover.colors.length =
          cover.indices.length =
            0
        skyline.xyz.length =
          skyline.norm.length =
          skyline.uv.length =
          skyline.colors.length =
          skyline.indices.length =
            0
        trunks.xyz.length =
          trunks.norm.length =
          trunks.uv.length =
          trunks.colors.length =
          trunks.indices.length =
            0
        for (const list of plants) list.length = 0
      }
    }
    const rocksInst = new T.InstancedMesh(stone, rockMat, rocks.length)
    rocks.forEach((pose, i) => rocksInst.setMatrixAt(i, pose))
    rocksInst.computeBoundingSphere()
    const understory = new T.Mesh(cover.build(), foliage)
    understory.renderOrder = 5
    groups[0].add(rocksInst, understory)
    // A distant trunk needs its crown in both tiers. Only the ground
    // cover is allowed to disappear with the near-detail pass.
    const crown = new T.Mesh(skyline.build(), foliage)
    crown.renderOrder = 5
    groups[0].add(crown)
    groups[1].add(crown.clone())
    const woodBG = new T.Mesh(trunks.build(), wood)
    groups[0].add(woodBG)
    groups[1].add(woodBG.clone(), rocksInst.clone())
    for (let lod = 0; lod < 2; lod++)
      for (let k = 0; k < 5; k++) {
        const list = plants[k]
        if (!list.length) continue
        for (let j = 0; j < 2; j++) {
          const inst = new T.InstancedMesh(blueprints[lod][k][j], j ? foliage : wood, list.length)
          list.forEach(([mat, c], i) => {
            inst.setMatrixAt(i, mat)
            inst.setColorAt(i, c)
          })
          inst.computeBoundingSphere()
          inst.renderOrder = j ? 4 : 2
          groups[lod].add(inst)
        }
      }
    units.push({ near: groups[0], far: groups[1], mid })
  }
  return { units, foliage, wood, rockMat, blueprints, stone }
}
import { meadow, sculpt } from './valley'
function cutBed(src: T.BufferGeometry, sec: number, exchange = false) {
  const g = src.clone(),
    u = g.attributes.uv,
    p = g.attributes.position,
    c = g.attributes.color
  for (let i = 0; i < p.count; i++) {
    const s = sec * L + u.getY(i),
      x = u.getX(i)
    const cut =
      T.MathUtils.smoothstep(s, 792, 813.9) *
      (1 - T.MathUtils.smoothstep(s, exchange ? 1090 : 987, exchange ? 1100 : 1016))
    const span = T.MathUtils.smoothstep(s, 813.54, 814) * (1 - T.MathUtils.smoothstep(s, 846, 846.46))
    const w = Math.max(span * (1 - T.MathUtils.smoothstep(x, 23, 46)), cut * T.MathUtils.smoothstep(-x, 2, 4))
    if (!w) continue
    const apron = Math.min(15, 0.99 * Math.max(0, -x - 1.8))
    const clipped = -1.78 - apron + 0.12 * Math.sin(s * 0.56 + x)
    p.setY(i, T.MathUtils.lerp(p.getY(i), T.MathUtils.lerp(clipped, -19, span), w))
    if (x < -138) c.setZ(i, c.getZ(i) * (1 - w))
  }
  const idx = g.index!,
    result: number[] = []
  for (let j = 0; j < idx.count; j += 3) {
    const a = idx.getX(j),
      b = idx.getX(j + 1),
      d = idx.getX(j + 2)
    const s = (u.getY(a) + u.getY(b) + u.getY(d)) / 3 + sec * L
    if (s >= 814 && s <= 846 && u.getX(a) < 15) continue
    result.push(a, b, d)
  }
  g.setIndex(result)
  g.computeVertexNormals()
  return g
}
export function forest(scene: T.Scene, light: Light, low: boolean) {
  const groveKit = planting(light)
  const { units, foliage } = groveKit
  const [land, rail] = terrain()
  const strippedKit = planting(light, true)
  const stripped = strippedKit.units
  const [, poleAway] = terrain(true)
  const railMat = woodland(light, 'rail')
  const slope = [1, 2].map((sec) => modifyLand(land.clone(), sec))
  const surface = survey(slope)
  const panorama = [5, 6].map((id) => sculpt(land.clone(), id))
  const cut = [cutBed(panorama[1], 6), cutBed(land, 7), cutBed(land, 8)]
  const specialRails: Record<number, T.BufferGeometry> = {}
  const prepareLine = (section: number) => {
    if (specialRails[section]) return specialRails[section]
    const ref = section === 4 ? rail : poleAway
    const skip = ref.userData.gaps[section],
      raw = ref.index!.array
    const bed = new T.BufferGeometry()
    for (const [name, a] of Object.entries(ref.attributes)) bed.setAttribute(name, a)
    const strip = new Uint32Array(raw.length)
    let w = 0,
      start = 0
    for (let j = 0; j < skip.length; j += 2) {
      strip.set(raw.subarray(start, skip[j]), w)
      w += skip[j] - start
      start = skip[j + 1]
    }
    strip.set(raw.subarray(start), w)
    bed.setIndex(new T.BufferAttribute(strip.subarray(0, w + raw.length - start), 1))
    return (specialRails[section] = bed)
  }
  const groveRoot = new T.Group()
  scene.add(groveRoot)
  const hill = grove(groveRoot, groveKit, low, surface)
  const soil = woodland(light, 'land'),
    tops = new T.Mesh(groveSkyline(), woodland(light, 'ridge'))
  tops.renderOrder = 6
  const dome = julySky(light)
  dome.layers.enable(2)
  scene.add(dome)

  // Build alternate beds only on entry to their sector.
  const chunks: (Chunk & { slot: number; q: number; plain: boolean })[] = []
  const cells = cellCuller()
  const slots: {
    id: number
    land: (g: T.BufferGeometry) => void
    rail: (g: T.BufferGeometry) => void
    ridge: (on: boolean) => void
  }[] = []
  const culler = makeCuller()
  const stream = new T.Group()
  stream.position.copy(center)
  scene.add(stream)
  for (let id = -1; id <= 1; id++) {
    const container = new T.Group()
    container.rotation.y = (-id * tau) / sectors
    const content = new T.Group()
    content.position.copy(center).negate()
    container.add(content)
    const floor = new T.Mesh(land, soil),
      bed = new T.Mesh(rail, railMat),
      mountains = tops.clone()
    content.add(mountains, floor, bed)
    slots.push({
      id,
      land: cells.mesh(floor, 12, 2),
      rail: cells.mesh(bed, 8, 0.1),
      ridge: ((pass: () => void) => (on: boolean) => {
        if (on) pass()
        else mountains.visible = false
      })(cells.mesh(mountains, 12, 2)),
    })
    stream.add(container)
    for (let q = 0; q < units.length; q++)
      for (const plain of [true, false]) {
        const u = (plain ? units : stripped)[q]
        const mid = u.mid.clone().sub(center).applyAxisAngle(up, container.rotation.y).add(center)
        let a = id ? u.near.clone() : u.near,
          b = id ? u.far.clone() : u.far
        a.traverse((o) => {
          if (o instanceof T.Mesh && o.material.name === 'leaf') o.renderOrder = 4
        })
        b.traverse((o) => {
          if (o instanceof T.Mesh && o.material.name === 'leaf') o.renderOrder = 5
        })
        const transition = { weight: 1 }
        for (const group of [a, b])
          group.traverse((o) => {
            if (!(o instanceof T.Mesh)) return
            o.onBeforeRender = (_r, _s, _c, _g, mat) => {
              const sh = mat as T.ShaderMaterial
              if (!sh.uniforms?.uCoverage) return
              const w = transition.weight
              sh.uniforms.uCoverage.value = group === a ? w : w === 0 ? 1 : w - 1
              sh.uniformsNeedUpdate = true
            }
            o.onAfterRender = (_r, _s, _c, _g, mat) => {
              const sh = mat as T.ShaderMaterial
              if (sh.uniforms?.uCoverage) {
                sh.uniforms.uCoverage.value = 1
                sh.uniformsNeedUpdate = true
              }
            }
          })
        content.add(a, b)
        chunks.push({ slot: id, q, plain, near: a, far: b, mid, transition })
      }
  }
  // Only two shared leaf materials need a cheaper fragment path. Keep
  // the full canopy, shadow projection and near branches on every tier.
  const leafMats = [foliage, strippedKit.foliage]
  let economy = false
  let lastSector = -1
  const approach = cutBed(land, 8, true)
  const show = (sector: number, _camera: T.Camera, level = low ? 0 : 2, branch = false) => {
    if ((level === 0) !== economy) {
      economy = level === 0
      for (const mat of leafMats) {
        if (economy) mat.defines.RAIL_ECO = 1
        else delete mat.defines.RAIL_ECO
        mat.needsUpdate = true
      }
    }
    // Move only the distant copy across the wrap. All geometry in the two
    // overlapping sectors retains the same absolute world transforms.
    if (sector !== lastSector) {
      stream.rotation.y = (-sector * tau) / sectors
      stream.updateWorldMatrix(true, true)
      stream.traverse((o) => {
        if (o !== stream) o.matrixAutoUpdate = false
      })
      lastSector = sector
    }
    culler.start(_camera)
    cells.start(_camera)
    const eye = _camera.getWorldPosition(V())
    hill(eye, _camera, level)
    const here = eye
      .sub(center)
      .applyAxisAngle(up, (sector * tau) / sectors)
      .add(center)
    for (let item of slots) {
      const sec = (item.id + sector + sectors) % sectors
      item.land(branch && sec === 8 ? approach : cut[sec - 6] || panorama[sec - 5] || slope[sec - 1] || land)
      item.ridge(sec < 5 || sec > 8)
      if (sec === 4 || sec === 6 || sec === 7) prepareLine(sec)
      item.rail(specialRails[sec] ?? ([1, 2, 8].includes(sec) ? poleAway : rail))
    }
    for (let c of chunks) {
      const sec = (sector + c.slot + sectors) % sectors
      const m = L * (sec + (c.q + 0.5) / 12)
      const active = districtSection(sec, c.q) || meadow(sec, c.q) || (m > 790 && m < 990)
      if ((branch && m > 972) || active === c.plain || (m > 796 && m < 856) || (m > 516 && m < 588)) {
        c.near.visible = c.far.visible = false
        continue
      }
      const dist = c.mid.distanceTo(here)
      const threshold = [8.6, 15.5, 24][level]
      const w = 1 - T.MathUtils.smoothstep(dist, threshold - 2.1, threshold + 2.1)
      c.transition!.weight = w
      c.near.visible = w > 0
      c.far.visible = w < 1 && dist < [45, 66, 87][level]
      if (c.near.visible) culler.run(c.near)
      if (c.far.visible) culler.run(c.far)
    }
  }
  return { show, surface, groveKit, stream, groveRoot }
}
