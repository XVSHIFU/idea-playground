// Standalone browser fixture. Use only in a local checkout. Its database and slot writes are isolated.
// Compare DOM controls on the very same exported project frame, without claiming WebGL performance.
import { holdScene, revealScene } from '../src/passage'
import { journey as j, bindings, refresh, visit as v } from '../src/input'
import { ready, controls, state, awake, $, frozen } from '../src/controls'
import { cameraAction } from '../src/stops'
import { addPhoto, operation } from '../src/journal'
import { where } from '../src/memory'
import { printOne } from '../src/prints'
import witness from './witness.json?raw'
import frames from '../tools/probe/10.0/prints.json?raw'
const config = new URLSearchParams(location.search)
const storage = new Map<string, string>([['natsu-maple-rail.natsu.10.manual', witness]])
Object.defineProperty(window, 'localStorage', {
  value: {
    setItem: (k: string, x: string) => storage.set(k, x),
    getItem: (k: string) => storage.get(k) || null,
    removeItem: (k: string) => storage.delete(k),
  },
})
const db = indexedDB.open.bind(indexedDB)
indexedDB.open = (_name, version) => db('natsu-maple-rail.natsu-paper-review', version)
const test = config.get('test') || 'ride',
  base = location.pathname.includes('before')
const data = JSON.parse(frames)
const index = test === 'night' ? 17 : test === 'transfer' ? 12 : test === 'sea' || test === 'inbound' ? 13 : 0
const x = data[index],
  moment = x.moment
if (index) j.startLake()
if ((moment.route?.s ?? -1) >= 0) {
  j.startSea()
  j.bDistance = moment.route.s
  if (test === 'inbound') j.dir = -1
}
j.travel = x.d
j.hold = index !== 0
j.seat = !x.e.outdoors
j.landed = x.e.outdoors
j.phase = x.phase
Object.assign(j.eye, { ...x.e, p: j.eye.p.fromArray(x.e.p) })
j.targetYaw = x.e.yaw
j.targetPitch = x.e.pitch
Object.assign(v.calendar, moment.air, { weather: moment.air.rain > 0 ? 4 : 0 })
v.season = moment.season
const backdrop = new Image()
backdrop.src = './public/album/sea' + index + '.webp'
backdrop.style.cssText = 'width:100%;height:100%;display:block;object-fit:cover;pointer-events:none'
$('surface').append(backdrop)
if (config.has('large')) document.documentElement.style.fontSize = '21px'
if (config.has('touch')) {
  const native = window.matchMedia.bind(window)
  window.matchMedia = (s) => (s === '(pointer:coarse)' ? native('all') : native(s))
}
const afterPaint = () =>
  new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())))
