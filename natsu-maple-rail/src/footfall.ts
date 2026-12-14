import { MathUtils, Vector3, CatmullRomCurve3 } from 'three'
import { V, up } from './track'

const { smoothstep: ss, lerp, clamp } = MathUtils
export const benchZ = -3.884,
  passengerDoor = -5.135
export const secondsToBoard = 5.44
const half = Math.PI / 2
// Each point describes the centreline at a heel strike. The short, closely
// spaced steps turn between the front stanchions and then back into the seat.
const centres = [
  [-3.118, -5.135, half],
  [-2.768, -5.135, half],
  [-2.208, -5.135, half],
  [-1.656, -5.135, half],
  [-1.077, -5.135, half],
  [-0.534, -5.135, half],
  [-0.073, -5.088, 1.06],
  [0.112, -4.81, 0.185],
  [0.078, -4.486, 0],
  [0.099, -4.172, -0.12],
  [0.194, -3.941, -0.68],
  [0.404, benchZ, -1.275],
  [0.472, benchZ, -half],
  [0.472, benchZ, -half],
]
const count = centres.length - 1
const climb = (x: number) => -0.032 * (1 - ss(x, -1.57, -1.26))
const path = new CatmullRomCurve3(
  centres.map(([x, z]) => V(x, climb(x), z)),
  false,
  'catmullrom',
  0.44,
)
const yaw = (i: number, leaving: boolean) => {
  const a = centres[i][2]
  // On the way out turn towards the front vestibule first, not backwards through the door.
  return leaving ? lerp(a - Math.PI, -half, ss(i, 8.87, 11.76)) : a
}
function mark(i: number, side: number, out: boolean) {
  const [x, z] = centres[i],
    a = yaw(i, out)
  const close = ss(i, 10, 12)
  const sole = V(x, climb(x), z).add(
    V(side * (0.083 + 0.037 * close), 0, -0.049 * side * close).applyAxisAngle(up, a),
  )
  return { sole, angle: a + side * (0.036 + close * 0.092) }
}
function foot(step: number, side: number, out: boolean) {
  let from = 0,
    to = 0
  for (let i = 1; i <= count; i++) {
    if ((i % 2 === 0 ? 1 : -1) !== side) continue
    to = i
    if (step < i) break
    from = i
  }
  const a = mark(from, side, out),
    b = mark(to, side, out)
  // The contact transform stays constant throughout double support. Only
  // change the support target while airborne, including the last pivot.
  const t = from === to ? 0 : ss(step - to + 1, 0.06, 0.94)
  const h = Math.sin(Math.PI * t)
  const reach = a.sole.distanceTo(b.sole)
  const p = a.sole.lerp(b.sole, t)
  p.y += h * (0.024 + 0.055 * Math.min(1, reach))
  return {
    sole: p,
    angle: lerp(a.angle, b.angle, t),
    contact: t === 0 || t === 1,
    anchor: t === 1 ? to : from,
    lift: h,
  }
}
export type Stance = ReturnType<typeof platformStride>
export function platformStride(progress: number, out = false) {
  const step = clamp(progress / 0.797, 0, 1) * count
  const sit = ss(progress, 0.799, 0.945)
  const settle = ss(progress, 0.922, 1)
  const left = foot(step, -1, out),
    right = foot(step, 1, out)
  const u = clamp(step - 0.445 * ss(step, 0, 1) * (1 - ss(step, 11, 13)), 0, count)
  const i = Math.min(count - 1, Math.floor(u))
  const a = lerp(yaw(i, out), yaw(i + 1, out), u - i)
  const hip = path.getPoint(u / count)
  const lateral = 0.021 * Math.sin(step * Math.PI) * ss(step, 0, 1) * (1 - ss(step, 11, 13))
  hip.add(V(lateral, 0, 0).applyAxisAngle(up, a))
  hip.x += 0.477 * sit
  hip.z += 0.012 * sit
  const walking = ss(step, 0, 0.8) * (1 - ss(step, 10.5, 13))
  hip.y += lerp(0.911 - 0.029 * walking + 0.012 * walking * Math.cos(step * Math.PI * 2), 0.557, sit)
  const swing = left.sole.clone().sub(right.sole).applyAxisAngle(up, -a).z
  return { hip, a, sit, settle, feet: [left, right], swing: clamp(swing * 1.75, -1, 1) * walking }
}
export function hinge(root: Vector3, end: Vector3, pole: Vector3, above: number, below: number) {
  const axis = end.clone().sub(root)
  const distance = Math.max(0.001, axis.length())
  axis.multiplyScalar(1 / distance)
  pole.addScaledVector(axis, -pole.dot(axis)).normalize()
  const along = (above ** 2 - below ** 2 + distance ** 2) / (2 * distance)
  const depth = Math.sqrt(Math.max(0.00016, above ** 2 - along ** 2))
  return root.clone().addScaledVector(axis, along).addScaledVector(pole, depth)
}
