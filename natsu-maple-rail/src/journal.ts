import { state, $ } from './controls'
import { snapshot, restore, readSlot, writeSlot, where, type Slot } from './memory'
import { Diary } from './leaves'
import { Journey } from './journey'
import { Visit } from './visit'

export type Card = ReturnType<typeof where> & { id: number; blob: Blob; thumb: Blob; favorite: boolean }
const slots: Slot[] = ['auto', 'manual']
const name = (slot: Slot) => (slot === 'auto' ? '自动记录' : '手动存档')
const rejection = '浏览器未能写入，请允许网站存储或释放空间后重试。'
export function download(b: Blob, name: string) {
  const link = document.createElement('a')
  const url = URL.createObjectURL(b)
  link.href = url
  link.download = name
  document.body.append(link)
  try {
    link.click()
  } finally {
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 60000)
  }
}
export function operation<T>(mode: IDBTransactionMode, action: (s: IDBObjectStore) => IDBRequest<T>) {
  return new Promise<T>((resolve, reject) => {
    const request = indexedDB.open(
      new URLSearchParams(location.search).get('mode') === 'book'
        ? 'natsu-maple-rail.natsu-samples'
        : 'natsu-maple-rail.natsu-album',
      1,
    )
    const fail = () => reject(Error(rejection))
    request.onblocked = request.onerror = fail
    request.onupgradeneeded = () => request.result.createObjectStore('prints', { keyPath: 'id' })
    request.onsuccess = () => {
      const db = request.result
      try {
        const tx = db.transaction('prints', mode)
        const q = action(tx.objectStore('prints'))
        tx.oncomplete = () => resolve(q.result)
        tx.onabort = tx.onerror = fail
      } catch {
        fail()
      } finally {
        db.close()
      }
    }
  })
}
export async function thumbnail(blob: Blob) {
  const b = await createImageBitmap(blob)
  const el = document.createElement('canvas')
  const k = Math.min(1, 360 / Math.max(b.width, b.height))
  el.width = Math.max(1, Math.round(k * b.width))
  el.height = Math.max(1, Math.round(k * b.height))
  el.getContext('2d')!.drawImage(b, 0, 0, el.width, el.height)
  b.close()
  const thumb = await new Promise<Blob>((yes, no) => el.toBlob((b) => (b ? yes(b) : no()), 'image/jpeg', 0.8))
  return thumb
}
// Use bounded, ascending requests in one readonly transaction. IDB v1
// keeps originals and thumbnails together. Retain only thumbnails for the grid.
export async function indexPhotos() {
  const rows: Card[] = []
  await operation('readonly', (s) => {
    const read = (after?: number) => {
      const q = s.getAll(after === undefined ? undefined : IDBKeyRange.lowerBound(after, true), 48)
      q.onsuccess = () => {
        for (const item of q.result as Card[]) rows.push({ ...item, blob: item.thumb || item.blob })
        if (q.result.length === 48) read(rows.at(-1)!.id)
      }
      return q
    }
    return read()
  })
  return rows.reverse()
}
export async function addPhoto(blob: Blob, place: ReturnType<typeof where>) {
  const thumb = await thumbnail(blob)
  const card: Card = { ...place, id: Date.now(), favorite: false, thumb, blob }
  return operation('readwrite', (s) => s.add(card))
}
export const detail = (card: Card) =>
  [card.place, card.line, card.season?.[0], card.time, card.sky, card.mm ? card.mm + ' mm' : '']
    .filter(Boolean)
    .join(' · ')
