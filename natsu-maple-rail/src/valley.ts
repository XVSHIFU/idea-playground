import { aerial } from './almanac'
import * as T from 'three'
import { Batch } from './forest'
import { woodland } from './light'
import { L, V, at, rng, radius } from './track'
import { Kit, palette } from './craft'
import type { Light, Maps } from './light'

// The two facing arcs both terminate at the +X axis. Keep the opposite
// rail bank intact. The road and the terrain use the same elevation survey.
export const overlook = (s: number) => Math.abs(s - 6 * L)
export const meadow = (sec: number, q: number) => (sec === 5 && q >= 4) || (sec === 6 && q <= 7)
const road = (s: number) => 40 + 6 * Math.sin(0.083 * s) + 3.1 * Math.cos(0.134 * s)
function height(s: number, d: number) {
  const cut = Math.min(1, Math.max(0, (d - 2) / 7))
  const soil = 0.64 * Math.sin(s * 0.17 + d * 0.21) + 0.65 * Math.cos(s * 0.252 - d * 0.123)
  const base = -0.27 - Math.min(7.3, Math.max(0, d - 2) * 0.191)
  const rise = T.MathUtils.smoothstep(d, 60, 149) * (11.5 + 4.7 * Math.sin(d * 0.093 + s * 0.053) + soil * 1.36)
  const h = -6.72 + 0.61 * Math.cos(s * 0.115)
  return T.MathUtils.lerp(h, base + rise + cut * soil, T.MathUtils.smoothstep(Math.abs(d - road(s)), 4, 12))
}
export function sculpt(g: T.BufferGeometry, id: number) {
  const p = g.attributes.position,
    u = g.attributes.uv,
    c = g.attributes.color
  for (let i = 0; i < p.count; i++) {
    const s = id * L + u.getY(i),
      d = -u.getX(i)
    if (d <= 2) continue
    const w = (1 - T.MathUtils.smoothstep(overlook(s), 88, 119)) * T.MathUtils.smoothstep(d, 2, 3.1)
    p.setY(i, T.MathUtils.lerp(p.getY(i), height(s, d), w))
    if (d > 142) c.setZ(i, c.getZ(i) * (1 - w))
  }
  g.computeVertexNormals()
  return g
}
// The distant relief is in metres. Only depth is compressed into a narrow
// range behind the foreground; the normal projection still determines xy.
function range(light: Light, layer: number) {
  const fuji = layer === 0,
    n = fuji ? 392 : 250,
    m = fuji ? 92 : 23
  const label = fuji ? '富士山' : '山脈' + layer
  const g = new T.PlaneGeometry(1, 1, n, m),
    a = g.attributes.position
  const sin = Math.sin,
    cos = Math.cos,
    abs = Math.abs
  for (let j = 0; j <= m; j++)
    for (let i = 0; i <= n; i++) {
      let u = (i / n) * 2 - 1,
        v = j / m
      let x, y, z
      if (fuji) {
        // An asymmetric crater rim opens into a fan of radial gullies.
        const r = 0.039 + 1.28 * v,
          angle = 1.74 * u
        const wind = angle + 0.017 * sin(14 * r + angle * 8) + 0.009 * cos(39 * r + angle * 15)
        const rib =
          0.048 * sin(19 * wind) +
          0.024 * sin(37 * wind + 1.1) +
          0.011 * sin(77 * wind + 0.7) +
          0.005 * cos(186 * wind)
        const f = r * (1 + rib + 0.066 * sin(angle * 2.94)) + 0.0019 * cos(343 * wind + v * 231)
        x = 16350 - r * 8040 * cos(angle)
        z = 1780 + r * 8970 * sin(angle)
        y =
          2990 * Math.pow(Math.max(0, 1 - (f - 0.039) * 0.93), 2.02) -
          126 +
          38 * cos(7 * angle) * Math.exp(-v * 21) +
          17 * sin(angle * 19 + v * 43) +
          8 * cos(103 * wind + 130 * v) +
          rib * 470
      } else {
        const h = 4 - layer,
          scale = [0, 3190, 1590, 780][layer]
        const q = u * 13 + layer * 17,
          t = q + 0.24 * sin(u * 7 + layer * 2.4) + 0.22 * sin(v * 7 + 0.3 * q)
        x = 460 + scale * (1.16 - 0.54 * v + 0.182 * sin(t * 0.47 + v) + 0.083 * sin(q * 0.89 + layer))
        z = scale * u * 2.5
        y =
          scale *
          ((0.032 +
            0.033 * cos(5 * u + layer * 4.4) +
            0.018 * sin(t * 0.48 + layer + 1.63 * v) -
            0.019 * Math.exp(-(((u + 0.14 * layer - 0.34) / 0.09) ** 2)) +
            h * 0.018 +
            sin(t) * 0.016 +
            0.013 * cos(t * 2.4) +
            0.006 * sin(t * 7.6) +
            0.0031 * sin(11 * t + layer + u * 13) +
            0.002 * cos(24 * t) +
            0.009 * sin(5 * t + v * 19) +
            0.032 * abs(u)) *
            (1 - v) -
            0.026 * v)
      }
      a.setXYZ(j * (n + 1) + i, x, y, z)
    }
  g.computeVertexNormals()
  const mat = new T.ShaderMaterial({
    name: label,
    side: T.DoubleSide,
    uniforms: light,
    vertexShader: `
 varying vec3 wn,wp;
 void main(){ wn=normal;wp=position;
 vec4 c=projectionMatrix*viewMatrix*vec4(position,1.);
 c.z=(.999989-${layer}.0*.0000016)*c.w;
 gl_Position=c;}`,
    fragmentShader: `
 varying vec3 wn,wp;
 uniform float uTime,uSeason,uBeam;uniform vec4 uTints;
 uniform vec3 uSun;
 uniform sampler2D uMoss,uStrata;
 ${aerial}
 void main(){
 vec3 n=normalize(wn); if(n.y<0.)n=-n;
 float shade=clamp(dot(n,normalize(vec3(-.51,.62,-.55)+uSun*.25)),0.,1.);
 vec2 uv=wp.zy;
 float fleck=texture2D(uMoss,uv*.008).r;
 float ice=texture2D(uStrata,uv*.00051).g;
 float mist=texture2D(uStrata,uv*vec2(.00018,.00062)+vec2(.0024,-.00045)*uTime).b;
 float winter=uTints.w;
 ${
   fuji
     ? `
 float slope=(wp.y+126.)/2990.;
 vec3 rock=mix(vec3(.085,.132,.215),vec3(.219,.273,.358),shade*shade)*(.90+fleck*.23);
 float edge=dot(uTints,vec4(1.13,.593,.849,.373));
 float cap=smoothstep(edge-.03,edge+.013,slope+.126*(ice-.53)+.15*(fleck-.5)+.226*(n.y-.837)+.17*(.44-shade));
 vec3 snow=mix(vec3(.153,.246,.417),vec3(.993,1.08,1.14),shade*shade)*(.92+fleck*.18);
 vec3 c=mix(rock,snow,cap);
 c=mix(c,vec3(.385,.572,.761), .049+.39*(1.-smoothstep(.055,.66,slope)));
 float fog=smoothstep(.36,.69,mist)*(1.-smoothstep(.036,.139,abs(slope-.396-.073*sin(wp.z*.0011)-.076*(ice-.5))));
 c=mix(c,vec3(.98,1.135,1.39),fog*(.23+.27*uStorm.x));
 c=mix(c,uMist,.88*smoothstep(.62,1.,uStorm.y+.27*uStorm.x));
 `
     : `
 vec3 c=mix(vec3(.068,.166,.185),vec3(.272,.447,.594),${((3 - layer) * 0.269).toFixed(3)}+.18*mist);
 float beds=smoothstep(.31,.68,.53*ice+.29*fleck+.23*mist+.091*sin(.015*wp.x-.021*wp.z));
 float gully=smoothstep(.22,.64,abs(n.z)+.3*(fleck-.5));
 c=mix(c,vec3(.121,.149,.171),gully*(.14+.19*beds));
 c*=.674+.27*shade+.246*fleck+.106*beds;
 c+=vec3(.044,.078,.088)*(1.-smoothstep(0.,${[0, 272, 114, 67][layer]}.,wp.y));
 float shoulder=smoothstep(.29,.81,.51*mist+.56*fleck+.135*sin(.024*wp.z+.043*wp.x)+.12*n.z);
 float nearSlope=${(layer * 0.318).toFixed(3)};
 c+=.033*winter+.022*mist;
 c*=1.+nearSlope*vec3(.21,.24,.036)*uTints.y;
 c=mix(c,vec3(.34,.128,.049)*(.81+.29*shade),shoulder*nearSlope*uTints.z*.68*beds*(1.-.7*gully));
 c=mix(c,vec3(.332,.441,.577),smoothstep(.43,.86,shoulder+.11*fleck)*winter*.43*(1.-.79*gully));
 c=mix(c,vec3(.12,.219,.284),winter*nearSlope*.28);
 `
 }
 float summit=smoothstep(.019,.145,normalize(wp-cameraPosition).y);
 c=airShade(c,wp,40.+101.*(1.-summit),summit);
 c=mix(c,uMist,min(.993,uStorm.y*(.84+.316*mist)*(1.-.71*summit)));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
  })
  const mesh = new T.Mesh(g, mat)
  mesh.frustumCulled = false
  mesh.renderOrder = 8 - layer
  return mesh
}
export function valley(scene: T.Scene, m: Maps, l: Light) {
  const scope = new T.Group()
  scene.add(scope)
  const far = new T.Group()
  scene.add(far)
  for (let i = 0; i < 4; i++) far.add(range(l, i))
  const kit = new Kit(palette(m, l), scope)
  const place = (s: number, d: number) => {
    const a = (s * Math.PI) / (6 * L),
      r = radius + d + 1.12 * Math.sin(12 * a - 0.4) + 0.138 * Math.sin(24 * a + 0.8)
    return V(radius - r * Math.cos(a), height(s, d), -r * Math.sin(a))
  }
  const rand = rng(252741)
  for (let s = 629; s < 797; s += 1.5) {
    const h = place(s, road(s)),
      b = place(s + 1.51, road(s + 1.51)),
      c = h.clone().lerp(b, 0.5)
    const yaw = Math.atan2(b.x - h.x, b.z - h.z)
    kit.block('slate', c.x, c.y - 0.182, c.z, 4.7, 0.78, h.distanceTo(b) + 0.31, 0.965, yaw)
    kit.block('chalk', c.x, c.y + 0.23, c.z, 0.092, 0.024, h.distanceTo(b) * 0.61, 1, yaw)
    if (s % 6 < 1.5) kit.post('copper', h.x - 2, h.z, h.y, 0.85, 0.067)
  }
  for (const [s, d] of [
    [654, 57],
    [666, 58],
    [692, 21],
    [729, 59],
    [751, 28],
    [773, 65],
    [786, 25],
  ]) {
    const h = place(s, d),
      yaw = rand(-0.41, 0.46),
      w = rand(7, 10),
      z = rand(5.4, 7),
      high = rand(3.1, 4.51)
    function part(
      mat: string,
      x: number,
      y: number,
      t: number,
      a: number,
      b: number,
      c: number,
      shade: number,
      rx = 0,
    ) {
      kit.block(
        mat,
        h.x + x * Math.cos(yaw) + t * Math.sin(yaw),
        h.y + y,
        h.z + t * Math.cos(yaw) - x * Math.sin(yaw),
        a,
        b,
        c,
        shade,
        yaw,
        rx,
      )
    }
    part('stone', 0, -1, 0, w + 0.21, 2.81, z + 0.18, 0.71)
    part('chalk', 0, high / 2, 0, w, high, z, rand(0.66, 1.03))
    for (let sign of [-1, 1]) {
      part(
        'roof',
        0,
        high + 0.72,
        sign * (z / 4 + 0.19),
        w + 1.36,
        0.23,
        (z * 0.5 + 0.95) * 1.108,
        1.65,
        sign * 0.392,
      )
      part('cedar', sign * (w * 0.5 + 0.07), high * 0.54, 0, 0.13, 1.92, z * 0.89, 0.77)
      for (let q = -2; q <= 2; q++)
        part('ink', sign * (w * 0.5 + 0.164), high * 0.565, q * z * 0.168, 0.083, 1.23, z * 0.146, 2)
      part('bark', sign * (w * 0.5 + 0.19), high - 0.13, 0, 0.24, 0.18, z + 0.12, 1)
    }
    for (let k = 0; k < 16; k++) part('bark', 0, high + 0.078 * k, 0, w, 0.102, (1 - k / 16) * z * 0.97, 0.93)
    for (const side of [-1, 1]) {
      for (let j = -2; j <= 2; j++)
        part('cedar', j * w * 0.22, high * 0.5, z * 0.508 * side, 0.13, high, 0.12, 1)
      part('bark', 0, high * 0.72, (z * 0.5 + 0.24) * side, w + 0.13, 0.11, 0.59, 0.87)
      part('ink', 0, high * 0.49, (z * 0.5 + 0.04) * side, w * 0.72, 1.4, 0.06, 1)
    }
    part('roof', 0, high + 1.514, 0, w + 1.44, 0.28, 0.31, 1.52)
  }
  // Forked shelter trees and irregular patches of cedar below the railway.
  const crowns = new Batch(),
    trunks = new Batch()
  for (let i = 0; i < 890; i++) {
    let s = rand(637, 791),
      d = rand(14, 119)
    if (
      Math.abs(road(s) - d) < 5 ||
      [654, 666, 692, 729, 751, 773, 786, 798].some((p) => Math.abs(s - p) < 5.9)
    )
      continue
    let a = place(s, d),
      v = rand(1.74, 6.8),
      w = rand(0.7, 1.3)
    trunks.line(a.clone().add(V(0, -1.3, 0)), a.clone().add(V(0, v, 0)), v * 0.021, 0.035, V(1, 0.72, 1), 4)
    for (let k = 0; k < 5; k++) {
      const z = k * 2.4 + i
      crowns.blade(
        a.clone().add(V(Math.cos(z) * 0.56, v * (0.388 + k * 0.104), Math.sin(z) * 0.56)),
        V(0.24 * Math.cos(z), 1, 0.24 * Math.sin(z)).normalize(),
        v * 0.81,
        v * w * 0.68,
        12 + ((i + k) % 4),
        V(i % 7 < 3 ? -0.71 : 0.75, rand(0.48, 1.13), 1),
        z,
        false,
      )
    }
  }
  for (let i = 0; i < 113; i++) {
    const s = rand(642, 799),
      d = rand(3.1, 10.69),
      a = place(s, d)
    const v = rand(0.47, 1.89)
    for (let k = 0; k < 11; k++)
      crowns.blade(
        a.clone().add(V(0, -0.16, 0)),
        V(Math.cos(k * 2.4), 1, Math.sin(k * 2.4)).normalize(),
        v,
        v * 0.77,
        4 + (k % 4),
        V(0.78, rand(0.53, 1.21), 1),
        i * 0.33 + k,
      )
  }
  // Dark groves gathered in hollows, split around exposed rock.
  const forestRng = rng(3071)
  for (let j = 0; j < 68; j++) {
    const a = forestRng(633, 798),
      d = forestRng(72, 134)
    for (let i = 0; i < 16; i++) {
      const s = a + forestRng(-10, 10),
        depth = d + forestRng(-6, 7)
      const p = place(s, depth),
        h = forestRng(2.1, 6.5)
      for (let k = 0; k < 2; k++)
        crowns.blade(
          p.clone().add(V(0, h * 0.28, 0)),
          V(0.07, 1, 0.06),
          h * 1.32,
          h * 0.85,
          12 + ((j + k) % 4),
          V(j % 3 ? -0.82 : 0.71, forestRng(0.46, 0.87), 1),
          k * 1.67 + i * 0.312,
          false,
        )
    }
  }
  scope.add(new T.Mesh(crowns.build(), woodland(l, 'leaf')), new T.Mesh(trunks.build(), woodland(l, 'wood')))
  kit.finish(false)
  for (let s = 644; s <= 798; s += 2.77) {
    const a = at(s).to(-2.46, -0.01)
    kit.post('copper', a.x, a.z, a.y - 0.91, 1.61, 0.046)
    const b = at(s + 2.77).to(-2.46, -0.01)
    for (let h of [0.34, 0.667]) kit.beam('steel', a.clone().add(V(0, h, 0)), b.clone().add(V(0, h, 0)), 0.016)
  }
  kit.finish(false)
  return {
    far,
    show: (s: number, eye: T.Vector3) => {
      scope.visible = overlook(s) < 285
      far.visible = eye.x > 260
    },
  }
}
