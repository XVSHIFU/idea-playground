// Rolling noise is tied to the odometer; chimes, air brake and cab motor
// use the same audio clock. The six local station calls work without a network.
export function makeSound(voices) {
  let ctx,
    bus,
    enabled = false,
    paused = false,
    roll,
    wind,
    motor,
    hum,
    wet,
    rain,
    voice,
    last = 0,
    phrase = 0;
  const spoken = [];
  function tone(freq, volume, len, pan = 0, delay = 0, kind = 'sine') {
    if (!ctx || !enabled || paused) return;
    const at = ctx.currentTime + delay,
      o = ctx.createOscillator(),
      env = ctx.createGain();
    o.type = kind;
    o.frequency.value = freq;
    o.connect(env);
    env.connect(bus);
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(volume, at + 0.012);
    env.gain.exponentialRampToValueAtTime(0.00003, at + len);
    o.start(at);
    o.stop(at + len + 0.03);
  }
  function noise(freq, Q) {
    const src = ctx.createBufferSource(),
      band = ctx.createBiquadFilter(),
      env = ctx.createGain();
    src.buffer = wet;
    src.loop = true;
    src.playbackRate.value = 0.82 + Math.random() * 0.4;
    band.type = 'bandpass';
    band.frequency.value = freq;
    band.Q.value = Q;
    src.connect(band);
    band.connect(env);
    env.connect(bus);
    env.gain.value = 0;
    src.start();
    return env.gain;
  }
  function init() {
    ctx = new AudioContext();
    bus = ctx.createGain();
    bus.gain.value = 0;
    bus.connect(ctx.destination);
    wet = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const a = wet.getChannelData(0);
    for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
    roll = noise(179, 0.76);
    wind = noise(542, 1.3);
    rain = noise(3600, 0.34);
    motor = ctx.createOscillator();
    hum = ctx.createGain();
    motor.connect(hum);
    hum.connect(bus);
    hum.gain.value = 0;
    motor.start();
    voices.forEach(async (b, i) => {
      try {
        spoken[i] = await ctx.decodeAudioData(Uint8Array.from(atob(b), (ch) => ch.charCodeAt(0)).buffer);
      } catch {}
    });
  }
  function sync() {
    if (!ctx) return;
    const on = enabled && !paused && !document.hidden;
    if (on && ctx.state !== 'running') ctx.resume().catch(() => {});
    bus.gain.setTargetAtTime(on ? 0.88 : 0, ctx.currentTime, 0.04);
    if (!on)
      setTimeout(() => {
        if (!enabled || paused || document.hidden) ctx.suspend().catch(() => {});
      }, 240);
  }
  function set(on) {
    try {
      if (on && !ctx) init();
      enabled = on;
      sync();
    } catch {
      enabled = false;
    }
    return enabled;
  }
  function play(event, station = 0) {
    if (event === 'wave') {
      // Two short notes, then a quieter answer as the paw comes up.
      const root = [392, 440, 523.25, 349.23, 493.88, 329.63][station];
      tone(root, 0.054, 0.32, 0, 0, 'triangle');
      tone(root * 1.25, 0.041, 0.48, 0, 0.109);
      tone(root * 1.5, 0.052, 0.73, 0, 0.52);
      tone(root * 3.01, 0.009, 0.47, 0, 0.53);
      return;
    }
    if (event === 'hello') {
      const pitch = [523, 587, 784, 440, 659, 988][station];
      tone(pitch, 0.058, 0.38);
      tone(pitch * 1.5, 0.041, 0.98, 0, 0.19);
      tone(pitch * 3, 0.008, 0.49, 0, 0.19);
      return;
    }
    if (event === 'door') {
      tone(740, 0.088, 0.5);
      tone(587, 0.086, 0.62, 0, 0.2);
    } else if (event === 'arrive') {
      [523, 659, 783, 1046].forEach((f, i) => tone(f, 0.072, 1.1, 0, i * 0.135));
    } else if (event === 'shutter') {
      tone(190, 0.11, 0.083, 0, 0, 'triangle');
      tone(385, 0.07, 0.09, 0, 0.083, 'triangle');
    } else if (event === 'stamp') {
      tone(160, 0.16, 0.17, 0, 0, 'triangle');
      tone(880, 0.04, 0.74, 0, 0.14);
    } else {
      for (const f of [1120, 1683, 2246]) tone(f, 53 / f, 1.65);
    }
  }
  function announce(i) {
    if (!enabled || !ctx) return;
    tone(660, 0.06, 0.72);
    tone(880, 0.05, 0.84, 0, 0.22);
    if (!spoken[i]) {
      const active = ctx;
      setTimeout(() => {
        if (active === ctx && spoken[i] && enabled && !paused) playVoice(i);
      }, 245);
      return;
    }
    playVoice(i);
  }
  function playVoice(i) {
    if (voice)
      try {
        voice.stop();
      } catch {}
    const g = ctx.createGain();
    g.gain.value = 0.6;
    voice = ctx.createBufferSource();
    voice.buffer = spoken[i];
    voice.connect(g);
    g.connect(bus);
    voice.start(ctx.currentTime + 0.56);
  }
  function update(t, speed, odometer, storm, tunnel, inside) {
    if (!enabled || !ctx || paused) return;
    const setGain = (p, n) => p.setTargetAtTime(n, ctx.currentTime, 0.13);
    setGain(roll, speed * 0.018 * (1 + tunnel * 0.55));
    setGain(wind, (0.027 + speed * 0.004) * (inside ? 0.42 : 1) * (1 - 0.89 * tunnel));
    setGain(rain, storm * 0.066 * (1 - tunnel));
    setGain(motor.frequency, 80 + speed * 9);
    setGain(hum.gain, 0.0019 * speed);
    const n = Math.floor(odometer / 5.4);
    if (last !== n && speed > 1.1) {
      const k = 0.013 + 0.0019 * speed;
      tone(135, k, 0.09, 0, 0, 'triangle');
      tone(87, k, 0.16, 0, 0.088, 'triangle');
      last = n;
    }
    if (!storm && t >= phrase) {
      const tune = [
        [72, 76, 79],
        [74, 79],
        [64, 71, 74],
        [69, 76, 81],
        [72, 79, 83],
        [67, 71, 74, 79],
      ][Math.floor(t / 9) % 6];
      tune.forEach((note, i) => tone(440 * 2 ** ((note - 69) / 12), 0.023, 2.15, 0, i * 0.31));
      phrase = t + 8.4;
    }
  }
  document.addEventListener('visibilitychange', sync);
  return {
    set,
    play,
    announce,
    update,
    pause(v) {
      paused = v;
      sync();
    },
  };
}
