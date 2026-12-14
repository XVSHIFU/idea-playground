import { day } from './timetable'
import { counter, openShop, indoors, lodging, mat, seaSeats, nearest } from './coast'
import { loop } from './frame'
import { MathUtils as M } from 'three'
import { Calendar } from './almanac'
import { Journey } from './journey'
import { proj, run } from './path'
import { viewfinder, type LensSettings, type Moment } from './calendar'
export const drinks = ['六麦 · 冷麦茶', '青空 · 玻璃瓶汽水', '日向 · 柠檬苏打']
export const poems = [
  ['旅の縁は 風にのる', '风把新的相逢带来'],
  ['木陰に 心を休めて', '树荫下，安心歇一会儿'],
  ['ゆっくりと 花ひらく', '花开自有它的时节'],
  ['雲の先に 道は続く', '云的那一头，路还很长'],
]
export type Phase = 'shop' | 'free' | 'choose' | 'dispensing' | 'ready' | 'inspect' | 'sip' | 'bow' | 'paper'
import { stopPads, type Diary } from './leaves'
export class Visit {
  diary?: Diary
  get pad() {
    const j = this.j
    if (!this.diary || !j.outside || j.busy || j.seat || j.home.length) return false
    const [x, z] = stopPads[j.siteId]
    return (
      j.eye.p.x > x &&
      Math.hypot(j.eye.p.x - x, j.eye.p.z - z) < 1.23 &&
      Math.abs(j.eye.p.z - z) < Math.abs(j.eye.p.z - j.station.timetable.z)
    )
  }
  sealStation() {
    if (!this.pad || this.blocks) return false
    this.diary?.record('stamp')
    this.j.onCue('seal')
    return true
  }
  calendar = new Calendar()
  season = 0
  prepareSeason = (target: number) => {}
  queued?: { season: number; calendar: Calendar; exit: number; ready: boolean }
  private blend?: {
    start: number
    length: number
    from: number
    weights?: number[]
    air: ReturnType<Calendar['frame']>
  }
  announce = true
  carrying = -1
  inspectCarry() {
    if (this.carrying < 0 || this.blocks || this.j.busy) return
    this.item = this.carrying
    this.localBottle = true
    this.enter('inspect', 'pick')
  }
  get sleeping() {
    return this.j.outside && this.j.coastEnd && this.j.seat && Math.abs(this.j.eye.p.x + 64.83) < 0.05
  }
  get now() {
    return this.j.ops?.now ?? this.j.date * day + this.calendar.hour * 3600
  }
  skip?: { start: number; end: number; elapsed: number }
  waitFor(t: number, night = false) {
    const j = this.j
    if (
      !j.outside ||
      (!j.seat && !night) ||
      j.home.length ||
      j.busy ||
      j.inDoor ||
      this.skip ||
      t <= this.now + 0.25 ||
      t > this.now + day * 1.5
    )
      return false
    this.skip = { start: this.now, end: t, elapsed: 0 }
    return true
  }
  private furnishing = { door: 0, screen: 0, light: 1, shop: 0, cool: 0, inside: false }
  snapInterior() {
    this.furnishing = {
      door: +this.j.suite.door,
      screen: +this.j.suite.screen,
      light: +this.j.suite.light,
      shop: 0,
      cool: 0,
      inside: false,
    }
  }
  get canWait() {
    if (this.j.ops) return false
    return !this.j.branch && this.j.mode === 'ride' && this.j.travel % loop < 519 && !this.j.outside
  }
  clearForecast() {
    this.queued = undefined
    this.blend = undefined
    this.prepareSeason(-1)
  }
  cancelQueued() {
    this.queued = undefined
    this.prepareSeason(-1)
  }
  setWeather(season: number, a: Calendar, defer = false) {
    if (this.j.ops) {
      a.hour = this.j.hour
      a.rate = this.calendar.rate
      defer = false
    }
    const prior = this.frame()
    this.cancelQueued()
    if (defer && this.canWait && this.season !== season) {
      this.queued = { season, calendar: a, exit: this.j.travel - (this.j.travel % loop) + 576, ready: false }
      try {
        this.prepareSeason(season)
        this.queued.ready = true
      } catch {
        this.clearForecast()
        return false
      }
      return true
    }
    this.prepareSeason(season)
    // A second choice can land halfway through a previous fade. Flatten
    // the four visible shares; never build a chain of past forecasts.
    const interrupted = prior.blend
    const weights =
      interrupted &&
      [0, 1, 2, 3].map((i) =>
        M.lerp(
          interrupted.weights?.[i] ?? Number(interrupted.from === i),
          Number(this.season === i),
          interrupted.mix,
        ),
      )
    this.blend = {
      weights,
      start: this.j.seconds,
      length: this.j.velocity > 0.5 ? 3.6 : 2.45,
      from: this.season,
      air: prior.air!,
    }
    this.season = season
    Object.assign(this.calendar, a)
    this.j.hour = this.calendar.hour
    return true
  }
  updateForecast() {
    const q = this.queued
    if (q) {
      const toExit = q.exit - this.j.travel
      if (this.j.branch || this.j.mode !== 'ride' || toExit <= 8) {
        this.clearForecast()
        return
      }
      if (q.ready && toExit <= 36) {
        this.blend = {
          start: this.j.seconds,
          length: Math.min(2.5, (toExit - 6) / 10),
          from: this.season,
          air: this.calendar.frame(this.season),
        }
        this.season = q.season
        Object.assign(this.calendar, q.calendar)
        this.queued = undefined
      }
    }
    if (this.blend && this.j.seconds - this.blend.start >= this.blend.length) this.blend = undefined
  }
  phase: Phase = 'free'
  elapsed = 0
  item = 0
  spin = 0
  fortune = 0
  photo: LensSettings | null = null
  lastLook = [0, 0]
  constructor(public j: Journey) {}
  get blocks() {
    return !!this.skip || !!this.photo || !['free', 'ready', 'dispensing'].includes(this.phase)
  }
  get near() {
    const j = this.j
    if (j.lakeside || !j.outside || j.busy || j.seat || j.home.length) return ''
    const { x, z } = j.eye.p
    if (j.coastEnd) {
      if (Math.hypot(x + 67, z - 67.5) < 1.72 && Math.abs(z - 67.5) > 0.33) return 'door'
      if (lodging(x, z)) {
        const items = [
          ['screen', -70.85, 73.39],
          ['window', -69.95, 74.8],
          ['lamp', -65.95, 77.32],
          ['bed', -64.83, 76.35],
        ] as const
        return (
          items
            .map(([name, u, w]) => ({ name, d: Math.hypot(x - u, z - w) }))
            .filter((a) => a.d < (a.name === 'bed' ? 1.58 : 1.44))
            .sort((a, b) => a.d - b.d)[0]?.name || ''
        )
      }
      if (indoors(x, z) && Math.hypot(x + 33.62, z + 6.89) < 1.62) return 'fridge'
      return counter(x, z) ? 'shop' : ''
    }
    if (Math.hypot(x + 5.071, z - 3.588) < 1.58) return 'vend'
    const { u, d } = proj(x, z)
    if (Math.hypot(u - 4.27, d - run - 5.876) < 1.77) return 'slip'
    if (Math.abs(u) < 1.42 && d > run + 4.31 && d < run + 6.08) return 'pray'
    return ''
  }
  get prompt() {
    if (this.photo) return ''
    switch (this.phase) {
      case 'choose':
        return '确认选择'
      case 'inspect':
        return '饮用'
      case 'sip':
      case 'paper':
      case 'bow':
        return ''
    }
    if (this.pad) return '盖站章'
    if (this.near === 'door') return this.j.suite.door ? '合上旅宿门' : '拉开旅宿门'
    if (this.near === 'screen') return this.j.suite.screen ? '合上障子' : '拉开障子'
    if (this.near === 'lamp') return this.j.suite.light ? '熄灭床头灯' : '打开床头灯'
    if (this.near === 'window') return '在窗边坐下'
    if (this.near === 'bed') return '躺下休息'
    if (this.near === 'fridge') return this.carrying >= 0 ? '查看随身饮料' : '打开冷柜'
    if (this.near === 'vend')
      return this.phase === 'ready' ? '取出饮料' : this.phase === 'dispensing' ? '' : '选择饮料'
    if (this.near === 'shop' && this.carrying >= 0) return '查看随身饮料'
    if (this.near === 'shop') return this.j.unmanned ? '自助取用' : '向店主问好'
    if (this.near === 'pray') return '摇铃参拜'
    if (this.near === 'slip') return '抽一张御神签'
    return this.j.prompt
  }
  // An uncollected drink stays at the station, even if the visitor takes a walk.
  waiting = false
  pending = 0
  localBottle = false
  buyBottle(i: number) {
    if (this.phase !== 'shop') return
    this.diary?.record('drink', { detail: drinks[i] })
    this.carrying = i
    this.localBottle = true
    this.item = i
    this.spin = 0
    this.enter('inspect', 'pick')
  }
  private enter(p: Phase, cue = '') {
    this.phase = p
    this.elapsed = 0
    if (this.blocks) this.j.stopInput()
    if (cue) this.j.onCue(cue)
  }
  act() {
    if (this.photo) return
    if (this.phase === 'shop') {
      this.buyBottle(1)
      return
    }
    if (this.phase === 'paper') {
      this.dismiss()
      return
    }
    if (this.phase === 'choose') {
      this.enter('dispensing', 'coin')
      return
    }
    if (this.phase === 'inspect') {
      if (this.localBottle) this.carrying = -1
      this.enter('sip', 'swallow')
      return
    }
    if (this.blocks) return
    if (this.pad) return this.j.onMessage('stamp')
    const place = this.near
    if (place === 'door' || place === 'screen' || place === 'lamp') {
      const k = place === 'lamp' ? 'light' : place
      this.j.suite[k] = !this.j.suite[k]
      this.j.onCue(place === 'lamp' ? 'pick' : 'slide')
      return
    }
    if (place === 'bed') {
      this.j.act()
      this.bedding = true
      return
    }
    if (place === 'fridge' || place === 'shop') {
      if (this.carrying >= 0) return this.inspectCarry()
      this.enter('shop', 'pick')
      return
    }
    if (this.near === 'vend') {
      if (this.phase === 'ready') {
        this.localBottle = false
        this.diary?.record('drink', { detail: drinks[this.pending] })
        this.item = this.pending
        this.waiting = false
        this.spin = 0
        this.enter('inspect', 'pick')
      } else if (this.phase === 'free') this.enter('choose')
      return
    }
    if (this.near === 'pray' || this.near === 'slip') {
      if (this.phase === 'dispensing') return
      if (this.near === 'pray') this.enter('bow', 'pray')
      else {
        this.fortune = (this.fortune + 1 + Math.floor(Math.random() * 3)) % 4
        this.enter('paper', 'paper')
      }
      return
    }
    this.j.act()
  }
  dismiss() {
    if (['choose', 'shop', 'paper', 'inspect'].includes(this.phase))
      this.enter(this.waiting ? 'ready' : 'free')
  }
  choose(i: number) {
    if (this.phase === 'choose' && i >= 0 && i < 3) {
      this.item = i
      this.act()
    }
  }
  togglePhoto() {
    if (this.photo) {
      this.photo = null
      this.j.eye.yaw = this.j.targetYaw = this.lastLook[0]
      this.j.eye.pitch = this.j.targetPitch = this.lastLook[1]
    } else if (!this.blocks && !this.j.busy && !this.j.home.length) {
      this.lastLook = [this.j.eye.yaw, this.j.eye.pitch]
      this.j.stopInput()
      this.photo = viewfinder()
    }
  }
  bedding = false
  step(dt: number) {
    const j = this.j,
      f = this.furnishing,
      p = j.eye.p
    if (this.bedding && !j.busy) {
      this.bedding = false
      if (this.sleeping) j.onMessage('sleep')
    }
    if (this.skip) {
      const k = this.skip,
        t = M.smoothstep((k.elapsed += dt), 0, 3.7),
        dest = M.lerp(k.start, k.end, t)
      if (this.calendar.weather === 7) this.calendar.age += Math.max(0, dest - this.now)
      j.ops?.seek(dest)
      j.date = Math.floor(dest / day)
      this.calendar.hour = j.hour = (dest % day) / 3600
      if (t >= 1) {
        this.skip = undefined
        if (this.sleeping) this.diary?.record('wake')
        else if (k.end - k.start >= 60)
          this.diary?.record('wait', { detail: String(Math.floor((k.end - k.start) / 60)) })
      }
    }
    const here = j.coastEnd && j.outside
    const inside = here && indoors(p.x, p.z)
    if (inside !== f.inside && here) j.onCue('shopBell')
    f.inside = inside
    const near = here && Math.abs(p.x + 30) < 1.91 && p.z > -6.05 && p.z < -2.39
    for (const k of ['door', 'screen', 'light', 'shop', 'cool'] as const) {
      const to =
        k === 'shop'
          ? near && (openShop(this.calendar.hour) || inside)
          : k === 'cool'
            ? this.phase === 'shop' && this.near === 'fridge'
            : j.suite[k]
      f[k] = M.lerp(f[k], Number(to), 1 - Math.exp(-dt * 6))
    }
    if (this.j.ops) this.calendar.hour = this.j.hour
    else if (this.j.hour > 23 && this.calendar.hour < 1 && this.calendar.rate) this.j.date++
    this.diary?.step()
    this.updateForecast()
    if (this.phase === 'free') return
    this.elapsed += dt
    if (this.phase === 'dispensing' && this.elapsed >= 1.96) {
      this.pending = this.item
      this.waiting = true
      this.enter('ready')
    }
    if ((this.phase === 'sip' && this.elapsed >= 2.1) || (this.phase === 'bow' && this.elapsed >= 4.12))
      this.enter(this.waiting ? 'ready' : 'free')
  }
  private restedDrink() {
    const j = this.j,
      type = this.carrying
    if (
      type < 0 ||
      !j.outside ||
      !j.coastEnd ||
      !j.seat ||
      j.busy ||
      this.phase === 'inspect' ||
      this.phase === 'sip'
    )
      return
    const { x, z } = j.eye.p
    if (lodging(x, z)) return { type, x: -68.47, y: mat + 0.3685, z: 74.19 }
    const seat = seaSeats.find((b) => Math.hypot(x - b.x, z - b.z) < 0.08)
    if (seat)
      return {
        type,
        x: seat.x - 0.098,
        y: (seat.x > -6 ? -0.032 : nearest(seat.x, seat.z).y) + 0.4605,
        z: seat.z + 0.52,
      }
  }
  frame(): Moment {
    const air = this.calendar.frame(this.season),
      b = this.blend
    const mix = b ? M.smoothstep(this.j.seconds - b.start, 0, b.length) : 1
    if (b)
      for (const key of ['cover', 'fog', 'rain', 'snow', 'glass', 'wet'] as const)
        air[key] = M.lerp(b.air[key], air[key], mix)
    return {
      blend: b ? { from: b.from, mix, weights: b.weights, air: b.air } : undefined,
      suite: { ...this.furnishing },
      drinkRest: this.restedDrink(),
      traffic: this.j.ops?.frame(),
      route: {
        s: this.j.branch ? this.j.bDistance : -1,
        dir: this.j.dir,
        quiet: this.j.quiet,
        rider: this.j.rider,
        unmanned: this.j.unmanned,
        aboard: this.j.cabinGuest,
      },
      season: this.season,
      air,
      item: this.item,
      phase: this.phase,
      time: this.elapsed,
      spin: this.spin,
      ritual: this.waiting ? 1 : 0,
      fortune: this.fortune,
      photo: this.photo ? { ...this.photo } : null,
    }
  }
}
