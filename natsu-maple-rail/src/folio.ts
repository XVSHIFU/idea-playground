import { timeText, day, dated, direction as headingTo } from './timetable'
import { $, state, awake, closeTools, actions } from './controls'
import { glyph as g, plate, printSrc, type Mark } from './imprint'
import { holdScene, revealScene, linkTrip } from './passage'
import { weatherNames, face, ticks } from './almanac'
import { draft, launchWeather } from './clock'
import { where } from './memory'
import { records, lastRecord, operation } from './journal'
import { gallery, darkroom } from './prints'
import { loop } from './frame'
import type { Visit } from './visit'
import { spatial } from './spatial'

const params = new URLSearchParams(location.search)
export const showcase = params.get('mode') === 'paper' || document.documentElement.hasAttribute('data-sample')
const finishes = { glass: '浮光玻璃', washi: '山间和纸', indigo: '靛蓝织布', walnut: '胡桃木' }
const seasons = ['夏', '春', '秋', '冬']
const names: Record<string, string> = { 青楓口: 'Aokaedeguchi', 水鏡: 'Mizukagami', 汐見: 'Shiomi' }
const mount = (html: string, style = '') => {
  const div = document.createElement('div')
  div.className = style
  div.innerHTML = html
  return div
}
const button = (label: string, act: () => void) => {
  const b = document.createElement('button')
  b.innerHTML = label
  b.onclick = act
  return b
}
const row = (page: string, mark: Mark, label: string, value: string) =>
  `<button class="entry" data-page="${page}">${g(mark)}<span>${label}</span><small>${value}</small>${g('next')}</button>`
