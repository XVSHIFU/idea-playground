// Reproduce both passes with the real Journey clock. Sampling controls output cost only.
import { writeFileSync } from 'node:fs'
import { Journey, idle } from '../../src/journey'
import { Visit } from '../../src/visit'
import { Calendar } from '../../src/almanac'
import { V } from '../../src/track'
import { loop, platform } from '../../src/frame'
import { sh, beta, run, entry } from '../../src/path'
import { MathUtils as M } from 'three'
const save = (name: string, data: unknown) =>
  writeFileSync(process.argv[2] + '/' + name + '.json', JSON.stringify(data))
let j: Journey,
  v: Visit,
  hits: [number, string][] = [],
  fps = 12
function begin() {
  j = new Journey()
  v = new Visit(j)
  hits = []
  j.onCue = (c) => hits.push([j.seconds, c])
  j.onStep = (c) => hits.push([j.seconds, c])
}
function tick(f = 0, r = 0, n = 120 / fps) {
  for (let k = 0; k < n; k++) {
    j.tick(1 / 120, { ...idle, forward: f, right: r })
    v.calendar.step(1 / 120, v.season)
    v.step(1 / 120)
  }
}
function shot(area = '') {
  return {
    area,
    d: j.travel,
    t: j.seconds,
    k: j.view,
    v: j.velocity,
    e: { ...j.eye, p: j.eye.p.toArray() },
    moment: v.frame(),
    phase: j.phase,
  }
}
function turn(y: number, p: number) {
  j.eye.yaw = j.targetYaw = y
  j.eye.pitch = j.targetPitch = p
}
begin()
const commute = []
for (let n = 0; j.travel < (process.env.TWO ? 2 * loop + 4 : loop + 334) && n < 120 * 600; n++) {
  const s = j.travel % loop,
    lap = j.travel >= loop ? 'return' : 'first'
  if (
    (process.env.TWO
      ? n % 240 === 0 ||
        (n % 120 === 0 && (s < 91 || (s > 518 && s < 826))) ||
        (s > 890 && s < 945 && n % 72 === 0)
      : n % 120 === 0) ||
    (s > 196 &&
      s < 320 &&
      n % (j.docked ? 120 : j.phase === 'opening' || j.phase === 'closing' ? 20 : 48) === 0)
  )
    commute.push(shot(s > 196 && s < 320 ? lap + '/' + j.phase : 'track'))
  tick(0, 0, 1)
}
save('commute', commute)
function stop() {
  while (!j.docked && j.seconds < 60) tick()
  j.hold = true
  hits = []
}
function foot(p: ReturnType<typeof V>, yaw: number, pitch: number) {
  j.seat = false
  j.eye.outdoors = true
  j.eye.p.copy(p)
  turn(yaw, pitch)
}
function byLake() {
  j.startLake()
  while (!j.docked && j.seconds < 165) tick()
  j.hold = true
  hits = []
  foot(V(-47.57, -5.05, 87.53), 2.42, 0.015)
}
const change = []
for (const part of ['platform', 'grove', 'exit', 'water', 'cycle']) {
  begin()
  if (part === 'platform' || part === 'cycle') {
    stop()
    turn(2.45, 0.09)
  }
  if (part === 'water') byLake()
  if (part === 'exit') {
    j.startLake()
    while (j.travel < 502) tick()
  }
  if (part === 'grove') j.travel = 67
  for (const season of part === 'cycle'
    ? Array.from({ length: 20 }, (_, i) => (i + 1) % 4)
    : [part === 'exit' ? 3 : 2]) {
    const end = part === 'exit' ? 12 : part === 'cycle' ? 3 : 4.4
    for (let i = 0; i < Math.round(fps * end); i++) {
      if (i === 3) v.setWeather(season, new Calendar(), part === 'exit')
      if (i % (part === 'cycle' ? 12 : 3) === 0 || i === Math.round(fps * end) - 1) change.push(shot(part))
      tick()
    }
  }
}
save('shifts', change)
const plates = []
for (const key of ['spring', 'summer', 'fall', 'snow', 'fuji']) {
  begin()
  if (key === 'spring') {
    v.season = v.calendar.preset(0)
    v.calendar.hour = 7.23
    v.calendar.fog = 0.54
    j.travel = 151
    j.eye.p.set(0.92, 1.193, 2.21)
    turn(1.27, 0.043)
  } else if (key === 'summer') {
    stop()
    const p = sh(0.09, -2.21)
    p.y = entry.y + 1.64
    foot(p, beta, 0.305)
  } else if (key === 'fall') {
    byLake()
    v.season = 2
    v.calendar.hour = 15.82
    foot(V(-6, -3.732, 78.48), 4.1, 0.016)
  } else if (key === 'snow') {
    stop()
    v.season = v.calendar.preset(4)
    foot(V(-3.94, 1.64 + platform(10.2), 10.2), -0.34, 0.01)
  } else {
    j.startLake()
    while (j.travel < 497) tick()
    v.season = 3
    j.eye.p.set(0.92, 1.193, 2.21)
    turn(1.405, 0.097)
  }
  const frames = [],
    dur = key === 'fuji' ? 33 : key === 'spring' ? 32 : 26
  for (let i = 0; i < fps * dur; i++) {
    const t = i / fps
    if (key === 'spring') turn(1.27 + 1.292 * M.smoothstep(t, 14, 24), 0.04 + 0.048 * M.smoothstep(t, 15, 22))
    if (key === 'summer') turn(beta, 0.305 - 0.198 * M.smoothstep(t, 12, 18))
    if (key === 'fall')
      turn(4.13 - 3.155 * M.smoothstep(t, 3, 23), 0.007 - 0.067 * Math.sin((Math.PI * t) / dur))
    if (key === 'snow') turn(-0.34 - 0.408 * M.smoothstep(t, 6, 21), 0.019)
    if (key === 'fuji') turn(1.405 + 0.23 * M.smoothstep(t, 19, 31), 0.097)
    frames.push(shot(key))
    tick(key === 'summer' ? 0.737 * (M.smoothstep(t, 1, 2) - M.smoothstep(t, 15.6, 16.9)) : 0)
  }
  console.log(
    key,
    frames[0].e.p,
    frames.at(-1)!.e.p,
    j.travel,
    hits.filter(([_, cue]) => cue === 'dwell').length,
  )
  save(key, frames)
  save(key + '-audio', hits)
  for (let i of [0, 0.4, 0.73, 0.97]) plates.push(frames[Math.floor(i * frames.length)])
}
save('plates', plates)
console.log({ entry, run, length: commute.length, shifts: change.length })
if (process.env.TWO) {
  begin()
  j.startSea()
  while (!j.docked && j.seconds < 200) tick()
  if (!j.coastEnd) throw Error('missed terminus')
  v.calendar.hour = 17.96
  hits = []
  foot(V(-82.13, -2.489, 88.6), Math.PI, -0.123)
  const harbour = [],
    a = j.seconds
  let next = 0
  const path = [
    [-82, 104.8],
    [-101.48, 104.83],
  ]
  for (let i = 0; i < fps * 37; i++) {
    const t = j.seconds - a
    const yaw = Math.PI - 1.566 * M.smoothstep(t, 8.2, 12.5) + 2.016 * M.smoothstep(t, 19.7, 25.94)
    turn(yaw, -0.094 - 0.183 * M.smoothstep(t, 20.5, 26.13))
    harbour.push(shot('汐見'))
    if (next < 2) {
      const [x, z] = path[next],
        dx = x - j.eye.p.x,
        dz = z - j.eye.p.z
      const d = Math.hypot(dx, dz)
      if (d < 0.116) next++
      tick((-dx * Math.sin(yaw) - dz * Math.cos(yaw)) / d, (dx * Math.cos(yaw) - dz * Math.sin(yaw)) / d)
    } else tick()
  }
  console.log('汐見', j.eye.p, next)
  if (next !== 2) throw Error('quay not reached')
  save('port', harbour)
  save('port-audio', hits)
}
