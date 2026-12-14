// Apply the old-frame opacity curve in src/passage.ts to GPU readback.
// For reproducing a fixed-frame-rate offline sample, not used by the site.
import fs from 'node:fs'
import { once } from 'node:events'
const [file, w, h] = process.argv.slice(2)
const rows = JSON.parse(fs.readFileSync(file)),
  size = Number(w) * Number(h) * 4
let img = Buffer.alloc(size),
  prev,
  hold,
  i = 0,
  offset = 0,
  start = -200
function sample(x) {
  let lo = 0,
    hi = 1
  for (let n = 0; n < 23; n++) {
    let t = (lo + hi) * 0.5
    if (3 * 0.32 * (1 - t) ** 2 * t + 3 * 0.52 * (1 - t) * t * t + t ** 3 < x) lo = t
    else hi = t
  }
  let t = lo * lo * (3 - 2 * lo)
  return t < 0.29
    ? 1 - (0.18 * t) / 0.29
    : t < 0.8
      ? 0.82 - (0.68 * (t - 0.29)) / 0.51
      : (0.14 * (1 - t)) / 0.2
}
for await (const data of process.stdin) {
  let read = 0
  while (read < data.length) {
    const n = Math.min(size - offset, data.length - read)
    data.copy(img, offset, read, read + n)
    offset += n
    read += n
    if (offset < size) continue
    if (rows[i].cut) {
      start = i
      hold = prev
    }
    const t = (i - start) / (24 * 1.08)
    if (t < 1 && hold) {
      const a = sample(t)
      for (let j = 0; j < size; j++) img[j] = Math.round(img[j] + (hold[j] - img[j]) * a)
    }
    if (!process.stdout.write(img)) await once(process.stdout, 'drain')
    prev = img
    img = Buffer.allocUnsafe(size)
    i++
    offset = 0
  }
}
if (i !== rows.length) throw Error('Incomplete sequence')
