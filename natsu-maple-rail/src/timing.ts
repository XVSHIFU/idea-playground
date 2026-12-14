import type { Journey } from './journey'
import type { Visit } from './visit'
import { download } from './journal'

// Opt in only. Intervals come from successive presented-loop callbacks, not
// simulated time and not the time a single gl.draw call spends in JavaScript.
export function recorder(j: Journey, visit: Visit, canvas: HTMLCanvasElement, fixed: boolean) {
  type Sample = {
    at: number
    ms: number
    d: number
    branch: boolean
    phase: string
    doors: number
    season: number
    mix: number
    outside: boolean
    view: number
    quality: number
    w: number
    h: number
  }
  const data: Sample[] = []
  const capacity = 36000
  let total = 0,
    last = 0
  function output(event: KeyboardEvent) {
    if (event.code !== 'KeyL' || !event.altKey || event.repeat) return
    event.preventDefault()
    event.stopImmediatePropagation()
    const start = total > capacity ? total % capacity : 0
    const rows = data.slice(start).concat(data.slice(0, start))
    const sorted = rows.map((r) => r.ms).sort((a, b) => a - b)
    const summary = {
      frames: rows.length,
      median: sorted[Math.floor(sorted.length / 2)],
      p95: sorted[Math.max(0, Math.ceil(0.95 * rows.length) - 1)],
      slow: rows.filter((r) => r.ms > 50).length,
      worst: rows.find((r) => r.ms === sorted.at(-1)),
    }
    download(
      new Blob(
        [
          JSON.stringify({
            version: '13.0',
            clock: 'requestAnimationFrame',
            fixed,
            dropped: total - rows.length,
            summary,
            rows,
          }),
        ],
        { type: 'application/json' },
      ),
      'natsu-13-play.json',
    )
    last = 0
  }
  window.addEventListener('keydown', output, true)
  canvas.addEventListener('webglcontextlost', () => window.removeEventListener('keydown', output, true), {
    once: true,
  })
  document.addEventListener('visibilitychange', () => {
    last = 0
  })
  return (at: number, quality: number) => {
    if (last && at > last) {
      const frame = visit.frame()
      data[total++ % capacity] = {
        at,
        ms: +(at - last).toFixed(2),
        d: j.branch ? (frame.route?.s ?? 0) : j.travel,
        branch: !!j.branch,
        phase: j.phase,
        doors: j.eye.doors,
        season: visit.season,
        mix: frame.blend?.mix ?? 1,
        outside: j.outside,
        view: j.view,
        quality,
        w: canvas.width,
        h: canvas.height,
      }
    }
    last = at
  }
}
