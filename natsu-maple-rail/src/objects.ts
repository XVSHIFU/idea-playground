import * as T from 'three'
import { rng, V, up, tau } from './track'
import { sh, run, top, beta } from './path'
import { platform } from './frame'
import type { Maps } from './light'
import type { Moment } from './calendar'
function lathe(path: number[][], mat: T.Material, segments = 32) {
  return new T.Mesh(
    new T.LatheGeometry(
      path.map(([r, y]) => new T.Vector2(r, y)),
      segments,
    ),
    mat,
  )
}
function bottle(i: number, m: Maps, close = false) {
  const b = new T.Group()
  const glass = new T.MeshStandardMaterial({
    color: [0xffe5b1, 0x80dae1, 0xe2f4d7][i],
    envMapIntensity: 1.87,
    metalness: 0.23,
    roughness: 0.145,
    transparent: true,
    opacity: 0.33,
  })
  const radius = 0.033
  const bulge =
    i === 1
      ? [
          [0.031, 0.139],
          [0.023, 0.15],
          [0.026, 0.158],
          [0.026, 0.172],
          [0.017, 0.189],
        ]
      : [
          [0.031, 0.149],
          [0.028, 0.159],
          [0.015, 0.18],
        ]
  const shape = [
    [0.0, 0],
    [0.026, 0],
    [0.031, 0.002],
    [radius, 0.009],
    [0.033, 0.017],
    [0.031, 0.023],
    [0.032, 0.03],
    [0.032, 0.124],
    [0.034, 0.127],
    [0.033, 0.133],
    ...bulge,
    [0.014, 0.196],
    [0.017, 0.199],
    [0.017, 0.203],
    [0.014, 0.204],
    [0.014, 0.21],
    [0.0, 0.21],
  ]
  const liquid = lathe(
    [...shape.slice(0, -4), [0, 0.192]],
    new T.MeshStandardMaterial({
      color: [0x722809, 0x27849e, 0xb69c14][i],
      envMapIntensity: 1.46,
      roughness: 0.254,
      metalness: 0.17,
      opacity: i === 0 ? 0.931 : 0.649,
      transparent: true,
    }),
  )
  liquid.scale.set(0.94, 0.954, 0.94)
  b.add(liquid, lathe(shape, glass))
  const label = new T.Mesh(
    new T.CylinderGeometry(0.0329, 0.0329, 0.078, 42, 1, true, Math.PI),
    new T.MeshStandardMaterial({
      map: m['drink' + i],
      color: 0xbebab4,
      roughness: 0.54,
      envMapIntensity: 0.6,
    }),
  )
  label.position.y = 0.081
  b.add(label)
  const cap = lathe(
    [
      [0.0, 0.201],
      [0.019, 0.201],
      [0.019, 0.216],
      [0.017, 0.218],
      [0.0, 0.218],
    ],
    new T.MeshStandardMaterial({
      color: [0x6c4921, 0x0972a4, 0xf4e9c9][i],
      roughness: 0.38,
      metalness: 0.21,
    }),
  )
  cap.name = 'cap'
  b.add(cap)
  if (i === 1) {
    const bead = new T.Mesh(
      new T.SphereGeometry(0.011, 18, 12),
      new T.MeshStandardMaterial({ color: 0xe6f6f5, metalness: 0.45, roughness: 0.143 }),
    )
    bead.position.y = 0.163
    b.add(bead)
  }
  if (close) {
    const drops = new T.InstancedMesh(
      new T.SphereGeometry(1, 6, 4),
      new T.MeshStandardMaterial({
        color: 0xe2f6f6,
        metalness: 0.55,
        envMapIntensity: 2,
        roughness: 0.072,
        transparent: true,
        opacity: 0.59,
      }),
      183,
    )
    const r = rng(74812)
    for (let k = 0; k < drops.count; k++) {
      const a = r(0, tau),
        s = r(0.00042, 0.00177)
      drops.setMatrixAt(
        k,
        new T.Matrix4()
          .makeScale(s, s * r(1, 1.83), s)
          .setPosition(radius * Math.cos(a), r(0.014, 0.137), radius * Math.sin(a)),
      )
    }
    b.add(drops)
  }
  return b
}
export function objects(site: T.Group, camera: T.Camera, m: Maps, harbour: T.Group) {
  const station = new T.Group(),
    machine = new T.Group(),
    temple = new T.Group()
  site.add(station, temple)
  station.add(machine)
  machine.position.set(-5.508, platform(3.588), 3.588)
  machine.rotation.y = Math.PI / 2
  const glaze = new T.MeshStandardMaterial({
    color: 0x749897,
    metalness: 0.52,
    roughness: 0.147,
    transparent: true,
    opacity: 0.117,
    envMapIntensity: 1.07,
  })
  const cover = new T.Mesh(new T.PlaneGeometry(0.966, 0.671), glaze)
  machine.add(cover)
  cover.position.set(0, 1.382, 0.493)
  const board = new T.Mesh(new T.PlaneGeometry(0.998, 1.39), glaze)
  board.position.set(-5.814, 1.448, -1.32)
  board.rotation.y = Math.PI * 0.5
  station.add(board)
  const held: T.Group[] = [],
    tray: T.Group[] = [],
    buttons: T.Mesh[] = []
  for (let i = 0; i < 3; i++) {
    const stock = bottle(i, m)
    for (let row = 0; row < 2; row++)
      for (let q = -1; q <= 1; q++) {
        const sample = stock.clone()
        sample.position.set((i - 1) * 0.322 + q * 0.091, 1.124 + row * 0.298, 0.45)
        sample.scale.setScalar(0.928)
        machine.add(sample)
      }
    const pack = bottle(i, m, true)
    camera.add(pack)
    held.push(pack)
    const c = stock.clone()
    machine.add(c)
    tray.push(c)
    const tab = new T.Mesh(
      new T.BoxGeometry(0.154, 0.051, 0.022),
      new T.MeshStandardMaterial({ color: 0xc2cbcc, metalness: 0.66, roughness: 0.31 }),
    )
    machine.add(tab)
    buttons.push(tab)
  }
  const rope = new T.Group()
  temple.add(rope)
  rope.position.copy(sh(0, run + 6.997, top + 2.446))
  rope.rotation.y = beta
  const bronze = new T.MeshStandardMaterial({ color: 0xd2a457, metalness: 0.77, roughness: 0.39 })
  rope.add(
    lathe(
      [
        [0, 0.15],
        [0.08, 0.113],
        [0.158, 0.039],
        [0.173, -0.034],
        [0.151, -0.104],
        [0.069, -0.121],
        [0.044, -0.139],
        [0.0, -0.142],
      ],
      bronze,
    ),
  )
  for (let i = 0; i < 3; i++) {
    const shape = new T.CatmullRomCurve3(
      Array.from({ length: 119 }, (_, k) =>
        V(
          0.023 * Math.sin(k * 0.54 + (i * tau) / 3),
          -0.11 - k * 0.0093,
          0.023 * Math.cos(k * 0.54 + (i * tau) / 3),
        ),
      ),
    )
    rope.add(
      new T.Mesh(
        new T.TubeGeometry(shape, 126, 0.021, 5, false),
        new T.MeshStandardMaterial({ color: i === 0 ? 0x9e3121 : 0xecc783, roughness: 0.87 }),
      ),
    )
  }
  rope.add(
    lathe(
      [
        [0, -1.175],
        [0.06, -1.182],
        [0.064, -1.259],
        [0.106, -1.445],
        [0.013, -1.44],
      ],
      new T.MeshStandardMaterial({ color: 0xb58a4b }),
    ),
  )
  const slips = Array.from({ length: 4 }, (_, i) => {
    const p = new T.Mesh(
      new T.PlaneGeometry(0.145, 0.254, 10, 9),
      new T.MeshBasicMaterial({ map: m['poem' + i], color: 0xfaf0dc }),
    )
    const pos = p.geometry.attributes.position
    for (let j = 0; j < pos.count; j++)
      pos.setZ(j, 0.007 * Math.cos(pos.getY(j) * 31) + 0.003 * Math.sin(pos.getX(j) * 44))
    camera.add(p)
    return p
  })
  const contact = new T.Mesh(
    new T.CircleGeometry(0.045, 22),
    new T.MeshBasicMaterial({ color: 0x1f1913, transparent: true, opacity: 0.4, depthWrite: false }),
  )
  contact.rotation.x = -Math.PI / 2
  harbour.add(contact)
  const fit = T.MathUtils.smoothstep
  return (p: T.Vector3, frame: Moment, aspect: number, fov: number) => {
    const rest = frame.drinkRest
    contact.visible = !!rest
    if (rest) contact.position.set(rest.x, rest.y + 0.0008, rest.z)
    const { phase, item = 0, time = 0, spin = 0, fortune = 0 } = frame
    const inspect = phase === 'inspect',
      sip = phase === 'sip',
      drop = phase === 'dispensing'
    station.visible = p.distanceTo(machine.getWorldPosition(V())) < 14
    temple.visible = p.distanceTo(rope.getWorldPosition(V())) < 31
    const shake = phase === 'bow' ? Math.sin(10.97 * time) * Math.exp(-0.938 * time) : 0
    rope.rotation.z = shake * 0.251
    rope.rotation.x = shake * 0.114
    const z = Math.max(0.39, 0.178 / Math.tan((fov * Math.PI) / 360) / Math.min(1, aspect * 1.51))
    for (let i = 0; i < 3; i++) {
      const bottle = held[i],
        v = tray[i]
      buttons[i].position.set((i - 1) * 0.322, 0.961, 0.484 - (drop && i === item && time < 0.28 ? 0.027 : 0))
      v.visible = i === item && (!!frame.ritual || phase === 'ready' || (drop && time > 1.368))
      if (v.visible) {
        const bounce = drop
          ? Math.max(0, 0.069 - 0.813 * (time - 1.368) ** 2) +
            0.029 * Math.max(0, Math.sin(19 * (time - 1.671)))
          : 0
        v.rotation.z = Math.PI * 0.5 + (drop ? 0.099 * Math.sin(time * 11) : 0)
        v.position.set(0.056, 0.278 + bounce, drop ? 0.478 - 0.105 * (1 - fit(time, 1.368, 1.57)) : 0.478)
      }
      if (rest?.type === i) {
        if (bottle.parent !== harbour) harbour.add(bottle)
        bottle.getObjectByName('cap')!.visible = true
        bottle.visible = true
        bottle.position.set(rest.x, rest.y, rest.z)
        bottle.rotation.set(0, -1.21, 0)
        continue
      }
      if (bottle.parent !== camera) camera.add(bottle)
      bottle.visible = i === item && (inspect || sip)
      if (bottle.visible) {
        const tilt = sip ? Math.sin(Math.PI * fit(time, 0, 2.02)) : 0
        bottle.getObjectByName('cap')!.visible = !sip
        bottle.rotation.set(tilt * 1.216, spin + Math.sin(time * 1.33) * 0.17, 0.052 - tilt * 0.101, 'ZXY')
        bottle.position.set(
          (sip ? 0.096 : 0.027) * (1 - tilt),
          -0.117 -
            (inspect ? 0.34 * (1 - fit(time, 0, 0.51)) : 0) +
            0.024 * tilt -
            0.085 * Number(sip) * (1 - tilt) -
            0.33 * Number(sip) * fit(time, 1.57, 2.09),
          -z + tilt * (z - 0.367),
        )
      }
    }
    for (let i = 0; i < 4; i++) {
      const p = slips[i]
      p.visible = phase === 'paper' && fortune === i
      if (p.visible) {
        p.position.set(0.0, -0.51 * (1 - fit(time, 0.1, 0.86)), -z)
        p.rotation.set(-0.028, -0.04, 0.024 + 0.031 * Math.sin(time * 1.4))
      }
    }
  }
}
