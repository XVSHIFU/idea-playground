import assert from 'node:assert/strict'
import { Journey } from '../src/journey'
import { L, up, kmh } from '../src/track'
import { heading, loop, stop } from '../src/frame'
import { summerSun, daylight, windAt, pendulum, bellWorld } from '../src/weather'
import { limit } from '../src/quality'

const same = (x: number, y: number, tol = 1e-6) => assert(Math.abs(x - y) < tol, `${x} != ${y}`)
// Rotation and projection must be inverse transforms at the surveyed site.
const local = summerSun.clone().applyAxisAngle(up, -heading).divideScalar(summerSun.y)
same(local.x, 2.18)
same(local.z, -0.95)
const slow = new Journey(),
  fast = new Journey()
slow.speed = 20
fast.speed = 35
for (let i = 0; i < 4; i++) {
  slow.preset(i)
  slow.tick(6)
  fast.tick(6)
  same(fast.seconds, slow.seconds)
  same(daylight(stop.p, fast.seconds), daylight(stop.p, slow.seconds))
  assert(Math.abs(slow.travel - fast.travel) > 4)
}
const preview = new Journey()
preview.mode = 'preview'
preview.tick(181.5)
same(preview.seconds, 181.5)
same(preview.travel, ((kmh / 3.6) * 181.5) % (2 * L), 1e-4)
const rider = new Journey()
rider.hold = true
rider.tick(48)
assert(rider.docked)
const d = rider.travel
rider.tick(30)
same(rider.seconds, 78)
same(rider.travel, d)
rider.tick(4, undefined, false)
same(rider.seconds, 78)
assert(rider.leave())
rider.tick(206)
assert(rider.travel > loop)
same(rider.seconds, 284)
let maxStep = 0,
  min = 1,
  max = 0,
  rest = 0,
  hits = 0,
  peak = 0
for (let i = 0; i <= 60 * 360; i++) {
  const t = i / 60
  const intensity = daylight(stop.p, t)
  maxStep = Math.max(maxStep, Math.abs(daylight(stop.p, t - 1 / 60) - intensity))
  min = Math.min(intensity, min)
  max = Math.max(intensity, max)
  const w = windAt(bellWorld.x, bellWorld.z, t)
  if (w < 0.012) rest++
  peak = Math.max(w, peak)
  if (pendulum(t).swing > 0.296) hits++
}
assert(maxStep < 0.005 && min < 0.365 && max > 0.978)
assert(rest > 100 && hits > 0 && peak > 0.96)
// A crest takes 1.92 s to travel ten metres to the west.
for (let i = 0; i < 100; i++) same(windAt(0, 0, i), windAt(-10, 0, i + 1.92))
assert.deepEqual(
  [0, 1, 2].map((level) => limit('nyudo', level)),
  [2048, 4096, 6144],
)
console.log('July · world clock, cloud edge & gusts', {
  min,
  max,
  maxStep,
  restSeconds: rest / 60,
  bench: [60, 73, 94].map((t) => daylight(bellWorld, t)),
})

import { Calendar } from '../src/almanac'
import { Visit } from '../src/visit'
// Interrupt a fade, queue another change and cancel it. The first two
// layers must keep their current weight rather than snap to one endpoint.
{
  const car = new Journey()
  const trip = new Visit(car)
  trip.setWeather(1, new Calendar())
  car.tick(1.8)
  const partial = trip.frame().blend!.mix
  assert(partial > 0 && partial < 1)
  trip.setWeather(2, new Calendar())
  const origin = trip.frame().blend!.weights!
  same(origin[0], 1 - partial)
  same(origin[1], partial)
  trip.setWeather(3, new Calendar(), true)
  assert(trip.queued)
  trip.cancelQueued()
  assert(!trip.queued)
  assert.deepEqual(trip.frame().blend!.weights, origin)
  car.tick(4)
  trip.step(4)
  assert.equal(trip.frame().blend, undefined)
  assert.equal(trip.season, 2)
  assert(car.travel > 35)
}
