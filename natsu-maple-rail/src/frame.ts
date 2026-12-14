import * as T from 'three'
import { V, up, carPose, L, sectors, wrap } from './track'
export const STOP = 270,
  loop = L * sectors
export const stop = carPose(STOP)
const tangent = V(0, 0, 1).applyQuaternion(stop.orientation)
export const heading = Math.atan2(tangent.x, tangent.z)
export const toWorld = (p: T.Vector3) => p.clone().applyAxisAngle(up, heading).add(stop.p)
export const toSite = (p: T.Vector3) => p.clone().sub(stop.p).applyAxisAngle(up, -heading)
export const dockRotation = new T.Quaternion().setFromAxisAngle(up, -heading).multiply(stop.orientation)
export const grade = tangent.y / Math.hypot(tangent.x, tangent.z)
export const platform = (z: number) => z * grade - 0.032
export const atLanding = (p: T.Vector3) => p.clone().applyQuaternion(dockRotation)
export const inCar = (p: T.Vector3) => p.clone().applyQuaternion(dockRotation.clone().invert())
export const door = (z: number) => Math.abs(Math.abs(z) - 5.135) < 0.352
export const approach = (s: number) => wrap(STOP - s, loop)
