import { Journey, idle } from '../src/journey'
import { toWorld, stop, atLanding, loop } from '../src/site'
import { views } from '../src/views'
import assert from 'node:assert/strict'

for (let i = 0; i < 4; i++) {
  const j = new Journey()
  j.preset(i)
  j.tick(1.3)
  assert(j.eye.p.distanceTo(views[i].p) < 0.001)
  j.act()
  j.tick(1)
  assert(!j.seat && j.eye.p.z >= -5.36)
}

for (const end of [-1, 1]) {
  for (const side of [-0.28, 0, 0.28]) {
    const j = new Journey()
    j.tick(41)
    assert(j.docked && j.doors === 1)
    j.stand()
    j.tick(1)
    j.eye.p.set(-0.27, 1.638, 5.135 * end + side)
    const world = () =>
      j.outside ? toWorld(j.eye.p) : j.eye.p.clone().applyQuaternion(stop.orientation).add(stop.p)
    j.eye.yaw = j.targetYaw = Math.PI / 2
    for (const dir of [1, -1]) {
      const input = { ...idle, forward: dir }
      for (let i = 0; i < 101; i++) {
        const a = world()
        j.tick(1 / 60, input)
        assert(a.distanceTo(world()) < 0.029)
        if (j.inDoor) {
          assert(!j.leave())
          assert(!j.busy)
        }
      }
      j.tick(0.32)
      assert.equal(j.outside, dir === 1, JSON.stringify({ end, side, dir, at: j.eye.p.toArray() }))
      assert(j.hold && !j.inDoor && j.docked)
      if (j.outside) {
        j.preset(3)
        j.tick(240)
        assert(j.outside && j.docked && j.doors === 1)
      }
    }
    assert(j.leave())
    j.tick(6)
    assert(j.doors === 0 && j.velocity > 0)
  }
}

const auto = new Journey()
let visits = 0
const announcements: number[] = []
auto.onCue = (id) => {
  if (id === 'dwell') visits++
  if (id === 'arrive' || id === 'lakeArrive') announcements.push(auto.travel)
}
for (let t = 0; t < 4650; t++) {
  if (t === 130) auto.speed = 35
  if (t === 2760) auto.speed = 20
  auto.tick(0.1)
  if (auto.doors > 0) assert.equal(auto.velocity, 0)
}
assert(visits >= 2 && announcements.length >= 2)
for (let n = 1; n < announcements.length; n++)
  assert(Math.abs(announcements[n] - announcements[n - 1] - (n % 2 ? 665 : loop - 665)) < 0.14)
console.log('Four presets, both doorways, continuous crossings, waiting and lap service OK.')
