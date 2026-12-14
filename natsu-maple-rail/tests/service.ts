import { Journey } from '../src/journey'
import { loop, STOP } from '../src/site'
import {
  LAKE,
  outer,
  dock,
  outbound,
  inbound,
  floor,
  lines,
  deck,
  railBenches,
  project,
} from '../src/lakeside'
import { Visit } from '../src/visit'
import { kmh, V } from '../src/track'
import assert from 'node:assert/strict'

for (const speed of [20, kmh, 35])
  for (const walk of [false, true]) {
    const j = new Journey(),
      announcements: string[] = [],
      visits: number[] = []
    j.speed = j.velocity = speed
    j.onCue = (k) => {
      if (k === 'arrive' || k === 'lakeArrive') announcements.push(k)
    }
    const seek = (fn: () => boolean, seconds = 410, keys = { forward: 0, right: 0, fast: false }) => {
      for (let i = 0; i < seconds * 30; i++) {
        if (fn()) return
        j.tick(1 / 30, keys)
        if (j.doors || j.outside) assert.equal(j.velocity, 0)
      }
      throw Error(j.travel + ' ' + j.phase + ' ' + j.eye.p.toArray())
    }
    for (let q = 0; q < 5; q++) {
      j.hold = walk
      seek(() => j.docked)
      const mark = q % 2 ? LAKE : STOP
      assert(Math.abs(j.travel - mark - loop * Math.floor(q / 2)) < 0.00001)
      visits.push(Math.round(j.travel))
      if (walk) {
        j.stand()
        j.tick(1)
        const end = q < 2 ? -1 : 1
        j.eye.p.set(-0.31, 1.638, 5.135 * end + 0.16)
        j.aim(Math.PI / 2 - j.eye.yaw, 0)
        const keys = { forward: 1, right: 0, fast: false }
        seek(() => j.inDoor, 2, keys)
        j.tick(24)
        assert(j.docked && j.inDoor && !j.leave())
        const world = () =>
          j.outside
            ? q % 2
              ? outer(j.eye.p)
              : j.eye.p
            : j.eye.p.clone().applyQuaternion(dock.orientation).add(dock.p)
        while (!j.outside) {
          const prev = world()
          j.tick(0.016, keys)
          if (q % 2) assert(prev.distanceTo(world()) < 0.035)
        }
        seek(() => j.eye.p.x < -2.47, 2, keys)
        j.tick(120)
        assert(j.outside && j.docked && !j.leave())
        if (q % 2 && end > 0) {
          j.aim(-Math.PI, 0)
          seek(() => !j.outside, 4, keys)
          seek(() => j.eye.p.x > -0.32, 2, keys)
          j.tick(0.42)
        } else {
          assert(j.returnHome())
          seek(() => !j.home.length, 15)
        }
        assert(!j.outside && j.leave())
      }
      seek(() => j.phase === 'cruise')
    }
    assert.deepEqual(announcements, ['arrive', 'lakeArrive', 'arrive', 'lakeArrive', 'arrive'])
    console.log({ speed, walk, visits, end: j.seconds })
  }
const j = new Journey()
j.startLake()
j.tick(98)
j.stand()
j.tick(1)
let returns = 0
for (const p of [
  ...lines.flat(),
  V(-3.5, 0, 9),
  V(-3.5, 0, -11),
  V(-35, 0, 48),
  V(-46.7, 0, 88.16),
  V(-4.3, 0, -6.4),
]) {
  const y = floor(p.x, p.z)
  if (y === undefined) {
    assert(p.x === -48)
    continue
  }
  j.eye.outdoors = true
  j.eye.p.copy(p).setY(y + 1.638)
  if (j.prompt.includes('坐')) {
    j.act()
    j.tick(1)
    assert(j.seat)
  }
  assert(j.returnHome())
  for (let a = 0; j.home.length && a < 3400; a++) j.tick(0.05)
  assert(!j.outside && !j.inDoor, 'failed return ' + p.toArray() + ' at ' + j.eye.p.toArray())
  returns++
}
// Start on the public side of each fixture and verify which station owns the action.
const local = new Journey()
local.startLake()
local.tick(98)
local.stand()
local.tick(1)
local.eye.outdoors = true
local.eye.p.set(-4.85, 1.638, 4.44)
let sign = ''
local.onMessage = () => {
  sign = local.station.board
}
assert.equal(local.prompt, '查看时刻表')
local.act()
assert.equal(sign, 'mizuBoard')
for (const b of railBenches) {
  const x = b.x + 0.85,
    z = b.z
  const y = floor(x, z)
  assert.notEqual(y, undefined)
  local.eye.p.set(x, y! + 1.638, z)
  assert.equal(local.prompt, '坐在长椅上')
  local.act()
  local.tick(1.1)
  assert(local.seat && local.outside && local.docked)
  local.aim(0.73, 0.028)
  local.act()
  local.tick(1.1)
  assert(!local.seat && local.eye.p.distanceTo(V(x, y! + 1.638, z)) < 0.005)
}

const buyer = new Journey(),
  v = new Visit(buyer)
buyer.tick(41)
buyer.stand()
buyer.tick(1)
buyer.eye.outdoors = true
buyer.eye.p.set(-4, 1.64, 3.59)
v.act()
v.choose(2)
v.step(2.11)
buyer.nextStop = LAKE
buyer.travel = LAKE
v.season = 3
assert(!v.near && v.frame().ritual === 1)
buyer.nextStop = STOP + loop
buyer.travel = buyer.nextStop
assert.equal(v.near, 'vend')
v.act()
assert.equal(v.phase, 'inspect')
assert.equal(v.item, 2)
console.log('Return routes checked', returns)
