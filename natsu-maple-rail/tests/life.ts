// Input-only run. All samples come from the production capsule and train controls.
import { j, log, onStep, step, wait, go, look } from './ride'
import { Journey, turn } from '../src/journey'
import { Visit } from '../src/visit'
import { snapshot, restore } from '../src/memory'
import { Ops, day, timeText } from '../src/timetable'
import { dockPath, length } from '../src/coast'
import { V, kmh } from '../src/track'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const dir = process.env.LIFE_DIR
const save = (key: string, val: any) => dir && fs.writeFileSync(dir + '/' + key + '.json', JSON.stringify(val))
const v = new Visit(j),
  scenes: any[] = [],
  fps = 8,
  trace: any[] = [],
  sample: any[] = []
let recording = false,
  frames: any[] = [],
  audio: any[] = [],
  area = '',
  n = 0
function mark(label: string, snap = true) {
  area = label
  const f = structuredClone(log.at(-1))
  f.area = label
  if (snap) scenes.push(f)
  trace.push([
    label,
    +j.seconds.toFixed(2),
    timeText(v.now),
    j.eye.p.toArray().map((n) => +n.toFixed(3)),
    j.outside,
    j.seat,
    j.ops?.cars.map((c) => [c.phase, +c.s.toFixed(2)]),
  ])
}
function movie(key: string) {
  recording = false
  save(key, frames)
  save(key + '-audio', audio)
  frames = []
  audio = []
  n = 0
}
j.onCue = j.onStep = (q) => {
  if (recording) audio.push([j.seconds, q])
}
onStep((f) => {
  v.calendar.step(1 / 60, v.season)
  v.step(1 / 60)
  j.hour = v.calendar.hour
  f.moment = v.frame()
  f.area = area
  if (recording && Math.floor((++n * fps) / 60) > frames.length) frames.push(f)
  if (log.length % 15 === 0 && area) sample.push(f)
  if (log.length > 1800) log.splice(0, 900)
})
function until(cond: () => boolean, seconds = 500) {
  const start = j.seconds
  while (!cond() && j.seconds - start < seconds) step()
  assert(cond(), 'timeout ' + area + ' ' + j.label + ' ' + timeText(v.now))
}
function walk(...path: number[][]) {
  for (const [x, z] of path) {
    for (let a = 0; a <= 1500; a++) {
      const dx = x - j.eye.p.x,
        dz = z - j.eye.p.z,
        d = Math.hypot(dx, dz)
      if (d < 0.072) break
      if (a === 1500) throw Error('stuck ' + area + ' ' + [...j.eye.p.toArray()] + ' to ' + [x, z])
      if (d > 0.45)
        j.look(
          Math.min(0.022, Math.max(-0.022, turn(j.targetYaw, Math.atan2(-dx, -dz)))),
          (-0.087 - j.targetPitch) * 0.055,
        )
      const r = j.eye.yaw
      step((-Math.sin(r) * dx - Math.cos(r) * dz) / d, (Math.cos(r) * dx - Math.sin(r) * dz) / d)
    }
  }
  wait(0.34)
}
function use(want = '') {
  assert(
    v.prompt.includes(want),
    'expected ' + want + ' at ' + j.eye.p.toArray() + ' got ' + v.prompt + ' ' + v.near,
  )
  v.act()
  wait(1.13)
}
function out(z = 5.135) {
  if (j.seat) use('起身')
  walk([-0.15, z])
  look(1.57, -0.07, 0.87)
  until(() => j.docked)
  if (j.seaCar) {
    for (let i = 0; i < 140 && !j.outside; i++) step(1)
    walk([-14, z - 25])
  } else walk([-3.38, z])
  assert(j.outside)
}
function board(line: number) {
  const second = line === 1 && j.lakeside
  look(-1.57, -0.09, 0.77)
  until(() => j.canBoard(!!line))
  for (let i = 0; j.outside && i < 190; i++) step(1)
  assert(!j.outside && j.line === line, 'boarding ' + j.eye.p.toArray())
  walk([-0.25, 5.135])
  assert(!j.inDoor)
}
function reset(mode: string) {
  const { onCue, onStep, onMessage } = j
  Object.assign(j, new Journey(), { onCue, onStep, onMessage })
  Object.assign(v, new Visit(j))
  if (mode !== 'free') j.startService(mode)
  v.calendar.hour = j.hour
  area = ''
  log.length = 0
}
function waitTrain(line: number) {
  const target = j.ops!.next(line, j.siteId).find((a) => a.arrival > v.now + 31)!.arrival - 30
  wait(0.33)
  const p = j.eye.p.clone(),
    rot = j.eye.yaw
  assert(v.waitFor(target))
  wait(4.1)
  assert(p.distanceTo(j.eye.p) < 0.001 && Math.abs(turn(rot, j.eye.yaw)) < 0.001)
}
function transfer() {
  reset('transfer')
  recording = true
  wait(0.64)
  mark('水鏡进站')
  out(-5.135)
  walk([-2.58, -10.77])
  look(0.495, 0.028, 0.93)
  mark('水鏡双车')
  wait(5.4)
  mark('错过潮風線')
  look(2.99, 0.016, 1.79)
  walk([-3.35, 0], [-7.12, 0])
  look(3.07, 0.11, 0.73)
  mark('换乘通道')
  walk([-7.15, 3.9], [-8, 4.25])
  look(-1.49, -0.04, 1)
  use('长椅')
  mark('水鏡候车室')
  assert(j.seat && !j.canBoard(true))
  look(-2.72, 0.203, 1.5)
  mark('双线发车牌')
  save('waiting', JSON.parse(snapshot(v)))
  look(-1.69, 0.044, 1.1)
  waitTrain(1)
  mark('进站前')
  wait(2)
  use('起身')
  walk([-7.15, 4.25], [-7.15, 0], [-14, 0], [-14, -19.865])
  look(-0.385, 0, 1.2)
  until(() => j.canBoard(true))
  mark('潮風到站')
  board(1)
  mark('海线站立')
  walk([-0.05, 2.18])
  look(1.13, 0.03, 1.25)
  use('坐下')
  j.preset(0)
  wait(1.5)
  until(() => j.velocity > 13)
  wait(3)
  mark('海线发车')
  movie('miss')
  area = ''
  until(() => j.docked)
  assert(j.coastEnd)
}
function inn() {
  reset('inn')
  recording = true
  wait(0.3)
  mark('汐見黄昏')
  out()
  walk([-3.39, 0], [-13, 0], [-22, 0])
  mark('街角')
  walk([-30, 0])
  look(0, 0.246, 1.12)
  mark('营业')
  walk([-30, -6.23], [-32.124, -6.84])
  look(1.58, -0.223, 1.04)
  mark('冷柜')
  use('冷柜')
  mark('拉开冷柜')
  v.buyBottle(1)
  wait(1.24)
  mark('青空汽水')
  v.dismiss()
  wait(0.88)
  assert(v.carrying === 1)
  walk([-30, -6.52], [-30, 0], [-47, 1], [-49.19, 0.22])
  use('长椅')
  look(1.625, 0.02, 1)
  mark('海边休息')
  v.inspectCarry()
  wait(1)
  use('饮用')
  wait(1.6)
  assert(v.carrying === -1)
  recording = false
  // Wait for the return service, in the seat, then watch it depart.
  waitTrain(1)
  wait(36)
  assert(j.canBoard(true))
  look(-1.56, 0, 1)
  until(() => j.ops!.cars[1].until < 6)
  recording = true
  wait(12)
  mark('路口送车')
  recording = false
  for (let i = 0; i < 32 && j.hour < 20.09; i++) {
    waitTrain(1)
    wait(35)
  }
  assert(j.hour >= 20)
  recording = true
  use('起身')
  walk([-47, 1], [-30, 0])
  look(0, 0.246, 1)
  mark('打烊')
  recording = false
  walk([-47, 1], ...dockPath.slice(5, 11).map((p) => [p.x, p.z]))
  recording = true
  walk([-75, 65.43])
  look(-2.12, 0.014, 1.1)
  mark('旅宿外')
  walk([-67, 66.34])
  look(Math.PI, -0.04, 0.85)
  use('拉开旅宿门')
  walk([-67, 68.46])
  look(0, -0.1, 1)
  use('合上旅宿门')
  walk([-67, 71.53])
  look(2.86, -0.19, 1.15)
  mark('和室')
  walk([-69.8, 71.82], [-69.8, 73.28])
  look(1.57, 0.03, 1)
  use('拉开障子')
  walk([-69.81, 74.38])
  look(1.83, -0.01, 1.06)
  use('窗边')
  mark('港灯')
  v.togglePhoto()
  wait(1)
  assert(v.photo)
  mark('室内摄影')
  v.togglePhoto()
  const saved = snapshot(v)
  save('guest', JSON.parse(saved))
  restore(v, saved)
  assert(j.seat && j.suite.screen)
  use('起身')
  walk([-69.81, 72.1], [-66.37, 72.1], [-66.48, 76.59])
  look(-2.49, -0.729, 1.18)
  use('熄灭')
  mark('熄灯')
  walk([-65.93, 76.02])
  use('躺下')
  assert(v.sleeping)
  look(1.54, 0.023, 1.18)
  mark('入夜')
  const first = j.ops!.next(1, 2, day - 1)[0]
  assert(v.waitFor(first.departure - 171))
  wait(5.35)
  mark('朝光')
  const start = v.now
  use('起身')
  walk([-66.47, 72.1], [-67, 71.5], [-67, 68.39])
  look(0, -0.04, 0.9)
  use('拉开旅宿门')
  walk([-67, 66], [-84, 66])
  mark('早晨海岸')
  recording = false
  walk(
    ...dockPath
      .slice(2, 10)
      .reverse()
      .map((p) => [p.x, p.z]),
  )
  recording = true
  walk([-13, 0], [-3.35, 0], [-3.35, 5.135])
  look(-2.19, 0.02, 1.2)
  mark('清晨回站')
  console.log('walk', v.now - start, 'margin', first.departure - v.now)
  assert(v.now < first.departure - 5)
  board(1)
  until(() => j.velocity > 12)
  wait(1.75)
  mark('清晨返程')
  recording = false
  area = ''
  until(() => j.docked)
  out()
  walk([-14, 0], [-3.38, 0], [-3.38, 5.135])
  board(0)
  until(() => j.docked && j.station.m === 270)
  mark('回到青楓口', false)
  movie('night')
}

