import { Ops, day } from './timetable'
import { loop } from './site'
import * as coast from './coast'
import { openShop, indoors } from './coast'
import { stationAt } from './service'
import { project, LAKE } from './lakeside'
import { STOP, door } from './site'
import { MathUtils as M, Vector2, Vector3 } from 'three'
import { V, kmh, L } from './track'
import { views } from './views'
import { beta, proj, run } from './path'

export type Eye = {
  p: Vector3
  yaw: number
  pitch: number
  focal: number
  outdoors: boolean
  doors: number
  shake: number
}
export type Input = { forward: number; right: number; fast: boolean }
export const idle = { forward: 0, right: 0, fast: false }
export const smooth = (k: number) => M.smoothstep(k, 0, 1)
export const turn = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
export const rad = 0.213
const stand = 1.638
// Upright capsule against vertical prisms. The horizontal Minkowski test
// is exact where the body interval and collider overlap.
export function hit(x: number, z: number, x0: number, z0: number, x1: number, z1: number, r = rad) {
  return (M.clamp(x, x0, x1) - x) ** 2 + (M.clamp(z, z0, z1) - z) ** 2 < r * r
}
export function cabinFree(x: number, z: number, open = false) {
  if (
    Math.abs(z) > 5.866 - rad ||
    x > 1.265 - rad ||
    (x < -1.265 + rad && (!open || Math.abs(Math.abs(z) - 5.135) > 0.583 - rad))
  )
    return false
  if (hit(Math.abs(x), z, 0.683, -4.384, 1.36, 4.384)) return false
  for (const p of [4.407, 5.67])
    if (Math.hypot(Math.abs(x) - 0.653, Math.abs(z) - p) < rad + 0.046) return false
  return true
}
import { passengerDoor, benchZ, secondsToBoard } from './footfall'
export class Journey {
  branch = false
  bDistance = 0
  dir = 1
  private reduced = false
  private empty = false
  private optionalGuest = false
  get rider() {
    return this.optionalGuest
  }
  set rider(on: boolean) {
    this.optionalGuest = on
    if (!on) this.cabinGuest = 0
  }
  get quiet() {
    return this.reduced
  }
  set quiet(active: boolean) {
    this.reduced = active
    if (active) this.cabinGuest = 0
  }
  get unmanned() {
    return this.empty
  }
  set unmanned(active: boolean) {
    this.empty = active
    if (active) this.cabinGuest = 0
  }
  viewDuration = 0.95
  get company() {
    return this.unmanned ? 'unmanned' : this.quiet ? 'quiet' : this.rider ? 'rider' : 'solo'
  }
  set company(mode: string) {
    this.unmanned = mode === 'unmanned'
    this.quiet = mode === 'quiet'
    this.rider = mode === 'rider'
  }
  hour = 15
  suite = { door: false, light: true, screen: false }
  date = 0
  ops: Ops | undefined = undefined
  changing = false
  get siteId() {
    return this.lakeside ? 1 : this.station.m === STOP ? 0 : 2
  }
  get routes() {
    return this.siteId === 1 ? [0, 1] : [Number(this.branch)]
  }
  get line() {
    return Number(this.branch)
  }
  canBoard(branch: boolean) {
    if (!this.ops) return this.docked
    const t = this.ops.cars[Number(branch)]
    return t.stop === this.siteId && t.phase === 'dwell'
  }
  startService(entry: string) {
    const time = entry === 'inn' ? 18.79 : entry === 'transfer' ? 17.45 : this.hour
    this.hour = time
    const o = (this.ops = new Ops(this.date * day + time * 3600, this.speed))
    if (entry === 'transfer') {
      o.align(0, 0, o.now + 12 - o.travel[0][0])
      o.align(1, 0, o.now + 24)
    } else if (entry === 'inn') {
      this.branch = true
      o.align(1, 1, o.now + 37)
    } else if (entry === 'platform') {
      for (const i of this.routes) {
        const dwell = this.siteId === i ? o.period[i] - o.travel[i][0] - o.travel[i][1] - 42 : 42
        o.align(i, this.siteId - i, o.now + Math.min(dwell - 3.2, 46))
      }
    } else o.align(0, 0, o.now + 34)
    o.seek(o.now)
    this.changing = false
    this.attach()
    this.hold = this.outside
  }
  changeMode() {
    this.changing = !this.changing
    if (this.changing) this.tryMode()
  }
  private tryMode() {
    if (!this.docked || this.inDoor || this.busy || this.guestAtDoor || this.mode !== 'ride') return
    if (!this.ops) this.startService('platform')
    else {
      if (!this.routes.every((i) => this.canBoard(!!i))) return
      this.ops = undefined
      this.changing = false
      this.clock = 0
      this.hold = this.landed = true
    }
  }
  attach() {
    if (!this.ops || this.outside) return
    const c = this.ops.cars[this.line]
    this.phase = c.phase
    this.velocity = c.v
    this.eye.doors = c.doors
    this.bDistance = this.branch ? c.s : 0
    this.dir = c.dir
    this.travel = this.branch ? LAKE : c.s
    this.nextStop = this.branch || c.stop === 1 ? LAKE : c.s > STOP ? STOP + loop : STOP
  }
  private dispatch(dt: number) {
    const o = this.ops!,
      before = o.cars[this.line],
      id = this.siteId
    const doorLine = this.outside && this.lakeside ? Number(this.eye.p.x < -10) : this.line
    const lock = this.inDoor ? doorLine : this.guestAtDoor && !this.outside ? this.line : -1
    // Capture both units in turn when returning to the two parked trains in free mode.
    for (const i of [0, 1]) {
      const c = o.cars[i]
      if (
        c.stop === id &&
        c.phase === 'dwell' &&
        ((this.changing && this.docked && this.routes.includes(i)) || i === lock) &&
        c.until < 3.6 + dt
      )
        o.delay[i] += dt
    }
    o.seek(o.now + dt)
    this.hour = (o.now % day) / 3600
    this.date = Math.floor(o.now / day)
    if (this.outside) {
      this.cabinGuest = 0
      return
    }
    this.attach()
    if (before.phase !== this.phase) {
      this.change(this.phase)
      if (this.phase === 'dwell') {
        this.landed = true
        this.hold = false
      }
      if (this.phase === 'cruise') {
        this.landed = false
        this.announced = false
      }
    }
    if (this.velocity > 0 && !this.announced && this.gap < 67) {
      this.announced = true
      this.onCue(this.station.cue)
    }
    this.passenger(dt)
  }
  cabinGuest = 0
  // A rider takes the front door only after it clears, and leaves at the junction.
  get guestAtDoor() {
    return !this.quiet && !this.unmanned && this.cabinGuest > 0 && this.cabinGuest < 1
  }
  private passenger(dt: number) {
    if (!this.docked || this.doors < 0.999 || this.clock < 0.35) return
    const board = !this.lakeside
    const p = this.eye.p
    if (!this.rider || this.quiet || this.unmanned) return
    if ((board && this.cabinGuest === 1) || (!board && this.cabinGuest === 0)) return
    if (this.inDoor && p.z < 0) return
    if (
      board &&
      !this.cabinGuest &&
      this.anim &&
      this.anim.b.x > 0.5 &&
      Math.abs(this.anim.b.z - benchZ) < 0.75
    )
      return
    if (
      board &&
      this.cabinGuest === 0 &&
      ((!this.outside && p.x > 0.5 && Math.abs(p.z - benchZ) < 0.75) ||
        (Math.abs(p.z - passengerDoor) < 1.07 && p.x > -3.4))
    )
      return
    this.cabinGuest = M.clamp(this.cabinGuest + ((board ? 1 : -1) * dt) / secondsToBoard, 0, 1)
  }
  get coastEnd() {
    return this.branch && this.bDistance > coast.length - 0.0001
  }
  get seaCar() {
    return this.branch && this.bDistance < 0.0001
  }
  get lineName() {
    return this.branch ? '潮風線' : '青楓線'
  }
  get destination() {
    return this.branch ? (this.coastEnd ? '水鏡' : this.seaCar ? '汐見' : this.station.name) : this.station.name
  }
  get label() {
    return this.outside
      ? this.station.name + '駅'
      : this.docked
        ? this.station.name + '駅'
        : this.lineName + ' · ' + this.destination + '方向'
  }
  startSea() {
    this.startLake()
    this.travel = LAKE
    this.branch = true
    this.hold = true
    this.landed = false
    this.dir = 1
  }
  travel = 0
  mode: 'ride' | 'preview' = 'ride'
  nextStop = STOP
  get station() {
    return this.branch
      ? (
          this.docked ||
          this.phase === 'closing' ||
          this.phase === 'settle' ||
          this.phase === 'opening' ||
          this.phase === 'start'
            ? this.coastEnd
            : this.dir === 1
        )
        ? coast.shiomi
        : stationAt(LAKE)
      : stationAt(this.nextStop)
  }
  get lakeside() {
    return this.station.m === LAKE
  }
  startLake() {
    this.travel = STOP
    this.nextStop = LAKE
    this.velocity = 0
    this.hold = true
  }
  phase: 'cruise' | 'brake' | 'settle' | 'opening' | 'dwell' | 'closing' | 'start' = 'cruise'
  hold = false
  clock = 0
  announced = false
  landed = false
  onCue = (_kind: string) => {}
  rest?: Vector3
  get doors() {
    return this.eye.doors
  }
  get docked() {
    return this.phase === 'dwell'
  }
  get gap() {
    return this.branch
      ? this.dir === 1
        ? coast.length - this.bDistance
        : this.bDistance
      : this.nextStop - this.travel
  }
  change(phase: typeof this.phase) {
    this.clock = 0
    this.phase = phase
    this.onCue(phase)
  }
  leave() {
    if (this.ops) return false
    if (!this.docked || this.outside || this.inDoor || this.busy || this.guestAtDoor) return false
    this.hold = false
    this.change('closing')
    return true
  }
  velocity = kmh
  speed = kmh
  seconds = 0
  shake = 0.8
  view = 0
  eye: Eye = { ...views[0], p: views[0].p.clone(), outdoors: false, doors: 0, shake: 0.8 }
  targetYaw = this.eye.yaw
  targetPitch = this.eye.pitch
  seat = true
  step = 0
  private stride = 0
  onStep = (_floor: string) => {}
  onMessage = (_name: string) => {}
  motion = new Vector2()
  private anim?: {
    a: Vector3
    b: Vector3
    t: number
    len: number
    from: number
    to: number
    arc: boolean
    gaze?: [number, number]
  }
  home: Vector3[] = []
  stalled = 0
  returnHome(second = this.branch) {
    if (!this.outside || this.busy || !this.docked) return false
    if (this.seat) this.stand()
    this.home = this.lakeside
      ? coast.lead(this.anim?.b || this.eye.p, second)
      : this.station.returnWaypoints(this.anim?.b || this.eye.p)
    if (!this.home.length && this.inDoor) this.home = [V(-0.27, 0, Math.sign(this.eye.p.z) * 5.135)]
    const start = this.anim?.b || this.eye.p
    if (this.coastEnd && coast.lodging(start.x, start.z)) this.suite.door = true
    if (this.lakeside && coast.inLobby(start.x, start.z))
      this.home = [V(-7.15, 0, start.z), V(-7.15), ...coast.lead(V(-7.15), second)]
    if (this.ops) {
      if (this.lakeside && second) this.home = this.home.slice(0, -2)
      else this.home = this.home.filter((p) => p.x <= -2.35)
    }
    this.stalled = 0
    return this.home.length > 0
  }
  follow(dt: number, keys: Input) {
    if (keys.forward || keys.right) this.home = []
    if (!this.home.length) return keys
    const p = this.eye.p,
      a = this.eye.yaw
    while (
      this.home.length &&
      Math.hypot(this.home[0].x - p.x, this.home[0].z - p.z) < (this.home.length === 1 ? 0.066 : 0.164)
    )
      this.home.shift()
    if (!this.home.length) {
      this.onCue('returned')
      return idle
    }
    const q = this.home[0],
      x = q.x - p.x,
      z = q.z - p.z,
      h = Math.hypot(x, z)
    const l = this.home[Math.min(1, this.home.length - 1)]
    this.targetYaw += M.clamp(turn(this.targetYaw, Math.atan2(p.x - l.x, p.z - l.z)), -1.87 * dt, 1.87 * dt)
    this.targetPitch += ((p.y > 2 ? -0.312 : -0.104) - this.targetPitch) * Math.min(1, dt * 4)
    const div = Math.max(h, this.home.length === 1 ? 0.28 : 0.036)
    return {
      right: (x * Math.cos(a) - z * Math.sin(a)) / div,
      forward: (-x * Math.sin(a) - z * Math.cos(a)) / div,
      fast: h > 0.37 && this.home.length > 4,
    }
  }
  get busy() {
    return !!this.anim
  }
  get outside() {
    return this.eye.outdoors
  }
  get inDoor() {
    if (this.outside && this.lakeside && coast.atPier(this.eye.p.x - 0.8, this.eye.p.z))
      return this.eye.p.x > -11.81
    return this.eye.p.x < -0.97 && this.eye.p.x > -1.81 && Math.abs(Math.abs(this.eye.p.z) - 5.135) < 0.65
  }
  look(dy: number, dp: number) {
    this.targetYaw += dy
    this.targetPitch = M.clamp(this.targetPitch + dp, -1.43, 1.43)
  }
  // Relative input is already in camera coordinates. Consume it once,
  // including during a seat change. Do not feed a second smoothing queue.
  aim(dy: number, dp: number) {
    if (!Number.isFinite(dy + dp) || (!dy && !dp)) return
    if (this.anim) this.anim.gaze = undefined
    this.eye.yaw = this.targetYaw = this.eye.yaw + dy
    this.eye.pitch = this.targetPitch = M.clamp(this.eye.pitch + dp, -1.43, 1.43)
  }
  stopInput() {
    this.motion.set(0, 0)
    if (this.anim) this.anim.gaze = undefined
    this.targetYaw = this.eye.yaw
    this.targetPitch = this.eye.pitch
  }
  private shift(b: Vector3, seated: boolean, len = 0.81, focal = 28.5, arc = false) {
    this.seat = seated
    this.motion.set(0, 0)
    this.stride = 0
    this.anim = { a: this.eye.p.clone(), b, t: 0, len, from: this.eye.focal, to: focal, arc }
  }
  preset(n: number) {
    if (this.outside || this.inDoor || this.home.length) return
    const v =
      this.branch && this.dir < 0 && n === 2 ? { ...views[n], p: V(0.057, 1.51, 5.38), yaw: Math.PI } : views[n]
    this.view = n
    this.shift(v.p.clone(), true, this.viewDuration, v.focal, true)
    this.anim!.gaze = [this.eye.yaw, this.eye.pitch]
    this.targetYaw = v.yaw
    this.targetPitch = v.pitch
  }
  stand() {
    const p = this.eye.p
    if (this.outside && this.rest) {
      this.shift(this.rest, false)
      return
    }
    this.shift(V(M.clamp(p.x, -0.325, 0.325), stand, M.clamp(p.z, -5.36, 5.36)), false)
  }
  get prompt(): string {
    if (this.busy) return ''
    if (this.home.length) return '停止带路'
    if (!this.ops && this.seat && this.docked && this.landed && !this.outside) return '继续旅程'
    if (this.seat) return '起身'
    if (this.outside) {
      const { x, z } = this.eye.p
      if (
        (this.lakeside && coast.atPier(x, z) && Math.hypot(x + 14, z + 16.19) < 1.78) ||
        (this.lakeside && coast.inLobby(x, z) && z > 5.17)
      )
        return '查看时刻表'
      if (Math.hypot(x - this.station.timetable.x, z - this.station.timetable.z) < 1.4) return '查看时刻表'
      if (this.station.nearBench(x, z)) return '坐在长椅上'
      return ''
    }
    if (this.mode === 'ride' && Math.abs(this.eye.p.z) > 4.45) {
      if (this.inDoor) return ''
      if (this.ops && this.docked) return '查看线路图'
      if (this.docked) return this.landed ? '继续旅程' : this.hold ? '查看线路图' : this.station.name + '下车'
      if (this.phase === 'cruise' || this.phase === 'brake')
        return this.hold ? '查看线路图' : this.station.name + '下车'
    }
    const { p, yaw, pitch } = this.eye
    if (Math.abs(p.z - 1.09) < 1.33 && Math.sin(yaw) > 0.52 && pitch > 0.16) return '查看线路图'
    if (Math.abs(p.z) < 4.44) return '坐下'
    return '查看线路图'
  }
  act() {
    if (this.busy) return
    if (this.home.length) {
      this.home = []
      return
    }
    if (!this.ops && this.seat && this.docked && this.landed && !this.outside && this.prompt === '继续旅程') {
      this.leave()
      return
    }
    if (this.seat) return this.stand()
    if (this.outside) {
      const p = this.eye.p
      if (this.prompt === '查看时刻表') return this.onMessage('board')
      const b = this.station.nearBench(p.x, p.z)
      if (!b) return
      this.rest = p.clone()
      this.rest.y = (this.station.walkFloor(p.x, p.z) ?? this.station.platform(p.z)) + stand
      const inside = this.coastEnd && coast.lodging(b.x, b.z)
      this.shift(
        V(
          b.x,
          (this.station.walkFloor(p.x, p.z) ?? this.station.platform(p.z)) +
            (inside ? (b.x > -66 ? 0.55 : 0.925) : 1.185),
          b.z,
        ),
        true,
      )
      return
    }
    if (this.prompt === '继续旅程') {
      this.leave()
      return
    }
    if (this.prompt === this.station.name + '下车') {
      this.hold = true
      this.onCue('request')
      return
    }
    if (!this.prompt) return
    if (this.prompt === '查看线路图') return this.onMessage('map')
    const { p, yaw } = this.eye
    const side = Math.abs(Math.sin(yaw)) > 0.46 ? -Math.sign(Math.sin(yaw)) : p.x > 0 ? 1 : -1
    const z = M.clamp(Math.round(p.z / 0.48 - 0.5), -9, 8) * 0.48 + 0.24
    this.shift(
      V(0.927 * side, 1.195, side > 0 && this.cabinGuest > 0 && Math.abs(z - benchZ) < 0.66 ? -3.12 : z),
      true,
    )
  }
  free(x: number, z: number) {
    if (!this.outside)
      return (
        cabinFree(x, z, this.docked) &&
        (x >= -1.1 || Math.abs(Math.abs(z) - 5.135) < (x < -1.3 ? 0.322 : 0.302))
      )
    if (this.lakeside) {
      if (coast.bridgeWay(x, z)) return true
      if (this.canBoard(true) && x >= -11.68 && x <= -11.25 && door(z + 25)) return true
    }
    if (this.coastEnd && !this.suite.door && Math.abs(z - 67.5) < 0.29 && Math.abs(x + 67) < 1.55) return false
    if (this.coastEnd && !openShop(this.hour) && indoors(x, z) && !indoors(this.eye.p.x, this.eye.p.z))
      return false
    // The platform shares the track grade. Test the door in the carriage
    // frame so that an off-centre crossing stays valid in both directions.
    if (this.canBoard(this.coastEnd) && x >= -1.73 && x <= -1.25) {
      const inFrame = this.station.inCar(V(x, stand + this.station.platform(z), z))
      if (Math.abs(Math.abs(inFrame.z) - 5.135) < (x < -1.47 ? 0.3 : 0.315)) return true
    }
    return this.station.walkFloor(x, z) !== undefined
  }
  transfer() {
    const p = this.eye.p
    if (!this.docked) return
    if (
      this.outside &&
      this.canBoard(true) &&
      this.lakeside &&
      p.x > -11.373 &&
      p.x < -11.16 &&
      door(p.z + 25)
    ) {
      this.eye.outdoors = false
      this.cabinGuest = 0
      this.branch = true
      this.bDistance = 0
      this.dir = 1
      this.hold = this.landed = true
      this.home = this.home.length ? [V(-0.26, 0, 5.135)] : []
      p.sub(coast.junction)
      this.attach()
      this.onCue('toSea')
      return
    }
    if (Math.abs(p.z) > 5.6) return
    if (!this.outside && p.x < -1.387) {
      this.eye.outdoors = true
      if (this.seaCar) p.add(coast.junction)
      else p.copy(this.station.atLanding(p))
      this.hold = this.landed = true
      this.onCue('alight')
    } else if (this.outside && this.canBoard(this.coastEnd) && p.x > -1.372 && door(this.station.inCar(p).z)) {
      this.eye.outdoors = false
      if (this.lakeside && this.branch) {
        this.branch = false
        this.bDistance = 0
        this.dir = 1
        this.landed = this.hold = true
        this.onCue('toRing')
      }
      p.copy(this.station.inCar(p))
      this.attach()
      this.onCue('board')
    }
  }
  updateTrain(dt: number) {
    this.clock += dt
    if (this.changing) this.tryMode()
    if (this.ops) return this.dispatch(dt)
    if (this.mode === 'preview') {
      this.velocity += (this.speed - this.velocity) * (1 - Math.exp(-dt * 1.4))
      this.travel = (this.travel + (dt * this.velocity) / 3.6) % (2 * L)
      return
    }
    if (this.phase === 'cruise' || this.phase === 'brake') {
      if (!this.announced && this.gap < 67) {
        this.onCue(this.station.cue)
        this.announced = true
      }
      // Constant deceleration envelope in m/s, independent of render rate.
      const cap = Math.sqrt(Math.max(0, 2 * 0.976 * this.gap))
      let v = this.velocity / 3.6
      if (this.phase === 'cruise' && v > cap - 0.01) this.change('brake')
      const aim = Math.min(cap, this.speed / 3.6)
      v = Math.min(cap, v + M.clamp((aim - v) * (1 - Math.exp(-dt * 1.5)), -dt * 0.97, dt * 0.86))
      if (this.branch) this.bDistance += this.dir * Math.min(this.gap, v * dt)
      else this.travel += Math.min(this.gap, v * dt)
      this.velocity = v * 3.6
      if (this.gap < 0.001) {
        if (this.branch) this.bDistance = this.dir === 1 ? coast.length : 0
        else this.travel = this.nextStop
        this.velocity = 0
        this.change('settle')
      }
    } else if (this.phase === 'settle') {
      if (this.clock > 0.94) this.change('opening')
    } else if (this.phase === 'opening') {
      this.eye.doors = smooth((this.clock - 0.41) / 1.64)
      if (this.eye.doors === 1) this.change('dwell')
    } else if (this.docked) {
      this.passenger(dt)
      if (!this.hold && this.clock > 13 && !this.outside && !this.inDoor) this.leave()
    } else if (this.phase === 'closing') {
      if (this.inDoor || this.outside || this.guestAtDoor) {
        this.eye.doors = 1
        this.hold = true
        this.change('dwell')
        return
      }
      this.eye.doors = 1 - smooth((this.clock - 0.7) / 1.68)
      if (this.eye.doors === 0) this.change('start')
    } else if (this.phase === 'start' && this.clock > 1.13) {
      if (this.branch) {
        this.dir = this.coastEnd ? -1 : 1
        this.hold = true
      } else this.nextStop += this.station.next
      this.landed = false
      this.announced = false
      this.change('cruise')
    }
  }
  tick(dt: number, keys = idle, playing = true, holdPose = false) {
    let left = dt
    while (left > 1e-8) {
      const d = Math.min(1 / 90, left)
      this.advance(d, keys, playing, holdPose)
      left -= d
    }
  }
  private advance(dt: number, keys: Input, play: boolean, holdPose: boolean) {
    const eye = this.eye,
      p = eye.p
    if (play) {
      this.seconds += dt
      this.updateTrain(dt)
    }
    // An open guide can let the train roll without advancing a step or head bob.
    // Direct aim from the window remains available.
    if (holdPose) return
    const follow = 1 - Math.exp(-dt * (this.anim ? 5 : 22))
    eye.yaw += turn(eye.yaw, this.targetYaw) * follow
    eye.pitch += (this.targetPitch - eye.pitch) * follow
    eye.shake = this.shake
    if (this.anim) {
      const a = this.anim
      a.t += dt
      const k = smooth(a.t / a.len)
      p.lerpVectors(a.a, a.b, k)
      if (a.arc) {
        if (a.gaze) {
          const [yaw, pitch] = a.gaze
          eye.yaw = yaw + turn(yaw, this.targetYaw) * k
          eye.pitch = M.lerp(pitch, this.targetPitch, k)
        }
        const lift = Math.sin(k * Math.PI)
        p.x *= 1 - lift * 0.82
        p.y += lift * 0.145
      }
      eye.focal = M.lerp(a.from, a.to, k)
      if (k === 1) this.anim = undefined
      return
    }
    if (this.seat || !play) return
    keys = this.follow(dt, keys)
    const a = eye.yaw,
      si = Math.sin(a),
      co = Math.cos(a),
      f = keys.forward,
      r = keys.right
    const rate = (keys.fast ? 2.54 : 1.48) / Math.max(1, Math.hypot(f, r))
    const opposing = (co * r - si * f) * this.motion.x + (-co * f - si * r) * this.motion.y < 0
    const damp = 1 - Math.exp(-dt * (!r && !f ? 17 : opposing ? 14 : 10.8))
    this.motion.x += ((co * r - si * f) * rate - this.motion.x) * damp
    this.motion.y += ((-co * f - si * r) * rate - this.motion.y) * damp
    const x = p.x,
      z = p.z
    let dx = dt * this.motion.x,
      dz = dt * this.motion.y
    if (!this.outside) {
      // Project a glancing strike onto the tangent of the stanchion.
      // Axis clamping alone can trap a shoulder on the last 4 mm.
      for (const post of [4.407, 5.67]) {
        const nx = p.x - (p.x < 0 ? -0.653 : 0.653),
          nz = p.z - (p.z < 0 ? -post : post)
        const dot = nx * dx + nz * dz,
          rr = nx * nx + nz * nz
        if (dot < 0 && (nx + dx) ** 2 + (nz + dz) ** 2 < (rad + 0.046) ** 2) {
          dx -= (nx * dot) / rr
          dz -= (nz * dot) / rr
        }
      }
    }
    if (this.free(p.x + dx, p.z + dz)) {
      p.x += dx
      p.z += dz
    } else {
      // Project onto the wall instead of stopping both components. The
      // stair axes are not parallel to those of the platform.
      const ramp = this.outside && !this.branch && !this.lakeside ? proj(x, z) : undefined
      const angle =
        this.outside && this.coastEnd
          ? coast.nearest(x, z).angle
          : this.outside && this.lakeside && coast.bridgeWay(x, z)
            ? 0
            : this.outside && this.lakeside && x < -6
              ? project(x, z).angle
              : ramp && ramp.d > -4.6 && ramp.d < run + 10.2 && Math.abs(ramp.u) < 7
                ? beta
                : 0
      const c = Math.cos(angle),
        s = Math.sin(angle)
      const slide = (ux: number, uz: number) => {
        const dot = ux * dx + uz * dz
        if (Math.abs(dot) < 1e-10) return
        const can = (t: number) => this.free(p.x + ux * dot * t, p.z + uz * dot * t)
        let f = 1
        if (!can(1)) {
          // Stop at the surface, independent of time step, and remove the
          // blocked velocity so a released key cannot push round the corner.
          let hi = 1
          f = 0
          for (let i = 0; i < 5; i++) {
            const t = 0.5 * (hi + f)
            if (can(t)) f = t
            else hi = t
          }
          const v = ux * this.motion.x + uz * this.motion.y
          this.motion.x -= ux * v
          this.motion.y -= uz * v
        }
        p.x += ux * dot * f
        p.z += uz * dot * f
      }
      slide(c, -s)
      slide(s, c)
    }
    const len = Math.hypot(p.x - x, p.z - z)
    if (this.home.length && len < dt * 0.054) {
      this.stalled += dt
      if (this.stalled > 0.85) {
        this.home = []
        this.onCue('stuck')
      }
    } else this.stalled = 0
    const steps = Math.floor(this.step)
    this.step += len / (keys.fast ? 0.764 : 0.636)
    this.transfer()
    let y =
      this.outside && this.lakeside && coast.bridgeWay(p.x, p.z)
        ? -0.032
        : this.outside
          ? (this.station.walkFloor(p.x, p.z) ?? this.station.platform(p.z))
          : 0
    if (this.docked && this.inDoor) {
      // Both frames follow the same 32 mm sill, including a brief pause
      // with a foot on either side. atLanding already includes the grade.
      const blend = M.smoothstep(-(p.x + (this.outside && this.lakeside && p.x < -10 ? 10 : 0)), 1.04, 1.73)
      y = this.outside
        ? (this.lakeside && p.x < -10 ? -0.032 : this.station.platform(p.z)) + (1 - blend) * 0.032
        : -blend * 0.032
    }
    if (Math.floor(this.step) !== steps)
      this.onStep(
        !this.outside
          ? 'car'
          : this.coastEnd
            ? coast.lodging(p.x, p.z)
              ? p.z > 70
                ? 'mat'
                : 'plank'
              : coast.indoors(p.x, p.z)
                ? 'plank'
                : p.x < -78 && p.z < 66
                  ? 'sand'
                  : p.x < -100
                    ? 'gravel'
                    : 'road'
            : this.lakeside
              ? [1, 3].includes(project(p.x, p.z).id)
                ? 'plank'
                : 'stone'
              : p.z > 14 && p.z < 70
                ? 'earth'
                : 'stone',
      )
    const climb = this.outside && !this.branch && !this.lakeside && p.z > 55 ? proj(p.x, p.z) : undefined
    const stairs =
      climb && Math.abs(climb.u) < 2
        ? M.smoothstep(climb.d, -0.8, 0.6) * (1 - M.smoothstep(climb.d, run - 0.65, run + 0.8))
        : 0
    this.stride += (Math.min(1, len / dt / 1.42) - this.stride) * (1 - Math.exp(-dt * 11))
    const bob = this.stride * (0.008 - stairs * 0.0058) * Math.sin(this.step * 2 * Math.PI)
    const h = stand + y + this.shake * bob
    p.y += (h - p.y) * (1 - Math.exp(-dt * (17 + 4 * stairs)))
  }
}
