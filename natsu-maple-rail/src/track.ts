import * as T from 'three'
export const tau = 2 * Math.PI,
  sectors = 12,
  radius = (120 * sectors) / tau
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
export const up = V(0, 1, 0),
  center = V(radius)
export const wrap = (s: number, n: number) => s - n * Math.floor(s / n)
export function rng(seed: number) {
  return (a = 0, b = 1) => {
    seed ^= seed << 13
    seed ^= seed >>> 17
    seed ^= seed << 5
    return a + ((seed >>> 0) / 4294967296) * (b - a)
  }
}
// Preserve the alignment and arc length of all twelve sectors. The grove,
// station and hillside use their own survey data along this centreline.
export const track = new T.CatmullRomCurve3(
  Array.from({ length: sectors * 40 }, (_, i) => {
    const q = (i * tau) / 40,
      a = q / sectors,
      r = radius + 1.12 * Math.sin(q - 0.4) + 0.138 * Math.sin(q * 2.0 + 0.8)
    return V(radius - Math.cos(a) * r, 0.195 * Math.sin(q + 1.3) + 0.038 * Math.sin(2 * q), -Math.sin(a) * r)
  }),
  true,
  'centripetal',
)
track.arcLengthDivisions = sectors * 512
track.updateArcLengths()
const total = track.getLength()
export const L = total / sectors
export const kmh = L * 0.24
export const point = (s: number) => track.getPointAt(wrap(s, total) / total)
export function at(s: number) {
  const p = point(s),
    f = point(s + 0.1)
      .sub(point(s - 0.1))
      .normalize(),
    across = f.clone().cross(up).normalize()
  return {
    p,
    f,
    across,
    to: (x: number, y: number) => p.clone().addScaledVector(across, x).addScaledVector(up, y),
  }
}
export function carPose(s: number) {
  const front = point(s + 4.9),
    back = point(s - 4.9),
    dir = front.clone().sub(back).normalize()
  const x = dir.clone().cross(up).normalize(),
    y = x.clone().cross(dir),
    z = dir.clone().negate()
  const orientation = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z))
  const curv =
    at(s + 4)
      .f.sub(at(s - 4).f)
      .dot(x) / 8
  return { p: front.lerp(back, 0.5).addScaledVector(y, 1.105), orientation, curv }
}
