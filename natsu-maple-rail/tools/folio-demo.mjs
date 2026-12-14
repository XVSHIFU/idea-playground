// Portable material review copy. Uses the real components, excludes the scene renderer, IDB and camera captures.
import { readFileSync, writeFileSync } from 'node:fs'
import { build } from 'esbuild'
const read = (n) => readFileSync(n, 'utf8')
const encode = (n, type) => 'data:' + type + ';base64,' + readFileSync('public/' + n).toString('base64')
const base = process.argv[3] || '/'
const entry = `import {controls} from './src/controls'
import {previewBook} from './src/review'
controls()
previewBook()`
const result = await build({
  stdin: { contents: entry, resolveDir: process.cwd(), loader: 'ts' },
  write: false,
  bundle: true,
  format: 'iife',
  minify: true,
  target: 'es2020',
  define: { 'import.meta.env.DEV': 'false' },
})
const shots = [0, 2, 3, 5, 6, 7, 10, 13, 16, 17]
const urls = Object.fromEntries(
  shots.map((i) => ['/album/sea' + i + '.webp', encode('album/sea' + i + '.webp', 'image/webp')]),
)
let css = read('src/style.css') + '\n' + read('src/folio.css') + '\n' + read('src/spatial.css')
css = css.replace(/\/print\/([A-Za-z.-]+)\b/g, (_, n) =>
  encode('print/' + n, n.endsWith('woff') ? 'font/woff' : 'image/webp'),
)
const art = shots
  .map(
    (i) =>
      '<script id="print-' +
      i +
      '" type="application/octet-stream">' +
      urls['/album/sea' + i + '.webp'] +
      '</script>',
  )
  .join('')
const license =
  '<script type="text/plain" id="font-license">' + read('public/print/Noto-CJK-license.txt') + '</script>'
let html = read('index.html')
  .replace('<html lang="zh-CN">', '<html lang="zh-CN" data-sample>')
  .replace(/<link [^>]+>/g, '')
  .replace('</head>', () => '<base href="' + base + '"><style>' + css + '</style></head>')
  .replace(
    /<script type="module"[^>]+><\/script>/,
    () =>
      license +
      art +
      '<script>' +
      result.outputFiles[0].text.replaceAll('</script', '<\\/script') +
      '</script>',
  )
writeFileSync(process.argv[2], html)
