export * from './frame'
import { platform } from './frame'
import { park, rest, siteFloor, sh, run, beta } from './path'
const courtyard = sh(6.02, run + 2.32)
export const benches = [
  { x: -5.24, z: -4.8, yaw: -Math.PI / 2 },
  { x: -5.25, z: 7.2, yaw: -Math.PI / 2 },
  { x: park.x, z: park.z, yaw: rest.yaw - Math.PI / 2 },
  { x: courtyard.x, z: courtyard.z, yaw: beta + Math.PI / 2 },
]
export const nearBench = (x: number, z: number) => benches.find((b) => Math.hypot(b.x - x, b.z - z) < 1.37)
export const timetable = { x: -5.84, z: -1.32 }
export function walkFloor(x: number, z: number): number | undefined {
  if (x < -5.25 && x > -6.37 && Math.abs(z - -2.18) < 0.51) return
  // platform in fixed survey coordinates, datum at the stopping point
  if (x <= -1.67 && x >= -5.72 && Math.abs(z) < 12.35) {
    if (benches.some((b) => Math.abs(x - b.x) < 0.53 && Math.abs(z - b.z) < 1.32)) return
    if (x < -4.955 && [-9.85, 10.77].some((v) => Math.abs(z - v) < 1.36)) return
    if (x < -5.105 && [-11.74, 8.9, -7.46].some((v) => Math.abs(z - v) < 0.82)) return
    if (x < -4.82 && z > 2.8 && z < 4.42) return
    if (Math.abs(x + 4.79) < 0.333 && [-8.82, -2.92, 5.22, 9.46].some((v) => Math.abs(z - v) < 0.344)) return
    return platform(z)
  }
  if (x < -5.64 && x > -11.7 && Math.abs(z - 1) < 1.012) return platform(z)
  if (z > 12.1 || x < -10.62) return siteFloor(x, z)
}
