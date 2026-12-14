// Swell and creaking share a phase, even in offline audio and saved games.
export function surge(t: number, i: number, rain: number) {
  const a = t * 1.37 + i * 2.71,
    b = t * 0.751 - i * 0.39,
    c = t * 2.086 + i
  const power = 0.74 + 0.18 * Math.sin(0.293 * t + i) + 0.44 * rain
  const lift = power * (0.049 * Math.sin(a) + 0.024 * Math.sin(b))
  const heel = power * (0.021 * Math.cos(a) + 0.008 * Math.sin(c))
  const drift = power * (0.074 * Math.cos(b) + 0.021 * Math.cos(a))
  return { lift, heel, drift, trim: 0.013 * power * Math.cos(c), strain: drift + heel * 0.85 - lift * 0.48 }
}
