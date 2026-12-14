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

j.rider = true
const v = new Visit(j),
  stamps: Record<string, number> = {},
  snaps: Record<string, any> = {},
  sounds: any[] = []
const label = (name: string) => {
  record(name)
  stamps[name] = +j.seconds.toFixed(3)
}
const pose = (name: string) => (snaps[name] = structuredClone(log.at(-1)))
const exportDir = process.env.TIDE_DIR
function save(file: string, value: any) {
  if (exportDir) fs.writeFileSync(exportDir + '/' + file + '.json', JSON.stringify(value))
}
j.onCue = j.onStep = (q: string) => sounds.push([j.seconds, q])
onStep((f) => {
  v.step(1 / 60)
  v.calendar.step(1 / 60, v.season)
  j.hour = v.calendar.hour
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
import * as c from '../src/coast'
import { snapshot, restore } from '../src/memory'
const until = (fn: () => boolean, timeout = 260) => {
  const start = j.seconds
  while (!fn() && j.seconds - start < timeout) step()
  assert(fn(), 'timeout ' + j.seconds + ' at ' + j.station.name + ' s=' + j.bDistance + ' phase=' + j.phase)
}
function begin() {
  assert(!j.outside && !j.seat)
  go(-0.14, -2.89, false)
  look(-Math.PI * 0.5, -0.24, 1.21)
  v.act()
  wait(1.33)
  assert(j.seat)
  v.act()
  wait(3.84)
  assert(!j.docked && j.velocity > 0)
}
function out(z = -5.135) {
  if (j.seat) {
    v.act()
    wait(1)
  }
  look(z < 0 ? 0 : Math.PI, -0.09, 1.36)
  go(-0.14, z, false)
  look(Math.PI / 2, -0.16, 1.26)
  go(-1.12, z, false)
  assert(j.inDoor && !j.leave())
  if (j.seaCar) {
    go(-1.32, z, false)
    while (!j.outside) step(1)
    go(-14, -25 + z, false)
  } else go(-3.37, z, false)
  assert(j.outside && !j.leave())
}
function boarding() {
  look(-1.57, -0.1, 1.42)
  go(-11.49, -19.865, false)
  until(() => !j.outside, 2)
}
function enterSea() {
  path([V(-3.4), V(-10.62), V(-14), V(-14, 0, -19.865)])
  look(-1.57, -0.095, 1.2)
  pose('platform2')
  go(-11.48, -19.865, false)
  assert(!j.leave())
  for (let i = 0; j.outside && i < 96; i++) step(1)
  assert(j.branch && !j.outside)
  go(-0.2, 5.135, false)
}
v.calendar.hour = 7.15
v.calendar.rate = 60
j.hold = true
until(() => j.docked)
out(5.135)
go(-4.04, 3.58, false)
assert.equal(v.near, 'vend')
v.act()
v.choose(0)
wait(2.4)
v.act()
wait(0.8)
v.act()
wait(2.47)
go(-3.35, 5.135, false)
go(-0.17, 5.135, false)
begin()
j.hold = true
label('青楓口')
look(0.3, 0.04, 1.7)
until(() => j.docked)
label('水鏡')
out()
label('换乘')
enterSea()
look(0, -0.08, 1.5)
begin()
label('潮風線')
look(0.39, 0.004, 2.7)
until(() => j.bDistance >= 260)
pose('fields')
until(() => j.bDistance >= 410)
pose('mountain')
until(() => j.bDistance > 532)
look(1.395, -0.124, 3.4)
label('海窗')
for (let i of [648, 729, 766, 832, 887, 944, 991, 1060, 1109]) {
  until(() => j.bDistance > i)
  pose('coast' + i)
}
until(() => j.docked)
assert(j.coastEnd)
label('汐見')
out()
look(1.56, 0.003, 1.21)
go(-3.39, 0, false)
pose('shiomi')
label('散步')
path(c.dockPath.slice(1, 4))
look(0.022, -0.04, 1.83)
pose('shop')
path(c.shop.slice(1))
assert.equal(v.near, 'shop')
v.act()
wait(0.8)
v.buyBottle(2)
wait(1.8)
pose('soda')
v.act()
wait(2.26)
path([c.shop[1], c.shop[0]])
path(c.dockPath.slice(4, 7))
label('沙滩')
pose('sand')
path(c.dockPath.slice(7, 9))
look(1.51, -0.073, 1.83)
pose('sun')
photograph('beach', 35, 16 / 9, 69)
path(c.dockPath.slice(9, 13))
pose('quay')
path(c.dockPath.slice(13, 16))
look(-1.17, -0.051, 2.11)
pose('port')
label('堤岸')
wait(1)
const raw = snapshot(v)
if (exportDir) fs.writeFileSync(exportDir + '/restore.json', raw)
const reloaded = new Visit(new Journey())
restore(reloaded, raw)
assert(reloaded.j.coastEnd && reloaded.j.doors === 1 && reloaded.j.eye.p.distanceTo(j.eye.p) < 0.01)
assert(reloaded.j.eye.yaw === j.eye.yaw && reloaded.calendar.hour === v.calendar.hour)
restore(v, snapshot(reloaded))
wait(1)
v.calendar.set(3, 0)
path(c.dockPath.slice(16, 20))
pose('town')
path(c.dockPath.slice(20))
label('回到汐見')
go(-3.37, -5.135, false)
look(-1.56, -0.08, 1.26)
go(-0.15, -5.135, false)
begin()
label('返程')
assert(j.dir === -1)
look(1.54, -0.106, 2.6)
until(() => j.docked)
assert(j.seaCar)
label('水鏡返程')
out(5.135)
path([V(-14), V(-10.91), V(-3.39), V(-3.39, 0, -5.135)])
look(-1.57, -0.092, 1.6)
go(-0.14, -5.135, false)
assert(!j.branch && !j.outside)
begin()
look(0.42, 0.01, 2.14)
until(() => j.docked)
assert.equal(j.station.name, '青楓口')
wait(1)
label('环线')
console.log('km', c.length, 'walk', c.walkLength, stamps)
save(
  'east',
  log.filter((_, i) => i % 6 === 0),
)
save('east-audio', sounds)
save('marks', stamps)
save('poses', snaps)
save('proof', Object.values(snaps))

// Second pass with the same movement inputs. Board the wrong train in heavy
// rain, leave it before departure, then follow the passage back to the loop.
v.calendar.hour = 22.55
v.calendar.rate = 0
v.calendar.set(4, 0, true)
assert(j.guestAtDoor && !j.leave())
wait(5)
assert(j.leave())
wait(4.3)
j.hold = true
until(() => j.docked)
assert(j.lakeside)
out()
enterSea()
assert(j.docked && j.seaCar && j.doors === 1)
out(5.135)
wait(27.6)
assert(j.hold && j.outside && !j.leave())
path([V(-14), V(-10.91), V(-3.39), V(-3.39, 0, -5.135)])
look(-1.57, -0.092, 1.6)
go(-0.14, -5.135, false)
assert(!j.branch && !j.outside && j.lakeside)
begin()
assert(v.calendar.rain > 0.7 && v.calendar.hour > 22)
console.log('Night transfer and change of mind in rain OK')
