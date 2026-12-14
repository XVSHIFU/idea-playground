import assert from 'node:assert/strict'
import { Group, Vector3 } from 'three'
import { V } from '../src/track'
import { traveller } from '../src/traveller'
import { platformStride, secondsToBoard, benchZ } from '../src/footfall'
import { Visit } from '../src/visit'
import { Journey } from '../src/journey'
import { snapshot, restore } from '../src/memory'
import { readFileSync } from 'node:fs'
import { openActor } from '../src/company'
import { Triangle } from 'three'
import { Calendar } from '../src/almanac'
import { loop } from '../src/frame'
async function inspect(role: string) {
  const clip = readFileSync('public/mori/' + role + '.glb.gz')
  const frame = new Group(),
    t = traveller(frame, role === 'counter', await openActor(Uint8Array.from(clip).buffer)),
    m = t.model
  if (role === 'counter') {
    t.serve(0, 0, 0, 18)
    frame.updateMatrixWorld()
    assert(m.userData.dressed && m.skeleton.getBoneByName('lids'))
    return
  }
  const skin = m.geometry.getAttribute('skinIndex'),
    xyz = m.geometry.getAttribute('position')
  const markers = m.userData.soles as number[][]
  assert(markers.length === 2 && markers.every((v) => v.length >= 16))
  const point = (i: number) =>
    m.applyBoneTransform(i, V().fromBufferAttribute(xyz, i)).applyMatrix4(m.matrixWorld)
  const intervals = new Map<string, { points: Vector3[]; max: number }>()
  let drift = 0,
    gap = 0,
    lift = 0,
    swing = 0,
    hipStep = 0
  let previous: Vector3 | undefined
  const steps = Math.ceil(secondsToBoard * 120)
  for (const out of [false, true]) {
    previous = undefined
    for (let n = 0; n <= steps; n++) {
      const phase = (out ? steps - n : n) / steps,
        s = platformStride(phase, out)
      t.pose(s, 24 + n / 120)
      frame.updateMatrixWorld(true)
      if (previous) hipStep = Math.max(hipStep, previous.distanceTo(s.hip))
      previous = s.hip
      for (const [i, f] of s.feet.entries()) {
        const vs = markers[i].map(point)
        if (!f.contact) {
          swing++
          lift = Math.max(lift, f.lift)
          assert(Math.min(...vs.map((v) => v.y)) >= -0.0321)
          continue
        }
        const where = f.sole.x < -1.57 ? 'platform' : f.sole.x < -1.26 ? 'threshold' : 'car'
        const key = [out ? 'off' : 'on', i, f.anchor, where].join('.')
        if (!intervals.has(key)) intervals.set(key, { points: vs, max: 0 })
        const ref = intervals.get(key)!
        vs.forEach((v, k) => {
          ref.max = Math.max(ref.max, v.distanceTo(ref.points[k]))
          gap = Math.max(gap, Math.abs(v.y - f.sole.y))
        })
        drift = Math.max(drift, ref.max)
      }
    }
  }
  assert(lift > 0.99 && swing > 0 && hipStep < 0.035 && drift < 0.02 && gap < 0.001)
  console.log(
    role,
    'support intervals (mm)',
    JSON.stringify(
      Object.fromEntries(Array.from(intervals, ([key, v]) => [key, +(v.max * 1000).toFixed(5)])),
    ),
  )
  console.log('drift/height mm, swing samples', 1000 * drift, 1000 * gap, swing)
  // Locate real palm skin in bind space and test its posed distance to the
  // skinned canvas triangles (not the distance between two IK targets).
  t.pose(platformStride(1), 51.3, 702)
  frame.updateMatrixWorld(true)
  const ix = m.geometry.index!,
    canvas = m.skeleton.bones.findIndex((b) => b.name === 'canvas')
  const faces: Triangle[] = []
  for (let i = 0; i < ix.count; i += 3) {
    const a = ix.getX(i),
      b = ix.getX(i + 1),
      c = ix.getX(i + 2)
    if (skin.getX(a) === canvas) faces.push(new Triangle(point(a), point(b), point(c)))
  }
  const closest = V(),
    at = V()
  for (const side of [-1, 1]) {
    const hand = m.skeleton.bones.findIndex((b) => b.name === 'hand' + side)
    const base = V().setFromMatrixPosition(m.skeleton.boneInverses[hand].clone().invert())
    let d = Infinity,
      checked = 0
    for (let i = 0; i < xyz.count; i++)
      if (skin.getX(i) === hand) {
        at.fromBufferAttribute(xyz, i).sub(base)
        if (Math.abs(at.y + 0.064) > 0.024 || Math.abs(at.x) > 0.035 || at.z > 0.002) continue
        const p = point(i)
        checked++
        for (const f of faces) d = Math.min(d, f.closestPointToPoint(p, closest).distanceTo(p))
      }
    console.log(role, 'palm', side, 'mm', d * 1e3, checked)
    assert(d < 0.012 && checked > 0)
  }
  t.dispose()
}
async function exercise() {
  for (const name of ['daytrip', 'return', 'counter']) await inspect(name)
  const j = new Journey(),
    a = new Visit(j)
  j.startLake()
  j.company = 'rider'
  j.cabinGuest = 1
  a.setWeather(2, new Calendar(), true)
  assert(a.queued?.ready && a.season === 0)
  a.clearForecast()
  assert(!a.queued)
  a.setWeather(3, new Calendar(), true)
  let blended = false
  for (let i = 0; i < 490; i++) {
    j.tick(0.1)
    a.step(0.1)
    if (a.frame().blend) {
      assert(j.travel >= 539 && j.travel < 576)
      blended = true
    }
  }
  assert(blended && a.season === 3 && j.cabinGuest === 1)
  const json = JSON.parse(snapshot(a))
  const b = new Visit(new Journey())
  restore(b, JSON.stringify(json))
  assert(b.j.company === 'rider' && b.j.cabinGuest === 1)
  const data = Object.values(json).find((o: any) => o && o.rider) as any
  data.quiet = true
  data.unmanned = true
  restore(b, JSON.stringify(json))
  assert.equal(b.j.company, 'unmanned')
  assert.equal(b.j.cabinGuest, 0)
  delete data.unmanned
  restore(b, JSON.stringify(json))
  assert.equal(b.j.company, 'quiet')
  data.quiet = false
  delete data.rider
  restore(b, JSON.stringify(json))
  assert.equal(b.j.company, 'solo')
  for (let i = 1; i <= 2; i++) {
    j.travel = 270 + loop * i
    j.nextStop = 935 + loop * i
    const n = new Visit(new Journey())
    restore(n, snapshot(a))
    assert.equal(Math.floor(n.j.travel / loop), i)
  }
}
exercise().catch((e) => {
  console.error(e)
  process.exitCode = 1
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
