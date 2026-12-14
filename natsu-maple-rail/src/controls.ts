import { views, kmh } from './ride'
import { glyph } from './imprint'
import { TrainSound } from './sound'
const paths = {
  play: '<path d="M6.5 4.8a1 1 0 0 1 1.5-.86L20 11.1a1 1 0 0 1 0 1.8L8 20.06a1 1 0 0 1-1.5-.86Z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M8.6 5.4v13.2m6.8-13.2v13.2" stroke-width="3.1"/>',
  camera:
    '<rect x="2.3" y="5.2" width="19.4" height="13.8" rx="3.1"/><circle cx="12" cy="12" r="4.1"/><path d="M7 3.1h4.1M18.7 8.4h.1"/>',
  audio:
    '<path d="M11 4 5.9 8.4H3v7.2h2.9L11 20zM14.7 8.8a4.8 4.8 0 0 1 0 6.4M17.7 5.7a8.8 8.8 0 0 1 0 12.6"/>',
  mute: '<path d="M11 4 5.9 8.4H3v7.2h2.9L11 20zM15.9 9.2l5.6 5.6M15.9 14.8l5.6-5.6"/>',
  speed:
    '<path d="M3.7 18a9.6 9.6 0 1 1 16.6 0M6.2 13.5H5M8 9.3 7 8.35M12 7.6V6.3m5.9 7.2h1.28M12 14l4.6-5.2"/><circle cx="12" cy="14" r="1.3" fill="currentColor"/>',
  full: '<path d="M8.7 4H4v4.7M15.3 4H20v4.7M8.7 20H4v-4.7M15.3 20H20v-4.7"/>',
  small: '<path d="M4 8.7h4.7V4M20 8.7h-4.7V4M4 15.3h4.7V20M20 15.3h-4.7V20"/>',
  tick: '<path d="m5 12 4.5 4.5L19 7"/>',
}
export function icon(key: keyof typeof paths) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24">' + paths[key] + '</svg>'
}
export const $ = (id: string) => document.getElementById(id)!
const ui = $('controls'),
  options = $('options'),
  surface = $('surface'),
  scene = $('scene')
export const snd = new TrainSound()
export const state = {
  play: true,
  vol: 0,
  speed: kmh,
  view: 0,
  yaw: 0,
  pitch: 0,
  version: 0,
  film: false,
  filmProgress: 0,
  menu: false,
  // The floating guide can follow a moving train, detailed subpages freeze the journey.
  liveGuide: false,
  sensitivity: 1,
  invert: false,
  spatial: 1,
  ambience: 0.86,
  train: 0.87,
  quality: 1,
}
export const frozen = () => state.menu && !state.liveGuide
export const toggleSound = () => adjustVolume(state.vol ? 0 : lastVolume)
let timer = 0,
  menu = '',
  lastVolume = 45,
  drag: { id: number; x: number; y: number; downX: number; downY: number; moved: boolean } | null = null,
  over = false
export const ready = () => {
  $('loading').classList.add('ready')
  $('loading').setAttribute('aria-hidden', 'true')
}
export const mix = (distance: number, rate: number) =>
  snd.update(
    distance,
    rate,
    (state.vol / 100) * state.train * state.spatial,
    state.film ? views[state.view].yaw + state.yaw : actions.yaw(),
    state.play && !document.hidden && !frozen(),
  )
