import init from './gl.mjs'
import * as T from 'three'
import fs from 'node:fs'
import sharp from 'sharp'
const { D, VER = 'year13', SAMPLES = 'commute', NAME = 'test', BENCH, VIDEO, DETAIL, MSAA } = process.env
const [w = 960, h = 540, lv = 0, from = 0, end = 1e5] = process.argv.slice(2).map(Number)
const { ride, textureNames } = await import('./' + VER + '.mjs')
const t0 = performance.now()
const gl = init(w, h, !!MSAA)
const renderer = new T.WebGLRenderer({ canvas: gl.canvas, context: gl, antialias: !!MSAA && VER === 'v3' })
// WebGL expects an actual Boolean here. Integer status values from
// native GLES can defeat the engine's strict comparison to false.
for (const [getter, status] of [
  ['getShaderParameter', gl.COMPILE_STATUS],
  ['getProgramParameter', gl.LINK_STATUS],
]) {
  const native = gl[getter].bind(gl)
  gl[getter] = (o, p) => (p === status ? !!native(o, p) : native(o, p))
}
renderer.debug.onShaderError = (gl, program, vs, fs) => {
  throw Error([gl.getProgramInfoLog(program), gl.getShaderInfoLog(vs), gl.getShaderInfoLog(fs)].join('\n'))
}
renderer.info.autoReset = false
const base = process.env.MORI || 'public/mori/'
const bytes = (n) => new Uint8Array(fs.readFileSync(base + n)).buffer
let maps = {},
  size = 0
for (let n of textureNames) {
  let load = sharp(base + n + '.webp').ensureAlpha()
  if (VER !== 'v3') {
    let cap =
      n === 'nyudo'
        ? [2048, 4096, 6144][lv]
        : ['transmittance', 'woodlight'].includes(n)
          ? [2048, 3072, 8192][lv]
          : [n === 'aoba' ? 1024 : 896, 1536, 2048][lv]
    if (VER !== 'v41' && (n.startsWith('poem') || n.startsWith('drink') || n === 'ema' || n === 'kuji'))
      cap = 600
    load.resize(cap, cap, { fit: 'inside', withoutEnlargement: true })
  } else if (!lv) {
    let cap = ['transmittance', 'woodlight'].includes(n) ? 2048 : 1024
    if (VER !== 'v41' && (n.startsWith('poem') || n.startsWith('drink') || n === 'ema' || n === 'kuji'))
      cap = 600
    load.resize(cap, cap, { fit: 'inside', withoutEnlargement: true })
  }
  const { data, info } = await load.flip().raw().toBuffer({ resolveWithObject: true })
  maps[n] = new T.DataTexture(data, info.width, info.height)
  size += (data.length * 4) / 3
}
console.error(JSON.stringify({ textures: performance.now() - t0 }))
const t1 = performance.now()
const closet = {}
if (VER !== 'before12') {
  const { openActor, players } = await import('./wardrobe.mjs')
  for (const key of players) closet[key] = await openActor(bytes(key + '.glb.gz'))
}
console.error('dressed', performance.now() - t1)
const r = await ride(
  renderer,
  { closet, maps, hdr: bytes('forest.exr'), glb: bytes('kirara.glb.gz') },
  lv === 0,
)
r.changeQuality(lv)
console.error(JSON.stringify({ scene: performance.now() - t1 }))
if (process.env.CHECK_JULY) {
  const { check } = await import('./check.mjs')
  check(r, gl, w, h)
  process.exit(0)
}
const shadow = renderer.shadowMap.render.bind(renderer.shadowMap)
let sh = 0,
  st = 0,
  sc = 0,
  details = {}
renderer.shadowMap.render = (...args) => {
  const ri = renderer.info.render,
    a = ri.triangles,
    b = ri.calls,
    t = performance.now()
  shadow(...args)
  if (ri.calls > b) {
    if (process.env.SHADOW) gl.finish()
    sh += performance.now() - t
    st += ri.triangles - a
    sc += ri.calls - b
  }
}
if (DETAIL)
  r.scene.traverse((m) => {
    if (!m.isMesh) return
    const old = m.onBeforeRender
    m.onBeforeRender = function (...a) {
      old.apply(this, a)
      const g = m.geometry,
        key = (m.material.name || m.material.type) + ' ' + (m.isInstancedMesh ? 'inst' : 'mesh')
      details[key] =
        (details[key] || 0) +
        (Math.min(g.drawRange.count, g.index?.count ?? g.attributes.position.count) * (m.count ?? 1)) / 3
    }
  })
