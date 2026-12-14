import { pixels, type LensSettings } from './calendar'

// Both the browser shutter and the replay harness use the same post-processed
// pixels and PNG encoder. No copy of the DOM or the on-screen viewfinder.
export function capture(gl: WebGL2RenderingContext, lens: LensSettings) {
  const [w, h] = pixels(lens.ratio)
  if (gl.drawingBufferWidth !== w || gl.drawingBufferHeight !== h) throw Error('拍摄分辨率与绘制缓冲区不一致')
  const rgba = new Uint8Array(w * h * 4)
  gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, rgba)
  if (gl.getError() !== gl.NO_ERROR) throw Error('无法读取取景画面')
  return png(rgba, w, h)
}
function write(n: number) {
  return new Uint8Array([n >>> 24, n >>> 16, n >>> 8, n])
}
const crc = Uint32Array.from({ length: 256 }, (_, b) => {
  for (let i = 0; i < 8; i++) b = (b >>> 1) ^ (b & 1 ? 0xedb88320 : 0)
  return b >>> 0
})
function part(name: string, bytes: Uint8Array) {
  const data = new Uint8Array(bytes.length + 12)
  data.set(write(bytes.length))
  data.set(new TextEncoder().encode(name), 4)
  data.set(bytes, 8)
  let c = 0xffffffff
  for (let i = 4; i < data.length - 4; i++) c = (c >>> 8) ^ crc[(c ^ data[i]) & 255]
  data.set(write(~c), data.length - 4)
  return data
}
async function png(data: Uint8Array, w: number, h: number) {
  const rows = new Uint8Array(h * (w * 3 + 1))
  for (let y = 0; y < h; y++) {
    let p = (h - 1 - y) * w * 4,
      n = y * (w * 3 + 1)
    rows[n++] = 1 // horizontal difference
    for (let x = 0; x < w; x++, p += 4)
      for (let c = 0; c < 3; c++) rows[n++] = data[p + c] - (x === 0 ? 0 : data[p + c - 4])
  }
  const stream = new Blob([rows]).stream().pipeThrough(new CompressionStream('deflate'))
  const packed = new Uint8Array(await new Response(stream).arrayBuffer())
  const header = new Uint8Array([...write(w), ...write(h), 8, 2, 0, 0, 0])
  return new Blob(
    [
      new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
      part('IHDR', header),
      part('IDAT', packed),
      part('IEND', new Uint8Array()),
    ],
    { type: 'image/png' },
  )
}
