// Offline recording of the same Web Audio graph for an input replay.
// The optional node-web-audio-api package is used only for exporting a film.
import { OfflineAudioContext } from 'node-web-audio-api'
import { readFileSync, writeFileSync } from 'node:fs'
import { TrainSound } from '../src/sound'
import { Ambience } from '../src/ambience'
import { V } from '../src/track'
const [script, events, destination, speed, mode] = process.argv.slice(2)
const frames = JSON.parse(readFileSync(script, 'utf8')),
  hits = JSON.parse(readFileSync(events, 'utf8'))
const fps = +speed,
  hz = 32000
const ctx = new OfflineAudioContext(2, Math.round((frames.length / fps) * hz), hz)
const train = new TrainSound()
train.open(ctx)
const field = new Ambience(ctx)
const voice = readFileSync('public/mori/arrival.wav')
field.voice = await ctx.decodeAudioData(
  voice.buffer.slice(voice.byteOffset, voice.byteOffset + voice.byteLength),
)
let k = 0
for (const [i, f] of frames.entries()) {
  const time = i / fps,
    e = f.e ? { ...f.e, p: V(...f.e.p) } : { p: V(-0.255, 1.231, 1.495), yaw: 0.311, outdoors: false, doors: 0 }
  const fade = Math.min(1, ((frames.length - i) / fps) * 2, time * 2)
  train.season = field.season = f.moment?.season ?? 0
  if (f.moment?.air) field.airState = f.moment.air
  field.traffic = f.moment?.traffic
  field.railS = f.moment?.route?.s ?? -1
  const spatial = field.update(e, f.d, f.t, fade * 0.79, { env: 1, train: 0.874 }, time)
  train.update(f.d, f.v, spatial * 0.731 * fade, e.yaw, true, time)
  while (k < hits.length && hits[k][0] <= f.t) {
    field.cue(hits[k][1], time)
    k++
  }
}
const audio = await ctx.startRendering()
const n = audio.length
const snd = new Int16Array(n * 2)
for (let ch = 0; ch < 2; ch++) {
  const v = audio.getChannelData(ch)
  for (let i = 0; i < n; i++) snd[i * 2 + ch] = Math.round(31600 * Math.tanh(v[i] * 1.794))
}
writeFileSync(destination, Buffer.from(snd.buffer))
console.log(n / hz, k)
