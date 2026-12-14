import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { L, rng } from './track'
import { canopyGLSL, type Light, type Maps } from './light'
// Same interval in car coordinates for the metalwork, glass and every
// fragment of a skinned actor. Neither seat nor eye drives this mask.
const boreAt = (z: string) =>
  `(smoothstep(525.9,530.8,uTravel-(${z}))*(1.-smoothstep(573.2,578.1,uTravel-(${z}))))`
export function dressLight(mat: T.MeshStandardMaterial, l: Light, car: T.Group, shop: boolean) {
  mat.envMapIntensity = shop ? 0.41 : 0.29
  mat.customProgramCacheKey = () => (shop ? 'counter12' : 'seat12')
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, l, { coach: { value: car.matrixWorld } })
    shader.vertexShader =
      'uniform mat4 coach; varying vec3 passengerW,passengerP,cloth;\n' +
      shader.vertexShader.replace(
        '#include <project_vertex>',
        `
      #include <project_vertex>
      passengerW=(modelMatrix*vec4(transformed,1.)).xyz;
      passengerP=(inverse(coach)*vec4(passengerW,1.)).xyz;
      cloth=position;`,
      )
    shader.fragmentShader =
      canopyGLSL +
      '\nuniform float uFill,uTravel; varying vec3 passengerW,passengerP,cloth;\n' +
      shader.fragmentShader
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <color_fragment>',
        `
      #include <color_fragment>
      vec2 uv0=cloth.xy+cloth.z*vec2(.67,.34);
      float threads=(1.-smoothstep(.00025,.0016,length(fwidth(uv0))))*(sin(4120.*uv0.x)+.65*sin(3230.*uv0.y));
      diffuseColor.rgb*=1.+.033*threads;
      float bore=${shop ? '0.' : boreAt('passengerP.z')};
      float leafSpot=leafLight(passengerW);`,
      )
      .replace(
        '#include <aomap_fragment>',
        `
      #include <aomap_fragment>
      reflectedLight.directDiffuse*=(1.-bore)*(.044+.956*leafSpot);
      reflectedLight.directSpecular*=(1.-bore)*leafSpot*.35;
      vec3 clothShade=diffuseColor.rgb*(uFill*vec3(.064,.089,.094)+vec3(.04,.047,.017)*leafSpot*uBeam);
      reflectedLight.indirectDiffuse+=clothShade;
      reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,reflectedLight.indirectDiffuse*.145+diffuseColor.rgb*vec3(.095,.116,.128)*(.71+.23*passengerP.y),bore);
      reflectedLight.indirectSpecular*=1.-.78*bore;
      reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.212,.17,.135)*uDay.w;`,
      )
  }
}
export const labels = [
  'forestPrint',
  'localPrint',
  'bluePrint',
  'schedule',
  'sticker',
  'map',
  'gauge',
  'warn',
  'cab',
  'fare',
  'notice',
  'timetable',
  'emergency',
  'number',
]
const specs: Record<string, [number, number, number?, string?]> = {
  floor: [0x69666a, 0.37, 0.146, 'fleck'],
  trim: [0x827e70, 0.46, 0.26],
  ceiling: [0xece6cf, 0.5, 0.13, 'wear'],
  cream: [0xe5dfc9, 0.47, 0.16, 'wear'],
  dado: [0xc6c9b7, 0.5, 0.21, 'wear'],
  endpanel: [0x97978a, 0.48, 0.19, 'wear'],
  chrome: [0xc2c8c8, 0.227, 0.92, 'wear'],
  aluminium: [0xbac2bd, 0.296, 0.82, 'wear'],
  roller: [0xb8af92, 0.66, 0.12],
  brass: [0xe89d20, 0.44, 0.3],
  red: [0xf43519, 0.44],
  flint: [0x655f54, 0.49, 0.32],
  grille: [0x201e19, 0.78, 0.12],
  seal: [0x171c1c, 0.8],
  gasket: [0x292824, 0.73],
  crevice: [0x1c1917, 0.78],
  badge: [0x26252a, 0.57, 0.23],
  console: [0x536f6f, 0.38, 0.29],
  driver: [0x344047, 0.68],
  moquette: [0x174a91, 0.877, 0, 'pile'],
  back: [0x144387, 0.856, 0, 'pile'],
  piping: [0x346bbc, 0.72],
  strap: [0xbab5a1, 0.67],
  porcelain: [0xebe9d9, 0.41, 0.05, 'wear'],
  steelClip: [0xb8bbb2, 0.38, 0.82, 'wear'],
  tube: [0xfdfdf1, 0.44],
  display: [0x85dfc1, 0.38],
}
export async function cabin(
  data: ArrayBuffer,
  m: Maps,
  light: Light,
  renderer: T.WebGLRenderer,
  hdr: T.Texture,
  low: boolean,
) {
  if (new Uint8Array(data)[0] === 31)
    data = await new Response(
      new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip')),
    ).arrayBuffer()
  const car = (await new GLTFLoader().parseAsync(data, '')).scene
  const matCache = new Map<string, T.MeshStandardMaterial>()
  function make(name: string, vertexColors = true) {
    if (matCache.has(name)) return matCache.get(name)!
    const [color, roughness, metalness = 0, noise] = specs[name] || [0xffffff, 0.59, 0]
    const map = labels.includes(name) ? m[name] : null
    const isPile = noise === 'pile',
      isMetal = metalness > 0.68,
      floor = name === 'floor'
    const mat = new T.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      vertexColors,
      map,
      side: T.DoubleSide,
    })
    if (name === 'tube') {
      mat.emissive.setRGB(0.985, 1.16, 1.014)
    }
    if (name === 'display') mat.emissive.setRGB(0.147, 0.51, 0.356)
    if (name === 'timetable' || name === 'gauge') {
      mat.emissive.setScalar(name === 'timetable' ? 0.692 : 0.183)
      mat.emissiveMap = map
    }
    mat.envMap = hdr
    mat.envMapIntensity = isMetal ? 0.43 : floor ? 0.114 : 0.027
    mat.customProgramCacheKey = () => ['natsu', noise, isMetal, floor, !!map].join()
    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, light, { tMarks: { value: m[noise || 'wear'] } })
      shader.vertexShader =
        'varying vec3 wP; varying vec3 lP; varying vec2 vCoords; varying vec3 localEye; varying vec3 localN;\n' +
        shader.vertexShader.replace(
          '#include <project_vertex>',
          `
 #include <project_vertex>
 vec4 base=vec4(transformed,1.);
 localN=normal;
 #ifdef USE_INSTANCING
   base=instanceMatrix*base;localN=mat3(instanceMatrix)*localN;
 #endif
 localEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
 wP=(modelMatrix*base).xyz;
 lP=base.xyz;
 vCoords=uv;`,
        )
      shader.fragmentShader =
        'varying vec3 wP; varying vec3 lP; varying vec2 vCoords; varying vec3 localEye; varying vec3 localN; uniform samplerCube uRefs; uniform sampler2D tMarks; uniform float uFill,uTravel;\n' +
        canopyGLSL +
        '\n' +
        shader.fragmentShader
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
 #include <color_fragment>
 ${vertexColors ? `diffuseColor.rgb+=diffuse*vec3(.042,.046,.052)${map ? '*sampledDiffuseColor.rgb' : ''};` : ''}
 vec2 pat=${isPile ? 'vCoords*.985' : floor ? 'lP.xz*.65' : '(abs(localN.y)>.52?lP.zx:lP.zy+vec2(lP.x,0.))*vec2(.52,1.04)'};
 vec3 texel=texture2D(tMarks,pat,-.56).rgb-.5;
 float nap=texel.r;
 ${noise ? `diffuseColor.rgb*=1.+nap*${isPile ? '1.53' : floor ? '.86' : isMetal ? '.24' : '.11'}+texel.g*${isPile ? '.49' : '.26'};` : ''}
 ${
   isPile
     ? `
 float panel=fract(vCoords.x/.48);
 float groove=smoothstep(.0,.045,min(panel,1.-panel));
 diffuseColor.rgb*=mix(.65,1.,groove)*(.923+.071*sin(vCoords.x*31.1+vCoords.y*18.));
 diffuseColor.rgb+=vec3(.002,.004,.007)*max(0.,texel.b+.4);`
     : ''
 }
 float dapples=leafLight(wP);`,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `
 #include <roughnessmap_fragment>
 roughnessFactor=clamp(roughnessFactor+nap*.125+texel.g*${isMetal ? '.49' : floor ? '.41' : '.22'},.113,1.);`,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `
 #include <normal_fragment_maps>
 ${
   isMetal || isPile || floor
     ? `
 vec3 along=normalize(dFdx(-vViewPosition)+vec3(.000001));
 vec3 across=normalize(cross(normal,along));
 normal=normalize(normal+along*texel.r*${isPile ? '.39' : isMetal ? '.105' : '.123'}+across*texel.${isPile ? 'b' : 'g'}*${isPile ? '.44' : '.19'});
 `
     : ''
 }`,
        )
        .replace(
          '#include <lights_fragment_end>',
          `
 #include <lights_fragment_end>
 reflectedLight.directDiffuse*=mix(vec3(.93,1.03,1.), vec3(1.),dapples);
 `,
        )
        .replace(
          '#include <aomap_fragment>',
          `
 #include <aomap_fragment>
 reflectedLight.indirectDiffuse+=uTints.w*diffuseColor.rgb*vec3(.136,.079,.035);
 float sideBounce=pow(max(0.,(abs(lP.x)-.42)/.88),2.)*smoothstep(.03,.97,lP.y)*(1.-smoothstep(1.45,2.19,lP.y));
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*sideBounce*(vec3(.02,.039,.042)+uTints.y*vec3(.023,.011,.01)+uTints.z*vec3(.045,.014,.002)+uTints.w*vec3(.019,.025,.038))*uFill;
 reflectedLight.directDiffuse*=${isPile ? '1.333' : '1.04'};
 // Very soft sky and floor bounce through the windows.
 float reach=smoothstep(.12,1.03,abs(lP.x))*(1.-smoothstep(1.76,2.38,lP.y));
 float sweep=(.13+.87*dapples*uBeam)*(.41+.59*reach);
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.039,.052,.028)*sweep;
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.023,.034,.041)*uFill;
 ${
   isPile
     ? `
 float plush=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.6);
 vec3 velvet=vec3(.015,.041,.094)*(.65+plush*2.89)*(.66+texel.b*1.63+texel.g*.85);
 reflectedLight.indirectDiffuse+=velvet*(.175+.54*length(reflectedLight.directDiffuse))*(.47+.53*uFill);
 float pile=abs(dot(normalize(localEye-lP),normalize(vec3(.21,.14,.963))));
 float brushed=smoothstep(.17,.85,pile+.38*(texel.b-.49));
 reflectedLight.directSpecular*=(.58+texel.g*2.1)*(.74+.65*brushed);
 reflectedLight.indirectDiffuse+=velvet*(.012+.17*brushed)*(.54+.47*dapples)*uFill;
 `
     : ''
 }
 ${
   isMetal || floor
     ? `
 vec3 ro=normalize(lP-localEye);
 vec3 rr=reflect(ro,normalize(localN));
 ${
   floor
     ? `
 vec3 planeHit=lP+rr*((sign(rr.x)*1.291-lP.x)/(rr.x+.00001));
 float glow=smoothstep(.48,1.32,planeHit.y)*(1.-smoothstep(1.65,2.44,planeHit.y));
 glow*=1.-smoothstep(4.3,7.7,abs(planeHit.z));
 reflectedLight.indirectSpecular+=vec3(.032,.037,.036)*glow*(.4+pow(1.-abs(ro.y),3.))*uFill*(.58+.27*texel.g+.42*texel.r);
 `
     : ''
 }
 vec3 rel=lP-vec3(0.,1.23,0.);
 vec3 ends=(sign(rr)*vec3(1.383,1.255,7.76)-rel)/(rr+.000001);
 vec3 probeDir=rel+rr*min(ends.x,min(ends.y,ends.z));
 vec3 mirror=textureCube(uRefs,normalize(probeDir),${floor ? '4.6' : '1.84'}).rgb;
 float grazing=pow(1.-abs(dot(ro,normalize(localN))),3.);
 reflectedLight.indirectSpecular*=${floor ? '.55' : '.56+.41*diffuseColor.r'};
 reflectedLight.indirectSpecular+=mirror*${floor ? '(.136+.392*grazing)' : '(.338+.439*grazing)'}*(.85+texel.g*.51)*uFill;
 `
     : ''
 }
 float bore=${boreAt('lP.z')};
 reflectedLight.directDiffuse*=1.-bore;
 reflectedLight.directSpecular*=1.-bore;
 reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,diffuseColor.rgb*vec3(.068,.091,.095)*(.77+.28*lP.y)+reflectedLight.indirectDiffuse*.18,bore);
 reflectedLight.indirectSpecular*=1.-.69*bore;
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.271,.194,.118)*uDay.w*(.641+.34*max(0.,lP.y));
 totalEmissiveRadiance*=1.+.65*uDay.w;
 `,
        )
        .replace(
          '#include <lights_fragment_begin>',
          T.ShaderChunk.lights_fragment_begin.replace(
            'getDirectionalLightInfo( directionalLight, directLight );',
            'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= dapples;',
          ),
        )
    }
    matCache.set(name, mat)
    return mat
  }
  const sliding: T.Mesh[] = []
  const windows: T.Mesh[] = []
  car.traverse((o) => {
    if (!(o instanceof T.Mesh)) return
    const tag = o.material.name || o.name
    const name = tag.replace(/^slide[NP]_/, '')
    if (name !== tag) {
      sliding.push(o)
      o.userData.dir = tag.startsWith('slideN') ? -1 : 1
    }
    if (name === 'glass') {
      o.visible = false
      windows.push(o)
      return
    }
    o.material = make(name)
    o.receiveShadow = true
    o.castShadow = [
      'cream',
      'ceiling',
      'dado',
      'gasket',
      'aluminium',
      'back',
      'moquette',
      'roller',
      'floor',
      'endpanel',
    ].includes(name)
  })
  // Straps share a swivel at the steel tube. Each ring moves as a rigid body.
  let count = 38
  const ring = new T.TorusGeometry(0.064, 0.00774, 12, 44)
  const strap = mergeGeometries([
    new T.BoxGeometry(0.026, 0.226, 0.0045).translate(0, -0.126, 0.009),
    new T.BoxGeometry(0.026, 0.226, 0.0045).translate(0, -0.126, -0.009),
    new T.CylinderGeometry(0.0225, 0.0225, 0.033, 16).rotateZ(Math.PI / 2),
  ])
  const rivets = mergeGeometries([
    new T.CylinderGeometry(0.005, 0.005, 0.028, 9).rotateX(Math.PI / 2).translate(0, -0.192, 0),
    new T.CylinderGeometry(0.005, 0.005, 0.028, 9).rotateX(Math.PI / 2).translate(0, -0.161, 0),
    new T.BoxGeometry(0.028, 0.02, 0.023).translate(0, -0.234, 0),
  ])
  const strapMeshes = [ring.translate(0, -0.305, 0), strap, rivets].map((g, k) => {
    const geo = new T.InstancedMesh(g, make(['porcelain', 'strap', 'steelClip'][k], false), count)
    geo.frustumCulled = false
    geo.receiveShadow = true
    car.add(geo)
    return geo
  })
  const obj = new T.Object3D(),
    rnd = rng(195)
  const angles = Array.from({ length: count }, () => {
    const a = rnd(-0.71, 0.77),
      b = rnd(-0.041, 0.046),
      c = rnd(-0.039, 0.042)
    return { a, b, c, len: rnd(0.962, 1.032), phase: rnd(-0.71, 0.71) }
  })
  for (const item of strapMeshes)
    for (let i = 0; i < count; i++) {
      const light = rnd(0.825, 1.016)
      item.setColorAt(i, new T.Color(light, light * rnd(0.963, 1.02), light * rnd(0.904, 0.992)))
    }
  const rings = [
    new T.TorusGeometry(0.064, 0.00774, 6, 22).translate(0, -0.305, 0),
    new T.TorusGeometry(0.064, 0.00774, 8, 30).translate(0, -0.305, 0),
    ring,
  ]
  const swing = (s: number, t: number, turn: number, level = 2) => {
    strapMeshes[0].geometry = rings[level]
    for (let j = 0; j < count; j++) {
      let x = j < 19 ? -1 : 1,
        z = ((j % 19) - 9) * 0.481
      obj.position.set(x * 0.653, 2.084, z)
      const { a, b, c, len, phase } = angles[j]
      obj.scale.set(1, len, 1)
      obj.rotation.set(
        b +
          0.017 * Math.sin(((16 * Math.PI) / 15) * t + 0.25 * z + phase) +
          0.006 * Math.sin((s * 20 * Math.PI) / L),
        a + 0.08 * x,
        c + 0.016 * Math.cos(((14 * Math.PI) / 15) * t + 0.33 * z + phase) + turn * 0.65,
        'YXZ',
      )
      obj.updateMatrix()
      for (const mesh of strapMeshes) mesh.setMatrixAt(j, obj.matrix)
    }
    for (const mesh of strapMeshes) mesh.instanceMatrix.needsUpdate = true
  }
  swing(0, 0, 0)
  // Interior probe for thin glass, in carriage space. Box correction gives
  // a reflected strap and ceiling that follow the viewer as they turn.
  const probe = new T.WebGLCubeRenderTarget(384, {
    type: T.UnsignedByteType,
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  })
  const capture = new T.CubeCamera(0.035, 20, probe)
  const temp = new T.Scene()
  temp.environment = hdr
  temp.background = new T.Color(0.055, 0.095, 0.064)
  temp.add(car, new T.HemisphereLight(0xebffec, 0xb2af97, 0.58))
  capture.position.y = 1.3
  capture.update(renderer, temp)
  light.uRefs.value = probe.texture
  const glass = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: {
      uDay: light.uDay,
      uTravel: light.uTravel,
      uRefs: light.uRefs,
      uFill: light.uFill,
      tDust: { value: m.wear },
    },
    vertexShader: `
 varying vec3 eye, norm, pos; varying vec2 pane;
 void main(){
 pane=uv;pos=position;eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
 norm=normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
    fragmentShader: `
 varying vec3 eye,norm,pos; varying vec2 pane;
 uniform samplerCube uRefs;
 uniform sampler2D tDust;
 uniform float uFill,uTravel;uniform vec4 uDay;
 void main(){
 vec3 i=normalize(pos-eye),n=normalize(norm),r=reflect(i,n);
 float f=pow(1.-abs(dot(i,n)),3.);
 vec3 o=pos-vec3(0.,1.19,0.);
 vec3 dist=(sign(r)*vec3(1.31,1.19,6.)-o)/(r+vec3(1.e-6));
 vec3 uv=o+r*min(dist.x,min(dist.y,dist.z));
 vec3 reflected=textureCube(uRefs,normalize(uv)).rgb;
 vec2 dustUV=(pos.xy+vec2(pos.z,0.))*.884;
 vec3 debris=texture2D(tDust,dustUV).rgb;
 float dust=max(0.,debris.b-.218)+.16*abs(debris.g-.53);
 float edge=1.-smoothstep(.003,.058,min(min(pane.x,pane.y),min(1.-pane.x,1.-pane.y)));
 float dim=1.-smoothstep(.81,1.33,uFill);
 vec3 c=reflected*(1.19+.69*dim)+vec3(.021,.039,.029)+dust*.31+.026*edge;
 float tunnel=${boreAt('pos.z')};
 tunnel=max(tunnel,.46*uDay.w);
 c=mix(c,reflected*.85+vec3(.009,.014,.017),tunnel);
 gl_FragColor=vec4(c,clamp(.018+.123*f+.044*dim+.031*dust+.078*edge+(.596+.075*f)*tunnel,.022,.711));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
  })
  glass.forceSinglePass = true
  for (let w of windows) {
    w.visible = true
    w.material = glass
  }
  return {
    car,
    swing,
    board: (t: T.Texture) => {
      const s = matCache.get('timetable')
      if (s) s.map = s.emissiveMap = t
    },
    doors: (f: number) => {
      for (const piece of sliding) {
        piece.position.set(-0.116 * Math.min(1, f * 6), 0, piece.userData.dir * 0.666 * f)
      }
    },
  }
}
