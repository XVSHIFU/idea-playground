import { timeText } from './timetable'
import { $, actions, adjustVolume, awake, icon, state, toggleSound } from './controls'
import { glyph as g } from './imprint'
import { holdScene, revealScene } from './passage'
import { enamel, mon } from './etching'
import { panorama, tripPosition } from './atlas'
import type { Visit } from './visit'
import { loop } from './frame'
import { ticks } from './almanac'

type Callbacks = {
  open: (page?: string) => void
  page: (name: string) => void
  returnTrip: () => void
  leave: () => void
  reserve: () => void
  canReserve: () => boolean
  album: (station: string) => void
  close: () => void
}
const clamp = (x: number) => Math.max(-1, Math.min(x, 1))
const keyframes = ['summer', 'spring', 'autumn', 'winter']

export function spatial(v: Visit, sample: boolean, cb: Callbacks) {
  const j = v.j,
    scene = $('scene'),
    panel = $('case'),
    dialog = $('menu') as HTMLDialogElement,
    dock = $('dockRoute'),
    mix = $('tripMix')
  const guide = $('guide'),
    action = $('dockAction'),
    drift = $('drift') as HTMLInputElement
  const mq = matchMedia('(prefers-reduced-motion: reduce)')
  let enabled = false,
    motion = false,
    px = 0,
    py = 0,
    gliding = false,
    down = false,
    lastTravel = -1,
    lastPanel = '',
    lastDock = '',
    line = ''
  let drag: { id: number; x: number; y: number; moved: boolean } | null = null
  let gaze = j.eye.yaw,
    pitch = j.eye.pitch,
    dx = 0,
    dy = 0
  let commit = 0,
    lastMarkerTime = -1e5
  const visibleHome = () => dialog.open && panel.classList.contains('homePage') && enabled
  const set = (el: HTMLElement, key: string, val: string) => el.style.setProperty('--' + key, val)
  function syncMotion() {
    motion = enabled && drift.checked && !mq.matches
    scene.classList.toggle('still', !motion)
    drift.disabled = mq.matches
    if (!motion) {
      px = py = dx = dy = 0
      paint()
    }
  }
  drift.checked = true
  try {
    drift.checked = localStorage.getItem('natsu-maple-rail.railFloat') !== '0'
  } catch {}
  drift.onchange = () => {
    try {
      localStorage.setItem('natsu-maple-rail.railFloat', drift.checked ? '1' : '0')
    } catch {}
    syncMotion()
  }
  mq.addEventListener('change', syncMotion)

  // Keep the sheet within reach. Movement of the world and of the viewer are
  // separate signals. No perpetual idle bobbing, no motion under a held pointer.
  function paint() {
    commit = 0
    if (down && motion) return
    const x = clamp(px * 0.72 + dx),
      y = clamp(py * 0.7 + dy)
    set(scene, 'look-x', x.toFixed(3))
    set(scene, 'look-y', y.toFixed(3))
  }
  function schedule() {
    if (!commit) commit = requestAnimationFrame(paint)
  }
  function move(x: number, y: number) {
    if (!motion) return
    px = clamp((2 * x) / innerWidth - 1)
    py = clamp((2 * y) / innerHeight - 1)
    schedule()
  }
  window.addEventListener(
    'pointermove',
    (e) => {
      if (!enabled || down || document.pointerLockElement || e.pointerType === 'touch') return
      if (dialog.open && !visibleHome()) return
      move(e.clientX, e.clientY)
    },
    { passive: true },
  )
  window.addEventListener(
    'pointerdown',
    (e) => {
      if (!enabled) return
      down = !!(e.target as Element).closest('#case, #controls')
    },
    true,
  )
  function release() {
    down = false
    drag = null
    dialog.classList.remove('panning')
  }
  for (const type of ['blur', 'pointerup', 'pointercancel']) window.addEventListener(type, release)
  // The modal backdrop is a viewfinder too. A tap closes, a drag looks around.
  dialog.addEventListener('pointerdown', (e) => {
    if (e.target !== dialog || !visibleHome() || e.button !== 0 || drag) return
    e.preventDefault()
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false }
    dialog.setPointerCapture(e.pointerId)
  })
  dialog.addEventListener('pointermove', (e) => {
    if (!drag || drag.id !== e.pointerId || !visibleHome()) return
    const x = e.clientX - drag.x,
      y = e.clientY - drag.y
    if (!drag.moved && Math.hypot(x, y) < 5) return
    drag.moved = true
    dialog.classList.add('panning')
    drag.x = e.clientX
    drag.y = e.clientY
    const gain = (state.sensitivity * 1.27) / Math.max(520, Math.min(innerWidth, innerHeight * 1.7))
    if (state.film) {
      state.yaw = 0.55 * clamp((state.yaw + x * gain) / 0.55)
      state.pitch = 0.31 * clamp((state.pitch + y * gain) / 0.31)
    } else if (!sample)
      actions.look(x * gain, y * gain * (state.invert && e.pointerType === 'mouse' ? -1 : 1))
    move(e.clientX, e.clientY)
    state.version++
  })
  dialog.addEventListener('pointerup', (e) => {
    if (drag?.id === e.pointerId && !drag.moved && visibleHome()) cb.close()
    release()
  })
  dialog.addEventListener('lostpointercapture', (e) => {
    if (drag?.id === e.pointerId) release()
  })
  const original = guide.innerHTML
  $('crest').innerHTML = mon
  $('bookmarks').innerHTML = g('mark')
  dock.onclick = () => {
    if (!state.film) actions.activate()
    cb.open('map')
  }
  function setStyle(glass: boolean) {
    enabled = glass
    scene.classList.toggle('spatial', glass)
    $('floatLabel').hidden = !glass
    syncMotion()
    guide.innerHTML = glass ? mon + '<b>乘车手记</b>' + g('next') : original
    if (!glass) {
      dock.hidden = action.hidden = mix.hidden = true
      state.liveGuide = false
    }
    lastPanel = lastDock = ''
    update()
  }

  function build() {
    const body = document.createElement('div')
    body.className = 'home glassHome'
    const nav = (page: string, key: keyof typeof enamel, title: string, full: string) =>
      '<button data-page="' +
      page +
      '" aria-label="' +
      full +
      '" title="' +
      full +
      '">' +
      enamel[key] +
      '<span>' +
      title +
      '</span></button>'
    body.innerHTML =
      panorama(j.branch) +
      (sample || state.film || j.mode === 'preview'
        ? ''
        : '<button class="serviceLine" data-page="service"></button>') +
      '<div class="interchange"><button class="toLine" data-page="transfer">' +
      g('turn') +
      '<span>换乘' +
      (j.branch ? '青楓線' : '潮風線') +
      '</span>' +
      g('next') +
      '</button><button class="way"></button></div>' +
      '<div class="engraved">' +
      nav('map', 'map', '线路', '线路与换乘') +
      (state.film ? nav('films', 'sky', '影片', '观景影片') : nav('sky', 'sky', '时令', '时令与天气')) +
      (state.film || sample
        ? nav('prints', 'camera', '原片', '沿线原片')
        : nav('shutter', 'camera', '摄影', '旅行摄影')) +
      nav('photos', 'photo', '相册', '旅行相册') +
      (sample || state.film || !v.diary ? '' : nav('leaf', 'leaf', '这一趟', '这一趟')) +
      '</div>'
    for (const pin of body.querySelectorAll<HTMLButtonElement>('[data-station]'))
      pin.onclick = () => cb.album(pin.dataset.station!)
    return body
  }

  // One state machine for the quick strip and the full guide, including the
  // original safe reboarding checks and the two directions of the branch line.
  function intention() {
    if (state.film) return visibleHome() ? 'replay' : 'film'
    if (j.mode === 'preview') return 'preview'
    if (j.outside) return j.home.length ? 'cancel' : 'return'
    if (j.inDoor || j.guestAtDoor || (j.busy && j.docked)) return 'wait'
    if (j.docked && j.ops) return 'times'
    if (j.docked && (j.hold || j.landed)) return 'depart'
    if (cb.canReserve()) return j.hold ? 'booked' : 'book'
    return 'transit'
  }
  function act() {
    if (!state.film && !sample) actions.activate()
    switch (intention()) {
      case 'times':
        if (dialog.open) cb.page('service')
        else cb.open('service')
        break
      case 'book':
      case 'booked':
        cb.reserve()
        break
      case 'cancel':
      case 'return':
        cb.returnTrip()
        break
      case 'depart':
        cb.leave()
        break
      case 'replay': {
        const video = $('surface').querySelector('video')
        if (video?.readyState) {
          if (video.currentTime > 0.15) {
            holdScene(745)
            video.addEventListener('seeked', revealScene, { once: true })
          }
          video.currentTime = 0
        }
        if (!state.play) $('play').click()
        cb.close()
        break
      }
      case 'film':
      case 'preview':
        if (dialog.open) cb.page('journeys')
        else cb.open('journeys')
        break
    }
    update()
    awake()
  }
  function paintAction(el: HTMLElement, kind: ReturnType<typeof intention>) {
    const at = j.station.name
    const choice = kind === 'booked' || kind === 'book'
    const words = {
      book: at + '下车',
      booked: at + '下车',
      times: '查看发车',
      return: j.ops ? '返回站台' : '返回列车',
      cancel: '取消带路',
      depart: '关门发车',
      wait: j.busy ? '请稍候' : '请让出门区',
      transit: '即将发车',
      preview: '选择旅程',
      film: '观景影片',
      replay: '从头播放',
    }
    const txt = words[kind]
    const label = choice ? (j.hold ? '已预约 · 点击取消在' : '预约在') + at + '下车' : txt
    el.onclick = act
    el.setAttribute('title', label)
    el.setAttribute('aria-label', label)
    el.classList.toggle('lit', kind === 'booked')
    el.toggleAttribute('disabled', kind === 'wait' || kind === 'transit')
    if (choice) {
      el.setAttribute('role', 'switch')
      el.setAttribute('aria-checked', String(j.hold))
    } else {
      el.removeAttribute('role')
      el.removeAttribute('aria-checked')
    }
    el.innerHTML = '<b>' + (choice ? '<i></i>' : '') + txt + '</b>'
  }
  mix.innerHTML = `<button class="mPlay"></button>
    <button class="mSpeed" aria-expanded="false" aria-label="调整列车巡航速度" title="调整巡航速度"></button>
    <button class="mSound"></button>
    <button class="volumeHandle" aria-label="调整主音量" aria-expanded="false">音量</button>
    <div class="volumeWell"><input class="mRange" type="range" aria-label="主音量" min="0" max="100"></div>
    <div class="speedLine" hidden><span>巡航速度</span><input aria-label="巡航速度" type="range" min="20" max="35" step=".1"><output></output></div>`
  const play = mix.querySelector<HTMLElement>('.mPlay')!,
    speed = mix.querySelector<HTMLElement>('.mSpeed')!,
    sound = mix.querySelector<HTMLElement>('.mSound')!,
    volume = mix.querySelector<HTMLInputElement>('.mRange')!,
    range = mix.querySelector<HTMLDivElement>('.speedLine')!,
    slider = range.querySelector('input')!
  const well = mix.querySelector<HTMLElement>('.volumeWell')!,
    handle = mix.querySelector<HTMLButtonElement>('.volumeHandle')!
  function volumePanel(open: boolean) {
    if (open) setRange(false)
    mix.classList.toggle('adjusting', open)
    well.classList.toggle('extended', open)
    handle.textContent = open ? '完成' : '音量'
    handle.setAttribute('aria-label', open ? '收起主音量' : '调整主音量')
    handle.setAttribute('aria-expanded', String(open))
    if (open) volume.focus({ preventScroll: true })
  }
  handle.onclick = () => volumePanel(!well.classList.contains('extended'))
  function setRange(open: boolean) {
    if (open) volumePanel(false)
    range.hidden = !open
    speed.setAttribute('aria-expanded', String(open))
    if (open) slider.focus({ preventScroll: true })
  }
  play.onclick = () => {
    $('play').click()
    syncMix()
  }
  sound.onclick = () => {
    toggleSound()
    syncMix()
  }
  volume.oninput = () => {
    adjustVolume(+volume.value)
    syncMix()
  }
  speed.onclick = () => setRange(range.hidden)
  slider.oninput = () => {
    state.speed = +slider.value
    syncMix()
  }
  dialog.addEventListener('pointerdown', (e) => {
    if (!range.hidden && !mix.contains(e.target as Node)) setRange(false)
    if (!well.contains(e.target as Node) && !handle.contains(e.target as Node)) volumePanel(false)
  })
  mix.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && well.classList.contains('extended')) {
      e.preventDefault()
      e.stopImmediatePropagation()
      volumePanel(false)
      handle.focus()
    }
    if (e.key === 'Escape' && !range.hidden) {
      e.preventDefault()
      e.stopPropagation()
      setRange(false)
      speed.focus()
    }
  })
  let lastMix = ''
  function syncMix() {
    speed.toggleAttribute('disabled', !!j.ops)
    slider.disabled = !!j.ops
    const key = [state.speed, state.vol, state.play, j.docked, j.outside].join('|')
    if (key === lastMix) return
    lastMix = key
    play.innerHTML = icon(state.play ? 'pause' : 'play')
    play.title = play.ariaLabel = state.play ? '暂停' : '播放'
    sound.innerHTML = icon(state.vol ? 'audio' : 'mute')
    sound.title = sound.ariaLabel = state.vol ? '静音' : '取消静音'
    volume.value = String(state.vol)
    volume.style.setProperty('--fill', state.vol + '%')
    slider.value = String(state.speed)
    const val = state.speed.toFixed(1)
    speed.innerHTML = val + ' <small>km/h</small>'
    range.querySelector('output')!.value = val + ' km/h'
    if (visibleHome() && !sample) $('resume').textContent = j.outside ? '继续散步' : '收起手记'
  }
  function page(home: boolean) {
    lastTravel = -1
    release()
    setRange(false)
    volumePanel(false)
    mix.hidden = !enabled || !home || sample
    panel.classList.toggle('glassTop', enabled && home)
    lastPanel = lastMix = ''
    update()
  }

  function update() {
    if (!enabled) return
    const expanded = visibleHome(),
      sea = j.branch,
      n = sea ? 'sea' : 'grove'
    state.liveGuide =
      expanded &&
      !sample &&
      !v.blocks &&
      (!j.docked || j.hold || j.outside || !!j.ops) &&
      !j.home.length &&
      !j.busy
    if (line !== n) {
      line = n
      dock.innerHTML = panorama(sea, true)
      lastTravel = -1
    }
    dock.hidden = action.hidden = sample
    const phase = intention(),
      key = n + phase + String(j.station.name) + j.dir + Number(!!j.ops)
    if (lastDock !== key) {
      lastDock = key
      paintAction(action, state.film ? 'film' : phase)
    }
    if (expanded) {
      const strip = panel.querySelector<HTMLElement>('.serviceLine')
      if (strip) {
        const o = j.ops,
          i = j.lakeside && j.outside ? Number(j.eye.p.z < -12) : j.line
        const train = o?.board(i, j.siteId)
        const extra = v.carrying >= 0 ? '随身饮料　' : v.sleeping ? '休息　' : ''
        const txt =
          (state.liveGuide && state.play ? '◷ ' : '暂停　') +
          timeText(v.now) +
          '　' +
          extra +
          (j.changing
            ? '已预约切换 · 详情'
            : train
              ? j.outside || j.docked
                ? train.name + ' · ' + train.status
                : '开往' + j.station.name + ' · 查看班次'
              : '随心旅行 · 列车怎么等我') +
          '　›'
        if (strip.textContent !== txt) strip.textContent = txt
      }
      const active = panel.querySelector<HTMLElement>('.glassHome .way')
      if (active && lastPanel !== key) {
        lastPanel = key
        const route = panel.querySelector<HTMLElement>('.toLine')!
        const walk = j.branch && j.dir > 0
        route.dataset.page = walk ? 'stroll' : 'transfer'
        route.querySelector('span')!.textContent = walk
          ? '汐見散步指南'
          : j.branch
            ? '换乘青楓線'
            : '换乘潮風線'
        paintAction(active, phase)
      }
      syncMix()
    }
    const inFrame = expanded || scene.classList.contains('awake') || sample
    if (!inFrame) return
    const now = performance.now()
    // Move the tiny marker without invalidating the whole train's inherited styles.
    if (lastTravel < 0 || j.docked || now - lastMarkerTime > 65) {
      const c = j.ops?.cars[j.line]
      const f = state.film
        ? state.filmProgress
        : tripPosition(c ? { mode: 'ride', branch: j.branch, bDistance: c.s, travel: c.s } : j)
      if (f !== lastTravel) {
        const car = (expanded ? panel : dock).querySelector<HTMLElement>('.trolley')
        if (car) set(car, 'location', (16 + 68 * f).toFixed(3) + '%')
        lastTravel = f
      }
      lastMarkerTime = now
    }
    const c = v.calendar,
      hours = ticks(v.season)
    const night = c.hour < hours[0] - 0.4 || c.hour > hours[4]
    const gold = c.hour >= hours[3] - 0.8 && !night
    const weather =
      c.snow > 0.1 ? 'snow' : c.rain > 0.1 ? 'rain' : c.fog > 0.2 ? 'fog' : c.cover > 0.45 ? 'cloudy' : 'sun'
    const data = scene.dataset
    const assign = (k: string, val: string) => {
      if (data[k] !== val) data[k] = val
    }
    assign('season', keyframes[v.season])
    assign('air', weather)
    assign('sun', night ? 'night' : gold ? 'low' : 'day')
    const tunnel = !j.branch && j.travel % loop > 528 && j.travel % loop < 576
    scene.classList.toggle('subdued', tunnel || night)
    scene.classList.toggle('paused', !state.play || !!document.hidden)
    scene.classList.toggle('inStation', j.docked)
    if (motion && !down && (expanded || !dialog.open)) {
      const y = state.film ? state.yaw : j.eye.yaw
      const p = state.film ? state.pitch : j.eye.pitch
      const a = Math.atan2(Math.sin(y - gaze), Math.cos(y - gaze))
      const b = p - pitch
      if (Math.abs(a) + Math.abs(b) > 0.0005 || gliding) {
        dx = clamp(dx * 0.37 - a * 5)
        dy = clamp(dy * 0.37 + b * 5)
        gliding = Math.abs(dx) + Math.abs(dy) > 0.004
        if (!gliding) dx = dy = 0
        schedule()
      }
      gaze = y
      pitch = p
    }
  }
  return {
    update,
    build,
    page,
    setStyle,
    get enabled() {
      return enabled
    },
  }
}
