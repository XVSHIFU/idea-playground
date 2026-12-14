// Control tracks only. Same journey, actuation, collision and weather rules as the website.
import { Journey, idle } from '../../src/journey'
import { Visit } from '../../src/visit'
import { Calendar } from '../../src/almanac'
import { V } from '../../src/track'
import { writeFileSync } from 'node:fs'
import { MathUtils as M } from 'three'
const save = (name: string, data: unknown) =>
  writeFileSync(process.argv[2] + '/' + name + '.json', JSON.stringify(data))
let j = new Journey(),
  v = new Visit(j)
const fps = 12
const shot = () => ({
  d: j.travel,
  t: j.seconds,
  k: j.view,
  v: j.velocity,
  e: { ...j.eye, p: j.eye.p.toArray() },
  moment: v.frame(),
  phase: j.phase,
})
const trip: ReturnType<typeof shot>[] = [],
  hits: [number, string][] = []
j.rider = true
j.onCue = (cue) => hits.push([j.seconds, cue])
function step(keys = idle) {
  for (let n = 0; n < 120 / fps; n++) {
    j.tick(1 / 120, keys)
    v.calendar.step(1 / 120, v.season)
    v.step(1 / 120)
  }
}
for (let i = 0; i < 168 * fps; i++) {
  // one very small manual turn toward the aisle, with no changes in focal length
  const a = M.smoothstep(i / fps, 31, 36)
  j.aim(0.311 - 0.207 * a - j.targetYaw, 0.06 - 0.11 * a - j.targetPitch)
  trip.push(shot())
  step()
}
if (!trip.some((x) => x.moment.route!.aboard === 1) || j.cabinGuest !== 0 || j.travel < 935)
  throw Error('Incomplete route')
save('trip', trip)
save('events', hits)
console.log(hits.map(([k, v]) => [k.toFixed(1), v]))
save(
  'witness',
  [0, 41, 44, 46.8, 51, 80, 94, 96, 98, 100, 111, 131, 155, 163].map((n) => trip[Math.round(n * fps)]),
)
j = new Journey()
v = new Visit(j)
j.startLake()
j.rider = true
j.cabinGuest = 1
j.tick(9)
const near = []
for (let i = 0; i < 19 * fps; i++) {
  const t = i / fps
  if (i === 12) j.stand()
  const nearBag = 0.5 * M.smoothstep(t, 7, 9) * (1 - M.smoothstep(t, 10, 11.8))
  const mid = M.smoothstep(t, 1.2, 5.6)
  const d = V(0.83 - 0.137 * nearBag, 1.136 - 0.599 * nearBag, -3.89).sub(j.eye.p)
  const ahead = Math.atan2(-d.x, -d.z)
  const pitch = Math.atan2(d.y, Math.hypot(d.x, d.z))
  j.aim(M.lerp(0.311, ahead, mid) - j.targetYaw, M.lerp(0.06, pitch, mid) - j.targetPitch)
  const f =
    M.smoothstep(t, 2, 2.65) * (1 - M.smoothstep(t, 5.84, 6.43)) -
    0.82 * M.smoothstep(t, 12.9, 13.64) * (1 - M.smoothstep(t, 17.31, 18.1))
  const yaw = j.eye.yaw
  near.push(shot())
  step({ ...idle, forward: f * Math.cos(yaw), right: f * Math.sin(yaw) })
}
save('walk', near)
console.log([6, 9, 13, 18].map((n) => near[n * fps].e.p.map((x) => x.toFixed(2))))
for (const [name, dist] of [
  ['green', 23],
  ['valley', 670],
  ['still', 270],
  ['portal', 502],
] as const) {
  j = new Journey()
  v = new Visit(j)
  j.rider = true
  if (dist === 270) {
    while (!j.docked) j.tick(0.05)
    j.hold = true
  } else if (dist > 270) {
    j.startLake()
    j.tick(33)
    j.cabinGuest = 1
  }
  j.travel = dist
  j.eye.yaw = j.targetYaw = dist === 670 ? 1.415 : dist === 502 ? 0.072 : 0.311
  const frames = []
  for (let i = 0; i < (dist === 502 ? 14 : 7) * fps; i++) {
    if (i === fps) v.setWeather(dist === 670 ? 3 : 2, new Calendar(), name === 'portal')
    frames.push(shot())
    step()
  }
  save(name, frames)
}
