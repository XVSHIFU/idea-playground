// Real inputs are integrated at 60 Hz. Pose logs are consumed by the
// deterministic GL capture tool, never by the interactive controller.
import { j, step, wait, log, go, look, alight, record, board } from './ride'
import { length, section, beta, run, sh, park, rest } from '../src/path'
import { turn } from '../src/journey'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
const events: any[] = []
const emit = (event: string) => events.push([j.seconds, event])
j.onCue = emit
j.onStep = emit
j.onMessage = emit
function follow(a: Vector3[], fast = true, pitch = -0.086) {
  for (let i = 0; i < a.length; i++) {
    const p = a[i],
      b = a[Math.min(i + 3, a.length - 1)]
    for (let n = 0; n < 450; n++) {
      const here = j.eye.p,
        dx = p.x - here.x,
        dz = p.z - here.z,
        dist = Math.hypot(dx, dz)
      if (dist < 0.24) break
      const desired = Math.atan2(here.x - b.x, here.z - b.z)
      const target = turn(j.targetYaw, desired)
      j.look(Math.max(-0.025, Math.min(0.025, target)), (pitch - j.targetPitch) * 0.057)
      const yaw = j.eye.yaw
      step(
        (-dx * Math.sin(yaw) - dz * Math.cos(yaw)) / dist,
        (dx * Math.cos(yaw) - dz * Math.sin(yaw)) / dist,
        fast,
      )
      if (n === 449)
        throw Error('Walking stopped at ' + here.toArray() + ' toward ' + p.toArray() + ' waypoint ' + i)
    }
  }
  wait(0.32)
}
const path = Array.from({ length: 110 }, (_, i) => section((i * length) / 109).p)
const stairs = Array.from({ length: 27 }, (_, i) => sh(0, -2.7 + i * 0.7))
alight()
record('穿过木造站房')
go(-10.68, 1, false)
record('沿青枫小路前行')
follow(path, false)
record('青楓神社   参道')
look(beta, 0.213, 1.84)
wait(1.22)
record('沿石阶上行')
follow(stairs, false, 0.127)
record('神社庭院')
go(...xz(sh(0, run + 3.84)), false)
look(beta + 0.877, -0.14, 1.123)
go(...xz(sh(-1.75, run + 3.07)), false)
look(beta - 0.58, 0.08, 1.92)
go(...xz(sh(0.39, run + 5.086)), false)
look(beta, 0, 0.75)
wait(1)
record('回望铁路')
look(beta + Math.PI, -0.265, 2.74)
go(...xz(sh(0, run + 0.6)), false)
look(beta + Math.PI, -0.369, 0.83)
wait(1.1)
record('沿原路返回')
follow(stairs.slice(0, -4).reverse(), false, -0.328)
look(section(length - 2).yaw + Math.PI, -0.118, 1.42)
follow(path.slice().reverse())
record('返回青楓口駅')
go(-3.36, 1)
board()
const out = process.argv[2] || '/tmp/journey'
fs.writeFileSync(out + '.json', JSON.stringify(log))
fs.writeFileSync(out + '-audio.json', JSON.stringify(events))
console.log({ distance: length, frames: log.length, seconds: j.seconds, cues: events.length })
function xz(p: Vector3): [number, number] {
  return [p.x, p.z]
}
