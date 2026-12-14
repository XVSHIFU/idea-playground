import assert from 'node:assert/strict'
import { Visit } from '../src/visit'
import { pixels } from '../src/calendar'
import { j, alight, go, wait, onStep } from './ride'

const v = new Visit(j)
onStep(() => v.step(1 / 60))
const cues: string[] = []
j.onCue = (id) => cues.push(id)
const hold = () => [
  j.phase,
  j.view,
  j.eye.p.toArray(),
  j.eye.yaw,
  j.eye.pitch,
  j.doors,
  j.travel,
  j.seat,
  j.hold,
  v.phase,
  v.frame().ritual,
]
function sweep() {
  const snapshot = hold()
  for (const n of [1, 2, 3, 0]) {
    v.season = n
    assert.deepEqual(hold(), snapshot)
  }
}
assert.deepEqual(pixels(16 / 9), [1920, 1080])
assert.deepEqual(pixels(9 / 16), [1080, 1920])
assert.deepEqual(pixels(3 / 2), [1920, 1280])
sweep()
const before = hold()
v.togglePhoto()
assert(v.photo && v.blocks)
v.act()
j.aim(11, 1)
v.togglePhoto()
assert.deepEqual(hold(), before)
alight()
go(-3.824, 3.589, false)
assert.equal(v.near, 'vend')
v.act()
v.dismiss()
assert.equal(v.phase, 'free')
for (let i = 0; i < 3; i++) {
  v.act()
  v.togglePhoto()
  assert(!v.photo && v.blocks)
  v.choose(i)
  assert(v.item === i)
  v.act()
  wait(1.5)
  assert(v.frame().phase === 'dispensing')
  sweep()
  wait(0.7)
  assert.equal(v.frame().phase, 'ready')
  if (i === 1) {
    go(-3.28, 1, false)
    assert(!v.near)
    assert(v.frame().ritual)
    go(-3.824, 3.589, false)
  }
  sweep()
  v.act()
  assert(v.frame().phase === 'inspect' && v.blocks)
  v.togglePhoto()
  assert(!v.photo)
  v.act()
  wait(2.2)
  assert.equal(v.frame().phase, 'free')
  assert(j.docked && j.outside && !j.leave())
}
for (const n of ['coin', 'pick', 'swallow']) assert.equal(cues.filter((s) => s === n).length, 3)
console.log('Visits: all drinks, uncollected bottle, photo and season state')
