// Deliberately requested print samples, accessible even when WebGL is unavailable.
import { $, ready } from './controls'
import { bindings, journey } from './input'
import { glyph, printSrc } from './imprint'
export function previewBook() {
  const parameters = new URLSearchParams(location.search)
  if (parameters.get('line') === 'sea') journey.startSea()
  else journey.startLake()
  journey.hold = parameters.get('wait') === '1'
  const im = new Image()
  im.alt = '项目原片 · 材质试样'
  im.src = printSrc(journey.branch ? 13 : 0)
  $('surface').append(im)
  const exit = document.createElement('button')
  exit.id = 'reopen'
  exit.innerHTML = glyph('book') + '打开试样'
  exit.onclick = () => $('guide').click()
  $('scene').append(exit)
  bindings()
  ready()
}
