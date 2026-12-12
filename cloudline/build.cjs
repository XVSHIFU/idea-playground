// npm install && npm run build. Only index.html is served by the hub.
// The checked-in page also carries the self-contained station calls and
// title font. Retain that payload verbatim when updating the scene and UI.
const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');
const three = path.join(path.dirname(require.resolve('three')), '..');
const read = (file) => fs.readFileSync(path.resolve(__dirname, file), 'utf8');
const media = read('index.html').match(/<script id="media" type="application\/json">([^<]+)<\/script>/)?.[1];
if (!media || JSON.parse(media).voices?.length !== 6)
  throw Error('Restore the original cloudline/index.html media block before rebuilding.');
const bundle = esbuild.buildSync({
  entryPoints: [path.join(__dirname, 'main.js')],
  bundle: true,
  write: false,
  minify: true,
  format: 'iife',
  target: 'es2022',
  nodePaths: [path.resolve(three, '..')],
  legalComments: 'inline',
});
const parts = {
  CODE: bundle.outputFiles[0].text.replace(/<\/script/gi, '<\\/script'),
  STYLE: read('style.css'),
  LIB: read(path.join(three, 'LICENSE')),
  MEDIA: media,
};
const html = read('page.html')
  .replace(/@@(\w+)@@/g, (_, k) => parts[k])
  .replace(/\r\n/g, '\n');
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log('Built', Buffer.byteLength(html), 'bytes');
