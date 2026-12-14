// Deterministic Pointer Lock event contract. This cannot grant a browser permission.
import assert from 'node:assert/strict'
import { mouseLock } from '../src/mouse'
import { Journey, idle } from '../src/journey'
import { FrameBudget, profiles, limit } from '../src/quality'

const doc = Object.assign(new EventTarget(), {
  pointerLockElement: null as HTMLElement | null,
  hidden: false,
  exitPointerLock() {
    change(null)
  },
})
const win = new EventTarget()
Object.assign(globalThis, { document: doc, window: win })
function change(element: HTMLElement | null) {
  doc.pointerLockElement = element
  doc.dispatchEvent(new Event('pointerlockchange'))
}
let requests = 0,
  denied = 0,
  shown = false,
  menu = false
const surface = Object.assign(new EventTarget(), {
  requestPointerLock() {
    requests++
  },
}) as unknown as HTMLElement
const j = new Journey()
const lock = mouseLock(surface, {
  enabled: () => !menu,
  clear() {
    j.stopInput()
  },
  cursor(l) {
    shown = l
  },
  denied() {
    denied++
  },
  move(x, y) {
    j.aim(-0.002 * x, -0.002 * y)
  },
})
const esc = () => {
  if (!lock.escape()) menu = true
}
function move(movementX: number, movementY: number) {
  doc.dispatchEvent(Object.assign(new Event('mousemove'), { movementX, movementY }))
}
const start = j.eye.yaw
lock.request()
lock.request()
assert.equal(requests, 1)
move(5, 50)
assert.equal(j.eye.yaw, start)
change(surface)
assert(shown && j.seat)
for (let i = 0; i < 200; i++) move(70, 0)
assert(Math.abs(start - j.eye.yaw - 28) < 1e-8)
move(0, 4000)
assert.equal(j.eye.pitch, -1.43)
move(0, -8000)
assert.equal(j.eye.pitch, 1.43)
const looking = j.eye.yaw
j.stand()
j.tick(1)
assert(!j.seat && shown)
assert.equal(j.eye.yaw, looking)
j.tick(0.08, { ...idle, forward: 1 })
assert(j.motion.length() > 0)
const before = j.travel
esc()
assert(!shown && !menu && j.motion.length() === 0)
move(300, 300)
j.tick(0.15)
assert(j.travel > before)
assert.equal(j.eye.yaw, looking)
esc()
assert(menu)
lock.request()
assert.equal(requests, 1)
menu = false
lock.request()
change(surface)
change(null) // Browser consumed Esc without sending the game a keydown.
assert(!shown && !menu)
esc()
assert(menu)
menu = false
for (const mode of ['blur', 'pagehide', 'visibilitychange']) {
  lock.request()
  change(surface)
  if (mode === 'visibilitychange') {
    doc.hidden = true
    doc.dispatchEvent(new Event(mode))
    doc.hidden = false
  } else win.dispatchEvent(new Event(mode))
  assert(!shown && !menu && !doc.pointerLockElement)
}
lock.request()
win.dispatchEvent(new Event('blur'))
change(surface)
assert(!shown && !doc.pointerLockElement)
lock.request()
doc.dispatchEvent(new Event('pointerlockerror'))
assert.equal(denied, 1)
assert(!lock.escape())
Object.defineProperty(surface, 'requestPointerLock', { value: undefined })
lock.request()
assert.equal(denied, 2)
assert(!shown && !menu)
console.log('Simulated pointer requests, unlock, denial, input cancellation and aim OK.')

for (let level = 0; level < 3; level++) {
  const q = new FrameBudget(level)
  const p = profiles[level]
  const ratio = q.ratio(3840, 2160, 3)
  assert(Math.abs(3840 * 2160 * ratio ** 2 - p.pixels) < 1)
  assert(q.ratio(640, 360, 3) <= p.dpr)
  assert(limit('woodlight', level) === p.canopy)
  for (let n = 0; n < 6; n++) q.sample(100)
  assert.equal(q.scale, 1)
  for (let n = 0; n < 180; n++) q.sample(100)
  assert.equal(q.scale, p.floor)
  q.reset()
  for (let n = 0; n < 155; n++) q.sample(16)
  assert.equal(q.scale, p.floor)
  for (let n = 0; n < 2500; n++) q.sample(16)
  assert.equal(q.scale, 1)
}
console.log('Resolution limits, step-down and recovery OK.')
