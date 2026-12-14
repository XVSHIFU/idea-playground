import { loop as L } from './site'
import { length } from './coast'
import { LAKE } from './lakeside'
import { STOP } from './site'
import type { Journey } from './journey'

export const day = 86400
export const timeText = (t: number, seconds = true) =>
  new Date(Math.round(t) * 1000).toISOString().slice(11, seconds ? 19 : 16)
export const dated = (now: number, t: number) =>
  (Math.floor(t / day) > Math.floor(now / day) ? '明早 ' : '') + timeText(t)
export const stationNames = ['青楓口', '水鏡', '汐見']
export const direction = (l: number, id: number) =>
  ['① 青楓線', '② 潮風線'][l] + ' · ' + stationNames[id === l ? l + 1 : l] + '行'
const a = 0.86,
  b = 0.976,
  open = 2.99,
  close = 3.51
const smooth = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t))
export type Car = {
  s: number
  v: number
  dir: number
  phase: Journey['phase']
  doors: number
  stop: number
  trip: number
  until: number
}
export type Traffic = { now: number; cars: Car[]; panel: number[] }
type Run = { dep: number; end: number; back: number; id: number }
export type ServiceData = {
  now: number
  speed: number
  zero: number[]
  delay: number[]
  extra: number[]
  cars: Car[]
}
export class Ops {
  cars: Car[] = []
  zero = [0, 0]
  delay = [0, 0]
  extra = [-1, -1]
  travel: number[][] = []
  period: number[] = []
  table: Run[][] = [[], []]
  private prepared = -10
  speed: number
  constructor(
    public now: number,
    speed: number,
  ) {
    this.speed = Math.max(20, Math.min(35, speed))
    const v = this.speed / 3.6
    for (const [i, d] of [
      [LAKE - STOP, L - LAKE + STOP],
      [length, length],
    ].entries()) {
      this.travel.push(d.map((m) => m / v + v * 0.5 * (1 / a + 1 / b)))
      this.period.push(Math.ceil((this.travel[i][0] + this.travel[i][1] + 84) / 10) * 10)
      this.zero[i] = 21600 + 60 * i
    }
  }
  // Align a platform already occupied in free travel. Out-of-hours a remote
  // terminus has one final trip to the depot, never a jump to the origin.
  align(i: number, back: number, departure: number) {
    const start = departure - back * (this.travel[i][0] + 42),
      period = this.period[i]
    this.zero[i] = start + period * Math.round((21600 - start) / period)
    const off = start - Math.floor(this.now / day) * day
    if (back && (off < this.zero[i] - 0.01 || off + this.travel[i][0] + 42 > 79200)) this.extra[i] = departure
    this.prepared = -10
  }
  static resume(d: ServiceData) {
    if (
      !d ||
      ![d.now, d.speed, ...d.zero, ...d.delay, ...d.extra].every(Number.isFinite) ||
      d.now < 0 ||
      d.now > 1e10 ||
      d.speed < 20 ||
      d.speed > 35 ||
      [d.zero, d.delay, d.extra].some((x) => x.length !== 2) ||
      d.zero.some((x) => x < 20000 || x > 23000) ||
      d.delay.some((x) => x < 0 || x > d.now)
    )
      throw Error('服务时间无效')
    const r = new Ops(d.now, d.speed)
    r.zero = d.zero.slice()
    r.delay = d.delay.slice()
    r.extra = d.extra.slice()
    r.seek(r.now)
    return r
  }
  save(): ServiceData {
    return {
      now: this.now,
      speed: this.speed,
      delay: this.delay.slice(),
      zero: this.zero.slice(),
      extra: this.extra.slice(),
      cars: this.cars.slice(),
    }
  }
  build() {
    const epoch = Math.floor(this.now / day)
    if (this.prepared === epoch) return
    this.prepared = epoch
    for (let i = 0; i < 2; i++) {
      const t = (this.table[i] = [] as Run[]),
        [f, g] = this.travel[i],
        z = this.zero[i],
        p = this.period[i]
      for (let d = epoch - 2; d <= epoch + 2; d++) {
        for (let u = z; u + f + 42 <= 79200; u += p) {
          const dep = d * day + u,
            extra = this.extra[i]
          if (extra > 0 && dep < extra + g + 42 && dep + f + 42 + g > extra - 42) continue
          t.push(
            { dep, end: dep + f, back: 0, id: t.length },
            { dep: dep + f + 42, end: dep + f + 42 + g, back: 1, id: t.length + 1 },
          )
        }
      }
      if (this.extra[i] > 0) t.push({ dep: this.extra[i], end: this.extra[i] + g, back: 1, id: -1 })
      t.sort((a, b) => a.dep - b.dep)
    }
  }
  private index(i: number, time: number) {
    const list = this.table[i]
    let l = 0,
      r = list.length
    while (l < r) {
      const m = (l + r) >> 1
      if (list[m].dep <= time - this.delay[i]) l = m + 1
      else r = m
    }
    return Math.max(1, Math.min(list.length - 1, l))
  }
  private at(i: number): Car {
    const k = this.index(i, this.now),
      run = this.table[i][k - 1],
      next = this.table[i][k],
      t = this.now - this.delay[i]
    const left = next.dep - t,
      h = t - run.end,
      u = t - run.dep,
      v = this.speed / 3.6
    let s = 0,
      vel = 0,
      phase: Car['phase'],
      doors = 0
    const back = h < 0 ? run.back : next.back,
      stop = i + (h < 0 ? 1 - back : back)
    if (h < 0) {
      const dist = i ? length : back ? L - LAKE + STOP : LAKE - STOP
      phase = -h < v / b ? 'brake' : 'cruise'
      const d = phase === 'brake' ? dist - b * h * h * 0.5 : u < v / a ? 0.5 * a * u * u : v * (u - v / (2 * a))
      vel = phase === 'brake' ? -b * h : Math.min(v, a * u)
      s = i ? (back ? length - d : d) : (back ? LAKE : STOP) + d
    } else {
      s = i ? length * back : back ? LAKE : STOP
      phase =
        left < 1.13 ? 'start' : left < close ? 'closing' : h < 0.94 ? 'settle' : h < open ? 'opening' : 'dwell'
      doors = smooth((h - 1.35) / 1.64) * smooth((left - 1.13) / 1.68)
    }
    return {
      s,
      v: vel * 3.6,
      dir: i && back ? -1 : 1,
      stop,
      doors: phase === 'dwell' ? 1 : doors,
      phase,
      trip: run.dep,
      until: left,
    }
  }
  seek(t: number) {
    this.now = t
    this.build()
    this.cars = [this.at(0), this.at(1)]
  }
  tick(dt: number, blocked: number) {
    if (blocked >= 0) {
      const car = this.cars[blocked]
      if (car.phase === 'dwell' && car.until <= close + dt + 0.02) this.delay[blocked] += dt
    }
    this.seek(this.now + dt)
  }
  next(i: number, id: number, after = this.now) {
    const list = this.table[i],
      r = [],
      lag = this.delay[i]
    for (let k = this.index(i, after + close); k < list.length && r.length < 2; k++) {
      const u = list[k]
      if (i + u.back !== id) continue
      const arrival = list[k - 1].end + lag,
        departure = u.dep + lag
      r.push({
        arrival,
        departure,
        until: Math.max(0, arrival - this.now),
        end: u.end + lag,
        last: list[k + 2]?.dep - u.dep > 3600,
        first: u.dep - list[k - 2]?.dep > 3600,
      })
    }
    return r
  }
  board(i: number, id: number) {
    const [a, n] = this.next(i, id),
      lag = Math.floor(this.delay[i])
    const now = this.now
    const status =
      a.departure - now > 3000
        ? '已收车'
        : a.until > 60
          ? '约 ' + Math.ceil(a.until / 60) + ' 分钟后到站'
          : a.until > 0
            ? '即将进站'
            : this.cars[i].phase === 'dwell'
              ? '可以上车'
              : '正在开门'
    return {
      name: direction(i, id),
      status: status + (lag ? ' · 晚 ' + lag + ' 秒' : ''),
      pair: [a, n]
        .map((t) => dated(now, t.departure) + (t.last ? ' 末班' : t.first ? ' 首班' : ''))
        .join('　/　'),
      ...a,
    }
  }
  first(i: number, id: number) {
    return this.next(i, id, (Math.floor(this.now / day) + 1) * day)[0]
  }
  limits(i: number, id: number) {
    const date = Math.floor(this.now / day)
    const slots = this.table[i].filter(
      (v) => i + v.back === id && Math.floor((v.dep + this.delay[i]) / day) === date,
    )
    return slots.length
      ? '首班 ' +
          timeText(slots[0].dep + this.delay[i], false) +
          '　末班 ' +
          timeText(slots.at(-1)!.dep + this.delay[i], false)
      : '今日无发车'
  }
  frame(): Traffic {
    return {
      now: this.now,
      cars: this.cars,
      panel: [0, 1, 1, 2].flatMap((id, k) => this.next(Number(k > 1), id).map((a) => a.departure)),
    }
  }
}
