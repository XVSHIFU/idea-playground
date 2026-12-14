import * as T from 'three'
import { dots } from './dots'
import { day, timeText, type Traffic } from './timetable'
import { V } from './track'

// A small glyph atlas in code keeps changing minutes legible offline and on the GLES recorder.
export function print(
  parent: T.Object3D,
  pos: T.Vector3,
  a: number,
  width: number,
  cols: number,
  rows: number,
  wood = false,
) {
  const w = cols * 18 + 12,
    h = rows * 24 + 8,
    buf = new Uint8Array(w * h * 4)
  const sheet = new T.DataTexture(buf, w, h, T.RGBAFormat)
  sheet.colorSpace = T.SRGBColorSpace
  sheet.magFilter = T.LinearFilter
  sheet.minFilter = T.LinearMipMapLinearFilter
  sheet.generateMipmaps = true
  const ink = new T.Mesh(
    new T.PlaneGeometry(width, (width * h) / w),
    new T.MeshBasicMaterial({ map: sheet, toneMapped: false }),
  )
  ink.position.copy(pos)
  ink.rotation.y = a
  parent.add(ink)
  let last = ''
  const update = (lines: string[]) => {
    ink.visible = !!lines.length
    if (!lines.length || lines.join() === last) return
    last = lines.join()
    for (let i = 0; i < w * h; i++) {
      const grain = wood ? Math.sin((i % w) * 0.52) * 6 + Math.sin(i * 129.84) * 4 : 0
      const c = wood ? [149 + grain, 103 + grain, 62 + grain] : [22, 33, 32]
      buf.set([...c, 255], 4 * i)
    }
    lines.forEach((line, r) => {
      let x = 6
      for (const ch of line) {
        const glyph = dots[ch]
        if (glyph)
          glyph.forEach((mask, y) => {
            for (let q = 0; q < 18; q++)
              if ((mask >> q) & 1 && x + q < w)
                buf.set(
                  wood ? [255, 240, 199, 255] : r ? [255, 190, 97, 255] : [200, 233, 215, 255],
                  4 * ((h - 6 - y - r * 24) * w + x + q),
                )
          })
        x += ch.charCodeAt(0) < 128 ? 10 : 18
      }
    })
    sheet.needsUpdate = true
  }
  return { ink, update }
}
export function notices(a: T.Group, m: T.Group, s: T.Group) {
  const boards = [
    print(a, V(-5.81, 1.98, -1.32), Math.PI / 2, 0.99, 16, 2),
    print(m, V(-5.58, 2.05, 4.74), Math.PI / 2, 1.07, 16, 3),
    print(s, V(-5.746, 2.155, 4), Math.PI / 2, 1.04, 16, 2),
    print(m, V(-7.84, 1.84, 6.91), Math.PI, 2.26, 16, 3),
    print(m, V(-14, 2.43, -16.19), 0, 1.92, 16, 2),
  ]
  const clock = new T.Group()
  clock.position.set(-8.04, 1.81, 1.73)
  m.add(clock)
  const face = new T.Mesh(new T.CircleGeometry(0.24, 32), new T.MeshBasicMaterial({ color: 0xf0e7d5 }))
  clock.add(face)
  const hands: T.Mesh[] = []
  const ink = new T.MeshBasicMaterial({ color: 0x19272d })
  for (let i = 0; i < 14; i++) {
    const hand = new T.Mesh(new T.BoxGeometry(0.018, i < 12 ? 0.038 : i === 12 ? 0.125 : 0.177, 0.014), ink)
    if (i < 12)
      hand.position.set(0.211 * Math.sin((i * Math.PI) / 6), 0.211 * Math.cos((i * Math.PI) / 6), 0.01)
    else {
      hand.geometry.translate(0, i === 12 ? 0.052 : 0.072, 0)
      hand.position.z = 0.015
      hands.push(hand)
    }
    hand.rotation.z = (-i * Math.PI) / 6
    clock.add(hand)
  }
  return (eye: T.Vector3, h: number, o?: Traffic) => {
    clock.visible = clock.getWorldPosition(V()).distanceToSquared(eye) < 32 ** 2
    hands[0].rotation.z = (-h * Math.PI) / 6
    hands[1].rotation.z = -h * Math.PI * 2
    boards.forEach(({ ink, update }, i) => {
      if (ink.getWorldPosition(V()).distanceToSquared(eye) > 44 ** 2) {
        ink.visible = false
        return
      }
      if (!o) {
        update(i === 3 ? ['     水鏡駅  待合室', '① 青楓口   ② 汐見', '      随心旅行'] : [])
        return
      }
      const stamp = (t: number) =>
        (Math.floor(t / day) > Math.floor(o.now / day) ? '明' : '') + timeText(t, true)
      const row = (k: number) =>
        ['①水鏡', '①青楓口', '②汐見', '②水鏡'][k] +
        '  ' +
        stamp(o.panel[2 * k]) +
        ' / ' +
        stamp(o.panel[2 * k + 1])
      update([
        '発車ご案内    ' + timeText(o.now),
        ...(i === 1 || i === 3 ? [row(1), row(2)] : [row(i === 4 ? 2 : i === 2 ? 3 : 0)]),
      ])
    })
  }
}
