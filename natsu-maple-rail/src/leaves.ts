import type { Visit } from './visit'
import { day, stationNames, timeText } from './timetable'
import { loop } from './frame'
import { lodging } from './coast'
import { weatherNames } from './almanac'
export const stopPads = [
  [-5.54, -2.18],
  [-5.39, 6.1],
  [-5.56, 2.26],
]
export const lines = ['青楓線', '潮風線']
export const months = ['盛夏', '春日', '深秋', '初冬']
export const uid = () =>
  globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + '-' + Math.random().toString(36).slice(2)
export type Moment = { time: number; season: number; sky: string; line: number; stop: number }
export type Entry = Moment & {
  id: string
  kind: 'board' | 'alight' | 'change' | 'drink' | 'photo' | 'inn' | 'wake' | 'stamp' | 'wait' | 'loop'
  photo?: number
  detail?: string
}
export type Leaf = {
  id: string
  trip: string
  name: string
  note: string
  events: Entry[]
  hidden: string[]
  cover?: number
  favorite: boolean
  sealed: boolean
  origin: Moment
  revision: string
}
export const prefix = 'natsu-maple-rail.leaf16.'
export const key = (id: string) => prefix + id
export function leaves(store: Storage = localStorage) {
  const list: Leaf[] = []
  for (let i = 0; i < store.length; i++) {
    const k = store.key(i)!
    if (k.startsWith(prefix))
      try {
        const p = JSON.parse(store.getItem(k)!)
        if (key(p.id) === k && Array.isArray(p.events)) list.push(p)
      } catch {}
  }
  return list.reverse().sort((a, b) => +b.favorite - +a.favorite)
}
export const photosOf = (p: Leaf) =>
  Array.from(new Set([p.cover, ...p.events.map((e) => e.photo)].filter((n): n is number => !!n)))
export const dayOf = (m: Moment) => 1 + Math.floor(m.time / day)
export const at = (m: Moment) => timeText(Math.floor(m.time), false)
export const dayInk = (m: Moment) => '第 ' + dayOf(m) + ' 天 · ' + months[m.season]
export const visible = (p: Leaf) => p.events.filter((e) => !p.hidden.includes(e.id))
export const chosen = (p: Leaf) =>
  p.cover === 0
    ? undefined
    : p.cover ||
      visible(p)
        .slice()
        .reverse()
        .find((e) => e.photo)?.photo
