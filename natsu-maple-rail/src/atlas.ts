import { STOP, loop } from './frame'
import { LAKE } from './lakeside'
import { length as coast } from './coast'
import { wrap, L } from './track'
import type { Journey } from './journey'
import { car, clouds } from './etching'

// Keep the geography fixed while the train goes back. The closing leg of the
// loop includes the zero marker. Align the two end points to the real stops.
export function tripPosition(j: Pick<Journey, 'branch' | 'mode' | 'bDistance' | 'travel'>) {
  if (j.branch) return Math.max(0, Math.min(1, j.bDistance / coast))
  const m = wrap(j.travel, loop)
  if (j.mode === 'preview') return 0.28 * (1 - m / (2 * L))
  return m >= STOP && m <= LAKE ? (m - STOP) / (LAKE - STOP) : wrap(STOP - m, loop) / (loop - LAKE + STOP)
}
export const stopsOn = (sea: boolean) => (sea ? ['水鏡', '汐見'] : ['青楓口', '水鏡'])

export function panorama(sea: boolean, compact = false) {
  const pin = (s: string, n: number) => {
    const tag = compact ? 'span' : 'button'
    const label = compact
      ? ''
      : 'data-station="' + s + '" aria-label="查看' + s + '附近的照片" title="查看' + s + '附近的照片"'
    return '<' + tag + ' class="pin pin' + n + '" ' + label + '><b>' + s + '</b></' + tag + '>'
  }
  return `<div class="panorama ${sea ? 'sea' : 'grove'}">
    <div class="behind"><i class="disk"></i><span class="calligraphy">${clouds}</span></div>
    <div class="vista" aria-hidden="true">
      <div class="distance"></div><div class="foreground"></div>
      <i class="course"></i><span class="trolley">${car}</span>
      <span class="petals">${'<i></i>'.repeat(7)}</span>
    </div>
    ${stopsOn(sea).map(pin).join('')}
  </div>`
}

export function photosNear(place: string) {
  if (/汐見|渔港|海岸|海边/.test(place)) return '汐見'
  if (/水鏡|湖|富士|换乘|山口列车/.test(place)) return '水鏡'
  if (/青楓|青枫|神社|参道|林道/.test(place)) return '青楓口'
  return ''
}
