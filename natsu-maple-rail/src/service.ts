import { STOP, loop, atLanding, inCar, platform, walkFloor, nearBench, timetable, dockRotation } from './site'
import * as lake from './lakeside'
import { returnWaypoints } from './return'
import type { Vector3 } from 'three'

export const service = [
  {
    name: '青楓口',
    m: STOP,
    next: lake.LAKE - STOP,
    platform,
    walkFloor,
    nearBench,
    timetable,
    atLanding,
    inCar,
    returnWaypoints,
    dockRotation,
    board: 'board',
    sign: 'nextStop',
    cue: 'arrive',
  },
  {
    name: '水鏡',
    m: lake.LAKE,
    next: loop + STOP - lake.LAKE,
    platform: lake.deck,
    walkFloor: lake.floor,
    nearBench: (x: number, z: number) => lake.railBenches.find((q) => Math.hypot(x - q.x, z - q.z) < 1.47),
    timetable: lake.board,
    atLanding: (p: Vector3) => p.clone().applyQuaternion(lake.rot),
    inCar: (p: Vector3) => p.clone().applyQuaternion(lake.rot.clone().invert()),
    returnWaypoints: lake.wayHome,
    dockRotation: lake.rot,
    board: 'mizuBoard',
    sign: 'mizuNext',
    cue: 'lakeArrive',
  },
]
export const stationAt = (stop: number) => service[Number(lake.lakeAt(stop))]
