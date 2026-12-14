// Optional. Restore the pre-rendered fallbacks for offline, non-WebGL devices.
import { writeFile, mkdir } from 'node:fs/promises'
const start = new URL('https://xvshifu.github.io/idea-playground/projects/natsu-maple-rail/public/')
await mkdir('public/film', { recursive: true })
for (const n of ['lake', 'coast', 'rain', 'ring0', 'ring1', 'ring2', 'ring3', '11.1-motion', 'boarding']) {
  const name = 'film/' + n + '.mp4'
  const response = await fetch(new URL(name, start))
  if (!response.ok) throw Error(response.status + ' ' + name)
  const bytes = new Uint8Array(await response.arrayBuffer())
  if (String.fromCharCode(...bytes.slice(4, 8)) !== 'ftyp') throw Error('Missing MP4 ' + name)
  await writeFile('public/' + name, bytes)
  console.log(name, bytes.length)
}
