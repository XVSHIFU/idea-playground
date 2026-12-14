import { j, log, onStep, go, step, wait, look, record } from './ride'
import { Visit } from '../src/visit'
import { Vector3 } from 'three'
import { V, kmh } from '../src/track'
import {
  outbound,
  inbound,
  street,
  crossing,
  pierEnd,
  lengthOf,
  bank,
  LAKE,
  outer,
  deck,
} from '../src/lakeside'
import { Journey, turn } from '../src/journey'
import { loop } from '../src/site'
import assert from 'node:assert/strict'
import fs from 'node:fs'

const v = new Visit(j),
  stamps: Record<string, number> = {},
  snaps: Record<string, any> = {},
  sounds: any[] = []
const label = (name: string) => {
  record(name)
  stamps[name] = +j.seconds.toFixed(3)
}
const pose = (name: string) => (snaps[name] = structuredClone(log.at(-1)))
const exportDir = process.env.LAKE_DIR
function save(file: string, value: any) {
  if (exportDir) fs.writeFileSync(exportDir + '/' + file + '.json', JSON.stringify(value))
}
j.onCue = j.onStep = (q: string) => sounds.push([j.seconds, q])
onStep((f) => {
  v.step(1 / 60)
  f.moment = v.frame()
})
const travel = (s: number) => {
  while (j.travel < s && j.seconds < 150) step()
  assert(j.travel >= s)
}
function path(p: Vector3[], pitch = -0.061) {
  for (const b of p) {
    for (let i = 0; i <= 2100; i++) {
      const e = j.eye.p,
        dx = b.x - e.x,
        dz = b.z - e.z,
        d = Math.hypot(dx, dz)
      if (d < 0.1) break
      if (i === 2100) throw Error('blocked at ' + [e.x, e.z] + ' targeting ' + [b.x, b.z])
      const yaw = j.eye.yaw
      j.look(
        Math.max(-0.021, Math.min(0.021, turn(j.targetYaw, Math.atan2(-dx, -dz)))),
        (pitch - j.targetPitch) * 0.044,
      )
      step(
        (-Math.sin(yaw) * dx - Math.cos(yaw) * dz) / d,
        (Math.cos(yaw) * dx - Math.sin(yaw) * dz) / d,
        false,
      )
    }
  }
  wait(0.45)
}
function photograph(id: string, mm: number, ratio: number, focus: number) {
  const prev = [...j.eye.p.toArray(), j.eye.yaw, j.eye.pitch]
  v.togglePhoto()
  assert(v.photo)
  Object.assign(v.photo, { mm, ratio, focus, blur: 0.098, ev: -0.09 })
  wait(1.2)
  pose(id)
  sounds.push([j.seconds, 'camera'])
  wait(0.8)
  v.togglePhoto()
  assert(Math.abs(prev[3] - j.eye.yaw) < 1e-6 && Math.abs(prev[4] - j.eye.pitch) < 1e-6)
}
j.startLake()
label('青楓口発')
travel(498)
label('洞门')
look(0.54, 0.018, 2)
travel(533)
pose('tunnelEntry')
travel(552)
pose('tunnel')
travel(574)
pose('daylight')
travel(600)
look(1.611, 0.114, 3)
travel(645)
label('富士見')
travel(717)
pose('fuji')
travel(736)
v.act()
wait(1)
look(0.06, -0.044, 1.55)
go(-0.13, -5.135, false)
look(1.29, -0.19, 1.3)
go(-0.94, -5.39, false)
label('跨溪')
travel(819)
pose('streamApproach')
look(1.38, -0.534, 1.29)
travel(832)
pose('stream')
look(1.19, -0.365, 1.83)
travel(851)
pose('downstream')
look(1.43, -0.206, 1.12)
look(1.31, -0.061, 1.6)
travel(878)
pose('village')
travel(901)
label('水鏡駅着')
while (!j.docked && j.seconds < 116) step()
assert(j.docked && j.hold && j.travel === LAKE)
label('开门')
wait(2.1)
look(1.57, -0.115, 1.1)
go(-3.35, -5.135, false)
assert(j.outside && !j.leave())
label('站台')
pose('station')
look(3.07, -0.06, 1.44)
go(-3.35, 0, false)
look(1.55, -0.067, 1.43)
pose('exit')
label('出站')
path(street.slice(1, 4))
pose('lane')
path(street.slice(4, 7))
pose('street')
path(street.slice(7))
pose('approach')
label('木步桥')
path([V(-6, 0, crossing + 7.16)])
look(4.083, 0.008, 2.34)
wait(1)
pose('bridge')
photograph('horizontal', 50, 16 / 9, 33)
look(1.212, -0.183, 3.42)
pose('river')
wait(1.1)
path(outbound.slice(street.length, -1))
label('栈桥')
pose('pier')
path([V(-46.72, 0, 88.16)])
look(2.42, 0.002, 1.68)
pose('view')
photograph('portrait', 50, 9 / 16, 239)
assert(v.prompt.includes('坐'), v.prompt)
v.act()
wait(1.3)
assert(j.seat)
pose('jetty')
wait(2)
v.act()
wait(1.1)
look(-1.009, -0.096, 2.6)
label('返程')
path(inbound.slice(0, 4))
path(inbound.slice(4, 6))
pose('back')
path(inbound.slice(6, 10))
look(2.3, -0.037, 2.3)
assert(v.prompt.includes('坐'), v.prompt)
v.act()
wait(1.38)
assert(j.seat)
label('湖边长椅')
pose('bench')
for (const n of [1, 2, 3, 0]) {
  const locked = [
    j.travel,
    ...j.eye.p.toArray(),
    j.eye.yaw.toFixed(7),
    j.doors,
    j.hold,
    j.view,
    j.station.name,
    v.phase,
  ]
  v.season = n
  wait(2.34)
  assert.deepEqual(
    [j.travel, ...j.eye.p.toArray(), j.eye.yaw.toFixed(7), j.doors, j.hold, j.view, j.station.name, v.phase],
    locked,
  )
}
v.act()
wait(1)
look(0.02, -0.092, 2.42)
path(inbound.slice(10))
label('返回站台')
go(-3.35, -5.135, false)
look(-1.57, -0.117, 1.44)
go(-0.21, -5.135, false)
assert(!j.outside)
look(-3.1, -0.067, 1.55)
go(0.15, -2.99, false)
look(-1.57, -0.3, 1.5)
v.act()
wait(1.3)
assert(j.seat)
label('水鏡発')
v.act()
wait(3.8)
assert(!j.docked && j.doors === 0)
look(0.411, 0.036, 2.48)
wait(10)
assert(j.velocity > 0 && !j.lakeside)
const list = Object.keys(snaps)
const frames = log.filter((_, i) => i % 6 === 0)
save('passage', frames)
save('passage-audio', sounds)
save('shots', Object.values(snaps))
save('positions', snaps)
save('chapters', stamps)
console.log(
  stamps,
  list,
  j.seconds,
  'to shore / loop',
  lengthOf(outbound.slice(0, -1)),
  lengthOf(outbound) + lengthOf([pierEnd, ...inbound]),
)
