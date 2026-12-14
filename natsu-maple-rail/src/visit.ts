import { counter, openShop } from './coast'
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
export class Visit {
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
  get canWait() {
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
    return !!this.photo || !['free', 'ready', 'dispensing'].includes(this.phase)
  }
  get near() {
    const j = this.j
    if (j.lakeside || !j.outside || j.busy || j.seat || j.home.length) return ''
    const { x, z } = j.eye.p
    if (j.coastEnd) return counter(x, z) && openShop(this.calendar.hour) ? 'shop' : ''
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
    if (this.near === 'vend')
      return this.phase === 'ready' ? '取出饮料' : this.phase === 'dispensing' ? '' : '选择饮料'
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
      this.enter('sip', 'swallow')
      return
    }
    if (this.blocks) return
    if (this.near === 'shop') {
      this.enter('shop', 'pick')
      return
    }
    if (this.near === 'vend') {
      if (this.phase === 'ready') {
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
  step(dt: number) {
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
  frame(): Moment {
    const air = this.calendar.frame(this.season),
      b = this.blend
    const mix = b ? M.smoothstep(this.j.seconds - b.start, 0, b.length) : 1
    if (b)
      for (const key of ['cover', 'fog', 'rain', 'snow', 'glass', 'wet'] as const)
        air[key] = M.lerp(b.air[key], air[key], mix)
    return {
      blend: b ? { from: b.from, mix, weights: b.weights, air: b.air } : undefined,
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
