import { plate } from './imprint'
import { lines, dayInk, dayOf, at, route, caption, tickets, visible, type Leaf, type Entry } from './leaves'
import { stationNames } from './timetable'
import type { Card } from './journal'
type Pen = CanvasRenderingContext2D
const paper = '#fbf8ed',
  ink = '#173d38',
  sea = '#174966',
  dim = '#586963',
  hair = '#babda9'
const serif = '"Noto Serif CJK SC","Songti SC","Yu Mincho",serif'
function type(c: Pen, s: number, weight = 400, book = false) {
  c.font = weight + ' ' + s + 'px ' + (book ? serif : '"Noto Sans CJK SC",system-ui,sans-serif')
}
function text(
  c: Pen,
  s: string,
  x: number,
  y: number,
  size: number,
  color = ink,
  strong = false,
  max = 2000,
  book = false,
  align: CanvasTextAlign = 'left',
) {
  type(c, size, strong ? 700 : 400, book)
  c.fillStyle = color
  c.textAlign = align
  c.fillText(s, x, y, max)
}
function stroke(c: Pen, x: number, y: number, X: number, Y: number, color = hair, w = 2) {
  c.strokeStyle = color
  c.lineWidth = w
  c.beginPath()
  c.moveTo(x, y)
  c.lineTo(X, Y)
  c.stroke()
}
function linesOf(c: Pen, s: string, w: number) {
  const r: string[] = []
  for (const block of s.split('\n')) {
    let l = ''
    for (const a of Array.from(block)) {
      if (l && c.measureText(l + a).width > w) {
        r.push(l)
        l = ''
      }
      l += a
    }
    r.push(l)
  }
  return r
}
function page(w: number, h: number) {
  const el = document.createElement('canvas')
  el.width = w
  el.height = h
  const c = el.getContext('2d', { alpha: false })!
  c.fillStyle = paper
  c.fillRect(0, 0, w, h)
  c.imageSmoothingQuality = 'high'
  return c
}
// The stamp is drawn in its own coordinate system for the platform preview,
// the page and either orientation of a postcard. Pinholes only erode ink.
export function seal(id: number, day: number) {
  const el = document.createElement('canvas')
  el.width = el.height = 444
  const c = el.getContext('2d')!,
    color = ['#556d3e', '#11726e', '#a44732'][id]
  c.translate(222, 222)
  c.rotate(-0.118 + 0.024 * id)
  c.scale(2, 2)
  c.fillStyle = c.strokeStyle = color
  c.lineCap = c.lineJoin = 'round'
  const path = (s: string, w = 2) => {
    const p = new Path2D(s)
    if (w) {
      c.lineWidth = w
      c.stroke(p)
    } else c.fill(p)
  }
  for (const r of [99, 93]) {
    c.beginPath()
    c.arc(0, 0, r, 0, Math.PI * 2)
    c.lineWidth = r > 95 ? 3.6 : 1.5
    c.stroke()
  }
  text(c, stationNames[id] + ' 駅', 0, -51, 22, color, true, 128, true, 'center')
  text(c, '第 ' + day + ' 天', 0, 75, 15, color, true, 88, true, 'center')
  path('M-67 -43H67 M-66 48H66 M-74 -54l6 5m142-5-6 5')
  if (id === 1) {
    path(
      'M-83 11Q-51 8-31-6L-8-30H7L31-8Q46 4 83 11M-29-7L-13-12-17-5-2-15 3-8 8-13 24-7M-73 12H68M-72 17H-29L-18 23H23L39 17H77M-23 29H17M-10 34H10M-4 38H6',
      3,
    )
    path('M-80 4l9-14 4 6 3-15 6 13 6-5L-39 6ZM42 6L54-9l5 5 6-18 6 19 4-7L83 6Z', 0)
    path('M35-19a9 9 0 1 0-.01 0', 0)
  } else if (id === 2) {
    path(
      'M-85 20Q-59 4-33 18T14 21M-61 31H-21M-35 38H-5 M-56 13L-49-20H-36L-30 13M-53-18V-29H-33V-18ZM-57-29L-43-39-29-29ZM-33-25L37-36M-29-22L52-14M8 15V0H39L45 15M22 0V-17M16-9H37M11 7H20M27 7H34M-51-7H-36M-52-2H-35',
    )
    path('M-14 14Q25 22 75 10L58 27H-1Z', 0)
    path('M0 33H48M-3 39H27M53-25q5-6 9-1 4-6 9-2')
  } else {
    path('M-65 42Q-60 0-72-28Q-62-8-39-21L-8-27Q20-32 66-15Q20-22-5-17L-39-9Q-53-5-49 13L-42 42Z', 0)
    for (const s of [-1, 1]) {
      c.save()
      c.translate(s * 29 + 8, 0)
      path('M0 43V17M-10 16H10M-7 12V1H7V12ZM-13 0L0-11 13 0ZM0-11V-15', 3)
      c.restore()
    }
    path('M-9 43H27M-6 36H23M-1 29H19M4 22H15')
    for (const x of [-39, -16, 14, 44, 69]) {
      c.save()
      c.translate(x, -22 + x * x * 0.003)
      c.scale(0.64, 0.64)
      path('M0 8l-16 3 7-6-13-7 15 1-6-13 9 6L0-23 4-8 14-15 9-3 23-5 10 5 14 10 1 8V19Z', 0)
      c.restore()
    }
  }
  c.resetTransform()
  c.globalCompositeOperation = 'destination-out'
  for (let i = 1; i <= 2800; i++)
    c.fillRect(
      222 + 215 * Math.sin(i * 743.6),
      222 + 215 * Math.cos(257.86 * i),
      1.7 + (i % 5) * 0.39,
      1 + (i % 3),
    )
  return el
}
export async function openImage(blob: Blob) {
  const image = new Image()
  const u = URL.createObjectURL(blob)
  try {
    image.src = u
    await image.decode()
    return image
  } finally {
    URL.revokeObjectURL(u)
  }
}
async function printPlate(coast: boolean) {
  const palette: Record<string, string> = {
    cream: '#fffbea',
    ink: '#143c39',
    distant: '#b1c4ab',
    lake: '#79a69c',
    mid: '#679383',
    mist: '#9cb6a7',
    sun: '#e07848',
    pine: '#33675d',
  }
  const svg = plate(coast)
    .replace('<svg ', '<svg width="1600" height="488" ')
    .replace(/var\(--(\w+)\)/g, (_, key) => palette[key] || ink)
  return openImage(new Blob([svg], { type: 'image/svg+xml' }))
}
function fit(
  c: Pen,
  im: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  z = 1,
  a = 0.5,
  b = 0.5,
) {
  const scale = Math.max(w / im.naturalWidth, h / im.naturalHeight) * z
  const sw = w / scale,
    sh = h / scale
  c.drawImage(im, (im.naturalWidth - sw) * a, (im.naturalHeight - sh) * b, sw, sh, x, y, w, h)
}
export type PrintOptions = {
  portrait: boolean
  plain: boolean
  seal?: Entry
  x: number
  y: number
  zoom: number
  line: string
  note: string
  origin: string
}
export function post(im: HTMLImageElement, card: Card, o: PrintOptions, back: boolean) {
  const w = o.portrait ? 1200 : 1800,
    h = 3000 - w,
    c = page(w, h)
  const color = o.line === lines[1] ? sea : ink
  const die = o.seal && seal(o.seal.stop, dayOf(o.seal))
  if (!back) {
    if (o.plain) fit(c, im, 0, 0, w, h, o.zoom, o.x, o.y)
    else {
      fit(c, im, 37, 37, w - 74, h - 211, o.zoom, o.x, o.y)
      text(c, o.line, 58, h - 73, 55, color, true, 315, true)
      stroke(c, 390, h - 122, 390, h - 42)
      const size = 42
      type(c, size, 400, true)
      const words = linesOf(c, o.note || card.place, w - 484)
      const short =
        words.length > 2
          ? Array.from(words.slice(0, 2).join(' '))
              .slice(0, Math.floor((w - 500) / size))
              .join('') + '…'
          : null
      const shown = short ? [short] : words
      shown.forEach((s, i) =>
        text(c, s, 440, h - (shown.length > 1 ? 100 : 76) + i * 55, size, ink, false, w - 495, true),
      )
      if (die) {
        c.fillStyle = paper
        c.beginPath()
        c.arc(w - 195, h - 291, 151, 0, 7)
        c.fill()
        c.drawImage(die, w - 359, h - 455, 328, 328)
      }
    }
  } else {
    text(c, '郵 便 は が き', 78, 130, 54, color, true, 650, true)
    text(c, 'P O S T C A R D     /     ' + o.line, 80, 199, 29, dim)
    for (let i = 0; i < 7; i++)
      ((c.strokeStyle = '#b77560'), (c.lineWidth = 2), c.strokeRect(w - 528 + 64 * i, 88, 48, 64))
    const x = o.portrait ? w - 75 : w * 0.56
    stroke(c, 76, 262, w - 76, 262)
    if (!o.portrait) stroke(c, x, 310, x, h - 78)
    if (die) c.drawImage(die, w - 511, o.portrait ? h - 510 : 295, 413, 413)
    const rows = o.portrait ? h - 845 : h - 525
    let size = 51,
      r: string[]
    do {
      type(c, size, 400, true)
      r = linesOf(c, o.note.split('\n').length > 12 ? o.note.replace(/\n+/g, '　') : o.note, x - 215)
      if (r.length * size * 1.62 <= rows) break
      size--
    } while (size > 5)
    r.forEach((s, i) => text(c, s, 91, 392 + i * size * 1.62, size, color, false, x - 214, true))
    for (let y = h - 343; y <= h - 128; y += 100)
      stroke(c, o.portrait ? 82 : x + 65, y, w - (o.portrait ? 533 : 79), y)
    text(c, '出発地　' + o.origin, 87, h - 94, 36, dim, false, x - 130)
  }
  return c.canvas
}
export async function sheets(p: Leaf, im?: HTMLImageElement, compact = false, scale = 1) {
  const illustration = !im,
    picture = im || (await printPlate(!!p.origin.line))
  const result: HTMLCanvasElement[] = [],
    width = 1440,
    inner = 1276
  const year = visible(p),
    rides = tickets(p)
  // Lay out in the same print coordinates on screen. Allocate only the
  // preview resolution for reading. Export always keeps the original size.
  const c = page(Math.ceil(width * scale), Math.ceil(3820 * scale))
  c.scale(scale, scale)
  let y = 0
  function header() {
    c.fillStyle = paper
    c.fillRect(0, 0, width, 3820)
    text(c, '青 楓 線　／　潮 風 線', 82, 100, 35, dim)
    text(
      c,
      '旅 の 記 憶     ' + String(result.length + 1).padStart(2, '0'),
      1358,
      100,
      35,
      dim,
      false,
      524,
      false,
      'right',
    )
    stroke(c, 82, 137, 1358, 137, ink, 3)
    text(c, p.name, 81, 246, 79, ink, true, 1220, true)
    y = 297
  }
  function finish() {
    stroke(c, 82, y + 28, 1358, y + 28)
    const out = page(c.canvas.width, Math.ceil((y + 103) * scale))
    out.drawImage(c.canvas, 0, 0)
    result.push(out.canvas)
  }
  function room(sz: number) {
    if (y + sz > 3650) {
      finish()
      header()
    }
  }
  header()
  const h = illustration
    ? 392
    : Math.round(Math.min(1160, Math.max(576, (inner * picture.naturalHeight) / picture.naturalWidth)))
  fit(c, picture, 82, y, inner, h)
  y += h
  const stamp = year.filter((e) => e.kind === 'stamp').at(-1)
  if (stamp) {
    c.save()
    c.translate(1184, y - 87)
    c.rotate(0.09)
    c.fillStyle = paper
    c.beginPath()
    c.arc(0, 0, 161, 0, 7)
    c.fill()
    c.drawImage(seal(stamp.stop, dayOf(stamp)), -175, -173, 350, 350)
    c.restore()
  }
  text(c, route(p), 83, y + 103, compact ? 63 : 56, ink, true, 1240, true)
  y += 161
  const split = compact ? 1 : 2
  for (let i = 0; i < rides.length; i += split) {
    room(256)
    for (let j = 0; j < split; j++) {
      const r = rides[i + j]
      if (!r) break
      const x = 82 + j * 650,
        s = r.start,
        e = r.end,
        tone = s.line ? sea : ink,
        w = split === 1 ? 1276 : 626
      c.fillStyle = s.line ? '#dce7e8' : '#e2e9db'
      c.fillRect(x, y, w, 225)
      stroke(c, x, y, x + w, y, tone, 7)
      c.fillStyle = paper
      for (const edge of [x, x + w]) {
        c.beginPath()
        c.arc(edge, y + 119, 15, 0, 7)
        c.fill()
      }
      text(c, lines[s.line] + '　／　乗車券', x + 32, y + 60, compact ? 45 : 34, tone)
      text(
        c,
        (stationNames[s.stop] || '途中上车') + ' → ' + (e ? stationNames[e.stop] : '途中'),
        x + 32,
        y + 137,
        compact ? 64 : 54,
        tone,
        true,
        w - 61,
        true,
      )
      text(
        c,
        '第 ' +
          dayOf(s) +
          ' 天　' +
          at(s) +
          (e ? ' – ' + (dayOf(s) !== dayOf(e) ? '第 ' + dayOf(e) + ' 天 ' : '') + at(e) : '') +
          (r.round ? '　环行一周' : ''),
        x + 33,
        y + 197,
        compact ? 42 : 36,
        tone,
        false,
        w - 59,
      )
    }
    y += 253
  }
  const size = compact ? 62 : 52
  if (p.note) {
    type(c, size, 400, true)
    for (const s of linesOf(c, p.note, inner - 36)) {
      room(size * 1.73)
      text(c, s, 94, y + size * 1.16, size, ink, false, inner - 30, true)
      y += size * 1.73
      stroke(c, 85, y - 9, 1354, y - 9)
    }
    y += 32
  }
  let label = ''
  for (const e of year) {
    const d = dayInk(e)
    if (d !== label || y + 112 > 3640) {
      room(214)
      label = d
      text(c, d, 83, y + 71, compact ? 55 : 43, dim, true)
      y += 111
    }
    const tone = e.line ? sea : ink
    text(c, at(e), 83, y + 58, compact ? 53 : 43, dim)
    stroke(c, compact ? 264 : 243, y + 4, compact ? 264 : 243, y + 74, hair, 3)
    text(c, caption(e), compact ? 307 : 291, y + 60, compact ? 57 : 46, tone, false, 870, true)
    text(c, e.sky, 1355, y + 58, compact ? 48 : 39, dim, false, 154, false, 'right')
    y += compact ? 106 : 88
  }
  if (!year.length) {
    room(100)
    text(c, dayInk(p.origin), 82, y + 63, 49, dim)
    y += 98
  }
  finish()
  c.canvas.width = 1
  return result
}
