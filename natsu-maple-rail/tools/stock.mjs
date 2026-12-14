// Printable paper, woven cotton and rotary-cut veneer. Optional regeneration: node tools/stock.mjs [path to sharp]
import { createRequire } from 'node:module'
const sharp = createRequire(import.meta.url)(process.argv[2] || 'sharp')
const { sin, cos, pow, PI, abs } = Math
let seed = 82
const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const W = 512
for (const name of ['fiber', 'linen', 'veneer']) {
  const b = Buffer.alloc(W * W * 3),
    column = Array.from({ length: W }, () => rng()),
    row = column.map(() => rng())
  function add(x, y, n) {
    let i = (Math.floor(y % W) * W + Math.floor(x % W)) * 3
    for (let j = 0; j < 3; j++) b[i + j] = Math.max(0, Math.min(255, b[i + j] + n))
  }
  for (let y = 0; y < W; y++)
    for (let x = 0; x < W; x++) {
      const u = (2 * PI * x) / W,
        v = (2 * PI * y) / W
      const wave =
        u +
        0.11 * sin(v + u * 2) +
        0.018 * sin(6 * u - v * 2) +
        0.02 * cos(15 * u + v) +
        0.006 * cos(29 * u + v * 3)
      const knots = sin(9 * wave + sin(11 * wave) + 0.55 * cos(19 * wave + v * 2))
      const growth = wave + 0.027 * knots + 0.003 * sin(v * 3 + 19 * wave)
      const noisy = rng() + rng() - 1
      let col = name === 'fiber' ? [250, 246, 230] : name === 'linen' ? [29, 55, 82] : [84, 50, 33]
      const n =
        name === 'fiber'
          ? noisy * 13 + 2 * sin(3 * u + 8 * v) * cos(v * 7) + sin(v * 78 + u)
          : name === 'linen'
            ? (sin(u * 171) * cos(v * 85) + 0.68 * sin(171 * v) * sin(u * 85) + 0.35 * cos(v * 171)) * 13 +
              (row[y] + column[x] - 1) * 11 +
              noisy * 13
            : 4 * sin(5 * growth) +
              1.8 * knots +
              sin(115 * growth + 2 * cos(v)) * 4 +
              5 * sin(28 * growth) -
              pow((1 + sin(62 * growth)) / 2, 10) * 14 -
              pow((1 + sin(171 * growth)) / 2, 5) * 8 +
              noisy * 11
      for (let j = 0; j < 3; j++)
        b[(y * W + x) * 3 + j] = Math.max(0, Math.min(255, Math.round(col[j] + n * (1 - j * 0.13))))
    }
  if (name === 'fiber')
    for (let i = 0; i < 1800; i++) {
      const x = rng() * W,
        y = rng() * W,
        theta = rng() * 7,
        k = rng() * 11,
        tone = (rng() < 0.6 ? -1 : 1) * (4 + rng() * 22)
      for (let a = 0; a < k; a++) add(x + a * cos(theta + 0.04 * a) + W, y + a * sin(theta) + W, tone)
    }
  await sharp(b, { raw: { width: W, height: W, channels: 3 } })
    .webp({ quality: 90 })
    .toFile('public/print/' + name + '.webp')
}
