import * as T from 'three'
import { V, up, rng, tau } from './track'
import { toSite, toWorld } from './frame'
import { nearest, proj, run } from './path'
import type { Surface } from './survey'

// The ground beneath two trees of the same species need not be parallel.
// Lay the exposed flares separately and bury their tapered ends in the slope.
export function rootFans(
  scene: T.Object3D,
  groups: { p: T.Vector3; m: T.Matrix4 }[][],
  wood: T.Material,
  surface: Surface,
) {
  const random = rng(12879)
  type Patch = { xyz: number[]; norm: number[]; tint: number[]; uv: number[]; tri: number[] }
  const patches = new Map<number, Patch>()
  for (let k = 0; k < 4; k++)
    for (const item of groups[k]) {
      const origin = toSite(item.p)
      const { x, z } = origin
      const { u, d } = proj(x, z)
      if (
        nearest(x, z).distance > 8.3 &&
        !(Math.abs(u) < 12 && d > -7 && d < run + 14) &&
        !(Math.abs(z) < 17 && x > -17)
      )
        continue
      const key = Math.floor(x / 9) + Math.floor(z / 9) * 100
      let patch = patches.get(key)
      if (!patch) patches.set(key, (patch = { xyz: [], norm: [], tint: [], uv: [], tri: [] }))
      const { xyz, norm, tint, uv, tri } = patch
      const r = [0.105, 0.11, 0.201, 0.238][k] * item.m.getMaxScaleOnAxis()
      const y = surface(x, z) ?? origin.y
      for (let j = 0; j < 5; j++) {
        const a = (j * tau) / 5 + random(-0.23, 0.23),
          vx = Math.cos(a),
          vz = Math.sin(a)
        const l = r * random(2.42, 4.3),
          bend = random(-0.15, 0.15)
        for (let i = 0; i <= 5; i++) {
          const t = i / 5,
            sideways = bend * Math.sin(t * Math.PI)
          const p = V(x + vx * l * t - vz * sideways, 0, z + vz * l * t + vx * sideways)
          const ground = surface(p.x, p.z) ?? y
          const radius = r * (0.52 * (1 - t) ** 1.7 + 0.041)
          p.y = ground + r * (1.46 * (1 - t) ** 6 + 0.13 * (1 - t) - 0.37 * t ** 5)
          const base = toWorld(p)
          const axis = toWorld(p.clone().add(V(-vz, 0, vx))).sub(base)
          for (let a = 0; a <= 5; a++) {
            const theta = (tau * a) / 5,
              q = xyz.length / 3
            const n = axis.clone().multiplyScalar(Math.cos(theta)).addScaledVector(up, Math.sin(theta))
            xyz.push(...base.clone().addScaledVector(n, radius).toArray())
            norm.push(...n.toArray())
            tint.push(k === 3 ? 2.6 : 1, 0.56 + 0.17 * (1 - t), 0.84)
            uv.push(a / 5, t * l * 0.8)
            if (a && i) tri.push(q - 7, q - 6, q, q - 7, q, q - 1)
          }
        }
      }
    }
  for (const p of patches.values()) {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(p.xyz, 3))
    g.setAttribute('normal', new T.Float32BufferAttribute(p.norm, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(p.tint, 3))
    g.setAttribute('uv', new T.Float32BufferAttribute(p.uv, 2))
    g.setIndex(p.tri)
    const mesh = new T.Mesh(g, wood)
    mesh.renderOrder = 2
    scene.add(mesh)
    g.computeBoundingSphere()
    mesh.userData.roots = true
  }
}
