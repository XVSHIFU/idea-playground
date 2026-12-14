// Real inputs are integrated at 60 Hz. Pose logs are consumed by the
// deterministic GL capture tool, never by the interactive controller.
import { Visit } from '../src/visit'
import { loop } from '../src/frame'
import { onStep, j, step, wait, log, go, look, alight, record, board } from './ride'
import { length, section, beta, run, sh, park, rest } from '../src/path'
import { turn } from '../src/journey'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
const events: any[] = []
const emit = (event: string) => events.push([j.seconds, event])
j.onCue = emit
j.onStep = emit
j.onMessage = emit
function follow(a: Vector3[], fast = true, pitch = -0.086) {
  for (let i = 0; i < a.length; i++) {
    const p = a[i],
      b = a[Math.min(i + 3, a.length - 1)]
    for (let n = 0; n < 450; n++) {
      const here = j.eye.p,
        dx = p.x - here.x,
        dz = p.z - here.z,
        dist = Math.hypot(dx, dz)
      if (dist < 0.24) break
      const desired = Math.atan2(here.x - b.x, here.z - b.z)
      const target = turn(j.targetYaw, desired)
      j.look(Math.max(-0.025, Math.min(0.025, target)), (pitch - j.targetPitch) * 0.057)
      const yaw = j.eye.yaw
      step(
        (-dx * Math.sin(yaw) - dz * Math.cos(yaw)) / dist,
        (dx * Math.cos(yaw) - dz * Math.sin(yaw)) / dist,
        fast,
      )
      if (n === 449)
        throw Error('Walking stopped at ' + here.toArray() + ' toward ' + p.toArray() + ' waypoint ' + i)
    }
  }
  wait(0.32)
}
const path = Array.from({ length: 110 }, (_, i) => section((i * length) / 109).p)
const stairs = Array.from({ length: 27 }, (_, i) => sh(0, -2.7 + i * 0.7))
const v = new Visit(j)
const photos: any[] = [],
  marks: Record<string, number> = {}
