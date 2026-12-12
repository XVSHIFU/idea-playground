// All of the garden's sounds originate here. The audio clock times both notes
// and their envelopes, even when drawing a frame takes longer than expected.
const rnd = (a, b) => a + (b - a) * Math.random();
const D = 146.8324;
const scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24].map(n => D * 2 ** (n / 12));

export class GardenAudio {
  constructor() {
    this.enabled = false;
    this.night = 0;
    this.last = new Map();
    this.visibility = () => {
      const c = this.ctx;
      if (!c || !this.enabled) return;
      if (document.hidden) c.suspend().catch(() => {});
      else c.resume().catch(() => {});
    };
  }

  async toggle() {
    clearTimeout(this.closeTimer);
    if (this.enabled) {
      this.enabled = false;
      const c = this.ctx;
      this.master.gain.setTargetAtTime(0, c.currentTime, .04);
      this.closeTimer = setTimeout(() => {
        if (!this.enabled && this.ctx === c) this._release();
      }, 300);
      return false;
    }
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return false;
    let c = this.ctx;
    this.enabled = true;
    try {
      if (!c) {
        this.ctx = c = new Audio({ latencyHint: 'interactive' });
        const start = c.resume();
        this._build(c);
        document.addEventListener('visibilitychange', this.visibility);
        await start;
      } else await c.resume();
      if (this.enabled && c === this.ctx) {
        this.master.gain.setTargetAtTime(.85, c.currentTime, .10);
        this._ambient();
        this._pluck(c.currentTime + .08, scale[5], .055, -.22);
      }
    } catch {
      if (c === this.ctx) this._release();
    }
    return this.enabled;
  }

  _release() {
    clearTimeout(this.timer);
    document.removeEventListener('visibilitychange', this.visibility);
    this.enabled = false;
    this.ctx?.close().catch(() => {});
    this.ctx = this.master = this.mix = this.air = this.insects = this.noise = null;
    this.last.clear();
  }

  _build(c) {
    const sr = c.sampleRate;
    this.master = c.createGain();
    this.master.gain.value = 0;
    this.master.connect(c.destination);
    const limiter = c.createDynamicsCompressor();
    limiter.threshold.value = -12;
    limiter.knee.value = 10;
    limiter.ratio.value = 5;
    limiter.attack.value = .006;
    limiter.release.value = .28;
    limiter.connect(this.master);
    this.mix = c.createGain();
    this.mix.connect(limiter);

    // Short, diffuse stereo response, with sparse first echoes from the hills.
    const impulse = c.createBuffer(2, Math.ceil(1.65 * sr), sr);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let smoothed = 0;
      for (let i = Math.floor(sr * .034); i < data.length; i++) {
        smoothed = smoothed * .55 + rnd(-.45, .45);
        data[i] = smoothed * (1 - i / data.length) ** 3;
      }
      data[Math.floor((.058 + .011 * ch) * sr)] = 3.5;
      data[Math.floor((.127 - .017 * ch) * sr)] = 1.8;
    }
    this.air = c.createConvolver();
    this.air.buffer = impulse;
    const wet = c.createGain();
    wet.gain.value = .27;
    this.air.connect(wet).connect(limiter);

    this.noise = c.createBuffer(1, Math.ceil(3.74 * sr), sr);
    const samples = this.noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = rnd(-1, 1);