// Legacy save is emitted by the 14.0 controller at its first open platform.
import { section, sh, length as trail, run } from '../src/path'
import { Calendar } from '../src/almanac'
function unhurried() {
  reset('free')
  restore(v, fs.readFileSync('tests/fixtures/stop14.json', 'utf8'))
  assert(j.docked && !j.ops)
  out(-5.135)
  walk(
    [-3.35, 1],
    [-9.25, 1],
    ...Array.from({ length: 75 }, (_, i) => section((trail * i) / 74).p)
      .concat([sh(0, 0), sh(0, run + 2.9)])
      .map((p) => [p.x, p.z]),
  )
  mark('旧档 · 神社', false)
  assert(j.docked && j.returnHome())
  until(() => !j.home.length)
  assert(!j.outside)
  walk([0, 2.2])
  look(1.28, 0, 0.6)
  use('坐下')
  use('继续')
  until(() => j.docked)
  out(-5.135)
  walk([-3.35, 0], [-14, 0], [-14, -19.865])
  board(1)
  walk([0, 2.15])
  use('坐下')
  use('继续')
  until(() => j.docked)
  assert(j.coastEnd)
  out()
  walk([-3.41, 0], ...dockPath.slice(1, 11).map((p) => [p.x, p.z]), [-67, 66.3])
  use('旅宿门')
  walk([-67, 71.5], [-66.43, 72.3], [-65.93, 76.02])
  use('躺下')
  assert(v.sleeping)
  assert(v.waitFor(day + 7 * 3600))
  wait(4.5)
  assert(j.date === 1 && j.docked && v.calendar.rate === 0)
  mark('随心 · 醒来', false)
  const awake = snapshot(v)
  use('起身')
  walk([-66.42, 72.1], [-69.82, 72.23], [-69.84, 73.38])
  look(1.57, 0, 0.72)
  use('拉开障子')
  walk([-69.89, 72.1], [-66.48, 72.1], [-66.4, 73.86])
  const view = (hour: number, weather: number, label: string) => {
    const a = new Calendar()
    a.hour = hour
    a.set(weather, 0, true)
    v.setWeather(0, a)
    wait(3.56)
    mark(label)
  }
  look(1.76, -0.156, 1.24)
  view(13.6, 0, '潮の宿 · 晴昼')
  view(15, 4, '潮の宿 · 午后雨')
  view(18.98, 0, '潮の宿 · 夕照')
  view(22, 3, '潮の宿 · 夜雨')
  walk([-66.48, 72.2], [-69.61, 72.15], [-69.84, 73.41])
  look(1.57, -0.02, 0.96)
  walk([-69.9, 74.4])
  look(2.005, 0.026, 0.92)
  use('窗边')
  view(6.34, 0, '窗边 · 早晨')
  view(18.939, 0, '窗边 · 入夜')
  restore(v, awake)
  assert(j.returnHome())
  until(() => !j.home.length)
  assert(!j.outside && j.coastEnd)
  mark('随心 · 回到汐見原车', false)
}
function platforms() {
  reset('free')
  j.startLake()
  wait(0.6)
  j.changeMode()
  use('起身')
  walk([-0.19, 5.135])
  until(() => j.docked)
  wait(0.2)
  out()
  for (const [x, z, angle] of [
    [-3.24, 11.19, -0.129],
    [-2.04, 10.85, 0.085],
    [-3.24, 7.79, -0.04],
    [-2.09, 5.4, -0.21],
    [-3.38, 0, 0],
    [-5, 0, 0.04],
  ]) {
    walk([x, z])
    look(angle, -0.026, 0.66)
    assert(j.canBoard(false) && j.canBoard(true))
    mark('水鏡两车同站')
  }
}
function dualPortrait() {
  reset('free')
  j.startLake()
  wait(0.6)
  j.changeMode()
  use('起身')
  walk([-0.19, -5.135])
  until(() => j.docked)
  wait(0.2)
  out(-5.135)
  for (const [x, z, angle] of [
    [-2.63, -4.92, 0.057],
    [-1.91, -4.82, 0.04],
    [-1.94, -5.88, 0.045],
    [-2.02, -6.78, 0.015],
    [-1.86, -3.39, 0.05],
    [-2.36, -1.21, 0.127],
  ]) {
    walk([x, z])
    look(angle, 0.007, 0.66)
    assert(j.canBoard(false) && j.canBoard(true))
    v.togglePhoto()
    assert(v.photo)
    v.photo.mm = 24
    wait(0.3)
    mark('两站台 · 24 mm')
    v.togglePhoto()
  }
}
function delays() {
  reset('service')
  use('起身')
  walk([-0.25, 5.135], [-1.184, 5.135])
  assert(j.inDoor)
  const before = j.ops!.next(0, 0)[0].end
  wait(34)
  assert(j.ops!.delay[0] > 2 && j.doors === 1)
  assert(j.ops!.next(0, 0)[0].end > before + 2)
  walk([-3.32, 5.135])
  const p = j.eye.p.clone()
  wait(16)
  assert(!j.canBoard(false) && j.eye.p.distanceTo(p) < 0.015)
  assert(!j.free(-1.44, 5.135))
  j.changeMode()
  assert(j.ops && j.changing)
  until(() => !j.ops)
  assert(j.docked && j.outside && j.hold)
  mark('门槛晚点与切换', false)
}
function connection() {
  reset('free')
  const a = new Calendar()
  a.hour = 19.96
  a.set(4, 0, true)
  v.setWeather(0, a)
  j.startLake()
  wait(0.6)
  j.changeMode()
  assert(j.changing)
  use('起身')
  walk([-0.19, -5.135])
  until(() => j.docked)
  wait(0.2)
  assert(j.ops)
  out(-5.135)
  walk([-3.4, 0], [-14, 0], [-14, -19.865])
  console.log('transfer margin', j.ops?.cars[1]?.until)
  assert(j.canBoard(true))
  mark('雨夜同时到站 · 赶上换乘')
  const onTime = j.ops!.now
  j.tick(5, undefined, false, true)
  assert(j.ops!.now === onTime)
  board(1)
  assert(j.docked && j.doors === 1)
  out()
  assert(j.outside && j.lakeside)
  const here = j.eye.p.clone()
  assert(j.returnHome(false))
  until(() => !j.home.length)
  assert(j.outside && !j.inDoor && Math.abs(j.eye.p.x + 3.35) < 0.1)
  assert(here.distanceTo(j.eye.p) > 10)
  mark('误上车后回山线', false)
}
function closed() {
  reset('free')
  j.startSea()
  const sky = new Calendar()
  sky.hour = 19.998
  v.setWeather(0, sky)
  until(() => j.docked)
  out()
  walk([-3.38, 0], [-30, 0], [-30, -7.82])
  j.company = 'unmanned'
  use('自助')
  assert(v.phase === 'shop')
  const c = new Calendar()
  c.hour = 19.9999
  c.rate = 1
  v.setWeather(0, c)
  wait(2)
  assert(j.hour > 20)
  v.buyBottle(1)
  v.dismiss()
  const archive = snapshot(v)
  restore(v, archive)
  assert(v.carrying === 1)
  walk([-30, 0])
  assert(!j.free(-30, -5))
  mark('打烊后带走饮料', false)
}
function late(id: number) {
  reset('free')
  if (id === 1) j.startLake()
  if (id === 2) j.startSea()
  j.hold = true
  const a = new Calendar()
  a.hour = 21.923
  v.setWeather(0, a)
  until(() => j.docked)
  out()
  j.changeMode()
  assert(j.ops)
  wait(72)
  const o = j.ops
  const line = Number(id === 2),
    d = o.board(line, id)
  if (d.departure < day) {
    wait(d.departure - o.now + 5)
  }
  assert(o.next(line, id)[0].departure >= day)
  const first = o.first(line, id)
  assert(v.waitFor(first.arrival < day ? first.departure - 65 : first.arrival - 30, true))
  wait(4.1)
  assert(j.date === 1 && j.outside)
  until(() => j.canBoard(!!line))
  mark('错过末班 · ' + j.station.name + '首班', false)
  board(line)
}
function windows() {
  reset('transfer')
  use('起身')
  walk([-0.15, -5.135])
  look(1.57, 0, 1)
  until(() => j.docked)
  walk([-3.36, -5.135], [-3.36, 0], [-7.11, 0])
  look(0.128, -0.012, 0.61)
  mark('水鏡站房 · 另一条线')
  walk([-7.19, 2.29])
  look(0.122, -0.015, 0.699)
  mark('候车室 · 远去的车')
  reset('inn')
  out()
  walk([-3.32, 0], ...dockPath.slice(1, 4).map((p) => [p.x, p.z]), [-30, -7.82])
  use('店主')
  v.buyBottle(1)
  v.dismiss()
  walk([-30, 0], ...dockPath.slice(4, 11).map((p) => [p.x, p.z]), [-81.95, 76.15])
  use('长椅')
  look(1.62, 0.01, 1.2)
  mark('沙滩长椅')
  v.inspectCarry()
  wait(1)
  mark('岸边汽水')
  use('饮用')
  wait(1.5)
  assert(v.carrying === -1)
  save('onshore', JSON.parse(snapshot(v)))
  return snapshot(v)
}
function farewell(raw: string) {
  restore(v, raw)
  waitTrain(1)
  until(() => j.ops!.cars[1].phase === 'dwell')
  look(-2.013, 0.048, 2.44)
  v.togglePhoto()
  assert(v.photo)
  v.photo.mm = 85
  wait(0.6)
  mark('沙滩长椅 · 望向山口')
  until(() => j.ops!.cars[1].phase === 'cruise')
  wait(14.4)
  recording = true
  for (let i = 0; i < 12; i++) {
    wait(0.75)
    mark('沙滩长椅 · 送车')
  }
  movie('pass')
  v.togglePhoto()
}
function cycles() {
  const report = []
  for (const speed of [20, kmh, 35]) {
    const o = new Ops(13 * 3600, speed)
    o.seek(o.now)
    const start = o.now
    let appeared = [0, 0],
      old = ['', '']
    while (o.now < start + o.period[1] * 2.2) {
      const prev = o.cars
      o.tick(0.19, -1)
      for (const [i, c] of o.cars.entries()) {
        assert(c.v >= 0 && c.v <= speed + 0.0001 && (!c.doors || !c.v))
        if (old[i] !== c.phase && c.phase === 'dwell') appeared[i]++
        old[i] = c.phase
        const diff = Math.abs(prev[i].s - c.s)
        assert(Math.min(diff, Math.abs(diff - 1441.3564)) <= (speed * 0.19) / 3.6 + 0.0001)
      }
    }
    for (const n of appeared) assert(n >= 4)
    report.push({ speed, period: o.period, stops: appeared })
  }
  for (const type of ['rider', 'quiet', 'solo', 'unmanned']) {
    reset('service')
    j.company = type
    const now = j.ops!.now
    j.tick(291, undefined, false, true)
    assert(j.ops!.now === now)
    j.tick(141)
    v.step(0.01)
    const raw = snapshot(v)
    restore(v, raw)
    assert(
      j.company === type && JSON.stringify(j.ops!.cars) === JSON.stringify(JSON.parse(raw).life.service.cars),
    )
  }
  save('periods', report)
  console.log('cycles', report)
}
try {
  if (!process.env.ONLY_EXTRA) {
    transfer()
    inn()
  }
  if (!process.env.ONLY_FILM) {
    unhurried()
    delays()
    connection()
    closed()
    for (let i = 0; i < 3; i++) late(i)
    const onshore = windows()
    platforms()
    dualPortrait()
    farewell(onshore)
    cycles()
  }
} finally {
  save('scenes', scenes)
  save('trace', trace)
  save('moments', sample)
  console.log('last', trace.at(-1), v.prompt, j.eye.p.toArray())
}
