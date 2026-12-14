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
  const n = 384,
    data = new Uint8Array(4 * n * n),
    rnd = rng(982331)
  for (let k = 0; k < 110; k++) {
    const a = rnd(0, tau),
      radius = Math.sqrt(rnd()) * 163,
      rotation = rnd(0, tau),
      s = rnd(9, 22)
    const x = 192 + radius * Math.cos(a) * 0.892,
      y = 192 + radius * Math.sin(a)
    const brightness = rnd(0.59, 1.1),
      green = spring && rnd() < 0.114
    for (let j = -25; j <= 25; j++)
      for (let i = -25; i <= 25; i++) {
        const phi = Math.atan2(j, i) + rotation,
          d = Math.hypot(j, i) / s
        if (spring && !green) {
          if (d > 0.8 + 0.231 * Math.cos(5 * phi) - 0.079 * Math.cos(10 * phi)) continue
        } else if (d > 1 - 0.177 * Math.pow(Math.cos(phi * 3.21), 10) || Math.cos(phi) < 0.42) continue
        const p = 4 * (Math.round(x + i) + n * Math.round(y + j))
        const light = brightness * (0.7 + d * 0.34) * (1 + 0.11 * Math.cos((green || !spring ? 48 : 5) * phi))
        data[p] = Math.min(255, light * (green ? 105 : spring ? 252 : 248))
        data[p + 1] = Math.min(255, light * (green ? 147 : spring ? (d < 0.24 ? 109 : 211 + 28 * d) : 185))
        data[p + 2] = Math.min(255, light * (green ? 28 : spring ? (d < 0.24 ? 134 : 219 + 19 * d) : 13))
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
import { gustGLSL, windAt } from './weather'
import { heading } from './frame'
import { outer, bankY } from './lakeside'
import { harbour, landY } from './coast'
// Every twig keeps its own UV, seed and attachment in all four seasons.
// The two small atlases + the maple texture remain resident. No allocations
// of geometry or materials at the crossover, including in the lake pass.
function buds(l: Light) {
  return new T.ShaderMaterial({
    uniforms: { ...l, flowers: { value: spray(true) }, fans: { value: spray(false) } },
    vertexColors: true,
    side: T.DoubleSide,
    vertexShader: `
    uniform float uTime,uTier; uniform vec4 uTints;
    varying vec3 tint,w,n; varying vec2 st;
    ${gustGLSL}
    void main(){
     st=uv;tint=color;
     vec3 p=(modelMatrix*vec4(position,1.)).xyz;
     n=normalize(mat3(modelMatrix)*normal);
     float g=gust(p.xz,uTime);
     float a=uTime+dot(p.xz,vec2(.19,-.24));
     float bend=(.009+.033*g)*sin(2.*a+position.y)+.013*g*sin(5.2*a+12.*uv.y);
     p.xz+=vec2(-1.,.46)*bend;
     n.y+=bend*3.8;
     w=p;
     gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
    fragmentShader: `
    uniform sampler2D flowers,fans,uLeaves;
    uniform vec4 uTints,uDay,uStorm;uniform vec3 uMist,uSun;uniform float uBeam,uTime;
    varying vec3 tint,w,n; varying vec2 st;
    void main(){
     float seed=tint.r, twig=tint.b;
     float close=distance(cameraPosition,w);
     float slow=smoothstep(.09,.72,seed);
     float spring=uTints.y,fall=uTints.z;
     // The petiole stays visible longer than the outside of the blade.
     float turn=clamp(fall*(.84+.43*seed-.24*st.y),0.,1.);
     vec4 leaf=texture2D(uLeaves,vec2(.751,.251)+st*.248,-.4);
     vec4 petal=texture2D(flowers,st,-.4);
     vec4 fan=texture2D(fans,st,-.44);
     bool gingko=twig>.65;
     float blossom=spring*(gingko?.0:smoothstep(.06,.27,seed));
     float a=mix(leaf.a,petal.a,blossom);
     if(gingko)a=mix(a,fan.a,fall);
     float fade=1.-smoothstep(.35*seed,.6+.389*seed,uTints.w);
     fade*=1.-fall*smoothstep(.62,.96,seed);
     if(a*fade<.35)discard;
     float light=clamp(.4+.09*(w.y-2.)+.22*n.y+.13*sin(dot(w,vec3(1.8,1.7,2.3))),0.,1.);
     float rim=.19+.81*abs(dot(normalize(n),uSun));
     float direct=uBeam*light*rim;
     vec3 leafColor=mix(vec3(.035,.16,.042),vec3(.28,.57,.052),light*.58+.37*seed)*(.56+.91*leaf.g);
     vec3 warm=mix(vec3(.47,.036,.008),vec3(.89,.188,.019),seed);
     if(gingko)warm=mix(vec3(.87,.39,.014),vec3(1.08,.73,.089),fan.g);
     vec3 green=mix(leafColor,warm,turn)*(.19+.20*light+1.16*direct);
     vec3 pink=pow(max(vec3(.01),petal.rgb),vec3(1.7))*(.42+.46*light+.48*direct);
     vec3 c=mix(green,pink,blossom)*tint.g;
     c*=max(.027,uDay.z)*mix(vec3(.69,.81,1.21),vec3(1.),uDay.x);
     c=mix(c,uMist,min(.83,(1.-exp(-close*(.016*uStorm.y+.0028)))*.84));
     gl_FragColor=vec4(c,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`,
  })
}
function specimen(seed: number, golden = false, landmark = false) {
  const spring = !golden,
    random = rng(seed),
    limb = new Batch(),
    flower = new Batch()
  const coarse = new Batch()
  const tips: T.Vector3[] = []
  const colour = V(0.92, 0.669, 0.7)
  const stem = [
    V(0, -0.19, 0),
    V(0.17, 1, 0.064),
    V(0.025, 1.74, 0.25),
    V(-0.31, 2.29, 0.214),
    V(-0.35, 3.14, 0.134),
  ]
  if (landmark) coarse.trunk(stem, 0.212, 0.057, 6, false)
  limb.trunk(stem, landmark ? 0.212 : 0.159, 0.057, 11, false)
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
    if (landmark) coarse.line(base, shoulder, 0.085, 0.052, colour, 5)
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
        if (landmark && j === 0 && n < 3) coarse.line(p, end, 0.043 - 0.008 * n, 0.034 - 0.008 * n, colour, 4)
        limb.line(p, end, 0.045 - 0.008 * n, 0.038 - 0.008 * n, colour, 5)
        for (let q = 0; q < 3; q++) {
          const sprig = end
            .clone()
            .addScaledVector(side, random(-0.492, 0.492))
            .addScaledVector(v, random(-0.135, 0.244))
          sprig.y += random(-0.31, 0.423)
          limb.line(end, sprig, 0.012, 0.0032, colour, 3)
          if (tips.length < 28 && random() < 0.13) tips.push(sprig)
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
              V(random(), random(0.54, 1.15), golden ? 1 : 0),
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
  if (landmark) {
    arch(limb, flower, tips)
    arch(coarse, new Batch(), [], true)
  }
  return { trunk: limb.build(), crown: flower.build(), tips, proxy: landmark ? coarse.build() : null }
}

// The old cherry behind the south fence, anchored in station coordinates.
// The low fork runs outside the sign. Its last spur turns under the canopy edge.
function arch(wood: Batch, flowers: Batch, tips: T.Vector3[], coarse = false) {
  const rand = rng(43403),
    bark = V(0.89, 0.865, 0.67)
  const path = [
    V(-0.31, 2.29, 0.214),
    V(0.27, 2.48, -0.52),
    V(0.5, 2.51, -1.13),
    V(0.96, 2.67, -1.49),
    V(1.61, 2.8, -1.85),
    V(1.86, 2.84, -2.13),
    V(2.1, 2.9, -2.71),
    V(2.19, 2.86, -3.35),
    V(2.12, 2.74, -3.82),
    V(2.18, 2.66, -4.46),
    V(2.02, 2.43, -4.8),
  ]
  tips.length = 0
  wood.trunk(path, 0.125, 0.016, coarse ? 6 : 11)
  // Broken runner and fine branches, all attached to physical forks.
  wood.trunk([path[3], V(1.25, 2.96, -1.29), V(1.165, 3.09, -1.35)], 0.062, 0.031, 8)
  for (let j = 1; j < path.length; j++) {
    const p = path[j],
      v = V(j < 5 ? rand(-0.92, 0.61) : rand(-0.3, 0.28), j % 2 ? 0.25 : 0.54, rand(-0.61, -0.17))
    const b = p.clone().addScaledVector(v, 0.57)
    const end = p.clone().add(v)
    end.y += rand(-0.22, 0.36)
    if (j > 6) {
      end.x = Math.max(2.08, end.x)
      b.x = Math.max(2.09, b.x)
      end.y -= 0.29
    }
    wood.trunk([p, b, end], 0.041, 0.006, 6)
    for (let h = 0; h < 15; h++) {
      const anchor = b.clone().lerp(end, h / 14)
      const tip = anchor.clone().add(V(rand(-0.238, 0.25), rand(-0.272, 0.31), rand(-0.337, 0.31)))
      if (j > 6) tip.x = T.MathUtils.clamp(tip.x, 2.055, 2.419)
      if (!coarse) wood.line(anchor, tip, 0.006, 0.002, bark, 4)
      for (let i = 0; i < 2; i++) {
        let a = flowers.uv.length
        flowers.blade(
          tip,
          V(rand(-0.45, 0.46), rand(-0.94, 0.79), rand(-0.92, 0.92)).normalize(),
          rand(0.19, 0.33),
          rand(0.218, 0.368),
          12,
          V(rand(0.13, 0.99), rand(0.59, 1.12), 0.5),
          rand(0, tau),
        )
        while (a < flowers.uv.length) flowers.uv[a++] *= 4
      }
      if (j > 6 && tip.y < 2.94) tips.push(tip)
      if (j > 4 && h % 2 === 0) {
        const bud = tip.clone().add(V(0.032, -0.021, -0.016))
        wood.line(tip, bud, 0.0027, 0.0018, bark, 3)
        wood.line(bud, bud.clone().add(V(0.009, -0.012, 0)), 0.008, 0.003, V(1.91, 1.31, 0.4), 5)
      }
    }
  }
}
const marker = V(-4.528, platform(13.81) - 0.09, 13.81)
// A single indexed ground layer per walk. Scales are animated on the GPU,
// so a cold buffer upload never falls in the middle of a season change.
function litter(scene: T.Scene, l: Light) {
  const geo = new T.IcosahedronGeometry(1, 0)
  const mat = new T.ShaderMaterial({
    uniforms: l,
    vertexShader: `
   uniform vec4 uTints,uDrip;uniform float uTime;
   varying vec3 col;
   ${gustGLSL}
   void main(){
    vec3 p=instanceMatrix[3].xyz;
    float k=instanceMatrix[0].w;
    float seed=instanceMatrix[1].w;
    float cold=k>1.5?uTints.w:0.;
    float warmth=k<1.5?uTints.z:0.;
    float flower=k<.5?uTints.y:0.;
    float strength=cold+warmth+flower;
    vec3 v=position;
    if(k<1.5){
      v.xz*=.022*flower+.054*warmth;
      v.y*=.0035;
      float gusty=gust(p.xz,uTime);
      p.y+=pow(max(0.,gusty-.48),3.)*.49*max(0.,sin(3.31*uTime+seed*47.))*(1.-uDrip.x)*smoothstep(.7,.99,seed)*warmth;
    }else v*=vec3(.139,.034,.096);
    vec3 w=p+mat3(instanceMatrix)*v*smoothstep(.04,.91,strength);
    col=(cold*vec3(.72,.823,.92)+flower*vec3(.93,.601,.633)+warmth*mix(vec3(.39,.018,.004),vec3(.843,.282,.013),seed*seed))*(.76+.22*normal.y);
    gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
   }`,
    fragmentShader: `uniform vec4 uDay,uDrip;uniform float uBeam; varying vec3 col;
    void main(){
     gl_FragColor=vec4(col*(.56+.39*uBeam)*max(.034,uDay.z)*(1.-.46*uDrip.x),1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`,
  })
  const r = rng(712391),
    batches: T.InstancedMesh[] = []
  function page(fill: (put: (p: T.Vector3, k?: number, w?: number) => void) => void) {
    const transforms: T.Matrix4[] = []
    fill((p, k = 0, big = 1) => {
      const w = big * r(0.62, 1.28)
      const m = new T.Matrix4().compose(
        p,
        new T.Quaternion().setFromAxisAngle(up, r(0, tau)),
        V(w, 1, w * 0.64),
      )
      m.elements[3] = k
      m.elements[7] = r()
      transforms.push(m)
    })
    const layer = new T.InstancedMesh(geo, mat, transforms.length)
    transforms.forEach((m, i) => layer.setMatrixAt(i, m))
    layer.computeBoundingSphere()
    scene.add(layer)
    batches.push(layer)
  }
  page((put) => {
    for (const z of [-4.8, 7.2]) {
      for (let i = 0; i < 53; i++) {
        const along = z + r(-1, 1)
        put(toWorld(V(-5.24 + r(-0.168, 0.17), platform(along) + 0.465, along)))
        put(toWorld(V(r(-5.72, -5.55), platform(along) + 0.016, along)))
        if (i % 3 === 0) put(toWorld(V(-5.47, platform(along) + 0.875, along)), 0, 0.687)
      }
    }
    for (let i = 0; i < 210; i++) {
      const z = r(-12.1, 12.1)
      put(toWorld(V(r(-2.77, -2.28), platform(z) + 0.012, z)), i % 4 ? 0 : 2)
    }
    for (let i = 0; i < 37; i++) {
      const z = r(9.68, 11.84)
      put(toWorld(V(-5.317, platform(z) + 2.102, z)), 2, 0.48)
    }
  })
  page((put) => {
    for (let j = 0; j < 32; j++)
      for (let i = 0; i < 31; i++) {
        const snow = i < 13
        const x = (i % 2 ? 1 : -1) * (1.59 - (snow ? 0.49 : 1.3) * r() ** 2.65)
        put(
          toWorld(sh(x, tread * (j + r(0.21, 0.956)), (j + 1) * rise + (snow ? -0.008 : 0.011))),
          snow ? 2 : 0,
          snow ? 1.24 : 1,
        )
      }
  })
  for (let j = 0; j < 3; j++)
    page((put) => {
      for (let i = 0; i < 372; i++) {
        let p = section(j * 28 + r(1, 28)).side((i % 2 ? 1 : -1) * r(0.71, 1.23))
        put(toWorld(p.add(V(0, 0.017))), i % 4 === 0 ? 2 : 0)
      }
    })
  page((put) => {
    for (let i = 0; i < 110; i++) {
      const p = V(-48, -6.68, 89).lerp(V(-33, -6.68, 79), r())
      p.addScaledVector(V(0.555, 0, 0.832), (i % 2 ? 1 : -1) * r(0.76, 1.01))
      put(outer(p), i % 4 ? 2 : 0, 0.83)
    }
  })
  return (p: T.Vector3) => {
    for (const b of batches)
      b.visible =
        l.uTints.value.x < 0.999 && p.distanceTo(b.boundingSphere!.center) < 28 + b.boundingSphere!.radius
  }
}

// A limited number of leaves originate on the actual twig skeleton.
// Winter precipitation is drawn only by shower.ts.
export function year(scene: T.Scene, l: Light, surface: Surface) {
  const r = rng(79212),
    crown = buds(l),
    wood = woodland(l, 'wood')
  const specimens = [specimen(39243), specimen(86853), specimen(81041, true), specimen(47098, false, true)]
  const trees: { group: T.Group; tips: T.Vector3[]; index: number; base: T.Vector3 }[] = []
  const plant = (p: T.Vector3, k: number, index = r() > 0.52 ? 1 : 0, angle = r(0, tau)) => {
    const group = new T.Group(),
      g = specimens[index]
    const a = new T.Mesh(g.trunk, wood),
      b = new T.Mesh(g.crown, crown)
    group.add(a, b)
    if (g.proxy) {
      const mask = new T.Mesh(g.proxy, new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }))
      mask.castShadow = true
      group.add(mask)
    }
    group.position.copy(p)
    group.rotation.y = angle
    if (index !== 3) group.scale.set(k, k * r(0.861, 1.17), k)
    if (p.x > 305) group.children.forEach((o) => o.layers.enable(2))
    group.updateMatrix()
    group.matrixAutoUpdate = false
    scene.add(group)
    trees.push({ group, index, base: p, tips: g.tips.map((q) => q.clone().applyMatrix4(group.matrix)) })
  }
  for (const s of [
    8, 22, 42, 53, 70, 89, 94, 117, 329, 349, 372, 376, 423, 448, 474, 488, 498, 510, 592, 632, 1006, 1017,
    1026, 1034, 1040, 1044, 1050, 1057, 1063, 1070, 1076, 1083, 1224, 1238, 1245, 1260, 1327, 1356, 1368,
  ]) {
    const x = (s % 3 ? -1 : 1) * r(4.93, 6.48)
    plant(at(s).to(x, ground(s % L, x) - 0.22), r(0.814, 1.05))
  }
  for (const [x, z, k] of [
    [-19.6, -5.7, 0.945],
    [-10.8, 54.7, 0.89],
    [-30.1, 53.35, 1.1],
    [-14.6, 85.42, 0.89],
    [-30.4, 87, 1.2],
    [-36.1, 37.1, 0.86],
    [-36.63, 54.28, 0.663],
  ])
    plant(outer(V(x, bankY(x, z) - 0.14, z)), k, x === -19.6 ? 2 : r() > 0.55 ? 1 : 0)
  const local = (p: T.Vector3, k: number) => {
    p.y = (surface(p.x, p.z) ?? p.y) - 0.128
    plant(toWorld(p), k)
  }

  for (let z of [-11.9, -5.6, 2.44, 9.8]) local(V(4.46, 0, z), 1.07)
  local(V(-4.528, 0, -13.74), 1.16)
  const pivot = marker.clone()
  pivot.y = Math.min(pivot.y, (surface(pivot.x, pivot.z) ?? pivot.y) - 0.11)
  // A buttress joins the crown to the actual bank if it falls below platform grade.
  const base = toWorld(marker)
  const butt = new Batch()
  butt.trunk(
    [toWorld(pivot.clone().add(V(0.15, -0.42, 0.04))), base.clone().add(V(0.014, 0.25, 0))],
    0.291,
    0.175,
    11,
  )
  for (let i = 0; i < 5; i++)
    butt.line(
      base.clone().add(V(0, 0.29)),
      toWorld(pivot.clone().add(V(0.51 * Math.cos(i * 1.27), -0.31, 0.53 * Math.sin(i * 1.27)))),
      0.105,
      0.026,
      V(0.96, 0.83, 0.88),
    )
  const trunk = new T.Mesh(butt.build(), wood)
  scene.add(trunk)
  plant(base, 1, 3, heading)
  for (let s of [6, 14, 26.4, 34, 40, 48, 54, 63, 72, 81])
    local(section(s).side(s % 4 === 0 ? 2.54 : -2.78), r(0.856, 1.078))
  for (let i of [0, 1, 3, 4]) local(sh((i % 2 ? 1 : -1) * 4.74, i * 2.43 + 1.29), r(0.81, 0.95))
  local(sh(7.4, run + 1.79), 1.16)
  local(sh(-7.62, run + 6), 1.14)
  for (const [x, z, k] of [
    [-17, 6, 2],
    [-39, -8, 1],
    [-48, 14, 0],
    [-55, 33, 2],
    [-75, 67, 1],
    [-80.4, 111.1, 0],
    [-79.3, 119.4, 2],
    [-80.8, 132, 1],
  ])
    plant(outer(harbour.clone().add(V(x, landY(x, z) - 0.23, z))), r(0.72, 0.89), k)
  const scatter = litter(scene, l)
  const leaf = new T.InstancedMesh(
    new T.CircleGeometry(1, 7),
    new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.69, envMapIntensity: 0.37 }),
    92,
  )
  leaf.frustumCulled = false
  scene.add(leaf)
  const blossom = new T.Color(0xffdbde),
    dummy = new T.Object3D(),
    colour = new T.Color(),
    localPoint = V()
  function fall(p: T.Vector3, car: T.Group, mode: number) {
    const f = l.uTints.value,
      t = l.uTime.value
    leaf.visible =
      f.y + f.z > 0.02 && !(l.uTravel.value > 527 && l.uTravel.value < 577 && p.distanceTo(car.position) < 9)
    if (!leaf.visible) return
    const inv = car.matrixWorld.clone().invert()
    let n = 0
    for (const tree of trees) {
      if (!tree.group.visible || tree.base.distanceToSquared(p) > 18 * 18) continue
      const home = tree.index === 3
      if (tree.index === 2 && f.z < 0.1) continue
      for (let i = 0; i < Math.min(tree.tips.length, home ? (mode ? 19 : 11) : mode ? 9 : 4) && n < 92; i++) {
        const origin = tree.tips[i]
        const seed = origin.z * 0.21 + origin.x * 0.19 + i * 1.637
        const period = 6.44 + 2.11 * Math.sin(seed)
        const u = (t / period + seed) % 1
        const phase = u < 0 ? u + 1 : u
        const gust = windAt(origin.x, origin.z, t - phase * period - 0.25)
        if (gust < 0.16 && i % 5 !== 0) continue
        const toSeat = home && i % 3 === 0
        const end = toSeat
          ? toWorld(V(-5.47, platform(7.2) + 0.877, 7.2 + Math.cos(seed) * 0.9))
          : origin.clone().setY(tree.base.y + 0.16)
        const q = dummy.position.copy(origin).lerp(end, phase)
        const lift = Math.sin(phase * Math.PI)
        if (toSeat) q.y -= 0.34 * lift
        else q.addScaledVector(V(-1, 0, 0.46), phase * (0.48 + 0.85 * gust + 0.34 * Math.sin(seed)))
        q.x += 0.32 * lift * Math.sin(t * 2.42 + seed)
        q.z += 0.23 * lift * Math.cos(t * 2.17 + seed)
        localPoint.copy(q).applyMatrix4(inv)
        if (Math.abs(localPoint.x) < 1.67 && Math.abs(localPoint.z) < 8.14 && localPoint.y < 3.28) continue
        const w =
          (0.019 * f.y + 0.054 * f.z) *
          (0.8 + 0.32 * Math.cos(seed)) *
          T.MathUtils.smoothstep(phase, 0.001, 0.08) *
          (1 - T.MathUtils.smoothstep(phase, 0.88, 1))
        dummy.scale.set(w * 0.69, w, w)
        dummy.rotation.set(1.48 + lift * Math.sin(3 * t + seed), lift * Math.sin(t * 2.63 + seed), t + seed)
        dummy.updateMatrix()
        leaf.setMatrixAt(n, dummy.matrix)
        leaf.setColorAt(n++, colour.setHex(i % 2 ? 0xa43b13 : 0xd97b16).lerp(blossom, f.y))
      }
    }
    leaf.count = n
    leaf.visible = n > 0
    leaf.instanceMatrix.needsUpdate = true
    if (leaf.instanceColor) leaf.instanceColor.needsUpdate = true
  }
  const range = [36, 53, 71]
  function update(p: T.Vector3, car: T.Group, mode: number, _next: number, _mix: number) {
    trunk.visible = p.distanceToSquared(base) < range[mode] ** 2
    for (const { group, base } of trees) {
      group.visible = p.distanceToSquared(base) < range[mode] ** 2
      group.children[1].visible = l.uTints.value.w < 0.993
      const mask = group.children[2]
      if (mask) {
        group.children[0].castShadow = mode === 2
        mask.visible = mode !== 2
      }
    }
    scatter(p)
    fall(p, car, mode)
  }
  // Both atlases, each distinct branch and the deposit pages are built once.
  return Object.assign(update, { prepare: (_season: number) => {} })
}
