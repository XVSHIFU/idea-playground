import { printSrc } from './imprint'
import { state } from './controls'
import type { Visit } from './visit'
import { Calendar, weatherNames, hourNames, face, ticks, presets } from './almanac'
import { seasons } from './calendar'
export function launchWeather(v: Visit) {
  const preset = ['mist', 'summer', 'rain', 'glow', 'snow'].indexOf(
    new URLSearchParams(location.search).get('sky') || '',
  )
  if (preset >= 0) v.season = v.calendar.preset(preset)
}
// This draft contains only the scalar almanac. The renderer doesn't see a changed season until Apply.
export function draft(v: Visit) {
  const a = Object.assign(new Calendar(), v.calendar)
  let season = v.season
  const panel = document.createElement('div')
  panel.className = 'forecast'
  const select = (id: string, items: string[]) =>
    `<select id="${id}">${items.map((name, i) => `<option value="${i}">${name}</option>`).join('')}</select>`
  panel.innerHTML = `<div class="skies">${presets.map((x, i) => `<button data-sky="${i}"><img src="${printSrc([7, 0, 3, 16, 6][i])}" alt=""><span>${x}</span></button>`).join('')}<button id="custom">自定义</button></div>
 <h3>当地时间 <output id="timeOut"></output></h3>
 <input aria-label="当地时间" id="localTime" min="0" max="1439" type="range">
 <div class="hourSet">${hourNames.map((x, i) => `<button data-at="${i}">${x}</button>`).join('')}</div>
 <label>沿线四季${select(
   'season',
   seasons.map((x) => x.label),
 )}</label>
 <label>天气${select('forecast', weatherNames)}</label>
 <label>时间流速${select('clockRate', ['固定', '实时', '10 倍', '60 倍'])}</label>
 <label>闪电<input type="checkbox" id="bolt"></label><label>轻声雷鸣<input type="checkbox" id="soft"></label>
 <label id="portal" hidden>出隧道时换季<input type="checkbox" id="atPortal"></label>
 <p id="queuedSky" hidden></p><button id="cancelSky" class="flat" hidden>取消预约换季</button>
 <button class="flat" id="restoreSummer">恢复夏日</button><p>应用后生效。返回或关闭可放弃更改。</p>`
  const input = (id: string) => panel.querySelector<HTMLInputElement>('#' + id)!
  if (v.j.ops) {
    for (const k of ['localTime', 'clockRate']) input(k).disabled = true
    panel.querySelectorAll<HTMLButtonElement>('[data-at]').forEach((el) => (el.disabled = true))
    panel.insertAdjacentHTML('afterbegin', '<p>时刻表旅行按 1 倍时间运行。切换季节和天气会保留当前时刻。</p>')
  }
  function show() {
    if (v.j.ops) {
      a.hour = v.j.hour
      a.rate = 1
    }
    input('clockRate').value = String([0, 1, 10, 60].indexOf(a.rate))
    input('localTime').value = String(Math.floor(a.hour * 60 + 0.00001))
    input('forecast').value = String(a.weather)
    input('season').value = String(season)
    const active = v.canWait && season !== v.season
    input('portal').hidden = !active
    input('portal').style.display = active ? 'flex' : 'none'
    if (!active) input('atPortal').checked = false
    input('queuedSky').hidden = input('cancelSky').hidden = !v.queued
    if (v.queued) input('queuedSky').textContent = '已预约在下一座隧道换至' + seasons[v.queued.season].label
    input('cancelSky').onclick = () => {
      v.cancelQueued()
      show()
    }
    input('bolt').checked = a.lightning
    input('soft').checked = a.quietThunder
    input('timeOut').textContent = face(a.hour) + '　' + weatherNames[a.weather]
    let has = false
    panel.querySelectorAll<HTMLButtonElement>('[data-sky]').forEach((b, i) => {
      const x = new Calendar(),
        eq = x.preset(i) === season && a.weather === x.weather && face(a.hour) === face(x.hour) && !a.rate
      b.setAttribute('aria-pressed', String(eq))
      has ||= eq
    })
    input('custom').setAttribute('aria-pressed', String(!has))
  }
  const choose = (n: number) => {
    season = a.preset(n)
    show()
  }
  panel.querySelectorAll<HTMLButtonElement>('[data-sky]').forEach((b, i) => (b.onclick = () => choose(i)))
  panel.querySelectorAll<HTMLButtonElement>('[data-at]').forEach(
    (b, i) =>
      (b.onclick = () => {
        a.hour = ticks(season)[i]
        show()
      }),
  )
  input('custom').onclick = () => {
    input('localTime').focus()
    input('localTime').scrollIntoView({ block: 'center' })
  }
  input('restoreSummer').onclick = () => choose(1)
  input('season').onchange = () => {
    season = +input('season').value
    show()
  }
  input('clockRate').onchange = () => {
    a.rate = [0, 1, 10, 60][+input('clockRate').value]
    show()
  }
  input('localTime').oninput = () => {
    a.hour = +input('localTime').value / 60
    show()
  }
  input('forecast').onchange = () => {
    const w = +input('forecast').value,
      wet = a.wet,
      glass = a.glass
    a.set(w, season, true)
    if (w !== 7) {
      a.wet = Math.max(a.wet * 0.52, wet)
      a.glass = Math.max(a.glass * 0.37, glass)
    }
    show()
  }
  input('bolt').onchange = () => {
    a.lightning = input('bolt').checked
    if (!a.lightning) a.flash = 0
  }
  input('soft').onchange = () => (a.quietThunder = input('soft').checked)
  show()
  return {
    panel,
    apply: () => {
      const ok = v.setWeather(season, a, input('atPortal').checked)
      if (!state.play && !v.queued) v.clearForecast()
      state.version++
      if (!ok) return '换季准备未完成，沿用当前季节'
      if (v.queued) return '已预约出洞换季，可在时令与天气中取消'
    },
  }
}
