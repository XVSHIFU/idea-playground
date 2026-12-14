import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { Quaternion } from 'three'
import { carPose, track, kmh, point, tau, L, center, up, sectors } from '../src/track.ts'

assert(track.closed)
const step = L / (15 * 60)
const rotate = new Quaternion().setFromAxisAngle(up, -tau / sectors)
let worstDistance = 0,
  worstTurn = 0,
  worstJoint = 0
assert(Math.abs((kmh / 3.6) * 15 - L) < 1e-9)
for (let k = -1; k < 900 * sectors; k++) {
  const s = k * step
  const current = carPose(s),
    next = carPose(s + step)
  const gap = point(s).distanceTo(point(s + step))
  worstDistance = Math.max(worstDistance, Math.abs(gap - step))
  worstTurn = Math.max(worstTurn, current.orientation.angleTo(next.orientation))
  if (k % 19 === 0) {
    const shifted = carPose(s + L)
    const p = current.p.clone().sub(center).applyQuaternion(rotate).add(center)
    worstJoint = Math.max(worstJoint, p.distanceTo(shifted.p))
    const yaw = current.orientation.premultiply(rotate)
    assert(yaw.angleTo(shifted.orientation) < 1e-6)
  }
}
console.log({ sampleMetres: L, nominalKmh: kmh, worstDistance, worstJoint, worstTurn })
assert(worstDistance < 0.0001)
assert(worstTurn < 0.002)
assert(worstJoint < 0.000001)
const glb = gunzipSync(readFileSync('public/mori/kirara.glb.gz'))
assert.equal(glb.readUInt32LE(8), glb.length)
const json = JSON.parse(glb.toString('utf8', 20, 20 + glb.readUInt32LE(12)))
const parts = json.nodes.filter((v) => v.mesh !== undefined).map((v) => v.name)
for (let name of [
  'back',
  'moquette',
  'aluminium',
  'chrome',
  'floor',
  'ceiling',
  'glass',
  'slideP_glass',
  'slideN_glass',
  'slideP_dado',
  'slideN_dado',
  'gasket',
  'gauge',
  'console',
  'cab',
  'map',
  'tube',
])
  assert(parts.includes(name))
const floor = json.meshes[json.nodes.find((m) => m.name === 'floor').mesh].primitives[0]
const { min, max } = json.accessors[floor.attributes.POSITION]
assert(max[2] - min[2] > 14.9 && max[0] - min[0] > 2.6)
for (let mesh of json.meshes)
  for (let p of mesh.primitives) {
    assert(p.attributes.NORMAL !== undefined)
    if (json.materials[p.material].name.replace(/^slide[NP]_/, '') !== 'glass') assert(p.attributes.COLOR_0 !== undefined)
  }

// These bands are measured transmittance on the sunward side, not an
// animation envelope. Recheck after any change to the population or light.
const irradiance = JSON.parse(readFileSync('src/irradiance.json', 'utf8'))
assert.equal(irradiance.length, 256)
assert(irradiance.every((x) => Number.isFinite(x) && x >= 0 && x <= 1))
function average(start, end) {
  const range = irradiance.slice(Math.round((256 * start) / 15), Math.round((256 * end) / 15))
  return range.reduce((sum, v) => sum + v, 0) / range.length
}
const intervals = [
  [0, 4],
  [4, 8],
  [8, 12],
  [12, 15],
].map(([a, b]) => average(a, b))
assert(intervals[1] > 0.42)
assert(intervals[1] > 3 * Math.max(intervals[0], intervals[3]))
assert(Math.abs(irradiance[0] - irradiance[255]) < 0.025)
console.log('Ambient opening samples for the four windows', intervals)
for (const key of ['aoba', 'kaede', 'sugi', 'pile', 'scree', 'nyudo','strata', 'woodlight', 'transmittance', 'wear', 'fleck', 'moss']) {
  const webp = readFileSync('public/mori/' + key + '.webp')
  assert.equal(webp.subarray(8, 12).toString(), 'WEBP', key)
}
const seat = json.meshes[json.nodes.find((m) => m.name === 'moquette').mesh].primitives[0]
assert(json.accessors[seat.attributes.POSITION].count >= 6 * 145 * 19)
