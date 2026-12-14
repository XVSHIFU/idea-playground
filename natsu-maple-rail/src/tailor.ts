// Original metric meshes for 11.1. All vertices are authored in the common
// bind space. Rings at elbows and knees are shared by the two adjoining bones.
import * as T from 'three'
import { V } from './track'
type Point = T.Vector3
export const { sin, cos, PI, abs, exp, sqrt, pow } = Math
export const tau = 2 * PI
export const { clamp, lerp, smoothstep: ss } = T.MathUtils
export const bell = (x: number) => exp(-x * x)
export const signed = (n: number, k: number) => Math.sign(n) * pow(abs(n), k)
export type Skin = { bone: number; base: Point }
type Ring = [number, number, number, number?, number?, number?] // y, radii, forward offset, width offset, value
export class Tailor {
  pos: number[] = []
  color: number[] = []
  index: number[] = []
  far: number[] = []
  ids: number[] = []
  weights: number[] = []
  bones: T.Bone[] = []
  detail: boolean
  colors = new Map<number, T.Color>()
  constructor(high = true) {
    this.detail = high
  }
  joint(name: string, base = V()) {
    const b = new T.Bone()
    b.position.copy(base)
    b.name = name
    const bone = this.bones.push(b) - 1
    return { base, bone }
  }
  point(b: Skin, p: Point, col: number, k = 1, next?: Skin, w = 0) {
    let c = this.colors.get(col)
    if (!c) {
      c = new T.Color(col)
      this.colors.set(col, c)
    }
    this.pos.push(p.x + b.base.x, p.y + b.base.y, p.z + b.base.z)
    this.color.push(c.r * k, c.g * k, c.b * k)
    this.ids.push(b.bone, next?.bone ?? 0, 0, 0)
    this.weights.push(1 - w, w, 0, 0)
  }
  // Surface with loops in the horizontal direction. Wrap avoids a seam down the face.
  grid(rows: number, n: number, f: (row: number, col: number) => void, wrap = true, flip = false) {
    const start = this.pos.length / 3,
      step = wrap ? n : n + 1
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < step; j++) {
        f(i, j)
        if (i > 0 && j < n) {
          const a = start + step * (i - 1) + j,
            b = a - j + ((j + 1) % step),
            c = a + step,
            d = b + step
          if (flip) this.index.push(a, c, b, c, d, b)
          else this.index.push(a, b, c, c, b, d)
        }
      }
    // Coarser connectivity, identical joints, shared UV-less attributes.
    // Preserve both ends of open curves and all short cross sections.
    const di = rows > 9 ? 2 : 1,
      dj = n > 10 ? 2 : 1
    for (let i = 0; i < rows - 1; i += di)
      for (let j = 0; j < n; j += dj) {
        const h = Math.min(i + di, rows - 1) * step + start
        const jj = Math.min(n, j + dj) % step
        const a = start + i * step + j,
          b = start + i * step + jj,
          c = h + j,
          d = h + jj
        if (flip) this.far.push(a, c, b, c, d, b)
        else this.far.push(a, b, c, c, b, d)
      }
  }
  form(
    b: Skin,
    col: number,
    rings: Ring[],
    res = 18,
    box = 1,
    shape?: (p: Point, a: number, y: number) => number,
    next?: Skin,
    seam = 0,
  ) {
    const n = this.detail ? res : Math.max(6, Math.floor(res * 0.55))
    this.grid(
      rings.length,
      n,
      (i, j) => {
        const [y, w, d, z = 0, x = 0, k = 1] = rings[i],
          a = (j * tau) / n
        const p = V(x + w * signed(sin(a), box), y, z + d * signed(cos(a), box))
        const s = shape ? shape(p, a, y) : 1
        this.point(b, p, col, k * s, next, next ? 1 - ss(y, seam - 0.058, seam + 0.058) : 0)
      },
      true,
      rings[0][0] > rings.at(-1)![0],
    )
  }
  tube(b: Skin, col: number, line: Point[], r: number, n = 5, sides = 5, k = 1, taper = 0) {
    const curve = new T.CatmullRomCurve3(line)
    const basis = curve.computeFrenetFrames(n, false)
    const ps = curve.getPoints(n)
    this.grid(n + 1, sides, (i, j) => {
      const a = (j * tau) / sides,
        rad = r * (1 - taper * Math.pow(i / n, 2))
      this.point(
        b,
        ps[i]
          .clone()
          .addScaledVector(basis.normals[i], cos(a) * rad)
          .addScaledVector(basis.binormals[i], sin(a) * rad),
        col,
        k,
      )
    })
  }
  // Separate ribbon panels for folded edges, collar, seams, apron and straps.
  ribbon(b: Skin, c: number, n: number, fn: (t: number, u: number) => Point, width = 2, k = 1) {
    this.grid(
      n + 1,
      width,
      (i, j) => this.point(b, fn(i / n, (2 * j) / width - 1), c, k * (j === width ? 0.83 : 1)),
      false,
    )
  }
  mesh() {
    const g = new T.BufferGeometry()
    g.setIndex(this.index)
    g.setAttribute('position', new T.Float32BufferAttribute(this.pos, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(this.color, 3))
    g.setAttribute('skinIndex', new T.Uint16BufferAttribute(this.ids, 4))
    g.setAttribute('skinWeight', new T.Float32BufferAttribute(this.weights, 4))
    g.computeVertexNormals()
    const m = new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.81,
      metalness: 0,
      side: T.DoubleSide,
    })
    m.shadowSide = T.FrontSide
    const mesh = new T.SkinnedMesh(g, m)
    const coarse = new T.BufferGeometry()
    coarse.attributes = g.attributes
    coarse.setIndex(this.far)
    mesh.userData.coarse = coarse
    mesh.add(...this.bones)
    mesh.bind(new T.Skeleton(this.bones))
    mesh.frustumCulled = false
    mesh.castShadow = mesh.receiveShadow = true
    return mesh
  }
}