type Page = {
  title: string
  body: HTMLElement
  label: string
  go: () => void
  dispose?: () => void
  trigger?: HTMLElement
  extras: HTMLButtonElement[]
  scroll: number
}
export function folio(v: Visit, release: () => void, camera: () => void, notice: (s: string) => void) {
  const j = v.j,
    dlg = $('menu') as HTMLDialogElement,
    caseEl = $('case'),
    pages = $('pages'),
    prefs = $('prefs'),
    scene = $('scene')
  const stack: Page[] = []
  const ink = () => seasons[v.season] + ' · ' + weatherNames[v.calendar.weather]
  const time = () => face(v.calendar.hour)
  const coast = () => j.lineName
  const station = () => j.station.name
  const side = () => (j.branch && j.dir < 0 ? '右' : '左')
  const transfer = () => (j.branch ? '青楓線' : '潮風線')
  const dest = () => (j.branch ? (j.lakeside ? '汐見' : '水鏡') : j.lakeside ? '青楓口' : '水鏡')
  const phases = {
    cruise: '下一站',
    brake: '正在进站',
    settle: '已停稳',
    opening: '正在开门',
    dwell: '车门已开',
    closing: '正在关门',
    start: '即将发车',
  }
  const preview = () => j.mode === 'preview'
  const direction = () =>
    j.branch
      ? '返回青楓線，沿有顶通道走到 ① 站台。直走前往湖畔。'
      : '去汐見，出站房右转，沿有顶通道到 ② 潮風線。直走前往湖畔。'
  launchWeather(v)
  let stock = params.get('finish') || ''
  if (!stock && !showcase)
    try {
      stock = localStorage.getItem('natsu-maple-rail.railStock11') || ''
    } catch {}
  const stocks = Object.keys(finishes).filter((k) => !showcase || k !== 'glass' || stock === 'glass')
  const fabric = (k: string) => `<i class="swatch ${k}"></i>${finishes[k as keyof typeof finishes]}`
  const choices = stocks.map((k) => `<button data-stock="${k}">${fabric(k)}</button>`).join('')
  const kit = $('stockTray')
  if (showcase) {
    scene.classList.add('showcase')
    kit.hidden = false
    kit.innerHTML = `<div class="traylabel">手记材质试样 <span>车厢原片 · 仅供试用</span></div><div class="choices">${choices}</div><div class="sheetActions"><button id="flipTicket">${g('turn')}${j.branch ? '看山线票' : '看海线票'}</button><a id="tryLive">用这款乘车 ${g('arrow')}</a></div>`
    linkTrip($('tryLive') as HTMLAnchorElement)
    $('flipTicket').onclick = () => {
      const reserve = j.hold
      if (j.branch) {
        j.branch = false
        j.startLake()
      } else j.startSea()
      j.hold = reserve
      const u = new URL(location.href)
      if (j.branch) u.searchParams.set('line', 'sea')
      else u.searchParams.delete('line')
      try {
        history.replaceState(null, '', u)
      } catch {}
      $('flipTicket').innerHTML = g('turn') + (j.branch ? '看山线票' : '看海线票')
      const photo = $('surface').querySelector('img')!
      holdScene(860)
      photo.onload = photo.onerror = revealScene
      photo.src = printSrc(j.branch ? 13 : 0)
      while (stack.length) remove()
      setStock(stock)
      home()
    }
  }
  $('finishes').innerHTML = '<p>手记材质</p><div class="choices">' + choices + '</div>'
  function setStock(k: string, remember = false) {
    stock = stocks.includes(k) ? k : showcase ? 'washi' : 'glass'
    desk.setStyle(stock === 'glass')
    dlg.dataset.finish = stock
    dlg
      .querySelectorAll<HTMLButtonElement>('[data-stock]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.stock === stock)))
    if (showcase) {
      const url = new URL(location.href)
      url.searchParams.set('finish', stock)
      try {
        history.replaceState(null, '', url)
      } catch {}
      ;($('tryLive') as HTMLAnchorElement).href = './?finish=' + stock + (j.branch ? '&mode=coast' : '')
    } else if (remember)
      try {
        localStorage.setItem('natsu-maple-rail.railStock11', stock)
      } catch {}
  }
  const canReserve = () =>
    !state.film &&
    !preview() &&
    !j.outside &&
    !j.landed &&
    j.phase !== 'closing' &&
    j.phase !== 'start' &&
    !j.inDoor &&
    !j.guestAtDoor
  function reserve() {
    if (!canReserve()) return
    j.hold = !j.hold
    state.version++
    refreshSwitch()
    update(true)
    if (!dlg.open)
      notice(
        j.hold && j.ops
          ? '已预约到站提醒'
          : j.hold
            ? '已预约在' + station() + '下车 · 到站后列车等候'
            : '下车预约已取消',
      )
  }
  function goBack() {
    if (j.lakeside && j.ops && !j.home.length) {
      if (dlg.open) page('walkBack')
      else open('walkBack')
      return
    }
    const start = !j.home.length
    if (!start) j.home = []
    else if (!j.returnHome()) {
      if (dlg.open) close()
      notice('请先走到路面中央，再打开手记带路')
      return
    }
    if (dlg.open) close()
    if (start && !state.play) $('play').click()
    notice(start ? '沿原路返回 · 移动或按 E 取消' : '已取消带路')
  }
  const desk = spatial(v, showcase, {
    open,
    page,
    reserve,
    canReserve,
    returnTrip: goBack,
    close: () => close(),
    album: (station) => gallery(push, finishShot, showcase, undefined, station),
    leave: () => {
      if (j.leave()) {
        if (dlg.open) close()
        if (!state.play) $('play').click()
      }
    },
  })
  setStock(stock, params.has('finish'))
  $('upPage').innerHTML = g('back')
  $('tune').innerHTML = g('settings')
  $('dismiss').innerHTML = g('close')
  const close = () => {
    if (dlg.open) dlg.close()
    cleanup()
  }
  function remove() {
    const q = stack.pop()
    if (!q) return
    q.dispose?.()
    if (q.body.classList.contains('records')) {
      const e = pages.querySelector('[data-page=records] small')
      if (e) e.textContent = lastRecord()
    }
    if (q.body === prefs) {
      prefs.hidden = true
      dlg.append(prefs)
    } else q.body.remove()
  }
  let source: HTMLElement | undefined, after: (() => void) | undefined
  function cleanup() {
    if (dlg.open || !stack.length) return
    while (stack.length) remove()
    $('resume').onclick = null
    $('extra').replaceChildren()
    scene.classList.remove('reading')
    state.menu = false
    state.liveGuide = false
    desk.page(false)
    state.version++
    if (!state.film || desk.enabled) {
      update(true)
      awake()
      source?.focus({ preventScroll: true })
    }
    const next = after
    after = undefined
    next?.()
  }
  dlg.onclose = cleanup
  const savePage = showcase ? null : records(v, notice, close)
  function show(returning = false) {
    const p = stack[stack.length - 1]
    const home = p.body.classList.contains('home')
    caseEl.classList.toggle('homePage', home)
    caseEl.classList.toggle('leafOpen', p.body.classList.contains('leafPanel'))
    if (!home) state.liveGuide = false
    p.body.hidden = false
    $('heading').textContent = p.title
    $('seal').hidden = !home
    $('seal').textContent = seasons[v.season]
    $('tune').hidden = !home
    $('upPage').hidden = home
    $('resume').innerHTML = p.label
    $('resume').onclick = p.go
    $('extra').replaceChildren(...p.extras)
    if (!dlg.open) dlg.showModal()
    desk.page(home)
    if (returning) p.body.dispatchEvent(new Event('leafreturn'))
    p.body.scrollTop = p.scroll
    if (
      (stack.length > 1 || returning) &&
      p.body.animate &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      p.body.animate(
        [
          { opacity: 0.12, transform: 'translateX(' + (returning ? -10 : 11) + 'px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 212, easing: 'ease-out' },
      )
    if (returning && p.trigger?.isConnected) p.trigger.focus({ preventScroll: true })
    else $('heading').focus({ preventScroll: true })
  }
  function push(
    title: string,
    body: HTMLElement,
    label: string,
    go: () => void,
    dispose?: () => void,
    extras: HTMLButtonElement[] = [],
  ) {
    const prev = stack[stack.length - 1]
    if (prev) {
      prev.trigger = document.activeElement as HTMLElement
      prev.scroll = prev.body.scrollTop
      prev.body.hidden = true
    }
    stack.push({ title, body, label, go, dispose, extras, scroll: 0 })
    pages.append(body)
    show()
  }
  const back = () => {
    if (stack.length <= 1) close()
    else {
      remove()
      const prev = stack[stack.length - 1]
      if (
        prev.body.classList.contains('home') &&
        prev.body.classList.contains('glassHome') !== desk.enabled
      ) {
        remove()
        home()
      } else show(true)
    }
  }
  dlg.oncancel = (e) => {
    e.preventDefault()
    back()
  }
  dlg.addEventListener('keydown', (e) => {
    if (e.isComposing) {
      e.stopPropagation()
      return
    }
    if (e.key === 'Escape') {
      e.stopPropagation()
      e.preventDefault()
      if (!e.repeat) back()
    }
  })
  $('upPage').onclick = back
  $('dismiss').onclick = close
  $('tune').onclick = () => page('settings')
  dlg.addEventListener('click', (e) => {
    const target = (e.target as Element).closest<HTMLButtonElement>('button')
    if (target?.dataset.page) page(target.dataset.page)
    if (target?.dataset.stock) {
      setStock(target.dataset.stock, true)
      if (showcase && caseEl.classList.contains('homePage')) {
        remove()
        home()
      }
    }
  })
  const finishShot = () => {
    if (state.film || showcase) {
      page('journeys')
      return
    }
    if (!v.photo) after = camera
    close()
  }
  function switching() {
    if (!canReserve()) return
    const b = document.createElement('button')
    b.setAttribute('role', 'switch')
    b.className = 'reserve'
    b.onclick = reserve
    return b
  }
  function refreshSwitch() {
    for (const b of pages.querySelectorAll<HTMLButtonElement>('.reserve')) {
      b.innerHTML = `<span>在${station()}下车<small>${j.ops ? '到站提醒 · 按时刻表发车' : j.hold ? '已预约 · 到站后列车会等你' : '开启后，到站时列车会等你'}</small></span><i>${g('check')}</i>`
      b.setAttribute('aria-checked', String(j.hold))
    }
  }

  function home() {
    if (desk.enabled) {
      push('乘车手记', desk.build(), showcase ? '合上手记' : '收起手记', close)
      update(true)
      return
    }
    const place = (n: string) => `<div class="place">${n}<small>${names[n]}</small></div>`
    const atStop = j.docked || j.phase === 'start' || j.phase === 'closing'
    const pass = mount(
      `<div class="ticket ${j.branch ? 'coastal' : ''}">
   <div class="print"><div class="stockRow">${g('train')}${coast()} <span>普通</span><em>${preview() ? '試乗券' : '乗車券'}</em></div>
    <div class="pair">${place(atStop ? station() : dest())}<i></i>${place(atStop ? dest() : station())}</div>
    ${plate(j.branch)}</div><div class="stub"></div>
   </div><div class="index">
   ${showcase || preview() || state.film ? '' : row('service', 'mark', v.sleeping ? '休息' : j.ops ? '时刻表与等车' : '列车怎么等我', v.carrying >= 0 ? '随身饮料' : time())}
   ${row('map', 'map', '线路与换乘', '水鏡换乘' + transfer())}
   ${row('sky', 'sky', '时令与天气', '<span class="weatherSummary"></span>')}
   ${!v.diary || showcase || state.film ? '' : row('leaf', 'mark', '这一趟', '旅行手账')}
   ${row('photos', 'photo', '旅行相册', '<span class="counter">读取中</span>')}
   ${row('records', 'mark', '旅行存档', showcase ? '试样未记录' : preview() ? '试乘不存档' : lastRecord())}
   </div>`,
      'home',
    )
    const sw = switching(),
      stub = pass.querySelector<HTMLElement>('.stub')!
    if (sw) stub.append(sw)
    else if (preview()) stub.append(button('30 秒试乘 · 选择旅程 ' + g('next'), () => page('journeys')))
    else if (j.outside)
      stub.append(
        button(g('turn') + (j.home.length ? '取消带路' : '沿原路返回列车'), () => {
          if (j.ops) return goBack()
          const go = !j.home.length
          if (!go) j.home = []
          else if (!j.returnHome()) {
            stub.textContent = '请先走到路面中央，再打开手记带路'
            return
          }
          close()
          notice(go ? '沿原路返回 · 移动或按 E 取消' : '已取消带路')
        }),
      )
    else
      stub.textContent =
        j.inDoor || j.guestAtDoor
          ? '请先让出门区'
          : j.landed && j.docked
            ? '已上车 · 关门后继续旅程'
            : phases[j.phase]
    const extras = []
    if (!state.play)
      extras.push(
        button('播放 ' + g('play'), () => {
          if (!state.play) $('play').click()
          close()
        }),
      )
    if (!j.ops && j.docked && !j.outside && !j.busy && !j.inDoor && !j.guestAtDoor && !preview()) {
      extras.push(
        button('关门发车 ' + g('arrow'), () => {
          if (j.leave()) {
            close()
            if (!state.play) $('play').click()
          }
        }),
      )
      if (j.seat && j.landed)
        extras.unshift(
          button('起身', () => {
            j.stand()
            close()
          }),
        )
    }
    push(
      '乘车手记',
      pass,
      g('arrow') +
        (showcase ? '合上手记' : j.outside ? '继续散步' : j.docked || !state.play ? '回到画面' : '收起手记'),
      close,
      undefined,
      extras,
    )
    refreshSwitch()
    const count = pass.querySelector<HTMLElement>('.counter')!
    if (showcase) count.textContent = '沿线原片'
    else
      operation('readonly', (s) => s.count())
        .then((n) => (count.textContent = n + ' 张'))
        .catch(() => (count.textContent = '读取受限'))
    update(true)
  }
  function map() {
    const stop = (n: string, s: string, style = '') =>
      `<li class="${style} ${station() === n && !preview() && !state.film ? 'current' : ''}"><b>${n}</b>${preview() || state.film ? '' : station() === n ? ' <em>' + (j.ops && j.outside ? '本站' : phases[j.phase]) + (j.outside ? ' · 站外' : ' · ' + side() + '侧开门') + '</em>' : ''}<small>${s}</small></li>`

    const d = mount(
      `<div class="legend"><b>青楓線 · 环线</b><b>潮風線 · 往返</b></div>
  <p>${state.film ? '观景影片 · 实时三维中可下车与换乘' : preview() ? '试乘片段 · 循环不停站' : j.outside ? where(v).place + (j.ops ? ' · 按班次运行' : ' · 列车等候中') : coast() + '　' + (j.docked ? '停靠 ' + station() : '开往 ' + station())}</p>
  <ol class="routeLine">
  ${stop('青楓口', '山间神社 · 青枫林道')}
  ${stop('富士見', '车窗观景段 · 不停车。青楓口往水鏡方向看左窗。', 'passing')}
  ${stop('水鏡', '① 青楓線　步行换乘　② 潮風線', 'hub')}
  ${stop('汐見', '海滨小镇 · 沙滩 · 渔港', 'end')}
  </ol><div class="instructionCard">${g('turn')}<div>${direction()}</div></div>`,
      'routeMap',
    )
    const sw = switching()
    if (sw) d.append(sw)
    if (j.ops) d.prepend(times())
    push('线路与换乘', d, g('map') + '站内指引', () => page('transfer'))
    refreshSwitch()
  }
  const dayName = (t: number) => '第 ' + (1 + Math.floor(t / day)) + ' 天　' + timeText(t)
  function option(d: HTMLElement, label: string, note: string, go: () => void) {
    const b = button('<span>' + label + '<small>' + note + '</small></span>' + g('next'), go)
    b.className = 'serviceOption'
    d.append(b)
  }
  function confirmRest(label: string, target: number, late: boolean, details: string) {
    const d = mount(
      '<p class="dateInk">' +
        dayName(v.now) +
        '　→　' +
        dayName(target) +
        '</p><p>' +
        details +
        '</p><p>留在原处，季节和天气设置不变。' +
        (!j.ops ? '醒来后沿用原时间流速。' : '两条线会一起走到新的时刻。') +
        '</p>',
      'serviceBody',
    )
    push(
      label,
      d,
      '确认休息',
      () => {
        if (!v.waitFor(target, late)) {
          back()
          return
        }
        close()
        if (!state.play) $('play').click()
        state.version++
      },
      undefined,
      [button('取消', back)],
    )
  }
  function times() {
    const o = j.ops!,
      d = mount(
        '<p class="dateInk">' + station() + '駅　／　' + dayName(o.now) + ' · 暂停</p>',
        'serviceBody',
      )
    for (const i of j.routes) {
      const a = o.board(i, j.siteId)
      const id = j.siteId
      const row = mount(
        '<h3>' +
          a.name +
          '</h3><strong>' +
          a.pair +
          '</strong><p>' +
          a.status +
          '　·　' +
          o.limits(i, id) +
          (a.through ? '</p><p>' + a.through : '') +
          '</p>',
        'serviceRun',
      )
      d.append(row)
      if (j.lakeside) {
        const ready = o.cars[j.line].until + (o.cars[j.line].v > 0 ? -42 : 0)
        if (i !== j.line || j.outside) {
          const gap =
            a.departure - 3.51 - o.now - (!j.outside && j.velocity > 0 ? Math.max(0, ready + 2.99) : 0)
          row.append(
            mount(
              a.future
                ? '今晚已无接续班次。'
                : (gap < 35
                    ? '从另一站台步行时间紧，' + (a.last ? '留意末班。' : '可以等下一趟。')
                    : '换乘请预留约 35 秒。') + (a.last ? '这是今天的末班。' : ''),
              'transferTime',
            ),
          )
        }
      }
      if (j.outside && !j.busy && !j.home.length && !j.inDoor) {
        const night = a.future || (a.first && a.departure % day < 32400)
        const r = night ? a : o.next(i, id).find((n) => n.arrival > o.now + 1)
        if (r && (j.seat || night) && !v.sleeping) {
          const end =
            night && (r.arrival < o.now || r.departure - r.arrival > 1800) ? r.departure - 65 : r.arrival - 30
          const goal = night
            ? a.future
              ? '等到明早首班'
              : '等到今晨首班'
            : a.arrival <= o.now
              ? '等下一趟进站'
              : '等到下一班'
          if (end > o.now + 1)
            option(row, goal, dated(o.now, r.departure) + ' 发车 · ' + timeText(end) + ' 结束休息', () =>
              confirmRest(
                goal,
                end,
                night,
                a.name +
                  '　' +
                  dated(o.now, r.departure) +
                  ' 发车。' +
                  (end < r.arrival ? '提前 30 秒看车进站。' : '车在本站过夜。'),
              ),
            )
          else row.append(mount('已经快到了，坐一会儿就能看见。', 'transferTime'))
        } else if (!v.sleeping && !j.seat)
          row.append(mount('在长椅上坐下，可提前等到下一班。', 'transferTime'))
      }
    }
    return d
  }
  function servicePage(k: string) {
    if (k === 'walkBack') {
      const d = mount('<p>沿原路走回站台，在安全线内候车。途中按 E 可停下。</p>', 'serviceBody')
      for (const i of [0, 1])
        option(d, headingTo(i, 1), j.ops?.board(i, 1).pair || '', () => {
          if (j.returnHome(!!i)) {
            close()
            if (!state.play) $('play').click()
          }
        })
      push('返回哪座站台', d, '取消', back)
      return
    }
    if (k === 'sleep' && v.sleeping) {
      const now = v.now,
        tomorrow = (Math.floor(now / day) + 1) * day
      const d = mount(
        '<p class="dateInk">潮の宿　／　' +
          dayName(now) +
          '</p><p>' +
          (j.ops ? '港边的列车仍按时来往。' : '回去时，汐見的列车会等你。') +
          '</p>',
        'serviceBody',
      )
      const rest = (text: string, dest: number, detail: string) =>
        option(d, text, dayName(dest), () => confirmRest(text, dest, false, detail))
      rest('休息半小时', now + 1800, '小睡 30 分钟。')
      const morning = tomorrow - (now % day < 7 * 3600 - 1 ? day : 0) + 7 * 3600
      rest('睡到' + (morning < tomorrow ? '今晨' : '明早') + '七点', morning, '在原来的和室醒来。')
      if (j.ops) {
        const plan = j.ops.wake()
        if (plan.missed)
          d.append(mount('今天的首班预计赶不上或已开出。可选下一趟，或等到明早。', 'transferTime'))
        for (const train of plan.choices) {
          const label =
            (train.first ? '赶首班车' : '赶下一趟') + ' · ' + dated(now, train.departure) + ' 发车'
          const info =
            '起床 ' +
            dayName(train.wake) +
            '。汐見 → 水鏡，发车 ' +
            dayName(train.departure) +
            '。步行约 125 秒，另余 ' +
            Math.floor(train.departure - train.wake - 125) +
            ' 秒起身和上车。'
          option(d, train.leave ? '现在出发 · ' + label : label, info, () => {
            if (!train.leave) return confirmRest(label, train.wake, false, info)
            push(
              '现在出发',
              mount('<p>' + info + '</p>', 'serviceBody'),
              '起身回站',
              () => {
                close()
                j.act()
              },
              undefined,
              [button('取消', back)],
            )
          })
        }
      }
      push('海边的一晚', d, '继续躺着', close)
      return
    }
    const o = j.ops,
      d = mount('', 'serviceBody')
    if (v.sleeping) option(d, '潮の宿 · 休息', '小睡、过夜或赶首班', () => servicePage('sleep'))
    if (v.carrying >= 0)
      option(d, '打开随身饮料', '合上手记后也可以按 B', () => {
        close()
        v.inspectCarry()
      })
    if (o) d.append(times())
    if (j.coastEnd)
      d.append(mount('<p>商店开门时间为 06:00–20:00。沿沙滩走到木路转角，朝陆地一侧找「潮の宿」。</p>'))
    d.append(
      mount(
        '<h3>列车怎么等我</h3><p>' +
          (j.changing
            ? '已预约切换。等列车安全停靠后生效，水鏡要等两列都停好。'
            : o
              ? '时刻表旅行 · 按 1 倍时间运行。预约只提醒下车。调速、调时请先回随心旅行。'
              : '随心旅行 · 下车后原车等你，时间流速和车速由你决定。') +
          '</p>',
      ),
    )
    option(
      d,
      j.changing ? '取消切换' : o ? '改为随心旅行' : '改为时刻表旅行',
      o ? '在本站接上列车，或等下一次安全停靠。' : '1 倍时间，列车自行离开。按 T 或点手记的时间看下一班。',
      () => {
        const pending = j.changing
        j.changeMode()
        close()
        state.version++
        notice(
          j.changing
            ? '已预约 · 列车安全停靠时切换'
            : pending
              ? '已取消切换'
              : j.ops
                ? '时刻表旅行 · 按 T 查看班次'
                : '随心旅行 · 列车在站等候',
        )
      },
    )
    push(o ? '时刻表与等车' : '旅程设置', d, '回到画面', close)
  }
  async function flip(k: string, id?: number) {
    const diary = v.diary
    if (!diary || state.film || showcase || preview()) return
    const loading = mount('正在翻页…', 'leafPanel')
    push('这一趟', loading, '返回', back)
    try {
      const { notebook } = await import('./scrapbook')
      if (stack.at(-1)?.body !== loading) return
      const view = notebook(diary, push, back, close)
      remove()
      if (k === 'stamp' && v.pad) view.stamp()
      else if (id) await view.card(id)
      else view.read()
    } catch {
      loading.textContent = '未能翻开，请检查网络后重试。'
    }
  }
  darkroom.postcard = (id) => flip('leaf', id)
  function page(k: string, id?: number) {
    if (k === 'leaf' || k === 'stamp') {
      void flip(k, id)
      return
    }
    if (
      !state.film &&
      !showcase &&
      !preview() &&
      (k === 'service' || (k === 'board' && j.ops) || k === 'sleep' || k === 'walkBack')
    )
      return servicePage(k)
    if (k === 'shutter') finishShot()
    else if (k === 'prints') gallery(push, finishShot, true)
    else if (state.film && k === 'settings') {
      const body = mount(
        '<h3>观景影片</h3><button class="flat" id="filmFloat"></button><button class="flat" id="filmFull">全屏显示</button><button class="flat" data-page="films">选择影片</button><a class="linkRoute" href="./report.html">旅行指南</a>',
      )
      const drift = $('drift') as HTMLInputElement,
        item = body.querySelector<HTMLButtonElement>('#filmFloat')!
      const render = () => {
        item.setAttribute('aria-pressed', String(drift.checked && !drift.disabled))
        item.textContent = '面板随视角轻移　' + (drift.checked && !drift.disabled ? '已开启' : '已关闭')
        item.disabled = drift.disabled
      }
      render()
      item.onclick = () => {
        drift.click()
        render()
      }
      body.querySelector<HTMLButtonElement>('#filmFull')!.onclick = () => $('screen').click()
      push('设置', body, '完成', back)
    } else if (state.film && (k === 'journeys' || k === 'sky' || k === 'films' || k === 'records')) {
      const body = mount('<p>历代观景影片可播放、暂停和全屏。自由探索、实时摄影与调整天气需要 WebGL 2。</p>')
      for (const [title, mode] of [
        ['青楓線 · 神社　4.10', 'film'],
        ['青楓線 · 湖畔　5.0', 'lake'],
        ['青楓線 · 夏日阵雨　7.0', 'lake&sky=rain'],
        ['潮風線 · 汐見　10.0', 'coast'],
      ]) {
        const a = document.createElement('a')
        a.className = 'linkRoute'
        a.textContent = title
        a.href = './?video=1&mode=' + mode
        linkTrip(a)
        body.append(a)
      }
      body.insertAdjacentHTML(
        'beforeend',
        '<a class="linkRoute" href="./public/film/guest12.mp4">12.0 光影与人间 · 乘客片段（影片）</a><a class="linkRoute" href="./?finish=glass">尝试进入实时列车</a><a class="linkRoute" href="./report.html">旅行指南</a>',
      )
      const live = body.querySelector<HTMLAnchorElement>('a[href="./?finish=glass"]')
      if (live) linkTrip(live)
      push('观景影片', body, '返回', back)
    } else if (k === 'menu') home()
    else if (k === 'map') map()
    else if (k === 'stroll') {
      const body = mount(`<div class="stroll"><p class="printName">潮風線　／　SHIOMI</p>
       <h3>从左侧下车，出站向海走</h3>
       <div class="stripMap"><b>汐見駅</b><span>商店街</span><b>沙滩</b></div>
       <p>出站直走，右手边是汐見商店。沿街下坡，穿过海边步道就到沙滩。</p>
       <p>面朝海往左，顺着防波堤走到渔港。沙滩尽头沿木路向左走，抬头找「潮の宿」的暖灯。回程沿商店街上坡。</p>
       <button class="flat" data-page="transfer">${g('turn')} 返程在水鏡换乘 ${g('next')}</button></div>`)
      push('汐見散步指南', body, '返回手记', back)
    } else if (k === 'transfer') {
      const body = mount(
        `<h3>水鏡駅 · 步行换乘</h3><p>${direction()}</p><div class="stripMap"><b>① 青楓線</b><span>有顶通道</span><b>② 潮風線</b></div><p>${j.branch ? '从汐見返回水鏡需在列车行进方向的右侧下车。' : '青楓線到站后从列车左侧下车。'}</p><h3>沿线站牌</h3><img class="timetable" alt="青楓線车内线路图" src="./public/mori/aomap.webp">`,
      )
      push(
        '站内指引',
        body,
        stack.at(-1)?.body.querySelector('.stroll')
          ? '返回散步指南'
          : stack.at(-1)?.body.classList.contains('home')
            ? '返回手记'
            : '返回线路图',
        back,
      )
    } else if (k === 'board')
      push(
        station() + '駅 · 时刻表',
        mount(
          `<img class="timetable" alt="${station()}时刻表" src="./public/mori/${j.station.board}.webp"><p>自由探索期间，列车会在本站等候。</p>`,
        ),
        '回到画面',
        close,
      )
    else if (k === 'settings') {
      $('servicePref').hidden = showcase || preview()
      $('servicePref').textContent = '列车怎么等我　·　' + (j.ops ? '时刻表旅行' : '随心旅行') + '　›'
      const ann = $('announce') as HTMLInputElement
      ann.checked = v.announce
      ann.onchange = () => (v.announce = ann.checked)
      if (showcase) {
        push(
          '手记设置',
          mount(
            '<h3>选择手记材质</h3><div class="choices">' +
              choices +
              '</div><p>这里使用游戏原片试排。前往实景后，手记设置中还可以调整画质、音量和操作。</p><button class="flat" data-page="journeys">选择旅程</button>',
          ),
          '返回手记',
          back,
        )
        setStock(stock)
      } else push('设置', prefs, '完成', back)
    } else if (k === 'sky') {
      const d = draft(v)
      push(
        '时令与天气',
        d.panel,
        g('check') + '应用' + (showcase ? '到手记' : ''),
        () => {
          if (!showcase && j.velocity < 0.2) holdScene(460)
          const alert = d.apply()
          if (alert) notice(alert)
          update(true)
          back()
        },
        undefined,
        [button('取消', back)],
      )
    } else if (k === 'photos') gallery(push, finishShot, showcase, id)
    else if (k === 'records') {
      if (preview() || !savePage)
        push(
          '旅行存档',
          mount(
            '<p>' +
              (showcase ? '材质试样不会读取或修改你的进度。' : '试乘片段不记录进度。') +
              ' 开始自由旅行后，可以在此管理自动进度与手动存档。</p>',
          ),
          '返回',
          back,
        )
      else push('旅行存档', savePage(), '完成', back)
    } else if (k === 'journeys') {
      const dests = [
        '自由旅行',
        '林间试乘 · 30 秒',
        '湖畔试乘 · 青楓口至水鏡',
        '海岸试乘 · 水鏡至汐見',
        '时刻表 · 青楓口出发',
        '时刻表 · 水鏡换乘',
        '时刻表 · 汐見傍晚',
      ]
      const body = mount('<p>选择后将打开新的旅程。原手动存档和相册会保留。</p>')
      for (const [i, mode] of ['', 'preview', 'lake', 'coast', 'service', 'transfer', 'inn'].entries()) {
        const a = document.createElement('a')
        a.textContent = dests[i]
        a.className = 'linkRoute'
        a.href = './?finish=' + stock + (mode ? '&mode=' + mode : '')
        a.appendChild(mount(g('arrow')))
        linkTrip(a)
        body.append(a)
      }
      push('选择旅程', body, '返回', back)
    }
  }
  function open(k = 'menu', id?: number) {
    if ((state.film && !desk.enabled) || dlg.open) return
    source = document.activeElement as HTMLElement
    state.menu = true
    closeTools()
    release()
    $('instruction').hidden = true
    scene.classList.remove('pure')
    scene.classList.add('reading')
    page(k, id)
  }
  darkroom.view = (id) => open('photos', id)
  for (const [id, k] of Object.entries({
    guide: 'menu',
    routeBtn: 'map',
    weatherBtn: 'sky',
    lineMark: 'map',
    climateBtn: 'sky',
  })) {
    $(id).onclick = () => {
      if (!showcase && !state.film) actions.activate()
      open(k)
    }
  }
  $('takeBtn').onclick = camera
  if (showcase) actions.esc = () => open()
  for (const id of ['hud', 'arrival', 'quietView', 'takeBtn', 'routeBtn', 'weatherBtn']) $(id).hidden = false
  const hud = $('arrival')
  let last = '',
    lastTick = -1e5,
    near = false,
    oldPhase = '',
    faded = 0
  function update(force = false) {
    const now = performance.now()
    desk.update()
    if (!force && now - lastTick < 155) return
    lastTick = now
    const night = v.calendar.hour < ticks(v.season)[0] - 0.4 || v.calendar.hour > ticks(v.season)[4]
    const at = j.outside ? where(v).place : station()
    const key = [
      ink(),
      time(),
      j.lineName,
      at,
      j.phase,
      j.dir,
      j.hold,
      preview(),
      j.landed,
      j.seat,
      state.film,
      j.travel % loop >= 640 && j.travel % loop < 801,
      night,
    ].join(',')
    if (!force && last === key) return
    last = key
    const mountTag = j.outside ? '步行' : preview() ? '沿线试乘' : phases[j.phase]
    scene.classList.toggle('ashore', j.outside)
    scene.classList.toggle('sitting', j.seat)
    dlg.classList.toggle('night', night)
    $('lineMark').innerHTML =
      g('train') + '<div>' + coast() + '<small>' + (j.branch ? 'Shiokaze' : 'Aokaede') + ' Line</small></div>'
    $('climateBtn').innerHTML =
      g(
        [3, 4, 5].includes(v.calendar.weather)
          ? 'rain'
          : night
            ? 'moon'
            : v.calendar.weather === 0
              ? 'sun'
              : 'sky',
      ) +
      time() +
      '<span>' +
      ink() +
      '</span>'
    const note = j.branch || j.travel % loop < 640 || j.travel % loop >= 801 ? '' : '左窗可见富士山'
    const transferText = j.lakeside ? '可换乘' + transfer() : ''
    const hint = preview()
      ? '30 秒循环 · 不停站'
      : j.outside
        ? j.lakeside && at !== '水鏡湖'
          ? direction()
          : j.ops
            ? '按 T 查看下一班'
            : '列车等候中'
        : [
            g('door') + side() + '侧开门',
            j.hold && !j.landed ? '已预约' : j.landed ? (j.ops ? '按班次发车' : '列车等候中') : '',
            note || (transferText && g('turn') + transferText),
          ]
            .filter(Boolean)
            .join('<i></i>')
    hud.innerHTML = `<div>${mountTag} ${mountTag === '下一站' ? '<span>Next stop</span>' : ''}</div><strong>${preview() ? '青枫林' : at}</strong> <small>${!preview() && !j.outside ? names[at] : ''}</small><p>${hint}</p>`
    dlg.querySelectorAll('.weatherSummary').forEach((el) => (el.textContent = ink() + '　' + time()))
    $('seal').textContent = seasons[v.season]
    if (state.film) {
      const dest = j.branch ? '汐見' : params.get('mode') === 'lake' ? '水鏡' : '青枫林'
      $('climateBtn').setAttribute('aria-label', '选择观景影片')
      hud.innerHTML =
        '<div>观景影片</div><strong>' + dest + '</strong><small>' + (names[dest] || 'Aokaede') + '</small>'
    }
    if (!j.outside && !preview() && (j.phase !== oldPhase || !!note !== near)) {
      if (oldPhase) signal()
      oldPhase = j.phase
      near = !!note
    }
  }
  function signal() {
    scene.classList.add('call')
    clearTimeout(faded)
    faded = window.setTimeout(() => scene.classList.remove('call'), 4000)
  }
  update()
  return {
    open,
    update,
    signal,
    film: () => {
      if (!desk.enabled) setStock('glass')
      update(true)
    },
  }
}
