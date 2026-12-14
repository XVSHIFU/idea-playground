import { Journey, idle } from '../src/journey'
import { section, sh, run, top, length } from '../src/path'
import { walkFloor, STOP, nearBench } from '../src/site'
import { V } from '../src/track'
import assert from 'node:assert/strict'
const start = (x: number, z: number) => {
  const j = new Journey()
  j.tick(41)
  const floor = walkFloor(x, z)
  if (floor === undefined) throw Error('Invalid approach ' + x + ' ' + z)
  j.eye.p.set(x, floor + 1.638, z)
  j.eye.outdoors = true
  j.seat = false
  j.hold = j.landed = true
  return j
}
function home(x: number, z: number, sit = false) {
  const j = start(x, z)
  if (sit) {
    j.act()
    j.tick(1)
    assert(j.seat)
  }
  assert(j.returnHome())
  for (let n = 0; j.home.length && n < 6000; n++) j.tick(0.04)
  if (j.outside || j.inDoor || !j.docked)
    throw Error('Failed return from ' + [x, z] + ' blocked at ' + j.eye.p.toArray())
  assert(j.leave())
}
const gate = sh(0, run + 5.3)
for (const p of [
  V(-2, 0, 9),
  V(-4.33, 0, 7.2),
  V(-10.88, 0, 1),
  section(53).p,
  section(87).p,
  sh(0.96, 8),
  gate,
  sh(-5.4, run + 5.7),
  sh(4.5, run + 8.1),
])
  home(p.x, p.z)
const court = sh(4.91, run + 2.31)
home(court.x, court.z, true)
home(-4.36, -4.8, true)
const mid = section(45).p
home(mid.x, mid.z, true)
let j = start(-5.009, -1.322)
let msg = ''
j.onMessage = (m) => (msg = m)
j.act()
assert.equal(msg, 'board')
j = start(gate.x, gate.z)
j.returnHome()
j.tick(0.32, { ...idle, forward: 1 })
assert.equal(j.home.length, 0)
for (const p of [
  sh(0, run + 8),
  sh(1.4, 4),
  sh(-4.5, run + 3.4),
  V(-0.55, 0, 9),
  V(-7, 0, 6),
  V(-5.29, 0, -4.8),
  V(-5.34, 0, 3.3),
])
  assert.equal(walkFloor(p.x, p.z), undefined)
for (let k = 0; k < 3; k++) {
  j = new Journey()
  j.speed = [20, 28.827, 35][k]
  j.tick(3.32)
  const hold = j.travel
  j.tick(0.4, idle, false)
  assert.equal(j.travel, hold)
  let v = 0
  for (let i = 1; i <= 700; i++) {
    j.tick(0.1)
    if (j.docked) break
  }
  assert.equal(j.travel, STOP)
  assert.equal(j.velocity, 0)
  j.hold = true
  j.tick(60)
  assert(j.docked)
}
console.log('Return, bench, signed boundaries, schedule, pause and interlocks OK.')
