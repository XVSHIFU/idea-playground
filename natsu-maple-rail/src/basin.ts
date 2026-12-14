import * as T from 'three'
import type { Light } from './light'
import { V } from './track'
import { seaY } from './coast'

// The basin uses its own sparse layer. Transparent black outside the quay
// falls through to procedural sky, so the sea never samples a second forest.
export function basin(parent: T.Group, l: Light) {
  const mirror = new T.PerspectiveCamera(74, 1.65, 0.065, 119)
  mirror.layers.set(4)
  const proj = new T.Matrix4(),
    dir = V(),
    lastDir = V(),
    origin = V()
  const target = new T.WebGLRenderTarget(2, 2)
  const uniforms = { mooring: { value: target.texture }, tideVP: { value: proj }, hasPier: { value: 0 } }
  let last = -1,
    key = -1,
    lights = false
  const clip = new T.Plane(),
    h = new T.Vector4(),
    q = new T.Vector4()
  function update(
    scene: T.Scene,
    renderer: T.WebGLRenderer,
    view: T.PerspectiveCamera,
    p: T.Vector3,
    level: number,
    photo: boolean,
  ) {
    const t = l.uTime.value
    uniforms.hasPier.value = 0
    if (p.distanceToSquared(V(-101, -3, 130)) > 76 ** 2) return
    const c = parent.localToWorld(V(-103, seaY, 130)),
      eye = view.getWorldPosition(V())
    view.getWorldDirection(dir)
    const aim = c.clone().sub(eye)
    if (aim.length() > 32 && aim.normalize().dot(dir) < -0.17) return
    const w = photo ? 960 : [216, 416, 624][level],
      air = l.uTints.value
    const k = Math.floor(air.y * 9 + air.z * 23 + air.w * 71 + l.uDay.value.z * 139)
    uniforms.hasPier.value = 1
    if (
      !photo &&
      target.width === w &&
      k === key &&
      t >= last &&
      t - last < [0.245, 0.118, 0.073][level] &&
      origin.distanceToSquared(eye) < 0.29 &&
      lastDir.dot(dir) > 0.994
    )
      return
    if (!lights) {
      scene.traverse((o) => {
        if (o instanceof T.Light) o.layers.enable(4)
      })
      lights = true
    }
    if (target.width !== w) target.setSize(w, Math.round(w / 1.65))
    last = t
    key = k
    lastDir.copy(dir)
    origin.copy(eye)
    mirror.position.copy(eye)
    mirror.position.y = 2 * c.y - eye.y
    dir.y *= -1
    mirror.lookAt(dir.add(mirror.position))
    mirror.fov = Math.max(50, Math.min(111, view.fov + 24))
    mirror.updateProjectionMatrix()
    mirror.updateMatrixWorld()
    // Clip in the reflected eye frame at mean water level, including
    // slightly submerged fenders but excluding the seabed behind the hull.
    clip.set(V(0, 1, 0), 0.025 - c.y).applyMatrix4(mirror.matrixWorldInverse)
    h.set(clip.normal.x, clip.normal.y, clip.normal.z, clip.constant)
    const m = mirror.projectionMatrix.elements
    q.set(Math.sign(h.x) / m[0], Math.sign(h.y) / m[5], -1, (1 + m[10]) / m[14])
    h.multiplyScalar(2 / h.dot(q))
    m[2] = h.x
    m[6] = h.y
    m[10] = h.z + 1
    m[14] = h.w
    proj.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse)
    const bg = scene.background,
      alpha = renderer.getClearAlpha(),
      rt = renderer.getRenderTarget(),
      sh = renderer.shadowMap.enabled
    try {
      scene.background = null
      renderer.setClearAlpha(0)
      renderer.shadowMap.enabled = false
      renderer.setRenderTarget(target)
      renderer.clear()
      renderer.render(scene, mirror)
    } finally {
      renderer.setRenderTarget(rt)
      renderer.setClearAlpha(alpha)
      scene.background = bg
      renderer.shadowMap.enabled = sh
    }
  }
  return { uniforms, update }
}
