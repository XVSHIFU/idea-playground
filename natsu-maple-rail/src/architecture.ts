import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { V } from './track'

// Static props are already batched by profile and material. Preserve an
// immutable transform table, and compact the visible prefix of each batch.
// The shadow list is independent: turning away cannot remove a cast shadow.
export function architecture(site: T.Group) {
  site.updateWorldMatrix(true, true)
  const worldToSite = site.matrixWorld.clone().invert()
  const frustum = new T.Frustum(),
    matrix = new T.Matrix4()
  const casts: T.Matrix4[] = []
  const jobs: ((eye: T.Vector3, level: number) => void)[] = []
  const cheap = new T.BoxGeometry()
  const slab = new RoundedBoxGeometry(1, 1, 1, 1, 0.08)
  site.traverse((o) => {
    if (!(o instanceof T.InstancedMesh) || !o.instanceColor) return
    const { instanceMatrix, instanceColor, count, geometry: g } = o
    if (!g.boundingBox) g.computeBoundingBox()
    const bb = g.boundingBox!
    const dim = bb.getSize(V()),
      mid = bb.getCenter(V())
    const offset = new T.Matrix4().makeScale(dim.x, dim.y, dim.z).setPosition(mid)
    const material = o.material.name
    const poses = instanceMatrix.array.slice(),
      rgb = instanceColor.array.slice()
    const indices = new Int32Array(count).fill(-1)
    const frame = worldToSite.clone().multiply(o.matrixWorld)
    const balls: T.Sphere[] = []
    const local = new T.Matrix4(),
      world = new T.Matrix4()
    for (let i = 0; i < count; i++) {
      local.fromArray(poses, i * 16)
      world.multiplyMatrices(o.matrixWorld, local)
      const sz = V().setFromMatrixScale(local).multiply(dim)
      const max = Math.max(sz.x, sz.y, sz.z)
      balls.push(new T.Sphere(mid.clone().applyMatrix4(world), sz.length() * 0.5 + 0.008))
      // Retain the built silhouettes and contact shadows, skip bolts,
      // grilles, painted lines and paper labels in the light pass.
      if (
        !o.castShadow ||
        max < 0.152 ||
        Math.min(sz.x, sz.y, sz.z) < 0.026 ||
        material === 'leaf' ||
        material === 'gold' ||
        material === 'moss'
      )
        continue
      casts.push(frame.clone().multiply(local).multiply(offset))
    }
    const group = o.boundingSphere!.clone().applyMatrix4(o.matrixWorld)
    const paving = g.userData.slab
    const decorations =
      material === 'gold' || material === 'steel' || material === 'dust' || material === 'moss'
    instanceColor.setUsage(T.DynamicDrawUsage)
    instanceMatrix.setUsage(T.DynamicDrawUsage)
    o.castShadow = false
    o.frustumCulled = false
    jobs.push((eye, level) => {
      if (!o.parent?.visible || !o.parent.parent?.visible || !frustum.intersectsSphere(group)) {
        o.visible = false
        return
      }
      let n = 0,
        changed = false,
        closest = Infinity
      const min = [0.00215, 0.00125, 0.00068][level]
      for (let i = 0; i < count; i++) {
        const s = balls[i]
        if (!frustum.intersectsSphere(s)) continue
        const distance = s.center.distanceTo(eye)
        if (decorations && s.radius < min * distance) continue
        closest = Math.min(closest, distance)
        if (indices[n] !== i) {
          indices[n] = i
          instanceMatrix.array.set(poses.subarray(16 * i, 16 * i + 16), 16 * n)
          instanceColor.array.set(rgb.subarray(3 * i, 3 * i + 3), 3 * n)
          changed = true
        }
        n++
      }
      o.visible = !!n
      o.count = n
      if (changed) {
        instanceMatrix.clearUpdateRanges()
        instanceMatrix.addUpdateRange(0, n * 16)
        instanceMatrix.needsUpdate = true
        instanceColor.clearUpdateRanges()
        instanceColor.addUpdateRange(0, n * 3)
        instanceColor.needsUpdate = true
      }
      if (paving) o.geometry = closest > [32, 47, 62][level] ? cheap : closest > [8, 14, 25][level] ? slab : g
    })
  })
  // WebGLShadowMap calls the shadow hooks before the colour pass.
  // A zero count in the colour pass produces no triangles or fragments.
  const caster = new T.InstancedMesh(
    cheap,
    new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }),
    casts.length,
  )
  casts.forEach((m, i) => caster.setMatrixAt(i, m))
  caster.computeBoundingSphere()
  caster.computeBoundingBox()
  caster.count = 0
  caster.castShadow = true
  caster.onBeforeShadow = () => {
    caster.count = casts.length
  }
  caster.onAfterShadow = () => {
    caster.count = 0
  }
  site.add(caster)
  const box = caster.boundingBox!.clone().applyMatrix4(site.matrixWorld)
  return (camera: T.Camera, eye: T.Vector3, level: number) => {
    const d = box.distanceToPoint(eye)
    caster.visible = d < 52
    if (d > 142) return
    frustum.setFromProjectionMatrix(
      matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    )
    for (const job of jobs) job(eye, level)
  }
}