    // Each noise band has a different playback speed and breathing period.
    for (const [hz, rate, level, pan, drift] of [
      [258, .74, .064, -.66, .073], [410, .91, .049, .58, .097],
      [1550, .84, .023, -.6, .14], [805, 1.02, .037, .60, .26],
      [3200, .97, .009, .38, .37]
    ]) {
      const src = this._noiseSource(hz, .72, rate);
      const gain = c.createGain();
      gain.gain.value = level;
      const lfo = c.createOscillator();
      lfo.frequency.value = drift;
      const depth = c.createGain();
      depth.gain.value = level * .31;
      lfo.connect(depth).connect(gain.gain);
      lfo.start();
      src.filter.connect(gain).connect(this._space(pan, false));
      src.start(0, rnd(0, 3));
    }
    this.insects = c.createGain();
    this.insects.gain.value = this.night;
    this.insects.connect(this.mix);
    for (const [hz, pan, speed] of [[3610, -.64, 1], [3090, .57, .84]]) {
      const loop = c.createBuffer(1, Math.ceil(6.7 * sr), sr);
      const data = loop.getChannelData(0);
      for (let t = .1; t < 6.1; t += rnd(.62, 1.75)) {
        const strength = rnd(.0012, .0038);
        for (let j = 0; j < 4; j++) {
          const offset = Math.floor((t + j * .049) * sr);
          for (let i = 0; i < sr * .034; i++) {
            const u = i / sr;
            data[offset + i] = strength * Math.sin(Math.PI * u / .034) ** 2
              * Math.sin(2 * Math.PI * u * (hz + 960 * u));
          }
        }
      }
      const src = c.createBufferSource();
      src.buffer = loop;
      src.loop = true;
      src.playbackRate.value = speed;
      src.connect(this._space(pan, false, this.insects));
      src.start();
    }
    this.nextWater = 1;
    this.nextBird = 2.5;
    this.nextString = 8;
  }

  setNight(amount) {
    const n = Math.max(0, Math.min(1, amount));
    if (Math.abs(n - this.night) < .005 && n !== 0 && n !== 1) return;
    if (this.night === n) return;
    this.night = n;
    if (this.insects) this.insects.gain.setTargetAtTime(n, this.ctx.currentTime, .34);
  }

  _space(pan, reverb = true, destination = this.mix) {
    const c = this.ctx;
    const p = c.createStereoPanner ? c.createStereoPanner() : c.createGain();
    if (p.pan) p.pan.value = pan;
    p.connect(destination);
    if (reverb) p.connect(this.air);
    return p;
  }

  _noiseSource(hz, q, rate = 1) {
    const c = this.ctx;
    const src = c.createBufferSource();
    src.loop = true;
    src.buffer = this.noise;
    src.playbackRate.value = rate;
    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = hz;
    filter.Q.value = q;
    src.connect(filter);
    return { filter, start: (t, offset) => src.start(t, offset), stop: t => src.stop(t) };
  }

  _shape(t, attack, duration, amplitude, out) {
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(amplitude, t + attack);
    gain.gain.exponentialRampToValueAtTime(amplitude * .001, t + duration);
    gain.gain.linearRampToValueAtTime(0, t + duration + .008);
    gain.connect(out);
    return gain;
  }

  _wash(t, out, from, to, amp, duration, rise) {
    const src = this._noiseSource(from, .91, rnd(.71, 1.1));
    src.filter.frequency.setValueAtTime(from, t);
    src.filter.frequency.exponentialRampToValueAtTime(to, t + duration);
    src.filter.connect(this._shape(t, rise, duration, amp, out));
    src.start(t, rnd(0, 3));
    src.stop(t + duration + .012);
  }

  _tone(t, out, hz, amp, duration, rise = .008, curve = []) {
    const osc = this.ctx.createOscillator();
    osc.frequency.setValueAtTime(hz, t);
    for (const [offset, target] of curve) {
      osc.frequency.exponentialRampToValueAtTime(target, t + offset);
    }
    osc.connect(this._shape(t, rise, duration, amp, out));
    osc.start(t);
    osc.stop(t + duration + .012);
  }

  _pluck(t, hz, amp, pan) {
    const out = this._space(pan);
    // Silk string: soft nail attack, slight pitch relaxation and quicker
    // damping of the upper partials than the body of the note.
    for (const [ratio, level, length] of [
      [1, 1, 3.9], [2.001, .57, 2.42], [3.004, .29, 1.68],
      [4.009, .094, 1.05], [5.016, .068, .63], [7.033, .047, .32]
    ]) {
      const f = hz * ratio;
      this._tone(t, out, f * 1.009, amp * level, length, .007, [[.077, f], [.31, f * .998]]);
    }
    this._wash(t, out, 1800, 390, amp * .62, .11, .004);
  }

  _bird(t, pan, amp) {
    const out = this._space(pan);
    const f = rnd(1280, 1850);
    this._tone(t, out, f, amp, .28, .055, [[.065, 1.42*f], [.15, 1.17*f]]);
    this._tone(t+.18, out, 1.26*f, amp*.84, .42, .082, [[.055, 1.51*f], [.17, 1.08*f], [.25, 1.22*f]]);
    if (Math.random() > .45) this._tone(t+.61, out, 1.2*f, amp*.63, .21, .034, [[.125, f*.87]]);
  }

  _drop(t, pan, amp, hz) {
    const out = this._space(pan);
    this._tone(t, out, hz, amp, .32, .009, [[.048, hz * 1.86], [.17, hz * 2.17]]);
    this._tone(t+.022, out, hz*.5, amp*.45, .39, .016, [[.059, hz*.65]]);
    this._wash(t, out, 2400, 950, amp, .26, .018);
  }

  _ambient() {
    clearTimeout(this.timer);
    if (!this.enabled) return;
    const t = this.ctx.currentTime + .09;
    if (t >= this.nextWater) {
      const pan = rnd(.06, .68);
      this._drop(t, pan, .008, rnd(360, 720));
      this._drop(t + rnd(.15, .52), pan, .005, rnd(410, 820));
      this.nextWater = t + rnd(2, 6);
    }
    if (t >= this.nextBird) {
      if (this.night < .78) this._bird(t, rnd(-.9, .9), .013 * (1 - this.night));
      this.nextBird = t + rnd(9, 22);
    }
    if (t >= this.nextString) {
      const i = Math.floor(rnd(0, 6));
      this._pluck(t, scale[i], .028, -.37);
      this._pluck(t + rnd(.79, 1.57), scale[i + 2], .021, -.21);
      this.nextString = t + rnd(16, 31);
    }
    this.timer = setTimeout(() => this._ambient(), 1250);
  }

  play(name) {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime + .012;
    const lock = { bell: 1, pine: .7, heron: .66, falls: .65, complete: 2, pond: .09 };
    if (t - (this.last.get(name) ?? -Infinity) < (lock[name] ?? .24)) return;
    this.last.set(name, t);
    this.nextString = Math.max(this.nextString, t + 8);
    switch (name) {
      case 'pine':
        this._wash(t, this._space(-.56), 870, 4100, .18, 2.1, .31);
        this._bird(t + .24, -.47, .037);
        this._bird(t + 1.14, .32, .012);
        this.nextBird = t + 12;
        break;
      case 'heron':
        for (let i = 0; i < 5; i++) {
          this._wash(t + i * .26, this._space(-.24 + i * .2), 880, 245,
            .37 / (1 + i * .28), .52, .1);
        }
        this._bird(t + 1.32, .56, .015);
        break;
      case 'pond':
        this._drop(t, rnd(-.37, .37), .072, rnd(325, 490));
        this._drop(t+.19, .26, .024, rnd(520, 670));
        break;
      case 'bell': {
        const out = this._space(.1);
        for (const [ratio, level, duration] of [
          [.5, .033, 6.6], [1, .123, 7.6], [1.005, .044, 6.8], [1.503, .056, 6.4],
          [2.018, .044, 4.6], [2.704, .025, 2.8], [3.53, .017, 1.7], [5.18, .009, .87]
        ]) this._tone(t, out, D * ratio, level, duration, .017);
        this._wash(t, out, 390, 230, .25, .28, .01);
        break;
      }
      case 'lotus':
        this._pluck(t, scale[4], .09, -.23);
        this._pluck(t+.42, scale[6], .067, .18);
        break;
      case 'falls':
        this._wash(t, this._space(.25), 380, 1920, .34, 1.94, .17);
        this._wash(t+.08, this._space(-.09), 2800, 1020, .16, 1.7, .15);
        for (let i = 0; i < 5; i++) this._drop(t+rnd(.13,.81), rnd(-.28,.52), .02, rnd(310,650));
        break;
      case 'change':
        this._pluck(t, scale[this.night > .48 ? 0 : 3], .089, 0);
        break;
      case 'complete':
        [0, 3, 5, 6, 8, 10].forEach((n, i) => this._pluck(
          t+[0,.25,.49,.92,1.27,1.96][i], scale[n], .078 - i*.005, -.42 + i*.17));
        break;
    }
  }
}