function shot(k: number) {
  return new Promise<Blob>(async (resolve, reject) => {
    try {
      const im = new Image()
      im.src = './public/album/sea' + k + '.webp'
      await im.decode()
      const c = document.createElement('canvas')
      c.width = im.width
      c.height = im.height
      c.getContext('2d')!.drawImage(im, 0, 0)
      c.toBlob((b) => (b ? resolve(b) : reject(Error('canvas'))))
    } catch (e) {
      reject(e)
    }
  })
}
async function setup() {
  await backdrop.decode()
  if (test === 'photos') {
    if (!(await operation('readonly', (s) => s.count()))) {
      for (const [i, place] of [
        [2, '富士見'],
        [5, '雨中参道'],
        [13, '汐見海岸'],
        [10, '水鏡湖'],
        [16, '汐見街道'],
        [17, '夜雨渔港'],
      ] as const)
        await addPhoto(await shot(i), {
          place,
          line: i >= 13 ? '潮風線' : '青楓線',
          mm: data[i].moment.photo.mm,
          time: new Date(data[i].moment.air.hour * 3600000).toISOString().slice(11, 16),
          season: '夏 · 青枫',
          sky: data[i].moment.air.rain > 0 ? '雨' : '晴',
        })
    }
  }
  if (test === 'blocked')
    indexedDB.open = () => {
      throw new DOMException('Storage denied', 'QuotaExceededError')
    }
  controls()
  bindings()
  ready()
  awake()
  refresh(0, false)
  cameraAction.save = async (quick) => printOne(await shot(index), where(v), '原片回放.png', quick)
  const open = () => $('guide').click()
  const close = () => ($('menu') as HTMLDialogElement).close()
  if (test === 'photo') $('takeBtn')?.click()
  if (test === 'photo' && base) {
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'p', code: 'KeyP' }))
  }
  if (test === 'transfer') j.onMessage('map')
  if (['home', 'night', 'photos', 'sea', 'inbound', 'blocked', 'demo', 'check'].includes(test)) open()
  if (test === 'photos')
    document
      .querySelectorAll<HTMLButtonElement>('#info button,#pages .entry,#pages [data-page=photos]')
      .forEach((b) => {
        if (b.textContent?.startsWith('旅行相册') || b.dataset.page === 'photos') b.click()
      })
  if (test === 'passage') {
    const report: string[] = []
    const tap = (selector: string) => document.querySelector<HTMLButtonElement>(selector)!.click()
    const check = (name: string, ok: boolean) => {
      if (!ok) throw Error(name)
      report.push(name)
    }
    const box = (name: string) => document.querySelector(name)!.getBoundingClientRect()
    j.startSea()
    j.bDistance = 721
    open()
    await backdrop.decode()
    await document.fonts.ready
    await new Promise<void>((r) => setTimeout(r, 600))
    check('去程', document.querySelector('.toLine')!.textContent!.includes('汐見散步指南'))
    check('收起', $('resume').textContent === '收起手记')
    if (innerWidth <= 700) {
      for (const id of ['.mPlay', '.mSound']) {
        const { width: w, height: h } = box(id)
        check(id + ' ' + Math.round(w) + '×' + Math.round(h), w >= 43.9 && h >= 43.9)
      }
      tap('.volumeHandle')
      await afterPaint()
      const range = box('.mRange')
      check('滑杆 ' + Math.round(range.width), range.width >= 139)
      tap('.volumeHandle')
    }
    tap('.toLine')
    check('散步指引', $('heading').textContent === '汐見散步指南')
    tap('.stroll button')
    check('二层换乘', $('heading').textContent === '站内指引')
    tap('#upPage')
    tap('#upPage')
    j.dir = -1
    refresh(0.04, false)
    check('回程', document.querySelector('.toLine')!.textContent!.includes('换乘青楓線'))
    tap('#tune')
    tap('#unmanned')
    check('自助', j.unmanned && j.cabinGuest === 0)
    tap('#rider')
    check('同行单选', j.rider && !j.quiet && !j.unmanned)
    tap('#solo')
    tap('#upPage')
    tap('#resume')
    check('关门独立', j.phase === 'cruise')
    // Same path as a video or season swap, using two real project prints here.
    holdScene(800)
    backdrop.src = './public/album/sea13.webp'
    await backdrop.decode()
    revealScene()
    await afterPaint()
    const layer = document.querySelector('canvas.afterimage')
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      check('叠化层', !!layer)
      await new Promise<void>((r) => setTimeout(r, 358))
      const alpha = Number(getComputedStyle(layer!).opacity)
      check('中途 ' + alpha.toFixed(2), alpha > 0 && alpha < 1)
      await new Promise<void>((r) => setTimeout(r, 570))
      check('释放', !layer?.isConnected)
    }
    document.body.textContent = 'OK ' + report.join(' / ')
    return
  }
  if (test === 'timing') {
    const times: number[] = [],
      spans: number[][] = [[], []]
    for (let i = 0; i < 8; i++) {
      let start = performance.now()
      open()
      await afterPaint()
      times.push(performance.now() - start)
      close()
      await afterPaint()
    }
    for (let s = 0; s < 2; s++) {
      if (s) {
        open()
        await afterPaint()
      }
      const a = spans[s]
      for (let i = 0; i < 40; i++) {
        const t = performance.now()
        refresh(0.016, !s)
        await new Promise(requestAnimationFrame)
        a.push(performance.now() - t)
      }
    }
    close()
    await afterPaint()
    const stat = (a: number[]) =>
      a
        .slice(2)
        .sort((x, y) => x - y)
        .filter((_, i) => i === Math.floor((a.length - 2) / 2) || i === Math.floor((a.length - 2) * 0.95))
        .map((x) => +x.toFixed(2))
    document.body.textContent = JSON.stringify({ open: stat(times), frames: spans.map(stat) })
  }
  if (test === 'touchTest') {
    const check = (test: string, ok: boolean) => {
      if (!ok) throw Error(test)
    }
    const pad = $('surface'),
      stick = $('stick')
    const down = (e: HTMLElement, x: number, y: number, type = 'pointerdown') =>
      e.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          pointerId: 969,
          pointerType: 'touch',
          button: 0,
          clientX: x,
          clientY: y,
        }),
      )
    let pointer: number | undefined
    for (const el of [stick, pad, $('menu')]) {
      el.setPointerCapture = (id) => {
        pointer = id
      }
      el.releasePointerCapture = () => {
        pointer = undefined
      }
      el.hasPointerCapture = (id) => id === pointer
    }
    $('use').click()
    refresh(1.3, true)
    check('stand', !j.seat && !stick.hidden)
    const box = stick.getBoundingClientRect(),
      p = j.eye.p.clone()
    down(stick, box.left + box.width / 2, box.top)
    refresh(0.47, true)
    check('walk', p.distanceTo(j.eye.p) > 0.18)
    down(stick, 0, 0, 'lostpointercapture')
    const oldYaw = j.eye.yaw
    down(pad, 120, 230)
    down(pad, 210, 213, 'pointermove')
    down(pad, 210, 213, 'pointerup')
    check('swipe', Math.abs(j.eye.yaw - oldYaw) > 0.01 && !document.pointerLockElement)
    open()
    const start = j.eye.p.clone()
    refresh(0.5, true)
    check('idle in menu', start.distanceTo(j.eye.p) === 0)
    const panelYaw = j.eye.yaw
    const guide = $('menu') as HTMLDialogElement
    down(guide, 92, 130)
    down(guide, 212, 139, 'pointermove')
    down(guide, 212, 139, 'pointerup')
    check('turn outside guide', guide.open && Math.abs(j.eye.yaw - panelYaw) > 0.01)
    down(guide, 90, 120)
    down(guide, 90, 120, 'pointerup')
    check('dismiss on tap', !guide.open && !state.menu)
    document.body.textContent = 'OK touch stand joystick swipe menu pan tap'
  }
  if (test === 'check') {
    const passed: string[] = []
    const check = (tag: string, value: boolean) => {
      if (!value) throw Error(tag)
      passed.push(tag)
    }
    const b = (s: string) => document.querySelector<HTMLButtonElement>(s)!.click()
    const menu = $('menu') as HTMLDialogElement
    for (let i = 0; i < 10; i++) {
      b('.glassHome .way,.home .reserve')
      check('hold' + i, j.hold === !(i % 2))
      b('#dismiss')
      open()
    }
    check('menu', menu.open && !j.hold)
    if (document.querySelector('.glassHome')) {
      const start = j.travel,
        here = j.eye.p.clone()
      refresh(1, !frozen())
      check('live guide', j.travel > start && here.distanceTo(j.eye.p) < 0.001)
      b('#tripMix .mPlay')
      const paused = j.travel
      refresh(1, state.play && !frozen())
      check('guide pause', j.travel === paused)
      b('#tripMix .mPlay')
      b('#tune')
      b('#drift')
      check('disable drift', $('scene').classList.contains('still'))
      b('#drift')
      check(
        'restore drift',
        !$('scene').classList.contains('still') || matchMedia('(prefers-reduced-motion: reduce)').matches,
      )
      b('#prefs [data-stock=indigo]')
      b('#upPage')
      check('classic', !!document.querySelector('.ticket .reserve'))
      b('#tune')
      b('#prefs [data-stock=glass]')
      b('#upPage')
      check('glass', !!document.querySelector('.glassHome .way'))
    }
    b('[data-page=sky]')
    b('[data-sky="4"]')
    b('#upPage')
    check('cancel', v.season === 0 && v.calendar.hour === 15)
    b('[data-page=sky]')
    b('[data-sky="4"]')
    b('#resume')
    check('applied', v.season === 3 && v.calendar.hour === 22.5)
    b('[data-page=map]')
    b('.routeMap .reserve')
    b('#upPage')
    check(
      'shared',
      j.hold &&
        document.querySelector('.glassHome .way,.home .reserve')?.getAttribute('aria-checked') === 'true',
    )
    b('#resume')
    for (const n of [1, 2, 3, 0]) {
      b('#position')
      b('#options button:nth-child(' + (n + 1) + ')')
      refresh(1.25, true)
      check('view ' + n, j.view === n)
    }
    const before = j.eye.yaw
    b('#takeBtn')
    j.aim(0.5, 0)
    b('#closeCamera')
    check('camera', j.eye.yaw === before && !v.photo)
    b('#play')
    open()
    b('#resume')
    check('paused', !state.play)
    b('#play')
    open()
    b('[data-page=records]')
    const prev = window.confirm
    window.confirm = () => true
    const restore = document.querySelector<HTMLButtonElement>('.records section:nth-child(2) button')
    restore?.click()
    window.confirm = prev
    check('restore', j.outside && j.coastEnd && j.docked)
    await afterPaint()
    document.body.textContent = 'OK ' + passed.join(' ')
  }
  await afterPaint()
  await document.fonts.ready
  await Promise.all([...document.images].map((im) => im.decode().catch(() => {})))
  const body = document.querySelector<HTMLElement>('#pages > div:not([hidden])')
  document.title =
    'Ready ' +
    test +
    ' ' +
    (body
      ? [body.offsetWidth, body.scrollWidth, body.clientWidth, body.scrollHeight, body.clientHeight].join(' ')
      : '')
  if (config.has('live')) {
    let last = performance.now()
    const f = (t: number) => {
      refresh(Math.max(0, Math.min((t - last) / 1000, 0.1)), !frozen() && state.play)
      last = t
      requestAnimationFrame(f)
    }
    requestAnimationFrame(f)
  }
}
setup().catch((e) => {
  document.body.textContent = 'QA failure ' + e.stack
  document.title = 'Failed'
})
