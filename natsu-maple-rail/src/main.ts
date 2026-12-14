import { recorder } from './timing'
import { loadActor, type Wardrobe } from './company'
import { printOne } from './prints'
import { previewBook } from './review'
import { showcase } from './folio'
import { where, readSlot } from './memory'
import { FrameBudget, limit } from './quality'
import { cameraAction, caption } from './stops'
import { pixels } from './calendar'
import { capture } from './exposure'
import { journey, bindings, refresh, visit, filmBook, openGuide } from './input'
import * as T from 'three'
import { ride, kmh, textureNames } from './ride'
import { state, controls, ready, mix, $, frozen, awake } from './controls'
const surface = $('surface')
const parameters = new URLSearchParams(location.search)
const mode = parameters.get('mode')
journey.rider = parameters.get('guest') === '1'
if (mode === 'lake') {
  journey.startLake()
  if (journey.rider) journey.cabinGuest = 1
}
if (mode === 'coast') journey.startSea()
journey.mode = mode === 'preview' ? 'preview' : 'ride'
const selected = ['summer', 'spring', 'autumn', 'winter'].indexOf(parameters.get('season') || '')
if (selected >= 0) visit.season = selected
if (mode === 'inn' || mode === 'transfer' || mode === 'service' || parameters.has('service')) {
  journey.startService(mode || 'service')
  visit.calendar.hour = journey.hour
}
const recording = parameters.get('record') === '1'
const fixed = recording && parameters.get('fixed') === '1'
const levels = ['low', 'medium', 'high']
let savedQuality = ''
try {
  savedQuality = localStorage.getItem('natsu-maple-rail.railQuality') || ''
} catch {}
const requestedQuality = levels.indexOf(parameters.get('quality') || '')
state.quality =
  requestedQuality !== -1
    ? requestedQuality
    : /^[012]$/.test(savedQuality)
      ? +savedQuality
      : matchMedia('(pointer:coarse)').matches || navigator.hardwareConcurrency <= 4
        ? 0
        : 1
if (fixed) state.quality = 1
const lite = state.quality === 0
let velocity = kmh,
  travel = 0,
  seconds = 0,
  epoch = 0,
  prev = 0,
  revision = -1
