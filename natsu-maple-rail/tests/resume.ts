import assert from 'node:assert/strict'
import { Journey } from '../src/journey'
import { Visit } from '../src/visit'
import { writeSlot, snapshot, restore } from '../src/memory'
import { length, quayFloor, seaSeats, dockPath, shop, sharedFloor } from '../src/coast'
import { V } from '../src/track'
function arrive(harbor = true) {
  const j = new Journey()
  j.startSea()
  if (!harbor) j.dir = -1
  for (let n = 0; !j.docked && n < 3010; n++) j.tick(0.1)
  assert(j.docked && j.branch && j.travel === 935)
  j.tick(12)
  assert(j.coastEnd === harbor)
  j.seat = false
  j.eye.outdoors = j.landed = true
  return j
}
function place(j: Journey, x: number, z: number) {
  const y = j.coastEnd ? quayFloor(x, z) : sharedFloor(x, z)
  assert(y != null, 'floor ' + x + ',' + z)
  j.eye.p.set(x, y + 1.638, z)
}
function home(j: Journey) {
  const pos = j.eye.p.toArray()
  assert(j.returnHome())
  for (let n = 0; j.home.length && n < 2500; n++) j.tick(0.1)
  assert(!j.outside && !j.inDoor && !j.home.length, 'return ' + pos + ' stopped ' + j.eye.p.toArray())
  assert(j.leave())
  j.tick(4.4)
  assert(j.doors === 0 && j.velocity > 0)
}
const v = new Visit(arrive())
v.season = 3
v.calendar.hour = 23.874
v.calendar.rate = 60
v.calendar.set(5, 3, true)
v.pending = 1
v.waiting = true
for (const item of [...dockPath, ...shop]) {
  const j = v.j
  place(j, item.x, item.z)
  const w = new Visit(new Journey())
  restore(w, snapshot(v))
  assert(w.j.eye.p.distanceTo(j.eye.p) < 0.01)
  assert(w.pending === 1 && w.waiting && w.calendar.weather === 5 && w.j.branch && w.j.doors === 1)
  home(w.j)
}
for (const b of seaSeats) {
  const j = v.j
  let success = false
  for (const [off, dz] of [
    [-0.86, 0],
    [0.86, 0],
    [0, -1.44],
    [0, 1.44],
  ]) {
    if (quayFloor(b.x + off, b.z + dz) == null) continue
    place(j, b.x + off, b.z + dz)
    if (!j.station.nearBench(j.eye.p.x, j.eye.p.z)) continue
    j.act()
    j.tick(1.2)
    assert(j.seat)
    const w = new Visit(new Journey())
    restore(w, snapshot(v))
    assert(w.j.seat && w.j.outside && w.j.branch)
    home(w.j)
    j.act()
    j.tick(1.2)
    success = true
    break
  }
  assert(success, 'bench ' + JSON.stringify(b))
}
v.j.hour = v.calendar.hour = 20.27
assert(!v.j.free(-30, -4.32))
for (const second of [true, false]) {
  for (const [x, z] of [
    [-14, -29],
    [-14, -7],
    [-3.4, -5.135],
    [-14, 0],
    [-34.8, 48],
    [-11, 57],
    [-46.7, 88.2],
  ]) {
    const j = arrive(false)
    j.branch = second
    place(j, x, z)
    const before = new Visit(j)
    before.calendar.hour = 22.21
    before.calendar.set(4, 0, true)
    const w = new Visit(new Journey())
    restore(w, snapshot(before))
    home(w.j)
    assert(w.j.branch === second)
  }
}
const j = arrive()
j.eye.outdoors = false
j.eye.p.set(-1.31, 1.63, 5.135)
assert(!j.leave())
const w = new Visit(new Journey())
restore(w, snapshot(new Visit(j)))
assert(!w.j.inDoor && !w.j.outside && w.j.branch && w.j.docked)
w.j.leave()
w.j.tick(1.8)
assert(w.j.phase === 'closing')
restore(w, snapshot(w))
assert(w.j.docked && w.j.hold && w.j.doors === 1)
for (let view = 0; view < 4; view++) {
  const j = new Journey()
  j.preset(view)
  j.tick(1.1)
  const next = new Visit(new Journey())
  restore(next, snapshot(new Visit(j)))
  assert(next.j.seat && next.j.eye.p.distanceTo(j.eye.p) < 0.0001)
}
const json = snapshot(w)
assert.throws(() => restore(w, json.replace('"version":10', '"version":9')))
assert.throws(() => restore(w, json.replace('"speed":28', '"speed":908')))
assert.throws(() =>
  writeSlot(
    {
      setItem() {
        throw new Error('QuotaExceededError')
      },
    },
    'manual',
    json,
  ),
)
assert(w.j.coastEnd && w.j.docked && w.j.doors === 1)
for (let speed of [20, 28.827, 35]) {
  const j = new Journey()
  j.startSea()
  j.rider = true
  j.speed = speed
  for (let n = 0; n < 4; n++) {
    while (!j.docked) j.tick(0.2)
    assert(j.bDistance === (n % 2 === 0 ? length : 0))
    j.tick(1.78)
    if (n % 2 === 0) assert(j.guestAtDoor && !j.leave())
    j.tick(22)
    assert(j.docked && j.leave())
    j.tick(4.7)
  }
}
console.log('Branch turnarounds, safe restore, seat reservations, pending drink & auto return OK')
