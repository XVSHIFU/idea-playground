import { dressLight } from './cabin'
import { loadActor, type Name, type Wardrobe } from './company'
import { traveller } from './traveller'
import { platformStride } from './footfall'
import * as T from 'three'
import { loop, STOP } from './frame'
import { V, up, wrap } from './track'
import { outer, az } from './lakeside'
import { harbour, landY, nearest, shop, openShop, type Route } from './coast'
import { bike } from './town'
import { palette, Kit, type Paint } from './craft'
const ss = T.MathUtils.smoothstep,
  lerp = T.MathUtils.lerp
// One draw per resident, with an articulated lower body and two-link arms.
// Local +Z faces forward. Coordinates in metres, feet at y=0.
const ball = new T.SphereGeometry(1, 12, 9)
const cotton = new T.MeshStandardMaterial({ roughness: 0.87 })
function distantResident(parent: T.Object3D, n: 3 | 4) {
  const model = new T.InstancedMesh(ball, cotton, 56)
  model.frustumCulled = false
  model.castShadow = true
  model.receiveShadow = true
  parent.add(model)
  const skin = 0xc18b67,
    hair = 0x211e1d,
    top = n === 3 ? 0x9a5241 : 0x94a8a3,
    jeans = 0x283141
  const m = new T.Matrix4()
  const pose = (
    x: number,
    y: number,
    z: number,
    a: number,
    t: number,
    sit = 0,
    gait = 0,
    walk = 0,
    cycle = false,
  ) => {
    let i = 0
    model.position.set(x, y, z)
    model.rotation.y = a
    const add = (c: number, p: T.Vector3, s: T.Vector3, q = new T.Quaternion()) => {
      model.setMatrixAt(i, m.compose(p, q, s))
      model.setColorAt(i++, new T.Color(c))
    }
    const link = (c: number, a: T.Vector3, b: T.Vector3, w: number, d = w) => {
      const u = b.clone().sub(a)
      add(
        c,
        a.clone().lerp(b, 0.5),
        V(w, u.length() * 0.535 + w * 0.42, d),
        new T.Quaternion().setFromUnitVectors(up, u.normalize()),
      )
    }
    const bob = 0.017 * Math.cos(gait * 2) * walk + 0.002 * Math.sin(t * 2)
    const y0 = (cycle ? 0.913 : lerp(0.932, 0.564, sit)) + bob
    const oval = (c: number, x: number, h: number, z: number, w: number, r: number, d: number) =>
      add(c, V(x, y0 + h, z), V(w, r, d))
    oval(jeans, 0, -0.018, 0, 0.183, 0.143, 0.15)
    const lean = cycle ? 0.211 : 0.024 + sit * 0.043
    link(top, V(0, y0 - 0.024, 0), V(0, y0 + 0.497, lean), 0.193, 0.129)
    oval(top, 0, 0.428, lean, 0.228, 0.116, 0.119)
    oval(top, 0, 0.103, 0.014, 0.193, 0.133, 0.135)
    link(skin, V(0, y0 + 0.477, lean), V(0, y0 + 0.608, lean), 0.062)
    const head = lean + 0.023
    oval(skin, 0, 0.656, head, 0.097, 0.131, 0.108)
    oval(hair, 0, 0.719, head - 0.016, 0.108, 0.099, 0.117)
    oval(hair, 0, 0.67, head - 0.068, 0.106, 0.105, 0.069)
    oval(skin, 0, 0.64, head + 0.097, 0.018, 0.018, 0.022)
    for (const sign of [-1, 1]) {
      oval(hair, sign * 0.038, 0.664, head + 0.098, 0.011, 0.005, 0.006)
      oval(skin, sign * 0.097, 0.65, head, 0.014, 0.026, 0.017)
      const u = sign * 0.095,
        sw = sign * Math.sin(gait) * walk
      const foot = V(
        u,
        0.078 +
          (cycle ? 0.204 + 0.154 * Math.sin(gait) * sign : 0.113 * Math.max(0, Math.cos(gait) * sign) * walk),
        cycle ? 0.162 + 0.154 * sign * Math.cos(gait) : sit * 0.399 + 0.294 * sw,
      )
      const knee = V(
        u,
        cycle ? 0.58 + foot.y * 0.37 : lerp(0.517 + foot.y * 0.131, 0.523, sit),
        cycle ? 0.442 : lerp(0.033 + 0.173 * sw + 0.08 * Math.abs(sw), 0.408, sit),
      )
      link(jeans, V(u, y0, 0), knee, 0.095, 0.102)
      link(jeans, knee, foot, 0.076, 0.077)
      add(0x1e2426, foot.clone().add(V(0, -0.009, 0.048)), V(0.064, 0.064, 0.132))
      add(0xa39b8a, foot.clone().add(V(0, -0.053, 0.048)), V(0.065, 0.016, 0.131))
      const elbow = V(sign * 0.244, y0 + 0.197, lean - 0.032 - sw * 0.086)
      const hand = V(
        sign * (0.221 - 0.164 * sit),
        y0 - 0.027 + 0.135 * sit,
        lean + 0.095 + 0.153 * sit - sw * 0.195,
      )
      if (cycle) hand.set(0.199 * sign, 1, 0.448)
      link(top, V(sign * 0.17, y0 + 0.441, lean), elbow, 0.073)
      link(skin, elbow, hand, 0.044)
      add(skin, hand, V(0.038, 0.068, 0.045))
    }
    model.count = i
    model.instanceMatrix.needsUpdate = true
    model.instanceColor!.needsUpdate = true
  }
  return { model, pose }
}
export function people(
  scene: T.Scene,
  car: T.Group,
  station: T.Group,
  paint: Paint,
  light: import('./light').Light,
  closet: Wardrobe = {},
  warm?: (actor: T.Object3D) => void,
) {
  const resident = new T.Group()
  resident.position.copy(outer(harbour))
  resident.rotation.y = az
  scene.add(resident)
  let guest: ReturnType<typeof traveller> | undefined, clerk: ReturnType<typeof traveller> | undefined
  const walker = distantResident(resident, 3),
    rider = distantResident(resident, 4)
  const wheels = new Kit(paint, resident)
  bike(wheels, 0, 0, 0, 0)
  const cycle = wheels.finish()
  const dryStop = V(-80.41, -4.15, 77.36)
  // Screen-door fade through the last few metres. Keep shared building
  // materials opaque by giving the two distant actors their own instances.
  const fading = (root: T.Object3D) => {
    const materials: T.Material[] = []
    root.traverse((m) => {
      if (m instanceof T.Mesh) {
        const mat = (m.material = m.material.clone())
        mat.alphaHash = true
        materials.push(mat)
      }
    })
    return (alpha: number) => {
      for (const mat of materials) mat.opacity = alpha
      root.visible = alpha > 0.002
    }
  }
  const walkVisibility = fading(walker.model),
    cycleVisibility = fading(cycle),
    riderVisibility = fading(rider.model)
  const roles = new Map<Name, ReturnType<typeof traveller>>()
  const pending = new Set<Name>()
  function dress(name: Name, fallback = false) {
    const actor = traveller(
      name === 'counter' ? resident : car,
      name === 'counter',
      fallback ? undefined : closet[name],
    )
    dressLight(actor.model.material, light, car, name === 'counter')
    actor.model.visible = false
    roles.set(name, actor)
    return actor
  }
  function prepare(name: Name) {
    if (roles.has(name) || pending.has(name)) return
    if (closet[name]) {
      dress(name)
      return
    }
    if (typeof document === 'undefined') return
    pending.add(name)
    loadActor(name)
      .then((mesh) => {
        closet[name] = mesh
        if (!roles.has(name)) {
          const actor = dress(name)
          warm?.(actor.model)
        }
      })
      .catch((err) => console.warn('Using local costume', name, err))
      .finally(() => pending.delete(name))
  }
  let last: Name | undefined
  let sheltered = 0,
    prev = 0
  return (
    route: Route | undefined,
    eye: T.Vector3,
    time: number,
    hour: number,
    rain: number,
    doors: number,
    tier: number,
    distance: number,
  ) => {
    const quiet = route?.quiet || route?.unmanned,
      day = hour >= 5.5 && hour < 20.5
    const n = route?.aboard ?? 0
    const terminal =
      doors > 0.98 &&
      ((route?.s ?? -1) > 1190 || (Math.abs((distance % loop) - STOP) < 0.05 && (route?.s ?? -1) < 0))
    const showGuest = route?.rider !== false && !quiet && (n > 0 || terminal)
    const name = Math.floor(distance / loop) % 2 ? 'return' : 'daytrip'
    if (last !== name && guest) {
      guest.model.visible = false
      guest = undefined
    }
    last = name
    if ((showGuest || route?.rider) && !quiet) prepare(name)
    if (!showGuest && roles.get(name) && !roles.get(name)!.model.userData.dressed && closet[name]) {
      roles.get(name)!.dispose()
      guest = undefined
      dress(name)
    }
    if (showGuest && !pending.has(name)) {
      guest ??= roles.get(name) ?? dress(name, true)
      guest.pose(
        platformStride(n, (route?.s ?? -1) >= 0 ? route!.s < 1 : distance % loop > 800),
        time,
        distance % loop,
      )
      guest.detailAt(guest.model.getWorldPosition(V()).distanceTo(eye))
    }
    if (guest) guest.model.visible = showGuest
    resident.visible = eye.distanceTo(resident.position) < 249
    if (!resident.visible) return
    const p = resident.worldToLocal(eye.clone())
    const serving = !route?.unmanned && openShop(hour) && p.distanceTo(shop[2]) < 28
    if (!route?.unmanned && openShop(hour) && p.distanceTo(shop[2]) < 115) prepare('counter')
    if (serving && !pending.has('counter')) {
      clerk ??= roles.get('counter') ?? dress('counter', true)
      clerk.serve(-30.49, shop[0].y, -10.614, time)
      clerk.detailAt(clerk.model.position.distanceTo(p))
    }
    if (clerk) clerk.model.visible = serving
    const local = wrap(time + 8, 74)
    const x = -80.5 + Math.min(40, Math.max(0, local - 3) * 1.266, Math.max(0, 69 - local) * 1.266)
    const z = 9 - ss(x, -67, -47) * 8 + 0.92
    const delta = Math.min(0.1, Math.abs(time - prev))
    prev = time
    sheltered = lerp(sheltered, rain > 0.12 ? 1 : 0, 1 - Math.exp(-delta * 0.67))
    const wx = lerp(x, -49, sheltered),
      wz = lerp(z, 1.64, sheltered)
    const gap = Math.hypot(p.x - wx, p.z - wz)
    walkVisibility(!quiet && day ? ss(gap, 10, 15) * (1 - ss(gap, tier ? 55 : 28, tier ? 62 : 32)) : 0)
    if (walker.model.visible)
      walker.pose(
        wx,
        nearest(wx, wz).y,
        wz,
        local < 36 ? 1.77 : -1.38,
        time,
        0,
        x * 4.93,
        (x > -80.44 && x < -40.51 ? 1 : 0) * (1 - sheltered),
      )
    const u = wrap(time, 67),
      a = u < 33 ? -Math.PI / 2 : Math.PI / 2,
      rx = -81 - 39 * ss(Math.min(u, 66 - u), 0.4, 31),
      rz = 105.87
    const ahead = Math.hypot(p.x - rx, p.z - rz)
    const visibility =
      !quiet && day
        ? ss(ahead, 11, 16) * (1 - ss(ahead, tier ? 66 : 34, tier ? 74 : 40)) * (1 - ss(rain, 0.18, 0.37))
        : 0
    riderVisibility(visibility)
    cycleVisibility(visibility)
    if (cycle.visible) {
      cycle.position.set(rx, -4.116, rz)
      cycle.rotation.y = a - Math.PI / 2
      rider.pose(rx, -4.119, rz, a, time, 0, rx * 1.79, 0, true)
    }
  }
}
