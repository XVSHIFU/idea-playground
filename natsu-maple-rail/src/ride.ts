import { notices } from './lettering'
import { shower } from './shower'
import { solar, noon } from './almanac'
import { seasons, suns, type Moment } from './calendar'
import { dock, az, lakeAt, nextLake, rot } from './lakeside'
import { delta } from './delta'
import { crossings } from './crossings'
import { objects } from './objects'
import { year } from './phenology'
import { valley } from './valley'
import { daylight } from './weather'
import { profiles } from './quality'
import { architecture } from './architecture'
import { carriageBudget } from './budget'
import { localMaps, signs } from './craft'
import { stop, heading, dockRotation } from './site'
import { station, livery } from './station'
import * as T from 'three'
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js'
import { shutter } from './lens'
import { cabin, labels } from './cabin'
import * as coast from './coast'
import { people } from './people'
import { palette } from './craft'
import { shoreline } from './shore'
import { forest } from './forest'
import { lighting, type Maps } from './light'
import { V, tau, carPose, L, wrap, kmh, sectors } from './track'
import skyLight from './irradiance.json'
export { kmh }
export const textureNames = [
  'aoba',
  'kaede',
  'sugi',
  'scree',
  'nyudo',
  'strata',
  'moss',
  'wear',
  'pile',
  'transmittance',
  'fleck',
  'woodlight',
  ...labels,
  ...localMaps,
]
import { views } from './views'
export { views }
import type { Eye } from './journey'
export function lens(cam: T.PerspectiveCamera, aspect: number, focal: number) {
  cam.aspect = aspect
  cam.fov = T.MathUtils.radToDeg(2 * Math.atan(18 / Math.min(2.27, Math.max(1.04, aspect)) / focal))
  cam.updateProjectionMatrix()
}
export async function ride(
  renderer: T.WebGLRenderer,
  assets: { maps: Maps; hdr: ArrayBuffer; glb: ArrayBuffer; closet?: import('./company').Wardrobe },
  low = false,
) {
  const { maps: m } = assets
  for (let [n, x] of Object.entries(m)) {
    if (!labels.includes(n) && !signs.includes(n)) x.wrapS = x.wrapT = T.RepeatWrapping
    else x.colorSpace = T.SRGBColorSpace
    x.generateMipmaps = true
    x.minFilter = T.LinearMipmapLinearFilter
    x.magFilter = T.LinearFilter
    x.anisotropy = low ? 1 : n === 'aoba' ? 4 : n === 'pile' || n === 'fleck' ? 4 : 2
    x.needsUpdate = true
  }
  m.nyudo.wrapT = T.ClampToEdgeWrapping
  m.map = m.aomap
  m.timetable = m.nextStop
  const data = new EXRLoader().parse(assets.hdr)
  const hdr = new T.DataTexture(
    data.data as Uint16Array,
    data.width,
    data.height,
    T.RGBAFormat,
    T.HalfFloatType,
  )
  hdr.mapping = T.EquirectangularReflectionMapping
  hdr.minFilter = hdr.magFilter = T.LinearFilter
  hdr.needsUpdate = true
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(44, 1, 0.043, 259)
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1
  let pmrem = new T.PMREMGenerator(renderer)
  let filtered = pmrem.fromEquirectangular(hdr)
  hdr.dispose()
  pmrem.dispose()
  scene.environment = filtered.texture
  scene.background = new T.Color(0.42, 0.66, 0.754)
  const l = lighting(m)
  l.uSun.value.copy(suns[0])
  const { car, swing, doors, board } = await cabin(assets.glb, m, l, renderer, filtered.texture, low)
  const trim = carriageBudget(car)
  let level = low ? 0 : 2
  const hemi = new T.HemisphereLight(0xe5ffe6, 0xbec8b8, 0.38)
  const sun = new T.DirectionalLight(0xffedc8, 6.7)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  sun.castShadow = true
  sun.shadow.mapSize.set(low ? 640 : 2048, low ? 640 : 2048)
  Object.assign(sun.shadow.camera, { left: -8.8, right: 8.8, bottom: -4.2, top: 4.2, near: 1, far: 36 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.radius = 2
  sun.shadow.bias = -0.00021
  sun.shadow.normalBias = 0.008
  const flicker = new T.Group()
  scene.add(car, hemi, sun, sun.target)
  car.add(flicker)
  flicker.add(camera)
  const site = new T.Group()
  site.position.copy(stop.p)
  site.rotation.y = heading
  scene.add(site)
  const outside = new T.Group()
  site.add(outside)
  const lakeEye = new T.Group()
  lakeEye.position.copy(dock.p)
  lakeEye.rotation.y = az
  scene.add(lakeEye)
  const shell = livery(car, m, l)
  const indicators: T.MeshStandardMaterial[] = []
  shell.traverse((o) => {
    if (o instanceof T.Mesh && o.material.name === 'nextStop') indicators.push(o.material)
  })
  const pierEye = new T.Group()
  lakeEye.add(pierEye)
  pierEye.position.copy(coast.harbour)
  car.remove(flicker)
  doors(1)
  const waiting = car.clone()
  doors(0)
  car.add(flicker)
  scene.add(waiting)
  const pausedSigns: T.MeshStandardMaterial[] = []
  const spareDoors: T.Object3D[] = []
  waiting.traverse((o) => {
    if (o.userData.dir) spareDoors.push(o)
    if (o instanceof T.Mesh && o.material?.name === 'nextStop') {
      o.material = o.material.clone()
      pausedSigns.push(o.material)
    }
  })
  // Beyond the platforms keep the livery and illuminated windows. Cabin seats,
  // straps and their shadow casters are culled with the close model.
  const remoteCars = [shell.clone(), shell.clone()]
  const backing = new T.BoxGeometry(2.69, 2.24, 14.905)
  const windowMat = new T.MeshStandardMaterial({
    color: 0x172827,
    roughness: 0.28,
    metalness: 0.3,
    emissive: 0xb58c51,
  })
  // Fill the door pockets and sill in the light-weight exterior. No second interior.
  const sill = new T.BoxGeometry(2.75, 0.64, 14.12)
  const metal = new T.MeshStandardMaterial({ color: 0x26292b, roughness: 0.81 })
  const axle = new T.CylinderGeometry(0.376, 0.376, 1.44, 12).rotateZ(Math.PI / 2)
  for (const outer of remoteCars) {
    const under = new T.Mesh(sill, metal)
    under.position.y = -0.317
    outer.add(under)
    const wheel = new T.InstancedMesh(axle, metal, 4)
    ;[-5.82, -4.21, 4.21, 5.82].forEach((z, i) =>
      wheel.setMatrixAt(i, new T.Matrix4().makeTranslation(0, -0.69, z)),
    )
    outer.add(wheel)
    const core = new T.Mesh(backing, windowMat)
    core.position.y = 1.107
    outer.add(core)
    outer.visible = false
    scene.add(outer)
  }
  const parkedSea = coast.coastPose(0)
  let coastView: ReturnType<typeof shoreline> | undefined
  const { show, surface, groveKit, stream, groveRoot } = forest(scene, l, low)
  const seasonGarden = year(scene, l, surface)
  const lookOut = valley(scene, m, l)
  lookOut.far.traverse((o) => o.layers.enable(2))
  const inlet = delta(scene, renderer, m, l, groveKit)
  let viewPort: ReturnType<typeof inlet.next>['value']
  const portals = crossings(scene, m, l)
  const location = station(site, m, l, surface)
  const cullStructures = architecture(site)
  const ritual = objects(site, camera, m, pierEye)
  const panels = notices(site, lakeEye, pierEye)
  const rain = shower(scene, l)
  const cast = people(scene, car, site, palette(m, l), l, assets.closet, (actor) => {
    void renderer.compileAsync(actor, camera, scene).catch(() => {})
  })
  const expose = shutter(renderer, l, low)
  const changeQuality = (n: number) => {
    if (level === n) return
    level = n
    const res = profiles[level].shadow
    sun.shadow.mapSize.set(res, res)
    if (sun.shadow.map) {
      sun.shadow.map.dispose()
      sun.shadow.map = null
    }
    for (const [name, t] of Object.entries(m)) {
      const aniso = level === 0 ? 1 : ['aoba', 'pile', 'fleck'].includes(name) ? level * 2 : 2
      if (t.anisotropy === aniso) continue
      t.anisotropy = aniso
      t.needsUpdate = true
    }
  }
  // Warm only signs on our approach. Spread generating their mip chains over
  // separate travel frames, never on the portal, at rest or on a skipped stop.
  const approach = [
    'hinoki',
    'hinokiN',
    'hinokiR',
    'andesite',
    'andesiteN',
    'andesiteR',
    'station',
    'board',
    'aomap',
    'drinks',
    'shrineSign',
    'way',
    'returnSign',
    'eki',
    'mizuNext',
  ]
  let prepared = 0
  // Before the canopy clears, request one representative of each *used*
  // station program. No extra scene draw. Three reuses these material variants
  // for the same timber, roof and stone along both lines.
  const programs = new Map<string, T.Mesh>()
  site.traverse((node) => {
    if (!(node instanceof T.Mesh) || node.children.length || Array.isArray(node.material)) return
    const material = node.material
    if (!(material instanceof T.MeshStandardMaterial)) return
    const key = material.customProgramCacheKey()
    if (!key.startsWith('mountain')) return
    programs.set(
      key + '-' + Number(node instanceof T.InstancedMesh) + '-' + Number(material.vertexColors),
      node,
    )
  })
  let nextProgram = 0
  const onTransfer = ['mizu', 'mizuBoard', 'toTide', 'toMaple', 'tideBoard', 'journeyPrint']
  const onSea = ['shiomi', 'toSand', 'toStation', 'seaShop', 'shut', 'shelf']
  let connection = 0,
    shop = 0
  const draw = (
    travel: number,
    seconds: number,
    v: number,
    yaw = 0,
    pitch = 0,
    aspect = 16 / 9,
    velocity = kmh,
    eye?: Eye,
    blur = true,
    moment: Moment = {},
  ) => {
    const distance = wrap(travel, L * sectors)
    const railS = moment.route?.s ?? -1,
      tide = railS >= 0,
      atSea = railS > coast.length - 0.0001
    const sector = Math.floor(distance / L),
      s = tide ? wrap(railS, L) : distance - sector * L,
      a = (s * tau) / L
    const { p, orientation, curv } = tide ? coast.coastPose(railS) : carPose(distance)
    if (
      !tide &&
      velocity > 0 &&
      prepared < approach.length &&
      distance > 8 + 6 * prepared &&
      distance < 196
    ) {
      renderer.initTexture(m[approach[prepared++]])
    }
    let upcoming: T.Mesh | undefined
    if (velocity > 0 && !moment.photo) {
      if (
        programs.size &&
        seconds > nextProgram &&
        (tide || (distance > 4 && distance < 82) || (distance > 460 && distance < 730))
      ) {
        const [key, example] = programs.entries().next().value!
        programs.delete(key)
        nextProgram = seconds + 0.42
        upcoming = example
      }
      if (!tide && distance > 635 + connection * 12 && distance < 845 && connection < onTransfer.length)
        renderer.initTexture(m[onTransfer[connection++]])
      if (tide && railS > coast.length - 370 + shop * 18 && railS < coast.length - 102 && shop < onSea.length)
        renderer.initTexture(m[onSea[shop++]])
    }
    const joint = wrap(s, L / 10)
    const bump = 0.00086 * Math.sin(5.12 * joint) * Math.exp(-joint * 1.62)
    const shake = eye ? Math.min(1, eye.shake / 0.8) : 1
    const roll = -curv * 0.24 + 0.00078 * Math.sin(17 * a) * shake
    const service = moment.traffic?.cars,
      active = service?.[Number(tide)],
      other = service?.[Number(!tide)]
    const outsideCar =
      active && eye?.outdoors ? (tide ? coast.coastPose(active.s) : carPose(active.s)) : undefined
    car.position.copy(outsideCar?.p ?? p)
    const moving = Math.min(1, velocity * 0.42)
    car.position.y += moving * shake * (bump + 0.00136 * Math.sin(31 * a))
    car.quaternion.copy(outsideCar?.orientation ?? orientation)
    car.rotateZ(roll * moving)
    car.userData.door = active?.doors ?? eye?.doors ?? 0
    doors(car.userData.door)
    const panel = tide
      ? moment.route!.dir < 0
        ? m.tideBack
        : m.tide
      : nextLake(distance)
        ? m.mizuNext
        : m.nextStop
    board(panel)
    for (const t of indicators) t.map = panel
    const parent = eye?.outdoors ? (atSea ? pierEye : lakeAt(distance) ? lakeEye : outside) : flicker
    if (camera.parent !== parent) parent.add(camera)
    flicker.position.set(0.0018 * Math.cos(14 * a), -0.00056 * Math.cos(35 * a) + bump * 0.5, 0)
    flicker.rotation.z = 0.00113 * Math.sin(15 * a) + roll * 0.108
    const view = eye ?? views[v]
    if (eye) {
      flicker.position.multiplyScalar(eye.shake * moving)
      flicker.rotation.z *= eye.shake * moving
    }
    camera.position.copy(view.p)
    const align =
      !moment.photo && aspect < 1.28 && v === 0 && !eye?.outdoors
        ? 0.097 * (1 - T.MathUtils.smoothstep(view.p.y, 1.25, 1.51))
        : 0
    camera.rotation.set(
      T.MathUtils.clamp(
        view.pitch +
          pitch -
          (moment.phase === 'bow'
            ? 0.369 * Math.sin(Math.PI * T.MathUtils.smoothstep(moment.time ?? 0, 1, 3.934))
            : 0),
        -1.48,
        1.48,
      ),
      view.yaw + yaw + align,
      0,
      'YXZ',
    )
    if (!tide && eye && !eye.outdoors && eye.doors > 0) {
      const upright = new T.Quaternion().slerp(
        (lakeAt(distance) ? rot : dockRotation).clone().invert(),
        T.MathUtils.smoothstep(-view.p.x, 0.65, 1.221),
      )
      camera.quaternion.premultiply(upright)
    }
    if (moment.photo) {
      camera.aspect = aspect
      camera.fov = T.MathUtils.radToDeg(2 * Math.atan(18 / Math.max(1, aspect) / moment.photo.mm))
      camera.userData.lens = 0
      camera.updateProjectionMatrix()
    } else if (camera.aspect !== aspect || camera.userData.lens !== view.focal) {
      lens(camera, aspect, view.focal)
      camera.userData.lens = view.focal
    }
    swing(s, seconds, ((curv * (velocity / 3.6) ** 2) / 9.81) * 0.18, level)
    const season = moment.season ?? 0
    const mode = seasons[season]
    const transition = moment.blend,
      from = transition?.from ?? season,
      mix = transition?.mix ?? 1
    const prev = seasons[from]
    const weight = (i: number) =>
      (transition?.weights?.[i] ?? Number(from === i)) * (1 - mix) + Number(season === i) * mix
    l.uTints.value.set(weight(0), weight(1), weight(2), weight(3))
    l.uSeason.value = mix < 0.5 ? from : season
    const air = moment.air ?? noon
    const sky = solar(air, season)
    if (transition) {
      const before = solar(transition.air, from)
      const partial = transition.weights
      if (partial) {
        const sources = partial.map((_, i) => solar(transition.air, i))
        before.sun.set(0, 0, 0)
        sources.forEach((s, i) => before.sun.addScaledVector(s.sun, partial[i]))
        before.sun.normalize()
        for (const field of ['day', 'dusk', 'power', 'night', 'lamp', 'visibility'] as const)
          before[field] = sources.reduce((v, s, i) => v + s[field] * partial[i], 0)
      }
      for (const field of ['day', 'dusk', 'power', 'night', 'lamp', 'visibility'] as const)
        sky[field] = T.MathUtils.lerp(before[field], sky[field], mix)
      sky.sun.lerp(before.sun, 1 - mix).normalize()
    }
    const { sun: direction, day, dusk, power, night, lamp, visibility } = sky
    l.uDay.value.set(day, dusk, visibility, lamp)
    l.uStorm.value.set(air.cover, air.fog, air.rain, air.snow)
    l.uDrip.value.set(air.wet, air.glass, air.flash, power)
    l.uMist.value
      .set(0.51, 0.613, 0.716)
      .multiplyScalar(visibility)
      .addScaledVector(V(0.57, 0.19, 0.073), dusk * 0.47)
    l.uSun.value.copy(direction)
    scene.environmentIntensity = 0.056 + 0.944 * visibility
    ;(scene.background as T.Color).setRGB(l.uMist.value.x, l.uMist.value.y, l.uMist.value.z)
    sun.color.set(mode.sun).lerp(new T.Color(prev.sun), 1 - mix)
    sun.color.lerp(new T.Color(0xff9761), dusk)
    hemi.color
      .set(mode.air)
      .lerp(new T.Color(prev.air), 1 - mix)
      .lerp(new T.Color(0x82b6ff), 1 - day)
    l.uTravel.value = distance
    l.uTier.value = level
    const out = !!eye?.outdoors
    sun.shadow.normalBias = out ? 0.027 : 0.008
    sun.shadow.bias = out ? -0.00071 : -0.00014
    const target = out ? camera.getWorldPosition(V()) : p
    if (out !== !!sun.userData.walk) {
      sun.userData.walk = out
      const a = out ? 15 : 8.8,
        b = out ? 11 : 4.2
      Object.assign(sun.shadow.camera, { left: -a, right: a, bottom: -b, top: b, far: out ? 68 : 36 })
      sun.shadow.camera.updateProjectionMatrix()
    }
    sun.position.copy(target).addScaledVector(l.uSun.value, out ? 36 : 17)
    sun.target.position.copy(target)
    l.uTime.value = seconds
    l.uBeam.value = daylight(target, seconds, direction) * power
    sun.intensity = T.MathUtils.lerp(prev.power, mode.power, mix) * l.uBeam.value
    l.uMotion.value = blur ? velocity / kmh : 0
    const sample = (s / L) * skyLight.length
    const idx = Math.floor(sample)
    const clear = T.MathUtils.lerp(skyLight[idx], skyLight[(idx + 1) % skyLight.length], sample - idx)
    const density =
      1 -
      0.315 * T.MathUtils.smoothstep(distance, 123, 143) * (1 - T.MathUtils.smoothstep(distance, 151, 168)) -
      0.216 * T.MathUtils.smoothstep(distance, 193, 207) * (1 - T.MathUtils.smoothstep(distance, 233, 247))
    const lit = (0.778 + clear * 0.596) * density
    l.uFill.value = lit * (0.886 + 0.114 * l.uBeam.value)
    hemi.intensity = 0.321 * lit * (1 + 0.073 * (1 - l.uBeam.value))
    hemi.intensity *= Math.max(0.106, visibility)
    l.uFill.value *= 0.58 + 0.42 * visibility
    renderer.toneMappingExposure = (1.033 - 0.179 * (lit - 1)) * 2 ** (moment.photo?.ev ?? 0)
    camera.updateWorldMatrix(true, false)
    const eyeWorld = camera.getWorldPosition(V())
    car.updateWorldMatrix(true, false)
    const idle = other ? (tide ? carPose(other.s) : coast.coastPose(other.s)) : tide ? dock : parkedSea
    const farLimit = level ? 54 : 38
    windowMat.emissiveIntensity = lamp * 0.215
    for (const [i, outer] of remoteCars.entries()) {
      const unit = i ? waiting : car
      const at = i ? idle.p : unit.position
      const dist = eyeWorld.distanceToSquared(at)
      outer.visible = !!service && dist >= farLimit ** 2 && dist < (level ? 176 : 122) ** 2
      if (outer.visible) {
        outer.position.copy(at)
        outer.quaternion.copy(i ? idle.orientation : unit.quaternion)
      }
    }
    waiting.visible = eyeWorld.distanceToSquared(idle.p) < (other ? farLimit : level ? 61 : 44) ** 2
    if (waiting.visible) {
      const f = other?.doors ?? 1
      for (const o of spareDoors) o.position.set(-0.116 * Math.min(1, f * 6), 0, o.userData.dir * 0.666 * f)
      waiting.position.copy(idle.p)
      waiting.quaternion.copy(idle.orientation)
      for (const mtl of pausedSigns)
        mtl.map = tide
          ? other?.stop === 1
            ? m.mizuNext
            : m.nextStop
          : other?.dir === -1
            ? m.tideBack
            : m.tide
    }
    if (tide || eyeWorld.distanceToSquared(dock.p) < 229 ** 2)
      coastView ??= shoreline(scene, m, l, groveKit, rain.roofs)
    coastView?.(eyeWorld, railS, level, air.hour, renderer, camera, !!moment.photo, moment.suite)
    panels(eyeWorld, air.hour, moment.traffic)
    l.uInn.value.set(
      moment.suite?.light ?? 1,
      Number(coast.openShop(air.hour) || moment.suite?.inside),
      moment.suite?.screen ?? 0,
    )
    cast(moment.route, eyeWorld, seconds, air.hour, air.rain, active?.doors ?? eye?.doors ?? 0, level, travel)
    rain.draw(eyeWorld, car)
    seasonGarden(eyeWorld, car, level, season, mix)
    site.visible = eyeWorld.distanceToSquared(stop.p) < 185 ** 2
    if (site.visible) location(eyeWorld)
    lookOut.show(distance, eyeWorld)
    portals(eyeWorld)
    ritual(eyeWorld, moment, aspect, camera.fov)
    cullStructures(camera, eyeWorld, level)
    shell.visible = !!eye?.outdoors
    car.visible = !eye?.outdoors || eyeWorld.distanceTo(car.position) < (active ? farLimit : 72)
    groveRoot.visible = stream.visible = railS < 125
    if (stream.visible) show(sector, camera, level, tide)
    trim(level, camera)
    // On foot the train is stationary. Redraw the shadow tile at metre
    // boundaries instead of quantising the viewer's eye or its highlights.
    // A parked observer otherwise keeps the shadow of the old sun even
    // after the blend has finished. Only invalidate the cached tile in
    // thirds of the transition, with a final update at the exact endpoint.
    const dyn =
      active && car.position.distanceToSquared(eyeWorld) < 16 ** 2
        ? Math.floor(active.s * 2) + '/' + Math.floor(active.doors * 4)
        : ''
    const lightKey =
      dyn +
      '_' +
      Math.round(5 * (moment.suite?.screen ?? 0)) +
      '_' +
      (transition ? season + 'b' + Math.floor(mix * 3) : season)
    if (out) {
      const tile = [2, 1.5, 1][level]
      const anchor = target.clone().divideScalar(tile).round().multiplyScalar(tile)
      sun.target.position.copy(anchor)
      sun.position.copy(anchor).addScaledVector(l.uSun.value, 36)
      const key = anchor.toArray().join(',') + '_' + level + '_' + lightKey + '_' + Math.floor(air.hour * 30)
      sun.shadow.autoUpdate = false
      sun.shadow.needsUpdate = key !== sun.userData.anchor
      sun.userData.anchor = key
    } else {
      const parked = velocity === 0 && eye?.doors === 1
      const key = 'doors_' + level + '_' + lightKey + '_' + Math.floor(air.hour * 30)
      sun.shadow.autoUpdate = !parked
      sun.shadow.needsUpdate = parked && sun.userData.anchor !== key
      sun.userData.anchor = parked ? key : ''
    }
    // Keep the station CPU geometry for the return lap. WebGL allocates
    // buffers only for the pages the traveller actually sees.
    if (!viewPort) {
      const range = eyeWorld.distanceToSquared(dock.p)
      if (range < 391 ** 2) {
        do {
          viewPort = inlet.next().value
        } while (!viewPort && range < 306 ** 2)
      }
    }
    viewPort?.(camera, eyeWorld, level, !!moment.photo, !!moment.reflectionOff, railS)
    expose(scene, camera, car, level, moment.photo, upcoming)
  }
  return { scene, camera, draw, car, changeQuality, prepareSeason: seasonGarden.prepare, length: L }
}
