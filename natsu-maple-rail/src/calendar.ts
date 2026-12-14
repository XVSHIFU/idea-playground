import { summerSun } from './weather'
export const seasons = [
  {
    label: '夏 · 青枫',
    title: '盛夏的云与风',
    sun: 0xffedc8,
    power: 6.7,
    elevation: 1,
    air: 0xe5ffe6,
    wind: 1,
    snow: 1.1,
  },
  {
    label: '春 · 樱花',
    title: '樱花开往的方向',
    sun: 0xffefd4,
    power: 6.1,
    elevation: 0.94,
    air: 0xffefe7,
    wind: 0.83,
    snow: 0.58,
  },
  {
    label: '秋 · 红叶',
    title: '山间红叶',
    sun: 0xffcf91,
    power: 6.6,
    elevation: 0.736,
    air: 0xffecd9,
    wind: 1.18,
    snow: 0.86,
  },
  {
    label: '冬 · 初雪',
    title: '第一场雪',
    sun: 0xffe8ce,
    power: 4.15,
    elevation: 0.68,
    air: 0xcbdfff,
    wind: 0.61,
    snow: 0.36,
  },
]
export const suns = seasons.map((s) => {
  const v = summerSun.clone()
  v.y *= s.elevation
  return v.normalize()
})
export type LensSettings = { mm: number; focus: number; blur: number; ev: number; ratio: number }
export type Moment = {
  drinkRest?: { type: number; x: number; y: number; z: number }
  suite?: { light: number; door: number; screen: number; shop: number; cool: number; inside: boolean }
  traffic?: import('./timetable').Traffic
  blend?: { from: number; mix: number; weights?: number[]; air: import('./almanac').Air }
  route?: import('./coast').Route
  air?: import('./almanac').Air
  reflectionOff?: boolean
  season?: number
  photo?: LensSettings | null
  item?: number
  phase?: string
  time?: number
  spin?: number
  ritual?: number
  fortune?: number
}
export const viewfinder = (): LensSettings => ({ mm: 35, focus: 8, blur: 0.12, ev: 0, ratio: 1.5 })
export function pixels(r: number) {
  return r > 1 ? [1920, Math.round(1920 / r)] : [Math.round(1920 * r), 1920]
}
