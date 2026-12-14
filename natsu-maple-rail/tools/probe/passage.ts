// Generate the 15 fps control tracks for five.mjs. The normal controller
// advances at 120 Hz, there are no skipped frames during either door action.
import { Journey, idle } from '../../src/journey'
import { Visit } from '../../src/visit'
import { platformStride } from '../../src/footfall'
import { V } from '../../src/track'
import { writeFileSync } from 'node:fs'
import { MathUtils as M } from 'three'
const store = (name: string, rows: object[]) =>
  writeFileSync(process.argv[2] + '/' + name + '.json', JSON.stringify(rows))
const ent: object[] = [],
  still: object[] = []
const j = new Journey(),
  v = new Visit(j)
j.rider = true
function frame() {
  return {
    d: j.travel,
    t: j.seconds,
    k: j.view,
    v: j.velocity,
    e: { ...j.eye, p: j.eye.p.toArray() },
    moment: v.frame(),
  }
}
function arrive(out: boolean) {
  j.hold = true
  while (!j.docked) j.tick(1 / 120)
  j.seat = false
  j.eye.p.set(0.07, 1.485, -1.66)
  j.eye.focal = 21.6
  for (let i = 0; i < 110; i++) {
    const pose = platformStride(j.cabinGuest, out)
    const dif = pose.hip.clone().sub(j.eye.p)
    j.aim(
      Math.atan2(-dif.x, -dif.z) - j.eye.yaw,
      -Math.atan2(-dif.y - 0.035, Math.hypot(dif.x, dif.z)) - j.eye.pitch,
    )
    const shot = frame()
    ent.push(shot)
    if ([0, 28, 50, 60, 73, 82, 105].includes(i)) still.push(shot)
    for (let k = 0; k < 8; k++) j.tick(1 / 120)
  }
}
arrive(false)
j.preset(0)
j.tick(1.1)
if (!j.leave()) throw Error('Doors blocked')
j.tick(4)
arrive(true)
store('boarding', ent)
store('rushes', still)
const close: object[] = []
const k = new Journey()
k.startLake()
Object.assign(j, k)
j.rider = true
j.cabinGuest = 1
j.tick(13)
for (let i = 0; i < 153; i++) {
  if (i === 10) j.stand()
  const mid = M.smoothstep(i, 11, 51),
    u = M.smoothstep(i, 43, 95)
  const d = V(0.9, 1.1, -3.88).sub(j.eye.p)
  const x = Math.atan2(-d.x, -d.z)
  j.aim(M.lerp(0.311, x, mid) - j.eye.yaw, 0.06 - 0.37 * mid - 0.049 * u - j.eye.pitch)
  close.push(frame())
  const f = M.smoothstep(i, 24, 32) * (1 - M.smoothstep(i, 92, 102))
  const yaw = j.eye.yaw
  for (let n = 0; n < 8; n++)
    j.tick(1 / 120, { ...idle, forward: f * Math.cos(yaw), right: f * Math.sin(yaw) })
}
console.log('end', j.eye.p.toArray())
store('closeup', close)
store(
  'sides',
  close.filter((_, i) => [32, 73, 95, 113, 142].includes(i)),
)

// One camera move, afternoon into autumn, a second camera move, then snow.
// before is the last opaque frame. No external images, retiming or AI interpolation.
const film: object[] = [],
  fps = 24
Object.assign(j, new Journey())
j.travel = 15.35
j.seconds = 2
for (let i = 0; i < fps * 13; i++) {
  if (i === 32) j.preset(1)
  if (i === 80) v.season = v.calendar.preset(3)
  if (i === 147) j.preset(3)
  if (i === 212) {
    v.season = 3
    v.calendar.hour = 13
    v.calendar.set(6, 3, true)
  }
  if (i === 274) j.preset(0)
  film.push({ ...frame(), cut: [80, 212].includes(i) })
  for (let h = 0; h < 5; h++) {
    j.tick(1 / (fps * 5))
    v.calendar.step(1 / (fps * 5), v.season)
  }
}
store('light', film)