export function caption(e: Entry) {
  const at = stationNames[e.stop] || '途中'
  switch (e.kind) {
    case 'board':
      return at + '上车 · ' + lines[e.line]
    case 'change':
      return at + '换乘' + lines[e.line]
    case 'alight':
      return at + '下车'
    case 'stamp':
      return '盖下' + at + '駅的站章'
    case 'loop':
      return '青楓線 · 环行一周'
    case 'photo':
      return '拍照 · ' + e.detail
    case 'drink':
      return '取走' + e.detail
    case 'inn':
      return '入住潮の宿'
    case 'wait':
      return '在' + at + '候车 ' + e.detail + ' 分钟'
    case 'wake':
      return '在潮の宿醒来'
  }
}
export function tickets(p: Leaf) {
  const all: { start: Entry; end?: Entry; round?: boolean }[] = []
  for (const e of p.events) {
    if (e.kind === 'board' || e.kind === 'change') all.push({ start: e })
    else if (e.kind === 'alight' || e.kind === 'loop') {
      // A hidden boarding must never attach a later trip to a previous ticket.
      const t = all.at(-1)
      if (t && !t.end && t.start.line === e.line) {
        if (e.kind === 'loop') t.round = !p.hidden.includes(e.id)
        else t.end = e
      }
    }
  }
  return all.filter((t) => !p.hidden.includes(t.start.id) && (!t.end || !p.hidden.includes(t.end.id)))
}
export function route(p: Leaf) {
  const r: string[] = []
  for (const e of visible(p))
    if (['board', 'change', 'alight'].includes(e.kind)) {
      const name = stationNames[e.stop] || '途中上车'
      if (r.at(-1) !== name) r.push(name)
    }
  return r.length > 1
    ? r.join(' → ')
    : r[0]
      ? r[0] + ' · ' + lines[tickets(p)[0]?.start.line ?? p.origin.line]
      : stationNames[p.origin.stop] || lines[p.origin.line]
}
export type Bookmark = { id: string; last: string; distance: number; active: boolean }
export class Diary {
  page: Leaf
  enabled = true
  error = ''
  private outside: boolean
  private inside: boolean
  private previous: number
  private distance = 0
  private stored = ''
  private put: (id: string, p: string) => void
  private get: (id: string) => string | null
  constructor(
    public v: Visit,
    store?: Pick<Storage, 'getItem' | 'setItem'>,
  ) {
    this.put = (k, t) => (store || localStorage).setItem(k, t)
    this.get = (k) => (store || localStorage).getItem(k)
    this.page = this.fresh()
    this.outside = v.j.outside
    this.previous = v.j.travel
    this.inside = this.inn()
    try {
      this.enabled = this.get('natsu-maple-rail.auto16') !== 'off'
    } catch {}
  }
  private fresh(): Leaf {
    const id = uid()
    return {
      id,
      trip: id,
      name: '这一趟',
      note: '',
      events: [],
      hidden: [],
      favorite: false,
      sealed: false,
      origin: this.now(),
      revision: uid(),
    }
  }
  now(): Moment {
    const v = this.v,
      j = v.j
    return {
      season: v.season,
      line: j.line,
      time: v.now,
      sky: weatherNames[v.calendar.actual(v.season)],
      stop: j.outside || j.docked ? j.siteId : -1,
    }
  }
  get mark(): Bookmark {
    if (!this.stored && this.page.events.length) this.save()
    return {
      id: this.page.id,
      last: this.page.events.at(-1)?.id || '',
      distance: this.distance,
      active: this.enabled,
    }
  }
  restore(m?: Bookmark, legacyTime?: number) {
    const j = this.v.j
    this.outside = j.outside
    this.inside = this.inn()
    this.previous = j.travel
    this.distance = 0
    this.stored = ''
    this.page = this.fresh()
    if (!m && Number.isSafeInteger(legacyTime)) {
      const id = 'legacy-' + legacyTime + '-' + Math.floor(this.v.now) + '-' + Math.floor(j.travel)
      this.page.id = this.page.trip = id
      m = { id, active: true, last: j.outside ? '' : id + '-board', distance: 0 }
    }
    if (m && typeof m.id === 'string' && /^[a-zA-Z0-9-]{6,80}$/.test(m.id))
      try {
        const p = JSON.parse(this.get(key(m.id)) || 'null') as Leaf | null
        if (p && !p.sealed && (!m.last || p.events.some((e) => e.id === m.last))) {
          this.page = p
          this.stored = p.revision
          this.distance = Number.isFinite(m.distance) ? Math.min(loop, Math.max(0, m.distance)) : 0
          if ((p.events.at(-1)?.id || '') !== m.last) {
            const n = p.events.findIndex((e) => e.id === m.last) + 1
            this.page = { ...this.fresh(), origin: p.origin, events: p.events.slice(0, n) }
            this.stored = ''
          }
        }
      } catch {}
    if (this.enabled && !this.outside && (!m?.active || !this.page.events.length)) {
      if (this.page.id.startsWith('legacy-')) this.record('board', { stop: -1, id: this.page.id + '-board' })
      else this.record('board', { stop: -1 })
    }
  }
  private inn() {
    const j = this.v.j
    return j.outside && j.coastEnd && j.eye.p.z >= 70.44 && lodging(j.eye.p.x, j.eye.p.z)
  }
  save(p = this.page) {
    try {
      if (p === this.page) {
        const raw = this.get(key(p.id))
        if (raw && JSON.parse(raw).revision !== this.stored) {
          p.id = uid()
          p.trip = p.id
        }
      }
      p.revision = uid()
      this.put(key(p.id), JSON.stringify(p))
      if (p === this.page) this.stored = p.revision
      this.error = ''
      return true
    } catch {
      this.error = '尚未写入本机。文字仍在这里，请重试或直接导出。'
      return false
    }
  }
  seal() {
    const frozen = { ...structuredClone(this.page), sealed: true, id: uid() }
    return this.save(frozen) ? frozen : null
  }
  toggle() {
    this.enabled = !this.enabled
    try {
      this.put('natsu-maple-rail.auto16', this.enabled ? 'on' : 'off')
    } catch {
      this.error = '记录设置仅在本次生效。'
    }
    const last = this.page.events
      .slice()
      .reverse()
      .find((e) => ['board', 'change', 'alight'].includes(e.kind))
    if (this.enabled && !this.outside && (!last || last.kind === 'alight' || last.line !== this.v.j.line))
      this.record('board', { stop: -1 })
  }
  record(kind: Entry['kind'], data: Partial<Entry> = {}) {
    if (!this.enabled && kind !== 'stamp') return
    const e: Entry = { id: uid(), kind, ...this.now(), ...data }
    const p = this.page
    if (!p.events.length) p.origin = this.now()
    p.events.push(e)
    if (
      kind === 'stamp' &&
      p.events.filter((a) => a.kind === 'stamp' && a.stop === e.stop && dayOf(a) === dayOf(e)).length > 1
    ) {
      p.events.pop()
      return
    }
    // A visit to the landing page alone should not leave a shelf full of
    // identical in-transit stubs. Persist at the first event/edit or save point.
    if (kind !== 'board' || p.events.length > 1 || e.stop >= 0) this.save()
  }
  // Ctrl+Enter may finish the local download before IndexedDB commits.
  // Refresh an already open reader when the matching original becomes available.
  onPhoto?: () => void
  photo() {
    const when = this.now(),
      trip = this.page,
      auto = this.enabled
    return (photo: number, detail: string) => {
      if (!auto || trip !== this.page) return
      this.record('photo', { ...when, photo, detail })
      this.onPhoto?.()
    }
  }
  step() {
    const j = this.v.j
    if (j.mode === 'preview') return
    const nowInside = this.inn()
    if (this.enabled) {
      if (this.outside !== j.outside) {
        const last = this.page.events
          .slice()
          .reverse()
          .find((e) => e.kind === 'alight')
        const transfer = last?.stop === 1 && j.siteId === 1 && last.line !== j.line
        this.record(j.outside ? 'alight' : transfer ? 'change' : 'board', { stop: j.siteId })
        this.distance = 0
      } else if (!j.outside) {
        if (!this.page.events.length) this.record('board', { stop: -1 })
        if (!j.branch) {
          const d = (j.travel - this.previous + loop) % loop
          if (d < 40) this.distance += d
          if (this.distance >= loop - 0.002) {
            this.record('loop')
            this.distance = 0
          }
        }
      }
      if (
        nowInside &&
        !this.inside &&
        !this.page.events.some((e) => e.kind === 'inn' && dayOf(e) === dayOf(this.now()))
      )
        this.record('inn')
    }
    this.previous = j.travel
    this.outside = j.outside
    this.inside = nowInside
  }
}
