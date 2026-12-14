import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import * as T from 'three'
import { Kit, roof, pi, type Paint } from './craft'
import { V, rng } from './track'
import { mat, dockPath, shop, openShop } from './coast'
import { print } from './lettering'
import type { Moment } from './calendar'

function pane(
  parent: T.Group,
  x: number,
  y: number,
  z: number,
  width: number,
  height: number,
  angle: number,
) {
  const g = new T.Mesh(
    new T.PlaneGeometry(width, height),
    new T.MeshStandardMaterial({
      color: 0xd3e5eb,
      transparent: true,
      opacity: 0.073,
      roughness: 0.13,
      metalness: 0.54,
      side: T.DoubleSide,
      depthWrite: false,
    }),
  )
  g.position.set(x, y, z)
  g.rotation.y = angle
  parent.add(g)
}

export function lounge(parent: T.Group, paint: Paint) {
  const k = new Kit(paint, parent),
    b = k.block.bind(k)
  pane(parent, -7.016, 1.48, -1.58, 2.058, 1.385, 0)
  b('stone', -7.91, -0.386, 4.24, 3.96, 0.71, 5.66)
  for (let i = 0; i < 22; i++) b('cedar', -7.93, -0.057, 1.561 + i * 0.247, 3.83, 0.061, 0.244, 1.48)
  for (const x of [-9.74, -6.015]) {
    if (x === -9.74) b('bark', x, 1.4, 4.25, 0.117, 2.86, 5.52)
    else {
      pane(parent, x, 1.43, 4.26, 5.23, 1.88, pi / 2)
      for (const z of [2, 3.13, 4.35, 5.58, 6.89]) b('cedar', x, 1.52, z, 0.149, 2.78, 0.092)
      for (const y of [0.28, 2.56]) b('cedar', x, y, 4.3, 0.138, y < 1 ? 0.67 : 0.68, 5.4)
    }
  }
  b('cedar', -7.82, 1.28, 7.02, 3.9, 2.75, 0.124)
  for (let x of [-9.66, -8.14, -6.08]) {
    b('bark', x, 1.38, 1.58, 0.151, 2.82, 0.17)
    b('cedar', x, 2.59, 4.38, 0.122, 0.18, 5.49)
  }
  b('cedar', -8.94, 1.33, 1.58, 1.66, 2.85, 0.16)
  b('chalk', -7.88, 2.41, 1.58, 3.81, 0.59, 0.16)
  b('journeyPrint', -9.66, 1.5, 4.39, 0.96, 1.42, 0.039, 1.2, pi / 2)
  b('paper', -7.67, 2.48, 4.04, 1.56, 0.07, 0.14)
  b('ink', -7.76, 2.72, 4.14, 4.1, 0.143, 6.24)
  roof(k, -7.94, 2.85, 4.43, 4.58, 6.11, 0.63, false)
  b('ink', -7.85, 1.81, 6.953, 2.44, 0.882, 0.065)
  print(parent, V(-7.19, 2.355, 1.448), pi, 1.13, 4, 1, true).update(['待合室'])
  k.finish()
}
export function inn(root: T.Group, paint: Paint) {
  const k = new Kit(paint, root),
    b = k.block.bind(k),
    r = rng(342)
  const y = mat
  for (let i = 0; i < 22; i++) {
    const x = -83.55 + i * 0.92
    const h = T.MathUtils.lerp(dockPath[10].y, -4.078, T.MathUtils.smoothstep(x, -82, -69))
    b('stone', x, h - 0.225, 66, 0.916, 0.45, 3.32, r(0.66, 0.93))
    for (const z of [64.45, 67.55])
      if (z < 67 || x < -71) b('mortar', x, h + 0.043, z, 0.91, 0.097, 0.112, 0.79)
  }
  b('mortar', -67, y - 0.556, 73, 8.11, 0.672, 11.16)
  for (const x of [-71, -63]) {
    const west = x === -71
    if (west) {
      for (const z of [69, 77.89]) b('chalk', x, y + 1.39, z, 0.17, 2.98, z < 70 ? 3.17 : 1.32)
      b('bark', x, y + 0.065, 74, 0.213, 0.51, 7.07)
      b('chalk', x, y + 2.56, 74, 0.161, 0.718, 7.39)
      pane(root, x, y + 1.24, 74, 6.82, 1.88, pi / 2)
      for (let z = 70.61; z < 77.41; z += 1.66) b('cedar', x, y + 1.24, z, 0.17, 2.28, 0.062)
      for (const h of [0.31, 2.21]) b('bark', x, y + h, 74, 0.31, 0.1, 7.1)
    } else b('chalk', x, y + 1.36, 73, 0.21, 3.18, 11)
    for (let z of [67.5, 70.54, 77.22, 78.46]) b('bark', x, y + 1.31, z, 0.22, 3.31, 0.189)
    b('bark', x, y + 2.75, 73, 0.345, 0.266, 11.8)
  }
  b('chalk', -67, y + 1.33, 78.47, 8.19, 3.23, 0.2)
  b('bark', -67, y + 2.72, 73, 8.19, 0.148, 11.5)
  for (const x of [-69.43, -64.57]) {
    for (const z of [67.52, 70.13]) b('chalk', x, y + 1.34, z, 3.11, 3.11, 0.146, 1.06)
    for (let i = -4; i <= 4; i++)
      b('cedar', x + 0.337 * i, y + 0.34, 67.394, 0.33, 1.28, 0.137, r(0.78, 1.14))
    b('cedar', x, y + 1.65, 67.28, 1.87, 1.06, 0.13)
    for (let i = -4; i <= 4; i++) b('ink', x + i * 0.196, y + 1.65, 67.18, 0.031, 1.07, 0.04)
  }
  for (const s of [-1, 1]) {
    b('cedar', -67 + s * 1.47, y + 1.33, 68.83, 0.14, 3.13, 2.55)
    for (const z of [67.52, 70.11]) b('bark', -67 + s * 0.911, y + 1.39, z, 0.184, 3.22, 0.236)
    for (let i = 0; i < 16; i++) b('cedar', -67 + s * (0.15 + i * 0.25), y + 2.567, 72.88, 0.06, 0.127, 12.64)
  }
  b('cedar', -67, y + 2.356, 67.48, 2.48, 0.65, 0.247)
  b('cedar', -67, y + 2.35, 70.1, 2.49, 0.655, 0.191)
  b('stone', -67, y - 0.26, 68.08, 3.09, 0.128, 1.55)
  b('cedar', -67, y - 0.109, 69.55, 3.09, 0.221, 1.479, 1.84)
  roof(k, -67, y + 2.93, 73, 9.66, 12.58, 1.58)
  b('roof', -67, y + 2.65, 66.85, 5.07, 0.111, 1.91, 1, 0, -0.178)
  b('cedar', -68.47, y + 1.4, 67.15, 0.659, 1.72, 0.181)
  print(root, V(-68.47, y + 1.468, 67.042), pi, 0.477, 1, 3, true).update(['潮', 'の', '宿'])
  k.post('paper', -65.32, 66.875, y + 1.31, 0.578, 0.194)
  for (let i = 0; i < 7; i++) k.post('ink', -65.32, 66.875, y + 1.31 + i * 0.093, 0.014, 0.198)
  for (let z of [70.26, 72.52, 74.81, 77.18, 78.29]) b('bark', -67, y + 2.52, z, 8.17, 0.231, 0.151)
  k.finish()
  const slider = new Kit(paint, root, -67, y, 67.42)
  slider.block('cedar', 0, 0.94, 0, 1.71, 2.292, 0.108)
  for (let i = -6; i <= 6; i++) slider.block('bark', i * 0.129, 1.12, -0.058, 0.031, 1.62, 0.046)
  slider.block('brass', 0.67, 1, -0.089, 0.049, 0.3, 0.07)
  const door = slider.finish()
  const q = new Kit(paint, root, 0, y, 0),
    c = q.block.bind(q)
  // Woven mats and dyed cloth hems. Alternate weave along the shorter axis.
  for (let a = 0; a < 4; a++)
    for (let z = 0; z < 8; z++) {
      const x = -69.93 + 1.958 * a,
        h = 70.75 + 0.955 * z
      c('dust', x, -0.063, h, 1.956, 0.127, 0.958, r(1.41, 1.86), pi)
      for (const s of [-1, 1]) c('ink', x, 0.003, h + 0.458 * s, 1.959, 0.007, 0.036, 1.26)
    }
  for (let i = 0; i < 11; i++) c('cedar', -70.91 + i * 0.785, 1.34, 78.337, 0.06, 2.67, 0.047)
  c('cedar', -67, 0.12, 78.29, 8, 0.225, 0.158)
  c('cedar', -67, 2.24, 78.29, 8, 0.128, 0.16)
  c('journeyPrint', -67, 1.271, 78.249, 0.59, 1.42, 0.049, 1.05, pi)
  for (const x of [-68.47, -67.31])
    for (const z of [73.68, 74.32]) c('bark', x, 0.147, z, 0.095, 0.294, 0.095)
  c('cedar', -67.89, 0.322, 74, 1.61, 0.093, 0.941, 1.12, 0.013, 0, 0, true)
  c('ink', -67.89, 0.382, 74, 0.729, 0.027, 0.432, 0.87, 0.046, 0, 0, true)
  q.post('slate', -67.97, 73.98, 0.395, 0.163, 0.125)
  q.post('moss', -67.97, 73.98, 0.555, 0.024, 0.103)
  q.post('slate', -67.97, 73.98, 0.575, 0.027, 0.028)
  q.beam('slate', V(-68, 0.44, 74.04), V(-68.14, 0.552, 74.116), 0.035)
  for (let i = 0; i < 8; i++) {
    const f = (a: number) => V(-67.97, 0.555 + 0.134 * Math.sin(a), 74 + 0.078 * Math.cos(a))
    q.beam('bark', f((i * pi) / 8), f(((i + 1) * pi) / 8), 0.009)
  }
  for (let x of [-68.244, -67.75]) {
    q.post('chalk', x, 74, 0.394, 0.101, 0.068)
    q.post('bark', x, 74, 0.494, 0.002, 0.058)
  }
  for (const x of [-69.95, -66.52]) {
    const pillow = new RoundedBoxGeometry(0.735, 0.129, 0.734, 4, 0.061)
    const p = pillow.attributes.position
    for (let i = 0; i < p.count; i++) {
      const d = Math.max(Math.abs(p.getX(i)), Math.abs(p.getZ(i)))
      if (p.getY(i) > 0) p.setY(i, p.getY(i) * (1.34 - 0.51 * Math.pow(d / 0.37, 3)))
    }
    pillow.computeVertexNormals()
    q.part('slate', pillow, V(x, 0.067, 74.8), V(1, 1, 1))
  }
  for (let h of [0.051, 0.136, 0.193])
    c('white', -64.83, h, 76.06, 1.27, 0.084, 2.23, 0.89, h * 0.107, 0, 0, true)
  c('slate', -64.83, 0.268, 75.776, 1.32, 0.17, 1.685, 1.1, 0.018, 0, 0, true)
  c('chalk', -64.835, 0.339, 76.53, 1.334, 0.071, 0.326, 0.99, 0.017, 0.052, 0, true)
  c('white', -64.83, 0.304, 76.946, 0.737, 0.214, 0.358, 1, 0, 0, 0, true)
  for (let i = -6; i <= 6; i++)
    c('chalk', -64.83 + i * 0.096, 0.354, 75.64, 0.006, 0.004, 1.31, 0.82, 0.02, 0, 0)
  c('bark', -65.95, 0.195, 77.33, 0.468, 0.39, 0.483)
  for (const i of [-1, 1]) c('brass', -65.95, 0.41, 77.33 + i * 0.205, 0.425, 0.02, 0.04)
  const bulb = new T.Mesh(
    new T.CylinderGeometry(0.124, 0.171, 0.318, 18),
    new T.MeshBasicMaterial({ color: 0xffdea1 }),
  )
  bulb.position.set(-65.95, 0.597, 77.33)
  q.root.add(bulb)
  const shade = q.finish()
  const panels: { side: number; i: number; g: T.Group }[] = []
  for (let side of [-1, 1])
    for (let i = 0; i < 2; i++) {
      const h = new Kit(paint, root, -70.795 + i * 0.078, y, 74)
      h.block('chalk', 0, 1.27, 0, 0.035, 1.918, 1.737, 1.48)
      for (let j = -4; j <= 4; j++) h.block('cedar', 0, 1.27, j * 0.216, 0.066, 1.927, 0.019)
      for (let j = -5; j <= 5; j++) h.block('cedar', 0, 1.27 + j * 0.191, 0, 0.066, 0.019, 1.735)
      panels.push({ side, i, g: h.finish() })
    }
  return (p: T.Vector3, f?: Moment['suite']) => {
    shade.visible = Math.hypot(p.x + 67, p.z - 73) < 27
    door.position.x = -67 - (f?.door ?? 0) * 1.79
    bulb.material.color.setHex(0x705b48).lerp(new T.Color(0xffe1aa), f?.light ?? 1)
    for (const { side, i, g } of panels)
      g.position.z = 73.985 + side * (0.868 + i * 1.736 + (f?.screen ?? 0) * (2.421 - 1.662 * i))
  }
}
export function refreshment(root: T.Group, paint: Paint) {
  const y = shop[0].y,
    k = new Kit(paint, root, -33.78, y, -6.88),
    b = k.block.bind(k)
  b('steel', -0.21, 1, 0, 0.13, 1.99, 1.72)
  for (let s of [-1, 1]) b('white', 0.157, 1, s * 0.819, 0.76, 2, 0.081)
  for (let h = 0; h < 5; h++) {
    const a = 0.274 + 0.336 * h
    b('white', 0.126, a, 0, 0.636, 0.067, 1.61)
    for (let i = -4; i <= 4; i++) {
      const z = 0.162 * i,
        m = (h + i) % 3 ? 'moss' : 'slate'
      k.post(m, 0.249, z, a + 0.034, 0.188, 0.063, 1.6)
      k.post('white', 0.249, z, a + 0.074, 0.093, 0.064)
      b('drink' + ((i + h + 6) % 3), 0.317, a + 0.118, z, 0.105, 0.089, 0.006, 1.32, pi / 2)
      k.post('brass', 0.249, z, a + 0.167, 0.009, 0.065)
      k.post(m, 0.249, z, a + 0.198, 0.092, 0.034)
      k.post('brass', 0.249, z, a + 0.289, 0.018, 0.038)
    }
  }
  b('drink1', 0.51, 1.853, 0, 1.63, 0.254, 0.074, 1, pi / 2)
  b('ink', 0.136, 0.12, 0, 0.794, 0.24, 1.697)
  const group = k.finish()
  const gl = new Kit(paint, group, 0.512, 0, 0)
  pane(gl.root, 0, 1, 0, 1.62, 1.546, pi / 2)
  for (const s of [-1, 1]) gl.block('steel', 0.019, 0.99, s * 0.73, 0.093, 1.56, 0.067)
  gl.block('ink', 0.081, 0.945, 0.56, 0.073, 0.512, 0.047)
  const leaf = gl.finish()
  const sash = new Kit(paint, root, -30, y, -4.16)
  pane(sash.root, 0, 1.21, 0, 2.4, 2.45, 0)
  for (let i of [-1, 0, 1]) sash.block('copper', i * 1.191, 1.23, 0, 0.052, 2.432, 0.077)
  sash.block('steel', 0, 0.891, 0, 2.442, 0.077, 0.099)
  const slide = sash.finish()
  const flag = new Kit(paint, root, -30, y, -3.91)
  for (let i = -2; i < 3; i++) flag.block('slate', i * 0.478, 2.142, 0, 0.458, 0.47, 0.044, 0.92, 0, 0.03 * i)
  const blind = flag.finish()
  const sign = print(root, V(-28.36, y + 2.276, -3.81), 0, 0.992, 3, 1)
  return (p: T.Vector3, h: number, f?: Moment['suite']) => {
    const on = openShop(h)
    blind.visible = on
    slide.visible = on || !!f?.inside
    slide.position.x = -30 - 2.48 * (f?.shop || 0)
    group.visible = p.distanceToSquared(group.position) < 20 ** 2
    leaf.position.z = (f?.cool || 0) * 1.04
    sign.update([on ? '営業中' : '本日終'])
  }
}
