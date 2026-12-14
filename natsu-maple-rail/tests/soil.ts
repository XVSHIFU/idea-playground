import { survey } from '../src/survey'
import { modifyLand } from '../src/district'
import { terrain } from '../src/forest'
import { walkFloor, toSite } from '../src/site'
import { trees } from '../src/grove'
import { run, section, length, sh } from '../src/path'
import assert from 'node:assert/strict'
const [land] = terrain()
const y = survey([1, 2].map((s) => modifyLand(land.clone(), s)))
let tallest = -Infinity,
  overlaps = 0
let rows = trees(y).map((ls, kind) => {
  let total = 0,
    missed = 0,
    over = 0,
    maximum = -999
  for (const a of ls) {
    const p = toSite(a.p),
      ground = y(p.x, p.z)
    if (ground === undefined) {
      missed++
      continue
    }
    total++
    const diff = p.y - ground
    if (diff > 0) over++
    if (diff > maximum) maximum = diff
  }
  overlaps += over
  return { kind, total, missed, over, maximum }
})
assert.equal(overlaps, 0)
assert(rows.every((s) => s.missed === 0))
console.log(
  'Root and rock centres on the final slope:',
  rows.reduce((n, s) => n + s.total, 0),
)
for (const area of ['platform', 'exit', 'path', 'steps', 'court']) {
  let count = 0,
    over = 0,
    peak = -999,
    peakPt = [0, 0]
  function test(x: number, z: number) {
    const floor = walkFloor(x, z)
    if (floor === undefined) return
    const soil = y(x, z)
    if (soil === undefined) throw Error('No ground under ' + [x, z])
    count++
    const diff = soil - floor
    if (diff > 0) over++
    if (diff > peak) {
      peak = diff
      peakPt = [x, z]
    }
  }
  if (area === 'platform' || area === 'exit') {
    for (let x = area === 'platform' ? -5.7 : -11.7; x < (area === 'platform' ? -1.66 : -5.7); x += 0.055)
      for (let z = area === 'platform' ? -12.35 : -0.02; z < (area === 'platform' ? 12.35 : 2.02); z += 0.054)
        test(x, z)
  } else if (area === 'path') {
    for (let i = 0; i <= 1280; i++) {
      let pt = section((length * i) / 1280)
      for (let j = -18; j <= 18; j++) {
        const a = pt.side(j * 0.068)
        test(a.x, a.z)
      }
    }
  } else {
    const stair = area === 'steps'
    for (let u = stair ? -2.65 : -6.46; u <= (stair ? 2.65 : 6.46); u += 0.065)
      for (let d = stair ? -4.54 : run; d <= (stair ? run : run + 9.82); d += 0.063) {
        let a = sh(u, d)
        test(a.x, a.z)
      }
  }
  console.log({ area, count, over, peak, peakPt })
  tallest = Math.max(tallest, peak)
}

assert(tallest < -0.04, 'visible terrain could breach the walkable paving')
