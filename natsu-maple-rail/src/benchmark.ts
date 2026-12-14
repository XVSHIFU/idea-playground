import type { WebGLRenderer } from 'three'
import { Journey } from './journey'
import { Visit } from './visit'
import { restore, snapshot } from './memory'
import { Calendar } from './almanac'
import { FrameBudget } from './quality'
import { V, kmh } from './track'
import { download } from './journal'
import type { ride } from './ride'

// Separate in-memory visit. No slot readers, writers, photos or game event bindings.
export async function measure(
  renderer: WebGLRenderer,
  r: Awaited<ReturnType<typeof ride>>,
  adaptive: boolean,
) {
  const canvas = renderer.domElement,
    ctx = renderer.getContext()
  const status = document.createElement('div')
  status.style.cssText =
    'position:fixed;bottom:1rem;left:1rem;right:1rem;padding:1rem;z-index:200;color:#f7f4e7;background:#102825e0;font-size:15px;line-height:1.5'
  document.body.replaceChildren(canvas, status)
  r.changeQuality(1)
  const rows: {
    scene: string
    ms: number
    width: number
    height: number
    triangles: number
    textures: number
    geometry: number
  }[] = []
  const samples = adaptive ? 48 : 16
  const frame = () => new Promise<void>((ok) => requestAnimationFrame(() => ok()))
  const budget = new FrameBudget(1)
  const pixel = new Uint8Array(4)
  function resize() {
    const scale = adaptive ? budget.scale : 1
    renderer.setSize(Math.round(960 * scale), Math.round(540 * scale), false)
  }
  resize()
  renderer.info.autoReset = false
  const j = new Journey(),
    v = new Visit(j)
  v.prepareSeason = r.prepareSeason
  j.startLake()
  j.rider = true
  j.cabinGuest = 1
  j.travel = 398.909
  const record = snapshot(v)
  for (const name of ['车厢后部', '空车厢', '开门', '换季', '读档']) {
    const occupied = name !== '空车厢'
    const delay = name === '换季' || name === '读档'
    if (name === '开门') {
      j.travel = j.nextStop = 270
      j.phase = 'opening'
      j.clock = 0
      j.cabinGuest = 0
      j.hold = true
    }
    j.rider = occupied
    if (name === '换季') j.cabinGuest = 1
    for (let i = 0; i < samples; i++) {
      status.textContent =
        '独立回放　' +
        name +
        '　' +
        (i + 1) +
        ' / ' +
        samples +
        '　·　' +
        canvas.width +
        ' × ' +
        canvas.height
      await frame()
      renderer.info.reset()
      const start = performance.now()
      if (i === 0 && delay) {
        if (name === '换季') v.setWeather(2, new Calendar())
        else restore(v, record)
      }
      const event = name === '开门' || delay
      if (event) {
        j.tick(name === '开门' ? 3 / samples : 2.7 / samples)
        v.step(0.02)
      }
      const eye = { ...j.eye, p: V(0.18, 1.39, 5.24), yaw: 0.068, pitch: -0.079, focal: 25, shake: 0 }
      r.draw(
        event ? j.travel : 398.909,
        event ? j.seconds : 71.53 + i / 30,
        0,
        0,
        0,
        16 / 9,
        event ? j.velocity : kmh,
        eye,
        true,
        v.frame(),
      )
      ctx.readPixels(0, 0, 1, 1, ctx.RGBA, ctx.UNSIGNED_BYTE, pixel)
      const ms = performance.now() - start
      rows.push({
        scene: name,
        ms,
        width: canvas.width,
        height: canvas.height,
        triangles: renderer.info.render.triangles,
        textures: renderer.info.memory.textures,
        geometry: renderer.info.memory.geometries,
      })
      if (adaptive && budget.sample(ms)) resize()
    }
  }
  const summary = Array.from(new Set(rows.map((v) => v.scene)), (scene) => {
    const times = rows
      .filter((q) => q.scene === scene)
      .slice(['车厢后部', '空车厢'].includes(scene) ? 3 : 0)
      .map((q) => q.ms)
      .sort((a, b) => a - b)
    return {
      scene,
      p50: times[Math.floor(times.length * 0.5)],
      p95: times[Math.ceil(times.length * 0.95) - 1],
      max: times.at(-1),
    }
  })
  status.replaceChildren()
  const report = document.createElement('p')
  report.textContent = summary
    .map((q) => q.scene + '　' + q.p50.toFixed(1) + ' / ' + q.p95.toFixed(1) + ' ms')
    .join('　 ·　 ')
  const save = document.createElement('button')
  save.textContent = '导出 JSON'
  save.style.cssText = 'font-size:1rem;background:#ebefdf;color:#142c27;padding:.7rem 1rem;border-radius:8px'
  save.onclick = () =>
    download(
      new Blob(
        [
          JSON.stringify(
            { version: '13.0', adaptive, quality: 'medium', device: navigator.userAgent, summary, rows },
            null,
            2,
          ),
        ],
        { type: 'application/json' },
      ),
      'natsu-13.json',
    )
  const link = document.createElement('a')
  link.href = './'
  link.textContent = '　返回列车'
  link.style.color = 'inherit'
  status.append('测试结束　中位数 / P95，含 GPU 同步等待', report, save, link)
}
