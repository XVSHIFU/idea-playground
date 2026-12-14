import { lounge } from './lodging'
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { bank } from './lakeside'
import { Kit, bench, roof, pi, type Paint } from './craft'
import { V, up, rng } from './track'
import { deck, railBenches, board, project, pieces, bankY, houses, water } from './lakeside'

function shelter(parent: T.Group, paint: Paint) {
  const k = new Kit(paint, parent)
  const b = k.block.bind(k)
  b('stone', -3.88, deck(0) - 1.5, 0, 4.82, 2.99, 25.2, 1, 0, -Math.atan(deck(1) - deck(0)))
  for (let z = -12; z <= 12; z++) {
    b('mortar', -3.81, deck(z) - 0.072, z, 4.64, 0.139, 0.994, 1, 0, 0.00664)
    b('gold', -2.031, deck(z) + 0.004, z, 0.204, 0.012, 0.995, 0.97, 0, 0.00664)
    b('chalk', -1.574, deck(z) + 0.002, z, 0.131, 0.017, 0.994, 1, 0, 0.00664)
    if (Math.abs(z) > 1 && (z < 0 || z > 7)) b('bark', -5.96, 1.27, z, 0.14, 2.91, 0.97, 0.9)
  }
  for (const d of [-1, 1]) {
    for (let j = 0; j < 22; j++)
      if (d < 0 || j > 10) b('cedar', -5.857, 0.57, d * (1.66 + j * 0.487), 0.102, 1.45, 0.48, 1.27)
    for (let z of [1.52, 3.11, 7.8, 12.1]) {
      b('bark', -5.74, 1.41, z * d, 0.19, 3.17, 0.18)
      if (z === 3.11) b('cedar', -4.85, 1.47, z * d, 0.218, 3.16, 0.218)
    }
    b('bark', -4, 2.58, d * 3.11, 4.36, 0.19, 0.157)
    if (d < 0) {
      b('bark', -6.94, 0.378, -1.58, 2.12, 0.94, 0.15)
      b('cedar', -6.94, 0.852, -1.58, 2.12, 0.076, 0.223)
      b('bark', -6.94, 2.374, -1.58, 2.12, 0.411, 0.15)
      for (const x of [-6.07, -7.96]) b('cedar', x, 1.496, -1.58, 0.081, 1.382, 0.127)
    }
    for (const y of [0.42, 0.94]) b('copper', -3.96, y, d * 12.42, 4.43, 0.05, 0.051)
    for (let x of [-2, -3.9, -5.91]) k.post('copper', x, 12.42 * d, -0.17, 1.16, 0.046)
    b('mizu', -5.725, 1.81, d * 9.36, 2.61, 1.04, 0.046, 0.938, pi / 2)
  }
  b('bark', -4.78, 2.719, 0, 0.244, 0.32, 24.9)
  b('bark', -2.4, 2.786, 0, 0.17, 0.21, 24.95)
  b('mizu', -4.714, 2.329, 0, 1.52, 0.593, 0.077, 0.971, pi / 2)
  b('mizu', -8.53, 2.24, 0, 1.93, 0.748, 0.067, 1, -pi / 2)
  b('cedar', -8.41, 2.72, 0, 0.219, 0.25, 5.48)
  for (let s of [-1, 1]) {
    b('cedar', -8.41, 1.26, 1.69 * s, 0.22, 2.78, 0.22)
    b('stone', -8.41, 0.23, 1.69 * s, 0.29, 0.74, 0.29)
    b('bark', -8.41, 1.34, 2.15 * s, 0.14, 2.42, 0.811)
  }
  for (let z of [-10, -5, 0, 5, 10]) b('paper', -3.53, 2.61, z, 0.14, 0.08, 1.38)
  roof(k, -4.17, 2.78, 0, 4.34, 25.46, 0.77, false)
  roof(k, -7.41, 2.673, 0, 3.58, 5.47, 0.82)
  b('brass', -5.78, 1.53, 4.74, 0.18, 1.38, 1.096)
  b('mizuBoard', -5.671, 1.53, 4.74, 0.859, 1.213, 0.04, 1.39, pi / 2)
  b('journeyPrint', -5.745, 1.65, -3.94, 0.868, 1.214, 0.033, 1.15, pi / 2)
  const glass = new T.Mesh(
    new T.PlaneGeometry(0.975, 1.29),
    new T.MeshStandardMaterial({
      roughness: 0.07,
      metalness: 0.43,
      transparent: true,
      opacity: 0.113,
      depthWrite: false,
    }),
  )
  glass.position.set(-5.637, 1.54, 4.74)
  glass.rotation.y = pi / 2
  parent.add(glass)
  // City bicycle, rear rack, chainstay and spokes.
  const tyre = new T.TorusGeometry(0.321, 0.021, 6, 39)
  const q = new T.Quaternion().setFromAxisAngle(up, pi / 2)
  const a = V(-7.14, 0.32, -2.18),
    c = V(-7.14, 0.32, -3.22),
    hub = V(-7.14, 0.267, -2.68)
  for (const p of [a, c]) {
    k.part('ink', tyre, p, V(1, 1, 1), q)
    for (let i = 0; i < 12; i++)
      k.beam(
        'steel',
        p,
        p.clone().add(V(0, 0.309 * Math.cos((i * pi) / 6), 0.309 * Math.sin((i * pi) / 6))),
        0.004,
      )
    k.beam('copper', p, hub, 0.017)
  }
  const saddle = V(a.x, 0.86, -2.59),
    fork = V(a.x, 0.91, -3.104)
  for (const p of [a, hub]) k.beam('copper', p, saddle, 0.021)
  for (const p of [c, hub, saddle]) k.beam('copper', p, fork, 0.023)
  k.beam('steel', fork.clone().add(V(0.225, 0, 0)), fork.clone().add(V(-0.225, 0, 0)), 0.022)
  b('bark', a.x, 0.89, -2.59, 0.14, 0.052, 0.24, 1, 0, 0, 0, true)
  b('steel', a.x, 0.696, a.z, 0.169, 0.021, 0.41)
  k.finish()
}

