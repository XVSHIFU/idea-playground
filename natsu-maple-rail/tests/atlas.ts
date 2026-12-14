import assert from 'node:assert/strict'
import { tripPosition, stopsOn, photosNear } from '../src/atlas'
import { STOP, loop } from '../src/frame'
import { LAKE } from '../src/lakeside'
import { length } from '../src/coast'
import { L } from '../src/track'

const along = (travel: number) => tripPosition({ branch: false, mode: 'ride', travel, bDistance: 0 })
const sea = (bDistance: number) => tripPosition({ branch: true, mode: 'ride', travel: LAKE, bDistance })
const near = (a: number, b: number) => assert(Math.abs(a - b) < 1e-6)
near(along(STOP), 0)
near(along(LAKE), 1)
near(along((STOP + LAKE) / 2), 0.5)
near(along((LAKE + loop + STOP) / 2), 0.5)
near(along(0), along(loop))
for (let m = 0; m < loop * 3; m += 0.5) {
  assert(along(m) >= 0 && along(m) <= 1)
  assert(Math.abs(along(m) - along(m - 0.5)) < 0.001)
  near(along(m), along(m + loop))
}
near(sea(0), 0)
near(sea(length), 1)
near(sea(length / 2), 0.5)
assert.equal(stopsOn(false)[1], stopsOn(true)[0])
near(tripPosition({ branch: false, mode: 'preview', travel: L, bDistance: 0 }), 0.14)
assert.equal(photosNear('雨中参道'), '青楓口')
assert.equal(photosNear('水鏡湖'), '水鏡')
assert.equal(photosNear('汐見海岸'), '汐見')
assert.equal(photosNear('夜雨渔港'), '汐見')
assert.equal(photosNear('车内'), '')
console.log('11.0 panorama: 3 laps, interchange, branch, preview & station grouping OK')
