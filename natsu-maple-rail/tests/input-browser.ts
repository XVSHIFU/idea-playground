// Local manual check of the event bindings without a WebGL drawing surface.
// In the Vite development checkout point the index.html module at this file.
// No simulated device input. The readout is driven by the same handlers as main.ts.
import { journey as j, bindings, refresh, visit } from '../src/input'
import { ready, controls, mix, state, $, awake } from '../src/controls'

// Surface the platform's native failure reason in the manual probe only.
// Return the original Promise and leave all event handling to src/mouse.
let grant = '尚未申请'
const pad = $('surface')
if (typeof pad.requestPointerLock === 'function') {
  const native = pad.requestPointerLock.bind(pad)
  pad.requestPointerLock = (opt?: PointerLockOptions) => {
    grant = '已发送请求'
    try {
      const result = native(opt)
      result?.then(
        () => {
          grant = '请求已获准'
        },
        (err: DOMException) => {
          grant = err.name + ' · ' + err.message
        },
      )
      return result
    } catch (err) {
      grant = String(err)
      throw err
    }
  }
} else grant = '接口不可用'
import { sh, run } from '../src/path'
import { walkFloor } from '../src/site'
// Optional stand-alone input fixtures. Never part of the shipped entry.
function place(x: number, z: number) {
  j.tick(41)
  j.hold = j.landed = j.eye.outdoors = true
  j.seat = false
  j.eye.p.set(x, walkFloor(x, z)! + 1.64, z)
}
const option = new URLSearchParams(location.search).get('example')
if (option === 'machine') place(-3.96, 3.595)
if (option === 'slip') {
  const p = sh(4.25, run + 4.8)
  place(p.x, p.z)
}
controls()
bindings()
ready()
awake()
document.title = '乘客输入检查'
const readout = document.createElement('output')
readout.style.cssText =
  'position:absolute;display:block;top:21%;left:2%;width:96%;padding:2em;line-height:1.85;text-align:center;white-space:pre-line;pointer-events:none'
$('surface').appendChild(readout)
let prev = performance.now(),
  last = 0
const report = (t: number) => {
  const dt = Math.min(0.12, Math.max(0, t - prev) * 0.001)
  prev = t
  j.speed = state.speed
  refresh(dt, state.play && !state.menu)
  mix(j.travel, j.velocity)
  if (t - last > 180) {
    last = t
    readout.textContent = [
      '输入检查　·　' +
        (document.pointerLockElement ? '已锁定' : '未锁定') +
        '　' +
        j.eye.pitch.toFixed(3) +
        (state.invert ? ' 反转' : ' 正向'),
      (j.seat ? '坐姿' : '站姿') +
        '　' +
        (j.outside ? '站外' : '车内') +
        '　' +
        j.eye.p
          .toArray()
          .map((n) => n.toFixed(2))
          .join('　') +
        ' m',
      '视角 ' +
        (j.view + 1) +
        '　方向 ' +
        j.eye.yaw.toFixed(2) +
        '　音量 ' +
        state.vol +
        '　晃动 ' +
        j.shake +
        '　画质 ' +
        state.quality,
      '列车 ' +
        j.phase +
        '　里程 ' +
        j.travel.toFixed(1) +
        ' m　' +
        (j.hold ? '等候' : '自动') +
        '　车门 ' +
        j.doors.toFixed(2),
      '季节 ' + visit.season + ' · ' + visit.phase + ' · 取景 ' + (visit.photo?.mm ?? 0),
      '环境 ' + state.ambience + '　列车 ' + state.train + '　灵敏度 ' + state.sensitivity,
      '原生指针锁定　' + grant,
      '音频 ' + (state.vol ? '已启动' : '静音'),
    ].join('\n')
  }
  requestAnimationFrame(report)
}
requestAnimationFrame(report)