const mark = (id: string) => {
  record(id)
  marks[id] = +j.seconds.toFixed(2)
}
onStep((f) => {
  v.step(1 / 60)
  f.moment = v.frame()
  f.prompt = v.prompt
})
function changeSeason(n: number) {
  const snapshot = () => [
    j.travel,
    j.phase,
    j.eye.p.toArray(),
    j.eye.yaw,
    j.view,
    j.seat,
    j.hold,
    j.doors,
    j.outside,
    v.phase,
  ]
  const old = snapshot()
  v.season = n
  assert.deepEqual(old, snapshot())
}
function photo(mm: number, ratio: number, focus: number, ev = 0) {
  let { yaw, pitch } = j.eye
  const p = j.eye.p.clone()
  v.togglePhoto()
  assert(v.photo)
  Object.assign(v.photo, { mm, ratio, focus, ev, blur: 0.35 })
  wait(1.1)
  photos.push(log.at(-1))
  emit('camera')
  wait(0.65)
  v.togglePhoto()
  assert(!v.photo)
  assert.equal(j.eye.yaw, yaw)
  assert.equal(j.eye.pitch, pitch)
  assert(p.distanceTo(j.eye.p) < 0.024)
}
alight()
assert(!j.leave())
mark('售货机')
look(2.814, -0.26, 1.408)
go(-3.824, 3.589, false)
look(Math.PI / 2, -0.284, 1.13)
assert.equal(v.near, 'vend')
v.act()
wait(1.16)
v.choose(1)
wait(0.51)
look(Math.PI / 2, -0.768, 0.953)
wait(1.32)
assert.equal(v.phase, 'ready')
v.act()
wait(1.26)
for (let i = 0; i < 153; i++) {
  v.spin = Math.sin((i / 153) * Math.PI) * 2.06
  step()
}
v.act()
wait(2.25)
assert.equal(v.phase, 'free')
mark('候车长椅')
look(3.042, -0.151, 1.6)
go(-3.55, 7.18, false)
go(-4.385, 7.18, false)
v.act()
wait(0.923)
assert(j.seat && j.outside)
look(-0.808, 0.113, 1.98)
wait(2.5)
for (let i of [1, 2, 3, 0]) {
  changeSeason(i)
  wait(1.49)
}
v.act()
wait(1.08)
go(-3.55, 6.54, false)
look(0.01, -0.09, 1.22)
go(-3.36, 0.98, false)
look(Math.PI / 2, -0.06, 1.1)
mark('离开站台')
record('穿过木造站房')
go(-10.68, 1, false)
record('沿青枫小路前行')
follow(path, false)
record('青楓神社   参道')
look(beta, 0.213, 1.84)
wait(1.22)
record('沿石阶上行')
follow(stairs, false, 0.127)
record('神社庭院')
go(...xz(sh(0, run + 3.84)), false)
look(beta + 0.877, -0.14, 1.123)
go(...xz(sh(-1.75, run + 3.07)), false)
look(beta - 0.58, 0.08, 1.92)
go(...xz(sh(0.39, run + 5.086)), false)
look(beta, 0, 0.75)
mark('摇铃参拜')
assert.equal(v.near, 'pray')
v.act()
wait(4.57)
mark('绘马与御神签')
go(...xz(sh(0, run + 3.26)), false)
look(beta - 1.26, -0.096, 1.26)
go(...xz(sh(4.21, run + 3.161)), false)
look(beta, -0.268, 1.19)
go(...xz(sh(4.245, run + 4.76)), false)
assert.equal(v.near, 'slip')
v.act()
wait(4.63)
assert.equal(v.phase, 'paper')
v.act()
look(beta + 3.08, -0.139, 2.1)
go(...xz(sh(4.86, run + 2.23)), false)
v.act()
wait(1.1)
assert(j.seat)
mark('庭院静坐')
look(beta + 2.09, 0.036, 1.3)
wait(1.52)
v.act()
wait(1.02)
go(...xz(sh(0.24, run + 2.25)), false)
look(beta + Math.PI, -0.218, 1.42)
mark('摄影')
photo(35, 1.5, 9, -0.14)
record('回望铁路')
look(beta + Math.PI, -0.265, 2.74)
go(...xz(sh(0, run + 0.6)), false)
look(beta + Math.PI, -0.369, 0.83)
wait(1.1)
record('沿原路返回')
follow(stairs.slice(0, -4).reverse(), false, -0.328)
look(section(length - 2).yaw + Math.PI, -0.118, 1.42)
follow(path.slice().reverse())
record('返回青楓口駅')
go(-3.36, 1)
board()
mark('再出发')
j.preset(0)
wait(1.8)
j.preset(1)
wait(1.8)
j.preset(2)
wait(7)
j.preset(0)
wait(2.5)
changeSeason(1)
while (j.travel < 592) step()
j.preset(3)
wait(1.7)
changeSeason(0)
mark('山谷与富士山')
while (j.travel < 825) step()
changeSeason(2)
while (j.travel < 1030) step()
j.preset(0)
wait(2)
changeSeason(3)
while (j.travel < 1264) step()
changeSeason(0)
while (j.travel < loop + 0.21) step()
assert(!j.outside && j.seat && j.velocity > 0 && j.doors === 0)
mark('一圈结束')
console.log({ marks })
const out = process.argv[2] || '/tmp/circuit'
const save = (id: string, value: any) => fs.writeFileSync(out + '-' + id + '.json', JSON.stringify(value))
save('marks', marks)
save('photos', photos)
function segment(name: string, t0: number, t1: number, fps: number) {
  const frames = log.filter((f, i) => i % (60 / fps) === 0 && f.t >= t0 && f.t < t1)
  save(name, frames)
  save(
    name + '-audio',
    events.filter(([n]) => n >= t0 && n < t1),
  )
}
segment('tour410', 0, 1e4, 10)
segment('valley410', log.find((f) => f.d >= 613).t, log.find((f) => f.d >= 821).t, 12)
segment('drink410', marks['售货机'], marks['候车长椅'], 12)
segment('pray410', marks['摇铃参拜'] - 1.36, marks['庭院静坐'] - 2.8, 12)
fs.writeFileSync(out + '.json', JSON.stringify(log))
fs.writeFileSync(out + '-audio.json', JSON.stringify(events))
console.log({ distance: length, frames: log.length, seconds: j.seconds, cues: events.length })
function xz(p: Vector3): [number, number] {
  return [p.x, p.z]
}
