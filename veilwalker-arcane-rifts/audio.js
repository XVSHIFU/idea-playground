(() => {
  'use strict';
  let ctx, bus, output, noise, breeze, surf, sustain, timer;
  let muted = false, paused = false, realm = 0, held = null;
  const recent = Object.create(null);
  const chance = (lo, hi) => lo + Math.random() * (hi - lo);
  const notes = [
    [146.83, 220, 293.66, 329.63, 349.23, 440],
    [196, 293.66, 392, 440, 493.88, 587.33],
    [110, 164.81, 220, 277.18, 311.13, 415.3]
  ];
  const wind = [[4200, .14, 190, .39], [1850, .09, 370, .17], [950, .07, 125, .36]];
  function gain(volume, dest) {
    const n = ctx.createGain();
    n.gain.value = volume;
    n.connect(dest);
    return n;
  }
  function pan(x, dest = bus) {
    if (!ctx.createStereoPanner || !x) return dest;
    const p = ctx.createStereoPanner();
    p.pan.value = Math.min(1, Math.max(-1, x));
    p.connect(dest);
    return p;
  }
  function air(hz, q, dest) {
    const n = ctx.createBufferSource(), f = ctx.createBiquadFilter();
    n.buffer = noise;
    n.loop = true;
    f.type = 'bandpass';
    f.frequency.value = hz;
    f.Q.value = q;
    n.connect(f);
    f.connect(dest);
    return { n, f };
  }
  function swell(dest, t, dur, level, attack) {
    const g = gain(0, dest);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(level, t + attack);
    g.gain.exponentialRampToValueAtTime(.00005, t + dur);
    return g;
  }
  function tone(dest, a, b, dur, level, delay = 0, attack = .012, shape = 'sine') {
    const t = ctx.currentTime + delay, n = ctx.createOscillator();
    n.type = shape;
    n.frequency.setValueAtTime(a, t);
    n.frequency.exponentialRampToValueAtTime(b, t + dur * .9);
    n.connect(swell(dest, t, dur, level, attack));
    n.start(t);
    n.stop(t + dur + .01);
  }
  function whoosh(dest, a, b, dur, level, attack = .06, delay = 0, q = 1.2) {
    const t = ctx.currentTime + delay;
    const { n, f } = air(a, q, swell(dest, t, dur, level, attack));
    f.frequency.setValueAtTime(a, t);
    f.frequency.exponentialRampToValueAtTime(b, t + dur * .9);
    n.start(t, chance(0, 3));
    n.stop(t + dur);
  }
  function chime(dest, hz, level, delay, dur = 1.5) {
    tone(dest, hz * 1.001, hz, dur, level, delay);
    tone(dest, hz * 2.011, hz * 2.006, dur * .48, level * .19, delay);
    if (hz < 800) tone(dest, hz * 3.94, hz * 3.93, dur * .24, level * .075, delay);
  }
  function ambience() {
    if (!muted && !paused && ctx.state === 'running') {
      const scale = notes[realm], i = Math.floor(Math.random() * 4);
      const d = pan(chance(-.55, .55));
      tone(d, scale[i], scale[i] * .999, 8, .019, 0, 2);
      tone(d, scale[i+2], scale[i+2] * 1.002, 6, .012, .7, 1.9);
      chime(d, scale[i+1] * 2, .012, 2.1, 4.2);
      whoosh(d, 260, 870, 7, .062, 2.6);
    }
    timer = setTimeout(ambience, chance(6300, 10500));
  }
  function world(index) {
    realm = index === 1 || index === 2 ? index : 0;
    if (!bus) return;
    const v = wind[realm];
    [breeze, surf].forEach(({f,g}, i) => {
      f.frequency.setTargetAtTime(v[2*i], ctx.currentTime, .46);
      g.gain.setTargetAtTime(v[2*i+1], ctx.currentTime, .48);
    });
  }
  function hold(name) {
    held = name === 'draw' || name === 'shield' ? name : null;
    if (!bus) return;
    const next = muted || paused ? null : held;
    if (sustain && sustain.name === next) return;
    if (sustain) {
      sustain.g.gain.setTargetAtTime(0, ctx.currentTime, .045);
      sustain.nodes.forEach(n => n.stop(ctx.currentTime + .32));
      sustain = null;
    }
    if (!next) return;
    const draw = next === 'draw', g = gain(0, bus);
    const {n, f} = air(draw ? 3150 : 760, 1.4, g);
    const a = ctx.createOscillator(), b = ctx.createOscillator();
    a.frequency.value = draw ? 440 : 146.83;
    b.frequency.value = draw ? 659.25 : 221.2;
    a.connect(gain(draw ? .086 : .24, g));
    b.connect(gain(.087, g));
    const lfo = ctx.createOscillator();
    lfo.frequency.value = draw ? 6.3 : 2.2;
    lfo.connect(gain(draw ? 920 : 245, f.frequency));
    g.gain.setTargetAtTime(draw ? .22 : .17, ctx.currentTime, .08);
    sustain = { name: next, g, nodes: [n,a,b,lfo] };
    sustain.nodes.forEach(o => o.start());
  }
  function mix() {
    if (!bus) return;
    output.gain.setTargetAtTime(muted || paused ? 0 : .77, ctx.currentTime, .025);
    hold(held);
  }
  function unlock() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        ctx = new AC();
        output = gain(0, ctx.destination);
        const limit = ctx.createDynamicsCompressor();
        limit.threshold.value = -14;
        limit.ratio.value = 5;
        limit.connect(output);
        bus = gain(1, limit);
        const sr = ctx.sampleRate;
        noise = ctx.createBuffer(2, sr * 4, sr);
        const ir = ctx.createBuffer(2, Math.round(sr * 2.25), sr);
        for (let c=0; c<2; c++) {
          const samples = noise.getChannelData(c), tail = ir.getChannelData(c);
          for (let i=0; i<samples.length; i++) samples[i] = chance(-1,1);
          for (let i=0; i<tail.length; i++) tail[i] = samples[i] * (1-i/tail.length) ** 3;
        }
        const room = ctx.createConvolver();
        room.buffer = ir;
        bus.connect(room);
        room.connect(gain(.31, limit));
        function bed(hz) {
          const g = gain(0, bus), {n,f} = air(hz, 1.1, g);
          n.start(0, chance(0, 3));
          return {f,g};
        }
        breeze = bed(3000);
        surf = bed(150);
        world(realm);
        mix();
        timer = setTimeout(ambience, 1300);
      } catch (_) {
        clearTimeout(timer);
        if (ctx && ctx.close) ctx.close().catch(() => {});
        ctx = bus = null;
        return;
      }
    }
    if (!paused && ctx.state !== 'running') ctx.resume().catch(() => {});
  }
  function play(name, x = 0) {
    if (!bus || paused || muted || ctx.state === 'closed') return;
    const t = ctx.currentTime;
    if (t - (recent[name] ?? -1) < (name === 'draw' ? .065 : .045)) return;
    recent[name] = t;
    const d = pan(x * .78);
    const bells = (seq, vol, step = .09, start = 0) =>
      seq.forEach((hz, i) => chime(d, hz, vol, start + i * step));
    switch (name) {
      case 'select':
        chime(d, 880, .04, 0, .38);
        whoosh(d, 1700, 450, .19, .11, .01);
        break;
      case 'draw':
        chime(d, notes[realm][Math.floor(chance(2,6))] * 2, .029, 0, .41);
        whoosh(d, 2300, 5600, .17, .08, .016);
        break;
      case 'open':
        whoosh(d, 230, 3550, 1.47, .57, .31);
        whoosh(d, 4800, 160, 1.42, .32, .05, .29);
        tone(d, 155, 54, 1.51, .31, .25, .062);
        bells([329.63, 493.88, 659.25, 987.77, 1318.51], .065, .083, .14);
        break;
      case 'travel':
        whoosh(d, 140, 2250, .77, .67, .43);
        whoosh(d, 3050, 130, 1.23, .49, .05, .41);
        tone(d, 111, 392, .62, .085, 0, .39);
        tone(d, 130, 43, 1.17, .31, .4, .04);
        bells([392, 587.33, 783.99], .055, .19, .52);
        break;
      case 'shield':
        whoosh(d, 500, 4200, .56, .33, .1);
        tone(d, 80, 146.83, .51, .21, 0, .054);
        bells([440, 659.25, 880], .065, .054);
        break;
      case 'block':
        whoosh(d, 3750, 290, .61, .51, .009);
        tone(d, 230, 77, .45, .26, 0, .006, 'triangle');
        bells([587.33, 1174.66, 880], .085, .033);
        break;
      case 'fold':
        [-.78,.75,-.5,.4,0].forEach((p,i) => {
          const pos = pan(p);
          whoosh(pos, 2500 - 330*i, 124, .79, .31, .05, .098*i);
          chime(pos, [1108.73,880,659.25,440,329.63][i], .053, i*.098);
        });
        tone(d, 169, 47, 1.68, .26, .17, .2, 'triangle');
        break;
      case 'rewind':
        [392,493.88,587.33,783.99,987.77].forEach((hz,i) =>
          tone(d, hz*.96, hz, 1.17-i*.1, .066, i*.1, 1.09-i*.1));
        whoosh(d, 190, 3450, 1.23, .42, 1.05);
        tone(d, 120, 48, .84, .21, 1.09);
        chime(d, 1174.66, .08, 1.1);
        break;
      case 'hit':
        tone(d, 191, 47, .49, .32, 0, .007, 'triangle');
        whoosh(d, 980, 110, .53, .65, .014);
        break;
      case 'start': bells([293.66,440,587.33], .09, .14); break;
      case 'win':
        bells([293.66,440,587.33,739.99,880,1174.66], .09, .125);
        tone(d, 146.83, 146.83, 3.4, .093, .37, .32);
        whoosh(d, 300, 2200, 2.3, .23, .57);
        break;
      case 'fail':
        bells([329.63,293.66,220,146.83], .064, .21);
        whoosh(d, 720, 106, 2.3, .34, .32);
        break;
      case 'bell': {
        const base=x?293.66:220;
        for (const [r,amp,len] of [[1,.15,3.8],[2.01,.07,3.2],[2.71,.04,1.8],[4.08,.035,1.3],[5.4,.024,1.1]])tone(d,base*r,base*r*.999,len,amp,0,.012);
        break;
      }
      case 'crystal': bells([659.25,987.77,1318.51], .079, .073); break;
    }
  }
  window.AetherAudio = { unlock, world, hold, play,
    mute(on) { muted = !!on; mix(); },
    pause(on) { paused = !!on; mix(); }
  };
})();
