import fs from 'node:fs'
const p = process.env.D + '/'
const get = (id) => JSON.parse(fs.readFileSync(p + id + '.json', 'utf8'))
const a = get('miss'),
  b = get('night'),
  list = []
for (const [name, frames, from, to, step] of [
  ['双车进站', a, 0, 29, 8],
  ['水鏡下车', a, 14, 24, 3],
  ['候车室', a, 40, 49, 3],
  ['等车恢复', a, 49, 57, 2],
  ['第二站台', a, 65, 86, 4],
  ['汐見街角', b, 13, 33, 6],
  ['推门与冷柜', b, 31, 46, 3],
  ['旅宿开窗', b, 695, 711, 2],
  ['醒来', b, 723, 732, 2],
  ['首班车', b, 851, 902, 12],
]) {
  list.push(
    ...frames
      .filter((f) => f.t >= from && f.t < to)
      .filter((_, i) => i % step === 0)
      .map((f) => ({ ...f, area: name })),
  )
}
fs.writeFileSync(p + 'livebench.json', JSON.stringify(list))
