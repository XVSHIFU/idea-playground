import { Vector3 } from 'three'
import { V } from './track'
import { section, length, run, sh } from './path'
import { walkFloor } from './site'
// A return request follows the same collision-tested paving as manual walking.
// Route is in survey coordinates, starting at the centre of the platform.
const walk = [
  V(-2.4, 0, -5.135),
  V(-3.18, 0, -5.135),
  V(-3.18, 0, -3),
  V(-3.18, 0, 1),
  V(-5.24, 0, 1),
  V(-7.22, 0, 1),
  V(-9.25, 0, 1),
  ...Array.from({ length: 111 }, (_, i) => section((i * length) / 110).p),
  ...Array.from({ length: 21 }, (_, i) => sh(0, -2.1 + i * 0.861)),
  sh(0, run + 2.91),
  sh(0, run + 5.45),
]
function clear(a: Vector3, b: Vector3) {
  const n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.056)
  for (let i = 0; i <= n; i++) {
    const t = n ? i / n : 0
    if (walkFloor(a.x + t * (b.x - a.x), a.z + t * (b.z - a.z)) === undefined) return false
  }
  return true
}
export function returnWaypoints(p: Vector3) {
  const entry = (pt: Vector3) => {
    let best = Infinity,
      j = -1
    for (let i = 0; i < walk.length; i++) {
      const w = walk[i],
        d = Math.hypot(w.x - pt.x, w.z - pt.z)
      if (d < best && d < 9 && clear(pt, w)) {
        best = d
        j = i
      }
    }
    return j
  }
  const detours = [V(-3.49, 0, -10), V(-3.49, 0, 9), V(-3.49, 0, 5)]
  for (const a of [-1, 1])
    for (const u of [1.29, 3.16, 5.7]) for (const d of [1.25, 5.78, 9.1]) detours.push(sh(a * u, run + d))
  // The fortune rack creates a second corner between the rear court
  // and the veranda. Retain clearance both before and after the turn.
  for (const d of [7.42, 5.09, 4.08]) detours.push(sh(6.088, run + d))
  for (const a of [-1, 1]) for (const d of [3.42, 5.48]) detours.push(sh(a * 4.88, run + d))
  let start = entry(p),
    first: Vector3[] = []
  if (start === -1) {
    const open = [{ node: p, route: [] as Vector3[] }]
    const todo = new Set(detours)
    search: for (const { node, route } of open) {
      for (const q of todo) {
        if (Math.hypot(node.x - q.x, node.z - q.z) > 10 || !clear(node, q)) continue
        todo.delete(q)
        const candidate = [...route, q]
        start = entry(q)
        if (start !== -1) {
          first = candidate
          break search
        }
        open.push({ node: q, route: candidate })
      }
    }
  }
  if (start === -1) return []
  let route = first.concat(walk.slice(0, start + 1).reverse())
  return route.concat([V(-1.918, 0, -5.135), V(-0.267, 0, -5.135)])
}