function hamlet(parent: T.Group, paint: Paint) {
  const r = rng(546174)
  const groups: T.Group[] = []
  for (const [i, [x, z, w, d, angle]] of houses.entries()) {
    const y = bankY(x, z) + 0.39,
      k = new Kit(paint, parent, x, y, z, angle),
      b = k.block.bind(k)
    const h = [3.51, 4.36, 3.74, 4.77, 3.64, 3.04][i],
      tint = r(0.76, 1.14)
    b('slate', 0, -1.28, 0, w + 0.09, 2.71, d + 0.13, 0.773)
    b('chalk', 0, h * 0.5, 0, w, h, d, tint)
    roof(k, 0, h + 0.039, 0, w + 1.29, d + 1.28, r(1.1, 1.73), i % 3 !== 2)
    for (const side of [-1, 1]) {
      const x = (w * 0.5 + 0.063) * side
      b('bark', x, 0.405, 0, 0.116, 0.68, d)
      for (let j = -1; j <= 1; j++) {
        b('pane', x, 1.57, d * j * 0.286, 0.128, 1.64, d * 0.261, 0.743)
        for (let v = 0; v <= 6; v++)
          b(
            'cedar',
            x + side * 0.069,
            1.57,
            d * j * 0.286 + (v - 3) * d * 0.042,
            0.052,
            1.69,
            v % 3 ? 0.021 : 0.058,
            1.5,
          )
      }
      for (let az of [0.77, 1.35, 2.37, 2.69, h - 0.27])
        b('bark', x + side * 0.067, az, 0, 0.103, 0.097, d + 0.17)
      for (let j = -2; j <= 2; j++)
        b('cedar', x + side * 0.042, h * 0.48, j * d * 0.245, 0.151, h * 0.971, 0.142)
      b('roof', x + side * 0.347, 2.61, 0, 0.97, 0.098, d + 0.59, 0.95, 0, 0, -side * 0.22)
      b('cedar', 0, 1.022, side * d * 0.5, w + 0.14, 1.89, 0.11, 0.89)
      b('bark', 0, 2.107, side * d * 0.5, w + 0.22, 0.18, 0.21)
      for (let u of [-1, 1]) {
        b('bark', u * w * 0.482, h * 0.48, side * d * 0.5, 0.17, h * 0.971, 0.17)
        b('pane', u * w * 0.271, 1.58, side * (d * 0.5 + 0.06), w * 0.282, 1.38, 0.065)
        for (let j = -3; j <= 3; j++)
          b('cedar', u * w * 0.271 + j * w * 0.044, 1.59, side * (d * 0.5 + 0.13), 0.052, 1.47, 0.08)
      }
      k.post('copper', x + side * 0.13, (d * 0.5 + 0.66) * side, -0.54, h + 0.53, 0.049)
      for (let j = 0; j < 20; j++)
        k.post('copper', x + side * 0.13, (d * 0.5 + 0.66) * side, 0.15 * j, 0.069, 0.064)
      for (let j = 0; j < 4; j++) {
        if (i === 1 && side === -1) continue
        const p = V(x + side * 0.69, -0.11, j * 0.53 - 0.73)
        k.beam('vermilion', p.clone().add(V(0, 0.32, 0)), p, 0.197, 0.55, 1)
        for (let n = 0; n < 8; n++)
          k.beam(
            'leaf',
            p.clone().add(V(0, 0.28, 0)),
            p.clone().add(V(0.167 * Math.sin(n * 2.41), r(0.51, 0.81), 0.184 * Math.cos(n * 2.41))),
            0.097,
            1.13,
            1,
          )
      }
      for (let j = -1; j <= 1; j++) b('mortar', 0, 1 + j * 0.36, side * d * 0.5, w * 0.172, 0.25, 0.16, 0.55)
      b('cedar', x + side * 0.46, -0.11, 0, 0.86, 0.177, d * 0.777, 0.81)
    }
    groups.push(k.finish())
  }
  return groups
}

