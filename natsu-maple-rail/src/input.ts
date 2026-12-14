import { folio, showcase } from './folio'
let book: ReturnType<typeof folio>
import { Visit } from './visit'
import { stops } from './stops'
import { Journey, idle } from './journey'
import { state, $, full, actions, adjustVolume, snd, pointerUI } from './controls'
import { mouseLock } from './mouse'
import { Ambience } from './ambience'
let mouse: ReturnType<typeof mouseLock>
let ambient: Ambience | undefined
export const journey = new Journey()
const j = journey
export const visit = new Visit(j)
let overlays: ReturnType<typeof stops>
const held = new Set<string>()
let touch = false
const use = $('use'),
  stick = $('stick')
let joyX = 0,
  joyY = 0,
  last = '',
  flash = 0
const axis = (pos: string, neg: string) => +held.has(pos) - +held.has(neg)
const range = (id: string, f: (x: number) => void) => {
  const el = $(id) as HTMLInputElement
  el.oninput = () => f(+el.value)
}
export function bindings() {
  const pointer = matchMedia('(pointer:coarse)')
  touch = pointer.matches
  pointer.addEventListener('change', () => {
    touch = pointer.matches
    last = ''
    joyX = joyY = 0
    ;(stick.firstElementChild as HTMLElement).style.transform = ''
  })
  let started = false,
    denied = false
  actions.yaw = () => j.eye.yaw
  actions.activate = () => {
    if (!started && !showcase) {
      started = true
      if (!state.vol && !snd.context) adjustVolume(38)
    }
  }
  mouse = mouseLock($('surface'), {
    enabled: () => !visit.blocks && !state.film && !state.menu && $('loading').classList.contains('ready'),
    clear: () => {
      held.clear()
      joyX = joyY = 0
      ;(stick.firstElementChild as HTMLElement).style.transform = ''
      j.stopInput()
    },
    cursor: (locked) => {
      pointerUI(locked)
      if (locked) $('instruction').hidden = true
    },
    denied: () => {
      if (denied) return
      denied = true
      $('instruction').hidden = true
      notice('浏览器未允许锁定鼠标，按住画面拖动即可转头')
    },
    move: (x, y) => {
      const gain = state.sensitivity * 0.002
      j.aim(-x * gain, (state.invert ? y : -y) * gain)
      state.version++
    },
  })
  overlays = stops(visit, mouse, actions.activate, notice)
  book = folio(visit, mouse.release, overlays.camera, notice)
  if (showcase) {
    book.open()
    return
  }
  actions.click = () => {
    if (!visit.blocks) mouse.request()
  }
  actions.esc = () => {
    if (!mouse.escape()) book.open()
  }
  actions.look = (y, p) => {
    if (visit.phase === 'inspect') {
      visit.spin += y * 3.5
      state.version++
    } else if (!state.film && (!visit.blocks || visit.photo)) j.aim(y, p)
  }
  actions.preset = (n) => journey.preset(n)
  journey.onMessage = book.open
  journey.onStep = (ground) => ambient?.cue(ground)
  journey.onCue = (cue) => {
    ambient?.cue(cue)
    const text: Record<string, string> = {
      seaArrive: '下一站　汐見駅　·　左侧开门',
      toSea: '潮風線 · 开往汐見，入座后按 E 发车',
      toRing: '青楓線 · 开往青楓口，入座后按 E 发车',
      returned: '已回到车内 · 可入座后继续旅程',
      stuck: '前方受阻，请移到路中央',
      request: '已选择下车，列车将等候',
      arrive: '下一站　青楓口駅　·　左侧开门',
      lakeArrive: j.branch ? '下一站　水鏡駅　·　右侧开门' : '下一站　水鏡駅　·　左侧开门',
      dwell: j.station.name + '駅　·　可步行下车',
      alight: '列车会在这里等你',
      board: '靠近车门按 E 或在菜单里继续旅程',
    }
    if (j.ops)
      Object.assign(text, {
        toSea: '潮風線 · 按时刻表发车',
        toRing: '青楓線 · 按时刻表发车',
        returned: '已到候车处 · 查看站牌或乘车手记',
        request: '已预约到站提醒',
        alight: '列车会自行离开 · 手记可查下一班',
        board: '已上车 · 按班次发车',
      })
    if (['arrive', 'dwell', 'seaArrive', 'lakeArrive'].includes(cue)) {
      book.signal()
      book.update(true)
    } else if (text[cue]) notice(text[cue])
  }
  const quality = $('quality') as HTMLSelectElement
  quality.value = String(state.quality)
  quality.onchange = () => {
    state.quality = +quality.value
    try {
      localStorage.setItem('natsu-maple-rail.railQuality', quality.value)
    } catch {}
    state.version++
  }
  range('volumeEnv', (v) => {
    actions.activate()
    state.ambience = v
  })
  range('volumeRail', (v) => {
    actions.activate()
    state.train = v
  })
  $('full').onclick = full
  const invert = $('invert') as HTMLInputElement
  const sense = $('sense') as HTMLInputElement
  try {
    invert.checked = localStorage.getItem('natsu-maple-rail.railInvert') === '1'
    sense.value = localStorage.getItem('natsu-maple-rail.railSense') || '1'
  } catch {}
  state.invert = invert.checked
  state.sensitivity = +sense.value
  invert.onchange = () => {
    state.invert = invert.checked
    try {
      localStorage.setItem('natsu-maple-rail.railInvert', state.invert ? '1' : '0')
    } catch {}
  }
  range('sense', (v) => {
    state.sensitivity = v
    try {
      localStorage.setItem('natsu-maple-rail.railSense', String(v))
    } catch {}
  })
  range('shake', (v) => (journey.shake = v))
  const act = () => {
    actions.activate()
    visit.act()
    overlays.update()
    state.version++
    flash = performance.now()
  }
  use.onclick = () => {
    act()
    use.blur()
  }
  window.addEventListener('keydown', (e) => {
    if (state.film || state.menu || e.ctrlKey || e.metaKey || e.altKey || e.code === 'Escape') return
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return
    if (e.repeat && !held.has(e.code)) return
    held.add(e.code)
    if (e.code === 'KeyB' && !e.repeat && visit.carrying >= 0) {
      mouse.release()
      visit.inspectCarry()
    }
    if (e.code === 'KeyT' && !e.repeat && !visit.blocks) book.open(visit.sleeping ? 'sleep' : 'service')
    if (e.code === 'KeyE' && !e.repeat) act()
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) e.preventDefault()
  })
  window.addEventListener('keyup', (e) => held.delete(e.code))
  const update = (e: PointerEvent) => {
    const b = stick.getBoundingClientRect(),
      dx = e.clientX - b.left - b.width / 2,
      dy = e.clientY - b.top - b.height / 2
    const k = Math.max(40, Math.hypot(dx, dy))
    joyX = dx / k
    joyY = -dy / k
    ;(stick.firstElementChild as HTMLElement).style.transform =
      'translate(' + joyX * 34 + 'px,' + -joyY * 34 + 'px)'
  }
  $('surface').addEventListener('pointerdown', () => {
    flash = performance.now()
    $('instruction').hidden = true
  })
  stick.onpointerdown = (e) => {
    stick.setPointerCapture(e.pointerId)
    update(e)
  }
  stick.onpointermove = (e) => {
    if (stick.hasPointerCapture(e.pointerId)) update(e)
  }
  stick.onlostpointercapture = () => {
    joyX = joyY = 0
    ;(stick.firstElementChild as HTMLElement).style.transform = ''
  }
}
export function openGuide() {
  book.open()
}
export function filmBook(initial = false) {
  if (initial) book.film()
  else book.update()
}

