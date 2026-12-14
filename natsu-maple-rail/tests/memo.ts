import { Journey } from '../src/journey'
import { Visit } from '../src/visit'
import { snapshot, restore } from '../src/memory'
import { Diary, tickets, visible, key } from '../src/leaves'
import { Ops, day } from '../src/timetable'
import { routeTest } from './returnTrip'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const folder = process.env.PAGES16
const save = (name: string, s: string) => {
  if (folder) fs.writeFileSync(folder + '/' + name + '.json', s)
}
for (const speed of [20, 28.83, 35]) {
  const o = new Ops(0, speed)
  for (const delay of [
    [0, 0],
    [64, 132],
    [203, 21],
  ]) {
    o.delay = delay
    const first = [84600, 88200, 102600].map((t) => {
      o.seek(t)
      assert.equal(o.board(1, 2).departure, o.first(1, 2).departure)
      return o.wake().choices[0].departure
    })
    assert.equal(new Set(first).size, 1)
    assert.equal(Math.floor(first[0] / day), 1)
    o.seek(first[0] - 165)
    assert(o.wake().choices[0].leave)
    o.seek(first[0] - 120)
    assert(o.wake().missed)
    assert(o.wake().choices[0].departure > first[0] && !o.wake().choices[0].first)
    assert(o.first(1, 2).departure > 2 * day)
    assert.equal(Ops.resume(o.save()).first(1, 2).departure, o.first(1, 2).departure)
    for (const i of [0, 1]) {
      const latest = o.lastLink(i, 1)
      const from = o.table[i].filter((t) => t.back === i && Math.floor((t.dep + delay[i]) / day) === 1)
      const target = o.table[1 - i]
        .filter((t) => t.back === i && Math.floor((t.dep + delay[1 - i]) / day) === 1)
        .at(-1)!
      assert.equal(
        latest,
        from.filter((t) => t.end + delay[i] + 2.99 + 35 < target.dep + delay[1 - i] - 3.51).at(-1)!.dep +
          delay[i],
      )
    }
  }
  console.log('validated wakes, deadlines and connections', speed)
}
const store = new Map<string, string>(),
  storage = {
    getItem: (k: string) => store.get(k) || null,
    setItem: (k: string, v: string) => {
      store.set(k, v)
    },
  }
const v = new Visit(new Journey()),
  r = routeTest(v)
r.start()
const start = snapshot(v)
save('platform', start)
const m = (v.diary = new Diary(v, storage))
r.water()
assert(v.sealStation())
v.sealStation()
assert.equal(m.page.events.filter((e) => e.kind === 'stamp').length, 1)
const prior = snapshot(v)
r.sea(true)
console.log('at the sea', v.now / 3600)
r.room()
const room = snapshot(v)
save('room', room)
restore(v, room)
restore(v, room)
assert.equal(tickets(m.page).length, 2)
r.bed()
assert(v.waitFor(v.j.ops!.wake().choices[0].wake))
r.wait(3.9)
assert.equal(v.j.date, 1)
console.log(r.home())
const sealed = m.seal()!,
  before = store.get(key(sealed.id))
r.until(() => v.j.docked)
assert.equal(v.j.siteId, 0)
assert.equal(tickets(m.page).length, 4)
assert.equal(visible(m.page).filter((e) => e.kind === 'wake').length, 1)
r.out()
console.log(m.page.events.map((e) => [e.kind, e.time, e.stop]))
restore(v, prior)
assert.equal(tickets(m.page).length, 1)
assert.equal(store.get(key(sealed.id)), before)
const back = snapshot(v)
assert.equal(JSON.parse(back).version, 10)
const v2 = new Visit(new Journey()),
  d = (v2.diary = new Diary(v2, storage)),
  a = routeTest(v2)
a.wait(2)
v2.j.preset(1)
a.wait(2)
v2.j.preset(0)
a.wait(298)
assert.equal(tickets(d.page).length, 1)
assert(tickets(d.page)[0].round)
d.toggle()
const n = d.page.events.length
a.wait(20)
assert.equal(d.page.events.length, n)

// An empty train with the light locked leaves a real one-stop ticket. No
// photographs, calendar dates or station visits are inferred from the route.
store.clear()
const short = new Visit(new Journey()),
  view = routeTest(short)
const one = (short.diary = new Diary(short, storage))
short.calendar.rate = 0
short.j.hold = true
view.out()
assert.equal(one.page.events.filter((e) => e.kind === 'photo' || e.kind === 'stamp').length, 0)
assert.equal(tickets(one.page).length, 1)
assert.equal(tickets(one.page)[0].start.stop, -1)
assert.equal(tickets(one.page)[0].end?.stop, 0)
const ticket = one.seal()!
assert.equal(ticket.events[0].time, ticket.events.at(-1)!.time)
const snap = JSON.parse(snapshot(short))
view.walk([-3.33, -2.18], [-4.49, -2.18])
assert(short.pad)
one.toggle()
view.walk([-3.35, -2.18], [-3.35, 5.135])
view.board(0)
assert.equal(one.page.events.length, 2)
assert.equal(short.j.outside, false)
one.toggle()
assert.equal(tickets(one.page).length, 2)
one.toggle()
one.toggle()
assert.equal(tickets(one.page).length, 2)
const memory = snapshot(short)
const old = JSON.parse(memory)
delete old.leaf
restore(short, JSON.stringify(old))
const original = snapshot(short)
restore(short, JSON.stringify(old))
assert.equal(tickets(one.page).length, 1)
assert.equal(JSON.parse(original).leaf.id, one.page.id)
restore(short, memory)
assert.equal(tickets(one.page).length, 2)
restore(short, JSON.stringify(snap))
assert.equal(tickets(one.page).length, 1)
assert.equal(store.get(key(ticket.id)), JSON.stringify(ticket))
const clean = snapshot(short)
restore(short, clean)
assert.equal(tickets(one.page).length, 1)
assert(!short.sealStation())
assert(!one.page.hidden.length)
console.log('locked one-stop, station desk, private boarding, old cabin, earlier bookmark OK')
