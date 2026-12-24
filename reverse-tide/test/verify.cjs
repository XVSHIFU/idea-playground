// Core checks on the actual print. Only this test needs ffmpeg to decode PNG.
const { strict: assert } = require('node:assert');
const { readFileSync } = require('node:fs');
const { Experiment, width:w, height:h, count, limit } = require('../src/sea.js');
const print = require('./print.cjs');
const getModule = path => new WebAssembly.Module(readFileSync(path));
const vector = new Experiment(getModule('src/tide.wasm'), print);
const basic = new Experiment(getModule('src/tide-base.wasm'), print);
const assertSame = (a,b) => assert(Buffer.from(a.buffer,a.byteOffset,a.byteLength)
  .equals(Buffer.from(b.buffer,b.byteOffset,b.byteLength)));
for (const t of [1, 3, 8, 11, 46, 79, 114, limit, 146, 101, 36, 119, 2, 0]) {
  vector.seek(t);
  basic.seek(t);
  assertSame(vector.sea.bytes,basic.sea.bytes);
}
assert.equal(vector.check(print),0);
assert.throws(() => vector.seek(0.5));
assert.throws(() => vector.seek(-1));
assert.throws(() => vector.seek(limit+1));
assert.throws(() => vector.flip(w,0));
assert.throws(() => vector.flip(0,h));
const overlay = new Uint32Array(count);
for (const [t,x,y] of [[1,0,0],[2,w-1,h-1],[25,w-1,0],[65,0,h-1],
                        [80,966,330],[120,966,330],[160,966,330],[101,815,400]]) {
  vector.seek(t);
  vector.flip(x,y);
  const mark = vector.pin;
  assert.equal(mark.before ^ mark.after, 1);
  assert.equal(vector.delta(), 1);
  assert.throws(() => vector.flip(0,0));
  assert.equal(vector.delta(overlay),1);
  vector.seek(t-1);
  assert.throws(() => vector.undoFlip());
  vector.seek(0);
  const error = vector.check(print);
  assert.equal(vector.delta(),error);
  assert.equal(vector.delta(overlay),error);
  assert(error>1);
  if (x===966 && t===160) assert.equal(error,1229049);
  // Traversal, including going past the disturbance, must be path independent.
  vector.seek(Math.min(limit,t+5));
  vector.seek(t);
  assert.equal(vector.delta(),1);
  vector.undoFlip();
  assert.equal(vector.control,null);
  vector.seek(0);
  assertSame(vector.sea.bytes,print);
  console.log(t, '('+x+', '+y+')', 'B',mark.before,'→', mark.after, '|',error,'→ 1 →',vector.check(print));
}
// Verify independently that forward is a permutation, using unique pixel labels.
const labels = Uint32Array.from({length:count}, (_,i) => (i * 2654435761) >>> 0);
const coded = new Experiment(getModule('src/tide.wasm'),new Uint8Array(labels.buffer));
coded.seek(137);
const sorted = a => a.slice().sort();
assertSame(sorted(labels),sorted(coded.sea.words));
coded.seek(0);
assertSame(labels,coded.sea.words);
console.log('Round trips, parity, both kernels, pixel conservation and repair passed.');
