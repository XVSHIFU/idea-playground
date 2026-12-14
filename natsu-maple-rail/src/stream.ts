import * as T from 'three'

// Per-instance culling is applied after Three's coarse sector test. Keep one
// immutable copy of the layout and repack only on changes to the visible set.
type Draw = () => void
export function makeCuller() {
  const frustum = new T.Frustum(),
    mvp = new T.Matrix4()
  const bounds = new T.Sphere(),
    tx = new T.Matrix4()
  const batches = new WeakMap<T.Group, Draw[]>()
  const start = (camera: T.Camera) => {
    camera.updateWorldMatrix(true, false)
    frustum.setFromProjectionMatrix(mvp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
  }
  const prepare = (group: T.Group) => {
    const jobs: Draw[] = []
    group.traverse((o) => {
      if (!(o instanceof T.InstancedMesh)) return
      const { geometry, instanceMatrix, instanceColor, count } = o
      if (!geometry.boundingSphere) geometry.computeBoundingSphere()
      const poses = instanceMatrix.array.slice(),
        colours = instanceColor?.array.slice()
      const active = new Int32Array(count).fill(-1)
      const boxes = Array.from({ length: count }, (_, n) => {
        const box = geometry.boundingSphere!.clone().applyMatrix4(tx.fromArray(poses, 16 * n))
        box.radius += o.material.name === 'rock' ? 0.02 : 0.38
        return box
      })
      instanceMatrix.setUsage(T.DynamicDrawUsage)
      instanceColor?.setUsage(T.DynamicDrawUsage)
      jobs.push(() => {
        let len = 0,
          dirty = false
        for (let n = 0; n < count; n++) {
          if (!frustum.intersectsSphere(bounds.copy(boxes[n]).applyMatrix4(o.matrixWorld))) continue
          if (active[len] !== n) {
            active[len] = n
            instanceMatrix.array.set(poses.subarray(n * 16, n * 16 + 16), len * 16)
            if (colours && instanceColor) instanceColor.array.set(colours.subarray(n * 3, n * 3 + 3), len * 3)
            dirty = true
          }
          len++
        }
        o.count = len
        o.visible = len > 0
        if (dirty) {
          instanceMatrix.clearUpdateRanges()
          instanceMatrix.addUpdateRange(0, 16 * len)
          instanceMatrix.needsUpdate = true
          if (instanceColor) {
            instanceColor.clearUpdateRanges()
            instanceColor.addUpdateRange(0, 3 * len)
            instanceColor.needsUpdate = true
          }
        }
      })
    })
    batches.set(group, jobs)
    return jobs
  }
  const run = (group: T.Group) => {
    for (let update of batches.get(group) ?? prepare(group)) update()
  }
  return { start, run }
}
