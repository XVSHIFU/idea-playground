import { survey } from '../src/survey'
import { modifyLand } from '../src/district'
import { terrain } from '../src/forest'
// Export the same constructed station, path and shrine for DCC inspection.
// The browser uses instancing, custom material UVs and a sun-space light field.
// In the static interchange model we bake the transforms, tints and UVs.
import * as T from 'three'
import { station } from '../src/station'
import { lighting } from '../src/light'
import { localMaps } from '../src/craft'
import { writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const maps = Object.fromEntries(
  [...localMaps, 'forestPrint'].map((name) => [name, Object.assign(new T.Texture(), { name })]),
)
const group = new T.Group()
const [land] = terrain()
station(group, maps, lighting(maps), survey([1, 2].map((s) => modifyLand(land.clone(), s))))
group.updateMatrixWorld(true)
const blocks: Buffer[] = []
let bytes = 0,
  total = 0
const info: any = {
  asset: { version: '2.0', generator: 'Aokaedeguchi · Three.js survey export' },
  scene: 0,
  scenes: [{ name: '青楓口', nodes: [0, 1, 2] }],
  nodes: ['青楓神社', '林間の道', '青楓口駅'].map((name) => ({ name, children: [] })),
  meshes: [],
  materials: [],
  accessors: [],
  bufferViews: [],
  images: [],
  textures: [],
  samplers: [
    { wrapS: 10497, wrapT: 10497, magFilter: 9729, minFilter: 9987 },
    { wrapS: 33071, wrapT: 33071, magFilter: 9729, minFilter: 9987 },
  ],
}
function block(b: Buffer) {
  const pad = 4 - (b.length % 4)
  const offset = bytes
  blocks.push(b)
  bytes += b.length
  if (pad < 4) {
    blocks.push(Buffer.alloc(pad))
    bytes += pad
  }
  return info.bufferViews.push({ buffer: 0, byteOffset: offset, byteLength: b.length }) - 1
}
function attr(a: Float32Array | Uint8Array | Uint32Array | Uint16Array, n: number, extra = {}) {
  const type = ['', 'SCALAR', 'VEC2', 'VEC3', 'VEC4'][n]
  const componentType =
    a instanceof Float32Array ? 5126 : a instanceof Uint8Array ? 5121 : a instanceof Uint16Array ? 5123 : 5125
  return (
    info.accessors.push({
      type,
      componentType,
      bufferView: block(Buffer.from(a.buffer, a.byteOffset, a.byteLength)),
      count: a.length / n,
      ...extra,
    }) - 1
  )
}
const mats = new Map<string, number>(),
  textures = new Map<string, number>()
function image(name: string, sign = false) {
  if (!textures.has(name)) {
    const opts = name.endsWith('R')
      ? ['-channel', 'B', '-evaluate', 'set', '100%', '+channel']
      : ['hinoki', 'andesite'].includes(name)
        ? ['-set', 'colorspace', 'RGB', '-colorspace', 'sRGB']
        : []
    const data = execFileSync(
      'convert',
      [
        'public/mori/' + name + '.webp',
        ...opts,
        '-sampling-factor',
        '4:4:4',
        '-quality',
        sign ? '94' : '89',
        'jpeg:-',
      ],
      { maxBuffer: 16e6 },
    )
    const source = info.images.push({ name, mimeType: 'image/jpeg', bufferView: block(data) }) - 1
    textures.set(name, info.textures.push({ source, sampler: sign ? 1 : 0 }) - 1)
  }
  return { index: textures.get(name) }
}
function material(m: T.MeshStandardMaterial) {
  const name = m.name || `Furin-${m.color.getHexString()}`
  if (mats.has(name)) return mats.get(name)
  const a: any = {
    name,
    doubleSided: true,
    pbrMetallicRoughness: {
      baseColorTexture: m.map ? image(m.map.name, !m.normalMap) : undefined,
      roughnessFactor: m.roughness,
      metallicFactor: m.metalness,
    },
  }
  if (m.transparent) {
    a.alphaMode = 'BLEND'
    a.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, m.opacity]
  }
  if (m.normalMap) {
    a.normalTexture = { ...image(m.normalMap.name), scale: m.normalScale.x }
    a.pbrMetallicRoughness.metallicRoughnessTexture = image(m.roughnessMap!.name)
    a.occlusionTexture = image(m.aoMap!.name)
  }
  const num = info.materials.push(a) - 1
  mats.set(name, num)
  return num
}
const I = new T.Matrix4(),
  transform = I.clone(),
  nm = new T.Matrix3(),
  shade = new T.Color()
