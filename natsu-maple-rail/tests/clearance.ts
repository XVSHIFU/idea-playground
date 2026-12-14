import { trees } from '../src/grove'
import { nearest, section, proj, length, sh, run, top, entry } from '../src/path'
import { toSite, walkFloor, loop } from '../src/site'
import { Journey, idle } from '../src/journey'
import { L, kmh } from '../src/track'
import assert from 'node:assert/strict'

// The planted grove must not encroach on the collision corridor.
for (const [kind, items] of trees().entries()) {
  for (const a of items) {
    const p = toSite(a.p),
      { distance } = nearest(p.x, p.z)
    assert(distance >= (kind < 4 ? 2.3 : kind === 5 ? 1.82 : 1.29))
  }
}
let last = 0
for (let n = 0; n < 900; n++) {
  const { p } = section((n * length) / 899)
  const y = walkFloor(p.x, p.z)
  assert(y !== undefined)
  assert(Math.abs(y - last) < 0.09)
  last = y
}
for (let i = 0; i <= 400; i++) {
  const p = sh(0, (i * run) / 400)
  const h = walkFloor(p.x, p.z)!
  assert(Number.isFinite(h) && h >= last - 0.00001 && h - last < 0.092)
  last = h
}
assert(Math.abs(entry.y + top - last) < 0.001)
assert.equal(walkFloor(-5.17, 10.77), undefined)
assert.equal(walkFloor(-5.17, -9.85), undefined)

const j = new Journey()
j.mode = 'preview'
j.tick(30.01)
assert(j.travel < 0.1 && j.phase === 'cruise' && !j.doors)
j.tick(8.75)
j.speed = 20
j.tick(6.4)
const observed = j.travel
j.tick(15, idle, false)
assert(j.travel === observed)
console.log('Tree roots, walkable grade, platform signs and independent preview OK.')
