// All distances are in metres. Local +Z faces the passenger in wall frames.
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeVertices, mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { gzipSync } from 'node:zlib'
const pi = Math.PI,
  V = (...p) => new T.Vector3(...p)
let door = ''
let frame = new T.Matrix4(),
  cache = new Map(),
  parts = new Map()
function wall(x, y, z, a = 0, tilt = 0) {
  frame.makeRotationFromEuler(new T.Euler(tilt, a, 0, 'YXZ')).setPosition(x, y, z)
}
function add(g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  g.applyMatrix4(
    new T.Matrix4()
      .makeRotationFromEuler(new T.Euler(rx, ry, rz, 'YXZ'))
      .setPosition(x, y, z)
      .premultiply(frame),
  )
  g.clearGroups()
  m = door + m
  if (!parts.has(m)) parts.set(m, [])
  parts.get(m).push(g)
}
function box(m, x, y, z, w, h, d, r = 0, rx = 0, ry = 0, rz = 0, sub = 0) {
  const key = [w, h, d, r, sub].join()
  if (!cache.has(key)) {
    let g = r
      ? mergeVertices(new RoundedBoxGeometry(w, h, d, r > 0.01 ? 2 : 1, r))
      : new T.BoxGeometry(w, h, d, ...[w, h, d].map((a) => (sub ? Math.max(1, Math.ceil(a / sub)) : 1)))
    if (!g.index) g = mergeVertices(g)
    cache.set(key, g)
  }
  add(cache.get(key).clone(), m, x, y, z, rx, ry, rz)
}
function rod(m, x, y, z, r, l, axis = 'y', n = 12, r2 = r) {
  add(
    new T.CylinderGeometry(r2, r, l, n),
    m,
    x,
    y,
    z,
    axis === 'z' ? pi / 2 : 0,
    0,
    axis === 'x' ? pi / 2 : 0,
  )
}
function pipe(m, p, r = 0.014, n = 10, k = 5) {
  let curve = new T.CatmullRomCurve3(p.map((t) => V(...t)))
  add(new T.TubeGeometry(curve, (p.length - 1) * k, r, n, false), m)
}
function bolt(x, y, z, r = 0.006, m = 'chrome') {
  rod(m, x, y, z, r, 0.003, 'z', 8)
  box('crevice', x, y, z + 0.0016, r * 1.15, r * 0.17, 0.0006, 0, 0, 0, (x + y) * 18)
}
// Swept cross section: base box upholstery and arched ceiling share this construction.
function sweep(m, cx, len, prof, segments = 10, closed = true, seats = 0) {
  let vs = [],
    uv = [],
    idx = [],
    n = prof.length
  for (let i = 0; i <= segments; i++) {
    const t = i / segments,
      edge = Math.max(0, 1 - (Math.min(t, 1 - t) * len) / 0.035)
    let offset = 0
    for (let j = 0; j < n; j++) {
      let [y, z] = prof[j]
      if (j) offset += Math.hypot(y - prof[j - 1][0], z - prof[j - 1][1])
      if (seats) {
        let a = (seats * t) % 1,
          bow = Math.pow(Math.sin(pi * a), 0.8)
        const seatNo = Math.floor(seats * t)
        const wear = 0.65 + 0.35 * Math.sin(seatNo * 1.83 + cx * 4.61 + m.length * 0.8)
        const hollow = Math.exp(-(((a - 0.49 + 0.056 * Math.cos(seatNo + cx)) / 0.343) ** 2))
        const seam = Math.exp(-((Math.min(a, 1 - a) * 15) ** 2))
        const indent = 0.008 * (1 - bow) + 0.018 * edge + 0.005 * seam
        if (m === 'moquette') {
          if (y > 0.4)
            y -= indent * 0.78 + hollow * (0.007 + 0.009 * wear) * Math.exp(-(((z - 0.277) / 0.163) ** 2))
          if (z > 0.36) z -= 0.48 * indent
        } else {
          if (z > 0.056)
            z -= indent + hollow * (0.005 + 0.006 * wear) * Math.exp(-(((y - 0.627) / 0.128) ** 2))
          if (y > 0.73) y -= 0.54 * indent
        }
      }
      vs.push(cx + (t - 0.5) * len, y, z)
      uv.push(t * len, offset)
      if (i && j) {
        let a = i * n + j,
          b = a - n
        idx.push(b - 1, a - 1, a, b - 1, a, b)
      }
    }
  }
  if (closed)
    for (let j = 1; j < n - 2; j++) {
      let r = n * segments
      idx.push(0, j, j + 1, r, r + j + 1, r + j)
    }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(vs, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  g.computeVertexNormals()
  add(g, m)
}
function plaque(m, x, y, z, w, h) {
  add(new T.PlaneGeometry(w, h, Math.ceil(w / 0.08), Math.ceil(h / 0.095)), m, x, y, z)
}
function roundFrame(m, x, y, z, w, h, r, b, d) {
  let shape = new T.Shape()
  function loop(s, w, h, r) {
    let a = w / 2,
      l = h / 2
    s.moveTo(-a + r, -l)
    s.lineTo(a - r, -l)
    s.absarc(a - r, -l + r, r, -pi / 2, 0)
    s.lineTo(a, l - r)
    s.absarc(a - r, l - r, r, 0, pi / 2)
    s.lineTo(-a + r, l)
    s.absarc(-a + r, l - r, r, pi / 2, pi)
    s.lineTo(-a, -l + r)
    s.absarc(-a + r, -l + r, r, pi, pi * 1.5)
    s.closePath()
  }
  loop(shape, w, h, r)
  const hole = new T.Path()
  loop(hole, w - 2 * b, h - 2 * b, Math.max(0.003, r - b))
  shape.holes.push(hole)
  let g = mergeVertices(
    new T.ExtrudeGeometry(shape, {
      curveSegments: 4,
      depth: d,
      bevelSegments: 1,
      bevelSize: 0.0016,
      bevelThickness: 0.0016,
    }),
  )
  add(g, m, x, y, z)
}
function glazing(x, y, z, w, h, r = 0.038, bar = false) {
  roundFrame('gasket', x, y, z, w + 0.018, h + 0.018, r + 0.012, 0.028, 0.019)
  roundFrame('aluminium', x, y, z + 0.008, w + 0.033, h + 0.033, r + 0.02, 0.016, 0.026)
  roundFrame('seal', x, y, z + 0.014, w - 0.024, h - 0.024, r, 0.014, 0.008)
  roundFrame('chrome', x, y, z + 0.024, w + 0.015, h + 0.015, r + 0.012, 0.004, 0.007)
  plaque('glass', x, y, z + 0.006, w - 0.024, h - 0.024)
  if (bar) {
    box('gasket', x, y - 0.04, z + 0.01, w - 0.026, 0.045, 0.035, 0.003)
    box('aluminium', x, y - 0.041, z + 0.03, w - 0.032, 0.028, 0.015, 0.003)
    box('chrome', x, y - 0.027, z + 0.039, w - 0.036, 0.004, 0.004)
    box('seal', x, y - 0.046, z + 0.039, w - 0.036, 0.009, 0.002)
    for (let s of [-1, 1]) {
      let u = x + s * (w / 2 - 0.046)
      box('aluminium', u, y, z + 0.025, 0.017, h - 0.052, 0.012)
      box('chrome', u, y - 0.055, z + 0.051, 0.046, 0.084, 0.025, 0.006)
      box('gasket', u, y - 0.045, z + 0.065, 0.028, 0.029, 0.005, 0.002)
      bolt(u, y - 0.078, z + 0.065, 0.004)
    }
  }
}
for (let side of [-1, 1]) {
  wall(1.287 * side, 0, 0, (-side * pi) / 2)
  // structural ribs & upper panels
  box('cream', 0, 0.425, -0.044, 8.86, 0.85, 0.088, 0, 0, 0, 0, 0.08)
  box('cream', 0, 2.145, -0.038, 14.94, 0.384, 0.076, 0, 0, 0, 0, 0.075)
  for (let j = -3; j <= 3; j++) {
    let u = j * 1.47
    box('cream', u, 1.401, -0.04, 0.134, 1.11, 0.08, 0, 0, 0, 0, 0.055)
    box('trim', u - 0.052, 1.4, 0.004, 0.003, 1.09, 0.004)
    box('trim', u + 0.052, 1.4, 0.004, 0.003, 1.09, 0.004)
    for (let h of [0.945, 1.822]) bolt(u, h, 0.003, 0.005, 'aluminium')
  }
  for (let j = -3; j < 3; j++) {
    let x = (j + 0.5) * 1.47
    glazing(x, 1.401, -0.026, 1.352, 1.123, 0.034, true)
    box('aluminium', x, 0.844, 0.018, 1.41, 0.038, 0.089, 0.005)
    box('chrome', x, 0.86, 0.055, 1.395, 0.009, 0.023, 0.003)
    box('seal', x, 0.828, 0.053, 1.397, 0.009, 0.011)
    rod('roller', x, 1.958, 0.039, 0.028, 1.355, 'x', 14)
    if (j === -3 || j === 1) {
      plaque('sticker', x + 0.442, 1.836, 0.005, 0.24, 0.085)
    }
  }
  // Panelled heater & toe kick
  box('flint', 0, 0.154, 0.22, 8.71, 0.301, 0.46, 0, 0, 0, 0, 0.07)
  box('gasket', 0, 0.06, 0.275, 8.7, 0.115, 0.404)
  for (let j = -3; j < 3; j++) {
    let u = (j + 0.5) * 1.44
    box('dado', u, 0.205, 0.469, 1.435, 0.234, 0.048, 0.009)
    box('grille', u, 0.173, 0.495, 1.177, 0.092, 0.008)
    for (let k = -2; k <= 2; k++) box('flint', u, 0.173 + k * 0.017, 0.502, 1.185, 0.006, 0.012)
    for (let s of [-1, 1]) bolt(u + s * 0.66, 0.256, 0.495)
  }
  box('aluminium', 0, 0.32, 0.295, 8.71, 0.041, 0.563, 0.009)
  for (let j = -1; j <= 1; j++) {
    let u = j * 2.884
    sweep(
      'moquette',
      u,
      2.88,
      [
        [0.341, 0.052],
        [0.347, 0.482],
        [0.349, 0.532],
        [0.354, 0.554],
        [0.366, 0.57],
        [0.386, 0.578],
        [0.411, 0.577],
        [0.434, 0.569],
        [0.451, 0.553],
        [0.461, 0.52],
        [0.464, 0.486],
        [0.458, 0.432],
        [0.448, 0.36],
        [0.439, 0.275],
        [0.434, 0.2],
        [0.435, 0.153],
        [0.441, 0.084],
        [0.425, 0.039],
        [0.382, 0.027],
        [0.341, 0.052],
      ],
      144,
      true,
      6,
    )
    sweep(
      'back',
      u,
      2.88,
      [
        [0.432, 0.021],
        [0.432, 0.127],
        [0.442, 0.151],
        [0.47, 0.16],
        [0.52, 0.162],
        [0.56, 0.16],
        [0.605, 0.15],
        [0.667, 0.129],
        [0.73, 0.112],
        [0.78, 0.104],
        [0.802, 0.099],
        [0.82, 0.085],
        [0.827, 0.067],
        [0.829, 0.042],
        [0.824, 0.022],
        [0.809, 0.014],
        [0.555, 0.01],
        [0.432, 0.021],
      ],
      144,
      true,
      6,
    )
    for (let [y, z] of [
      [0.394, 0.578],
      [0.816, 0.087],
    ])
      pipe(
        'piping',
        Array.from({ length: 97 }, (_, i) => {
          const f = Math.abs(Math.sin((pi * i) / 16)) ** 0.8
          const s = 0.008 * (1 - f) + 0.003 * (1 - f) ** 9
          return [u + 2.88 * (i / 96 - 0.5), y - 0.41 * s, z - 0.67 * s]
        }),
        0.0025,
        6,
        1,
      )
  }
  for (let sg of [-1, 1]) {
    for (let u of [sg * 4.356, sg * 1.442]) {
      pipe(
        'chrome',
        [
          [u, 0.328, 0.539],
          [u, 0.484, 0.551],
          [u, 0.621, 0.551],
          [u, 0.666, 0.544],
          [u, 0.69, 0.519],
          [u, 0.702, 0.476],
          [u, 0.703, 0.33],
          [u, 0.712, 0.218],
          [u, 0.738, 0.169],
          [u, 0.78, 0.148],
          [u, 0.832, 0.137],
          [u, 0.895, 0.121],
          [u, 0.916, 0.082],
          [u, 0.916, 0.008],
        ],
        0.015,
        12,
        3,
      )
      rod('aluminium', u, 0.915, 0.04, 0.031, 0.028, 'z')
      rod('chrome', u, 0.325, 0.541, 0.024, 0.063)
    }
    box('endpanel', sg * 4.354, 0.442, 0.298, 0.039, 0.451, 0.479, 0.018)
    box('aluminium', sg * 4.354, 0.246, 0.291, 0.045, 0.065, 0.482, 0.008)
    // door at each end
    let u = sg * 5.135
    box('seal', u, 2.003, 0.007, 1.32, 0.114, 0.09)
    box('cream', u, 2.098, 0.041, 1.42, 0.273, 0.117, 0.009)
    box('aluminium', u, 0.007, 0.103, 1.36, 0.015, 0.272)
    box('brass', u, 0.017, 0.202, 1.27, 0.006, 0.041)
    for (let t of [-1, 1]) {
      door = side === -1 ? (t === 1 ? 'slideN_' : 'slideP_') : ''
      let w = u + t * 0.318
      box('dado', w, 0.407, -0.042, 0.631, 0.815, 0.062, 0, 0, 0, 0, 0.075)
      box('dado', w, 1.865, -0.042, 0.631, 0.18, 0.062, 0, 0, 0, 0, 0.07)
      for (let l of [-1, 1]) box('dado', w + l * 0.264, 1.3, -0.042, 0.102, 0.978, 0.062, 0, 0, 0, 0, 0.06)
      glazing(w, 1.302, -0.021, 0.458, 0.991, 0.069)
      box('trim', w, 0.292, -0.007, 0.576, 0.481, 0.009, 0.003)
      box('dado', w, 0.298, -0.001, 0.562, 0.46, 0.011, 0.004)
      box('aluminium', w, 0.091, 0.007, 0.59, 0.112, 0.016)
      box('seal', u + t * 0.011, 0.98, 0.004, 0.021, 1.945, 0.049, 0.004)
      plaque('warn', w, 0.699, -0.006, 0.335, 0.084)
      door = ''
      let p = u + t * 0.657
      box('cream', p, 0.978, -0.034, 0.086, 1.956, 0.1, 0, 0, 0, 0, 0.07)
      box('aluminium', p, 0.972, 0.029, 0.043, 1.923, 0.033, 0.005)
      pipe(
        'chrome',
        [
          [p, 0.57, 0.038],
          [p, 0.57, 0.087],
          [p, 0.589, 0.117],
          [p, 0.629, 0.127],
          [p, 1.604, 0.127],
          [p, 1.645, 0.114],
          [p, 1.657, 0.08],
          [p, 1.657, 0.037],
        ],
        0.016,
        12,
        3,
      )
      for (let ht of [0.57, 1.657]) rod('aluminium', p, ht, 0.052, 0.029, 0.045, 'z')
    }
    box('cream', sg * 5.94, 0.984, -0.038, 0.277, 1.97, 0.082, 0, 0, 0, 0, 0.07)
    plaque('emergency', u, 2.093, 0.103, 0.445, 0.147)
    // driver's side glass
    let b = sg * 6.766
    for (let t of [-1, 1]) box('dado', b + t * 0.605, 1.4, -0.03, 0.165, 1.26, 0.073)
    box('dado', b, 0.439, -0.036, 1.38, 0.878, 0.073)
    glazing(b, 1.412, -0.018, 1.072, 1.094, 0.064)
  }
  // rack & cantilevers
  for (let k = 0; k < 9; k++)
    rod(k === 8 ? 'chrome' : 'aluminium', 0, 1.903, 0.084 + k * 0.043, k === 8 ? 0.016 : 0.008, 8.75, 'x', 10)
  for (let u of [-4.34, -2.94, -1.47, 0, 1.47, 2.94, 4.34]) {
    pipe(
      'aluminium',
      [
        [u, 1.91, 0.008],
        [u, 1.888, 0.087],
        [u, 1.886, 0.31],
        [u, 1.89, 0.411],
        [u, 1.906, 0.43],
        [u, 1.946, 0.434],
        [u, 2.034, 0.452],
        [u, 2.079, 0.5],
        [u, 2.084, 0.621],
      ],
      0.014,
      10,
      3,
    )
    box('aluminium', u, 1.918, 0.031, 0.046, 0.116, 0.037, 0.006)
    pipe(
      'chrome',
      [
        [u, 2.297, 0.506],
        [u, 2.178, 0.506],
        [u, 2.122, 0.536],
        [u, 2.088, 0.631],
      ],
      0.016,
      10,
      3,
    )
    rod('chrome', u, 2.084, 0.634, 0.029, 0.066, 'x')
  }
  rod('chrome', 0, 2.084, 0.634, 0.0175, 11.44, 'x', 16)
  for (let u of [-5.67, -4.407, 4.407, 5.67]) {
    rod('chrome', u, 1.077, 0.634, 0.016, 2.016)
    for (let h of [0.022, 0.069, 2.046, 2.084]) rod('aluminium', u, h, 0.634, h < 0.03 ? 0.052 : 0.025, 0.034)
  }
  for (let j = 0; j < 4; j++) {
    let u = (j - 1.5) * 2.18
    box('aluminium', u, 2.117, 0.014, 1.48, 0.271, 0.016)
    plaque(['forestPrint', 'map', 'localPrint', 'bluePrint'][j], u, 2.117, 0.024, 1.46, 0.254)
  }
}

wall(0, 0, 0)
box('floor', 0, -0.031, 0, 2.63, 0.062, 15.04, 0, 0, 0, 0, 0.072)
for (let sg of [-1, 1]) {
  box('trim', sg * 0.825, 0.0004, 0, 0.006, 0.001, 11.86)
  for (let k = -2; k <= 2; k++) box('trim', 0, 0.0002, k * 2.36, 2.51, 0.0005, 0.002)
  for (let k = -1; k <= 1; k++) {
    rod('flint', sg * 0.38, 0.001, k * 3.795, 0.048, 0.003, 'y', 24)
    rod('aluminium', sg * 0.38, 0.003, k * 3.795, 0.038, 0.002, 'y', 24)
  }
}
wall(0, 0, 0, pi / 2)
let roof = []
for (let k = -36; k <= 36; k++) {
  let x = (k * 1.31) / 36
  roof.push([2.372 - 0.146 * Math.pow(x / 1.31, 4), x])
}
sweep('ceiling', 0, 15, roof, 156, false)
for (let a of [-1, 1]) {
  for (let x of [0.174, 0.258, 0.669, 0.914, 1.22]) {
    let y = 2.371 - 0.146 * (x / 1.31) ** 4
    box('trim', 0, y - 0.015, x * a, 14.98, 0.03, 0.016, 0.004)
  }
  for (let k = -3; k <= 3; k++) {
    let u = k * 2.025
    box('dado', u, 2.322, 0.835 * a, 1.944, 0.048, 0.186, 0.014)
    box('seal', u, 2.296, 0.835 * a, 1.837, 0.015, 0.119, 0.007)
    box('tube', u, 2.27, 0.835 * a, 1.795, 0.061, 0.089, 0.029)
    for (let s of [-1, 1]) box('roller', u + s * 0.918, 2.278, 0.835 * a, 0.053, 0.075, 0.123, 0.012)
    box('grille', u, 2.35, 0.056 * a, 1.997, 0.033, 0.107)
    for (let j = 0; j < 4; j++) box('flint', u, 2.333, (0.011 + j * 0.025) * a, 1.99, 0.019, 0.01)
    box('trim', u + 1.01, 2.351, 0.38 * a, 0.009, 0.025, 0.731)
  }
}
// cab partitions and controller desks
for (let end of [-1, 1]) {
  let yaw = end === -1 ? 0 : pi
  wall(0, 0, end * 5.95, yaw)
  box('cream', 0, 2.11, 0, 2.61, 0.465, 0.086, 0, 0, 0, 0, 0.066)
  box('dado', 0, 0.36, 0, 2.58, 0.72, 0.086, 0, 0, 0, 0, 0.076)
  for (let sg of [-1, 1]) {
    box('cream', sg * 1.235, 1.31, 0, 0.13, 1.21, 0.087)
    box('cream', sg * 0.362, 1.3, 0, 0.137, 1.203, 0.087, 0, 0, 0, 0, 0.073)
    box('cream', sg * 0.803, 0.795, 0, 0.754, 0.154, 0.083)
    glazing(sg * 0.8, 1.377, 0.025, 0.757, 1.037, 0.044)
    box('chrome', sg * 0.8, 0.857, 0.069, 0.762, 0.034, 0.089, 0.006)
    box('aluminium', sg * 0.31, 0.951, 0.066, 0.028, 1.901, 0.046, 0.007)
    box('dado', sg * 0.793, 0.433, 0.047, 0.729, 0.727, 0.014, 0.006)
    box('aluminium', sg * 0.792, 0.044, 0.067, 0.726, 0.091, 0.037, 0.007)
    box('cream', sg * 0.251, 1.3, 0.036, 0.11, 1.211, 0.058)
    box('aluminium', sg * 0.27, 0.405, 0.055, 0.029, 0.934, 0.028)
  }
  box('cream', 0, 0.7, 0.048, 0.567, 0.471, 0.034)
  box('cream', 0, 1.779, 0.048, 0.557, 0.216, 0.039)
  box('cream', 0, 0.277, 0.047, 0.57, 0.552, 0.035)
  glazing(0, 1.312, 0.055, 0.436, 0.802, 0.063)
  box('seal', 0, 1.912, 0.065, 0.654, 0.048, 0.037)
  box('aluminium', 0, 0.056, 0.063, 0.608, 0.089, 0.028)
  box('aluminium', 0.252, 0.83, 0.083, 0.054, 0.147, 0.024, 0.011)
  pipe(
    'chrome',
    [
      [0.262, 0.81, 0.081],
      [0.26, 0.826, 0.146],
      [0.224, 0.828, 0.156],
      [0.132, 0.823, 0.158],
    ],
    0.012,
  )
  box('badge', 0, 1.807, 0.071, 0.304, 0.078, 0.008)
  plaque('cab', 0, 1.809, 0.076, 0.298, 0.075)
  plaque('number', -0.432, 1.924, 0.047, 0.155, 0.061)
  plaque('notice', 0.803, 0.677, 0.057, 0.405, 0.146)
  for (let j = 0; j < 4; j++) {
    let x = -0.924 + j * 0.616
    box('trim', x, 2.121, 0.055, 0.612, 0.364, 0.019)
    plaque(['bluePrint', 'schedule', 'forestPrint', 'localPrint'][j], x, 2.12, 0.066, 0.601, 0.35)
  }
  box('badge', -0.821, 1.918, 0.116, 0.821, 0.27, 0.168, 0.02)
  plaque('timetable', -0.821, 1.918, 0.203, 0.782, 0.232)
  box('aluminium', -0.862, 0.444, 0.279, 0.588, 0.835, 0.394, 0.041)
  box('flint', -0.862, 0.863, 0.279, 0.609, 0.078, 0.427, 0.023)
  box('badge', -0.885, 0.902, 0.238, 0.49, 0.062, 0.246, 0.018)
  box('brass', -0.862, 0.791, 0.482, 0.524, 0.042, 0.009)
  plaque('fare', -0.864, 0.568, 0.48, 0.321, 0.152)
  box('seal', -0.858, 0.25, 0.482, 0.26, 0.136, 0.006, 0.003)
  box('flint', -0.858, 0.25, 0.494, 0.212, 0.099, 0.018, 0.006)
  rod('chrome', -0.858, 0.246, 0.509, 0.02, 0.019, 'z', 12)
  box('badge', -1.042, 0.966, 0.398, 0.166, 0.159, 0.046, 0.015, -0.62)
  box('display', -1.042, 0.976, 0.425, 0.142, 0.131, 0.008, 0, -0.62)
  for (let k = 0; k < 2; k++) {
    let x = k === 0 ? -0.731 : 0.883
    box('flint', x, 0.49, -1.244, k === 0 ? 1.011 : 0.5, 0.98, 0.631, 0.018)
    box('console', x, 0.94, -1.236, k === 0 ? 1.08 : 0.65, 0.118, 0.702, 0.019)
  }
  box('console', -0.772, 1.044, -1.2, 0.932, 0.284, 0.404, 0.03, -0.14)
  box('badge', -0.772, 1.065, -0.976, 0.851, 0.206, 0.036, 0.018, -0.14)
  for (let j = 0; j < 3; j++) {
    let x = -1.018 + j * 0.158
    rod('aluminium', x, 1.081, -0.951, 0.071, 0.039, 'z', 32)
    plaque('gauge', x, 1.081, -0.929, 0.132, 0.132)
  }
  for (let j = 0; j < 6; j++) {
    let x = -0.568 + j * 0.035
    rod(j === 4 ? 'red' : j === 1 ? 'display' : 'roller', x, 1.118, -0.948, 0.011, 0.04, 'z', 12)
    box('seal', x, 1.047, -0.946, 0.022, 0.039, 0.038, 0.003)
  }
  rod('chrome', -0.389, 1.032, -0.809, 0.046, 0.175)
  box('seal', -0.389, 1.136, -0.801, 0.072, 0.06, 0.149, 0.024)
  rod('flint', -0.833, 0.238, -0.532, 0.069, 0.476)
  box('driver', -0.833, 0.506, -0.532, 0.46, 0.143, 0.435, 0.055)
  box('driver', -0.833, 0.798, -0.328, 0.442, 0.585, 0.115, 0.043, 0.11)
  for (let b of [-1, 1])
    pipe(
      'chrome',
      [
        [-0.833 + b * 0.166, 0.405, -0.502],
        [-0.833 + b * 0.166, 0.48, -0.282],
        [-0.833 + b * 0.166, 0.884, -0.271],
      ],
      0.012,
    )
  wall(0, 0, end * 7.44, yaw)
  box('dado', 0, 0.408, 0, 2.64, 0.816, 0.081)
  box('cream', 0, 2.147, 0, 2.61, 0.422, 0.081)
  for (let s of [-1, 1]) {
    box('dado', s * 1.234, 1.38, 0, 0.113, 1.142, 0.085)
    box('dado', s * 0.352, 1.38, 0, 0.064, 1.153, 0.089)
    glazing(s * 0.784, 1.371, 0.049, 0.821, 1.147, 0.062)
    pipe(
      'seal',
      [
        [s * 0.514, 0.811, -0.043],
        [s * 0.617, 1.1, -0.043],
        [s * 0.853, 1.315, -0.043],
      ],
      0.009,
      8,
      2,
    )
    box('seal', s * 0.868, 1.315, -0.048, 0.016, 0.582, 0.017, 0, 0, 0, s * 0.134)
    box('roller', s * 0.786, 1.883, 0.098, 0.837, 0.105, 0.033)
  }
  glazing(0, 1.371, 0.048, 0.661, 1.146, 0.06)
}
const data = [],
  norms = [],
  indices = [],
  merged = new Map()
let cnt = 0
for (const [m, list] of parts) {
  const g = mergeGeometries(list)
  merged.set(m, g)
  if (m.endsWith('glass')) continue
  data.push(g.attributes.position.array)
  norms.push(g.attributes.normal.array)
  indices.push(Uint32Array.from(g.index.array, (n) => n + cnt))
  cnt += g.attributes.position.count
}
const buf = (a) => Buffer.from(a.buffer, a.byteOffset, a.byteLength)
const stream = Buffer.concat([
  buf(
    Uint32Array.of(
      cnt,
      indices.reduce((a, g) => a + g.length, 0),
    ),
  ),
  ...[...data, ...norms, ...indices].map(buf),
])
console.log(cnt, 'vertices')
const ao = execFileSync('/tmp/natsubake', [], { input: stream, maxBuffer: 64 << 20 })
let vals = new Float32Array(ao.buffer, ao.byteOffset, cnt),
  idx = 0
console.log(vals.slice(0, 10))
let car = new T.Group()
for (let [m, g] of merged) {
  const mat = new T.MeshStandardMaterial({ name: m })
  if (!m.endsWith('glass')) {
    let col = new Uint8Array(g.attributes.position.count * 3)
    for (let k = 0; k < col.length; k += 3) {
      let a = Math.min(1, Math.pow(vals[idx++], 0.87) * 0.86)
      col[k] = col[k + 1] = col[k + 2] = Math.round(255 * a)
    }
    g.setAttribute('color', new T.BufferAttribute(col, 3, true))
  }
  let mesh = new T.Mesh(g, mat)
  mesh.name = m
  car.add(mesh)
}
globalThis.FileReader = class {
  async readAsArrayBuffer(b) {
    this.result = await b.arrayBuffer()
    this.onloadend?.()
  }
  async readAsDataURL(b) {
    this.result = 'data:' + b.type + ';base64,' + Buffer.from(await b.arrayBuffer()).toString('base64')
    this.onloadend?.()
  }
}
let glb = await new GLTFExporter().parseAsync(car, { binary: true })
writeFileSync('public/mori/kirara.glb.gz', gzipSync(Buffer.from(glb), { level: 9 }))
console.log(glb.byteLength)
