import { kmh } from '../../src/track'
import fs from 'node:fs'
for (let k = 0; k < 4; k++) {
  const name = process.env.D + '/movie' + k
  const frames = Array.from({ length: 360 }, (_, i) => ({
    d: (i * kmh) / 43.2,
    t: i / 12,
    k,
    v: kmh,
    moment: { season: 0 },
  }))
  fs.writeFileSync(name + '.json', JSON.stringify(frames))
  fs.writeFileSync(name + '-audio.json', '[]')
}
