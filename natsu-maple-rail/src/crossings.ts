import * as T from 'three'
import { at, V, up } from './track'
import { Kit, palette } from './craft'
import type { Light, Maps } from './light'

// The bore follows the catenary. Faces, sleepers and plate girders are
// measured from rail height rather than the elevated saloon floor.
export function crossings(scene: T.Scene, m: Maps, l: Light) {
  const paint = palette(m, l)
  const tube = new Kit(paint, scene),
    bridge = new Kit(paint, scene)
  const shell = new T.PlaneGeometry(1, 1, 26, 48),
    pos = shell.attributes.position
  const ring = (s: number, i: number, r = 2.7) => {
    const angle = (Math.PI * (i - 1)) / 24
    return at(s).to(
      i === 0 ? r : i === 26 ? -r : r * Math.cos(angle),
      i === 0 || i === 26 ? -0.9 : 3.78 + r * Math.sin(angle),
    )
  }
  for (let s = 528; s <= 576; s++) {
    for (let i = 0; i <= 26; i++) {
      const a = ring(s, i)
      pos.setXYZ((s - 528) * 27 + i, a.x, a.y, a.z)
      if (i && s % 4 === 0) tube.beam('slate', a, ring(s, i - 1), 0.073, 0.054, 3)
    }
    if (s < 576)
      for (const side of [-1, 1]) {
        const t = at(s),
          next = at(s + 1.01)
        for (const x of [2.08, 2.49])
          tube.beam('stone', t.to(side * x, -0.14), next.to(side * x, -0.14), 0.18, 0.086, 3)
        tube.beam('copper', t.to(side * 2.63, 1.08), next.to(side * 2.63, 1.08), 0.042, 0.16)
        if (s % 8 === 0) {
          tube.beam('white', t.to(side * 2.62, 2.5), next.to(side * 2.62, 2.5), 0.047, 0.39, 3)
          tube.beam('gold', t.to(side * 2.6, 0.34), t.to(side * 2.6, 0.61), 0.048, 0.38, 3)
        }
      }
  }
  shell.computeVertexNormals()
  const stone = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { ...l, rock: { value: m.andesite } },
    vertexShader: `varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 st;uniform sampler2D rock,uMoss;void main(){
 vec2 m=st*vec2(16.,48.);float e=min(m.y,48.-m.y);float v=smoothstep(.0,.032,abs(fract(m.x*2.4)-.5));
 float t=texture2D(rock,m*.38).r;
 float damp=texture2D(uMoss,m*vec2(.1,.81)).r;
 float spill=.049+.92*exp(-e*.78)+.18*pow(max(0.,cos(m.y*.7854)),14.)*exp(-2.*abs(min(m.x,16.-m.x)-.73));
 vec3 c=vec3(.38,.454,.452)*(.18+t)*(.57+.59*damp)*(.57+.43*v)*spill;
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
  })
  tube.root.add(new T.Mesh(shell, stone))
  for (const s of [528, 576]) {
    const t = at(s),
      yaw = Math.atan2(-t.f.x, -t.f.z)
    const plate = new Kit(paint, tube.root, t.p.x, t.p.y, t.p.z, yaw)
    for (const side of [-1, 1]) {
      plate.block('slate', side * 6.8, 3.37, 0, 8, 8.24, 2.32, 0.68)
      for (let j = 0; j < 16; j++)
        plate.block('stone', side * 3.09, j * 0.443 + 0.12, 0, 0.77, 0.42, 2.52, 0.61)
      for (let j = 0; j < 6; j++)
        plate.block('moss', side * (9 + j * 2.67), 3.8, 0, 4, 8.91, 11, 0.6, side * 0.16, 0, side * -0.18)
    }
    for (let i = 0; i < 36; i++) {
      const a = ((i + 0.5) * Math.PI) / 36
      plate.block('stone', 3.05 * Math.cos(a), 3.78 + 3.05 * Math.sin(a), 0, 0.76, 0.27, 2.55, 0.87, 0, 0, a)
      const h = Math.sqrt(Math.max(0, 2.95 ** 2 - ((i - 17.5) * 0.16) ** 2))
      plate.block('slate', (i - 17.5) * 0.16, 5.74 + h * 0.5, 0, 0.167, 3.91 - h, 2, 0.64)
    }
    for (const h of [7.55, 7.86]) plate.block('stone', 0, h, 0, 18, 0.29, 2.7, 0.75)
    plate.block('moss', 0, 10.1, s === 528 ? -6 : 6, 38, 4.28, 12.6, 0.6)
    plate.finish()
  }
  const atSpan = (i: number, x: number, h: number) => at(814 + i).to(x, h)
  for (let n = 0; n < 16; n++) {
    const i = 2 * n
    for (const side of [-1, 1]) {
      const edge = (x: number, h: number) => atSpan(i, x * side, h)
      const next = (x: number, h: number) => atSpan(i + 2.012, x * side, h)
      for (const h of [-0.37, -1.35]) bridge.beam('copper', edge(1.56, h), next(1.56, h), 0.235, 0.83, 3)
      bridge.beam('copper', edge(1.56, -0.35), edge(1.56, -1.35), 0.128, 1.26, 3)
      bridge.beam(
        'copper',
        edge(1.56, n % 2 ? -0.35 : -1.34),
        next(1.56, n % 2 ? -1.34 : -0.35),
        0.143,
        0.85,
        3,
      )
      bridge.beam('bark', edge(0.71, -0.343), next(0.71, -0.343), 0.22, 0.76, 3)
      for (const y of [0.32, 0.71]) bridge.beam('copper', edge(1.82, y), next(1.82, y), 0.022, 1.65)
      bridge.beam('copper', edge(1.82, -0.28), edge(1.82, 0.74), 0.041)
      bridge.beam('steel', edge(1.82, -0.27), next(1.82, -0.27), 0.114, 0.65, 3)
    }
    bridge.beam('copper', atSpan(i, -1.89, -0.48), atSpan(i, i === 14 ? 3.13 : 1.89, -0.48), 0.248, 0.71, 3)
    bridge.beam('copper', atSpan(i, -1.56, -1.29), atSpan(i + 2, 1.56, -1.29), 0.139, 0.6, 3)
  }
  // pole at chainage 828.77
  const pole = at(6 * 120.113 + 108.094)
  bridge.beam('copper', pole.to(1.48, -0.58), pole.to(3.07, -0.58), 0.28, 0.88, 3)
  for (const i of [0, 32]) {
    const t = atSpan(i, 0, -5.99),
      yaw = Math.atan2(at(i + 814).f.x, at(i + 814).f.z)
    bridge.block('slate', t.x, t.y, t.z, 5.61, 10.3, 2.83, 0.97, yaw)
    bridge.block('stone', t.x, t.y + 4.83, t.z, 5.94, 0.63, 3.08, 1.08, yaw)
    for (let k = 0; k < 9; k++) {
      const b = atSpan(i, -2.81, -1.34 - k * 0.55)
      bridge.block('stone', b.x, b.y, b.z, 0.09, 0.48, 2.76, 0.74, yaw)
    }
  }
  // Rubble abutment wings tie the retained formation to the sloping banks.
  for (const [start, end] of [
    [796, 814],
    [846, 888],
  ]) {
    for (let s = start; s < end; s++) {
      const q = at(s + 0.5),
        a = Math.atan2(q.f.x, q.f.z)
      for (let i = 0; i < 7; i++) {
        const p = q.to(-2.48 - i * 0.459, -0.81 - i * 0.49)
        bridge.block(
          i % 3 ? 'slate' : 'stone',
          p.x,
          p.y,
          p.z,
          1.26,
          0.486,
          1.02,
          bridge.rand(0.26, 0.48),
          a,
          0,
          -0.13,
        )
      }
    }
  }
  tube.finish(false)
  bridge.finish(false)
  return (eye: T.Vector3) => {
    tube.root.visible = eye.distanceToSquared(at(552).p) < 131 ** 2
    bridge.root.visible = eye.distanceToSquared(at(830).p) < 202 ** 2
  }
}
