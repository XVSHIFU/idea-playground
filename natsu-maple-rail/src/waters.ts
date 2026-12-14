import * as T from 'three'
import { water, level, river, width, shore, outer, dock, pier, foot, bankY, az } from './lakeside'
import { V, up, rng } from './track'
import { gustGLSL } from './weather'
import type { Light } from './light'

export const inlet = (x: number) => Math.sin(x * 0.316) * 0.38 + Math.sin(x * 0.122) * 0.4
export const islet = (u: number) =>
  174 + 11 * Math.sin(3 * u) + 9 * Math.sin(7 * u + 0.8) + 4 * Math.cos(11 * u)
export function stoneAt(x: number, i: number) {
  const offset = Math.sin(x * 1.166) * 0.54 + Math.sin(i * 1.738) * 0.39
  return V(x, level(x) - 0.059, river(x) + offset * width(x))
}
export function waters(scene: T.Scene, parent: T.Group, renderer: T.WebGLRenderer, l: Light) {
  // The mirrored camera uses the same mountain and sky drawables. No CPU
  // capture or screen-space lookup. Old matrices continue to reproject on
  // frames between updates. Layer 2 is the skyline, layer 3 the near shore.
  const camera = new T.PerspectiveCamera(79, 1.79, 0.094, 304)
  camera.layers.set(2)
  const tex = new T.WebGLRenderTarget(2, 2, { depthBuffer: true })
  tex.texture.colorSpace = T.SRGBColorSpace
  const vp = new T.Matrix4()
  const uniforms = {
    ...l,
    projection: { value: vp },
    mirror: { value: tex.texture },
    hasMirror: { value: 0 },
  }
  const height = dock.p.y + water
  const origin = V()
  const surface = (stream: boolean) => {
    const n = stream ? 342 : 154,
      m = stream ? 14 : 62
    const geo = new T.PlaneGeometry(1, 1, n, m),
      p = geo.attributes.position,
      uv = geo.attributes.uv
    const marks = []
    const rocks = Array.from({ length: 29 }, (_, i) => stoneAt(-33.19 + i * 2.63, i))
    const piles = [foot, pier].flatMap(([a, b]) => {
      const q = b
        .clone()
        .sub(a)
        .cross(up)
        .normalize()
        .multiplyScalar(a === foot[0] ? 1.072 : 1.542)
      return Array.from({ length: 7 }, (_, i) =>
        [1, -1].map((s) =>
          a
            .clone()
            .lerp(b, i / 6)
            .addScaledVector(q, s),
        ),
      ).flat()
    })
    for (let j = 0; j <= m; j++)
      for (let i = 0; i <= n; i++) {
        const id = j * (n + 1) + i,
          q = j / m
        const x = stream ? (i / n) * 110 - 45 : shore(-92 + (318 * i) / n) + 1.33 - q * q * 279
        const z = stream ? river(x) + (2 * q - 1) * (width(x) + 0.85) : -92 + (318 * i) / n
        const y = stream ? level(x) + 0.013 : water
        p.setXYZ(id, x, y, z)
        const bank = stream ? width(x) - Math.abs(z - river(x)) : shore(z) - x
        const fall = stream ? Math.max(0, (level(x + 1.3) - level(x - 0.26)) / 0.24) : 0
        let whirl = 0,
          eddy = 0
        for (const a of stream ? rocks : piles) {
          const f = stream ? 0.84 : 1.54
          const d = Math.hypot((x - a.x + (stream ? 0.44 : 0)) * 0.79, z - a.z) / f
          whirl = Math.max(whirl, 1 - d)
          if (stream) eddy = Math.max(eddy, 1 - Math.hypot((x - a.x + 1.11) * 0.53, (z - a.z) * 1.66))
        }
        marks.push(Math.max(0, whirl), Math.max(0, eddy), fall)
        uv.setXY(id, bank, stream ? 2 * q - 1 : z)
      }
    geo.setAttribute('wake', new T.Float32BufferAttribute(marks, 3))
    const mat = new T.ShaderMaterial({
      name: stream ? '入湖溪' : '水鏡湖',
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      uniforms,
      defines: stream ? { RUNNING: 1 } : {},
      vertexShader: `attribute vec3 wake;varying vec3 world,ws,site; varying vec2 ed;
   void main(){ed=uv;site=position;ws=wake;world=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
      fragmentShader: `uniform vec4 uStorm,uDay,uDrip,uTints;uniform vec3 uMist;uniform float uTier;uniform float uTime,uSeason,uBeam,hasMirror; uniform sampler2D uStrata,uMoss,mirror; uniform vec3 uSun; uniform mat4 projection;
   varying vec3 world,ws,site; varying vec2 ed;
   ${gustGLSL}
   void main(){
    vec3 eye=normalize(cameraPosition-world);
    float t=uTime;
    float distanceEye=distance(cameraPosition,world);
    float wind=gust(world.xz*.47,t*.83);
    float scale=1.-smoothstep(23.,128.,distanceEye);
    float b=max(ed.x,.0);
    vec2 drift=vec2(-.81,.42);
    vec2 coord=world.xz;
    float gustEdge=gust(coord*.72+vec2(37.,1.),t-.39);
    float wakes=exp(-1.1*max(.0,abs(abs(.555*(site.x+33.)+.832*(site.z-79.))-1.01)))*smoothstep(-49.,-47.,site.x)*(1.-smoothstep(-34.,-32.,site.x));
    float rough=1.21*uStorm.z+.081*uDrip.x+.052+.67*wind*(.62+.43*gustEdge)+.234*ws.x+.165*wakes;
    #ifdef RUNNING
    coord=vec2(site.x+t*.81+ws.y*.294*sin(t*1.8+2.5*site.x)+.49*ed.y,ed.y*4.);
    float side=sign(dFdy(ws.x)*dFdx(site.x)-dFdx(ws.x)*dFdy(site.x));
    float curl=(.23*ws.y+.48*ws.x)*side;
    coord.y+=curl*(.71+.24*sin(6.2*site.x+t*2.4))+.24*ws.y*cos(3.12*site.x+1.8*t);
    drift=normalize(vec2(-1.,curl)); rough=.53+.54*ws.z+.27*wind+.12*ws.x;
    #endif
    vec2 fine=texture2D(uStrata,coord*vec2(.201,.509)-drift*t*.12).rb-.5;
    vec2 noise=texture2D(uMoss,coord*.52+drift*t*.095).bg-.5;
    float longWave=dot(coord,vec2(.64,-.28))*3.-t*1.47+fine.x*.26;
    float small=sin(dot(coord,vec2(4.71,15.9))+.72*t+3.8*fine.y);
    vec2 slope=(.14*fine+.118*noise+.048*drift*cos(longWave)+.036*small)*rough*(.39+.61*scale);
    if(uTier>.5&&uStorm.z>.012){
      vec2 cell=world.xz*4.6;
      float seed=fract(sin(dot(floor(cell),vec2(23.62,62.74)))*482.41);
      float ring=fract(t*1.73+seed*6.);
      vec2 disk=fract(cell)-.5; float rr=length(disk);
      slope+=disk*.43*exp(-1250.*pow(abs(rr-ring*.44),2.))*(1.-ring)*step(seed,uStorm.z);
    }
    vec3 norm=normalize(vec3(slope.x,1.,slope.y));
    float cosA=max(.0,dot(eye,norm));
    float fres=.069+.931*pow(1.-cosA,3.38);
    vec3 ray=reflect(-eye,norm);
    float clouds=texture2D(uStrata,(world.xz+vec2(6.3,-2.71)*t)*.0017).b;
    float sparkle=pow(max(.0,dot(uSun,ray)),660.);
    vec3 deep=mix(vec3(.026,.206,.169),vec3(.013,.092,.112),smoothstep(.32,8.,b));
    deep*=.62+.64*uBeam+.32*clouds;
    vec3 sky=mix(vec3(.33,.528,.661),vec3(.056,.21,.46),smoothstep(.01,.79,ray.y));
    float winter=uTints.w;
    sky+=vec3(.022,.048,.058)*winter;
    deep*=1.-winter*vec3(.24,.46,.25)-uTints.z*vec3(.03,.22,.26);
    deep*=uDay.z;sky*=uDay.z;sky+=vec3(.67,.22,.079)*uDay.y;
    #ifdef RUNNING
    float turbulence=.8*ws.x+.74*ws.z+.15*ws.y;
    float foam=smoothstep(.56,1.07,turbulence+noise.x*1.54+fine.y*1.18)*smoothstep(.05,.71,turbulence);
    float trace=smoothstep(.16,.57,noise.y+fine.x)*smoothstep(.09,.55,turbulence);
    vec3 c=mix(deep,sky,.09+.75*fres);
    c=mix(c,vec3(.94,1.09,1.18)*uDay.z,foam*.77+.18*trace);
    float alpha=clamp(.297+.37*fres+.29*foam+.14*trace+.18*smoothstep(.41,2.,b),.24,.97);
    alpha*=smoothstep(-.67,.16,ed.x)*smoothstep(-45.,-40.,site.x);
    #else
    vec4 h=projection*vec4(world,1.);
    vec2 st=h.xy/max(.001,h.w)*.5+.5;
    vec2 disturb=slope*vec2(.098,.231)*smoothstep(.02,1.21,b)*(.14+.86*smoothstep(.0,.21,eye.y));
    vec2 mask=smoothstep(vec2(.0),vec2(.04),.5-abs(st-.5));
    vec3 refl=texture2D(mirror,clamp(st+disturb,.001,.999)).rgb;
    refl*=1.-.145*winter-.036*uTints.z;sky=mix(sky,refl,hasMirror*mask.x*mask.y*step(.00001,h.w));
    float clear=smoothstep(-.9,4.5,b);
    deep=mix(vec3(.079,.291,.223)*uDay.z,deep,smoothstep(.22,3.86,b+noise.x));
    vec3 c=mix(deep,sky,clamp(.10+fres*.79,.09,.93));
    c*=1.-.237*ws.x-.23*exp(-.92*b);
    c*=1.-.089*rough;
    c+=vec3(.112,.137,.098)*uDay.z*exp(-.87*b)*smoothstep(.13,.52,noise.x+.49*fine.y);
    if(uDay.w>.01&&uTier>.5){
       // Broken streaks use the bearings of the hamlets on the far rim.
       vec2 v=mat2(${Math.cos(az)},${Math.sin(az)},${-Math.sin(az)},${Math.cos(az)})*(cameraPosition.xz-vec2(${dock.p.x},${dock.p.z}));
       vec2 d=normalize(site.xz-v);
       float glint=0.;
       for(int j=0;j<5;j++){
         float a=(j==0?1.48:j==1?1.67:j==2?1.935:j==3?2.157:2.55);
         vec2 dir=normalize(vec2(-29.,66.)+vec2(cos(a),sin(a))*173.-v);
         float error=length(d-dir);
         glint+=exp(-22.*error)*(.16+.84*smoothstep(.08,.41,.65*noise.x+fine.y+small*.12));
       }
       c+=uDay.w*(1.-uStorm.y)*vec3(.47,.212,.049)*glint*exp(-12.*max(.0,eye.y-.009));
    }
    c+=vec3(.04,.056,.06)*uDay.z*rough*smoothstep(.45,.78,fine.x+noise.x);
    float alpha=mix(.33,.998,clamp(clear+fres*.81,.0,1.))*smoothstep(-1.,-.13,ed.x);
    #endif
    c+=sparkle*vec3(2.1,1.95,1.74)*uBeam;
    float driftFog=uStorm.y*(.81+.5*clouds);
    c=mix(c,uMist,1.-exp(-.027*driftFog*max(0.,distanceEye-2.)));
    gl_FragColor=vec4(c,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`,
    })
    mat.forceSinglePass = true
    const sheet = new T.Mesh(geo, mat)
    sheet.renderOrder = stream ? 2 : 1
    parent.add(sheet)
    return sheet
  }
  const lake = surface(false),
    brook = surface(true)
  const flakes = new T.InstancedMesh(
    new T.CircleGeometry(1, 5),
    new T.MeshBasicMaterial({ side: T.DoubleSide }),
    126,
  )
  const r = rng(3125),
    seeds = Array.from({ length: flakes.count }, () => [r(), r(-0.89, 0.89), r(0.02, 0.062)])
  const item = new T.Object3D()
  parent.add(flakes)
  flakes.frustumCulled = false
  let oldLight = new T.Vector4(-1, -1, -1, -1)
  let last = -100,
    season = -1,
    policy = -1
  const lastDir = V(),
    ray = V()
  // Estimate the unoccluded projected lake area. Only an open shoreline
  // should pay for the near-bank reflection, never a sliver above a roof.
  function broadWater(cam: T.PerspectiveCamera, eye: T.Vector3, pos: T.Vector3) {
    let samples = 0
    for (let u = -3; u <= 3; u++)
      for (let v = -2; v <= 2; v++) {
        ray
          .set(u * 0.29, v * 0.42, 0.55)
          .unproject(cam)
          .sub(eye)
          .applyAxisAngle(up, -az)
          .normalize()
        if (ray.y > -0.006) continue
        const len = (water - pos.y) / ray.y
        if (len < 0.1 || len > 240) continue
        const x = pos.x + ray.x * len,
          z = pos.z + ray.z * len
        if (x > shore(z) || z < -90 || z > 221) continue
        let hit = false
        for (let d = 2; d < len; d += 3.3) {
          const xx = pos.x + ray.x * d,
            zz = pos.z + ray.z * d
          if (xx < shore(zz)) break
          if (bankY(xx, zz) > pos.y + d * ray.y) {
            hit = true
            break
          }
        }
        if (!hit && ++samples >= 5) return true
      }
    return false
  }
  const debug = { passes: 0, width: 0 }
  lake.userData.reflection = debug
  const home = outer(V(-95, water, 63))
  const fr = new T.Frustum(),
    proj = new T.Matrix4()
  const tiles: T.Box3[] = []
  for (let z = -65; z < 205; z += 18)
    for (let x = -211; x < -19; x += 18) {
      const edge = Math.max(shore(z), shore(z + 9), shore(z + 18))
      if (x > edge + 1.33) continue
      const bounds = new T.Box3()
      for (const a of [x, Math.min(x + 18, edge + 1.33)])
        for (const b of [z, z + 18]) bounds.expandByPoint(outer(V(a, water, b)))
      tiles.push(bounds)
    }
  return (
    cam: T.PerspectiveCamera,
    eye: T.Vector3,
    pos: T.Vector3,
    tier: number,
    force: boolean,
    off = false,
  ) => {
    const t = l.uTime.value,
      mode = Math.round(12 * l.uTints.value.y + 41 * l.uTints.value.z + 73 * l.uTints.value.w)
    const dir = cam.getWorldDirection(V())
    const eyeRange = eye.distanceTo(home)
    flakes.visible =
      l.uTints.value.y + l.uTints.value.z > 0.04 && pos.distanceToSquared(V(-6, -4, 70)) < 92 ** 2
    if (flakes.visible) {
      flakes.material.color.setHex(0xce5513).lerp(new T.Color(0xffcfdd), l.uTints.value.y)
      seeds.forEach(([s, u, v], i) => {
        const x = 5 - ((s * 50 + t * 0.813) % 50),
          swirl = t * 0.95 + s * 618
        const z = river(x) + width(x) * u + Math.sin(swirl) * 0.31
        const mouth = s > 0.8
        item.position.set(
          mouth ? -38 - s * 14 + 1.74 * Math.cos(swirl * 0.21) : x + 0.44 * Math.sin(swirl),
          mouth ? water + 0.029 : level(x) + 0.024,
          mouth ? 64 + 24 * u + 0.82 * Math.sin(swirl * 0.31) : z,
        )
        item.rotation.set(-1.57 + 0.13 * Math.sin(swirl), 0, swirl)
        item.scale.set(v, v * 0.57, v).multiplyScalar(l.uTints.value.z + 0.668 * l.uTints.value.y)
        item.updateMatrix()
        flakes.setMatrixAt(i, item.matrix)
      })
      flakes.instanceMatrix.needsUpdate = true
    }
    fr.setFromProjectionMatrix(proj.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse))
    const facing = eyeRange < 225 && dir.y < 0.59 && tiles.some((tile) => fr.intersectsBox(tile))
    lake.visible = facing
    brook.visible = pos.distanceToSquared(V(0, 0, 75)) < 174 ** 2
    if (!facing || off) {
      uniforms.hasMirror.value = 0
      return
    }
    const large = eyeRange < 143 && tier === 2 && !force && broadWater(cam, eye, pos)
    const res = force ? 1152 : large ? 704 : tier === 0 ? 256 : 416
    const dt = t - last
    const aim = dir.clone().setY(0).normalize()
    if (
      Math.abs(oldLight.x - l.uDay.value.z) +
        Math.abs(oldLight.y - l.uStorm.value.x) +
        Math.abs(oldLight.z - l.uStorm.value.y) +
        Math.abs(oldLight.w - l.uSun.value.x) <
        0.027 &&
      season === mode &&
      res === policy &&
      dt >= 0 &&
      dt < (force ? 0.1 : large ? 0.126 : tier ? 0.34 : 0.72) &&
      aim.dot(lastDir) > (large ? 0.99945 : 0.997) &&
      origin.distanceToSquared(eye) < (tier ? 0.64 : 1.44)
    ) {
      uniforms.hasMirror.value = 1
      return
    }
    oldLight.set(l.uDay.value.z, l.uStorm.value.x, l.uStorm.value.y, l.uSun.value.x)
    debug.passes++
    debug.width = res
    if (tex.width !== res) tex.setSize(res, Math.round(res / 1.79))
    camera.position.copy(eye)
    camera.position.y = height * 2 - eye.y
    camera.lookAt(
      camera.position
        .clone()
        .add(aim)
        .add(V(0, 0.27, 0)),
    )
    camera.updateMatrixWorld()
    vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    if (large || force) camera.layers.enable(3)
    else camera.layers.disable(3)
    const prev = renderer.getRenderTarget(),
      auto = renderer.shadowMap.autoUpdate
    try {
      renderer.shadowMap.autoUpdate = false
      renderer.setRenderTarget(tex)
      renderer.render(scene, camera)
    } finally {
      renderer.setRenderTarget(prev)
      renderer.shadowMap.autoUpdate = auto
    }
    uniforms.hasMirror.value = 1
    last = t
    season = mode
    origin.copy(eye)
    lastDir.copy(aim)
    policy = res
  }
}
