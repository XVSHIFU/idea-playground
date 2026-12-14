// Offline, light-space rasterization of the actual tree population including
// alpha tested leaves. Three independent depth ranges for in-canopy receivers.
import * as T from 'three'
import fs from 'node:fs'
import { radius, L, center, up, sectors, tau, V } from '../src/track'
import { planting } from '../src/forest'
import { heading } from '../src/frame'
const sun = V(2.18, 1, -0.95).applyAxisAngle(up, heading)
const { units, wood, foliage } = planting({} as any)
const mask = fs.readFileSync('/tmp/mask.raw')
const W = 24576,
  H = 240
const pixels = new Uint8Array(W * H * 3).fill(255)
function project(g: T.BufferGeometry, m: T.Matrix4, leaf: boolean) {
  const pos = g.attributes.position,
    uv = g.attributes.uv,
    idx = g.index!.array
  const p = new T.Vector3(),
    v = new Float32Array(pos.count * 3)
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i).applyMatrix4(m)
    const dx = radius - p.x + sun.x * (p.y - 3)
    const dz = -p.z + sun.z * (p.y - 3)
    const u = Math.atan2(dz, dx) / tau
    v[3 * i] = (u < 0 ? 1 + u : u) * W
    v[3 * i + 1] = ((radius - Math.hypot(dx, dz) + 16) / 32) * H
    v[3 * i + 2] = p.y
  }
  for (let j = 0; j < idx.length; j += 3) {
    const a = idx[j],
      b = idx[j + 1],
      c = idx[j + 2],
      x = v[a * 3],
      y = v[a * 3 + 1],
      bx = v[b * 3] + W * Math.round((x - v[b * 3]) / W),
      by = v[b * 3 + 1],
      cx = v[c * 3] + W * Math.round((x - v[c * 3]) / W),
      cy = v[c * 3 + 1]
    const across = (v[a * 3 + 2] + v[b * 3 + 2] + v[c * 3 + 2]) / 3
    if (across < 0.69) continue
    // Use the shortest branch across the atan seam.
    const det = (bx - x) * (cy - y) - (by - y) * (cx - x)
    if (Math.abs(det) < 0.0001) continue
    const x0 = Math.ceil(Math.min(x, bx, cx)),
      x1 = Math.max(x, bx, cx)
    const y0 = Math.max(0, Math.ceil(Math.min(y, by, cy))),
      y1 = Math.min(H - 1, Math.max(y, by, cy))
    const ax = uv.getX(a),
      ay = uv.getY(a)
    const end = across < 3.4 ? 0 : across < 6.35 ? 1 : 2
    for (let yy = y0; yy <= y1; yy++)
      for (let xx = x0; xx <= x1; xx++) {
        const f = ((xx - x) * (cy - y) - (yy - y) * (cx - x)) / det
        if (f < 0 || f > 1) continue
        const t = ((yy - y) * (bx - x) - (xx - x) * (by - y)) / det
        if (t < 0 || f + t > 1) continue
        if (leaf) {
          const u = ax * (1 - f - t) + uv.getX(b) * f + uv.getX(c) * t
          const v = ay * (1 - f - t) + uv.getY(b) * f + uv.getY(c) * t
          if (mask[Math.floor(2048 * v) * 2048 + Math.floor(2048 * u)] < 81) continue
        }
        const k = (((xx + W) % W) + W * yy) * 3
        for (let ch = 0; ch <= end; ch++) pixels[k + ch] = leaf ? pixels[k + ch] * 0.29 : 0
      }
  }
}
for (let i = 0; i < sectors; i++) {
  const base = new T.Matrix4().makeRotationY((-i * tau) / sectors)
  base.setPosition(center.clone().sub(center.clone().applyMatrix4(base)))
  for (let chunk of units) {
    chunk.near.traverse((m) => {
      if (!(m instanceof T.Mesh) || (m.material !== wood && m.material !== foliage)) return
      if (m instanceof T.InstancedMesh)
        for (let i = 0; i < m.count; i++) {
          const matrix = new T.Matrix4()
          m.getMatrixAt(i, matrix)
          project(m.geometry, matrix.premultiply(base), m.material === foliage)
        }
      else project(m.geometry, m.matrix.clone().premultiply(base), m.material === foliage)
    })
  }
}
fs.writeFileSync('/tmp/orbit.rgb', pixels)
