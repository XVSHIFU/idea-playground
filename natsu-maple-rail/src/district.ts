import { bank, proj, entry, run, top, rise, tread } from './path'
import * as T from 'three'
import { V, center, up, tau, sectors, L } from './track'
import { toSite, stop, platform } from './site'
export const districtSection = (sec: number, q: number) => (sec === 2 && q < 6) || (sec === 1 && q >= 2)
export function modifyLand(g: T.BufferGeometry, sec: number) {
  const attr = g.attributes.position,
    uv = g.attributes.uv
  for (let i = 0; i < attr.count; i++) {
    const d = -uv.getX(i),
      s = sec * L + uv.getY(i)
    if (s < 134 || s > 307 || d < 1.98 || d > 38) continue
    const pt = V()
      .fromBufferAttribute(attr, i)
      .sub(center)
      .applyAxisAngle(up, (-sec * tau) / sectors)
      .add(center)
    const a = toSite(pt)
    const w =
      T.MathUtils.smoothstep(s, 134, 149) *
      (1 - T.MathUtils.smoothstep(s, 288, 302)) *
      T.MathUtils.smoothstep(d, 2, 4) *
      (1 - T.MathUtils.smoothstep(d, 30, 38))
    const y = stop.p.y + bank(a.x, a.z, d)
    let surface = T.MathUtils.lerp(pt.y, y, w) - stop.p.y
    // Excavate the triangle support around slabs, not only their centre
    // lines. The road cut otherwise spills back above the flat entrance.
    if (a.x > -13.1 && a.x < -2.3 && a.z > -13.2 && a.z < 13.2)
      surface = Math.min(surface, platform(a.z) - 0.23)
    const { u, d: runAt } = proj(a.x, a.z)
    if (Math.abs(u) < 8.35 && runAt > run - 1.45 && runAt < run + 11.58)
      surface = Math.min(surface, entry.y + top - 0.172)
    if (Math.abs(u) < 4.06 && runAt > -5.93 && runAt < run + 0.9)
      surface = Math.min(surface, entry.y - 0.21 + (Math.max(0, runAt) * rise) / tread)
    attr.setY(i, stop.p.y + surface)
  }
  g.computeVertexNormals()
  return g
}
