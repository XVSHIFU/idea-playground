import { section, sh, run, top, entry, beta, length } from '../src/path'
import { platform } from '../src/frame'
import fs from 'node:fs'
import { V } from '../src/track'
const poses: any[] = []
const photo = (p: any, yaw: number, pitch: number) =>
  poses.push({
    t: 53,
    d: 270,
    v: 0,
    e: { p: p.toArray(), outdoors: true, doors: 1, shake: 0, yaw, pitch, focal: 28 },
  })
for (let z of [-3, -1, 2, 6, 11, 15, 18, 20]) {
  const h = entry.y + (Math.max(0, Math.min(z, run)) * 0.151) / 0.407
  const p = sh(0, z)
  p.y = h + 1.63
  photo(p, beta, z < run ? 0.201 : 0.038)
}
photo(sh(0.3, 16, top + 1.63), beta + 3.08, -0.32)
for (let s of [1, 7, 13, 23, 34, 45, 58, 71, 82, length]) {
  const { p, yaw } = section(s)
  photo(p.add(V(0, 1.631, 0)), yaw, -0.114)
}
console.log(entry.toArray(), length, section(44))
fs.writeFileSync('/tmp/examine.json', JSON.stringify(poses))
