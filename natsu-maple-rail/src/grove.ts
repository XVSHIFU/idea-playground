import * as T from 'three'
import { pruning } from './pruning'
import { rootFans } from './roots'
import type { Surface } from './survey'
import type { planting } from './forest'
import { V, up, at, rng, radius, center } from './track'
import { toSite, toWorld } from './frame'
import { nearest, proj, run, bank, sh } from './path'
// Coordinates of tree roots are fixed in the survey datum. No copies of this
// planting are placed in the other eleven sections of the loop.
type Root = { p: T.Vector3; m: T.Matrix4; c: T.Color; r: number }
export function trees(surface?: Surface, adjust = true) {
  const rand = rng(2389),
    items: Root[][] = [[], [], [], [], [], []],
    obj = new T.Object3D()
  function add(s: number, d: number, kind: number, k: number, hero = false) {
    let a = toSite(at(s).to(-d, 0))
    const { x, z } = a
    const { u, d: climb } = proj(x, z)
    const road = nearest(x, z)
    if (road.distance < (kind < 4 ? 2.58 : 1.91) * Math.max(1, k * 0.9)) return
    if (Math.abs(u) < (climb < run - 2 ? 3.94 : 8.97) && climb > -5 && climb < run + 12.871) return
    if (Math.abs(z) < 14.6 && x > -13.08) return
    // Leave the approach open under high boughs, with two narrow screens.
    if (hero && s > 173 && s < 193) return
    if (!hero && s > 164 && s < 203.7 && d < 18 && kind !== 4 && kind !== 5) return
    if (!hero && s > 169 && s < 198 && d < 13 && k > 0.51) return
    const y = bank(x, z, d)
    a.y = y - (kind === 5 ? k * 0.17 : 0.234)
    const p = toWorld(a)
    obj.position.copy(p)
    obj.rotation.set(rand(-0.112, 0.105), rand(-Math.PI, Math.PI), rand(-0.115, 0.112))
    const sk = kind === 3 || kind === 2,
      small = kind === 4
    obj.scale.set(
      k * rand(0.81, 1.12),
      k * (kind === 5 ? rand(0.48, 1.34) : rand(0.873, 1.186)),
      k * rand(0.86, 1.13),
    )
    obj.updateMatrix()
    const c = new T.Color(rand(0.789, 1.21), rand(0.736, 1.165) * (small ? 0.868 : 1.06), rand(0.831, 1.2))
    items[kind].push({ p, m: obj.matrix.clone(), c, r: (sk ? 5.2 : small ? 1.48 : 3.42) * k })
  }
  for (let s = 139; s < 300; s += rand(1.18, 2.6)) {
    add(s, rand(3.67, 6.34), rand() < 0.22 ? 3 : Math.floor(rand(0, 2)), rand(0.868, 1.166))
    for (let j = 0; j < 7; j++) {
      const d = rand(6.47, 34)
      add(s + rand(-0.86, 0.93), d, rand() < 0.4 ? 3 : d > 14 ? 2 : Math.floor(rand(0, 3)), rand(0.82, 1.27))
    }
    for (let i = 0; i < 14; i++) {
      const d = rand(2.93, 27)
      add(s + rand(-0.892, 0.99), d, i < 8 ? 4 : 5, rand(0.27, i < 8 ? 1.085 : 1.48))
    }
  }
  for (const [s, d, style, k] of [
    [151, 4.6, 1, 1.154],
    [156, 5.1, 2, 1.18],
    [159, 4.32, 3, 1.14],
    [161.92, 4.68, 1, 0.91],
    [165.35, 4.15, 3, 0.825],
    [169.72, 4.4, 0, 1.19],
    [174.63, 4.1, 2, 1.45],
    [179.22, 6.43, 3, 1.061],
    [186.62, 4.73, 2, 1.46],
    [194.11, 4.67, 3, 1.11],
    [198.81, 4.373, 0, 0.968],
    [202.78, 5.1, 1, 1.11],
    [206.54, 4.5, 3, 0.91],
    [209.81, 4.812, 0, 1.05],
    [177, 12, 3, 0.91],
    [181, 15, 3, 1.27],
    [185, 13.3, 2, 1.37],
    [188.8, 15.45, 0, 1.1],
    [191.51, 18.2, 2, 1.101],
  ])
    add(s, d, style, k, true)
  const plant = (a: T.Vector3, kind: number, k: number, angle: number, lean: number) => {
    const p = toWorld(a)
    obj.position.copy(p)
    obj.rotation.set(rand(-0.063, 0.063), angle, lean)
    obj.scale.set(k * rand(1.08, 1.24), k * rand(0.935, 1.142), k * 1.26)
    obj.updateMatrix()
    const c = new T.Color(rand(0.928, 1.26), rand(0.936, 1.27), rand(0.79, 0.943))
    if (nearest(a.x, a.z).distance < (kind === 4 ? 1.85 : 3.12)) return
    items[kind].push({ p, m: obj.matrix.clone(), c, r: k * 4 })
  }
  for (const s of [-1, 1]) {
    for (let j = -1; j < 8; j++) {
      // Keep a clear margin below the lip of the upper terrace.
      const a = sh(s * rand(3.95, 4.829) + (j === 7 ? s * 1.42 : 0), j * 1.84 - (j === 7 ? 1.36 : 0))
      const k = j % 3 === 0 ? 2 : j % 2 ? 1 : 0,
        scale = k === 2 ? 1.029 : 1.19
      a.y = bank(a.x, a.z, 13) - 0.32
      if (nearest(a.x, a.z).distance > 2.55 && !(s < 0 && j < 3))
        plant(a, k, scale, rand(-3, 3), rand(-0.17, 0.183))
    }
    for (let j = 0; j < 14; j++) {
      const a = sh(s * rand(2.69, 3.31), j * 0.962)
      a.y = bank(a.x, a.z, 14) - 0.194
      if (s < 0 && j < 4) continue
      plant(a, 4, rand(0.79, 1.311), rand(0, 6), 0)
    }
    for (let j = 0; j < 13; j++) {
      const a = sh(s * (rand(7.72, 10.27) + (j === 6 && s > 0 ? 2.12 : 0)), 12 + j * 0.931)
      a.y = bank(a.x, a.z, 22) - 0.283
      plant(a, j % 3 ? 2 : 3, rand(1, 1.42), rand(0, 6), 0.022)
    }
  }
  for (let j = 0; j < 18; j++) {
    const a = sh(rand(-10, 10), rand(25.82, 29.62))
    a.y = bank(a.x, a.z, 30) - 0.64
    plant(a, j % 2 ? 2 : 3, 1.35, rand(0, 6), 0.009)
  }
  // Extra maples only along the lower flight. Append after the survey
  // entries to preserve all existing pruning indices and the lookout window.
  for (const [side, d, style, angle, size] of [
    [-3.96, 0.82, 0, -2.75, 1.17],
    [3.79, 2.79, 0, -0.68, 1.18],
    [-4.12, 5.2, 0, 0.836, 1.14],
    [3.95, 7.78, 0, 0.48, 1.16],
    [-4.57, 3.37, 0, -0.74, 1.22],
    [4.3, 5.63, 0, 2.716, 1.13],
  ]) {
    const a = sh(side, d)
    a.y = bank(a.x, a.z, 13) - 0.23
    const i = items[style].length
    plant(a, style, size, angle, 0)
    const newTree = items[style][i]
    if (newTree) {
      const inward = sh(0, d).sub(sh(side, d)).normalize()
      const pivot = new T.Quaternion().setFromUnitVectors(
        up,
        inward
          .multiplyScalar(d < 6 ? 0.274 : 0.206)
          .add(up)
          .normalize(),
      )
      newTree.m
        .setPosition(0, 0, 0)
        .premultiply(new T.Matrix4().makeScale(1, side > 0 ? 1.27 : 1.37, 1))
        .premultiply(new T.Matrix4().makeRotationFromQuaternion(pivot))
        .setPosition(newTree.p)
    }
  }
  // The far hillside is feathered into the adjacent sectors. Its final
  // triangles can be many metres lower than the analytic bank() profile.
  if (surface)
    for (const [kind, group] of items.entries())
      for (const a of group) {
        const p = toSite(a.p)
        const ground = surface(p.x, p.z)
        if (ground === undefined) continue
        const scale = a.m.getMaxScaleOnAxis()
        const radius = [0.15, 0.15, 0.23, 0.26, 0.032, 0.17][kind] * scale
        let y = ground
        if (kind < 4)
          for (let n = 0; n < 8; n++) {
            const angle = (n * Math.PI) / 4
            const h = surface(p.x + Math.cos(angle) * radius, p.z + Math.sin(angle) * radius)
            if (h !== undefined) y = Math.min(y, h)
          }
        p.y = y - (kind < 4 ? 0.092 + radius * 0.15 : radius * (kind === 5 ? 1.74 : 0.83))
        a.p.copy(toWorld(p))
        a.m.setPosition(a.p)
      }
  // Turn low branches away from the walk. The offline survey optimises
  // both LODs together and never moves the surveyed base of the trunk.
  if (surface && adjust)
    for (const [kind, index, angle, width] of pruning) {
      const tree = items[kind][index]
      tree.m
        .setPosition(0, 0, 0)
        .premultiply(new T.Matrix4().makeRotationY((angle * Math.PI) / 180))
        .premultiply(new T.Matrix4().makeScale(width, 1, width))
        .setPosition(tree.p)
    }
  // Lower, wind-pruned specimens preserve a sightline from the boundary
  // rail. Scale about the surveyed roots, never translate or clip the bole.
  if (surface && adjust)
    for (const [kind, group] of items.entries()) {
      if (kind > 3) break
      for (const item of group) {
        const p = toSite(item.p)
        const dx = -12.3 - p.x,
          dz = p.z - 70.14
        if (dx < 3.3 || dx > 25) continue
        const edge = Math.abs(dz - 0.436 * dx) / (0.3 * dx + 2.85)
        if (edge >= 1.28) continue
        const safe = T.MathUtils.clamp(
          (6.24 - 0.09 * dx - p.y) / ((kind === 3 ? 17 : 12) * item.m.getMaxScaleOnAxis()),
          0.26,
          0.75,
        )
        const k = T.MathUtils.lerp(safe, 1, T.MathUtils.smoothstep(edge, 0.89, 1.28))
        item.m.scale(V(k, k, k))
      }
    }
  return items
}
export function grove(scene: T.Object3D, kit: ReturnType<typeof planting>, low: boolean, surface: Surface) {
  const items = trees(surface)
  rootFans(scene, items, kit.wood, surface)
  const fans = scene.children.filter((o) => o.userData.roots) as T.Mesh[]
  let mode = low ? 0 : 2
  const view = new T.Frustum(),
    matrix = new T.Matrix4(),
    sphere = new T.Sphere()
  const jobs: ((p: T.Vector3) => void)[] = []
  for (let k = 0; k < items.length; k++) {
    const points = items[k]
    if (!points.length) continue
    for (let lod = 0; lod <= (k === 5 ? 0 : 1); lod++) {
      const geo = k === 5 ? [kit.stone] : kit.blueprints[lod][k]
      const parts = geo.map((g, i) => {
        const span = g.userData.roots
        if (span && span[1] > span[0]) {
          const stem = new T.BufferGeometry()
          stem.attributes = g.attributes
          const index = g.index!.array
          stem.setIndex([...index.slice(0, span[0]), ...index.slice(span[1])])
          g = stem
        }
        const mesh = new T.InstancedMesh(g, k === 5 ? kit.rockMat : i ? kit.foliage : kit.wood, points.length)
        mesh.frustumCulled = false
        mesh.renderOrder = i ? 4 : 2
        mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
        mesh.setColorAt(0, new T.Color())
        mesh.instanceColor!.setUsage(T.DynamicDrawUsage)
        scene.add(mesh)
        return mesh
      })
      const last: number[] = []
      jobs.push((eye) => {
        let n = 0,
          changed = false
        for (let i = 0; i < points.length; i++) {
          const { p, r, m, c } = points[i]
          const d = p.distanceTo(eye)
          if (d > (k >= 4 ? [19, 26, 38][mode] : [41, 65, 92][mode]) + r) continue
          const threshold = [6.74, 10.36, 13.85][mode] * (k === 3 ? 1.4 : 1)
          if (k !== 5 && d < threshold !== (lod === 0)) continue
          const h = k === 3 ? 8 : k === 2 ? 5.7 : k < 2 ? 3.6 : 1
          sphere.center.copy(p)
          sphere.center.y += h
          sphere.radius = Math.max(h * 1.32, r) + 1
          if (!view.intersectsSphere(sphere)) continue
          if (last[n] !== i) {
            changed = true
            last[n] = i
            for (const part of parts) {
              part.setMatrixAt(n, m)
              part.setColorAt(n, c)
            }
          }
          n++
        }
        for (const part of parts) {
          part.visible = !!n
          part.count = n
          if (changed) {
            part.instanceMatrix.needsUpdate = true
            part.instanceColor!.needsUpdate = true
          }
        }
      })
    }
  }
  return (eye: T.Vector3, camera: T.Camera, quality: number) => {
    mode = quality
    for (const f of fans) {
      const b = f.geometry.boundingSphere!
      f.visible = b.center.distanceTo(eye) < b.radius + [12, 18, 25][mode]
    }
    view.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    jobs.forEach((f) => f(eye))
  }
}
