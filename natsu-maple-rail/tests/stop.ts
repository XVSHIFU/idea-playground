import { j, alight, board, go, wait, auto } from './ride'
import assert from 'node:assert/strict'
alight()
go(-10.3, 1)
wait(120)
assert(j.outside && j.docked)
go(-3.36, 1)
board()
auto()
console.log(j.seconds, j.travel, j.phase, j.eye.p)
