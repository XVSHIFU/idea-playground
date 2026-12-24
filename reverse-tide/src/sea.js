/* The mathematical part has no DOM and no access to the original print.
   Each copy of Ocean owns only its present raster and overwrite scratch. */
const ReverseTide = (() => {
  'use strict';
  const width = 1856, height = 848, count = width * height;
  const side = 4, cols = width / side, rows = height / side, limit = 160;
  const tau = Math.PI * 2;

  // A slowly drifting, periodic current. Even steps shear rows and odd
  // steps shear columns. Integers keep the raster free of interpolation.
  const tide = Array.from({ length: limit }, (_, t) => {
    const vertical = t & 1, length = vertical ? cols : rows;
    const f = t / 240 * tau;
    return Int32Array.from({ length }, (unused, j) => {
      const x = j / length * tau;
      return Math.round(vertical
        ? 3.6 * Math.sin(2*x - 0.65 + 1.5*f) + 1.3 * Math.sin(5*x + 0.7*f)
        : -5.6 * Math.sin(x + 0.9 - f) + 1.5 * Math.cos(3*x - 1.45*f));
    });
  });

  class Ocean {
    constructor(module, bytes) {
      if (bytes.length !== count * 4) throw Error('画面尺寸不符');
      this.core = new WebAssembly.Instance(module).exports;
      const memory = this.core.memory.buffer;
      this.shifts = new Int32Array(memory, this.core.offsets(), cols);
      this.views = new Map();
      this.select(this.core.pixels());
      this.bytes.set(bytes);
    }
    select(ptr) {
      if (!this.views.has(ptr)) {
        const mem = this.core.memory.buffer;
        this.views.set(ptr, {
          bytes: new Uint8ClampedArray(mem, ptr, count * 4),
          words: new Uint32Array(mem, ptr, count)
        });
      }
      const view = this.views.get(ptr);
      this.bytes = view.bytes;
      this.words = view.words;
    }
    move(t, backward) {
      this.shifts.set(tide[t]);
      this.select(this.core.advance(t, t & 1, Number(backward)));
    }
  }

  // A comparison reads both states. Its output never enters the dynamics.
  function difference(first, second, ink) {
    let n = 0;
    if (!ink) {
      for (let i = 0; i < count; i++) n += first[i] !== second[i];
      return n;
    }
    for (let i = 0; i < count; i++) {
      const p = first[i], changed = p !== second[i];
      n += changed;
      const light = ((p & 255) + 2 * ((p >>> 8) & 255) + ((p >>> 16) & 255)) >>> 4;
      // Two inks: blue-black for matches, cinnabar for differences.
      ink[i] = changed ? 0xff1439c0 + 0x010201 * light : 0xff331e07 + 0x010101 * light;
    }
    return n;
  }

  class Experiment {
    constructor(module, bytes) {
      this.module = module;
      this.sea = new Ocean(module, bytes);
      this.time = 0;
      this.control = null;
      this.pin = null;
    }
    seek(target) {
      if (!Number.isInteger(target) || target < 0 || target > limit)
        throw RangeError('步数必须在 0 与 ' + limit + ' 之间');
      while (this.time !== target) {
        const back = target < this.time;
        // Reverse the transformation that arrived here, not the next one.
        const t = this.time - Number(back);
        this.sea.move(t, back);
        if (this.control) this.control.move(t, back);
        this.time += back ? -1 : 1;
      }
    }
    flip(x, y) {
      if (this.pin) throw Error('已有一处改动');
      if (![x,y].every(Number.isInteger) || x < 0 || x >= width || y < 0 || y >= height)
        throw RangeError('请在画内选点');
      const index = (y * width + x) * 4 + 2;
      const before = this.sea.bytes[index];
      this.control = new Ocean(this.module, this.sea.bytes);
      this.sea.bytes[index] ^= 1;
      this.pin = { x, y, time: this.time, before, after: this.sea.bytes[index] };
    }
    undoFlip() {
      const pin = this.pin;
      if (!pin || pin.time !== this.time) throw Error('请先回到改动发生的那一步');
      const i = (pin.y * width + pin.x) * 4 + 2;
      if (this.delta() !== 1 || this.sea.bytes[i] !== pin.after)
        throw Error('未能定位原来的改动');
      this.sea.bytes[i] ^= 1;
      if (this.delta() !== 0) {
        this.sea.bytes[i] ^= 1;
        throw Error('仍有像素不同');
      }
      // Discard the control. The altered ocean alone continues home.
      this.control = this.pin = null;
      return pin;
    }
    delta(ink) {
      return this.control ? difference(this.sea.words, this.control.words, ink) : 0;
    }
    check(referenceBytes) {
      if (referenceBytes.byteLength !== count * 4) throw Error('核对用的尺寸不符');
      const ref = new Uint32Array(referenceBytes.buffer, referenceBytes.byteOffset, count);
      return difference(this.sea.words, ref);
    }
  }

  return Object.freeze({ width, height, cols, rows, side, count, limit, Experiment });
})();

if (typeof module === 'object' && module.exports) module.exports = ReverseTide;
