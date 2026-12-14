// Run after tools/test.mjs "$D/tour". All viewpoints are passenger poses.
// The regular walking film uses the *unchanged* 4.0 input trajectory.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { j, alight, log, look, go, wait } from '../../tests/ride'
import { Journey } from '../../src/journey'
import { pendulum } from '../../src/weather'
const dir = process.env.D + '/'
const frames = JSON.parse(fs.readFileSync(dir + 'tour.json', 'utf8')).filter(
  (_: any, i: number) => i % 4 === 0,
)
const events = JSON.parse(fs.readFileSync(dir + 'tour-audio.json', 'utf8'))
function save(name: string, a: unknown) {
  fs.writeFileSync(dir + name + '.json', JSON.stringify(a))
}
const walk = frames.slice(43 * 15, 143 * 15)
save('walk41', walk)
save(
  'walk41-audio',
  events.filter(([t]: [number]) => t >= 43 && t < 143),
)
// A stationary view from a point in the curve, after looking up.
const bend = frames[108 * 15]
const sky = Array.from({ length: 15 * 34 }, (_, i) => ({
  ...bend,
  t: bend.t + i / 15,
  e: { ...bend.e, yaw: 3.61, pitch: 0.26 },
}))
save('sky41', sky)
save('sky41-audio', [])
const ride = new Journey()
const car = Array.from({ length: 15 * 30 }, (_, i) => {
  ride.tick(i === 0 ? 1 / 60 : 1 / 15)
  return {
    t: ride.seconds,
    d: ride.travel,
    v: ride.velocity,
    k: ride.view,
    e: { ...ride.eye, p: ride.eye.p.toArray() },
  }
})
save('train41', car)
save('train41-audio', [])
// Step off the train and actually sit down. Allow head motion to settle.
alight()
go(-3.38, -4.8, false)
go(-4.44, -4.8, false)
j.act()
wait(1.6)
assert(j.seat && j.outside && j.docked)
look(-0.545, 0.143, 1.5)
wait(58 - j.seconds)
log.length = 0
wait(36)
const bench = log.filter((_, i) => i % 4 === 0)
assert(bench.every((row) => row.v === 0 && row.e.outdoors))
save('bench41', bench)
save('bench41-audio', [])
const bells: number[] = []
for (const row of bench)
  if (pendulum(row.t).swing > 0.296 && row.t > (bells.at(-1) ?? 0) + 3.91) bells.push(row.t)
console.log('chime', bells)
const court = JSON.parse(fs.readFileSync(dir + 'pair.json', 'utf8'))[6]
save('stills', [
  car[90],
  sky[0],
  bench[0],
  frames[85 * 15],
  frames[119 * 15],
  frames[Math.round(149.8 * 15)],
  { ...court, e: { ...court.e, yaw: 1.925, pitch: 0.172 } },
  frames[109 * 15],
  frames[122 * 15],
  bench[225],
  sky[493],
])
