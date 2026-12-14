import * as T from 'three'
import { V, up } from './track'
import { heading, toWorld } from './frame'
import cover from './cloudCover.json'

// The surveyed hillside's afternoon sun, expressed once in global axes.
// tools/orbit.ts and tools/rays.ts use the same slope.
export const summerSun = V(2.18, 1, -0.95).applyAxisAngle(up, heading).normalize()
export const chimePoint = V(-3.92, 2.849, -7.83)
export const bellWorld = toWorld(chimePoint)
export function windAt(x: number, z: number, t: number) {
  const s = t + 0.192 * x - 0.096 * z
  const front =
    0.39 +
    0.35 * Math.sin(s * 0.478) +
    0.21 * Math.sin(s * 1.073 + 0.84) +
    0.27 * Math.sin(0.186 * s + 0.011 * z - 1.06)
  return T.MathUtils.smoothstep(front, 0.055, 1.15)
}
export function pendulum(time: number) {
  const { x, z } = bellWorld
  const w = windAt(x, z, time - 0.21)
  const swing = w * (0.18 + 0.24 * Math.sin(time * 6.13) + 0.123 * Math.sin(time * 4.74 + 0.66))
  return { w, swing }
}
export const gustGLSL = `
float gust(vec2 p,float t){
 float s=t+.192*p.x-.096*p.y;
 float pulse=.39+.35*sin(s*.478)+.21*sin(s*1.073+.84)+.27*sin(.186*s+.011*p.y-1.06);
 return smoothstep(.055,1.15,pulse);
}`
// Project onto the middle deck along the fixed sun ray. A 35 m
// penumbra suppresses specular pumping when the train crosses a cloud edge.
export function daylight(p: T.Vector3, t: number, sun = summerSun) {
  const x = ((p.x + 7.25 * t - (p.y * sun.x) / Math.max(0.097, sun.y)) * 96) / 2750 + 92
  const z = ((p.z - 3.76 * t - (p.y * sun.z) / Math.max(0.097, sun.y)) * 96) / 2750 + 26
  const i = Math.floor(x),
    j = Math.floor(z)
  const value = (a: number, b: number) => cover[(((a % 96) + 96) % 96) + 96 * (((b % 96) + 96) % 96)]
  const lerp = T.MathUtils.lerp
  const obscured =
    lerp(
      lerp(value(i, j), value(i + 1, j), x - i),
      lerp(value(i, j + 1), value(i + 1, j + 1), x - i),
      z - j,
    ) / 255
  return 1 - 0.824 * T.MathUtils.smoothstep(obscured, 0.025, 0.925)
}
export const deckGLSL = `
uniform sampler2D uStrata;
vec2 deckUV(vec2 p){
 return vec2(92.5,26.5)/96.+(p+vec2(7.25,-3.76)*uTime)/2750.;
}
float cloudShadow(vec3 p){
 vec2 uv=deckUV(p.xz-uSun.xz*(p.y/max(.097,uSun.y)));
 return 1.-.824*smoothstep(.025,.925,textureLod(uStrata,uv,4.8).r);
}`
