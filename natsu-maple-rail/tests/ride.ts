import { Journey, idle, turn } from '../src/journey'
import { STOP, loop, atLanding } from '../src/site'
import assert from 'node:assert/strict'
export const j = new Journey()
export let hook: ((frame: any) => void) | undefined
export function onStep(fn: (frame: any) => void) {
  hook = fn
}
export const log: any[] = []
export let held = '看向窗外'
export const record = (caption: string) => (held = caption)
export function step(forward = 0, right = 0, fast = false) {
  const { x, y, z } = j.eye.p
  const prev = j.outside,
    wy = prev ? y : j.station.atLanding(j.eye.p).y
  j.tick(1 / 60, { forward, right, fast })
  if (prev !== j.outside) assert(Math.abs(wy - (j.outside ? j.eye.p : j.station.atLanding(j.eye.p)).y) < 0.04)
  if (j.doors > 0 || j.outside) assert.equal(j.velocity, 0)
  if (j.outside) assert(j.hold)
  log.push({
    t: j.seconds,
    d: j.travel,
    v: j.velocity,
    k: j.view,
    e: { ...j.eye, p: j.eye.p.toArray() },
    tag: held,
    prompt: j.prompt,
    phase: j.phase,
  })
  hook?.(log.at(-1))
}
export const wait = (dt: number) => {
  for (let i = 0; i < Math.round(dt * 60); i++) step()
}
export function look(y: number, p = 0, t = 1) {
  const a = j.eye.yaw,
    h = j.eye.pitch,
    d = turn(a, y)
  const n = Math.round(t * 60)
  for (let i = 0; i < n; i++) {
    const f = 0.5 - 0.5 * Math.cos(((i + 1) * Math.PI) / n)
    j.look(turn(j.targetYaw, a + d * f), h + (p - h) * f - j.targetPitch)
    step()
  }
}
export function go(x: number, z: number, fast = true) {
  const v = fast ? 2.54 : 1.48
  for (let i = 0; i < 4000; i++) {
    const a = j.eye.yaw,
      dx = x - j.eye.p.x,
      dz = z - j.eye.p.z,
      dist = Math.hypot(dx, dz)
    if (dist < 0.032) {
      wait(0.32)
      return
    }
    const den = Math.max(dist, v * 0.23)
    step((-Math.sin(a) * dx - Math.cos(a) * dz) / den, (Math.cos(a) * dx - Math.sin(a) * dz) / den, fast)
    if (
      i > 60 &&
      Math.hypot(j.motion.x, j.motion.y) > 1 &&
      Math.hypot(...[j.eye.p.x - log.at(-45).e.p[0], j.eye.p.z - log.at(-45).e.p[2]]) < 0.004
    )
      break
  }
  throw Error('Blocked at ' + j.eye.p.toArray() + ' heading for ' + [x, z] + ' outside ' + j.outside)
}
export function alight() {
  wait(1.4)
  record('坐姿转头')
  look(0.648, 0.04, 1.45)
  look(0.311, 0.06, 1.45)
  wait(0.5)
  record('E   起身')
  j.act()
  wait(1.18)
  record('W   在行驶中走动')
  look(0.05, -0.085, 0.68)
  go(-0.25, -3.19, false)
  record('观察窗外')
  look(0.92, -0.08, 1.2)
  wait(1.6)
  look(0.2, -0.036, 1)
  go(-0.12, -5.112, false)
  record('E   选择青楓口下车')
  j.act()
  assert(j.hold)
  wait(0.72)
  look(0.48, 0.012, 0.8)
  while (j.seconds < 18.1) step()
  record('青枫深处')
  look(1.161, 0.062, 4.82)
  look(1.87, 0.076, 1.9)
  wait(0.7)
  look(0.95, 0.026, 1.65)
  record('青楓口駅    进站')
  wait(2.9)
  look(1.56, -0.095, 1.86)
  while (!j.docked && j.seconds < 48) step()
  assert.equal(j.travel, STOP)
  assert.equal(j.doors, 1)
  assert(j.docked)
  record('W    走下站台')
  wait(0.4)
  go(-1.21, -5.132, false)
  assert(j.inDoor && !j.leave())
  go(-3.38, -5.1, false)
  assert(j.outside)
  record('沿站台走向出口')
  look(2.94, -0.045, 1.35)
  go(-3.36, 0.98, false)
  look(1.57, -0.03, 1.06)
}
export function board() {
  look(0.35, -0.11, 1.4)
  record('走回站台')
  go(-3.46, -5.13)
  look(-1.57, -0.09, 1.31)
  record('W   重新上车')
  go(-0.165, -5.12, false)
  assert(!j.outside)
  look(-3.04, -0.025, 1.39)
  go(0.32, 2.126, false)
  record('E   选择座位')
  look(-1.49, -0.47, 1.06)
  j.act()
  wait(1)
  assert(j.seat)
  record('继续旅程')
  j.act()
  assert(!j.docked)
  wait(5.35)
  assert(j.velocity > 0 && j.doors === 0)
  wait(3)
}
export function auto() {
  for (let k of [20, 28.827, 35]) {
    const b = new Journey()
    b.speed = k
    for (let i = 0; i < 2500; i++) {
      b.tick(0.1)
      if (b.doors) assert.equal(b.velocity, 0)
    }
    assert(b.nextStop >= STOP + loop)
  }
  const p = new Journey()
  p.tick(41)
  assert(p.docked)
  p.act()
  p.tick(1)
  p.targetYaw = 0
  p.tick(1)
  while (p.eye.p.z > -5.03) p.tick(0.01, { ...idle, forward: 1 })
  p.tick(0.52)
  p.targetYaw = Math.PI / 2
  p.tick(0.4)
  while (p.eye.p.x > -1.176) p.tick(0.01, { ...idle, forward: 1 })
  p.tick(21)
  assert(p.inDoor && p.docked && !p.outside && !p.leave())
  console.log('Three speed settings, automatic dwell and occupied door OK')
}