export function closeTools() {
  over = false
  close()
  $('transport').classList.remove('expanded')
  $('moreBtn').setAttribute('aria-expanded', 'false')
}
function close() {
  options.hidden = true
  options.textContent = ''
  if (menu) $(menu).setAttribute('aria-expanded', 'false')
  menu = ''
}
function sleep() {
  if (!ui.isConnected) return
  if (
    over ||
    drag ||
    menu ||
    $('transport').classList.contains('expanded') ||
    $('quietView').matches(':focus-visible') ||
    ui.querySelector(':focus-visible') ||
    $('hud').querySelector(':focus-visible')
  )
    return
  close()
  scene.classList.remove('awake')
  ui.inert = true
}
export function clearDrag() {
  const id = drag?.id
  drag = null
  surface.classList.remove('dragging')
  if (id !== undefined && surface.hasPointerCapture(id)) surface.releasePointerCapture(id)
}
export function pointerUI(locked: boolean) {
  clearDrag()
  scene.classList.toggle('locked', locked)
  if (!locked) scene.classList.remove('pure')
  over = false
  if (locked) {
    closeTools()
    sleep()
  } else if (!state.menu && !document.hidden) awake()
}
export function awake(ms = 2450) {
  if (document.pointerLockElement || state.menu || scene.classList.contains('pure')) return
  scene.classList.add('awake')
  ui.inert = false
  clearTimeout(timer)
  timer = window.setTimeout(sleep, menu ? 3700 : ms)
}
function play() {
  state.play = !state.play
  $('play').innerHTML = icon(state.play ? 'pause' : 'play')
  $('play').setAttribute('aria-label', state.play ? '暂停' : '播放')
  state.version++
  close()
  awake()
}
export function adjustVolume(v: number) {
  if (v > 0) {
    lastVolume = v
    snd.open()
  }
  state.vol = v
  $('sound').innerHTML = icon(v ? 'audio' : 'mute')
  if (menu === 'sound') {
    const btn = options.querySelector('button')!
    btn.innerHTML = icon(v ? 'audio' : 'mute')
    btn.setAttribute('aria-label', v ? '静音' : '取消静音')
    options.querySelector('input')!.value = String(v)
    options.querySelector('output')!.value = v + '%'
  }
}
export const actions = {
  yaw: () => 0,
  preset: (_n: number) => {},
  look: (_y: number, _p: number) => {},
  click: () => {},
  esc: () => {},
  activate: () => {},
}
function setView(n: number) {
  if ($('position').hasAttribute('disabled') || scene.classList.contains('special')) return
  actions.preset(n)
  state.view = n
  $('position').title = views[n].name
  state.yaw = state.pitch = 0
  state.version++
  close()
  awake()
}
function toggle(name: string) {
  if (name === menu) {
    close()
    awake()
    return
  }
  close()
  menu = name
  awake()
  options.hidden = false
  $(name).setAttribute('aria-expanded', 'true')
  options.className = name === 'position' ? 'list' : ''
  if (name === 'position') {
    if (state.film) options.innerHTML = '<small>夏季视频 · 步行需 WebGL 2</small>'
    views.forEach(({ name }, n) => {
      const b = document.createElement('button')
      b.textContent = name
      if (n === state.view) {
        b.className = 'active'
        b.innerHTML += icon('tick')
      }
      b.onclick = () => setView(n)
      options.append(b)
    })
    if (state.film) {
      const album = document.createElement('a')
      album.href = './report.html'
      album.textContent = '试乘与旅行手记 ↗'
      album.rel = 'noopener'
      album.target = '_blank'
      options.append(album)
    }
  } else {
    let volume = name === 'sound'
    options.innerHTML =
      (volume ? '<button class="round"></button>' : '<label for="adjust">速度</label>') +
      '<input type="range" id="adjust" aria-label="' +
      (volume ? '音量' : '车速') +
      '" min="' +
      (volume ? '0' : '20') +
      '" max="' +
      (volume ? '100' : '35') +
      '" step="1"><output for="adjust"></output>'
    const input = options.querySelector('input')!,
      out = options.querySelector('output')!
    if (volume) {
      adjustVolume(state.vol)
      options.querySelector('button')!.onclick = () => adjustVolume(state.vol ? 0 : lastVolume)
    } else {
      input.value = String(Math.round(state.speed))
      out.value = input.value + ' km/h'
    }
    input.oninput = () => {
      if (volume) adjustVolume(+input.value)
      else {
        state.speed = +input.value
        out.value = input.value + ' km/h'
      }
      awake()
    }
  }
}
let feedback = 0
function fullscreenState() {
  const isFull =
    !!document.fullscreenElement ||
    !!(document as Document & { webkitFullscreenElement?: Element }).webkitFullscreenElement
  $('screen').innerHTML = icon(isFull ? 'small' : 'full')
  $('screen').setAttribute('aria-label', isFull ? '退出全屏' : '全屏')
  state.version++
}
export async function full() {
  close()
  awake()
  const host = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => void }
  const page = document as Document & { webkitFullscreenElement?: Element; webkitExitFullscreen?: () => void }
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else if (page.webkitFullscreenElement) page.webkitExitFullscreen?.()
    else if (document.fullscreenEnabled && host.requestFullscreen) await host.requestFullscreen()
    else if (host.webkitRequestFullscreen) host.webkitRequestFullscreen()
    else {
      const film = surface.querySelector('video') as HTMLVideoElement & { webkitEnterFullscreen?: () => void }
      if (film?.webkitEnterFullscreen) film.webkitEnterFullscreen()
      else throw Error('Unavailable fullscreen mode')
    }
    fullscreenState()
  } catch (err) {
    console.warn('Fullscreen request', String(err))
    const hint = $('feedback')
    hint.textContent = '当前浏览器未允许全屏'
    clearTimeout(feedback)
    feedback = window.setTimeout(() => {
      hint.textContent = ''
    }, 2600)
  }
}
export function controls() {
  $('play').innerHTML = icon('pause')
  $('position').innerHTML = glyph('view') + '视角'
  $('position').title = views[state.view].name
  $('routeBtn').innerHTML = glyph('map') + '换乘'
  $('weatherBtn').innerHTML = glyph('sky') + '天气'
  $('takeBtn').innerHTML = glyph('camera') + '摄影'
  $('guide').innerHTML = glyph('book') + '手记'
  $('quietView').innerHTML = glyph('eye')
  $('moreBtn').innerHTML = glyph('settings') + '控制'
  const pure = () => {
    scene.classList.toggle('pure')
    closeTools()
    if (scene.classList.contains('pure')) {
      scene.classList.remove('awake')
      ui.inert = true
      $('surface').focus()
    } else awake()
  }
  $('quietView').onclick = pure
  document.addEventListener('focusin', (e) => {
    if (e.target instanceof Element && e.target.closest('#hud,#controls,#quietView')) awake()
  })
  $('surface').addEventListener(
    'click',
    (e) => {
      if (scene.classList.contains('pure')) {
        pure()
        e.stopImmediatePropagation()
      }
    },
    true,
  )
  $('moreBtn').onclick = () => {
    close()
    $('moreBtn').setAttribute('aria-expanded', String($('transport').classList.toggle('expanded')))
    awake()
  }
  ui.addEventListener('focusout', () => awake())
  ui.addEventListener('pointerup', (e) => {
    if (e.pointerType !== 'mouse' && e.target instanceof HTMLButtonElement) e.target.blur()
  })
  for (const b of ui.querySelectorAll('button')) if (!b.title) b.title = b.ariaLabel || b.innerText

  $('sound').innerHTML = icon('mute')
  $('speed').innerHTML = icon('speed')
  $('screen').innerHTML = icon('full')
  $('play').onclick = play
  $('screen').onclick = full
  for (let x of ['position', 'speed', 'sound']) $(x).onclick = () => toggle(x)
  document.addEventListener('fullscreenchange', fullscreenState)
  document.addEventListener('webkitfullscreenchange', fullscreenState)
  if (
    !document.fullscreenEnabled &&
    !('webkitRequestFullscreen' in scene) &&
    !('webkitEnterFullscreen' in document.createElement('video'))
  ) {
    $('screen').hidden = true
    $('screen').style.display = 'none'
  }
  ui.onpointerenter = (e) => {
    over = e.pointerType === 'mouse'
  }
  ui.onpointerleave = () => {
    over = false
    awake()
  }
  ui.onpointerdown = () => {
    awake()
  }
  window.onpointermove = () => {
    if (!document.pointerLockElement && !state.menu && !scene.classList.contains('special')) awake()
  }
  let clickEligible = false
  surface.onpointerdown = (e) => {
    clickEligible = false
    if (!state.film) actions.activate()
    if (e.button !== 0 || drag || state.menu || document.pointerLockElement) return
    closeTools()
    awake()
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
    surface.setPointerCapture(e.pointerId)
    drag = { x: e.clientX, y: e.clientY, downX: e.clientX, downY: e.clientY, moved: false, id: e.pointerId }
    surface.classList.add('dragging')
  }
  surface.onpointermove = (e) => {
    if (!drag || e.pointerId !== drag.id || document.pointerLockElement || state.menu) return
    if (
      !drag.moved &&
      e.pointerType === 'mouse' &&
      Math.hypot(e.clientX - drag.downX, e.clientY - drag.downY) < 4
    )
      return
    drag.moved = true
    const delta = (state.sensitivity * 1.27) / Math.max(520, Math.min(innerWidth, innerHeight * 1.7))
    const sign = state.invert && e.pointerType === 'mouse' ? -1 : 1
    actions.look((e.clientX - drag.x) * delta, sign * (e.clientY - drag.y) * delta)
    state.yaw += (e.clientX - drag.x) * delta
    state.pitch += (e.clientY - drag.y) * delta
    state.pitch = Math.max(-1.465, Math.min(1.465, state.pitch))
    if (state.film) {
      state.yaw = Math.min(0.55, Math.max(-0.55, state.yaw))
      state.pitch = Math.min(0.31, Math.max(-0.31, state.pitch))
    }
    drag.x = e.clientX
    drag.y = e.clientY
    state.version++
  }
  surface.onpointerup = (e) => {
    if (!drag || e.pointerId !== drag.id) return
    const click =
      !drag.moved &&
      e.button === 0 &&
      e.pointerType === 'mouse' &&
      Math.hypot(e.clientX - drag.downX, e.clientY - drag.downY) < 4
    clearDrag()
    clickEligible = click
    awake()
  }
  surface.onclick = (event) => {
    if (!clickEligible || event.button !== 0 || state.menu || state.film) return
    clickEligible = false
    surface.focus({ preventScroll: true })
    actions.click()
  }
  surface.onpointercancel = clearDrag
  surface.onlostpointercapture = (e) => {
    if (drag?.id === e.pointerId) clearDrag()
  }
  surface.ondblclick = () => {
    if (!state.film) return
    state.yaw = state.pitch = 0
    state.version++
  }
  document.onkeydown = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (!document.pointerLockElement) awake()
    if (e.key === 'Tab') return
    if (e.key === 'Escape') {
      if (e.repeat) {
        e.preventDefault()
        return
      }
      if (state.menu) return
      e.preventDefault()
      if (document.pointerLockElement) actions.esc()
      else if (scene.classList.contains('pure')) pure()
      else if (menu || $('transport').classList.contains('expanded')) closeTools()
      else if (!state.film || scene.classList.contains('spatial')) actions.esc()
      close()
      return
    }
    if (scene.classList.contains('showcase')) return
    if (state.menu || e.target instanceof HTMLSelectElement || e.target instanceof HTMLInputElement) return
    if (e.key.toLowerCase() === 'h' && !e.repeat) {
      pure()
      return
    }
    if (e.key.startsWith('Arrow') && !(e.target instanceof HTMLInputElement))
      actions.look(
        e.key === 'ArrowLeft' ? 0.07 : e.key === 'ArrowRight' ? -0.07 : 0,
        e.key === 'ArrowUp' ? 0.06 : e.key === 'ArrowDown' ? -0.06 : 0,
      )
    if (
      e.target instanceof HTMLInputElement ||
      (e.target instanceof HTMLButtonElement && ['Enter', ' '].includes(e.key))
    )
      return
    if (e.key === ' ') {
      play()
      e.preventDefault()
    } else if (e.key.toLowerCase() === 'm') adjustVolume(state.vol ? 0 : lastVolume)
    else if (e.key.toLowerCase() === 'f') full()
    else if (/^[1-4]$/.test(e.key)) setView(+e.key - 1)
    else if (e.key === 'ArrowLeft') state.yaw += 0.07
    else if (e.key === 'ArrowRight') state.yaw -= 0.07
    else if (e.key === 'ArrowUp') state.pitch = Math.min(1.4, state.pitch + 0.06)
    else if (e.key === 'ArrowDown') state.pitch = Math.max(-1.4, state.pitch - 0.06)
    state.version++
  }
  $('retry').onclick = () => location.reload()
}
