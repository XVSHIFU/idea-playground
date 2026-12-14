import { V } from './track'
import { Tailor, type Skin, sin, cos, PI, tau, bell, sqrt, abs, ss, lerp } from './tailor'

// Revolved cross sections, measured from the eyes. Front surface is shared by
// eyelids / brow / mouth, so those contours still meet in profile.
const skull = [
  [-0.115, 0.007, 0.009, 0.044],
  [-0.11, 0.032, 0.034, 0.042],
  [-0.094, 0.048, 0.06, 0.024],
  [-0.073, 0.061, 0.074, 0.009],
  [-0.045, 0.066, 0.083, 0.003],
  [-0.024, 0.071, 0.088, -0.001],
  [0, 0.072, 0.09, -0.004],
  [0.035, 0.074, 0.094, -0.006],
  [0.063, 0.072, 0.09, -0.01],
  [0.085, 0.062, 0.078, -0.012],
  [0.103, 0.048, 0.059, -0.013],
  [0.117, 0.023, 0.026, -0.013],
  [0.12, 0.001, 0.001, -0.013],
]
function section(y: number) {
  const i = Math.max(
    1,
    skull.findIndex((a) => a[0] >= Math.min(0.12, y)),
  )
  const a = skull[i - 1],
    b = skull[i],
    s = Math.max(0, (y - a[0]) / (b[0] - a[0]))
  return [lerp(a[1], b[1], s), lerp(a[2], b[2], s), lerp(a[3], b[3], s)]
}
export function portrait(t: Tailor, h: Skin, shop: boolean, skin: number) {
  const dark = shop ? 0x2d211e : 0x231f20,
    hair = shop ? 0x382824 : 0x262324
  const scale = shop ? 0.963 : 1
  function face(x: number, y: number) {
    const [r, d, z] = section(y),
      u = abs(x) / scale
    const base = z + d * Math.pow(Math.max(0, 1 - Math.pow(u / r, 2.38)), 0.49)
    const socket = bell((u - 0.031) / 0.019) * bell(y / 0.013)
    const bridge = bell(u / 0.0103) * bell((y + 0.016) / 0.031)
    const tip = bell(u / 0.009) * bell((y + 0.034) / 0.009)
    const wing = bell((u - 0.011) / 0.006) * bell((y + 0.037) / 0.006)
    return (
      base -
      0.0061 * socket +
      0.0043 * bell((u - 0.031) / 0.023) * bell((y - 0.015) / 0.01) +
      (0.013 * bridge + 0.011 * tip + 0.008 * wing) * (shop ? 0.87 : 1) +
      0.005 * bell((u - 0.039) / 0.022) * bell((y + 0.027) / 0.017) +
      0.007 * bell(u / 0.022) * bell((y + 0.063) / 0.012) +
      0.0054 * bell(u / 0.021) * bell((y + 0.095) / 0.013)
    )
  }
  const res = t.detail ? 76 : 38,
    n = t.detail ? 66 : 37
  t.grid(n + 1, res, (i, j) => {
    const a = (tau * j) / res,
      y = lerp(-0.115, 0.12, i / n),
      [rx, rz, z] = section(y)
    const x = rx * sin(a) * scale,
      u = abs(x),
      eye = bell((u - 0.032) / 0.022) * bell((y - 0.001) / 0.013)
    const k =
      0.98 -
      0.25 * eye -
      0.27 * bell(u / 0.016) * bell((y + 0.042) / 0.004) -
      0.11 * ss(-y, 0.072, 0.096) * (shop ? 0.3 : 1) -
      0.18 * ss(y, 0.036, 0.08)
    t.point(h, V(x, y, cos(a) >= 0 ? face(x, y) : z + rz * cos(a)), skin, k)
  })
  const spot = (x: number, y: number, k = 0.001) => V(x, y, face(x, y) + k)
  for (const s of [-1, 1]) {
    const brow = (x: number) => 0.017 + 0.0038 * sin(x * PI) - x * x * 0.004 + (shop ? 0.003 : 0)
    const eye = (u: number) => 0.002 * u - 0.002
    const iris = shop ? -0.05 : -0.125
    t.ribbon(
      h,
      0x44322b,
      17,
      (u, v) => spot(s * (0.013 + u * 0.041), brow(u) + v * 0.0031 * (1 - u ** 3), 0.0015),
      3,
    )
    t.grid(
      8,
      23,
      (i, j) => {
        const u = j / 11.5 - 1,
          a = Math.sin((PI * j) / 23) ** 0.69,
          v = i / 7
        const y = eye(u) + a * lerp(-0.0033, shop ? 0.0052 : 0.0043, v),
          x = s * 0.031 + u * 0.0138
        const r = Math.hypot((u - iris) * 0.0138, y + 0.0015)
        t.point(
          h,
          spot(x, y, 0.0019 + 0.0015 * a * sin(PI * v)),
          r < 0.0027 ? 0x170f0d : r < 0.0057 ? 0x51382a : 0xcbb7a6,
          0.84,
        )
      },
      false,
    )
    const lid = (offset: number) =>
      Array.from({ length: 11 }, (_, i) => {
        const u = i / 5 - 1
        return spot(
          s * 0.031 + u * 0.0146,
          eye(u) + (shop ? 0.0052 : 0.0043) * sin((i * PI) / 10) ** 0.69 + offset,
          0.0025,
        )
      })
    t.tube(h, dark, lid(0), 0.00117, 12, 5)
    t.tube(h, 0x9b6650, lid(0.004), 0.00057, 11, 4)
    const x = 0.031 * s + iris * 0.0138
    t.tube(h, 0xebd8b7, [spot(x - 0.001, 0, 0.0036), spot(x, 0.0006, 0.0037)], 0.00053, 2, 4)
    t.tube(h, 0x815340, [spot(s * 0.005, -0.04), spot(s * 0.009, -0.039), spot(s * 0.012, -0.04)], 0.00098)
    const ear = (v: number, r: number) =>
      V(
        s * (0.069 * scale + 0.009 * r + 0.002 * sin(v)),
        0.025 * r * cos(v) - 0.018,
        -0.008 + 0.015 * r * sin(v) - 0.005 * cos(v),
      )
    t.grid(7, 18, (i, j) => t.point(h, ear((j * tau) / 18, i / 6), skin, 0.57 + (0.42 * i) / 6))
    t.tube(
      h,
      skin,
      Array.from({ length: 14 }, (_, i) => ear((i * tau) / 13, 1)),
      0.0036,
      21,
      6,
      0.89,
    )
    t.tube(h, skin, [ear(0.3, 0.5), ear(2, 0.58), ear(3.55, 0.61)], 0.0027, 9, 5, 0.87)
  }
  t.grid(
    6,
    24,
    (i, j) => {
      const u = j / 12 - 1,
        v = i / 5,
        y = -0.062 + u * u * (shop ? 0.0036 : 0.0012)
      const r = (1 - u * u) * (0.0043 - 0.0018 * bell(u / 0.21))
      t.point(
        h,
        spot(u * 0.023, y + lerp(-0.0043 * (1 - u * u), r, v), 0.0018 + sin(PI * v) * 0.001),
        i === 3 ? 0x6e3f32 : shop ? 0xb77061 : 0xb37963,
        i < 3 ? 1 : 0.81,
      )
    },
    false,
  )
  locks(t, h, shop, scale, dark, hair)
}
export function locks(
  t: Tailor,
  h: Skin,
  shop: boolean,
  scale: number,
  dark: number,
  hair: number,
  older = false,
) {
  // Swept parting, sideburns and occipital contour.
  const cap = (a: number, u: number, offset = 0) => {
    const c = cos(a),
      side = sin(a)
    const line =
      (older ? 0.016 * ss(c, 0.2, 1) : 0) +
      -0.015 +
      0.077 * ss(c, 0.08, 0.77) -
      0.047 * ss(-c, 0, 0.56) -
      0.016 * bell((c - 0.19) / 0.08) +
      0.007 * sin(5 * a) +
      0.005 * cos(9 * a - 0.3) +
      0.007 * sin(3 * a - 0.7)
    const y = lerp(line, older ? 0.119 : shop ? 0.129 : 0.133, u),
      [w, d, z] = section(Math.min(0.12, y - (y > 0 ? 0.019 * ss(y, 0.005, 0.135) : 0)))
    const pad = (0.006 + 0.011 * sin(PI * u) + 0.002 * cos(8 * a + 4 * u) + offset) * (1 - ss(u, 0.945, 1))
    const close = 1 - ss(u, 0.89, 1)
    return V(
      side * (scale * w + pad) * close + 0.011 * u * u,
      y,
      z + c * (d + pad + 0.004) * close - 0.006 * u + 0.006 * ss(c, 0.25, 0.9) * close,
    )
  }
  t.grid(24, 60, (i, j) => t.point(h, cap((j * tau) / 60, i / 23), dark, 0.86 + 0.15 * cos(j * 5 + i * 0.23)))
  for (let j = 0; j < 54; j++) {
    const a = (j * tau) / 54
    t.ribbon(
      h,
      older && j % 7 === 0 ? 0x695f56 : j % 4 ? hair : dark,
      11,
      (u, v) => {
        const f = cos(a),
          fringe = ss(f, 0.47, 0.85)
        const p = cap(
          a +
            v * 0.104 * (0.47 + 0.53 * sin(PI * u) ** 0.56) +
            (0.32 + 0.13 * sin(j * 1.32)) * u * (0.3 + fringe),
          u * 0.94,
          0.0004 + 0.00075 * (1 - v * v),
        )
        p.y -= (0.002 + 0.008 * (0.5 + 0.5 * cos(j * 33.35)) + (shop ? 0.016 : 0.011) * fringe) * (1 - u) ** 4
        p.x -= (shop ? 0.006 : 0.013) * fringe * (1 - u) ** 3
        p.z += 0.004 * fringe * (1 - u) ** 2
        return p
      },
      3,
      0.84 + 0.115 * (0.5 + 0.5 * cos(32.1 * j)),
    )
  }
  for (let j = 0; j < 50; j++) {
    const a = -1.25 + (2.5 * j) / 49
    const path = Array.from({ length: 6 }, (_, i) => {
      const u = (5 - i) / 5
      const p = cap(a + u * 0.28 + 0.038 * cos(j * 13.6), u * 0.46, 0.0012)
      p.y -= (0.012 + 0.016 * (0.5 + 0.5 * cos(36 * j))) * (1 - u) ** 3
      p.x -= 0.018 * ss(cos(a), 0.3, 0.88) * (1 - u) ** 2
      p.z += 0.009 * ss(cos(a), 0.3, 0.88) * (1 - u) ** 2
      return p
    })
    t.tube(h, j % 3 ? hair : dark, path, 0.0012 + 0.0016 * (0.5 + 0.5 * sin(j * 12.1)), 6, 4, 0.76, 1)
  }
  if (shop) {
    t.form(
      h,
      hair,
      [
        [-0.105, 0.012, 0.011, -0.12],
        [-0.098, 0.039, 0.037, -0.12],
        [-0.069, 0.055, 0.049, -0.12],
        [-0.043, 0.049, 0.046, -0.118],
        [-0.023, 0.025, 0.03, -0.111],
        [-0.02, 0.001, 0.001, -0.11],
      ],
      24,
      1,
      (p, a) => 1 + 0.13 * sin(a * 12 + p.y * 19),
    )
    for (const s of [-1, 1])
      t.tube(
        h,
        dark,
        [V(0.06 * s, 0.053, 0.046), V(0.066 * s, 0.005, 0.041), V(0.061 * s, -0.051, 0.029)],
        0.004,
        10,
        5,
        1,
        0.93,
      )
  }
}
