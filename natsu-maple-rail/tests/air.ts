import assert from 'node:assert/strict'
import { Calendar, solar, ticks } from '../src/almanac'
import { Visit } from '../src/visit'
import { Journey } from '../src/journey'
const j = new Journey(),
  v = new Visit(j),
  a = v.calendar
j.startLake()
a.hour = 23.9
a.rate = 60
a.set(4, 0)
for (let i = 0; i < 1200; i++) {
  a.step(0.1, 0, Number(j.travel > 528 && j.travel < 576))
  j.tick(0.1)
}
assert(j.docked && j.hold && j.travel === 935 && a.wet > 0.74 && Math.abs(a.hour - 1.9) < 0.001)
a.set(0, 0)
for (let i = 0; i < 240; i++) a.step(0.1, 0)
assert(a.wet > 0.54 && a.rain < 0.01 && a.glass > 0.05)
a.step(600, 0)
assert(a.wet < 0.01)
for (let s = 0; s < 4; s++) {
  for (let i = 0; i < 1440; i++) {
    a.hour = i / 60
    const sun = solar(a.frame(s), s)
    assert(Number.isFinite(sun.visibility) && sun.power >= 0)
    if (sun.sun.y <= 0) assert.equal(sun.power, 0)
  }
}
console.log('Seasonal sun, rain decay and midnight in transit OK')
