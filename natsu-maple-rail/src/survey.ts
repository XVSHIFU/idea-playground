import * as T from 'three'
import { V, up, center, tau, sectors } from './track'
import { toSite } from './frame'

export type Surface = (x: number, z: number) => number | undefined

// Heights from the *drawn triangles*, including curved track, seams, and
// feathering into the neighbouring slope. Used at construction, never per frame.
export function survey(slopes: T.BufferGeometry[]): Surface {
  type Face = { a: T.Vector3; b: T.Vector3; c: T.Vector3; inv: number }
  const bins = new Map<number, Face[]>()
  const cell = (x: number) => Math.floor(x * 0.5)
  slopes.forEach((g, index) => {
    const attr = g.attributes.position,
      uv = g.attributes.uv
    const p: T.Vector3[] = []
    for (let i = 0; i < attr.count; i++) {
      if (uv.getX(i) < -55 || uv.getX(i) > 1) continue
      p[i] = toSite(
        V()
          .fromBufferAttribute(attr, i)
          .sub(center)
          .applyAxisAngle(up, (-(index + 1) * tau) / sectors)
          .add(center),
      )
    }
    const tri = g.index!.array
    for (let j = 0; j < tri.length; j += 3) {
      const a = p[tri[j]],
        b = p[tri[j + 1]],
        c = p[tri[j + 2]]
      if (!a || !b || !c) continue
      const det = (b.x - a.x) * (c.z - a.z) - (b.z - a.z) * (c.x - a.x)
      if (Math.abs(det) < 1e-9) continue
      const f = { a, b, c, inv: 1 / det }
      for (let x = cell(Math.min(a.x, b.x, c.x)); x <= cell(Math.max(a.x, b.x, c.x)); x++)
        for (let z = cell(Math.min(a.z, b.z, c.z)); z <= cell(Math.max(a.z, b.z, c.z)); z++) {
          const key = x + 1024 * z
          let bucket = bins.get(key)
          if (!bucket) bins.set(key, (bucket = []))
          bucket.push(f)
        }
    }
  })
  return (x, z) => {
    const bucket = bins.get(cell(x) + 1024 * cell(z))
    if (!bucket) return
    let height: number | undefined
    for (const { a, b, c, inv } of bucket) {
      const u = ((x - a.x) * (c.z - a.z) - (z - a.z) * (c.x - a.x)) * inv
      if (u < -1e-6 || u > 1.000001) continue
      const v = ((z - a.z) * (b.x - a.x) - (x - a.x) * (b.z - a.z)) * inv
      if (v < -1e-6 || u + v > 1.000001) continue
      height = Math.max(height ?? -Infinity, a.y * (1 - u - v) + b.y * u + c.y * v)
    }
    return height
  }
}
