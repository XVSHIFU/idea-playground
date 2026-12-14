import type { Surface } from './survey'
import * as T from 'three'
import { V, rng, up, tau } from './track'
import { Kit, type Paint, pi, bench } from './craft'
import { flagstones } from './jinja'
import { length, section, park, rest, sh, run, bank, nearest } from './path'
import { toWorld } from './frame'
const stones = flagstones()
const shard = new T.IcosahedronGeometry(1, 0)
const ball = new T.IcosahedronGeometry(1, 2)
const points = ball.attributes.position
for (let i = 0; i < points.count; i++) {
  const x = points.getX(i),
    y = points.getY(i),
    z = points.getZ(i)
  const v = 1 + 0.14 * Math.sin(6 * x - 2 * y + 3 * z) + 0.073 * Math.cos(9 * z - 4 * x)
  points.setXYZ(i, x * v + 0.15 * y, Math.min(0.69 + 0.14 * x, y * v), z * v)
}
ball.computeVertexNormals()
const r = rng(1239)
function fern() {
  const xyz: number[] = [],
    uv: number[] = [],
    idx: number[] = []
  for (let j = 0; j < 7; j++) {
    const angle = j * 2.375,
      l = r(0.32, 0.71),
      h = r(0.21, 0.58),
      p = V(Math.cos(angle), 0, Math.sin(angle)),
      q = p.clone().cross(up)
    const at = (t: number) =>
      p
        .clone()
        .multiplyScalar(l * t)
        .addScaledVector(up, h * (t * 2.301 - 1.51 * t * t))
    const leaf = (a: T.Vector3, b: T.Vector3, dir: T.Vector3, w: number) => {
      const k = xyz.length / 3
      for (const v of [
        a,
        a.clone().lerp(b, 0.41).addScaledVector(dir, w),
        a.clone().lerp(b, 0.47).addScaledVector(dir, -w),
        b,
      ])
        xyz.push(...v.toArray())
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2)
      uv.push(0, 0, 1, 0, 0, 1, 1, 1)
    }
    for (let i = 0; i < 13; i++) {
      const t = i / 13
      leaf(at(t), at(t + 0.079), q, 0.006)
      if (i < 2) continue
      for (let s of [-1, 1])
        leaf(
          at(t),
          at(t + 0.112)
            .addScaledVector(q, s * 0.213 * Math.sin(t * Math.PI) ** 0.72)
            .addScaledVector(up, 0.025),
          p,
          0.018,
        )
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}
const frond = fern()
function leafGroup(k: Kit, a: T.Vector3, size = 1) {
  k.part(
    'leaf',
    frond,
    a,
    V(size, size, size),
    new T.Quaternion().setFromAxisAngle(up, r(0, tau)),
    r(0.685, 1.29),
  )
}
function marker(k: Kit, p: T.Vector3, angle: number, sign: string) {
  k.post('bark', p.x, p.z, p.y - 0.27, 2.358, 0.08)
  k.block('cedar', p.x, p.y + 1.642, p.z, 1.784, 0.469, 0.148, 1, angle)
  const v = p.clone().addScaledVector(V(Math.sin(angle), 0, Math.cos(angle)), 0.083)
  k.block(sign, v.x, v.y + 1.642, v.z, 1.732, 0.426, 0.024, 0.853, angle)
}
export function trail(parent: T.Group, paint: Paint, surface: Surface) {
  const groups: { p: T.Vector3; far: T.Group; near: T.Group }[] = []
  const add = (p: T.Vector3) => {
    const base = new Kit(paint, parent),
      detail = new Kit(paint, parent)
    groups.push({ p: toWorld(p), far: base.root, near: detail.root })
    return [base, detail]
  }
  const seat = (p: T.Vector3, depth = 0) => {
    p.y = (surface(p.x, p.z) ?? p.y) - depth
    return p
  }
  const portal = new Kit(paint, parent)
  marker(portal, seat(V(-17.1, 0, -0.652)), 1.761, 'way')
  marker(portal, seat(section(79.3).side(-1.876)), section(79.3).yaw, 'returnSign')
  const spot = new Kit(paint, parent, park.x, park.y, park.z, rest.yaw)
  bench(spot, 0, 0, 0)
  spot.block('stone', 0, -0.28, 0, 1.01, 0.565, 2.718)
  spot.finish()
  for (let i = 0; i < 9; i++) {
    const a0 = (i * length) / 9,
      a1 = ((i + 1) * length) / 9
    const [k, d] = add(section((a0 + a1) / 2).p)
    const base = new T.BufferGeometry(),
      v: number[] = [],
      idx: number[] = [],
      uv: number[] = []
    for (let j = 0; j <= 24; j++) {
      const a = a0 + ((a1 - a0) * j) / 24,
        pt = section(a)
      for (const u of [-2.36, -1.451, -1.13, 0, 1.13, 1.451, 2.36]) {
        const p = pt.side(u)
        p.y -= Math.abs(u) > 2 ? 0.274 : 0.021
        const n = v.length / 3
        v.push(...p.toArray())
        uv.push(a * 0.31, u * 0.41)
        if (j && u !== -2.36) idx.push(n - 8, n - 1, n, n - 8, n, n - 7)
      }
    }
    base.setAttribute('position', new T.Float32BufferAttribute(v, 3))
    base.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    base.setIndex(idx)
    base.computeVertexNormals()
    const soil = new T.Mesh(base, paint('dust'))
    soil.receiveShadow = true
    k.root.add(soil)
    for (let j = 0; j < 15; j++) {
      const a = a0 + ((a1 - a0) * (j + 0.5)) / 15,
        pt = section(a)
      for (let side of [-1, 1]) {
        const p = pt.side(side * r(0.462, 0.521))
        p.y -= 0.105
        k.part(
          r() < 0.56 ? 'slate' : 'stone',
          stones[Math.floor(r(0, 9))],
          p,
          V(r(0.867, 0.996), r(0.203, 0.228), r(0.587, 0.706)),
          new T.Quaternion().setFromAxisAngle(up, pt.yaw + r(-0.11, 0.12)),
          r(0.792, 1.138),
        )
        const lateral = r(1.84, 2.19)
        const q = pt.side(side * lateral)
        q.y =
          Math.max(surface(q.x, q.z) ?? q.y, q.y - 0.021 - (0.274 * (lateral - 1.451)) / 0.909) -
          r(0.062, 0.135)
        k.part(
          j % 3 ? 'moss' : 'slate',
          ball,
          q,
          V(r(0.191, 0.391), r(0.165, 0.54), r(0.248, 0.563)),
          new T.Quaternion().setFromAxisAngle(up, pt.yaw + 0.16 * Math.cos(a)),
          r(0.618, 1.123),
        )
        if (j % 2) {
          const foot = pt.side(side * r(1.619, 1.91))
          foot.y = Math.max(surface(foot.x, foot.z) ?? foot.y, foot.y - 0.142) - 0.034
          leafGroup(d, foot, r(0.618, 1.24))
        }
        if (((side === -1 && i < 4) || (side === 1 && i > 5)) && j % 3 === 0) {
          const a1 = pt.side(side * 1.559)
          k.post('bark', a1.x, a1.z, a1.y - 0.32, 1.334, 0.062)
          const end = section(a + ((length / 9) * 3) / 15).side(side * 1.559)
          for (const h of [0.576, 0.92])
            k.beam(
              'cedar',
              a1.clone().addScaledVector(up, h),
              end.clone().addScaledVector(up, h),
              0.088,
              1.23,
              3,
            )
        }
        for (let n = 0; n < 7; n++) {
          const v = section(a + r(-0.31, 0.31)).side(side * r(0.41, 1.515))
          v.y -= r(0.014, 0.023)
          d.part(
            n % 4 === 0 ? 'moss' : n % 2 ? 'dust' : 'slate',
            shard,
            v,
            V(r(0.018, 0.055), 0.009, r(0.012, 0.034)),
            new T.Quaternion().setFromAxisAngle(up, r(0, 6)),
            r(0.54, 1.381),
          )
        }
        // Exposed roots are grown from planted trunks in roots.ts.
        r() // retain the planting seed for the next paving bay
      }
    }
    k.finish()
    d.finish(false)
  }
  const [k, d] = add(sh(0, 6))
  for (let h = 0; h < 105; h++) {
    const v = r(-1.5, run),
      s = h % 2 ? 1 : -1,
      p = sh(s * r(2.36, 3.65), v)
    p.y = (surface(p.x, p.z) ?? bank(p.x, p.z, 16)) - 0.041
    leafGroup(d, p, r(0.62, 1.186))
    p.y -= 0.217
    k.part(
      h % 4 ? 'moss' : 'stone',
      ball,
      p,
      V(r(0.198, 0.54), r(0.287, 0.579), r(0.317, 0.51)),
      undefined,
      r(0.52, 1.091),
    )
  }
  for (let i = 0; i < 3; i++) {
    const a = sh(-2.42, -2.73 + i * 0.254)
    a.y += 0.152 * i
    k.part('stone', stones[i], a, V(0.186, 0.532, 0.29))
  }
  k.finish()
  d.finish(false)
  portal.finish()
  return (p: T.Vector3) => {
    for (const g of groups) {
      const dist = p.distanceTo(g.p)
      g.far.visible = dist < 66
      g.near.visible = dist < 22
    }
    portal.root.visible = p.distanceTo(groups[4].p) < 114
    spot.root.visible = p.distanceTo(groups[4].p) < 65
  }
}
