import { leaves, photosOf } from './leaves'
import { Card, indexPhotos, operation, detail, download, addPhoto } from './journal'
import { photosNear } from './atlas'
import { glyph, printSrc } from './imprint'
import { $, state } from './controls'
import { where } from './memory'
import { caption } from './stops'
type View = (title: string, body: HTMLElement, label: string, go: () => void, cleanup?: () => void) => void
const session = new Set<number>()
let filter = '全部'
export const darkroom = { postcard: (_id: number) => {}, view: (_id?: number) => {} }
export async function printOne(
  blob: Blob,
  point: ReturnType<typeof where>,
  filename: string,
  quick = false,
  remember?: (id: number, detail: string) => void,
) {
  const n = $('negative')
  let key: number | undefined,
    pending = false
  function show() {
    caption('')
    n.toggleAttribute('data-keep', !key)
    n.textContent = key ? '已存入本机相册' : '未存入相册 · 请允许存储或释放空间'
    const act = (txt: string, fn: () => void) => {
      const b = document.createElement('button')
      b.textContent = txt
      b.onclick = fn
      n.append(b)
    }
    if (key) act('查看', () => darkroom.view(key))
    else {
      act('重试', save)
      act('放弃', () => {
        if (!pending && confirm('照片尚未保存，放弃这张照片吗？')) {
          n.removeAttribute('data-keep')
          n.replaceChildren()
        }
      })
    }
    act('导出 PNG', () => {
      try {
        download(blob, filename)
      } catch {
        n.prepend('下载受限。')
      }
    })
    if (key) {
      const token = n.firstElementChild
      function clearProof() {
        if (n.firstElementChild !== token) return
        if (n.matches(':hover,:focus-within')) {
          window.setTimeout(clearProof, 2000)
          return
        }
        n.replaceChildren()
      }
      window.setTimeout(clearProof, 7800)
    }
  }
  async function save() {
    if (pending || key) return
    pending = true
    try {
      key = Number(await addPhoto(blob, point))
      session.add(key)
      remember?.(key, point.place + ' · ' + point.mm + ' mm')
    } catch {
    } finally {
      pending = false
    }
    show()
  }
  if (quick) {
    try {
      download(blob, filename)
    } catch {}
  }
  await save()
}
export function gallery(open: View, shoot: () => void, sample = false, id?: number, station?: string) {
  let current = station ? station + '沿线' : sample ? '全部' : filter
  const panel = document.createElement('div')
  panel.innerHTML =
    '<div class="filters"><select aria-label="筛选相册"></select><button aria-pressed="false">本次拍摄</button></div><div class="gridShots"></div><p role="status">正在打开相册…</p>'
  const pick = panel.querySelector('select')!,
    pill = panel.querySelector('button')!,
    grid = panel.querySelector<HTMLElement>('.gridShots')!,
    hint = panel.querySelector('p')!
  const urls = new Set<string>()
  let closed = false
  const sampleShots = [2, 5, 13, 10, 16, 17],
    titles = ['富士見', '雨中参道', '汐見的海', '水鏡晚霞', '海岸街道', '夜雨渔港']
  const release = () => {
    for (const u of urls) URL.revokeObjectURL(u)
    urls.clear()
  }
  const url = (blob: Blob) => {
    const u = URL.createObjectURL(blob)
    urls.add(u)
    return u
  }
  let data: Card[] = []
  const msg = '相册读取失败，请允许网站存储后重新打开。'
  function large(card: Card, trigger?: HTMLButtonElement) {
    const body = document.createElement('div')
    const image = new Image()
    image.alt = detail(card)
    image.src = sample ? printSrc(card.id) : url(card.blob)
    body.className = 'bigShot'
    const text = document.createElement('p')
    text.textContent = detail(card)
    body.append(image, text)
    const fav = document.createElement('button')
    body.append(fav)
    const mark = () => {
      fav.setAttribute('aria-pressed', String(card.favorite))
      fav.innerHTML = glyph('heart') + (card.favorite ? '取消收藏' : '收藏')
      if (trigger) trigger.classList.toggle('loved', card.favorite)
    }
    mark()
    fav.onclick = async () => {
      fav.disabled = true
      try {
        const next = !card.favorite
        if (!sample) await operation('readwrite', (store) => store.put({ ...card, favorite: next }))
        card.favorite = next
        const mini = data.find((c) => c.id === card.id)
        if (mini) mini.favorite = next
        mark()
      } catch {
        text.textContent = '收藏失败。请允许网站存储或释放空间。'
      }
      fav.disabled = false
    }
    if (!sample) {
      const remove = document.createElement('button')
      const post = document.createElement('button')
      post.textContent = '制作明信片'
      post.onclick = () => darkroom.postcard(card.id)
      if (!state.film && new URLSearchParams(location.search).get('mode') !== 'preview') body.append(post)
      remove.textContent = '删除相册原片'
      remove.onclick = async () => {
        let names: string[]
        try {
          names = leaves()
            .filter((p) => photosOf(p).includes(card.id))
            .map((p) => p.name)
        } catch {
          text.textContent = '无法核对引用，请稍后再试。'
          return
        }
        if (
          fav.disabled ||
          !confirm(
            (names.length
              ? '原片用于「' + names.join('」「') + '」。删除后，文字与票根保留。可取消并先导出。\n'
              : '') + '从本机相册永久删除这张照片？',
          )
        )
          return
        remove.disabled = fav.disabled = true
        try {
          await operation('readwrite', (s) => s.delete(card.id))
          session.delete(card.id)
          if (closed) return
          data = data.filter((c) => c.id !== card.id)
          const count = document.querySelector('.counter')
          if (count) count.textContent = data.length + ' 张'
          if (body.isConnected && !body.hidden) $('upPage').click()
          render()
        } catch {
          remove.disabled = fav.disabled = false
          text.textContent = '未能删除照片，原片仍在相册中。'
        }
      }
      body.append(remove)
    }
    open(
      '相片',
      body,
      sample ? '返回相册' : '导出 PNG',
      () => {
        if (sample) {
          $('upPage').click()
          return
        }
        try {
          download(card.blob, '青楓線-' + card.id + '.png')
          text.textContent = detail(card) + '　若未下载，请检查下载权限。'
        } catch {
          text.textContent = '下载受限，请允许本站下载后重试。'
        }
      },
      () => {
        if (!sample) {
          URL.revokeObjectURL(image.src)
          urls.delete(image.src)
        }
        if (!closed && current === '收藏' && !card.favorite) render()
      },
    )
  }
  async function expand(c: Card, b: HTMLButtonElement) {
    if (sample) return large(c, b)
    try {
      const full = await operation<Card>('readonly', (s) => s.get(c.id))
      if (!full) throw Error()
      if (!closed && panel.isConnected && !panel.hidden) {
        large(full, b)
      }
    } catch {
      hint.textContent = '原片已移除或读取受限。'
    }
  }
  let limit = 24
  function render(append = false) {
    if (!append) {
      release()
      grid.replaceChildren()
    }
    let skip = grid.childElementCount
    pick.value = current === '本次拍摄' ? '全部' : current
    pill.setAttribute('aria-pressed', String(current === '本次拍摄'))
    for (const card of data) {
      if (
        ![
          '全部',
          card.favorite ? '收藏' : '',
          session.has(card.id) ? '本次拍摄' : '',
          photosNear(card.place || '') + '沿线',
          card.place,
          card.line,
          card.season,
          card.sky,
        ].includes(current)
      )
        continue
      if (skip-- > 0) continue
      if (grid.childElementCount >= limit) {
        const more = document.createElement('button')
        more.textContent = '继续翻看'
        more.onclick = () => {
          const y = panel.scrollTop
          more.remove()
          limit += 24
          render(true)
          panel.scrollTop = y
        }
        grid.append(more)
        break
      }
      const b = document.createElement('button'),
        im = new Image(),
        t = document.createElement('span')
      b.classList.toggle('loved', card.favorite)
      im.loading = 'lazy'
      im.src = sample ? printSrc(card.id) : url(card.thumb || card.blob)
      im.alt = ''
      t.textContent = [card.place, card.time].filter(Boolean).join('　') || '照片'
      b.append(im, t)
      b.insertAdjacentHTML('beforeend', glyph('heart'))
      b.onclick = () => expand(card, b)
      grid.append(b)
    }
    hint.textContent = sample
      ? '沿线原片试样，收藏只在当前页面有效。'
      : !data.length
        ? state.film
          ? '本机还没有保存照片。进入实时三维后，可以在旅途中按 P 拍照。'
          : '相册里还是空的。按 P 取景，留下沿途的第一张照片。'
        : !grid.childElementCount
          ? '这里还没有照片。'
          : '仅保存在此浏览器，记得导出喜欢的照片。'
  }
  open(
    sample && state.film ? '沿线原片' : '旅行相册',
    panel,
    sample || state.film ? '返回' : $('finder').hidden ? '去摄影' : '回到取景器',
    sample || state.film ? () => $('upPage').click() : shoot,
    () => {
      closed = true
      release()
      data = []
    },
  )
  async function load() {
    try {
      data = sample
        ? sampleShots.map((id, i) => ({ place: titles[i], id, favorite: i === 0 || i === 3 }) as Card)
        : await indexPhotos()
      if (closed) return
      const choices = new Set([
        '全部',
        '收藏',
        '青楓口沿线',
        '水鏡沿线',
        '汐見沿线',
        ...data.flatMap((c) => [c.line, c.place, c.season, c.sky].filter(Boolean)),
      ])
      for (const v of choices) pick.add(new Option(v, v))
      if (!choices.has(current) && current !== '本次拍摄') current = '全部'
      if (id) current = '全部'
      pick.onchange = () => {
        filter = current = pick.value
        render()
      }
      pill.onclick = () => {
        filter = current = current === '本次拍摄' ? '全部' : '本次拍摄'
        render()
      }
      if (sample || state.film) pill.hidden = true
      render()
      const ix = data.findIndex((c) => c.id === id)
      if (ix >= 0 && !panel.hidden) expand(data[ix], grid.children[ix] as HTMLButtonElement)
    } catch {
      hint.textContent = msg
    }
  }
  void load()
}
