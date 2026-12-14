import * as T from 'three'
// Split the large continuous track and mountain buffers into conservative
// spatial cells. All views share vertex data, with a short visible index list.
type Page = { sphere: T.Sphere; indices: Uint32Array }
const pages = new WeakMap<T.BufferGeometry, Page[]>()
function unpack(src: T.BufferGeometry, size: number) {
  let groups = pages.get(src)
  if (groups) return groups
  const map = new Map<number, { b: T.Box3; list: number[] }>()
  const index = src.index!.array,
    pos = src.attributes.position
  const a = new T.Vector3(),
    b = a.clone(),
    c = a.clone()
  for (let i = 0; i < index.length; i += 3) {
    a.fromBufferAttribute(pos, index[i])
    b.fromBufferAttribute(pos, index[i + 1])
    c.fromBufferAttribute(pos, index[i + 2])
    const key = Math.floor(a.x / size) + 4096 * Math.floor(a.z / size) + 16777216 * Math.floor(a.y / size)
    let group = map.get(key)
    if (!group) {
      group = { b: new T.Box3(), list: [] }
      map.set(key, group)
    }
    group.list.push(index[i], index[i + 1], index[i + 2])
    group.b.expandByPoint(a).expandByPoint(b).expandByPoint(c)
  }
  groups = [...map.values()].map((g) => ({
    sphere: g.b.getBoundingSphere(new T.Sphere()),
    indices: new Uint32Array(g.list),
  }))
  pages.set(src, groups)
  return groups
}
export function cellCuller() {
  const proj = new T.Matrix4(),
    view = new T.Frustum()
  const start = (cam: T.Camera) =>
    view.setFromProjectionMatrix(proj.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse))
  const sphere = new T.Sphere()
  function mesh(source: T.Mesh, size: number, margin = 1) {
    const g = new T.BufferGeometry()
    const init = source.geometry
    for (const key of Object.keys(init.attributes)) g.setAttribute(key, init.attributes[key])
    const list = new Uint32Array(init.index!.count)
    const indices = new T.BufferAttribute(list, 1)
    indices.setUsage(T.DynamicDrawUsage)
    g.setIndex(indices)
    source.geometry = g
    source.frustumCulled = false
    let previous: T.BufferGeometry | undefined
    const active: number[] = []
    return (src = init) => {
      const cells = unpack(src, size)
      let change = previous !== src,
        n = 0,
        num = 0
      if (change) for (const key of Object.keys(src.attributes)) g.setAttribute(key, src.attributes[key])
      previous = src
      for (let i = 0; i < cells.length; i++) {
        const page = cells[i]
        sphere.copy(page.sphere).applyMatrix4(source.matrixWorld)
        sphere.radius += margin
        if (!view.intersectsSphere(sphere)) continue
        if (change || active[num] !== i) {
          list.set(page.indices, n)
          change = true
          active[num] = i
        }
        n += page.indices.length
        num++
      }
      active.length = num
      g.setDrawRange(0, n)
      if (change && n) {
        indices.clearUpdateRanges()
        indices.addUpdateRange(0, n)
        indices.needsUpdate = true
      }
      source.visible = !!n
    }
  }
  return { mesh, start }
}
