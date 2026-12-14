import { surge } from './tide'
import { coastPose, harbour, length, indoors, lodging, inLobby } from './coast'
import { noon, solar } from './almanac'
import { lakeAt, outer, river, level, az } from './lakeside'
import { Vector3, MathUtils } from 'three'
import { rng, tau, carPose, V, up } from './track'
import { pendulum, windAt, chimePoint } from './weather'
import { heading, toSite, toWorld } from './frame'
import { section, sh, run, top } from './path'
import type { Eye } from './journey'

export type Mix = { train: number; env: number }
export class Ambience {
  season = 0
  airState = noon
  railS = -1
  traffic?: import('./timetable').Traffic
  announce = true
  private passing: { bus: PannerNode; level: GainNode; beat: number; phase: string; bell: number }[] = []
  private movingTrains(t: number, p: Vector3, level: number, inside: boolean, paused: boolean) {
    for (let i = 0; i < 2; i++) {
      const car = this.traffic?.cars[i]
      const position = car ? toSite((i ? coastPose(car.s) : carPose(car.s)).p) : null
      if (
        !car ||
        !position ||
        p.distanceToSquared(position) > 215 ** 2 ||
        (inside && i === Number(this.railS >= 0))
      ) {
        this.passing[i]?.level.gain.setTargetAtTime(0, t, 0.14)
        continue
      }
      if (!this.passing[i]) {
        const g = this.a.createGain()
        g.gain.value = 0
        g.connect(this.cutoff)
        this.passing[i] = { bus: this.space(position, g, 12), level: g, beat: -1, phase: car.phase, bell: -1 }
      }
      const src = this.passing[i],
        output = src.bus
      output.positionX.setTargetAtTime(position.x, t, 0.054)
      output.positionY.setTargetAtTime(position.y + 0.45, t, 0.054)
      output.positionZ.setTargetAtTime(position.z, t, 0.054)
      src.level.gain.setTargetAtTime(level, t, 0.16)
      if (paused) continue
      if (src.phase !== car.phase) {
        src.phase = car.phase
        if (car.phase === 'brake') this.puff(t, 670, 5, 0.121, output)
        if (car.phase === 'opening' || car.phase === 'closing') {
          this.puff(t, 1134, 1.97, 0.109, output)
          this.tone(t, 648, 653, 0.49, 0.056, output)
          this.tone(t + 0.29, 839, 849, 0.51, 0.047, output)
        }
        if (car.phase === 'cruise') this.tone(t, 67, 241, 4, 0.068, output)
      }
      const n = Math.floor(car.s / 3.5)
      if (n !== src.beat && car.v > 0) {
        src.beat = n
        this.puff(t, 108 + car.v, 1.64, 0.068 + car.v * 0.004, output)
        this.puff(t + 0.03, 535, 0.2, 0.021 + car.v * 0.001, output)
        if (n % 3 === 0) this.tone(t, 101, 64, 0.351, 0.053, output)
      }
      const b = Math.floor(t * 1.65)
      if (
        src.bell !== b &&
        car.v > 0 &&
        ((i && car.s > length - 121) || (!i && Math.abs(car.s - 240) < 49))
      ) {
        this.tone(t, 828, 793, 0.415, 0.043, output)
        this.tone(t, 1616, 1602, 0.36, 0.015, output)
        src.bell = b
      }
    }
  }
  private bands: GainNode[] = []
  private cricket = 0
  private cutoff: BiquadFilterNode
  private strain = -10
  private ripple = -1
  thunder(soft: boolean) {
    const t = this.a.currentTime
    this.puff(t, 72, 3.3, soft ? 0.081 : 0.31, this.feet)
    this.puff(t + 0.31, 128, 2.5, soft ? 0.041 : 0.16, this.feet)
  }
  private cicadas: GainNode[] = []
  private streams: GainNode[] = []
  private env: GainNode
  private engineer: GainNode
  private feet: GainNode
  private air: AudioBuffer
  private random = rng(2219)
  private rustle: { p: Vector3; gain: GainNode }[] = []
  private chime: PannerNode
  private hit = -10
  private next = 0
  voice?: AudioBuffer
  private last = -1
  constructor(private a: BaseAudioContext) {
    this.env = a.createGain()
    this.engineer = a.createGain()
    this.feet = a.createGain()
    for (const b of [this.engineer, this.env, this.feet]) {
      b.gain.value = 0
      b.connect(a.destination)
    }
    this.env.disconnect()
    this.cutoff = a.createBiquadFilter()
    this.cutoff.type = 'lowpass'
    this.cutoff.frequency.value = 1450
    this.env.connect(this.cutoff).connect(a.destination)
    this.chime = this.space(chimePoint.clone().add(V(0, -0.29, 0)), this.env, 4.9)
    this.air = a.createBuffer(1, a.sampleRate * 4.5, a.sampleRate)
    const samples = this.air.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = this.random(-1, 1)
    for (const f of [390, 1290, 3500, 165, 2076]) {
      const noise = a.createBufferSource(),
        eq = a.createBiquadFilter(),
        level = a.createGain()
      noise.buffer = this.air
      noise.loop = true
      eq.type = 'bandpass'
      eq.frequency.value = f
      eq.Q.value = 0.57
      noise.connect(eq).connect(level).connect(this.feet)
      level.gain.value = 0
      noise.start(0, f * 0.001)
      this.bands.push(level)
    }
    const hiss = (
      point: Vector3,
      f: number,
      q: number,
      vol: number,
      beat: number,
      mode: BiquadFilterType = 'bandpass',
      stream = false,
    ) => {
      const src = a.createBufferSource(),
        eq = a.createBiquadFilter(),
        gain = a.createGain()
      src.buffer = this.air
      src.loop = true
      eq.type = mode
      eq.frequency.value = f
      eq.Q.value = q
      const leaf = a.createGain()
      if (stream) this.streams.push(leaf)
      else if (f > 3000) this.cicadas.push(leaf)
      else this.rustle.push({ p: toWorld(point), gain: leaf })
      gain.gain.value = vol
      src
        .connect(eq)
        .connect(gain)
        .connect(leaf)
        .connect(this.space(point, this.env, f > 3000 ? 12 : 18))
      const wave = a.createOscillator(),
        scale = a.createGain()
      wave.frequency.value = beat
      scale.gain.value = vol * 0.53
      wave.connect(scale).connect(gain.gain)
      wave.start()
      src.start(0, this.random(0, 3))
    }
    for (let i = 0; i < 8; i++) {
      const a = section(i * 12).side(i % 2 ? 6 : -5)
      a.y += 3.9
      hiss(a, this.random(3720, 5635), this.random(18, 28), 0.042, i % 2 ? 39.7 : 0.681)
      hiss(a, this.random(761, 1708), 0.792, 0.019, this.random(0.095, 0.316))
    }
    hiss(sh(-7, run + 5, top), 2268, 0.61, 0.049, 0.226)
    hiss(V(-7, 4, 10), 561, 1.52, 0.062, 0.32)
    for (const x of [25, 6, -26]) {
      const point = toSite(outer(V(x, level(x) + 0.22, river(x))))
      hiss(point, 470 + x * 3, 0.57, 0.112, 0.307, 'lowpass', true)
      hiss(point, x === 6 ? 2230 : 1530, 0.77, 0.048, 0.478 + x * 0.009, 'bandpass', true)
    }
    for (const [x, z] of [
      [-12, 5],
      [-22, 58],
      [-32, 41],
      [9, 108],
    ]) {
      const point = toSite(outer(V(x, 1, z)))
      hiss(point, 4144 - z * 4, 21, 0.031, 0.41)
      hiss(point, 1138, 0.83, 0.018, 0.236)
    }
  }
  private space(p: Vector3, output: AudioNode, r = 6) {
    const a = this.a.createPanner()
    a.panningModel = 'equalpower'
    a.distanceModel = 'inverse'
    a.refDistance = r
    a.rolloffFactor = 1.543
    a.positionX.value = p.x
    a.positionY.value = p.y
    a.positionZ.value = p.z
    a.connect(output)
    return a
  }
  private tone(t: number, f: number, end: number, length: number, v: number, bus: AudioNode) {
    const a = this.a,
      src = a.createOscillator(),
      g = a.createGain()
    src.frequency.setValueAtTime(f, t)
    src.frequency.exponentialRampToValueAtTime(end, t + length)
    g.gain.setValueAtTime(0.00001, t)
    g.gain.exponentialRampToValueAtTime(v, t + 0.016)
    g.gain.exponentialRampToValueAtTime(0.00001, t + length)
    src.connect(g).connect(bus)
    src.start(t)
    src.stop(t + length + 0.02)
  }
  private puff(t: number, f: number, seconds: number, amp: number, out: AudioNode) {
    const a = this.a,
      n = a.createBufferSource(),
      g = a.createGain(),
      eq = a.createBiquadFilter()
    n.buffer = this.air
    n.loop = true
    eq.type = 'bandpass'
    eq.frequency.value = f
    eq.Q.value = 0.842
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(amp, t + Math.min(0.11, seconds * 0.15))
    g.gain.exponentialRampToValueAtTime(0.0001, t + seconds)
    n.connect(eq).connect(g).connect(out)
    n.start(t, this.random(0, 2))
    n.stop(t + seconds)
  }
  cue(id: string, t = this.a.currentTime) {
    const output = this.engineer
    if (!this.announce && ['arrive', 'lakeArrive', 'seaArrive'].includes(id)) return
    switch (id) {
      case 'shopBell':
        this.tone(t, 1428, 1425, 1.25, 0.068, this.feet)
        this.tone(t + 0.12, 1831, 1835, 1.4, 0.039, this.feet)
        break
      case 'mat':
        this.puff(t, 151, 0.226, 0.078, this.feet)
        this.puff(t + 0.073, 516, 0.16, 0.024, this.feet)
        break
      case 'slide':
        this.puff(t, 832, 0.396, 0.058, this.feet)
        this.tone(t + 0.38, 151, 70, 0.131, 0.035, this.feet)
        break
      case 'coin':
        this.tone(t, 1384, 1350, 0.131, 0.097, this.feet)
        this.tone(t + 0.168, 88, 163, 1.372, 0.064, this.feet)
        this.puff(t + 0.14, 430, 1.21, 0.107, this.feet)
        this.tone(t + 1.63, 243, 58, 0.22, 0.131, this.feet)
        this.puff(t + 1.672, 920, 0.17, 0.116, this.feet)
        this.tone(t + 1.76, 209, 89, 0.21, 0.074, this.feet)
        break
      case 'seal':
        this.puff(t, 291, 0.099, 0.13, this.feet)
        this.tone(t, 137, 63, 0.092, 0.1, this.feet)
        this.puff(t + 0.14, 1011, 0.1, 0.055, this.feet)
        break
      case 'paper':
      case 'pick':
        this.puff(t, id === 'pick' ? 710 : 3199, 0.54, 0.078, this.feet)
        break
      case 'swallow':
        this.puff(t, 4811, 0.32, 0.091, this.feet)
        for (const n of [0.65, 0.956, 1.25]) this.tone(t + n, 409, 139, 0.148, 0.038, this.feet)
        break
      case 'pray':
        for (let i = 0; i < 5; i++)
          for (const f of [523, 793, 1574, 2659, 3834])
            this.tone(
              t + 0.295 * i,
              f,
              f - 0.38,
              1.52,
              0.052 * Math.exp(-i * 0.43) * (620 / f) ** 0.5,
              this.feet,
            )
        for (const s of [2.06, 2.39]) this.puff(t + s, 1211, 0.122, 0.093, this.feet)
        break
      case 'seaArrive':
        for (const [i, f] of [523, 659, 784, 587].entries())
          this.tone(t + 0.26 * i, f, f, 0.97, 0.053, output)
        break
      case 'sand':
      case 'gravel':
      case 'road':
        this.puff(
          t,
          id === 'sand' ? 1355 : id === 'road' ? 688 : 2230,
          id === 'sand' ? 0.341 : 0.148,
          0.102,
          this.feet,
        )
        if (id !== 'sand') this.tone(t, 121, 51, 0.153, 0.041, this.feet)
        break
      case 'plank':
        this.tone(t, 184, 80, 0.146, 0.055, this.feet)
        this.puff(t, 677, 0.149, 0.116, this.feet)
        break
      case 'car':
      case 'stone':
      case 'earth': {
        const soil = id === 'earth'
        if (this.season === 2 && (soil || (id === 'stone' && this.random(0, 1) > 0.55)))
          this.puff(t, 4210, (soil ? 0.298 : 0.137) * (1 - 0.76 * this.airState.wet), 0.11, this.feet)
        if (this.season === 3 && id !== 'car') this.puff(t, 1584, 0.162, 0.12, this.feet)
        this.tone(t, this.random(98, 147), 53, 0.185, 0.056, this.feet)
        this.puff(t, soil ? 1367 : id === 'car' ? 356 : 712, soil ? 0.342 : 0.219, 0.138, this.feet)
        this.puff(t + 0.034, soil ? 2128 : 3261, 0.093, soil ? 0.064 : 0.022, this.feet)
        break
      }
      case 'lakeArrive':
        this.tone(t, 659, 659, 0.97, 0.062, output)
        this.tone(t + 0.312, 880, 880, 1.19, 0.05, output)
        this.tone(t + 0.651, 740, 740, 1.52, 0.034, output)
        break
      case 'arrive':
        this.tone(t, 554, 554, 0.83, 0.066, output)
        this.tone(t + 0.287, 740, 740, 1.16, 0.051, output)
        if (this.voice) {
          const source = this.a.createBufferSource()
          source.buffer = this.voice
          source.connect(output)
          source.start(t + 0.786)
        }
        break
      case 'brake':
        this.puff(t, 610, 5.4, 0.088, output)
        this.tone(t + 1.567, 852, 648, 5.28, 0.017, output)
        break
      case 'settle':
      case 'start':
        this.puff(t, 832, 1.806, 0.18, output)
        this.tone(t, 107, 44, 0.39, 0.073, output)
        break
      case 'opening':
      case 'closing': {
        const open = id === 'opening'
        for (let i = 0; i < 2; i++)
          this.tone(
            t + 0.224 * i,
            (i === 0) === open ? 672 : 897,
            (i === 0) === open ? 672 : 897,
            0.628,
            0.061,
            output,
          )
        this.puff(t + (open ? 0.387 : 0.68), 687, 1.725, 0.17, output)
        this.tone(t + (open ? 2.006 : 2.286), 142, 71, 0.358, 0.129, output)
        break
      }
    }
  }
  update(e: Eye, d: number, time: number, vol: number, mix: Mix, t = this.a.currentTime) {
    const out = e.outdoors
    const tide = this.railS >= 0,
      shore = this.railS >= length - 0.01
    const pose = tide ? coastPose(this.railS) : carPose(d)
    const b = out && lakeAt(d)
    const p = out
      ? b
        ? toSite(outer(shore ? e.p.clone().add(harbour) : e.p))
        : e.p
      : toSite(e.p.clone().applyQuaternion(pose.orientation).add(pose.p))
    const forward = V(-Math.sin(e.yaw), 0, -Math.cos(e.yaw))
    if (b) forward.applyAxisAngle(up, az - heading)
    if (!out) forward.applyQuaternion(pose.orientation).applyAxisAngle(up, -heading)
    const a = this.a.listener
    for (const [param, value] of [
      [a.positionX, p.x],
      [a.positionY, p.y],
      [a.positionZ, p.z],
      [a.forwardX, forward.x],
      [a.forwardZ, forward.z],
    ] as const)
      param.setTargetAtTime(value, t, 0.048)
    const room = out && b && (shore ? lodging(e.p.x, e.p.z) || indoors(e.p.x, e.p.z) : inLobby(e.p.x, e.p.z))
    this.movingTrains(t, p, vol * mix.train * (room ? 0.43 : out ? 0.96 : 0.178 + e.doors * 0.47), !out, !vol)
    this.cutoff.frequency.setTargetAtTime(room ? 1680 : out ? 15800 : 1180 + 12280 * e.doors, t, 0.165)
    const falloff = out && this.traffic ? 0 : out ? 1 / (1 + Math.max(0, e.p.length() - 3) * 0.231) : 1
    this.env.gain.setTargetAtTime((room ? 0.46 : out ? 1 : 0.205 + 0.63 * e.doors) * mix.env * vol, t, 0.178)
    this.feet.gain.setTargetAtTime(vol * mix.env, t, 0.078)
    this.engineer.gain.setTargetAtTime(falloff * vol * mix.train * 0.731, t, 0.127)
    for (const gain of this.streams) gain.gain.setTargetAtTime(b && e.p.z < 18 ? 0.51 : 1, t, 0.45)
    const air = this.airState,
      { day } = solar(air, this.season)
    if (this.strain > time + 12 || this.ripple > time + 4) {
      this.strain = -1
      this.ripple = -1
    }
    if (b && shore && vol && e.p.z > 80 && time > this.strain) {
      const i = MathUtils.clamp(Math.round((e.p.x + 116) / 8.92), 0, 2) + (e.p.z > 130 ? 3 : 0)
      const sea = surge(time, i, air.rain)
      if (sea.strain > 0.043) {
        this.strain = time + this.random(4.71, 10.2)
        const post = this.space(
          toSite(outer(V(-116 + 8.92 * (i % 3), -5, i < 3 ? 108 : 154).add(harbour))),
          this.env,
          5,
        )
        this.puff(t, 286, 0.67, 0.134, post)
        this.tone(t + 0.04, 186, 103, 0.43, 0.062, post)
        this.tone(t + 0.135, 523, 286, 0.287, 0.029, post)
        this.puff(t + 0.36, 130, 0.21, 0.18, post)
      }
    }
    if (b && !shore && vol && time > this.ripple && e.p.z > 54 && e.p.x < -20) {
      this.ripple = time + this.random(0.74, 2.9)
      const n = this.random(),
        x = -33 - 13 * n
      const wood = this.space(toSite(outer(V(x, -7.37, 79 + 8.3 * n))), this.env, 7)
      this.puff(t, 389, 0.51, 0.107, wood)
      this.puff(t + 0.16, 1430, 0.41, 0.046 + 0.039 * windAt(p.x, p.z, time), wood)
      this.tone(t + 0.054, 249, 133, 0.17, 0.046, wood)
    }
    const shop = shore && out && indoors(e.p.x, e.p.z)
    const roof =
      out &&
      (room ||
        shop ||
        (Math.abs(e.p.z) < 12 && e.p.x > -9) ||
        (tide && !shore && Math.abs(e.p.z + 25) < 12 && e.p.x < -10))
    const surf =
      MathUtils.smoothstep(this.railS, 574, 708) *
      (out ? (shop ? 0.085 : 0.14 + MathUtils.smoothstep(-e.p.x, 8, 94) * 0.84) : 0.22 + e.doors * 0.26)
    const pulse = 0.64 + 0.31 * Math.sin(time * 1.15) + 0.116 * Math.cos(time * 0.633)
    this.bands[3].gain.setTargetAtTime(surf * (0.224 + 0.18 * pulse), t, 0.42)
    this.bands[4].gain.setTargetAtTime(surf * (0.041 + 0.057 * pulse), t, 0.31)
    const wood = b && e.p.z > 59,
      stone = out && !b && e.p.z > 51
    const bore =
      MathUtils.smoothstep(d % 1441.3564, 526, 530) * (1 - MathUtils.smoothstep(d % 1441.3564, 574, 579))
    const gain = air.rain * (1 - 0.973 * bore)
    const bands = room
      ? [0.099, 0.049, 0.009]
      : !out
        ? [0.143, 0.069, 0.026 + 0.048 * e.doors]
        : roof
          ? [0.161, 0.102, 0.038]
          : wood
            ? [0.099, 0.07, 0.091]
            : stone
              ? [0.045, 0.057, 0.109]
              : [0.078, 0.053, 0.076]
    for (let i = 0; i < 3; i++) this.bands[i].gain.setTargetAtTime(bands[i] * gain, t, 0.27)
    if (day < 0.42 && time > this.cricket && this.season !== 3 && vol) {
      this.cricket = time + this.random(0.48, 2.9)
      for (let k = 0; k < 4; k++)
        this.tone(t + 0.073 * k, 3782, 3699, 0.062, 0.006 * (1 - air.rain), this.env)
    }
    for (const n of this.cicadas)
      n.gain.setTargetAtTime([1, 0.019, 0.067, 0][this.season] * day * (1 - air.rain), t, 0.346)
    for (const { p, gain } of this.rustle) {
      const wind = windAt(p.x, p.z, time + 0.108 * p.y)
      gain.gain.setTargetAtTime((0.188 + 1.826 * wind) * [1, 0.82, 1.31, 0.56][this.season], t, 0.142)
    }
    if (this.hit > time) this.hit = -10
    const { swing } = pendulum(time)
    if (this.season === 0 && vol && swing > 0.296 && time > this.hit + 3.91) {
      this.hit = time
      for (const [freq, len, level] of [
        [2112, 1.86, 0.043],
        [3659, 1.24, 0.018],
        [5183, 0.76, 0.008],
        [2114, 1.6, 0.012],
      ])
        this.tone(t, freq, freq - 0.618, len, level * (swing + 0.41), this.chime)
    }
    if (day > 0.48 && air.rain < 0.6 && this.season !== 3 && vol && time > this.next) {
      this.next = time + this.random(9.42, 23.86) * (this.season === 1 ? 0.83 : 1.09)
      const place = this.space(
        section(this.random(0, 89))
          .side(this.random(-12, 12))
          .add(V(0, 6, 0)),
        this.env,
      )
      this.tone(t, 1734, 2980, 0.301, 0.079, place)
      this.tone(t + 0.199, 2784, 1842, 0.39, 0.061, place)
    }
    const n = Math.floor(time * 1.348)
    if (this.last !== n && vol && !out && time > 1) {
      if (this.random() > 0.52) this.tone(t, 1863, 1832, 0.188, this.random(0.003, 0.011), this.engineer)
      this.last = n
    }
    return falloff
  }
}