const s = new T.Vector3(),
  v = new T.Vector3(),
  n = new T.Vector3(),
  p = new T.Vector3()
for (const [unit, child] of group.children.entries()) {
  const part = unit < 2 ? 0 : unit === group.children.length - 1 ? 2 : 1
  child.traverse((o) => {
    if (!(o instanceof T.Mesh)) return
    const mat = o.material as T.MeshStandardMaterial,
      inst = o instanceof T.InstancedMesh
    const g = o.geometry as T.BufferGeometry
    const many = inst ? o.count : 1,
      src = g.attributes.position,
      normal = g.attributes.normal,
      vs = src.count
    const is = g.index?.count ?? vs
    const coords = new Float32Array(vs * many * 3),
      uv = new Float32Array(vs * many * 2)
    const norms = new Float32Array(coords.length),
      rgb = new Uint8Array(vs * many * 4)
    const idx = vs * many < 65535 ? new Uint16Array(is * many) : new Uint32Array(is * many)
    const aabb = new T.Box3()
    total += idx.length / 3
    for (let i = 0; i < many; i++) {
      I.identity()
      shade.setRGB(1, 1, 1)
      if (inst) {
        o.getMatrixAt(i, I)
        if (o.instanceColor) o.getColorAt(i, shade)
      }
      shade.multiply(mat.color).multiplyScalar(mat.normalMap ? 1.92 : 1)
      transform.multiplyMatrices(o.matrixWorld, I)
      nm.getNormalMatrix(transform)
      s.setFromMatrixScale(I)
      for (let j = 0; j < vs; j++) {
        const k = i * vs + j
        v.fromBufferAttribute(src, j)
        n.fromBufferAttribute(normal, j)
        p.copy(v).applyMatrix4(transform)
        aabb.expandByPoint(p)
        p.toArray(coords, 3 * k)
        if (mat.normalMap) {
          p.copy(v).applyMatrix4(I)
          v.multiply(s)
          const wood = mat.map!.name === 'hinoki'
          uv[k * 2] =
            (Math.abs(n.y) > 0.66 ? v.x : Math.abs(n.x) > 0.66 ? v.z : v.x) * (wood ? 0.98 : 0.62) +
            0.094 * p.x
          uv[k * 2 + 1] = 1 - ((Math.abs(n.y) > 0.66 ? v.z : v.y) * (wood ? 0.36 : 0.62) + 0.094 * p.z)
        } else {
          uv[k * 2] = g.attributes.uv.getX(j)
          uv[k * 2 + 1] = 1 - g.attributes.uv.getY(j)
        }
        n.applyNormalMatrix(nm).toArray(norms, k * 3)
        rgb[4 * k] = Math.min(255, Math.round(255 * shade.r))
        rgb[4 * k + 1] = Math.min(255, Math.round(255 * shade.g))
        rgb[4 * k + 2] = Math.min(255, Math.round(255 * shade.b))
        rgb[4 * k + 3] = 255
      }
      for (let j = 0; j < is; j++) idx[i * is + j] = i * vs + (g.index ? g.index.getX(j) : j)
    }
    const attributes = {
      POSITION: attr(coords, 3, { min: aabb.min.toArray(), max: aabb.max.toArray() }),
      NORMAL: attr(norms, 3),
      TEXCOORD_0: attr(uv, 2),
      COLOR_0: attr(rgb, 4, { normalized: true }),
    }
    const name = (mat.name || 'Furin') + '_' + info.meshes.length
    const mesh =
      info.meshes.push({
        name,
        primitives: [{ indices: attr(idx, 1), attributes, material: material(mat) }],
      }) - 1
    info.nodes[part].children.push(info.nodes.push({ name, mesh }) - 1)
  })
}
info.buffers = [{ byteLength: bytes }]
const json = Buffer.from(JSON.stringify(info))
const padded = Buffer.alloc(Math.ceil(json.length / 4) * 4, 32)
json.copy(padded)
const header = Buffer.alloc(20)
header.write('glTF')
header.writeUInt32LE(2, 4)
header.writeUInt32LE(28 + padded.length + bytes, 8)
header.writeUInt32LE(padded.length, 12)
header.write('JSON', 16)
const bin = Buffer.alloc(8)
bin.writeUInt32LE(bytes)
bin.write('BIN', 4)
const target = process.argv[2] || '/tmp/aokaedeguchi.glb'
writeFileSync(target, Buffer.concat([header, padded, bin, ...blocks]))
console.log(
  target,
  total,
  'triangles',
  bytes,
  'bytes',
  info.nodes.slice(0, 3).map((n) => n.children.length),
)
