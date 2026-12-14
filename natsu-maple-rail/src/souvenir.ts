// NMR16 is a short, checksummed UTF-8 manifest followed by unmodified image
// bytes. No base64 copies in a save slot. The original v1 album stays readable.
import { operation, type Card, thumbnail } from './journal'
import { key, leaves, photosOf, type Leaf } from './leaves'
type Info = Omit<Card, 'blob' | 'thumb'> & { hash: string; length: number; type: string }
async function digest(data: Blob) {
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', await data.arrayBuffer())))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}
export const original = (id: number) => operation<Card | undefined>('readonly', (s) => s.get(id))
export async function pack(p: Leaf) {
  const all = leaves()
    .filter((l) => l.id !== p.id)
    .concat([p])
  const data: Info[] = [],
    images: Blob[] = []
  for (const id of new Set(all.flatMap(photosOf))) {
    const item = await original(id)
    if (!item) continue
    const { thumb, blob, ...rest } = item
    data.push({ ...rest, type: blob.type, hash: await digest(blob), length: blob.size })
    images.push(blob)
  }
  const meta = new Blob([JSON.stringify({ pages: all, images: data })])
  return new Blob(
    ['NMR16 ' + String(meta.size).padStart(10, '0') + ' ' + (await digest(meta)) + '\n', meta, ...images],
    { type: 'application/octet-stream' },
  )
}
function check(ok: unknown): asserts ok {
  if (!ok) throw Error('备份不完整或格式不兼容。未改动现有资料。')
}
function validate(p: Leaf) {
  const id = (q: string) => typeof q === 'string' && /^[0-9a-z-]{6,80}$/i.test(q)
  const moment = (t: Leaf['origin']) =>
    t &&
    Number.isFinite(t.time) &&
    t.time >= 0 &&
    t.time < 1e10 &&
    [0, 1].includes(t.line) &&
    [0, 1, 2, 3].includes(t.season) &&
    [-1, 0, 1, 2].includes(t.stop) &&
    typeof t.sky === 'string' &&
    t.sky.length < 32
  check(
    p &&
      id(p.id) &&
      id(p.trip) &&
      id(p.revision) &&
      typeof p.name === 'string' &&
      p.name.length <= 120 &&
      typeof p.note === 'string' &&
      p.note.length <= 3600 &&
      p.note.split('\n').length <= 120 &&
      moment(p.origin),
  )
  check(
    Array.isArray(p.events) &&
      p.events.every(
        (e) =>
          moment(e) &&
          id(e.id) &&
          ['board', 'alight', 'change', 'inn', 'wake', 'drink', 'photo', 'loop', 'stamp', 'wait'].includes(
            e.kind,
          ) &&
          (e.kind !== 'stamp' || e.stop >= 0) &&
          (!e.detail || (typeof e.detail === 'string' && e.detail.length <= 160)),
      ),
  )
  check(
    Array.isArray(p.hidden) &&
      p.hidden.every(id) &&
      photosOf(p).every((n) => Number.isSafeInteger(n) && n > 0),
  )
}
export async function unpack(b: Blob) {
  const sig = await b.slice(0, 82).text()
  check(/^NMR16 \d{10} [a-f0-9]{64}\n$/.test(sig))
  let off = 82 + Number(sig.slice(6, 16))
  check(off < 16777216 && off <= b.size)
  const meta = b.slice(82, off)
  check((await digest(meta)) === sig.slice(17, 81))
  const { pages, images }: { pages: Leaf[]; images: Info[] } = JSON.parse(await meta.text())
  check(Array.isArray(pages) && Array.isArray(images))
  pages.forEach(validate)
  const used = new Set(pages.flatMap(photosOf))
  const remap = new Map<number, number>(),
    add: Card[] = []
  for (const image of images) {
    const { hash, length, type, ...info } = image
    check(
      used.has(info.id) &&
        !remap.has(info.id) &&
        Number.isSafeInteger(length) &&
        length > 0 &&
        length <= 67108864 &&
        ['image/png', 'image/jpeg', 'image/webp'].includes(type) &&
        ['line', 'time', 'sky', 'place', 'season'].every((k) => typeof Reflect.get(info, k) === 'string'),
    )
    const blob = b.slice(off, off + length, type)
    off += length
    check((await digest(blob)) === hash)
    let target = info.id
    for (;;) {
      const existing = await original(target)
      if (!existing && !add.some((c) => c.id === target)) {
        add.push({ ...info, id: target, blob, thumb: await thumbnail(blob) })
        break
      }
      if (existing && (await digest(existing.blob)) === hash) break
      target =
        Number.parseInt(hash.slice(0, 12), 16) +
        (target === info.id ? 0 : target - Number.parseInt(hash.slice(0, 12), 16) + 1)
      while (used.has(target)) target++
    }
    remap.set(info.id, target)
  }
  check(off === b.size)
  for (const p of pages) {
    if (p.cover) p.cover = remap.get(p.cover) || 0
    for (const e of p.events) if (e.photo) e.photo = remap.get(e.photo)
    validate(p)
  }
  const extras: Leaf[] = []
  for (const p of pages) {
    const raw = localStorage.getItem(key(p.id))
    if (raw) {
      if (JSON.parse(raw).revision === p.revision) continue
      p.id = p.revision
      if (localStorage.getItem(key(p.id))) continue
    }
    if (!extras.some((q) => q.id === p.id)) extras.push(p)
  }
  return {
    count: pages.length,
    total: images.length,
    extras: extras.length,
    newPhotos: add.length,
    missing: used.size - images.length,
    apply: async () => {
      // Never replace an existing photograph. If localStorage is full the
      // IndexedDB transaction hasn't started. On abort remove only our inserts.
      const staged = new Map<string, string>()
      try {
        for (const p of extras) {
          if (localStorage.getItem(key(p.id))) continue
          const data = JSON.stringify(p)
          localStorage.setItem(key(p.id), data)
          staged.set(key(p.id), data)
        }
        if (add.length)
          await operation('readwrite', (s) => {
            for (const card of add) s.add(card)
            return s.count()
          })
      } catch {
        for (const [k, text] of staged) if (localStorage.getItem(k) === text) localStorage.removeItem(k)
        throw Error('空间不足或资料已更改。原有页面和相册未覆盖。')
      }
    },
  }
}