const btn = (p: HTMLElement, text: string, fn: () => void) => {
  const b = document.createElement('button')
  b.textContent = text
  b.type = 'button'
  b.onclick = fn
  p.append(b)
  return b
}
export function album() {
  const urls: string[] = []
  const release = () => {
    for (const url of urls.splice(0)) URL.revokeObjectURL(url)
  }
  const img = (p: HTMLElement, b: Blob, alt: string) => {
    const url = URL.createObjectURL(b),
      im = new Image()
    im.src = url
    im.alt = alt
    urls.push(url)
    p.append(im)
  }
  const page = $('album') as HTMLDialogElement
  let filter = '全部',
    generation = 0
  const set = () => {
    release()
    page.replaceChildren()
    const label = document.createElement('small')
    label.textContent = '旅の記憶　／　本机相册'
    page.append(label)
    const close = btn(page, '返回手记', () => page.close())
    close.className = 'exitAlbum'
  }
  function error() {
    set()
    const p = document.createElement('p')
    p.textContent = rejection + ' 摄影时可直接下载 PNG。'
    page.append(p)
    btn(page, '重试', gallery)
  }
  async function gallery() {
    if (!page.open) page.showModal()
    set()
    const id = ++generation
    let cards: Card[]
    try {
      cards = (await operation<Card[]>('readonly', (s) => s.getAll())).reverse()
    } catch {
      return error()
    }
    if (id !== generation || !page.open) return
    const title = document.createElement('h2')
    title.textContent = '旅行相册　' + cards.length
    page.append(title)
    const select = document.createElement('select')
    select.setAttribute('aria-label', '筛选相册')
    const options = new Set(['全部', '收藏', ...cards.flatMap((c) => [c.line, c.place, c.season, c.sky])])
    if (!options.has(filter)) filter = '全部'
    for (const item of options) select.add(new Option(item, item))
    select.value = filter
    select.onchange = () => {
      filter = select.value
      gallery()
    }
    page.append(select)
    const grid = document.createElement('div')
    grid.id = 'prints'
    page.append(grid)
    for (const card of cards) {
      if (
        !['全部', card.favorite ? '收藏' : '', card.line, card.place, card.season, card.sky].includes(filter)
      )
        continue
      const tag = btn(grid, '', () => show(card))
      img(tag, card.thumb, card.place)
      const c = document.createElement('span')
      c.textContent = (card.favorite ? '★ ' : '') + card.place + '　' + card.time
      tag.append(c)
    }
    const p = document.createElement('p')
    p.textContent = cards.length
      ? '仅在这台设备的当前浏览器中。请及时导出留念。'
      : '按 P 打开取景器，选择「存相册」留下第一张照片。'
    page.append(p)
    page.scrollTop = 0
  }
  function show(card: Card) {
    set()
    const wrap = document.createElement('div')
    wrap.id = 'printLarge'
    page.append(wrap)
    img(wrap, card.blob, detail(card))
    const p = document.createElement('p')
    p.textContent = detail(card)
    page.append(p)
    btn(page, '所有照片', gallery)
    btn(page, card.favorite ? '取消收藏' : '收藏', async () => {
      try {
        const value = { ...card, favorite: !card.favorite }
        await operation('readwrite', (s) => s.put(value))
        show(value)
      } catch {
        error()
      }
    })
    btn(page, '导出 PNG', () => download(card.blob, card.place + '-' + card.id + '.png'))
    btn(page, '删除', async () => {
      if (!confirm('确定从本机相册删除这张照片？')) return
      try {
        await operation('readwrite', (s) => s.delete(card.id))
        gallery()
      } catch {
        error()
      }
    })
  }
  page.onclose = () => {
    generation++
    page.replaceChildren()
    release()
  }
  return gallery
}

