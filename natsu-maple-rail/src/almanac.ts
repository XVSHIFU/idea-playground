import { MathUtils as M } from 'three'
import { V, wrap, up } from './track'
import { suns } from './calendar'
export const weatherNames = ['晴', '阴', '雾', '小雨', '大雨', '雷阵雨', '雪', '自动']
export const hourNames = ['清晨', '正午', '午后', '日落', '蓝调', '深夜']
export const presets = ['春晨薄雾', '盛夏午后', '夏日阵雨', '深秋晚霞', '冬夜飘雪']
export const ticks = (s: number) => {
  const light = [7.12, 6.46, 5.38, 4.92][s]
  return [12 - light + 0.28, 12, 15, 12 + light - 0.28, 12 + light + 0.42, 22.5]
}
export function face(h: number) {
  let n = Math.floor(wrap(h * 60 + 0.00001, 1440))
  return [Math.floor(n / 60), n % 60].map((v) => String(v).padStart(2, '0')).join(':')
}
const forecasts = [
  [0, 0, 0, 0],
  [0.81, 0.135, 0, 0],
  [0.74, 0.94, 0, 0],
  [0.88, 0.225, 0.29, 0],
  [0.98, 0.51, 0.87, 0],
  [1, 0.62, 1, 0],
  [0.91, 0.436, 0, 1],
]
export type Air = {
  hour: number
  cover: number
  fog: number
  rain: number
  snow: number
  wet: number
  glass: number
  flash: number
}
export class Calendar {
  hour = 15
  rate = 0
  weather = 0
  cover = 0
  fog = 0
  rain = 0
  snow = 0
  wet = 0
  glass = 0
  age = 0
  flash = 0
  lightning = true
  quietThunder = false
  set(w: number, s: number, immediate = false) {
    this.weather = w
    this.age = 0
    this.flash = 0
    if (immediate) {
      const [c, f, r, n] = forecasts[w === 7 ? 0 : w]
      this.cover = c
      this.fog = f
      this.rain = r
      this.snow = n
      this.wet = r
      this.glass = r
    }
  }
  preset(i: number) {
    const s = [1, 0, 0, 2, 3][i]
    this.hour = ticks(s)[[0, 2, 2, 3, 5][i]]
    this.rate = 0
    this.set([2, 0, 4, 0, 6][i], s, true)
    return s
  }
  actual(s: number) {
    const cycle = s === 3 ? [0, 1, 6, 6, 1, 2, 0] : [0, 1, 3, 4, 5, 4, 3, 1, 2, 0]
    const auto = cycle[Math.floor(this.age / 63) % cycle.length]
    return this.weather === 7 ? auto : this.weather
  }
  step(dt: number, s: number, bore = 0) {
    this.hour = wrap(this.hour + (dt * this.rate) / 3600, 24)
    this.age += dt
    const w = this.actual(s)
    const [c, f, r, n] = forecasts[w]
    const approach = (v: number, b: number, d: number) => M.lerp(v, b, 1 - Math.exp(-dt / d))
    this.cover = approach(this.cover, c, 5)
    this.fog = approach(this.fog, f, 9)
    this.rain = approach(this.rain, r * M.smoothstep(this.cover, 0.32, 0.75), 3.2)
    this.snow = approach(this.snow, n, 5)
    this.wet = approach(this.wet, Math.min(1, this.rain * 1.94 + this.snow * 0.16), this.rain > 0.06 ? 9 : 96)
    this.glass = approach(this.glass, this.rain * (1 - bore), bore > 0.2 ? 35 : this.rain > 0.04 ? 2.6 : 23)
    const k = wrap(this.age - 12, 39)
    this.flash = w === 5 && this.lightning ? 0.28 * Math.exp(-k * 4.3) * this.rain : 0
    return w === 5 && k >= 2.5 && k < 2.5 + dt
  }
  frame(s: number): Air {
    const { hour, cover, rain, snow, wet, glass, flash } = this
    const lift = M.smoothstep(hour, ticks(s)[0] - 0.05, ticks(s)[0] + 1.95) * (1 - M.smoothstep(hour, 12, 16))
    return {
      hour,
      cover: cover * (1 - 0.53 * lift * this.fog),
      fog: this.fog * (1 - 0.88 * lift),
      rain,
      snow,
      wet,
      glass,
      flash,
    }
  }
}
export const noon = new Calendar().frame(0)
export function solar(a: Air, s: number) {
  const h = a.hour,
    l = ticks(s)[3] + 0.28 - 12
  const height = Math.sin(((l - Math.abs(h - 12)) * Math.PI) / 12)
  const day = M.smoothstep(height, -0.16, 0.245)
  const sun = suns[s].clone().applyAxisAngle(up, ((15 - h) * Math.PI) / 12)
  sun.y = (suns[s].y * height) / Math.sin(((l - 3) * Math.PI) / 12)
  sun.normalize()
  const dusk = Math.exp(-Math.pow((height - 0.012) / 0.17, 2)) * (1 - 0.68 * a.cover)
  const power = M.smoothstep(height, 0.003, 0.33) * (1 - 0.96 * a.cover)
  const night = 1 - M.smoothstep(height, -0.19, 0.002)
  const lamp = 1 - M.smoothstep(height, -0.092, 0.115)
  const visibility = M.clamp(
    day * (1 - 0.49 * a.cover) + 0.044 * night * (1 - 0.55 * a.cover) + 0.095 * dusk + a.flash,
    0,
    1.24,
  )
  return { sun, day, dusk, power, night, lamp, visibility, height }
}
export const aerial = `
uniform vec4 uDay,uStorm,uDrip;
uniform vec3 uMist;
vec3 airShade(vec3 rgb,vec3 p,float f,float height){
 float glow=uDay.y*(.32+.68*max(0.,dot(normalize(p-cameraPosition),uSun)));
 vec3 cold=mix(vec3(.63,.86,1.23),vec3(1.),uDay.x);
 vec3 col=mix(rgb,vec3(dot(rgb,vec3(.24,.66,.1)))*vec3(.87,.99,1.09),uStorm.x*.34)*cold*max(.012,uDay.z);
 col+=rgb*vec3(.69,.244,.094)*glow*(.66+.64*height);
 float haze=(1.-exp(-max(.0,f-4.)*(.018*uStorm.y+.003*uStorm.x)))*(.99-.35*height);
 return mix(col,uMist,clamp(haze,0.,.995));
}
`
