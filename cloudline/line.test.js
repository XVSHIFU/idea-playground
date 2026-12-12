import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routeState, drive, length, remaining, stops, tunnelStart } from './line.js';

function run(car, auto, weather, count, control = () => ({})) {
  const stations = [];
  const step = 1 / 60;
  for (let tick = 0; tick < 60 * 310 && stations.length < count; tick++) {
    const before = remaining(car);
    drive(car, step, control(car), auto, weather, (event) => {
      if (event === 'arrive') {
        if (auto || car.assist) assert.ok(before < 0.04);
        assert.equal(car.s, stops[car.next].s);
        assert.equal(car.speed, 0);
        stations.push(car.next);
      }
    });
    if (car.door > 0) assert.equal(car.speed, 0);
    assert.ok(car.s >= 0 && car.s < length);
    assert.ok(car.comfort >= 0 && car.comfort <= 100);
  }
  return stations;
}
test('自动环岛按顺序停满六站，回到出发站', () => {
  for (const weather of [0, 1, 2]) {
    for (const start of stops) {
      const order = stops.map((_, i) => (start.id + i + 1) % stops.length);
      assert.deepEqual(run(routeState(start.id), true, weather, 6), order);
    }
  }
});
test('落日班次准停白鲸港，等待旅客上车后才关门', () => {
  const car = Object.assign(routeState(2), { s: tunnelStart - 29, speed: 10.6, stage: 'drive' });
  assert.deepEqual(run(car, true, 0, 1), [3]);
  for (let i = 0; i < 230; i++) drive(car, 1 / 60, { door: true }, false, 0, () => {});
  assert.equal(car.stage, 'dock');
  assert.equal(car.door, 1);
  for (let i = 0; i < 95; i++) drive(car, 1 / 60, { door: true }, false, 0, () => {});
  assert.equal(car.stage, 'drive');
  assert.equal(car.next, 4);
});
test('手动驾驶开辅助，允许加速至站前并顺利发车', () => {
  assert.deepEqual(
    run(routeState(), false, 0, 6, (c) => ({ power: c.stage !== 'dock', door: c.dwell > 5 })),
    [1, 2, 3, 4, 5, 0]
  );
});
test('错过站台后仍可绕环线回来停车', () => {
  const car = routeState();
  car.assist = false;
  assert.deepEqual(
    run(car, false, 1, 1, (c) => {
      if (c.passed) c.assist = true;
      return { power: true };
    }),
    [1]
  );
  assert.equal(car.passed, true);
});
