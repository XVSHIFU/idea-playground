import * as T from 'three'
import { V, rng, up, tau } from './track'
import { Kit, type Paint } from './craft'

// Small garden at the platform edge. Each floret has four cupped sepals.
// A single mesh for the blade, another for the flowers, shared across beds.
function sprig(petal: boolean) {
  const pos: number[] = [],
    uv: number[] = [],
    idx: number[] = []
  const n = petal ? 3 : 9
  for (let k = 0; k < (petal ? 4 : 1); k++) {
    const angle = (k * Math.PI) / 2
    for (let i = 0; i <= n; i++) {
      const t = i / n
      const width =
        Math.pow(Math.sin(t * Math.PI), petal ? 0.58 : 0.91) * (petal ? 0.45 : 0.345) * (i % 2 ? 1 : 0.95)
      for (let s = -1; s <= 1; s++) {
        const y = petal
          ? t * t * 0.25 - Math.abs(s) * 0.083
          : Math.sin(t * Math.PI) * 0.18 - t * 0.28 + Math.abs(s) * 0.064
        const a = V(s * width, y, t).applyAxisAngle(up, angle)
        const j = pos.length / 3
        pos.push(...a.toArray())
        uv.push(s * 0.5 + 0.5, t)
        if (i && s > -1) idx.push(j - 4, j - 1, j, j - 4, j, j - 3)
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  return geo
}
export function ajisai(root: T.Group, paint: Paint) {
  const blade = sprig(false),
    floret = sprig(true),
    r = rng(190733)
  const beds: T.Group[] = []
  for (const z of [-11.74, 8.9, -7.46]) {
    const k = new Kit(paint, root, -5.68, 0, z)
    k.block('slate', 0, 0.056, 0, 0.494, 0.112, 1.417, 0.74, 0, 0, 0, true)
    k.block('dust', 0, 0.113, 0, 0.461, 0.016, 1.36, 0.38)
    for (let j = 0; j < 14; j++) {
      const stem = V(r(-0.09, 0.09), 0.113, r(-0.54, 0.54))
      const tip = V(r(-0.088, 0.142), r(0.43, 0.875), stem.z + r(-0.097, 0.097))
      k.beam('leaf', stem, tip, 0.007, 0.48, 1)
      let phase = r(0, tau)
      for (let h = 0; h < 7; h++) {
        const t = 0.14 + h * 0.119
        phase += 2.373
        const l = r(0.13, 0.255)
        const dir = new T.Quaternion().setFromEuler(new T.Euler(r(-0.51, 0.45), phase, r(-0.43, 0.43), 'YXZ'))
        k.part('leaf', blade, stem.clone().lerp(tip, t), V(l, l, l), dir, r(0.37, 0.985))
      }
      if (j % 4 === 0) continue
      const scale = r(0.081, 0.131)
      const blue = r(0.25, 0.48)
      for (let n = 0; n < 38; n++) {
        const y = (n + 0.32) / 38,
          a = phase + n * 2.4,
          f = Math.sqrt(1 - y * y)
        const axis = V(f * Math.sin(a), y, f * Math.cos(a))
        const q = new T.Quaternion().setFromUnitVectors(up, axis)
        q.multiply(new T.Quaternion().setFromAxisAngle(up, r(0, tau)))
        const rad = scale * r(0.252, 0.391)
        const center = tip.clone().addScaledVector(axis, scale * r(0.81, 0.96))
        k.part('white', floret, center, V(rad, rad, rad), q)
        k.batches
          .get('white_' + floret.id)!
          .items.at(-1)![1]
          .setRGB(blue, r(0.38, 0.65), r(0.75, 1.06))
      }
    }
    beds.push(k.finish(false))
  }
  return beds
}