let reflects = 0
const drawPass = renderer.render.bind(renderer)
renderer.render = (s, c) => {
  if (c.layers.mask === 4 || c.layers.mask === 12 || c.layers.mask === 16) reflects++
  drawPass(s, c)
}
const rows = JSON.parse(fs.readFileSync(D + '/' + SAMPLES + '.json'))
const buf = Buffer.alloc(w * h * 4)
const log = []
const { FrameBudget } = await import('./adapt13.mjs')
const budget = new FrameBudget(lv)
let meter = {},
  W = w,
  H = h
if (BENCH)
  for (const n of [
    'compileShader',
    'linkProgram',
    'getProgramParameter',
    'texImage2D',
    'texSubImage2D',
    'generateMipmap',
    'bufferData',
    'bufferSubData',
  ]) {
    const f = gl[n]?.bind(gl)
    if (!f) continue
    gl[n] = (...a) => {
      const t = performance.now()
      const ret = f(...a)
      meter[n] = (meter[n] || 0) + performance.now() - t
      return ret
    }
  }
for (let i = from; i < Math.min(end, rows.length); i++) {
  let { d, t, v, k, e, area } = rows[i]
  const eye = e ? { ...e, p: new T.Vector3(...e.p) } : undefined
  renderer.info.reset()
  reflects = 0
  sh = st = sc = 0
  details = {}
  if (process.env.SWITCH) r.changeQuality([0, 1, 2, 1, 0, 2, 0, 1][i % 8])
  meter = {}
  const start = performance.now()
  if (rows[i].moment?.blend && rows[i - 1]?.moment?.season !== rows[i].moment?.season) {
    const l = performance.now()
    r.prepareSeason(rows[i].moment.season)
    meter.prepare = performance.now() - l
  }
  r.draw(d, t, k, 0, 0, w / h, v, eye, !rows[i].moment?.photo, rows[i].moment)
  if (process.env.PRINT) {
    const { capture } = await import('./exposure.mjs')
    const photo = await capture(gl, rows[i].moment.photo)
    fs.writeFileSync(D + '/' + NAME + i + '.png', Buffer.from(await photo.arrayBuffer()))
  }
  gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, buf)
  const ms = +(performance.now() - start).toFixed(2)
  const ri = renderer.info.render
  const item = {
    i,
    heap: process.memoryUsage().heapUsed,
    area,
    d,
    t,
    doors: e?.doors,
    phase: rows[i].phase,
    season: rows[i].moment?.season,
    size: W + 'x' + H,
    meter,
    reflects,
    ms,
    tri: ri.triangles,
    draw: ri.calls,
    shadowTri: st,
    shadowDraw: sc,
    sh: +sh.toFixed(2),
    maps: +(size / 1048576).toFixed(1),
    ...renderer.info.memory,
  }
  if (global.gc && area === 'cycle' && (i + 1 - 106) % 16 === 0) {
    global.gc()
    item.retained = process.memoryUsage().heapUsed
  }
  log.push(item)
  if (process.env.ADAPT && budget.sample(ms)) {
    W = Math.round(w * budget.scale)
    H = Math.round(h * budget.scale)
    renderer.setSize(W, H, false)
  }
  const error = gl.getError()
  if (error) throw Error('GL ' + error)
  if (!VIDEO || i % 30 == 0) console.error(JSON.stringify(item))
  if (DETAIL)
    console.error(
      Object.entries(details)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 14),
    )
  if (VIDEO) {
    if (!process.stdout.write(buf)) await new Promise((q) => process.stdout.once('drain', q))
  } else if (!BENCH && !process.env.PRINT)
    await sharp(buf, { raw: { width: w, height: h, channels: 4 } })
      .flip()
      .removeAlpha()
      .png()
      .toFile(D + '/' + NAME + i + '.png')
}
fs.writeFileSync(D + '/' + NAME + '-metrics.json', JSON.stringify(log))
