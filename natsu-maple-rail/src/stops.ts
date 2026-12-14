import { darkroom } from './prints'
import { Visit, drinks, poems } from './visit'
import { $, state, clearDrag } from './controls'
import type { mouseLock } from './mouse'

export const cameraAction = { save: (_keep = false) => {} }
export function stops(
  v: Visit,
  mouse: ReturnType<typeof mouseLock>,
  volume: () => void,
  notify: (text: string) => void,
) {
  const panel = $('pausePoint'),
    finder = $('finder'),
    scene = $('scene'),
    output = $('negative')
  let last = '',
    hadLock = false,
    restoreLock = false
  const options = (id: string) => $(id) as HTMLSelectElement
  $('keepPhoto').onclick = () => {
    if (v.photo) {
      volume()
      darkroom.view()
    }
  }
  const shutter = () => {
    if (v.photo) {
      volume()
      cameraAction.save()
    }
  }
  const reset = () => {
    clearDrag()
    if (v.blocks) {
      if (!scene.classList.contains('special')) hadLock = !!document.pointerLockElement
      mouse.release()
    }
    scene.classList.toggle('special', v.blocks)
    scene.classList.toggle('finding', !!v.photo)
    finder.hidden = !v.photo
    panel.hidden = !v.blocks || !!v.photo
    state.version++
    if (!v.blocks && hadLock) {
      hadLock = false
      if (restoreLock && document.hasFocus()) mouse.request()
      else notify('单击画面继续自由转头')
    }
    if (!v.blocks) restoreLock = false
  }
  const add = (label: string, fn: () => void, active = false) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.innerHTML = label
    if (active) b.className = 'accept'
    b.onclick = () => {
      fn()
      update()
    }
    panel.append(b)
  }
  function stepLens() {
    const q = v.photo
    if (!q) return
    q.mm = +options('focal').value
    q.ratio = +options('compose').value
    const val = (id: string, convert: (x: number) => number, format: (x: number) => string) => {
      const el = $(id) as HTMLInputElement
      const n = convert(+el.value)
      el.nextElementSibling!.textContent = format(n)
      return n
    }
    q.focus = val(
      'focusDist',
      (x) => 10 ** x,
      (x) => (x > 200 ? '∞' : x.toFixed(x < 10 ? 1 : 0) + ' m'),
    )
    q.blur = val(
      'bokeh',
      (x) => x,
      (x) => Math.round(x * 100) + '%',
    )
    q.ev = val(
      'ev',
      (x) => x,
      (x) => (x > 0 ? '+' : '') + x.toFixed(1) + ' EV',
    )
    state.version++
  }
  function update() {
    const key = v.photo ? 'photo' : v.phase
    if (key === last) return
    last = key
    reset()
    panel.replaceChildren()
    if (v.photo) {
      stepLens()
      if (!output.hasAttribute('data-keep')) output.textContent = ''
      return
    }
    if (v.phase === 'choose') {
      panel.innerHTML = '<p><small>つめたい</small>选一瓶饮料</p>'
      drinks.forEach((s, i) => add('<b>' + (i + 1) + '</b>' + s, () => v.choose(i)))
      add('取消', () => v.dismiss())
    } else if (v.phase === 'shop') {
      panel.innerHTML = v.j.unmanned
        ? '<small>汐見商店　／　セルフサービス</small><p>自助取用，选一件喜欢的吧。</p>'
        : '<small>汐見商店　／　いらっしゃいませ</small><p>欢迎，喝点凉的再走吧。</p>'
      add('1　玻璃瓶汽水', () => v.buyBottle(1), true)
      add('2　柠檬苏打', () => v.buyBottle(2))
      add('改天再来', () => v.dismiss())
    } else if (v.phase === 'inspect') {
      panel.innerHTML =
        '<p>' +
        drinks[v.item] +
        '</p><input aria-label="转动瓶身" type="range" min="-3.14" max="3.14" step=".01" value="0">'
      const dial = panel.querySelector('input')!
      dial.oninput = () => {
        v.spin = +dial.value
        state.version++
      }
      add('E　饮用', () => v.act(), true)
      if (v.localBottle) add('带走 · B 再打开', () => v.dismiss())
    } else if (v.phase === 'paper') {
      const [jp, cn] = poems[v.fortune]
      panel.innerHTML = '<p><small>' + jp + '</small>' + cn + '</p>'
      add('E　收起', () => v.act())
    } else if (panel.childElementCount === 0) panel.hidden = true
  }
  function camera() {
    if (state.menu || state.film) return
    volume()
    if (!v.photo && !v.blocks) restoreLock = false
    v.togglePhoto()
    update()
    if (!v.photo && v.j.home.length) notify('请先按 E 停止带路')
  }
  function key(e: KeyboardEvent) {
    if (v.photo && e.code === 'Enter' && (e.ctrlKey || e.metaKey)) {
      if (!state.menu && !e.repeat) cameraAction.save(true)
      e.preventDefault()
      e.stopImmediatePropagation()
      return
    }
    if (e.altKey || e.ctrlKey || e.metaKey || state.menu || state.film) return
    if (!v.blocks && e.code !== 'KeyP') return
    // Intercept the entire shortcut group before the regular camera/ride handlers.
    e.stopImmediatePropagation()
    if (e.key === 'Tab' || (e.target instanceof HTMLSelectElement && e.key === 'Escape')) return
    if (v.phase === 'inspect' && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault()
      v.spin += e.key === 'ArrowLeft' ? -0.17 : 0.17
      state.version++
      return
    }
    if (e.code === 'KeyP' || e.key === 'Escape' || e.code === 'KeyE' || (e.key === 'Enter' && v.photo)) {
      if (e.key === 'Enter' && (e.target instanceof HTMLButtonElement || e.target instanceof HTMLSelectElement))
        return
      e.preventDefault()
      if (e.repeat) return
      if (v.photo) {
        if (e.key === 'Enter') shutter()
        else if (e.code !== 'KeyE') {
          if (e.key === 'Escape') restoreLock = false
          camera()
        }
      } else if (e.code === 'KeyP') {
        if (!v.blocks) camera()
      } else if (e.key === 'Escape') v.dismiss()
      else if (e.code === 'KeyE') v.act()
      update()
    } else if (v.phase === 'shop' && /^[12]$/.test(e.key) && !e.repeat) {
      e.preventDefault()
      v.buyBottle(+e.key)
      update()
    } else if (v.phase === 'choose' && /^[123]$/.test(e.key) && !e.repeat) {
      e.preventDefault()
      v.choose(+e.key - 1)
      update()
    }
  }
  window.addEventListener('keydown', key, true)
  for (const id of ['focal', 'compose', 'focusDist', 'bokeh', 'ev']) $(id).oninput = stepLens
  $('focusSettings').onclick = () => {
    $('photoDials').hidden = !$('photoDials').hidden
  }
  $('snap').onclick = shutter
  $('closeCamera').onclick = camera
  return { camera, update }
}
let status = 0
export function caption(text: string) {
  $('negative').textContent = text
  window.clearTimeout(status)
  if (!text) return
  status = window.setTimeout(() => ($('negative').textContent = ''), 2400)
}
