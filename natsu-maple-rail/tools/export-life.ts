import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { cutSuit } from '../src/traveller'
import { fingers, sculpt } from './face'
import fs from 'node:fs'
import { gzipSync } from 'node:zlib'
globalThis.FileReader = class {
  async readAsArrayBuffer(b: Blob) {
    this.result = await b.arrayBuffer()
    this.onloadend()
  }
} as any
const parts = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))
for (const [i, name] of ['daytrip', 'counter', 'return'].entries()) {
  const older = i === 2,
    shop = i === 1,
    m = parts[i]
  const actor = cutSuit(shop, {
    older,
    head: (t, h, c) => sculpt(t, h, m.face, shop, older, c),
    palm: (t, h, c, s) => fingers(t, h, c, s, m.hand),
  })
  // Store coarse connectivity as little-endian indices, with shared bind data.
  actor.userData.indices = Buffer.from(new Uint16Array(actor.userData.far).buffer).toString('base64')
  delete actor.userData.far
  actor.name = name
  actor.material.name = 'indigo-canvas'
  actor.updateMatrixWorld()
  const glb = await new GLTFExporter().parseAsync(actor, { binary: true })
  const compressed = gzipSync(new Uint8Array(glb as ArrayBuffer), { level: 9 })
  fs.writeFileSync('public/mori/' + name + '.glb.gz', compressed)
  console.log(name, actor.geometry.index!.count / 3, compressed.length)
}