let requested = 0
const loader = new T.TextureLoader()
const load = async (maxTextureSize: number) => {
  const bytes = async (name: string) => {
    const response = await fetch('./public/mori/' + name)
    if (!response.ok) throw Error(name + ' ' + response.status)
    return response.arrayBuffer()
  }
  const closet: Wardrobe = {}
  const [entries, hdr, glb] = await Promise.all([
    Promise.all(
      textureNames.map(async (n) => [n, await loader.loadAsync('./public/mori/' + n + '.webp')] as const),
    ),
    bytes('forest.exr'),
    bytes('kirara.glb.gz'),
    journey.cabinGuest > 0
      ? loadActor('daytrip')
          .then((actor) => (closet.daytrip = actor))
          .catch(() => {})
      : null,
  ])
  const originals = new Map(entries.map(([name, t]) => [t, { name, image: t.image as HTMLImageElement }]))
  // One identity per texture, including the aliases used by the train.
  // Only the selected raster is uploaded. Keep the decoded source so
  // switching back to high requires neither a network fetch nor a reload.
  let last = -1
  function resizeMaps(level: number) {
    if (last === level) return
    last = level
    for (const [t, { name, image }] of originals) {
      const cap = Math.min(maxTextureSize, limit(name, level))
      const scale = Math.min(1, cap / Math.max(image.width, image.height))
      const w = Math.round(image.width * scale),
        h = Math.round(image.height * scale)
      if (t.image.width === w && t.image.height === h) continue
      let src: HTMLCanvasElement | HTMLImageElement = image
      if (scale < 1) {
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        if (ctx) {
          ctx.drawImage(image, 0, 0, w, h)
          src = canvas
        }
      }
      t.dispose()
      t.image = src
      t.needsUpdate = true
    }
  }
  resizeMaps(state.quality)
  return { maps: Object.fromEntries(entries), glb, hdr, closet, resizeMaps }
}
document.addEventListener('visibilitychange', () => {
  prev = 0
})
function advance(now: number) {
  const dt = prev ? Math.max(0, Math.min(journey.ops?.now ? 0.6 : 0.12, (now - prev) * 0.001)) : 0
  prev = now
  if (!state.film) {
    if (!journey.ops) journey.speed = state.speed
    else state.speed = journey.ops.speed
    refresh(dt, !document.hidden && state.play && !frozen())
    travel = journey.travel
    velocity = journey.velocity
    seconds = journey.seconds
  } else if (state.play && !document.hidden && !frozen()) {
    velocity += (state.speed - velocity) * (1 - Math.exp(-dt * 1.4))
    seconds += dt
    travel += (dt * velocity) / 3.6
  }
  mix(travel, velocity)
  return dt
}
function fail() {
  $('error').hidden = false
}
import { frameSource, holdScene, revealScene } from './passage'
let bound = false
function reveal() {
  if (parameters.get('guide') === '1') openGuide()
  else awake(6800)
}
const showFilm = () => {
  if (state.film) return
  if (!bound) {
    bindings()
    bound = true
  }
  frameSource()
  state.film = true
  state.liveGuide = false
  $('scene').classList.add('film')
  for (const id of ['takeBtn', 'routeBtn', 'weatherBtn']) $(id).hidden = true
  $('quietView').hidden = false
  $('scene').classList.remove('finding', 'special')
  for (const id of ['finder', 'pausePoint']) $(id).hidden = true
  $('instruction').hidden = true
  state.spatial = 1
  state.menu = false
  ;($('menu') as HTMLDialogElement).close()
  if (document.pointerLockElement) document.exitPointerLock()
  for (const id of ['stick', 'use']) $(id).hidden = true
  journey.ops = undefined
  journey.changing = false
  const seaside = mode === 'coast',
    lake = mode === 'lake' || seaside
  const guided = parameters.get('sky') === 'rain' && lake && !seaside
  journey.branch = seaside
  journey.eye.outdoors = false
  journey.seat = true
  journey.hold = false
  journey.phase = 'cruise'
  journey.mode = lake ? 'ride' : 'preview'
  visit.season = visit.calendar.preset(guided ? 2 : 1)
  journey.home = []
  filmBook(true)
  if (lake) state.spatial = 0
  $('position').toggleAttribute('disabled', lake)
  $('notice').textContent = seaside
    ? '10.0 观景视频 · 潮風線沿海至汐見 · 换乘和步行需 WebGL 2'
    : lake
      ? (guided ? '7.0 ' : '5.0 ') + '观景视频 · 青楓口至水鏡开门 · 步行需 WebGL 2'
      : '4.10 观景视频 · 神社前 30 秒 · 步行与换季需 WebGL 2'
  $('notice').hidden = false
  epoch++
  cancelAnimationFrame(requested)
  let active: HTMLVideoElement | undefined,
    desired = -1
  let lastWidth = 0,
    lastHeight = 0,
    canvasScale = 1
  const clips = new Map<number, HTMLVideoElement>()
  const select = (n: number) => {
    desired = n
    let el = clips.get(n)
    if (!el) {
      el = document.createElement('video')
      el.muted = true
      el.defaultMuted = true
      el.loop = true
      el.playsInline = true
      el.preload = 'auto'
      el.disablePictureInPicture = true
      el.disableRemotePlayback = true
      el.setAttribute('playsinline', '')
      el.setAttribute('aria-hidden', 'true')
      el.src = seaside
        ? './public/film/coast.mp4'
        : guided
          ? './public/film/rain.mp4'
          : lake
            ? './public/film/lake.mp4'
            : './public/film/ring' + n + '.mp4'
      clips.set(n, el)
    }
    const next = el
    const onReady = () => {
      if (desired !== n || active === next) return
      const t = lake ? 0 : (active?.currentTime ?? (travel / (kmh / 3.6)) % 30)
      if (Math.abs(next.currentTime - t) > 0.055) next.currentTime = t
      next.playbackRate = velocity / kmh
      if (state.play && !frozen()) next.play().catch(() => {})
      const swap = () => {
        if (desired !== n) {
          next.pause()
          return
        }
        if (active) holdScene(720)
        active?.pause()
        surface.replaceChildren(next)
        revealScene()
        if (!active) {
          setTimeout(() => ($('notice').hidden = true), 5700)
          reveal()
        }
        active = next
        ready()
        revision = -1
      }
      if (next.seeking) next.addEventListener('seeked', swap, { once: true })
      else swap()
    }
    next.onerror = () => {
      if (desired === n) fail()
    }
    if (next.readyState >= 2) onReady()
    else next.onloadeddata = onReady
  }
  function tick(now: number) {
    requested = requestAnimationFrame(tick)
    const dt = advance(now)
    if (desired !== state.view) select(state.view)
    if (!active) return
    if (lake) {
      active.volume = state.vol / 100
      if (active.muted !== (state.vol === 0)) active.muted = state.vol === 0
    }
    const f = active.currentTime / (active.duration || 1)
    state.filmProgress = lake ? f : 0.28 * (1 - f)
    filmBook()
    const canPlay = state.play && !document.hidden && !frozen()
    if (canPlay && active.paused && active.readyState >= 2)
      active.play().catch(() => {
        state.play = false
      })
    else if (!canPlay && !active.paused) active.pause()
    if (Math.abs(active.playbackRate - velocity / kmh) > 0.0005) active.playbackRate = velocity / kmh
    const w = innerWidth,
      h = innerHeight
    const x = T.MathUtils.clamp(state.yaw / 0.55, -1, 1),
      y = T.MathUtils.clamp(state.pitch / 0.31, -1, 1)
    const zoom = 1 + Math.min(1, Math.hypot(x, y) * 1.9) * 0.22
    if (
      revision !== state.version ||
      w !== lastWidth ||
      h !== lastHeight ||
      Math.abs(canvasScale - zoom) > 0.0001
    ) {
      revision = state.version
      lastWidth = w
      lastHeight = h
      canvasScale += (zoom - canvasScale) * (1 - Math.exp(-dt * 14))
      const sx = (canvasScale - 1) * x * w * 0.499,
        sy = -(canvasScale - 1) * y * h * 0.499
      active.style.transform = 'translate3d(' + sx + 'px,' + sy + 'px,0) scale(' + canvasScale + ')'
      active.style.objectPosition = 50 - 49 * x + '% ' + (50 + 49 * y) + '%'
    }
  }
  tick(performance.now())
}
async function main() {
  if (mode === 'book') {
    ;(await import('./witness')).book()
    return
  }
  controls()
  if (showcase) return previewBook()
  const canvas = document.createElement('canvas')
  const opt: WebGLContextAttributes = {
    alpha: false,
    depth: true,
    powerPreference: 'high-performance',
    antialias: false,
    stencil: false,
    preserveDrawingBuffer: false,
  }
  const gl = mode === 'film' || parameters.get('video') === '1' ? null : canvas.getContext('webgl2', opt)
  if (!gl) return showFilm()
  if (parameters.has('measure')) {
    state.quality = 1
    const renderer = new T.WebGLRenderer({ canvas, context: gl, ...opt })
    const assets = await load(renderer.capabilities.maxTextureSize)
    assets.resizeMaps(1)
    assets.closet.daytrip ??= await loadActor('daytrip')
    const replay = await ride(renderer, assets, false)
    return (await import('./benchmark')).measure(renderer, replay, parameters.get('measure') === 'auto')
  }
  bindings()
  bound = true
  const id = ++epoch
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    showFilm()
  })
  const renderer = new T.WebGLRenderer({ canvas, context: gl, ...opt })
  renderer.debug.onShaderError = (gl, program, vs, fs) => {
    console.error(gl.getProgramInfoLog(program), gl.getShaderInfoLog(vs), gl.getShaderInfoLog(fs))
    queueMicrotask(showFilm)
  }
  const assets = await load(renderer.capabilities.maxTextureSize)
  if (id !== epoch) return
  const { draw, changeQuality, prepareSeason } = await ride(renderer, assets, lite)
  visit.prepareSeason = prepareSeason
  if (id !== epoch) return
  let budget = new FrameBudget(state.quality),
    lastFrame = 0
  const sample = recording ? recorder(journey, visit, canvas, fixed) : null
  let exporting = false
  function render(aspect: number) {
    draw(
      travel,
      seconds,
      journey.view,
      0,
      0,
      aspect,
      velocity,
      journey.eye,
      state.play && !visit.photo,
      visit.frame(),
    )
  }
  frameSource(() => {
    if (!exporting && w && h) render(visit.photo?.ratio || w / h)
  })
  cameraAction.save = (keep = false) => {
    const q = visit.photo
    if (!q || exporting || state.film) return
    if ($('negative').hasAttribute('data-keep')) {
      $('negative').querySelector('button')?.focus()
      return
    }
    exporting = true
    caption('正在冲印…')
    const size = renderer.getSize(new T.Vector2()),
      dpr = renderer.getPixelRatio()
    const point = where(visit),
      remember = visit.diary?.photo()
    const name =
      journey.lineName +
      '-' +
      ['夏', '春', '秋', '冬'][visit.season] +
      '-' +
      q.mm +
      'mm-' +
      Date.now() +
      '.png'
    const [W, H] = pixels(q.ratio)
    try {
      renderer.setPixelRatio(1)
      renderer.setSize(W, H, false)
      render(W / H)
      capture(gl, q)
        .then((blob) => printOne(blob, point, name, keep, remember))
        .catch(() => caption('保存失败，请重试'))
        .finally(() => (exporting = false))
    } catch {
      caption('无法拍摄，请降低画质后重试')
      exporting = false
    } finally {
      renderer.setPixelRatio(dpr)
      renderer.setSize(size.x, size.y, false)
      render(q.ratio)
      lastFrame = 0
    }
  }
  let level = -1
  let w = 0,
    h = 0,
    yaw = 0,
    pitch = 0,
    seat = -1
  function tick(now: number) {
    if (id !== epoch) return
    requested = requestAnimationFrame(tick)
    const dt = advance(now)
    let changed = false
    sample?.(state.play && !frozen() && !document.hidden ? now : 0, state.quality)
    if (level !== state.quality) {
      level = state.quality
      assets.resizeMaps(level)
      changeQuality(level)
      budget = new FrameBudget(level)
      lastFrame = 0
      w = 0
    }
    const ratio = visit.photo?.ratio
    const tw =
      fixed && !ratio
        ? 960
        : ratio
          ? Math.floor(Math.min(innerWidth, Math.max(90, innerHeight - 92) * ratio))
          : innerWidth
    const th = fixed && !ratio ? 540 : ratio ? Math.round(tw / ratio) : innerHeight
    if (w !== tw || h !== th) {
      w = tw
      h = th
      canvas.style.width = ratio ? w + 'px' : '100%'
      canvas.style.height = ratio ? h + 'px' : '100%'
      canvas.style.left = ratio ? Math.floor((innerWidth - w) * 0.5) + 'px' : '0'
      canvas.style.top = ratio ? Math.max(0, Math.floor((innerHeight - 88 - h) * 0.5)) + 'px' : '0'
      changed = true
      renderer.setPixelRatio(fixed ? 1 : budget.ratio(w, h, devicePixelRatio))
      renderer.setSize(w, h, false)
    }
    if (seat !== state.view) {
      seat = state.view
      yaw = state.yaw
      pitch = state.pitch
      changed = true
    }
    const moving =
      journey.busy ||
      Math.abs(journey.eye.pitch - journey.targetPitch) > 0.0001 ||
      Math.abs(Math.sin(journey.eye.yaw - journey.targetYaw)) > 0.0001 ||
      Math.abs(yaw - state.yaw) + Math.abs(pitch - state.pitch) > 0.0001
    if (frozen() || document.hidden || !state.play) {
      lastFrame = 0
      budget.reset()
    }
    if ((frozen() || document.hidden) && !changed && revision === state.version) return
    if (!state.play && !changed && !moving && revision === state.version && !visit.blocks) return
    const k = 1 - Math.exp(-dt * 17)
    yaw += k * (state.yaw - yaw)
    pitch += k * (state.pitch - pitch)
    render(ratio || w / h)
    revealScene()
    revision = state.version
    if (state.play && !frozen() && !document.hidden) {
      if (!fixed && lastFrame && !changed && budget.sample(now - lastFrame)) w = 0
      lastFrame = now
    }
  }
  tick(performance.now())
  if (id === epoch) {
    surface.replaceChildren(canvas)
    requestAnimationFrame(() => {
      ready()
      prev = 0
      reveal()
      if (
        matchMedia('(any-pointer:fine)').matches &&
        !state.film &&
        !state.menu &&
        !document.pointerLockElement
      ) {
        $('instruction').hidden = false
        window.setTimeout(() => ($('instruction').hidden = true), 4900)
      }
      if (state.menu) return
      if (journey.ops) {
        $('notice').textContent = '时刻表旅行 · 列车按时离站。按 T 或展开手记查看下一班'
        $('notice').hidden = false
        setTimeout(() => ($('notice').hidden = true), 6200)
      }
      if (!mode && !journey.ops) {
        try {
          if (readSlot('auto') || readSlot('manual')) {
            $('notice').textContent = '有本机记录 · 在乘车手记里选择「旅行存档」'
            $('notice').hidden = false
            setTimeout(() => ($('notice').hidden = true), 6200)
          }
        } catch {}
      }
      if (mode === 'lake' || mode === 'coast') {
        $('notice').textContent =
          mode === 'coast' ? '潮風線 · 水鏡开往汐見，到站后等候' : '开往水鏡駅 · 已选下车，列车会等候'
        $('notice').hidden = false
        setTimeout(() => ($('notice').hidden = true), 4300)
      }
      if (journey.mode === 'preview') {
        $('notice').textContent = '30 秒试乘 · 可在菜单开始自由旅行'
        $('notice').hidden = false
        setTimeout(() => ($('notice').hidden = true), 3600)
      }
    })
  }
}
document.addEventListener('visibilitychange', () => {
  prev = 0
  state.version++
  mix(travel, velocity)
})
main().catch((err) => {
  console.error(err)
  showFilm()
})
