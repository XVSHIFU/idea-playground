import assert from 'node:assert/strict'
import { Group, Vector3 } from 'three'
import { V } from '../src/track'
import { traveller } from '../src/traveller'
import { platformStride, secondsToBoard, benchZ } from '../src/footfall'
import { Visit } from '../src/visit'
import { Journey } from '../src/journey'
import { snapshot, restore } from '../src/memory'
const frame = new Group(),
  t = traveller(frame),
  m = t.model
const skin = m.geometry.getAttribute('skinIndex'),
  xyz = m.geometry.getAttribute('position')
const numbers = [-1, 1].map((s) => m.skeleton.bones.findIndex((b) => b.name === 'shoe' + s))
const markers = numbers.map((s) => {
  const vs: number[] = []
  for (let i = 0; i < xyz.count; i++)
    if (skin.getX(i) === s && Math.abs(xyz.getY(i) + 0.936) < 0.000001) vs.push(i)
  assert(vs.length >= 16)
  return vs
})
let max = 0,
  intervals = 0,
  soleError = 0,
  maxMove = 0
for (const out of [false, true]) {
  const contacts = new Map<string, Vector3>()
  let prev: Vector3 | undefined
  const N = Math.ceil(secondsToBoard * 120)
  for (let n = 0; n <= N; n++) {
    const tick = (out ? N - n : n) / N,
      p = platformStride(tick, out)
    t.pose(p, 24 + n / 120)
    frame.updateMatrixWorld(true)
    if (prev) maxMove = Math.max(maxMove, p.hip.distanceTo(prev))
    prev = p.hip
    for (const [i, f] of p.feet.entries()) {
      if (!f.contact) continue
      const key = i + '-' + f.anchor
      const previous = contacts.get(key)
      const centre = V()
      for (const point of markers[i]) {
        const v = m.applyBoneTransform(point, V().fromBufferAttribute(xyz, point)).applyMatrix4(m.matrixWorld)
        centre.add(v)
        soleError = Math.max(soleError, Math.abs(v.y - f.sole.y))
      }
      centre.multiplyScalar(1 / markers[i].length)
      if (previous) max = Math.max(max, centre.distanceTo(previous))
      else {
        intervals++
        contacts.set(key, centre)
      }
    }
  }
}
assert(max < 0.02 && soleError < 0.001 && maxMove < 0.035)
console.log('Contact', {
  intervals,
  driftMM: max * 1000,
  heightErrorMM: soleError * 1000,
  hipDelta: maxMove,
  tri: m.geometry.index!.count / 3,
})
for (const field of ['unmanned', 'quiet', 'rider'] as const) {
  const j = new Journey()
  j.rider = true
  while (!j.docked) j.tick(0.1)
  j.tick(1.45)
  assert(j.guestAtDoor && !j.leave())
  j[field] = field !== 'rider'
  assert(j.cabinGuest === 0 && !j.guestAtDoor && j.leave())
  const v = new Visit(j),
    n = new Visit(new Journey())
  restore(n, snapshot(v))
  assert(n.j[field] === j[field])
}
const j = new Journey()
j.eye.p.set(0.927, 1.195, benchZ)
j.rider = true
while (!j.docked) j.tick(0.1)
j.tick(7)
assert.equal(j.cabinGuest, 0)
const q = new Journey()
const orig = q.eye.p.clone()
q.preset(3)
q.tick(0.47)
assert(q.busy && orig.distanceTo(q.eye.p) > 0.1 && q.eye.yaw > 0.45 && q.eye.yaw < 1.18)
q.tick(0.5)
assert(!q.busy && Math.abs(q.eye.yaw - 1.439) < 0.01)
