// Same physical path at a fixed input rate. These are controller metrics,
// not measurements of browser input latency or subjective comfort.
import assert from 'node:assert/strict'
import { Journey, idle } from '../src/journey'
import { sh, beta } from '../src/path'
import { walkFloor, atLanding } from '../src/site'
const dt = 1 / 60,
  move = { ...idle, forward: 1 }
function passenger() {
  const j = new Journey()
  j.tick(41)
  j.stand()
  j.tick(1)
  j.hold = true
  return j
}
function stair(shake: number) {
  const j = passenger()
  const p = sh(0, 1)
  j.eye.outdoors = true
  p.y = walkFloor(p.x, p.z)! + 1.638
  j.eye.p.copy(p)
  j.shake = shake
  j.eye.yaw = j.targetYaw = beta
  const heights: number[] = []
  for (let t = 0; t < 420; t++) {
    j.tick(dt, move)
    if (t >= 80) heights.push(j.eye.p.y)
  }
  assert(j.eye.p.y - p.y > 3.6)
  return heights
}
const withShake = stair(0.8),
  steady = stair(0)
const residual = withShake.map((y, i) => Math.abs(y - steady[i]))
const bob = Math.max(...residual) * 1000
const j = passenger()
j.shake = 0
j.eye.p.set(-0.27, 1.638, -5.135)
j.eye.yaw = j.targetYaw = Math.PI / 2
let peak = 0
const y = () => (j.outside ? j.eye.p.y : atLanding(j.eye.p).y)
for (const dir of [1, -1]) {
  for (let t = 0; t < 105; t++) {
    const prev = y()
    j.tick(dt, { ...move, forward: dir })
    peak = Math.max(peak, Math.abs(y() - prev) * 1000)
  }
  j.tick(0.5)
  assert.equal(j.outside, dir === 1)
}
const rider = new Journey()
rider.stand()
rider.tick(1)
rider.eye.yaw = rider.targetYaw = 0
rider.tick(1, move)
const speed = rider.motion.length()
const z = rider.eye.p.z
rider.tick(1)
const stop = z - rider.eye.p.z
console.log({ maxBobMillimeters: bob, maxCrossingDeltaMillimeters: peak, speed, stopMetres: stop })
assert(bob < 2 && peak < 2.3)
assert(speed > 1.47 && speed < 1.49 && stop > 0.035 && stop < 0.12)
