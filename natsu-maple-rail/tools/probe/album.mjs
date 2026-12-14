// Build the four spreads from the exact same exposure and survey point.
import fs from 'node:fs'
const d = process.env.D + '/'
const read = (name) => JSON.parse(fs.readFileSync(d + name + '.json', 'utf8'))
const save = (name, rows) => fs.writeFileSync(d + name + '.json', JSON.stringify(rows))
const s = read('stills'),
  trip = read('tour410')
const frame = (distance, k = 3) => ({ ...trip.find((r) => r.d >= distance), k })
const valley = frame(719)
const order = [1, 0, 2, 3]
const shots = [s[4], valley, s[2], s[0], s[3], s[6], s[5], s[1]]
save(
  'seasonal',
  order.flatMap((season) => shots.map((f, index) => ({ ...f, moment: { season }, angle: index }))),
)
const finder = (f, season, mm, ratio, focus, blur, ev, dy, dp) => ({
  ...f,
  e: { ...f.e, yaw: f.e.yaw + dy, pitch: f.e.pitch + dp },
  moment: { season, photo: { mm, ratio, focus, blur, ev } },
})
save('postcard', [
  ...read('replay-photos'),
  finder(s[4], 1, 24, 1.5, 6, 0.27, -0.13, 0, 0.056),
  finder(s[2], 2, 35, 1.5, 7, 0.28, -0.15, 0, 0.04),
  finder(valley, 3, 50, 1.5, 250, 0.13, -0.21, 0, 0.102),
])
save('portrait', [finder(s[4], 2, 24, 9 / 16, 6, 0.24, -0.13, 0, 0.064)])
save('wide', [finder(s[1], 0, 24, 16 / 9, 10, 0.22, -0.07, 0, 0.047)])
save('closeup', [finder(s[4], 0, 85, 1.5, 6, 0.33, -0.12, 0.23, 0.014)])
const costs = []
for (let n = 0; n < 5; n++)
  for (let season of order) {
    for (const f of [s[0], s[4], valley, s[3], s[6]]) costs.push({ ...f, moment: { season } })
  }
save('memory', costs)
