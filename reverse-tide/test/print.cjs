// Decode the unmodified PNG just as the app does at startup. Tests use
// ffmpeg for PNG decoding so their results are independent of the browser.
const { execFileSync } = require('node:child_process');
const { width:w, height:h, count } = require('../src/sea.js');
const bytes = execFileSync('ffmpeg',
  ['-loglevel','error','-i','art/whale.png','-pix_fmt','rgba','-f','rawvideo','pipe:1'],
  { maxBuffer: count*4 });
if (bytes.length !== (w-1)*h*4) throw Error('Unexpected source dimensions');
const print = new Uint8ClampedArray(count*4);
for (let y=0; y<h; y++) {
  print.set(bytes.subarray((w-1)*4*y, (w-1)*4*(y+1)), w*4*y);
  const right=w*4*(y+1);
  print.copyWithin(right-4, right-8, right-4);
}
module.exports=print;
