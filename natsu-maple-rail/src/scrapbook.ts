import {
  chosen,
  dayOf,
  dayInk,
  lines,
  at,
  caption,
  visible,
  leaves,
  route,
  type Leaf,
  type Diary,
} from './leaves'
import { sheets, post, openImage, seal, type PrintOptions } from './press'
import { stationNames } from './timetable'
import { download, indexPhotos } from './journal'
import { pack, unpack, original } from './souvenir'

type Push = (
  title: string,
  body: HTMLElement,
  label: string,
  go: () => void,
  dispose?: () => void,
  extras?: HTMLButtonElement[],
) => void
function el<K extends keyof HTMLElementTagNameMap>(tag: K, parent?: HTMLElement, txt = '', cls = '') {
  const e = document.createElement(tag)
  e.className = cls
  e.textContent = txt
  parent?.append(e)
  return e
}
function act(parent: HTMLElement | undefined, name: string, run: () => void) {
  const e = el('button', parent, name)
  e.type = 'button'
  e.onclick = run
  return e
}
const panel = () => el('div', undefined, '', 'leafPanel')
const bar = (p: HTMLElement) => el('div', p, '', 'leafBar')
function note(p: HTMLElement) {
  const msg = el('p', p, '', 'leafStatus')
  msg.setAttribute('role', 'status')
  return msg
}
function input(
  d: HTMLElement,
  title: string,
  start: string,
  change: (t: string) => void,
  max: number,
  area: true,
): HTMLTextAreaElement
function input(
  d: HTMLElement,
  title: string,
  start: string,
  change: (t: string) => void,
  max?: number,
): HTMLInputElement
function input(
  d: HTMLElement,
  title: string,
  start: string,
  change: (t: string) => void,
  max = 40,
  area = false,
) {
  const l = el('label', d, title)
  const t = area ? el('textarea', l) : el('input', l)
  t.value = start
  t.maxLength = max
  t.oninput = () => {
    if (t.value.length <= max) change(t.value)
  }
  return t
}
function pick(p: HTMLElement, title: string, choices: string[], start: number, fn: (n: number) => void) {
  const s = el('select', el('label', p, title))
  choices.forEach((v, i) => s.add(new Option(v, String(i))))
  s.selectedIndex = start
  s.onchange = () => fn(+s.value)
  return s
}
function showPNG(c: HTMLCanvasElement, title: string, d: HTMLElement, save: boolean) {
  const url = c.toDataURL('image/png')
  const a = el('a', d, '在此查看 · 长按或右键图片另存')
  a.href = url
  a.download = title + '.png'
  const img = el('img', d)
  img.src = url
  img.alt = title
  if (save)
    try {
      a.click()
    } catch {
      a.textContent = '下载受限，请长按或右键图片另存。'
    }
}
export function notebook(mem: Diary, push: Push, back: () => void, close: () => void) {
  const v = mem.v
  function openPNG(canvas: HTMLCanvasElement, title: string) {
    const d = panel()
    push(title, d, '返回', back)
    showPNG(canvas, title, d, true)
  }
  function stamp() {
    if (!v.pad) return
    const id = v.j.siteId,
      m = mem.now()
    const d = panel()
    d.classList.add('stationInk')
    el('small', d, '駅 ス タ ン プ　／　' + dayInk(m))
    d.append(seal(id, dayOf(m)))
    el('p', d, stationNames[id] + '駅　·　' + ['青枫与参道', '山影映湖', '灯塔与渔船'][id])
    const msg = note(d)
    let done = false
    push(
      '站台印记',
      d,
      '盖在这一趟',
      () => {
        if (done) return close()
        if (!v.sealStation()) return
        done = true
        d.classList.add('pressed')
        msg.textContent = mem.error || '已盖在手账里。'
        document.getElementById('resume')!.textContent = '收起手记'
        act(d, '翻开这一趟', () => read(mem.page))
      },
      undefined,
      [act(undefined, '取消', back)],
    )
  }
  function backup() {
    const d = panel(),
      hint = note(d)
    el(
      'p',
      d,
      '备份本机手账、已收好的页面和引用的原片，保留留言、站章和收藏。未选用的相片与游戏进度不在其中。进度请另从「旅行存档」导出。',
    )
    const save = act(d, '打包到本机', async () => {
      save.disabled = true
      try {
        hint.textContent = '正在核对原片…'
        download(await pack(mem.page), '旅行的记忆.nmr')
        hint.textContent = '已请求下载，请确认文件已保存。'
      } catch {
        hint.textContent = '打包或下载失败，原记录仍在。'
      } finally {
        save.disabled = false
      }
    })
    const upload = el('input', d)
    upload.type = 'file'
    upload.accept = '.nmr'
    upload.hidden = true
    const preview = el('section', d)
    act(d, '选择备份，预览后再恢复', () => upload.click())
    upload.onchange = async () => {
      const file = upload.files?.[0]
      if (!file) return
      preview.replaceChildren()
      upload.value = ''
      hint.textContent = '检查照片与文件校验码…'
      try {
        const x = await unpack(file)
        hint.textContent =
          '找到 ' +
          x.count +
          ' 页、' +
          x.total +
          ' 张原片。将新增 ' +
          x.extras +
          ' 页、' +
          x.newPhotos +
          ' 张相片。' +
          (x.missing ? '有 ' + x.missing + ' 张原片在备份前已缺失。' : '') +
          '不会覆盖存档或其他相片。'
        const btn = act(preview, '确认恢复', async () => {
          btn.disabled = true
          try {
            await x.apply()
            hint.textContent = '已核对。可在「往日」里阅读。'
            preview.replaceChildren()
          } catch {
            hint.textContent = '空间不足或资料发生变化，保留了原有记录。'
            btn.disabled = false
          }
        })
      } catch {
        hint.textContent = '无法读取这份备份，请检查文件是否完整。原记录未改动。'
      }
    }
    push('备份旅行', d, '返回', back)
  }
  function album(p: Leaf, select: (id: number) => void) {
    const d = panel(),
      row = bar(d),
      msg = note(d),
      grid = el('section', d, '', 'coverRoll')
    const urls: string[] = []
    let open = true
    push('选择相片', d, '返回', back, () => {
      open = false
      urls.forEach((u) => URL.revokeObjectURL(u))
    })
    if (chosen(p)) act(row, '从这一页移除封面 · 保留原片', () => select(0))
    void indexPhotos()
      .then((cards) => {
        if (!open) return
        let limit = 0
        msg.textContent = cards.length
          ? '选本机相片作为封面。拍摄信息保持原样。'
          : '还没有照片。可以保留线路画卷。'
        function more() {
          for (const card of cards.slice(limit, limit + 18)) {
            const b = act(grid, '', () => select(card.id)),
              im = el('img', b)
            urls.push((im.src = URL.createObjectURL(card.thumb || card.blob)))
            im.loading = 'lazy'
            el('small', b, card.place + '　' + card.time)
          }
          limit += 18
          if (limit < cards.length) {
            const b = act(grid, '继续翻看', () => {
              b.remove()
              more()
            })
          }
        }
        more()
      })
      .catch(() => (msg.textContent = '相册暂时无法读取。'))
  }
  function edit(p: Leaf, refresh: () => void) {
    const d = panel()
    let title = p.name,
      words = p.note
    input(d, '页名', p.name, (s) => (title = s), 28)
    const t = input(d, '写在照片下面', p.note, (s) => (words = s), 3600, true)
    t.rows = 6
    t.placeholder = '在这里写下你想留下的话。'
    const hidden = new Set(p.hidden)
    const fold = el('details', d)
    el('summary', fold, '整理记录 · 隐藏或恢复')
    for (const e of p.events) {
      const label = el('label', fold, '', 'lineCheck')
      const box = el('input', label)
      box.type = 'checkbox'
      box.checked = !hidden.has(e.id)
      box.onchange = () => {
        if (box.checked) hidden.delete(e.id)
        else hidden.add(e.id)
      }
      el('span', label, dayInk(e) + '　' + at(e) + '　' + caption(e))
    }
    const error = note(d)
    const save = () => {
      if (words.split('\n').length > 120) {
        error.textContent = '这一页最多可手动换行 119 次。请先把余下的段落另存。'
        return
      }
      p.name = title.trim() || '这一趟'
      p.note = words
      p.hidden = [...hidden]
      if (!mem.save(p)) {
        error.textContent = mem.error
        refresh()
        return
      }
      back()
      refresh()
    }
    push('编辑这一页', d, '保存文字与记录', save, undefined, [act(undefined, '取消', back)])
  }
  function read(p: Leaf) {
    const d = panel(),
      tools = bar(d),
      msg = note(d),
      paper = el('section', d, '', 'leafPaper')
    const active = p === mem.page
    let render = 0,
      canvases: HTMLCanvasElement[] = []
    const favorite = act(tools, '', () => {
      p.favorite = !p.favorite
      mem.save(p)
      refresh()
    })
    act(tools, '编辑', () => edit(p, refresh))
    act(tools, '换封面', () =>
      album(p, (id) => {
        back()
        p.cover = id
        mem.save(p)
        refresh()
      }),
    )
    const postcard = act(tools, '明信片', () => {
      const id = chosen(p)
      if (id) card(id, p)
    })
    act(tools, '导出长图', async () => {
      const b = panel(),
        status = note(b)
      push('导出手账', b, '返回', back, () => {
        b.replaceChildren()
      })
      status.textContent = '正在按原片排版…'
      try {
        const id = chosen(p),
          raw = id ? await original(id) : null
        const result = await sheets(p, raw ? await openImage(raw.blob) : undefined)
        if (!b.isConnected) return
        status.textContent =
          (raw || !id ? '' : '原片缺失，已用线路画卷排版。') +
          (result.length > 1 ? '共 ' + result.length + ' 页，请分别保存。' : '')
        for (const [i, c] of result.entries()) {
          const title = '旅行手账-' + (i + 1)
          const link = act(b, '保存 PNG · ' + (i + 1), () => openPNG(c, title))
          link.classList.add('leafStrong')
          if (result.length === 1) showPNG(c, title, b, true)
          else b.append(c)
        }
      } catch {
        status.textContent = '这次未能导出，请更换封面或重试。'
      }
    })
    if (active) {
      act(tools, '往日', shelf)
      const aux = bar(d)
      act(aux, '备份旅行', backup)
      const toggle = act(aux, '', () => {
        mem.toggle()
        updateSwitch()
        refresh()
      })
      const updateSwitch = () => {
        toggle.textContent = '自动记录 · ' + (mem.enabled ? '开' : '关')
        toggle.setAttribute('aria-pressed', String(mem.enabled))
      }
      updateSwitch()
    }
    async function refresh() {
      const token = ++render
      favorite.textContent = p.favorite ? '已收藏' : '收藏'
      msg.textContent = mem.error
      if (mem.error)
        act(msg, '重试写入', () => {
          mem.save(p)
          refresh()
        })
      const id = chosen(p)
      postcard.disabled = true
      try {
        const item = id ? await original(id).catch(() => null) : null
        const image = item ? await openImage(item.thumb || item.blob).catch(() => null) : undefined
        if (id && !image) msg.append('原片已移除，可换封面。')
        if (token !== render) return
        postcard.disabled = !image
        const compact = matchMedia('(max-width:520px)').matches
        const list = await sheets(p, image || undefined, compact, compact ? 0.5 : 0.75)
        if (token !== render) {
          for (const canvas of list) canvas.width = 1
          return
        }
        for (const canvas of canvases) canvas.width = 1
        canvases = list
        paper.replaceChildren(...list)
        for (const c of list) {
          c.setAttribute('role', 'img')
          c.setAttribute('aria-label', p.name + ' · ' + route(p) + ' · ' + p.note)
        }
        const desc = el('details', paper)
        el('summary', desc, '逐条阅读')
        for (const e of visible(p)) el('p', desc, dayInk(e) + '　' + at(e) + '　' + caption(e))
      } catch {
        msg.textContent = '排版失败，可重试或导出备份。'
      }
    }
    push(
      active ? '这一趟' : '往日手账',
      d,
      active ? '收好这一页' : '返回书架',
      () => {
        if (!active) return back()
        if (mem.seal()) close()
        else refresh()
      },
      () => {
        render++
        if (active) mem.onPhoto = undefined
        for (const c of canvases) c.width = 1
      },
      active ? [act(undefined, '合上', close)] : [],
    )
    if (active) mem.onPhoto = () => void refresh()
    void refresh()
  }
  function shelf() {
    const d = panel(),
      list = el('div', d, '', 'shelf')
    function update() {
      list.replaceChildren()
      try {
        const rows = leaves().filter((q) => q.id !== mem.page.id)
        if (!rows.length) el('p', list, '收好一页以后，随时可以回来读。')
        for (const q of rows) {
          const b = act(list, '', () => read(q))
          el('b', b, (q.favorite ? '★　' : '') + q.name)
          el('small', b, (q.sealed ? '已收好' : '旅程草稿') + '　' + dayInk(q.origin) + '　' + route(q))
        }
      } catch {
        el('p', list, '未能打开本机手账。')
      }
    }
    d.addEventListener('leafreturn', update)
    push('往日', d, '回到这一趟', back, undefined, [act(undefined, '备份旅行', backup)])
    update()
  }
  async function card(id: number, p = mem.page) {
    const d = panel(),
      msg = note(d),
      preview = el('section', d, '', 'leafProof')
    msg.textContent = '正在取回原片…'
    let face = false,
      output: HTMLCanvasElement | undefined
    const flip = act(undefined, '看背面', () => {
      face = !face
      draw()
    })
    let draw = () => {}
    const save = () => {
      if (output) openPNG(output, face ? '明信片-背面' : '明信片-正面')
    }
    push(
      '旅行明信片',
      d,
      '保存正面 PNG',
      save,
      () => {
        if (output) output.width = 1
      },
      [flip],
    )
    d.addEventListener('leafreturn', () => draw())
    try {
      const card = await original(id)
      if (!card) throw Error()
      const im = await openImage(card.blob)
      if (!d.isConnected) return
      msg.textContent = Math.max(im.naturalWidth, im.naturalHeight) < 1600 ? '原片较小，放大后会偏软。' : ''
      let recent: Leaf[] = []
      try {
        recent = leaves().filter((l) => l.id !== p.id)
      } catch {}
      const stamps: EntryList = Array.from(
        new Map(
          [...recent, p].flatMap((l) => visible(l).filter((e) => e.kind === 'stamp')).map((e) => [e.id, e]),
        ).values(),
      )
      stamps.sort((a, b) => Number(p.events.includes(a)) - Number(p.events.includes(b)))
      const o: PrintOptions = {
        portrait: im.naturalHeight > im.naturalWidth,
        plain: false,
        seal: stamps.at(-1),
        zoom: 1,
        x: 0.5,
        y: 0.5,
        line: card.line,
        note: Array.from(p.note).slice(0, 96).join(''),
        origin: card.place,
      }
      draw = () => {
        output = post(im, card, o, face)
        preview.replaceChildren(output)
        flip.textContent = face ? '看正面' : '看背面'
        if (!d.hidden) document.getElementById('resume')!.textContent = face ? '保存背面 PNG' : '保存正面 PNG'
      }
      const a = bar(d)
      pick(a, '画幅', ['横版', '竖版'], +o.portrait, (n) => {
        o.portrait = !!n
        draw()
      })
      pick(a, '正面', ['旅行版', '纯照片'], 0, (n) => {
        o.plain = !!n
        face = false
        draw()
      })
      pick(
        a,
        '站章',
        ['不盖章', ...stamps.map((e) => stationNames[e.stop] + ' · 第' + dayOf(e) + '天')],
        stamps.length,
        (n) => {
          o.seal = stamps[n - 1]
          draw()
        },
      )
      const words = input(
        d,
        '短句 · 最多 96 字，背面保留短句全文',
        o.note,
        (s) => {
          o.note = s
          draw()
        },
        96,
        true,
      )
      words.rows = 2
      const sliders = bar(d)
      for (const [k, title] of [
        ['zoom', '放大'],
        ['x', '左右'],
        ['y', '上下'],
      ] as const) {
        const i = input(sliders, title, String(o[k]), (s) => {
          o[k] = Number(s)
          face = false
          draw()
        })
        i.type = 'range'
        i.min = k === 'zoom' ? '1' : '0'
        i.max = k === 'zoom' ? '3' : '1'
        i.step = '.01'
        i.value = String(o[k])
      }
      const last = bar(d)
      input(
        last,
        '线路',
        o.line,
        (s) => {
          o.line = s
          draw()
        },
        18,
      )
      input(
        last,
        '出发地',
        o.origin,
        (s) => {
          o.origin = s
          draw()
        },
        24,
      )
      draw()
    } catch {
      msg.textContent = '原片缺失或无法解码，请返回重选。'
    }
  }
  return { read: () => read(mem.page), card, stamp }
}
type EntryList = Leaf['events']
