import fs from 'node:fs'
const out = process.env.D,
  read = (name) => JSON.parse(fs.readFileSync(out + '/' + name + '.json'))
const branch = read('east').filter(
  (f, i) => f.t > 145 && f.t < 991 && (f.t < 396 || f.t > 769) && i % (f.v < 25 ? 12 : 50) === 0,
)
const views = JSON.parse(fs.readFileSync('tools/probe/year-views.json'))
const state = (wet, cover) => {
  const f = structuredClone(views[9])
  Object.assign(f.moment.air, { rain: 0, wet, cover })
  return f
}
views.push(read('fuji')[320], state(0.93, 0.31), state(0, 0.87))
const probe = read('commute').filter(
  (_, i) =>
    i < 13 || [15, 18, 27, 41, 65, 111, 125, 131, 139, 146, 161, 165, 167, 179, 189, 248, 255].includes(i),
)
for (const [key, data] of Object.entries({ views, branch, probe }))
  fs.writeFileSync(out + '/' + key + '.json', JSON.stringify(data))
