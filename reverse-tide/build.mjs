// Run "node build.mjs" to pack the local artwork, styles, simulation, and UI.
// Pass --compile to rebuild the two small WebAssembly variants from tide.c.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const files = ['src/tide.wasm', 'src/tide-base.wasm'];
if (process.argv.includes('--compile')) {
  for (const [i, file] of files.entries()) {
    execFileSync('clang', ['--target=wasm32','-O3','-nostdlib', ...(i === 0 ? ['-msimd128'] : []),
      '-Wl,--no-entry,--export=pixels,--export=advance,--export=offsets,--strip-all',
      '-o', file, 'src/tide.c'], { stdio: 'inherit' });
    new WebAssembly.Module(readFileSync(file));
  }
  if (process.argv.includes('--kernels-only')) process.exit();
}
const utf = name => readFileSync(name, 'utf8');
const b64 = name => readFileSync(name).toString('base64');
const observations = utf('observation/steps.csv').trim().split(/\r?\n/).slice(1).map((line,i) => {
  const [step, before, after, changed] = line.split(',').map(Number);
  if (step !== i+1 || (before^1) !== after || !Number.isInteger(changed) || changed < 1 || changed > 1856*848)
    throw Error('Bad observation at step ' + (i+1));
  return [before,changed];
});
if (observations.length !== 160) throw Error('Incomplete observations');
const parts = {
  STYLE: utf('src/style.css'),
  ART: b64('art/whale.png'),
  CORE: utf('src/sea.js'),
  SCRIPT: utf('src/studio.js'),
  NOTES: utf('src/notes.js'), OBSERVATIONS: JSON.stringify(observations),
  VECTOR: b64(files[0]), BASE: b64(files[1])
};
const doc = utf('src/frame.html').replace(/@@([A-Z]+)@@/g, (tag, name) => {
  if (!(name in parts)) throw Error('Unknown part ' + name);
  return parts[name];
});
writeFileSync('index.html', doc);
console.log('index.html  ·  ' + (Buffer.byteLength(doc) / 1048576).toFixed(2) + ' MiB');