export function refresh(dt: number, playing: boolean) {
  const j = journey
  if (!state.menu || state.liveGuide)
    j.tick(
      dt,
      playing && !visit.blocks && !state.menu
        ? {
            forward: axis('KeyW', 'KeyS') + joyY,
            right: axis('KeyD', 'KeyA') + joyX,
            fast: held.has('ShiftLeft') || held.has('ShiftRight') || Math.hypot(joyX, joyY) > 0.94,
          }
        : idle,
      playing,
      state.menu,
    )
  if (
    playing &&
    visit.calendar.step(dt, visit.season, Number(j.travel % 1441.3564 > 528 && j.travel % 1441.3564 < 576))
  )
    ambient?.thunder(visit.calendar.quietThunder)
  if (playing || (visit.blocks && !state.menu && !visit.skip && !document.hidden)) visit.step(dt)
  overlays.update()
  book.update()
  j.hour = visit.calendar.hour
  const ctx = snd.context
  if (!ambient && ctx) {
    const a = (ambient = new Ambience(ctx))
    fetch('./public/mori/arrival.wav')
      .then((r) => r.arrayBuffer())
      .then((buf) => ctx.decodeAudioData(buf))
      .then((v) => (a.voice = v))
      .catch(() => {})
  }
  snd.season = visit.season
  if (ambient) {
    ambient.traffic = j.ops?.frame()
    ambient.announce = visit.announce
    ambient.railS = j.branch ? j.bDistance : -1
    ambient.season = visit.season
    ambient.airState = visit.calendar.frame(visit.season)
  }
  if (ambient)
    state.spatial = ambient.update(j.eye, j.travel, j.seconds, playing ? state.vol * 0.01 : 0, {
      train: state.train,
      env: state.ambience,
    })
  $('speed').toggleAttribute('disabled', !!j.ops)
  $('position').toggleAttribute('disabled', j.outside || j.inDoor || !!j.home.length)
  const label = visit.prompt
  if (last !== label) {
    use.textContent = (touch ? '' : 'E　') + label
    last = label
    flash = performance.now()
  }
  use.hidden =
    !label ||
    state.menu ||
    (j.seat &&
      !(j.docked && j.landed && !j.outside) &&
      performance.now() - flash > 2900 &&
      !$('scene').classList.contains('awake'))
  stick.hidden = state.menu || !touch || j.seat
}

let timeout = 0
function notice(text: string) {
  const t = $('notice')
  t.textContent = text
  t.hidden = false
  clearTimeout(timeout)
  timeout = window.setTimeout(() => (t.hidden = true), 3900)
}
