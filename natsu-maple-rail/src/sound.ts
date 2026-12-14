import { rng, tau, kmh, L, sectors, wrap } from './track'

// Two continuous beds. Wheel events are scheduled by distance so their
// pitch need not jump when the listener changes the speed.
export class TrainSound {
  private ctx?: AudioContext
  season = 0
  private insects?: GainNode
  private steel?: GainNode
  private echo?: GainNode
  private main?: GainNode
  private motor?: OscillatorNode
  private roll?: AudioBufferSourceNode
  private left?: StereoPannerNode
  private click?: AudioBuffer
  private next = -1
  private random = rng(68345)
  private noise(ctx: AudioContext, seconds: number, colour: number) {
    const b = ctx.createBuffer(2, ctx.sampleRate * seconds, ctx.sampleRate)
    for (let k = 0; k < 2; k++) {
      const a = b.getChannelData(k)
      let z = 0
      for (let j = 0; j < a.length; j++) {
        z = z * colour + this.random(-1, 1) * (1 - colour)
        a[j] = z * Math.min(1, Math.min(j, a.length - 1 - j) / 420)
      }
    }
    return b
  }
  get context() {
    return this.ctx
  }
  open(use?: AudioContext) {
    if (this.ctx) {
      if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {})
      return
    }
    const ctx = (this.ctx = use ?? new AudioContext())
    this.main = ctx.createGain()
    this.main.gain.value = 0
    this.main.connect(ctx.destination)
    const bus = this.main
    const shape = (
      node: AudioNode,
      type: BiquadFilterType,
      freq: number,
      q: number,
      amplitude: number,
      target: AudioNode = bus,
    ) => {
      const filter = ctx.createBiquadFilter(),
        vol = ctx.createGain()
      filter.type = type
      filter.frequency.value = freq
      filter.Q.value = q
      vol.gain.value = amplitude
      node.connect(filter)
      filter.connect(vol)
      vol.connect(target)
      return vol
    }
    const cycle = (noise: AudioBuffer) => {
      let src = ctx.createBufferSource()
      src.buffer = noise
      src.loop = true
      src.start()
      return src
    }
    const trem = (p: AudioParam, freq: number, amount: number) => {
      const osc = ctx.createOscillator(),
        gain = ctx.createGain()
      osc.frequency.value = freq
      gain.gain.value = amount
      osc.connect(gain)
      gain.connect(p)
      osc.start()
    }
    this.roll = cycle(this.noise(ctx, 5.2, 0.81))
    shape(this.roll, 'lowpass', 163, 0.63, 2.12)
    shape(this.roll, 'bandpass', 412, 1.71, 0.32)
    const whirr = shape(this.roll, 'bandpass', 828, 1.9, 0.112)
    trem(whirr.gain, 2.66, 0.026)
    const motor = (this.motor = ctx.createOscillator())
    motor.type = 'triangle'
    motor.frequency.value = 76
    const motorFilter = shape(motor, 'lowpass', 128, 0.51, 0.047)
    trem(motorFilter.gain, 0.378, 0.005)
    trem(motor.frequency, 2.27, 0.26)
    motor.start()
    const air = cycle(this.noise(ctx, 4.68, 0.37))
    shape(air, 'lowpass', 1160, 0.44, 0.122)
    const panner = (this.left = ctx.createStereoPanner())
    panner.pan.value = -0.52
    this.insects = ctx.createGain()
    panner.connect(this.insects).connect(bus)
    this.steel = shape(this.roll, 'bandpass', 231, 5.62, 0)
    this.echo = ctx.createGain()
    this.echo.gain.value = 0
    for (const [dt, v] of [
      [0.048, 0.267],
      [0.092, 0.17],
      [0.19, 0.085],
      [0.31, 0.049],
    ]) {
      const delay = ctx.createDelay(0.4)
      delay.delayTime.value = dt
      bus.connect(delay)
      shape(delay, 'lowpass', 1960, 0.61, v, this.echo)
    }
    this.echo.connect(ctx.destination)
    const cicada = cycle(this.noise(ctx, 3.47, 0.0))
    const insects = shape(cicada, 'bandpass', 4830, 19, 0.031, panner)
    trem(insects.gain, 0.243, 0.012)
    trem(insects.gain, 42.1, 0.006)
    const chirp = shape(cicada, 'bandpass', 3730, 21, 0.018, panner)
    trem(chirp.gain, 0.51, 0.009)
    trem(chirp.gain, 62, 0.003)
    const n = (this.click = ctx.createBuffer(1, Math.floor(0.33 * ctx.sampleRate), ctx.sampleRate))
    const a = n.getChannelData(0)
    let z = 0
    for (let j = 0; j < a.length; j++) {
      const t = j / ctx.sampleRate
      z = z * 0.68 + this.random(-0.35, 0.35)
      a[j] =
        Math.min(1, 1400 * t) *
        (Math.exp(-42 * t) * (z * 0.73 + Math.sin(t * tau * 173) * 0.17 + Math.sin(t * tau * 477) * 0.071) +
          0.27 * Math.sin(t * tau * 67) * Math.exp(-23 * t) +
          0.03 * Math.sin(t * tau * 847) * Math.exp(-25 * t))
    }
  }
  update(s: number, speed: number, vol: number, yaw: number, playing: boolean, at?: number) {
    const ctx = this.ctx
    if (!ctx || !this.main) return
    const t = at ?? ctx.currentTime
    this.main.gain.setTargetAtTime(playing ? vol * (0.062 + 0.588 * Math.min(1, speed / 8)) : 0, t, 0.088)
    const along = wrap(s, L * sectors)
    const fade = (mid: number, w: number) =>
      Math.min(1, Math.max(0, 0.5 + (w - Math.abs(along - mid)) * 0.218))
    this.echo!.gain.setTargetAtTime(playing ? fade(552, 24) : 0, t, 0.114)
    this.steel!.gain.setTargetAtTime(fade(830, 16) * 1.34, t, 0.12)
    this.insects!.gain.setTargetAtTime([1, 0.044, 0.211, 0][this.season] * (1 - fade(552, 26)), t, 0.163)
    if (!playing) return
    if (speed < 0.22) {
      this.roll!.playbackRate.setTargetAtTime(0.045, t, 0.21)
      this.motor!.frequency.setTargetAtTime(39, t, 0.14)
      return
    }
    this.motor!.frequency.setTargetAtTime(40 + speed * 1.26, t, 0.21)
    this.roll!.playbackRate.setTargetAtTime(0.16 + (0.84 * speed) / kmh, t, 0.28)
    this.left!.pan.setTargetAtTime(-0.61 * Math.cos(yaw), t, 0.26)
    if (speed < 3) return
    const step = kmh / 2.4
    if (this.next < 0 || Math.abs(s - this.next) > step + 0.08) this.next = (Math.floor(s / step) + 1) * step
    if (s >= this.next - 0.24) {
      const time = t + Math.max(0, (this.next - s) / (speed / 3.6))
      for (let j = 0; j < 2; j++) {
        let click = ctx.createBufferSource()
        click.buffer = this.click!
        click.playbackRate.value = this.random(0.946, 1.054)
        const level = ctx.createGain(),
          spatial = ctx.createStereoPanner()
        level.gain.value = this.random(0.365, 0.47) * (j ? 0.77 : 1)
        spatial.pan.value = (j ? 0.26 : -0.31) * Math.cos(yaw)
        click.connect(level)
        level.connect(spatial)
        spatial.connect(this.main)
        click.start(time + (j * 2.05) / (speed / 3.6))
      }
      this.next += step
    }
  }
}
