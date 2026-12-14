// Drives the same capsule, doors, calendar and contextual actions as WASD/E.
// Browser tests can stop at a station to press the real buttons, take a photo
// and reload between these legs. No camera, position or clock assignments.
import { Visit } from '../src/visit'
import { Calendar } from '../src/almanac'
import { turn } from '../src/journey'
import { dockPath } from '../src/coast'
export function routeTest(v: Visit) {
  const j = v.j
  function assert(ok: unknown, msg = '') {
    if (!ok) throw Error(msg + ' ' + j.eye.p.toArray() + ' ' + v.prompt + ' ' + v.now)
  }
  function step(forward = 0, right = 0) {
    j.tick(1 / 60, { forward, right, fast: false })
    v.calendar.step(1 / 60, v.season)
    v.step(1 / 60)
    j.hour = v.calendar.hour
  }
  const wait = (s: number) => {
    for (let i = 0; i < Math.round(60 * s); i++) step()
  }
  const until = (f: () => boolean) => {
    for (let i = 0; i < 36000 && !f(); i++) step()
    assert(f(), 'timeout')
  }
  function look(y: number, p = 0) {
    j.look(turn(j.targetYaw, y), p - j.targetPitch)
    wait(0.9)
  }
  function walk(...path: number[][]) {
    for (const [x, z] of path) {
      for (let n = 0; ; n++) {
        const dx = x - j.eye.p.x,
          dz = z - j.eye.p.z,
          d = Math.hypot(dx, dz)
        if (d < 0.072) break
        assert(n < 1600, 'blocked to ' + x + ',' + z)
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
  function use(q: string) {
    assert(v.prompt.includes(q), 'expected ' + q)
    v.act()
    wait(1.14)
  }
  function out(z = 5.135) {
    if (j.seat) use('起身')
    walk([-0.15, z])
    look(1.57, -0.07)
    until(() => j.docked)
    if (j.seaCar) {
      for (let i = 0; i < 140 && !j.outside; i++) step(1)
      walk([-14, z - 25])
    } else walk([-3.38, z])
    assert(j.outside)
  }
  function board(line: number) {
    look(-1.57, -0.09)
    until(() => j.canBoard(!!line))
    for (let i = 0; j.outside && i < 190; i++) step(1)
    assert(!j.outside && j.line === line, 'boarding')
    walk([-0.25, 5.135])
  }
  const start = () => {
    j.hold = true
    out()
    walk([-3.38, 5.135])
    const a = new Calendar()
    a.hour = 18.58
    v.setWeather(0, a)
    wait(3.8)
    j.changeMode()
    assert(j.ops && j.outside && j.siteId === 0)
  }
  const water = () => {
    board(0)
    until(() => j.velocity > 12)
    until(() => j.docked)
    out()
    walk([-3.39, 6.08], [-4.47, 6.08])
    look(1.56, -0.48)
    assert(v.pad, 'stamp')
  }
  const sea = (checkPad = false) => {
    walk([-3.35, 6], [-3.35, 0], [-14, 0], [-14, -19.865])
    board(1)
    until(() => j.velocity > 12)
    until(() => j.docked)
    out()
    if (checkPad) {
      walk([-3.39, 2.26], [-4.58, 2.26])
      assert(v.pad, '汐見 station desk')
    }
    walk([-3.39, 0], [-13, 0], [-22, 0], [-30, 0], [-30, -6.23], [-32.124, -6.84])
    use('冷柜')
    v.buyBottle(1)
    wait(1.2)
    v.dismiss()
    walk([-30, -6.52], [-30, 0], ...dockPath.slice(4, 11).map((p) => [p.x, p.z]), [-81.95, 76.15])
    use('长椅')
    look(1.62, 0.01)
    assert(j.seat && v.carrying === 1 && v.frame().drinkRest?.type === 1)
  }
  const room = () => {
    v.inspectCarry()
    wait(0.9)
    use('饮用')
    wait(1.5)
    assert(!v.frame().drinkRest)
    use('起身')
    walk([-80, 66], [-67, 66.34])
    look(Math.PI, -0.04)
    use('拉开旅宿门')
    walk([-67, 68.46])
    look(0, -0.1)
    use('合上旅宿门')
    walk([-67, 71.53], [-69.8, 71.82], [-69.8, 73.28])
    look(1.57, 0.03)
    use('拉开障子')
    walk([-69.81, 74.38])
    look(1.83, -0.01)
    use('窗边')
    assert(j.seat && j.suite.screen)
  }
  const bed = () => {
    use('起身')
    walk([-69.81, 72.1], [-66.37, 72.1], [-66.48, 76.59])
    look(-2.49, -0.729)
    use('熄灭')
    walk([-65.93, 76.02])
    use('躺下')
    assert(v.sleeping)
  }
  const home = () => {
    const start = v.now
    use('起身')
    walk([-66.47, 72.1], [-67, 71.5], [-67, 68.39])
    look(0, -0.04)
    use('拉开旅宿门')
    walk(
      [-67, 66],
      [-84, 66],
      ...dockPath
        .slice(2, 10)
        .reverse()
        .map((p) => [p.x, p.z]),
      [-13, 0],
      [-3.35, 0],
      [-3.35, 5.135],
    )
    const walkToTrain = v.now - start,
      left = j.ops!.next(1, 2)[0].departure - v.now
    assert(left > 5 && left < 70, 'wake margin')
    board(1)
    until(() => j.velocity > 12)
    until(() => j.docked)
    const arrived = v.now
    out()
    walk([-14, 0], [-3.38, 0], [-3.38, 5.135])
    const crossing = v.now - arrived
    board(0)
    until(() => j.velocity > 12)
    walk([-0.05, 2.18])
    look(1.13, 0.03)
    use('坐下')
    j.preset(0)
    wait(2)
    until(() => j.gap < 270)
    return { walkToTrain, left, crossing, now: v.now }
  }
  return { step, wait, until, start, water, sea, room, bed, home, walk, board, out, look }
}
