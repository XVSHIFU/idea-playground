import * as T from 'three'
import { V, at, rng, up, tau, L } from './track'
import { toWorld, platform } from './frame'
import { section, sh, tread, rise, top, run, park } from './path'
import type { Light } from './light'
import { woodland } from './light'
import type { Surface } from './survey'
import { Batch, ground } from './forest'

// A spray measures 25 to 70 cm. Each five-lobed flower and fan leaf
// is generated in local coordinates; the sprays fold around a twig.
function spray(spring: boolean) {
  const n = 256,
    data = new Uint8Array(4 * n * n),
    rnd = rng(982331)
  for (let k = 0; k < 88; k++) {
    const a = rnd(0, tau),
      radius = rnd(0, 111),
      rotation = rnd(0, tau),
      s = rnd(7, 17)
    const x = 128 + radius * Math.cos(a) * 0.892,
      y = 128 + radius * Math.sin(a)
    const brightness = rnd(0.59, 1.1),
      green = spring && rnd() < 0.114
    for (let j = -18; j <= 18; j++)
      for (let i = -18; i <= 18; i++) {
        const phi = Math.atan2(j, i) + rotation,
          d = Math.hypot(j, i) / s
        if (spring && !green) {
          if (d > 0.8 + 0.231 * Math.cos(5 * phi) - 0.079 * Math.cos(10 * phi)) continue
        } else if (d > 1 - 0.177 * Math.pow(Math.cos(phi * 3.21), 10) || Math.cos(phi) < 0.42) continue
        const p = 4 * (Math.round(x + i) + n * Math.round(y + j))
        const light = brightness * (0.7 + d * 0.34) * (1 + 0.11 * Math.cos((green || !spring ? 48 : 5) * phi))
        data[p] = Math.min(255, light * (green ? 105 : spring ? 252 : 248))
        data[p + 1] = Math.min(255, light * (green ? 147 : spring ? (d < 0.32 ? 98 : 212) : 185))
        data[p + 2] = Math.min(255, light * (green ? 28 : spring ? (d < 0.32 ? 121 : 224) : 13))
        data[p + 3] = 255
      }
  }
  const t = new T.DataTexture(data, n, n)
  t.minFilter = T.LinearMipMapLinearFilter
  t.magFilter = T.LinearFilter
  t.generateMipmaps = true
  t.needsUpdate = true
  return t
}
function blossom(spring: boolean, light: Light) {
  const petals = spray(spring)
  const material = new T.ShaderMaterial({
    uniforms: { ...light, petals: { value: petals } },
    side: T.DoubleSide,
    vertexColors: true,
    vertexShader: `
 uniform float uTime;
 varying vec2 st; varying float lum;
 void main(){
   vec4 p=modelMatrix*vec4(position,1.);
   float a=uTime+dot(p.xz,vec2(.19,-.24));
   p.xz+=vec2(-.034,.014)*(.53+.41*sin(a*.59))*sin(a*2.+position.y);
   st=uv;
   lum=color.g*(.88+.165*normal.y+.054*cos(7.*a));
   gl_Position=projectionMatrix*viewMatrix*p;
 }`,
    fragmentShader: `
 uniform sampler2D petals;
 uniform float uBeam;
 varying vec2 st; varying float lum;
 void main(){
   vec4 c=texture2D(petals,st,-.63);
   if(c.a<.321)discard;
   vec3 albedo=pow(c.rgb,vec3(1.48));
   gl_FragColor=vec4(albedo*lum*(.461+.655*uBeam)+vec3(.035,.039,.046),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`,
  })
  return { petals, material }
}
function specimen(spring: boolean, seed: number) {
  const random = rng(seed),
    limb = new Batch(),
    flower = new Batch()
  const colour = V(0.92, 0.669, 0.7)
  const stem = [
    V(0, -0.19, 0),
    V(0.17, 1, 0.064),
    V(0.025, 1.74, 0.25),
    V(-0.31, 2.29, 0.214),
    V(-0.35, 3.14, 0.134),
  ]
  limb.trunk(stem, 0.159, 0.057, 11, false)
  for (let i = 0; i < 11; i++) {
    const th = i * 2.4,
      base = stem[i < 3 ? 2 : i < 7 ? 3 : 4]
    const v = V(Math.cos(th), 0, Math.sin(th)),
      side = v.clone().cross(up)
    const size = random(1.81, 3.17) * (spring ? 1 : 0.74)
    const shoulder = base
      .clone()
      .addScaledVector(v, size * 0.44)
      .add(V(0.19, random(0.64, 1.06), 0.039))
    limb.line(base, shoulder, 0.086, 0.053, colour, 7)
    for (let j = -1; j <= 1; j++) {
      let p = shoulder
      const dir = v.clone().addScaledVector(side, j * 0.86)
      for (let n = 0; n < 5; n++) {
        const end = p
          .clone()
          .addScaledVector(dir, size * 0.167)
          .addScaledVector(side, random(-0.19, 0.19))
        end.y += random(0.13, 0.379) - n * (spring ? 0.095 : 0.067)
        limb.line(p, end, 0.045 - 0.008 * n, 0.038 - 0.008 * n, colour, 5)
        for (let q = 0; q < 3; q++) {
          const sprig = end
            .clone()
            .addScaledVector(side, random(-0.492, 0.492))
            .addScaledVector(v, random(-0.135, 0.244))
          sprig.y += random(-0.31, 0.423)
          limb.line(end, sprig, 0.012, 0.0032, colour, 3)
          for (let r = 0; r < 2; r++) {
            const size = random(0.26, 0.551)
            // Per-spray UVs span the entire generated atlas.
            let a = flower.uv.length
            flower.blade(
              sprig,
              V(random(-0.84, 0.84), random(-0.6, 0.84), random(-1, 1)).normalize(),
              size,
              size * 1.12,
              12,
              V(1, random(0.43, 1.26), 1),
              random(0, tau),
              true,
            )
            while (a < flower.uv.length) flower.uv[a++] *= 4
          }
        }
        p = end
      }
    }
  }
  return [limb.build(), flower.build()]
}
function snowfall(group: T.Group, l: Light, season: number) {
  const n = [15, 220, 103, 665][season]
  const geo = new T.InstancedBufferGeometry()
  const orig = new T.PlaneGeometry(1, 0.734)
  geo.index = orig.index
  geo.attributes = { ...orig.attributes }
  const r = rng(37565),
    seeds = new Float32Array(n * 4)
  for (let k = 0; k < seeds.length; k++) seeds[k] = r()
  geo.setAttribute('drift', new T.InstancedBufferAttribute(seeds, 4))
  geo.instanceCount = n
  const world = new T.Matrix4()
  const mat = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { ...l, inverseCar: { value: world } },
    vertexShader: `
 attribute vec4 drift;
 uniform float uTime,uSeason;
 uniform mat4 inverseCar;
 varying vec2 v;varying float shade;
 void main(){
   float seed=drift.w*42.;
   float clock=uTime*(.76+drift.y*.35);
   vec3 seedP=drift.xyz*vec3(24.,11.,24.);
   seedP+=vec3(-.422,-.623,.227)*clock+vec3(.52*sin(1.38*clock+seed),.178*cos(2.*clock),.321*cos(clock+seed));
   vec3 p=mod(seedP-cameraPosition+vec3(12.,3.,12.),vec3(24.,11.,24.))+cameraPosition-vec3(12.,3.,12.);
   vec3 car=(inverseCar*vec4(p,1.)).xyz;
   if(abs(car.x)<1.68 && abs(car.z)<7.97 && car.y<3.1){gl_Position=vec4(2.,2.,2.,1.);return;}
   float f=clock*3.5+seed,c=cos(f),s=sin(f);
   float dist=distance(p,cameraPosition);
   float width=(uSeason==1.?.039:uSeason==3.?.022:.076)*(.42+.72*drift.x);
   width*=smoothstep(.34,1.4,dist)*(1.-smoothstep(8.,12.,dist))*smoothstep(.1,2.,p.y);
   vec4 q=viewMatrix*vec4(p,1.);
   q.xy+=width*mat2(c,s,-s,c)*vec2(position.x,position.y*(.7+.3*sin(.79*f)));
   gl_Position=projectionMatrix*q;v=uv*2.-1.;shade=.681+.31*c;
 }`,
    fragmentShader: `
 varying vec2 v;varying float shade;uniform float uSeason;
 void main(){
  if(dot(v,v)>.91)discard;
  vec3 c=uSeason==1.?vec3(1.37,.821,.92):uSeason==3.?vec3(1.41):uSeason==2.?vec3(.781,.15,.006):vec3(.42,.55,.09);
  gl_FragColor=vec4(c*shade,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`,
  })
  const m = new T.Mesh(geo, mat)
  m.frustumCulled = false
  group.add(m)
  return world
}
import { outer, bankY } from './lakeside'
export function year(scene: T.Scene, l: Light, surface: Surface) {
  // Prepare only replacement species, in a detached group. A forest, a light
  // atlas and a shadow pass remain shared by every time of year.
  function nursery(season: number) {
    const trees: T.Group[] = [],
      sky = new T.Group()
    let petal: T.Texture | undefined
    const transform = season === 3 ? new T.Matrix4() : snowfall(sky, l, season)
    const bundle = {
      season,
      trees,
      sky,
      transform,
      dispose() {
        scene.remove(sky)
        const pool = new Set<T.Material | T.BufferGeometry>()
        sky.traverse((o) => {
          if (o instanceof T.Mesh) {
            pool.add(o.geometry)
            pool.add(o.material)
            if (o instanceof T.InstancedMesh) o.dispose()
          }
        })
        pool.forEach((o) => o.dispose())
        petal?.dispose()
        petal = undefined
      },
    }
    const r = rng(79212)
    if (season === 1 || season === 2) {
      const spring = season === 1
      const { petals, material } = blossom(spring, l)
      petal = petals
      const wood = woodland(l, 'wood')
      const specimens = [specimen(spring, 39243), specimen(spring, 86853)]
      const plant = (p: T.Vector3, k: number) => {
        const group = new T.Group(),
          g = specimens[Number(r() > 0.52)]
        group.add(new T.Mesh(g[0], wood), new T.Mesh(g[1], material))
        if (p.x > 305) group.children.forEach((o) => o.layers.enable(2))
        group.position.copy(p)
        group.rotation.y = r(0, tau)
        group.scale.set(k, k * r(0.861, 1.17), k)
        sky.add(group)
        trees.push(group)
      }
      for (const s of [
        8, 22, 42, 53, 70, 89, 94, 117, 329, 349, 372, 376, 423, 448, 474, 488, 498, 510, 592, 632, 1006,
        1017, 1026, 1034, 1040, 1044, 1050, 1057, 1063, 1070, 1076, 1083, 1224, 1238, 1245, 1260, 1327, 1356,
        1368,
      ]) {
        const x = (s % 3 ? -1 : 1) * r(4.93, 6.48)
        plant(at(s).to(x, ground(s % L, x) - 0.22), r(0.814, 1.05))
      }
      for (const [x, z, k] of [
        [-8.7, -6, 0.945],
        [-10.8, 54.7, 0.89],
        [-30.1, 53.35, 1.1],
        [-14.6, 85.42, 0.89],
        [-30.4, 87, 1.2],
        [-36.1, 37.1, 0.86],
        [-36.63, 54.28, 0.663],
      ])
        plant(outer(V(x, bankY(x, z) - 0.14, z)), k)
      const local = (p: T.Vector3, k: number) => {
        p.y = (surface(p.x, p.z) ?? p.y) - 0.128
        plant(toWorld(p), k)
      }
      for (let z of [-11.9, -5.6, 2.44, 9.8]) local(V(4.46, 0, z), 1.14)
      for (const z of [-13.74, 13.81]) local(V(-4.528, 0, z), 1.19)
      for (let s of [6, 14, 26.4, 34, 40, 48, 54, 63, 72, 81])
        local(section(s).side(s % 4 === 0 ? 2.54 : -2.59), r(0.894, 1.13))
      for (let i of [0, 1, 3, 4]) local(sh((i % 2 ? 1 : -1) * 4.34, i * 2.43 + 1.29), r(0.837, 1.036))
      local(sh(7.4, run + 1.79), 1.16)
      local(sh(-7.62, run + 6), 1.14)
    }
    if (season === 0) return bundle
    // Scatter where wind deposits material, along the sides of the paving.
    const snow = season === 3,
      pet = season === 1
    const geo = new T.IcosahedronGeometry(1, 0)
    const mat = new T.MeshStandardMaterial({ roughness: 0.837, envMapIntensity: 0.43 })
    const transforms: T.Matrix4[] = [],
      tints: T.Color[] = []
    const piece = (p: T.Vector3, big = 1) => {
      let w = (snow ? 0.12 : pet ? 0.021 : 0.049) * big * r(0.65, 1.38)
      transforms.push(
        new T.Matrix4().compose(
          p,
          new T.Quaternion().setFromAxisAngle(up, r(0, tau)),
          V(w, snow ? 0.033 : 0.004, w * 0.61),
        ),
      )
      tints.push(
        new T.Color(
          snow ? 0xe5f2fa : pet ? 0xffcedd : [0xd39a23, 0xa94213, 0x9f2c10, 0x835323][Math.floor(r(0, 4))],
        ).multiplyScalar(snow ? 1.16 : r(0.54, 1.18)),
      )
    }
    for (let j = 0; j < 32; j++)
      for (let i = 0; i < (snow ? 27 : 23); i++) {
        const x = (i % 2 ? 1 : -1) * (1.628 - (snow ? 0.56 : 1.51) * r() ** 2)
        piece(
          toWorld(sh(x, tread * (j + r(0.07, 0.93)), (j + 1) * rise + (snow ? -0.006 : 0.008))),
          snow ? 1.51 : 1,
        )
      }
    for (let i = 0; i < 1176; i++) {
      const a = section(r(0, 87)),
        p = a.side((i % 2 ? 1 : -1) * r(snow ? 1.07 : 0.662, 1.26))
      p.y += snow ? 0.009 : 0.017
      piece(toWorld(p))
    }
    if (!snow)
      for (const z of [-4.8, 7.2])
        for (let i = 0; i < 24; i++) {
          const pos = z + r(-1, 1)
          piece(toWorld(V(-5.21 + r(-0.15, 0.15), platform(pos) + 0.467, pos)), 0.76)
          piece(toWorld(V(r(-4.53, -2.14), platform(pos) + 0.011, pos)))
          piece(
            toWorld(
              section(45 + r(-0.86, 0.86))
                .side(-1.37 + r(-0.12, 0.12))
                .setY(park.y + 0.466),
            ),
          )
        }
    if (!snow) for (let n = 0; n < 342; n++) piece(at(r(0, 115)).to(-1.1, -0.204))
    const layer = new T.InstancedMesh(geo, mat, transforms.length)
    transforms.forEach((a, i) => {
      layer.setMatrixAt(i, a)
      layer.setColorAt(i, tints[i])
    })
    layer.computeBoundingSphere()
    sky.add(layer)
    layer.userData.litter = true
    return bundle
  }
  let current: ReturnType<typeof nursery> | undefined
  let waiting: typeof current
  function prepare(next: number) {
    if (waiting?.season === next) return
    waiting?.dispose()
    waiting = next < 0 || current?.season === next ? undefined : nursery(next)
  }
  function update(p: T.Vector3, car: T.Group, mode: number, next: number, mix: number) {
    if (!current) {
      current = nursery(l.uSeason.value)
      scene.add(current.sky)
    }
    if (current.season !== next) {
      prepare(next)
      if (waiting && !waiting.sky.parent) scene.add(waiting.sky)
    } else if (waiting?.sky.parent) {
      prepare(-1)
    }
    if (waiting && mix >= 1 && waiting.season === next) {
      current.dispose()
      current = waiting
      waiting = undefined
    }
    const distance = [41 ** 2, 62 ** 2, 82 ** 2][mode]
    for (const pack of [current, waiting]) {
      if (!pack?.sky.parent) continue
      pack.transform.copy(car.matrixWorld).invert()
      const entering = pack === waiting
      for (const tree of pack.trees) {
        const x = tree.position
        const edge = 0.13 + 0.74 * (0.5 + 0.5 * Math.sin(x.x * 0.47 + x.z * 0.13))
        tree.visible =
          x.distanceToSquared(p) < distance &&
          ((pack.season === next && mix === 1) || entering === mix > edge)
      }
      for (const mesh of pack.sky.children)
        if (!(mesh instanceof T.Group))
          mesh.visible = pack.season === l.uSeason.value && (!mesh.userData.litter || (p.x < 151 && p.z < 15))
    }
  }
  return Object.assign(update, { prepare })
}
