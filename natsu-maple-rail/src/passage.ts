// A single old frame, never a second scene. Draw synchronously because the
// WebGL drawing buffer is discarded after presentation. No pixels are saved.
let renderOld: (() => void) | undefined
let layer: HTMLCanvasElement | undefined,
  timer = 0,
  duration = 0,
  pending = false
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export function frameSource(fn?: () => void) {
  renderOld = fn
}
export function cancelBlend() {
  window.clearTimeout(timer)
  if (layer) {
    layer.remove()
    layer.width = layer.height = 0
  }
  layer = undefined
  pending = false
}
export function holdScene(ms = 1080) {
  if (typeof document === 'undefined' || reduced()) return
  const box = document.getElementById('surface')
  const src = box?.querySelector('canvas,video,img') as
    HTMLCanvasElement | HTMLVideoElement | HTMLImageElement | null
  if (!box || !src || !src.clientWidth || !src.animate) return
  try {
    const old = layer
    if (src instanceof HTMLCanvasElement) renderOld?.()
    const next = document.createElement('canvas')
    const scale = Math.min(1.5, 1500 / Math.max(innerWidth, innerHeight), devicePixelRatio)
    next.width = Math.max(1, Math.round(innerWidth * scale))
    next.height = Math.max(1, Math.round(innerHeight * scale))
    const ctx = next.getContext('2d', { alpha: false })
    if (!ctx) return
    const r = src.getBoundingClientRect(),
      style = getComputedStyle(src)
    const w =
      src instanceof HTMLVideoElement
        ? src.videoWidth
        : src instanceof HTMLImageElement
          ? src.naturalWidth
          : src.width
    const h =
      src instanceof HTMLVideoElement
        ? src.videoHeight
        : src instanceof HTMLImageElement
          ? src.naturalHeight
          : src.height
    if (!w || !h) return
    const [x, y] = style.objectPosition.split(' ').map((k) => parseFloat(k) / 100)
    const m = Math.max(r.width / w, r.height / h)
    ctx.drawImage(
      src,
      (r.x + (r.width - w * m) * x) * scale,
      (r.y + (r.height - h * m) * y) * scale,
      w * m * scale,
      h * m * scale,
    )
    if (old) {
      ctx.globalAlpha = Number(getComputedStyle(old).opacity)
      ctx.drawImage(old, 0, 0, next.width, next.height)
    }
    cancelBlend()
    next.className = 'afterimage'
    next.setAttribute('aria-hidden', 'true')
    next.style.pointerEvents = 'none'
    box.after(next)
    layer = next
    duration = ms
    pending = true
    timer = window.setTimeout(cancelBlend, 6000)
  } catch {
    cancelBlend()
  }
}
// Start the blend only once the new sky, route or video frame is ready.
export function revealScene() {
  if (!layer || !pending) return
  pending = false
  const card = layer
  requestAnimationFrame(() => {
    if (card !== layer) return
    const a = card.animate(
      [{ opacity: 1 }, { opacity: 0.82, offset: 0.29 }, { opacity: 0.14, offset: 0.8 }, { opacity: 0 }],
      { duration, easing: 'cubic-bezier(.32,0,.52,1)', fill: 'forwards' },
    )
    a.onfinish = () => {
      if (layer === card) cancelBlend()
    }
  })
}
let navigating = false
export function nextTrip(url: string) {
  if (navigating) return
  const scene = document.querySelector('main')
  if (!scene?.animate || reduced()) {
    location.assign(url)
    return
  }
  navigating = true
  const menu = document.querySelector('dialog[open]')
  const styles = [{ opacity: 1 }, { opacity: 0 }]
  const timing = { duration: 470, fill: 'forwards' as const, easing: 'ease-in-out' }
  const a = scene.animate(styles, timing)
  const b = menu?.animate(styles, { ...timing, duration: 290 })
  let sent = false
  function go() {
    if (!sent) {
      sent = true
      location.assign(url)
    }
  }
  a.onfinish = go
  const safety = setTimeout(go, 690)
  window.addEventListener(
    'pageshow',
    () => {
      clearTimeout(safety)
      navigating = false
      a.cancel()
      b?.cancel()
    },
    { once: true },
  )
}
export function linkTrip(a: HTMLAnchorElement) {
  a.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return
    e.preventDefault()
    nextTrip(a.href)
  })
}
