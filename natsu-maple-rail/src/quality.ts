// Keep the selected tier fixed. Only the drawing buffer can change on a
// slow frame sequence. Switching tiers must not rebuild the journey.
export const profiles = [
  { dpr: 1, pixels: 518400, floor: 0.6, shadow: 640, texture: 896, canopy: 2048, aa: 0 },
  { dpr: 1.35, pixels: 1296000, floor: 0.68, shadow: 1216, texture: 1536, canopy: 3072, aa: 0 },
  { dpr: 1.75, pixels: 3100000, floor: 0.75, shadow: 2048, texture: 2048, canopy: 8192, aa: 4 },
] as const

export function limit(name: string, level: number) {
  const p = profiles[level]
  if (name === 'transmittance' || name === 'woodlight') return p.canopy
  if (name.startsWith('poem') || name.startsWith('drink') || name === 'ema' || name === 'kuji') return 600
  if (name === 'nyudo') return [2048, 4096, 6144][level]
  if (name === 'aoba') return Math.max(p.texture, 1024)
  return p.texture
}

export class FrameBudget {
  scale = 1
  private samples = 0
  private elapsed = 0
  private stable = 0
  private skip = 4
  constructor(public level: number) {}
  reset() {
    this.elapsed = this.samples = this.stable = 0
    this.skip = 4
  }
  ratio(w: number, h: number, dpr: number) {
    const p = profiles[this.level]
    return Math.min(dpr, p.dpr, Math.sqrt(p.pixels / Math.max(1, w * h))) * this.scale
  }
  sample(ms: number) {
    if (!Number.isFinite(ms) || ms <= 0) return false
    if (this.skip > 0) {
      this.skip--
      return false
    }
    this.elapsed += Math.min(ms, 300)
    this.samples++
    if (this.elapsed < 1250 || this.samples < 7) return false
    const avg = this.elapsed / this.samples
    this.elapsed = this.samples = 0
    const low = this.level === 0
    let next = this.scale
    if (avg > (low ? 36 : 23.5)) {
      this.stable = 0
      next = Math.max(profiles[this.level].floor, this.scale - (avg > 50 ? 0.16 : 0.075))
    } else if (avg < (low ? 26 : 17.9)) {
      if (++this.stable >= 3) {
        next = Math.min(1, this.scale + 0.04)
        this.stable = 0
      }
    } else this.stable = 0
    if (Math.abs(this.scale - next) < 0.00001) return false
    this.scale = next
    this.reset()
    return true
  }
}
