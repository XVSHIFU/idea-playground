import * as T from 'three'
import { Kit, type Paint, pi } from './craft'
import { V, up } from './track'
import { seaY } from './coast'

const buoy = new T.TorusGeometry(0.213, 0.064, 8, 24)
const spool = new T.TorusGeometry(0.149, 0.019, 5, 20)
const ring = new T.TorusGeometry(0.247, 0.054, 8, 28)
const cleat = new T.Quaternion().setFromAxisAngle(V(1), pi / 2)
function chine(z: number) {
  const k = Math.max(0, (z + 3.58) / 8)
  return 1.365 * (0.847 + 0.21 * Math.sin(k * pi * 0.799) - 0.968 * Math.pow(k, 4.57))
}
const sheer = (z: number) => 0.789 + 0.011 * (z + 1) ** 2 + 0.158 * Math.max(0, z / 4.42) ** 3
const profile = (z: number, f: number, dy: number) => V(chine(z) * f, sheer(z) + dy, z)
function planks(ribs: number[][], base = false) {
  const points: number[] = [],
    uv: number[] = [],
    idx: number[] = []
  for (let i = 0; i <= 37; i++) {
    const z = -3.58 + (8 * i) / 37
    for (const [j, [f, h]] of ribs.entries()) {
      const p = profile(z, f, h)
      if (base) p.y = h + 0.059 * (z / 4.42) ** 3
      points.push(...p.toArray())
      uv.push((1.7 * i) / 37, j / (ribs.length - 1))
      const n = i * ribs.length + j,
        r = ribs.length
      if (i && j) idx.push(n - r - 1, n - 1, n, n - r - 1, n, n - r)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}
const deck = planks([
  [-0.91, -0.252],
  [0.91, -0.252],
])
const line = planks(
  [
    [0.83, -0.17],
    [0.925, 0.036],
    [0.947, 0.121],
  ],
  true,
)
const stem = planks([
  [0.936, -0.282],
  [0.936, -0.028],
  [1, -0.026],
])
const rail = planks([
  [1, -0.059],
  [1.031, -0.034],
  [1.03, 0.014],
  [0.97, 0.021],
  [0.928, -0.005],
])
// A raised sheer at the bow. Inner side is slightly recessed and shadowed.
const sheerSide = planks([
  [0.999, -0.028],
  [0.938, -0.044],
  [0.897, -0.26],
])
{
  // Keel to sheer has a level boot stripe, even as the gunwale rises.
  const p = stem.getAttribute('position')
  for (let i = 0; i < p.count; i += 3) {
    p.setY(i, 0.116 + 0.059 * (p.getZ(i) / 4.42) ** 3)
    p.setY(i + 1, 0.315 + 0.45 * (sheer(p.getZ(i)) - 0.78))
    p.setX(i + 1, chine(p.getZ(i)) * 0.975)
  }
  stem.computeVertexNormals()
}
function mirror(g: T.BufferGeometry) {
  const m = g.clone()
  m.scale(-1, 1, 1)
  const a = m.index!.array
  for (let i = 0; i < a.length; i += 3) [a[i], a[i + 1]] = [a[i + 1], a[i]]
  return m
}
const strips = [line, stem, sheerSide, rail].map((g) => [mirror(g), g])
export function fleetAt(root: T.Group, paint: Paint) {
  const fleet: T.Group[] = []
  const quay = new Kit(paint, root)
  const north = new T.Vector3(0, 1, 0)
  for (let i = 0; i < 6; i++) {
    const x = -116 + (i % 3) * 8.92,
      z = i < 3 ? 111.6 : 149.4
    const L = [0.94, 0.826, 1, 0.744, 1.04, 0.918][i]
    const yaw = [-0.139, 0.19, -0.095, 0.083, -0.125, -0.088][i] + (i >= 3 ? pi : 0)
    const lines: Array<(boat: T.Group) => void> = []
    const k = new Kit(paint, root, x, seaY, z, yaw),
      b = k.block.bind(k)
    const trim = ['vermilion', 'ink', 'copper', 'ink', 'copper', 'vermilion'][i]
    const hull = i % 3 === 0 ? 'chalk' : i % 3 === 1 ? 'copper' : 'white'
    const g = V(1, 1, 1)
    k.part('slate', deck, V(), g)
    for (const s of [-1, 1]) {
      for (let j = 0; j < 4; j++) k.part(['ink', hull, 'mortar', 'ink'][j], strips[j][(s + 1) / 2], V(), g)
      const pt = (z: number, h: number) => profile(z, 0.94 * s, h)
      for (let p of [-3.38, -2.26, 1.78, 2.44, 3.12, 3.77, 4.33]) k.beam('steel', pt(p, 0), pt(p, 0.346), 0.018)
      for (const [a, z] of [
        [-3.38, -2.26],
        [1.78, 2.44],
        [2.44, 3.12],
        [3.12, 3.77],
        [3.77, 4.33],
      ])
        k.beam('steel', pt(a, 0.346), pt(z, 0.346), 0.021)
      const fenderRot = new T.Quaternion().setFromAxisAngle(up, pi / 2)
      for (const p of [-2.71, -1.27, 1.43]) {
        const f = profile(p, 1.029 * s, -0.353)
        k.part('ink', buoy, f, g, fenderRot)
        k.beam('bark', pt(p, 0.044), f.clone().add(V(0, 0.209, 0)), 0.016)
      }
      const end = V(s * 1.92, 1.561, i < 3 ? -6.35 : -5.29).applyAxisAngle(up, i >= 3 ? pi - yaw : -yaw)
      end.x /= L
      end.z /= L
      const post = end
        .clone()
        .multiply(V(L, 1, L))
        .applyAxisAngle(north, yaw)
        .add(V(x, seaY, z))
      quay.post('ink', post.x, post.z, seaY + 1.442, 0.203, 0.082)
      quay.post('copper', post.x, post.z, seaY + 1.61, 0.042, 0.122)
      const rope = new T.CatmullRomCurve3([
        pt(-3.32, 0.066),
        pt(-3.615, 0.02),
        pt(-3.62, -0.178)
          .lerp(end, 0.4)
          .add(V(0, -0.379, 0)),
        end,
      ])
      const tube = new T.TubeGeometry(rope, 14, 0.022, 6)
      const line = new T.Mesh(tube, paint('dust'))
      k.root.add(line)
      const p = tube.attributes.position,
        anchor = p.clone(),
        delta = V()
      lines.push((boat) => {
        // Re-express the fixed quay post in the rocking gunwale frame.
        delta
          .copy(post)
          .sub(boat.position)
          .applyQuaternion(boat.quaternion.clone().invert())
          .divide(boat.scale)
          .sub(end)
        for (let n = 0; n < p.count; n++) {
          const a = T.MathUtils.smoothstep(Math.floor(n / 7), 3, 14)
          p.setXYZ(
            n,
            anchor.getX(n) + delta.x * a,
            anchor.getY(n) + delta.y * a + Math.sin(a * pi) * boat.userData.tension * 1.38,
            anchor.getZ(n) + delta.z * a,
          )
        }
        p.needsUpdate = true
      })
      k.post('steel', s * 0.805, -3.33, 0.729, 0.157, 0.048)
      for (let p of [-0.44, 1.11]) {
        k.post('white', s * 0.773, p, 0.892, 1.02, 0.047)
        b('white', s * 0.818, 1.249, p, 0.063, 1.186, 0.094, 1)
      }
    }
    b(hull, 0, 0.391, -3.584, 2.284, 0.765, 0.093, 0.94)
    b('ink', 0, 0.791, -3.592, 2.389, 0.074, 0.133)
    b(trim, 0, 0.082, -3.64, 2.247, 0.136, 0.062)
    b('copper', 0, 0.781, -2.61, 1.11, 0.437, 0.705, 0.71, 0, 0, 0, true)
    b('slate', 0, 0.996, -2.61, 1.16, 0.054, 0.782)
    for (let j = 0; j < 6; j++) k.part('dust', spool, V(-0.21, 1.041 + j * 0.029, -2.65), g, cleat)
    b(hull, 0, 0.874, 0.35, 1.619, 0.674, 1.582, 1, 0, 0, 0, true)
    b('pane', 0, 1.487, 0.35, 1.56, 0.59, 1.48, 0.86)
    for (let s of [-1, 1]) {
      b('steel', s * 0.786, 1.505, 0.33, 0.075, 0.615, 0.045)
      b(hull, 0.24 * s, 1.49, -0.407, 0.04, 0.61, 0.066)
      b(hull, 0.289 * s, 1.49, 1.104, 0.049, 0.61, 0.043)
      b('ink', 0.28 * s, 1.42, -0.44, 0.046, 0.636, 0.043)
    }
    b('cedar', 0, 1.079, -0.498, 0.496, 1.352, 0.086)
    b('pane', 0, 1.426, -0.546, 0.407, 0.457, 0.031)
    b('steel', 0.157, 1.065, -0.576, 0.044, 0.25, 0.045)
    b(hull, 0, 1.836, 0.3, 1.974, 0.102, 2.075, 1, 0, 0, 0, true)
    b(trim, 0, 1.91, 0.3, 2.005, 0.063, 2.105)
    for (let h = 0; h < 2; h++) b('ink', 0, 1.851 + h * 0.61, 0.36, 0.12, 0.061, 0.117)
    k.post('steel', 0, 0.41, 1.913, 1.532, 0.031)
    b('steel', 0, 2.663, 0.4, 1.364, 0.034, 0.057)
    k.beam('ink', V(-0.47, 1.891, 0.5), V(-0.68, 3.101, 0.5), 0.011)
    k.beam('steel', V(0.38, 1.928, 0.51), V(0, 2.92, 0.4), 0.019)
    k.post('white', 0, 0.41, 3.359, 0.119, 0.055)
    k.part('vermilion', ring, V(-0.554, 0.966, -0.527), g)
    for (let j = 0; j < 4; j++) {
      const a = pi * 0.5 * j
      b(
        'chalk',
        -0.554 + 0.248 * Math.cos(a),
        0.966 + 0.248 * Math.sin(a),
        -0.53,
        0.115,
        0.061,
        0.111,
        1,
        0,
        0,
        a,
      )
    }
    const boat = k.finish()
    boat.scale.set(L, 1, L)
    boat.userData.lines = lines
    fleet.push(boat)
  }
  quay.finish()
  return fleet
}