// Keep the 10.0 keys, wire format, and explicit opt-in to overwrite a previous trip.
import { holdScene, nextTrip, cancelBlend } from './passage'
export function records(v: Visit, notice: (message: string) => void, done: () => void) {
  const j = v.j
  if (j.mode !== 'preview' && !state.film) v.diary = new Diary(v)
  const speed = $('cutDuration') as HTMLSelectElement
  speed.onchange = () => (j.viewDuration = Number(speed.value))
  function syncPeople() {
    const id = j.company
    ;($(id) as HTMLInputElement).checked = true
    $('companyNote').hidden = id !== 'rider'
    $('companyNote').textContent =
      j.cabinGuest > 0 ? '乘客将在水鏡下车。' : '下次在青楓口开门时，前门和空座有余地，乘客才会上车。'
  }
  syncPeople()
  $('company').onchange = (event) => {
    const el = event.target as HTMLInputElement
    if (el.name !== 'companion' || !el.checked) return
    j.company = el.id
    syncPeople()
    state.version++
  }
  const panel = document.createElement('div')
  panel.className = 'records'
  panel.innerHTML =
    '<p>仅保存在此浏览器。清除网站数据前，请导出存档与照片。</p><div></div><p role="status"></p>'
  const group = panel.querySelector('div')!,
    status = panel.lastElementChild as HTMLElement
  let safe = false,
    alerted = false
  try {
    safe = !readSlot('auto') || sessionStorage.getItem('natsu-maple-rail.natsu.restart') === '1'
    sessionStorage.removeItem('natsu-maple-rail.natsu.restart')
  } catch {}
  const active = () => j.mode !== 'preview' && !state.film && $('loading').classList.contains('ready')
  const write = (slot: Slot) => {
    if (!active()) return
    try {
      writeSlot(localStorage, slot, snapshot(v))
      alerted = false
      if (slot === 'manual') {
        update()
        status.textContent = '已保存手动存档。'
      }
    } catch {
      status.textContent = rejection + '也可导出当前进度。'
      if (!alerted && !state.menu) {
        notice('无法自动保存，可在手记中导出进度')
        alerted = true
      }
    }
  }
  const auto = () => {
    if (safe && !j.busy && j.seconds > 2 && !state.menu) write('auto')
  }
  setInterval(auto, 16000)
  window.addEventListener('pagehide', auto)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) auto()
  })
  const load = (raw: string) => {
    try {
      restore(new Visit(new Journey()), raw)
      if (
        !panel.isConnected ||
        panel.hidden ||
        !confirm('用这份记录替换当前旅程？之后将更新自动进度，手动档和相册会保留。')
      )
        return
      holdScene(940)
      const notes = restore(v, raw)
      state.speed = j.speed
      state.view = j.view
      safe = true
      state.version++
      syncPeople()
      done()
      notice(notes)
    } catch {
      cancelBlend()
      status.textContent = '文件损坏或版本不兼容。原存档和旅程均已保留。'
    }
  }
  const upload = document.createElement('input')
  upload.type = 'file'
  upload.accept = '.json,application/json'
  upload.onchange = async () => {
    const file = upload.files?.[0]
    upload.value = ''
    try {
      if (file && file.size < 24000) load(await file.text())
      else if (file) status.textContent = '请选择旅行进度 JSON 文件。'
    } catch {
      status.textContent = '读取失败，请重选文件。'
    }
  }
  const exportData = (raw: string, label: string) => {
    try {
      download(new Blob([raw], { type: 'application/json' }), label + '.json')
      status.textContent = '已请求下载。若未出现文件，请允许浏览器下载。'
    } catch {
      status.textContent = '下载受限，请检查浏览器的下载权限。'
    }
  }
  function update() {
    group.replaceChildren()
    for (const slot of slots) {
      const section = document.createElement('section')
      group.append(section)
      section.innerHTML = '<h3>' + name(slot) + '</h3><p></p>'
      const sub = section.querySelector('p')!
      let raw: string | null = null
      try {
        raw = readSlot(slot)
      } catch {
        sub.textContent = '当前浏览器无法读取此存档。'
        continue
      }
      if (raw) {
        const original = raw
        try {
          const { saved, title, version } = JSON.parse(raw)
          sub.textContent =
            version === 10
              ? [title.place, title.time, title.sky, new Date(saved).toLocaleString()]
                  .filter(Boolean)
                  .join(' · ')
              : '旧版记录，保留原件'
        } catch {
          sub.textContent = '无法读取，可先导出原件。'
        }
        btn(section, '恢复', () => load(original))
        btn(section, '导出', () => exportData(original, '青楓線-' + slot))
        btn(section, '删除', () => {
          if (!confirm('删除此浏览器的' + name(slot) + '？此操作无法撤销。')) return
          try {
            if (readSlot(slot) !== original) throw Error()
            localStorage.removeItem('natsu-maple-rail.natsu.10.' + slot)
            if (slot === 'auto') safe = false
            update()
            status.textContent = '已删除' + name(slot) + (slot === 'auto' ? '，本次不再自动记录。' : '。')
          } catch {
            status.textContent = '存档已变化或无法删除，请重新打开存档页。'
          }
        })
      } else sub.textContent = '尚无记录'
      if (slot === 'manual')
        btn(section, '保存当前旅程', () => {
          try {
            if (readSlot('manual') && !confirm('覆盖现有手动存档？旧手动档将无法恢复。')) return
            write('manual')
          } catch {
            status.textContent = rejection
          }
        })
      if (slot === 'auto' && !safe)
        btn(section, '启用自动记录', () => {
          try {
            if (readSlot('auto') && !confirm('从现在起用本次旅程替换原自动进度？')) return
            safe = true
            write('auto')
            update()
          } catch {
            status.textContent = rejection
          }
        })
    }
    group.insertAdjacentHTML('beforeend', '<h3>导入与导出</h3>')
    btn(group, '导入存档', () => upload.click())
    btn(group, '导出当前进度', () => exportData(snapshot(v), '青楓線-旅行进度'))
  }
  $('reset').onclick = () => {
    if (!confirm('从青楓線起点重新出发？将替换自动进度，保留手动存档和照片。')) return
    try {
      writeSlot(localStorage, 'auto', snapshot(new Visit(new Journey())))
      safe = false
    } catch {
      alert(rejection)
      return
    }
    try {
      sessionStorage.setItem('natsu-maple-rail.natsu.restart', '1')
    } catch {}
    nextTrip('./')
  }
  return () => {
    status.textContent = ''
    update()
    return panel
  }
}
export function lastRecord() {
  try {
    const time = Math.max(
      ...slots.map((s) => {
        const r = readSlot(s)
        return r ? +JSON.parse(r).saved || 0 : 0
      }),
    )
    if (!time) return '暂无记录'
    const t = new Date(time)
    return t.getMonth() + 1 + ' 月 ' + t.getDate() + ' 日　' + t.toTimeString().slice(0, 5)
  } catch {
    return '读取受限'
  }
}
