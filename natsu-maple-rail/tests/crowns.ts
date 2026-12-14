import { planting, terrain } from '../src/forest'
import { survey } from '../src/survey'
import { modifyLand } from '../src/district'
import { trees } from '../src/grove'
import { toSite, walkFloor } from '../src/site'
import { proj, nearest } from '../src/path'
import { V } from '../src/track'
import assert from 'node:assert/strict'
const [land] = terrain()
const surface = survey([1, 2].map((s) => modifyLand(land.clone(), s)))
const groups = trees(surface)
const { blueprints } = planting({} as any, true)
const errors = []
for (let k = 0; k < 5; k++)
  for (const [i, a] of groups[k].entries()) {
    const p = toSite(a.p)
    const road = nearest(p.x, p.z)
    const place = proj(p.x, p.z)
    if (road.distance > 9 && Math.abs(place.u) > 15 && p.x < -21) continue
    let hits = 0,
      peak = 0
    const pos = V()
    for (const lod of blueprints) {
      const geo = lod[k][1]
      const { position } = geo.attributes
      for (let j = 0; j < position.count; j++) {
        pos.fromBufferAttribute(position, j).applyMatrix4(a.m)
        const q = toSite(pos)
        if (q.y < -0.36 || q.y > 7.42 || q.x < -18.3 || q.x > 9 || q.z < -13 || q.z > 86) continue
        if (q.z < 57 && q.y > 2.87) continue
        const y = walkFloor(q.x, q.z)
        if (y !== undefined && q.y > y + 0.48 && q.y < y + 2.2) {
          hits++
          peak = Math.max(peak, q.y - y)
        }
      }
    }
    if (hits) errors.push([k, i, hits, peak, p.x, p.y, p.z, place.u, place.d].map((v) => +v.toFixed(2)))
  }
console.log('Foliage incursions', errors.length, JSON.stringify(errors.slice(0, 32)))
assert.equal(errors.length, 0)
