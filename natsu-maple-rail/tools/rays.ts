import { survey } from '../src/survey'
import { modifyLand } from '../src/district'
import { terrain } from '../src/forest'
// Offline, light-space rasterization of the actual tree population including
// alpha tested leaves. Three independent depth ranges for in-canopy receivers.
import * as T from 'three'
import fs from 'node:fs'
import { center, up, tau, sectors } from '../src/track'
import { toSite } from '../src/frame'
import { trees } from '../src/grove'
import { planting } from '../src/forest'
const { units, wood, foliage, blueprints } = planting({} as any, true)
const [land] = terrain()
const surface = survey([1, 2].map((s) => modifyLand(land.clone(), s)))
const mask = fs.readFileSync('/tmp/mask.raw')
const W = 2048,
  H = 4096
const pixels = new Uint8Array(W * H * 3).fill(255)
function project(g: T.BufferGeometry, m: T.Matrix4, leaf: boolean) {
  const pos = g.attributes.position,
    uv = g.attributes.uv,
    idx = g.index!.array
  const p = new T.Vector3(),
    v = new Float32Array(pos.count * 3)
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i).applyMatrix4(m)
    const a = toSite(p)
    v[3 * i] = ((a.x - 2.18 * a.y + 62) * W) / 96
    v[3 * i + 1] = ((a.z + 0.95 * a.y + 36) * H) / 192
    v[3 * i + 2] = a.y
  }
  for (let j = 0; j < idx.length; j += 3) {
    const a = idx[j],
      b = idx[j + 1],
      c = idx[j + 2],
      x = v[a * 3],
      y = v[a * 3 + 1],
      bx = v[b * 3],
      by = v[b * 3 + 1],
      cx = v[c * 3],
      cy = v[c * 3 + 1]
    const across = (v[a * 3 + 2] + v[b * 3 + 2] + v[c * 3 + 2]) / 3
    if (across < 0.66) continue
    const det = (bx - x) * (cy - y) - (by - y) * (cx - x)
    if (Math.abs(det) < 0.0001) continue
    const x0 = Math.max(0, Math.ceil(Math.min(x, bx, cx))),
      x1 = Math.min(W - 1, Math.max(x, bx, cx))
    const y0 = Math.max(0, Math.ceil(Math.min(y, by, cy))),
      y1 = Math.min(H - 1, Math.max(y, by, cy))
    const ax = uv.getX(a),
      ay = uv.getY(a)
    const end = across < 3.61 ? 0 : across < 6.77 ? 1 : 2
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
        const k = ((xx & (W - 1)) + W * yy) * 3
        for (let ch = 0; ch <= end; ch++) pixels[k + ch] = leaf ? pixels[k + ch] * 0.32 : 0
      }
  }
}
for (const sec of [1, 2]) {
  const base = new T.Matrix4().makeRotationY((-sec * tau) / sectors)
  base.setPosition(center.clone().sub(center.clone().applyMatrix4(base)))
  for (let chunk of units)
    chunk.near.traverse((m) => {
      if (!(m instanceof T.Mesh) || (m.material !== wood && m.material !== foliage)) return
      if (m instanceof T.InstancedMesh) {
        for (let i = 0; i < m.count; i++) {
          const matrix = new T.Matrix4()
          m.getMatrixAt(i, matrix)
          project(m.geometry, matrix.premultiply(base), m.material === foliage)
        }
      } else project(m.geometry, base, m.material === foliage)
    })
}
for (const [k, group] of trees(surface).entries()) {
  if (k > 4) break
  for (const item of group) for (const [i, g] of blueprints[0][k].entries()) project(g, item.m, i === 1)
}
fs.writeFileSync('/tmp/hill.rgb', pixels)
