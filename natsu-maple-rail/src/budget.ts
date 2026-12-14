import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { cellCuller } from './cells'

// A simple closed shadow hull has the same window openings. Interior detail
// stays in the colour pass on small devices.
export function carriageBudget(car: T.Group) {
  const bodies: T.BufferGeometry[] = []
  const b = (x: number, y: number, z: number, w: number, h: number, d: number) =>
    bodies.push(new T.BoxGeometry(w, h, d).translate(x, y, z))
  b(0, 2.365, 0, 2.71, 0.126, 14.96)
  b(0, -0.04, 0, 2.71, 0.08, 14.96)
  for (const i of [-1, 1]) {
    const x = i * 1.31
    b(x, 0.416, 0, 0.091, 0.84, 8.86)
    b(x, 2.14, 0, 0.092, 0.38, 14.94)
    b(x, 1.361, 0, 0.04, 0.053, 8.812)
    for (let j = -3; j <= 3; j++) b(x, 1.398, j * 1.47, 0.095, 1.12, 0.134)
    for (const z of [-1, 1]) {
      b(x, 1.01, z * 5.92, 0.088, 2.02, 0.297)
      b(x, 0.413, z * 6.743, 0.087, 0.838, 1.36)
    }
  }
  for (const x of [-1, 1]) {
    b(x * 1.189, 0.756, 0, 0.138, 0.531, 8.69)
    b(x * 0.963, 0.388, 0, 0.479, 0.115, 8.69)
  }
  const hull = new T.Mesh(
    mergeGeometries(bodies),
    new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }),
  )
  hull.castShadow = true
  hull.frustumCulled = false
  const culler = cellCuller()
  const body: T.Mesh[] = [],
    casters: T.Mesh[] = []
  const jobs: (() => void)[] = []
  car.traverse((m) => {
    if (!(m instanceof T.Mesh) || m instanceof T.InstancedMesh) return
    if (m.castShadow) casters.push(m)
    if (m.geometry.index?.count > 3500 && !m.userData.dir) {
      const g = m.geometry
      const update = culler.mesh(m, 0.945, 0.014),
        out = m.geometry
      m.geometry = g
      body.push(m)
      jobs.push(() => {
        m.geometry = out
        update()
      })
      m.userData.originalShape = g
    }
  })
  car.add(hull)
  return (level: number, cam: T.Camera) => {
    const reduced = level < 2
    const hidden = !car.visible
    hull.visible = reduced && !hidden
    for (const obj of casters) obj.castShadow = !reduced || !!obj.userData.dir
    if (!hidden) {
      car.updateWorldMatrix(true, true)
      culler.start(cam)
      for (const f of jobs) f()
      if (!reduced)
        for (const m of casters) {
          if (m.userData.originalShape) m.geometry = m.userData.originalShape
          m.visible = true
        }
    } else
      for (const m of body) {
        m.geometry = m.userData.originalShape
        m.visible = true
      }
  }
}