export function minato(parent: T.Group, paint: Paint) {
  const shelterGroup = new T.Group()
  parent.add(shelterGroup)
  shelter(shelterGroup, paint)
  lounge(shelterGroup, paint)
  const blocks = hamlet(parent, paint)
  const k = new Kit(paint, parent),
    b = k.block.bind(k),
    r = rng(2417)
  // Miter the sloped return walk. Vertical end planes share both vertices
  // even at a bend, so projecting to the walk does not create a false step.
  const cross = bank.map((p, i) => {
    const normal = (a: T.Vector3, b: T.Vector3) => b.clone().sub(a).setY(0).normalize().cross(up).negate()
    const n = i ? normal(bank[i - 1], p) : normal(p, bank[1])
    const m = i + 1 < bank.length ? normal(p, bank[i + 1]) : n
    return n
      .clone()
      .add(m)
      .multiplyScalar(1.42 / (1 + n.dot(m)))
  })
  const paving = bank.slice(1).map((_, i) => {
    const g = new T.BoxGeometry(),
      v = g.attributes.position
    for (let j = 0; j < v.count; j++) {
      const h = i + Number(v.getZ(j) > 0.0),
        side = Math.sign(v.getX(j))
      const p = bank[h].clone().addScaledVector(cross[h], side)
      v.setXYZ(j, p.x, p.y + (v.getY(j) - 0.5) * 0.31 - 0.006, p.z)
    }
    g.computeVertexNormals()
    return g
  })
  k.part('slate', mergeGeometries(paving), V(), V(1, 1, 1))
  for (const { a, b: end, x: dx, z: dz, j, r: w } of pieces) {
    const yaw = Math.atan2(dx, dz),
      pitch = -Math.atan2(end.y - a.y, Math.hypot(dx, dz)),
      d = a.distanceTo(end),
      c = a.clone().lerp(end, 0.5)
    if (j === 1 || j === 3) {
      const n = Math.ceil(d / 0.201)
      for (let i = 0; i < n; i++) {
        const p = a.clone().lerp(end, (i + 0.5) / n)
        b('cedar', p.x, p.y - 0.064, p.z, w * 2 + r(-0.02, 0.016), 0.128, d / n - 0.006, r(0.99, 1.74), yaw)
        if (i % 3 === 0)
          for (const s of [-1, 1])
            k.post(
              'copper',
              p.x + s * (w - 0.16) * Math.cos(yaw),
              p.z - s * (w - 0.16) * Math.sin(yaw),
              p.y - 0.012,
              0.013,
              0.012,
            )
      }
      for (const s of [-1, 1]) {
        const offset = V(s * (w - 0.108), 0, 0).applyAxisAngle(up, yaw)
        const corner = a.clone().add(offset),
          tip = end.clone().add(offset)
        for (let t = 0; t <= 6; t++) {
          const u = corner.clone().lerp(tip, t / 6)
          const top = j === 1 ? 0.92 : t === 6 ? 0.22 : 0.35
          k.post('bark', u.x, u.z, water - 1.71, u.y - water + 1.71 + top, 0.088, 1.28)
          k.post('copper', u.x, u.z, u.y + top - 0.066, 0.076, 0.099)
        }
        const rail = (h: number, rad: number, from = 0, to = 1) =>
          k.beam(
            'cedar',
            corner
              .clone()
              .lerp(tip, from)
              .add(V(0, h, 0)),
            corner
              .clone()
              .lerp(tip, to)
              .add(V(0, h, 0)),
            rad,
            1.34,
            3,
          )
        rail(-0.195, 0.178)
        if (j === 1) {
          rail(0.846, 0.11)
          rail(0.45, 0.061)
          rail(0.19, 0.061)
        } else {
          rail(0.092, 0.114)
          rail(0.271, 0.063, 0, 4 / 6)
        }
      }
      continue
    }
    const mat = j === 2 ? 'dust' : j === 4 ? 'slate' : 'mortar'
    if (j !== 4) b(mat, c.x, c.y - 0.156, c.z, 2 * w, 0.31, d + 0.058, j === 0 ? 0.463 : 0.809, yaw, pitch)
    if (j !== 4)
      for (const endP of [a, end]) {
        k.beam(mat, endP.clone().add(V(0, -0.32, 0)), endP.clone().add(V(0, -0.005, 0)), w, 0.86, 2)
      }
    for (const side of [-1, 1]) {
      const dir = V(side * (w - 0.081), 0, 0).applyAxisAngle(up, yaw)
      b('stone', c.x + dir.x, c.y - 0.061, c.z + dir.z, 0.17, 0.151, d, 1.31, yaw, pitch)
      if (!j) b('ink', c.x + dir.x * 0.912, c.y - 0.004, c.z + dir.z * 0.912, 0.066, 0.016, d, 0.67, yaw, pitch)
      if ((j === 0 && c.z > 8 && c.z < 56) || (j === 4 && c.z < 40) || (j === 2 && side === 1 && c.x < -9)) {
        const n = Math.ceil(d / 0.69),
          len = d / n
        for (let i = 0; i < n; i++) {
          const p = a
            .clone()
            .lerp(end, (i + 0.5) / n)
            .addScaledVector(dir, 1.21)
          const rise = j === 2 ? 0.265 : 0.456
          b('slate', p.x, p.y + rise - 0.43, p.z, 0.427, 0.834, len - 0.012, r(0.69, 1.25), yaw, pitch)
          b('stone', p.x, p.y + rise, p.z, 0.445, 0.068, len - 0.014, 1.12, yaw, pitch)
        }
      }
    }
  }
  for (const [x, z, angle, s] of [
    [-13, 3.8, 1.32, 1],
    [-9, 59.85, -0.4, 1],
    [-30.21, 82.21, pi, 1],
    [-32, 39, pi * 0.4, 0],
  ]) {
    const h = project(x, z).y
    k.post('bark', x, z, h - 1, 2.47, 0.074)
    b(s ? 'lakeWay' : 'lakeHome', x, h + 1.31, z, 1.26, 0.31, 0.071, 1, angle)
  }
  for (const [i, t] of railBenches.entries()) {
    const y = i === 0 ? -0.032 : i > 1 ? project(t.x, t.z).y : deck(t.z)
    const seat = new Kit(paint, parent, t.x, y, t.z, t.yaw + pi / 2)
    bench(seat, 0, 0, 0)
    seat.finish()
    if (i === 2) b('stone', t.x, y - 0.33, t.z, 2.47, 0.628, 2.51, 0.94, t.yaw)
  }
  k.finish()
  return (p: T.Vector3) => {
    shelterGroup.visible = p.distanceToSquared(V()) < 127 ** 2
    for (const g of blocks) g.visible = g.position.distanceToSquared(p) < 146 ** 2
  }
}
