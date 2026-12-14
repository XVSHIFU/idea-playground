import { Tailor, type Skin, sin, cos, bell, ss, PI } from '../src/tailor'
import { locks } from '../src/portrait'
import { V } from '../src/track'
type Cut = { p: number[]; i: number[] }
export type Cuttings = { face: Cut; hand: Cut }
function triangles(t: Tailor, m: Cut, add: (x: number, y: number, z: number) => void, reverse = false) {
  const base = t.pos.length / 3
  for (let i = 0; i < m.p.length; i += 3) add(m.p[i], m.p[i + 1], m.p[i + 2])
  for (let i = 0; i < m.i.length; i += 3) {
    const a = m.i[i] + base,
      b = m.i[i + 1] + base,
      c = m.i[i + 2] + base
    t.index.push(a, reverse ? c : b, reverse ? b : c)
    t.far.push(a, reverse ? c : b, reverse ? b : c)
  }
}
export function fingers(t: Tailor, h: Skin, skin: number, side: number, mask: Cut) {
  triangles(
    t,
    mask,
    (x, y, z) => {
      const tone = 0.95 + 0.064 * ss(z, -0.017, 0.004) - 0.08 * bell((y + 0.094) / 0.011)
      // Taper the open wrist ring into the forearm instead of leaving a hollow edge.
      const end = 1 - ss(y, 0.002, 0.026)
      t.point(h, V(x * side * end, y * 0.943, z * end), skin, tone)
    },
    side < 0,
  )
}
export function sculpt(t: Tailor, h: Skin, mask: Cut, shop: boolean, older: boolean, skin: number) {
  const blink = t.joint('lids', h.base.clone()),
    iris = t.joint('pupil', h.base.clone())
  const dark = older ? 0x373432 : shop ? 0x302422 : 0x211d1f
  const center = shop ? 0.0276 : older ? 0.0301 : 0.0294
  const base = shop ? 0.069 : older ? 0.075 : 0.0754
  const lip = shop ? -0.052 : older ? -0.062 : -0.065
  // A soft edge at the lash line, a warm rim on the ear, cool shadows under the jaw.
  const cloud: number[][] = []
  triangles(t, mask, (x, y, z) => {
    const u = Math.abs(x)
    const eye = bell((u - center) / 0.019) * ss(z, 0.055, 0.074)
    const mouth =
      bell((y - lip + 0.002 * (u / 0.02) ** 2) / 0.0065) * bell((u / 0.021) ** 2) * ss(z, 0.068, 0.086)
    const cheek = bell((u - 0.04) / 0.023) * bell((y + 0.028) / 0.02) * ss(z, 0.042, 0.075)
    const under = eye * bell((y + 0.003) / 0.012)
    z -= 0.003 * bell((y + 0.04) / 0.02) * bell(x / 0.012) * ss(z, 0.081, 0.098)
    z -= 0.005 * bell((y + 0.074) / 0.039) * ss(z, 0.08, 0.097) * (shop ? 0.5 : 1)
    const neck = ss(-y, 0.086, 0.122) * (1 - ss(z, 0.018, 0.046))
    x *= 1 - 0.29 * neck
    z += (-0.022 - z) * 0.36 * neck
    x *= 1 + (older ? 0.048 : shop ? -0.031 : -0.01) * ss(-y, 0.008, 0.08)
    const w =
      ss(y, -0.002, 0.001) *
      ss(0.014 - y, 0, 0.011) *
      ss(0.017 - Math.abs(u - center), 0, 0.007) *
      ss(z, 0.076, 0.084)
    const tone =
      0.98 -
      0.24 * under -
      0.13 * ss(y, 0.04, 0.085) -
      0.17 * ss(-y, 0.084, 0.127) -
      0.32 * bell((y + 0.045) / 0.004) * bell((u - 0.009) / 0.006) * ss(z, 0.08, 0.1)
    t.point(h, V(x, y, z), skin, tone, blink, w)
    const i = t.color.length - 3
    t.color[i] *= 1 - 0.25 * mouth + 0.035 * cheek
    t.color[i + 1] *= 1 - 0.57 * mouth - 0.114 * cheek - 0.15 * under
    t.color[i + 2] *= 1 - 0.39 * mouth - 0.077 * cheek
    cloud.push([x, y, z])
  })
  function depth(x: number, y: number) {
    let z = -1
    for (let i = 0; i < mask.i.length; i += 3) {
      const a = cloud[mask.i[i]],
        b = cloud[mask.i[i + 1]],
        c = cloud[mask.i[i + 2]]
      if (a[2] < 0.039) continue
      const u = b[0] - a[0],
        v = b[1] - a[1],
        q = c[0] - a[0],
        r = c[1] - a[1],
        det = u * r - q * v
      if (Math.abs(det) < 1e-12) continue
      const h = ((x - a[0]) * r - (y - a[1]) * q) / det,
        k = (u * (y - a[1]) - v * (x - a[0])) / det
      if (h >= 0 && k >= 0 && h + k <= 1) z = Math.max(z, a[2] + h * (b[2] - a[2]) + k * (c[2] - a[2]))
    }
    return z + 0.00047
  }
  for (const s of [-1, 1]) {
    t.ribbon(
      h,
      dark,
      22,
      (u, v) => {
        const x = s * (0.012 + u * 0.041)
        const y =
          (shop ? 0.019 : 0.015) +
          0.005 * sin(PI * u) -
          0.002 * u +
          v * (shop ? 0.0018 : 0.00246) * (1 - u ** 4) * (0.67 + 0.33 * ss(u, 0, 0.14))
        return V(x, y, depth(x, y))
      },
      4,
    )
    // The eyes are behind the actual openings of the MPFB eyelids.
    const x = s * center
    const z = base + (shop ? 0.0117 : 0.01355)
    t.grid(
      11,
      26,
      (i, j) => {
        const u = (j / 13 - 1) * 0.014,
          y = (i / 5 - 1) * 0.006 * (1 - 0.69 * (Math.abs(u) / 0.014) ** 2)
        t.point(
          h,
          V(x + u, y, z - 0.0059 * (u / 0.016) ** 2 - 0.002 * (y / 0.008) ** 2),
          0xc3b5a4,
          0.91 - 0.32 * ss(y, 0, 0.004),
        )
      },
      false,
    )
    for (const [r, c, d] of [
      [0.0055, 0x301f1a, 0.00037],
      [0.0033, 0x140e0e, 0.0006],
      [0.00082, 0xf4e6cc, 0.0008],
    ]) {
      t.grid(2, 21, (i, j) => {
        const a = (j * PI * 2) / 21
        const u = cos(a) * r * i - 0.001 + (r < 0.001 ? 0.0017 : 0),
          v = sin(a) * r * i + (r < 0.001 ? 0.001 : 0)
        t.point(iris, V(x + u, v, z + d - 0.0036 * (u / 0.016) ** 2 - 0.002 * (v / 0.009) ** 2), c)
      })
    }
    const edge = Array.from({ length: 13 }, (_, i) => {
      const u = i / 6 - 1
      return V(
        x + u * 0.0137,
        (shop ? 0.0033 : 0.0025) - u * u * 0.003 + 0.00095 * u * s,
        z + 0.005 - 0.0041 * u * u,
      )
    })
    t.tube(blink, dark, edge, 0.00082, 14, 5)
    if (older) {
      const rim = Array.from({ length: 37 }, (_, i) => {
        const a = (PI * i) / 18
        return V(x + cos(a) * 0.023, 0.001 + sin(a) * 0.016, 0.109 - s * cos(a) * 0.004)
      })
      t.tube(h, 0x514536, rim, 0.00132, 36, 5)
      t.tube(
        h,
        0x514536,
        [
          V(s * 0.053, 0.005, 0.105),
          V(s * 0.068, 0.005, 0.088),
          V(s * 0.076, 0.002, 0.01),
          V(s * 0.074, -0.012, -0.006),
        ],
        0.00175,
        14,
      )
    }
  }
  if (older)
    t.tube(h, 0x514536, [V(-0.008, 0.004, 0.112), V(0, 0.007, 0.114), V(0.008, 0.004, 0.112)], 0.0017)
  locks(t, h, shop, shop ? 0.945 : 1.006, dark, shop ? 0x3e302a : older ? 0x423e3a : 0x302b28, older)
}
