import { addPhoto, album } from './journal'
import { Journey } from './journey'
import { Visit } from './visit'
import { snapshot, restore, writeSlot, where } from './memory'
import raw from '../tests/witness.json?raw'
import { $ } from './controls'

// Same serializer, validator, slot writer and album as the journey. This
// page uses a separate database so an example never replaces a user's trip.
export function book() {
  const gallery = album()
  const v = new Visit(new Journey())
  const url = new URL(location.href)
  const initial = !url.searchParams.has('reopen')
  const key = 'natsu-maple-rail.example.natsu.10.manual'
  const mount = $('scene')
  const modal = $('album')
  if (initial) restore(v, raw)
  mount.className = 'book'
  mount.innerHTML = `<article><small>潮風線　／　旅の記憶</small><h1 id="titleBook"></h1>
 <p id="place"></p>
 <div id="journeyActions"><button id="demoStore"></button><button id="demoGallery">相册实例</button></div>
 <p id="feedback" role="status"></p><footer>本页使用实际行程记录和离线原片展示存档。演示存储与个人旅程分开，照片和进度留在本机浏览器。</footer>
 <a href="./?mode=coast">去海岸试乘　↗</a>　<a href="./report.html">查看旅行手册</a></article>`
  mount.append(modal)
  const print = (msg: string) => ($('feedback').textContent = msg)
  const show = () => {
    const t = where(v),
      j = v.j
    $('titleBook').textContent = t.place + '　' + t.time
    $('place').textContent =
      t.line +
      '　·　' +
      t.season +
      '　·　' +
      t.sky +
      '　·　' +
      (j.docked ? j.station.name + '駅 等候中' : '列车运行中') +
      '\n' +
      '位置　' +
      j.eye.p
        .toArray()
        .map((q) => q.toFixed(2))
        .join(' / ') +
      ' m　　朝向　' +
      (((((j.eye.yaw * 180) / Math.PI) % 360) + 360) % 360).toFixed(1) +
      '°'
    mount.style.backgroundImage =
      'linear-gradient(0deg,#061615eb,transparent 86%),url("./public/album/sea' +
      (j.coastEnd ? '18' : '0') +
      '.webp")'
  }
  show()
  const button = $('demoStore')
  button.textContent = initial ? '保存汐見进度并重开' : '从浏览器继续旅行'
  button.onclick = () => {
    try {
      if (initial) {
        writeSlot(
          { setItem: (id: string, val: string) => localStorage.setItem(id.replace('.natsu.10.', '.example.natsu.10.'), val) },
          'manual',
          snapshot(v),
        )
        url.searchParams.set('reopen', '1')
        location.assign(url)
      } else {
        const bytes = localStorage.getItem(key)
        if (!bytes) {
          url.searchParams.delete('reopen')
          location.assign(url)
          return
        }
        const message = restore(v, bytes)
        show()
        print(message + '。车门、位置与镜头已从本机读回。背景为同一地点的日间摄影原片。')
        button.textContent = '再演示一次'
        button.onclick = () => location.assign('./?mode=book')
      }
    } catch {
      print('浏览器无法读写，允许本机站点数据后可重试。')
    }
  }
  const sample = $('demoGallery') as HTMLButtonElement
  sample.onclick = async () => {
    sample.disabled = true
    try {
      if (!localStorage.getItem('natsu-maple-rail.natsu.example.reel')) {
        print('正在将三张原片放入演示相册…')
        for (const [id, place, time, sky] of [
          [13, '海岸列车', '14:39', '晴'],
          [16, '汐見街道', '18:50', '晴'],
          [17, '汐見渔港', '20:33', '大雨'],
        ] as const) {
          let res = await fetch('./public/album/sea' + id + '.png')
          let blob = await res.blob()
          if (!res.ok || !blob.type.includes('png')) {
            const im = await createImageBitmap(await (await fetch('./public/album/sea' + id + '.webp')).blob())
            const cv = document.createElement('canvas')
            cv.width = im.width
            cv.height = im.height
            cv.getContext('2d')!.drawImage(im, 0, 0)
            im.close()
            blob = await new Promise<Blob>((yes, no) => cv.toBlob((value) => (value ? yes(value) : no())))
          }
          await addPhoto(blob, { line: '潮風線', place, time, sky, season: '夏 · 青枫', mm: 24 })
        }
        localStorage.setItem('natsu-maple-rail.natsu.example.reel', '1')
      }
      print('这里可以查看、收藏、导出或删除演示原片。')
      await gallery()
    } catch {
      print('示例照片无法写入。请在手册中直接查看原片，或释放空间后重试。')
    } finally {
      sample.disabled = false
    }
  }
}
