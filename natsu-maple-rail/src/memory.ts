import { Ops } from './timetable'
import { lodging, inLobby } from './coast'
import { benchZ } from './footfall'
import { Journey, cabinFree } from './journey'
import { Visit } from './visit'
import { V } from './track'
import { length, bridgeWay } from './coast'
import { loop, STOP } from './site'
import { LAKE } from './lakeside'
import { face, weatherNames } from './almanac'
import { seasons } from './calendar'

export function where(v: Visit) {
  const j = v.j,
    { x, z } = j.eye.p
  const place =
    j.outside && j.coastEnd && lodging(x, z)
      ? '汐見 · 潮宿'
      : j.outside && j.lakeside && inLobby(x, z)
        ? '水鏡候车室'
        : j.outside
          ? j.coastEnd
            ? z > 98
              ? '汐見渔港'
              : x < -78
                ? '汐見海岸'
                : x < -12
                  ? '汐見街道'
                  : '汐見駅'
            : j.lakeside
              ? z < -12
                ? '换乘站台'
                : z > 18
                  ? '水鏡湖'
                  : '水鏡駅'
              : z > 68
                ? '神社'
                : z > 15
                  ? '青枫林道'
                  : '青楓口駅'
          : j.docked
            ? j.station.name + '駅'
            : j.branch
              ? j.bDistance > 600
                ? '海岸列车'
                : '山口列车'
              : j.travel % loop > 640 && j.travel % loop < 800
                ? '富士見'
                : j.station.name + '方向'
  return {
    line: j.lineName,
    place,
    season: seasons[v.season].label,
    time: face(v.calendar.hour),
    sky: weatherNames[v.calendar.weather],
    mm: v.photo?.mm || 35,
  }
}
export function snapshot(v: Visit) {
  const j = v.j,
    c = v.calendar,
    {
      travel,
      branch,
      bDistance,
      dir,
      nextStop,
      seconds,
      clock,
      phase,
      velocity,
      speed,
      announced,
      hold,
      landed,
      cabinGuest,
      unmanned,
      rider,
      quiet,
      view,
      seat,
    } = j
  const e = j.eye
  return JSON.stringify({
    version: 10,
    leaf: v.diary?.mark,
    life: {
      date: j.date,
      service: j.ops?.save(),
      changing: j.changing,
      suite: j.suite,
      carrying: v.carrying,
      local: v.localBottle,
      announce: v.announce,
    },
    saved: Date.now(),
    title: where(v),
    train: {
      travel,
      branch,
      bDistance,
      dir,
      nextStop,
      seconds,
      clock,
      phase,
      velocity,
      speed,
      announced,
      hold,
      landed,
      cabinGuest,
      unmanned,
      rider,
      quiet,
      view,
      seat,
    },
    eye: {
      p: e.p.toArray(),
      angles: v.photo ? v.lastLook : [e.yaw, e.pitch],
      focal: e.focal,
      rest: j.rest?.toArray(),
      out: j.outside,
      busy: j.busy,
    },
    calendar: { ...c },
    visit: {
      season: v.season,
      item: v.item,
      pending: v.phase === 'dispensing' ? v.item : v.pending,
      waiting: v.waiting || v.phase === 'dispensing',
      fortune: v.fortune,
      drink: v.phase === 'inspect',
    },
  })
}
function check(ok: unknown): asserts ok {
  if (!ok) throw Error('此存档不兼容或内容不完整，已保留原记录。')
}
const within = (n: number, min: number, max: number) => Number.isFinite(n) && n >= min && n <= max
const index = (n: number, max: number) => Number.isInteger(n) && within(n, 0, max)
export function restore(v: Visit, raw: string) {
  check(raw && raw.length < 24000)
  const s = JSON.parse(raw)
  check(s?.version === 10 && s.eye && s.train && s.calendar && s.visit)
  const { train: a, eye: b, calendar: c, visit: f } = s
  const j = new Journey()
  const stop = a.nextStop % loop
  check(within(a.nextStop, STOP, 1e8) && Math.min(Math.abs(stop - STOP), Math.abs(stop - LAKE)) < 0.001)
  check(
    within(a.travel, Math.max(0, a.nextStop - loop), a.nextStop) &&
      within(a.seconds, 0, 1e9) &&
      within(a.clock, 0, 1e9) &&
      within(a.speed, 19.9, 35.1) &&
      within(a.velocity, 0, 35.1),
  )
  check(
    within(a.bDistance, 0, length) &&
      [1, -1].includes(a.dir) &&
      (!a.branch || (Math.abs(a.travel - a.nextStop) < 0.002 && Math.abs(stop - LAKE) < 0.002)),
  )
  check(['brake', 'cruise', 'opening', 'closing', 'settle', 'start', 'dwell'].includes(a.phase))
  check(index(a.view, 3) && within(a.cabinGuest, 0, 1))
  for (let v of [
    a.branch,
    a.quiet,
    a.hold,
    a.landed,
    a.announced,
    a.seat,
    b.out,
    b.busy,
    f.waiting,
    f.drink,
    c.lightning,
    c.quietThunder,
  ])
    check(typeof v === 'boolean')
  check(index(f.season, 3) && index(f.fortune, 3) && index(f.item, 2) && index(f.pending, 2))
  check(
    within(c.hour, 0, 24) && [0, 1, 10, 60].includes(c.rate) && index(c.weather, 7) && within(c.age, 0, 1e9),
  )
  for (const k of ['wet', 'glass', 'cover', 'rain', 'fog', 'snow', 'flash']) check(within(c[k], 0, 1.00001))
  for (const vec of [b.p, ...(b.rest ? [b.rest] : [])])
    check(Array.isArray(vec) && vec.length === 3 && vec.every((q) => within(q, -500, 500)))
  check(
    Array.isArray(b.angles) &&
      within(b.angles[0], -1e8, 1e8) &&
      within(b.angles[1], -1.5, 1.5) &&
      within(b.focal, 10, 103),
  )
  for (const key of [
    'travel',
    'branch',
    'bDistance',
    'dir',
    'nextStop',
    'seconds',
    'clock',
    'phase',
    'velocity',
    'speed',
    'announced',
    'hold',
    'landed',
    'cabinGuest',
    'quiet',
    'view',
    'seat',
  ])
    Reflect.set(j, key, a[key])
  check(a.unmanned === undefined || typeof a.unmanned === 'boolean')
  j.unmanned = a.unmanned === true
  check(a.rider === undefined || typeof a.rider === 'boolean')
  j.quiet = !j.unmanned && a.quiet
  j.rider = !j.unmanned && !j.quiet && a.rider === true
  if (j.cabinGuest === 1 && b.p[0] > 0.5 && Math.abs(b.p[2] - benchZ) < 0.66 && !b.out) j.cabinGuest = 0
  if (s.life) {
    const { service, date, changing, suite, carrying, local } = s.life
    check(
      index(date, 110000) &&
        index(carrying + 1, 3) &&
        [suite.light, suite.screen, suite.door, changing, local].every((n) => typeof n === 'boolean'),
    )
    j.date = date
    j.changing = changing
    j.suite = { door: suite.door, light: suite.light, screen: suite.screen }
    if (service) {
      const o = (j.ops = Ops.resume(service))
      check(Math.floor(o.now / 86400) === date && Math.abs((o.now % 86400) / 3600 - c.hour) < 0.002)
      if (!b.out) j.attach()
      else check(j.docked)
    }
  }
  let note = ''
  if (j.ops) {
    if (b.out) {
      j.hold = true
      j.eye.doors = 1
    }
  } else if (!['brake', 'cruise'].includes(j.phase)) {
    check(
      a.branch
        ? Math.min(a.bDistance, length - a.bDistance) < 0.001
        : Math.abs(a.nextStop - a.travel) < 0.002,
    )
    if (!j.docked) note = '车门操作已暂停，恢复至本站开门等候。'
    j.phase = 'dwell'
    j.velocity = 0
    j.eye.doors = 1
    j.hold = true
    if (note) j.landed = true
  } else check(!b.out)
  j.eye.outdoors = b.out
  j.targetYaw = j.eye.yaw = b.angles[0]
  j.targetPitch = j.eye.pitch = b.angles[1]
  j.eye.focal = b.focal
  j.hour = c.hour
  const p = j.eye.p.fromArray(b.p)
  if (b.rest) j.rest = V().fromArray(b.rest)
  const platform = (x: number, z: number) =>
    j.lakeside && bridgeWay(x, z) ? -0.032 : j.station.walkFloor(x, z)
  if (j.outside) {
    j.landed = true
    const bench = j.station.nearBench(p.x, p.z)
    if (
      j.inDoor ||
      b.busy ||
      !(j.seat
        ? bench &&
          Math.hypot(bench.x - p.x, bench.z - p.z) < 0.04 &&
          j.rest &&
          platform(j.rest.x, j.rest.z) != null
        : platform(p.x, p.z) != null)
    ) {
      const tide = j.lakeside && p.z < -10
      p.set(tide ? -14 : -3.38, 1.608, tide ? -21 : 0)
      j.seat = false
      j.rest = undefined
      note = '已从门区或过渡位置移到本站安全通道。'
    } else if (!j.seat) p.y = platform(p.x, p.z)! + 1.638
    else
      p.y =
        platform(j.rest!.x, j.rest!.z)! +
        (j.coastEnd && lodging(p.x, p.z) ? (p.x > -66 ? 0.55 : 0.925) : 1.185)
  } else if (
    b.busy ||
    j.inDoor ||
    (!j.seat && !cabinFree(p.x, p.z)) ||
    (j.seat &&
      !(j.view === 2 && p.distanceTo(V(0.021, 1.51, -6.71)) < 0.02) &&
      !(Math.abs(p.z) < 5.601 && Math.abs(p.x) < 1.155 && within(p.y, 0.97, 1.62)))
  ) {
    j.seat = false
    p.set(0, 1.638, p.z > 0 ? 4.89 : -4.89)
    note = '已在同一辆列车内的过道恢复。'
  } else if (!j.seat) p.y = 1.638
  if (j.guestAtDoor) {
    j.cabinGuest = 0
    note += '乘客已退回站台。'
  }
  // Do not alter the running visit until validation and safe placement succeed.
  const current = v.j
  j.onCue = current.onCue
  j.onMessage = current.onMessage
  j.onStep = current.onStep
  j.shake = current.shake
  j.viewDuration = current.viewDuration
  v.clearForecast()
  Object.assign(current, j)
  for (const key of Object.keys(v.calendar)) Reflect.set(v.calendar, key, c[key])
  Object.assign(v, {
    announce: s.life?.announce !== false,
    carrying: s.life?.carrying ?? -1,
    localBottle: s.life?.local ?? false,
    bedding: false,
    skip: undefined,
    season: f.season,
    item: f.item,
    waiting: f.waiting,
    pending: f.pending,
    fortune: f.fortune,
    photo: null,
    elapsed: 0,
    spin: 0,
    phase: f.drink ? 'inspect' : f.waiting ? 'ready' : 'free',
  })
  v.snapInterior()
  v.diary?.restore(s.leaf, s.saved)
  return note || '已继续 ' + j.lineName + ' · ' + where(v).place
}
export type Slot = 'auto' | 'manual'
export function writeSlot(storage: Pick<Storage, 'setItem'>, slot: Slot, raw: string) {
  storage.setItem('natsu-maple-rail.natsu.10.' + slot, raw)
}
export const readSlot = (slot: Slot) => localStorage.getItem('natsu-maple-rail.natsu.10.' + slot)
