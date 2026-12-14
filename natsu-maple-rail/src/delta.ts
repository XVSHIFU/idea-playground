import * as T from 'three'
import { type planting, Batch } from './forest'
import { V, up, tau, rng } from './track'
import {
  dock,
  az,
  water,
  local,
  bankY,
  rightOfWay,
  level,
  width,
  shore,
  river,
  houses,
  project,
} from './lakeside'
import { minato } from './minato'
import { waters, islet, stoneAt } from './waters'
import { palette } from './craft'
import { woodland, type Light, type Maps } from './light'
import { cellCuller } from './cells'

type Seed = ReturnType<typeof planting>
const rim = (u: number, d: number) =>
  V(
    -29 + (islet(u) + d) * Math.cos(u),
    water +
      Math.max(-5, d * 0.159) *
        (0.78 + 0.25 * Math.sin(15 * u) + 0.25 * Math.cos(9 * u) + 0.12 * Math.sin(31 * u)) +
      0.37 * Math.sin(53 * u),
    66 + (islet(u) + d) * Math.sin(u),
  )
export function* delta(scene: T.Scene, renderer: T.WebGLRenderer, m: Maps, l: Light, g: Seed) {
  const place = new T.Group()
  place.position.copy(dock.p)
  place.rotation.y = az
  scene.add(place)
  place.visible = false
  let r = rng(881235)
  const terrain = new Batch(),
    wet = new Batch(),
    village = minato(place, palette(m, l)),
    pc = new T.Object3D()
  const cells = cellCuller()
  const randTint = () => V(1, r(0.87, 1.1), 0.96)
  // The same cross-sections as the collision survey, sampled more closely
  // at the dock, shallows and gravel bars. Shared normals across cells.
  const xs: number[] = [],
    zs: number[] = []
  for (let x = -180; x <= 97; x += x < -57 ? 4 : x > 51 ? 1.9 : 0.473) xs.push(x)
  for (let z = -73; z <= 194; z += z < -23 || z > 119 ? 1.9 : 0.442) zs.push(z)
  yield
  for (const [j, z] of zs.entries()) {
    if (j % 54 === 0) yield
    xs.forEach((x, i) => {
      const h = bankY(x, z),
        bed = Math.min(x - shore(z), Math.abs(z - river(x)) - width(x))
      if (i && j) {
        const base = terrain.len - xs.length - 1
        if ((x < rightOfWay(z) - 0.98 || (z > 76 && z < 124)) && x > shore(z) - 4.2) {
          terrain.indices.push(
            base,
            base + xs.length,
            base + 1,
            base + 1,
            base + xs.length,
            base + xs.length + 1,
          )
        }
      }
      terrain.v(
        V(x, h, z),
        up,
        x + 1000,
        z,
        V(1 + T.MathUtils.smoothstep(-bed, -1.8, 0.52), r(0.85, 1.18), 0.9),
      )
    })
  }
  yield
  const soil = terrain.build()
  soil.computeVertexNormals()
  const land = new T.Mesh(soil, woodland(l, 'land'))
  place.add(land)
  const region = cells.mesh(land, 12)
  region()
  yield
  const woods = new Batch()
  for (let j = 0; j < 7; j++)
    for (let i = 0; i <= 328; i++) {
      const a = 1.19 + (i / 328) * 3.85
      const p = rim(a, [-13, 0, 2, 7, 15, 30, 52][j])
      if (i && j) wet.quad(wet.len - 330, 329)
      wet.v(p, up, p.x, p.z, V(j < 2 ? 2 : 1, r(0.45, 0.9), 1))
      if (j === 2 || j === 4 || j === 5)
        for (let n = 0; n < 4; n++) {
          const root = rim(a + r(-0.009, 0.009), j === 2 ? r(1, 5) : j === 4 ? r(6, 16) : r(19, 31))
          const h = r(1.72, 6.49)
          woods.blade(
            root.add(V(0, h * 0.38, 0)),
            V(0.05, 1, 0.112).normalize(),
            h * 1.51,
            h * r(0.54, 1.09),
            12 + n,
            randTint(),
            a + r(-1.1, 1.1),
            false,
          )
        }
    }
  // Lights across the bay are physical points at the foot of the wooded skyline.
  const lightGeo = new T.BufferGeometry(),
    markers: number[] = [],
    watt: number[] = []
  const rand = rng(8519)
  for (let i of [1.48, 1.67, 1.935, 2.157, 2.55, 2.72, 3.155, 3.52, 3.8, 4.1]) {
    for (let n = 0; n < 12; n++) {
      const p = rim(i + rand(-0.068, 0.068), -0.95)
      p.y = water + rand(0.71, 1.94)
      markers.push(...p.toArray())
      watt.push(rand(0.23, 1))
    }
  }
  lightGeo.setAttribute('position', new T.Float32BufferAttribute(markers, 3))
  lightGeo.setAttribute('seed', new T.Float32BufferAttribute(watt, 1))
  const lamps = new T.Points(
    lightGeo,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: l,
      blending: T.AdditiveBlending,
      vertexShader: `attribute float seed;varying float light;uniform vec4 uDay,uStorm;void main(){light=smoothstep(.19,.89,uDay.w+.39*(seed-.55))*seed*(1.-uStorm.y*.88);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=1.7+seed*2.1;}`,
      fragmentShader: `varying float light;void main(){float m=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,.521,.213,light*exp(-m*m*16.));}`,
    }),
  )
  place.add(lamps)
  lamps.layers.enable(2)
  // A rocky tongue reaches into the lake from the left, rooted below
  // the surface. It shares both the colour and the reflected view.
  const bank = new Batch(),
    spur = rng(30492)
  const point = (u: number, v: number) => {
    const profile = (1 - u) * (0.68 + 0.15 * Math.sin(12 * u) + 0.15 * Math.sin(21 * u + 0.4))
    const h = profile * (1 - v * v)
    return V(
      -193 + u * 99 + v * 6,
      water -
        1.18 +
        17 * h +
        (0.51 * Math.sin(u * 67 + v * 8) + 0.39 * Math.sin(v * 17)) * Math.max(0.22, 1 - u),
      108 + u * 37 + v * (22 - 18 * u) + 3 * Math.sin(u * 6.9),
    )
  }
  for (let i = 0; i <= 76; i++)
    for (let j = 0; j <= 17; j++) {
      const u = i / 76,
        v = j / 8.5 - 1,
        p = point(u, v)
      if (i * j) bank.quad(bank.len - 19, 18)
      bank.v(p, up, p.x, p.z, V(1, spur(0.4, 0.82), 0.88))
      if (p.y > water + 0.99 && spur() < 0.66) {
        const h = (1.24 + 4.2 * (1 - u)) * spur(0.54, 1.32)
        for (let n = 0; n < 3; n++)
          woods.blade(
            p.clone().add(V(0, h * 0.39 - 0.37, 0)),
            V(0.04, 1, 0.07),
            h * 1.42,
            h * spur(0.55, 0.83),
            12 + n,
            V(0.49, spur(0.28, 0.63), 1),
            n * 2.27 + v,
            false,
          )
      }
    }
  for (let i = 0; i <= 64; i++)
    for (let j = 0; j <= 12; j++) {
      const u = i / 64,
        v = 1 - j / 6
      const p = V(
        -7 - 72 * u,
        water - 1.04 + (8.25 + 2.07 * Math.cos(u * 9.1)) * (1 - u) * (1 - v * v) + spur(-0.44, 0.38),
        188 + v * (16 - 7 * u) + Math.sin(u * 14) * 3,
      )
      if (i * j) bank.quad(bank.len - 14, 13)
      bank.v(p, up, p.x, p.z, V(1, spur(0.39, 0.73), 1))
      if (p.y <= water + 0.3 || spur() > 0.77) continue
      const h = spur(2.05, 5.15) * (1.13 - 0.68 * u)
      for (let j = 0; j < 3; j++)
        woods.blade(
          p.clone().add(V(0, h * 0.25, 0)),
          V(0.11, 1, -0.056),
          h * 1.51,
          0.86 * h,
          12 + ((i + j) % 4),
          V(0.53, spur(0.36, 0.8), 0.87),
          j * 2.06 + u,
          false,
        )
    }
  const rock = bank.build()
  rock.computeVertexNormals()
  const cape = new T.Mesh(rock, woodland(l, 'rock'))
  cape.layers.enable(2)
  place.add(cape)
  const farG = wet.build()
  farG.computeVertexNormals()
  const shoreLine = new T.Mesh(farG, woodland(l, 'land')),
    canopy = new T.Mesh(woods.build(), woodland(l, 'ridge'))
  for (const obj of [shoreLine, canopy]) {
    obj.layers.enable(2)
    place.add(obj)
  }
  // Near trees, trees in the reflection pass, and collision clearances use
  // the same placements. No second copy of any woody or leafy geometry.
  yield
  const grids = new Map<string, { p: T.Vector3; k: number; list: T.Matrix4[] }>()
  function plant(x: number, z: number, k: number, scale: number, h = bankY(x, z)) {
    if (z < 1 && x < -3.5 && x > -22.37) return
    if (h <= level(x) + 0.07 || (x < -34 && z >= 45 && z < 53)) return
    const ix = Math.floor(x / 29),
      iz = Math.floor(z / 29),
      id = [ix, iz, k].join(':')
    if (!grids.has(id)) grids.set(id, { p: V(ix * 29 + 14, 0, iz * 29 + 14), k, list: [] })
    pc.position.set(x, h - 0.17, z)
    pc.rotation.set(r(-0.043, 0.043), r(0, tau), r(-0.036, 0.036))
    pc.scale.set(scale, scale * r(0.86, 1.22), scale)
    pc.updateMatrix()
    grids.get(id)!.list.push(pc.matrix.clone())
  }
  for (const [x, z, k, s] of [
    [-33, 44, 0, 1.04],
    [-33.7, 51.4, 2, 0.72],
    [-27, 56, 0, 0.81],
    [-34, 65, 2, 0.93],
    [-28, 85.9, 1, 1],
    [-12, 88, 0, 1.1],
    [-2.8, 79.5, 2, 1.03],
    [-11, 55, 1, 1],
    [-26, 6.3, 0, 1.21],
    [-9, 9, 2, 0.81],
    [-6, -15, 1, 1.22],
    [-19, -9, 2, 1.16],
    [-36, 20, 3, 0.89],
    [-25, 40, 1, 0.86],
    [1, 55, 0, 0.69],
    [-32, 90, 0, 1.32],
  ])
    plant(x, z, k, s)
  const rocks: T.Matrix4[] = [],
    cover = new Batch()
  for (const [x, z, k, s] of [
    [1.54, 81, 0, 0.86],
    [-0.32, 82.62, 3, 1.06],
    [6.6, 87.26, 1, 0.84],
    [5.1, 90.5, 3, 1],
    [3.13, 81.36, 2, 0.56],
    [2.28, 82, 0, 0.6],
    [3.2, 86, 0, 0.91],
    [6.5, 99, 1, 1.1],
    [-14.9, 77.2, 1, 0.622],
    [-17.5, 80.15, 2, 0.63],
    [-34.4, 57, 1, 0.873],
    [1.2, 91, 2, 0.86],
    [-4, 95, 3, 0.82],
    [7, 105, 2, 0.83],
    [10, 112, 0, 0.81],
    [14, 116, 3, 1.11],
    [23, 118, 2, 1.26],
    [27, 114, 2, 1.13],
    [7, 65, 1, 0.64],
    [5, 73, 1, 0.66],
  ])
    plant(x, z, k, s)
  for (let i = 0; i < 45; i++) {
    const x = r(-21, 20),
      z = r(117, 129)
    if (x < shore(z)) continue
    plant(x, z, i % 3 ? 3 : 2, r(0.46, 1.17))
  }
  function pebble(p: T.Vector3, s: number) {
    pc.position.copy(p)
    pc.rotation.set(r(-0.51, 0.51), r(0, tau), r(-0.39, 0.39))
    pc.scale.set(s, s * r(0.45, 0.98), r(0.63, 1.61) * s)
    pc.updateMatrix()
    rocks.push(pc.matrix.clone())
  }
  for (let i = 0; i < 29; i++) pebble(stoneAt(-33.19 + i * 2.63, i), r(0.24, 0.64))
  for (let i = 0; i < 1680; i++) {
    const stream = i < 1100,
      x0 = r(-35, 63)
    const z = stream ? river(x0) + r(-1.5, 1.5) * (width(x0) + 0.578) : r(-3, 128)
    const x = stream ? x0 : shore(z) + r(-2.19, 1.67)
    const h = bankY(x, z)
    if (project(x, z).d < 2.25 || (x < -33 && z > 42 && z < 55)) continue
    const bank = stream ? Math.abs(z - river(x)) - width(x) : x - shore(z)
    pebble(V(x, h - 0.033, z), r(0.042, 0.138) + (bank > -0.51 ? r(0.0, 0.59) : 0.08))
  }
  for (let i = 0; i < 186; i++) {
    const x = r(-2, 28),
      z = river(x) + width(x) + r(0.13, 1.65)
    const p = V(x, bankY(x, z) - 0.08, z)
    if (i % 3) pebble(p, r(0.11, 0.72))
    for (let a = 0; a < 9; a++)
      cover.blade(
        p,
        V(Math.cos(a * 2.4), r(0.53, 1.56), Math.sin(a * 2.4)).normalize(),
        r(0.15, 0.79),
        r(0.13, 0.46),
        4 + (a % 4),
        randTint(),
        a,
      )
  }
  // Ground the overhanging maple behind the edge of the bench.
  const saved = r
  r = rng(199723)
  plant(-36.5, 53.31, 1, 0.683)
  plant(-35.2, 54.62, 4, 1.245)
  for (let i = 0; i < 29; i++) {
    const x = r(-38.05, -35.67),
      z = r(51.8, 55.3)
    pebble(V(x, bankY(x, z) - 0.12, z), r(0.19, 0.54))
  }
  r = saved
  const stones = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), g.rockMat, rocks.length)
  const geo = stones.geometry
  geo.setAttribute(
    'color',
    new T.Float32BufferAttribute(new Float32Array(geo.attributes.position.count * 3).fill(1), 3),
  )
  rocks.forEach((p, i) => stones.setMatrixAt(i, p))
  stones.layers.enable(3)
  place.add(stones)
  const occupied = (x: number, z: number) =>
    (z < 1.5 && x > -22.37) ||
    (x > -11 && Math.abs(z) < 13) ||
    houses.some(([a, b, w, d]) => Math.abs(x - a) < w / 2 + 0.99 && Math.abs(z - b) < d / 2 + 0.86)
  yield
  for (let i = 0; i < 1690; i++) {
    const x = r(-4, 28),
      z = r(71, 120),
      dist = Math.abs(z - river(x)) - width(x),
      d = rightOfWay(z) - x
    if (dist < 0.29 || d < 2.46 || (z > 109 && d < 5)) continue
    const y = bankY(x, z)
    if (y > level(x)) {
      if (i % 4 === 0 && dist > 1.3) plant(x, z, 4, r(0.41, 0.81))
      if (i % 3 !== 0) pebble(V(x, y - 0.157, z), r(0.21, 1.23))
      for (let j = 0; j < 11; j++)
        cover.blade(
          V(x, y - 0.051, z),
          V(Math.cos(j * 2.39), 1, Math.sin(j * 2.39)).normalize(),
          r(0.22, 0.86),
          r(0.21, 0.44),
          4 + (j % 4),
          randTint(),
          i * 0.66 + j,
        )
    }
  }
  for (let j = 0; j < 38; j++) {
    const z = r(88, 113),
      x = r(41, 52)
    if (Math.abs(river(x) - z) > width(x) + 2) plant(x, z, j % 3 ? 3 : 1, r(0.52, 1.15))
  }
  for (let i = 0; i < 4240; i++) {
    if (i % 1060 === 0) yield
    const z = r(-47, 146),
      x = r(-57, 66),
      margin = rightOfWay(z) - x
    if (
      z > 130 ||
      (x > -4 && z > 66 && z < 117 && x < 43) ||
      (margin < 4.7 && !(margin < -5 && z > 83 && z < 117)) ||
      x < shore(z) ||
      occupied(x, z)
    )
      continue
    const d = project(x, z).d
    const dist = Math.abs(z - river(x)) - width(x)
    if (
      (x < -33.4 && z > 42 && z < 57) ||
      d < 1.68 ||
      dist < 0.47 ||
      (x > -13 && x < 28 && z > 69 && z < 102 && Math.abs(z - 77 - 0.932 * x) < 4.65)
    )
      continue
    const y = bankY(x, z)
    const edge = z < -1 || z > 99 || x < -43
    if (d > 2.66 && dist > 2 && r() < (edge ? 0.195 : 0.046) && !(z > 37 && z < 78 && x < -32)) {
      plant(x, z, r() < 0.46 ? 3 : 2, r(0.63, 1.24))
      continue
    }
    if (r() < 0.14 && d > 2.04) plant(x, z, 4, r(0.37, 0.946))
    const size = r(0.19, 0.73)
    for (let j = 0; j < 9; j++) {
      const a = j * 2.37 + i
      const dir = V(Math.sin(a), r(0.45, 2), Math.cos(a)).normalize()
      cover.blade(V(x, y - 0.046, z), dir, size * r(0.71, 1.56), size * 0.61, 4 + (j % 4), randTint(), a)
    }
  }
  yield
  const under = new T.Mesh(cover.build(), g.foliage)
  place.add(under)
  const groups = [...grids.values()].map(({ p, k, list }) => {
    const lods = [0, 1].map((index) => {
      const group = new T.Group()
      for (let j = 0; j < 2; j++) {
        const trees = new T.InstancedMesh(g.blueprints[index][k][j], j ? g.foliage : g.wood, list.length)
        list.forEach((matrix, i) => {
          trees.setMatrixAt(i, matrix)
          trees.setColorAt(i, new T.Color(0.95 + 0.12 * Math.sin(i + 1), 0.98 + 0.18 * Math.cos(3 * i), 1))
        })
        if (k !== 4 && p.x < -10 && p.z > 0) trees.layers.enable(k === 3 ? 3 : 2)
        group.add(trees)
      }
      place.add(group)
      return group
    })
    return { p, k, lods }
  })
  yield
  const waterPass = waters(scene, place, renderer, l)
  return (
    camera: T.PerspectiveCamera,
    eye: T.Vector3,
    tier: number,
    photo: boolean,
    off: boolean,
    branchMetres = -1,
  ) => {
    const p = local(eye)
    lamps.visible = l.uDay.value.w > 0.03
    // From the pass the embankment fully occludes the old background treeline.
    place.visible = branchMetres < 82 && p.distanceToSquared(V(-17, 0, 60)) < 218 ** 2
    if (!place.visible) return
    place.updateWorldMatrix(true, true)
    cells.start(camera)
    region()
    village(p)
    for (const {
      p: q,
      k,
      lods: [near, far],
    } of groups) {
      const d = q.distanceTo(p)
      near.visible = d < [0, 19, 28][tier]
      far.visible = !near.visible && d < (k === 4 ? 41 : 78) + tier * 12
    }
    waterPass(camera, eye, p, tier, photo, off)
  }
}
