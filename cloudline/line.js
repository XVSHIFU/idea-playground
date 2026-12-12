import * as T from 'three';

export const stops = [
  [
    '盐光总站',
    'Saltlight Terminus',
    8,
    '沿着红瓦小巷下到海边，第一班车从这里发车。',
    '邮递员 · 阿晴',
    '每次出发前，我都把最后一张明信片留给自己。今天，你愿意替我挑一片海吗？',
  ],
  [
    '芒果湾',
    'Mango Tide',
    7,
    '橙黄的屋顶下，清晨的水果摊刚刚开张。',
    '果农 · 林伯',
    '篮子里最香的那一颗留给你。要等皮上起了小黑点才好吃。',
  ],
  [
    '风铃丘',
    'Windbell Hill',
    17,
    '穿过花田，风车转动的方向就是海风来的方向。',
    '修琴师 · 阿律',
    '把耳朵贴在窗玻璃上。铁轨的声音，正好能给风铃伴奏。',
  ],
  [
    '白鲸港',
    'Whale Harbor',
    8,
    '隧道尽头的灯塔下，常有海豚跟着末班船。',
    '靠窗的女孩 · 小满',
    '我数了三次，海豚每一次都跳得比昨天高。等我长大了，想坐船去看它们。',
  ],
  [
    '云上庭院',
    'Sky Garden',
    29,
    '铁路爬上云端，山顶藏着一座小花园。',
    '园丁 · 叶婆婆',
    '我的种子是从芒果湾一路搭车上来的。这里的晚霞，把花瓣也染红了。',
  ],
  [
    '星灯终点站',
    'Starlight Terminal',
    12,
    '岸边一盏盏灯火亮起。穿过长夜，就又是盐光的清晨。',
    '灯塔守夜人 · 森',
    '最后一班车过桥时，我会把灯转向远处。那道光在说，明天见。',
  ],
].map(([name, en, height, note, who, story], id) => ({
  name,
  en,
  height,
  note,
  who,
  story,
  id,
  code: '0' + (id + 1),
}));

export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const clamp = (x, min = 0, max = 1) => Math.max(min, Math.min(x, max));
export const mod = (x, n) => ((x % n) + n) % n;
export const smooth = (x) => ((x = clamp(x)), x * x * (3 - 2 * x));
export const mix = (a, b, u) => a + (b - a) * u;
export function random(seed = 423) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
const up = V(0, 1, 0);
function place(stop) {
  const theta = 0.44 + (stop.id * Math.PI) / 3,
    x = Math.sin(theta),
    z = Math.cos(theta);
  stop.p = V(184 * x, stop.height, 139 * z);
  stop.f = V(184 * z, 0, -139 * x).normalize();
  stop.r = up.clone().cross(stop.f);
}
stops.forEach(place);
// Sample by real metres. The first and last 19 m of each leg are straight,
// keeping the floor level with the platform through the whole stop.
const points = [],
  lengths = [];
let distance = 0;
function add(p) {
  if (points.length) distance += p.distanceTo(points.at(-1));
  points.push(p);
  lengths.push(distance);
}
add(stops[0].p);
for (const a of stops) {
  const b = stops[(a.id + 1) % 6];
  a.s = distance;
  const p0 = a.p.clone().addScaledVector(a.f, 19);
  const p3 = b.p.clone().addScaledVector(b.f, -19);
  const reach = p0.distanceTo(p3) * 0.36;
  const curve = new T.CubicBezierCurve3(
    p0,
    p0.clone().addScaledVector(a.f, reach),
    p3.clone().addScaledVector(b.f, -reach),
    p3
  );
  add(p0);
  for (let k = 1; k <= 450; k++) add(curve.getPoint(k / 450));
  add(b.p);
  a.length = distance - a.s;
}
export const length = distance;
export function at(s) {
  s = mod(s, length);
  let l = 0,
    h = lengths.length - 1;
  while (h - l > 1) {
    const m = (h + l) >> 1;
    if (lengths[m] <= s) l = m;
    else h = m;
  }
  return points[l].clone().lerp(points[h], (s - lengths[l]) / (lengths[h] - lengths[l]));
}
export function frame(s) {
  const p = at(s),
    f = at(s + 0.32)
      .sub(at(s - 0.32))
      .normalize(),
    r = up.clone().cross(f).normalize();
  const v = f.clone().cross(r);
  const q = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(r, v, f));
  return { p, f, r, v, q, local: (x, y, z = 0) => V(x, y, z).applyQuaternion(q).add(p) };
}
export const tunnelStart = stops[3].s - 139,
  tunnelEnd = stops[3].s - 97;
export function inTunnel(s) {
  return smooth((s - tunnelStart + 1) / 6) * smooth((tunnelEnd - s + 1) / 6);
}
export function period(s) {
  const t = mod(s, length),
    leg = stops.findLast((st) => st.s <= t) || stops[0],
    phases = [1, 1.16, 1.82, 2.08, 2.66, 3.14, 5];
  return mix(phases[leg.id], phases[leg.id + 1], (t - leg.s) / leg.length) % 4;
}
export function conditions(s, weather) {
  const a = at(s + 7)
      .sub(at(s))
      .normalize(),
    b = at(s + 14)
      .sub(at(s + 7))
      .normalize();
  const bend = a.angleTo(b) / 7;
  const wind = (s > stops[1].s + 32 && s < stops[2].s - 34) || (s > stops[4].s + 24 && s < stops[5].s - 43);
  const limit = Math.min(wind ? 30 : 46, weather > 1.4 ? 34 : 46, bend > 0.013 ? 26 : bend > 0.008 ? 34 : 46);
  return { bend, wind, limit, grade: a.y };
}
export function routeState(start = 0) {
  const a = stops[start];
  return {
    s: a.s,
    origin: start,
    next: (start + 1) % 6,
    speed: 0,
    accel: 0,
    stage: 'ready',
    door: 0,
    dwell: 0,
    comfort: 100,
    minComfort: 100,
    passengers: 8,
    warned: false,
    approach: false,
    passed: false,
    assist: true,
  };
}
export function remaining(car) {
  return mod(stops[car.next].s - car.s, length);
}
export function drive(car, dt, keys, auto, weather, emit) {
  const c = car;
  if (c.stage === 'dock') {
    c.dwell += dt;
    c.door = smooth(c.dwell / 0.85);
    c.passengers = clamp(
      c.arrival - Math.floor(clamp((c.dwell - 0.7) / 1.4) * 3) + Math.floor(4 * clamp((c.dwell - 2) / 2.15)),
      4,
      12
    );
    if (c.dwell >= 4.25 && (auto || keys.power || keys.door)) {
      c.stage = 'closing';
      c.dwell = 0;
      emit('close');
    }
    return;
  }
  if (c.stage === 'closing') {
    c.dwell += dt;
    c.door = 1 - smooth(c.dwell / 0.85);
    if (c.dwell < 0.9) return;
    c.origin = c.next;
    c.next = (c.next + 1) % 6;
    c.stage = 'ready';
    c.door = 0;
    c.wanted = true;
    c.approach = c.passed = c.warned = false;
    c.comfort = Math.max(90, c.comfort);
    c.minComfort = c.comfort;
  }
  if (c.stage === 'ready') {
    if (!keys.power && !auto && !c.wanted) return;
    c.stage = 'drive';
    c.wanted = false;
    c.launch = 0.95;
    emit('start');
  }
  const d = remaining(c),
    { limit, wind, bend, grade } = conditions(c.s, weather);
  c.launch = Math.max(0, (c.launch || 0) - dt);
  let desired = keys.brake ? -4.6 : keys.power || c.launch > 0 ? 1.94 : -0.15;
  desired -= grade * 3.8 + c.speed * 0.012;
  if (auto) {
    const cruise = Math.min(11.6, limit / 3.6 - 0.45);
    desired = clamp((cruise - c.speed) * 0.95, -1.9, 1.8);
  }
  if ((auto || c.assist) && d < Math.max(66, (c.speed * c.speed) / 3.15 + 16)) {
    const cap = Math.sqrt(2 * 1.12 * Math.max(0.025, d - 0.55));
    const stop = clamp((cap - c.speed) * 2.1, -3, 1.2);
    if ((d < 14 && !keys.brake) || auto) desired = stop > 0 && auto ? Math.min(desired, stop) : stop;
    else desired = Math.min(desired, stop);
  }
  const previous = c.accel;
  c.accel = mix(previous, desired, 1 - Math.exp(-dt * 3.3));
  c.speed = clamp(c.speed + c.accel * dt, 0, 16);
  let penalty = 0;
  if (c.speed > 0.4) {
    penalty =
      Math.max(0, Math.abs(c.accel) - 2.55) * 3 + Math.max(0, Math.abs(c.accel - previous) / dt - 10) * 0.25;
    penalty +=
      Math.max(0, c.speed * c.speed * bend - 1.55) * 1.9 +
      Math.max(0, c.speed - limit / 3.6) * (wind ? 1.65 : 0.93);
  }
  c.comfort = clamp(c.comfort + (penalty ? -penalty : 1.2) * dt, 0, 100);
  c.minComfort = Math.min(c.comfort, c.minComfort);
  if (!c.approach && d < 54) {
    c.approach = true;
    emit('near');
  }
  const travel = c.speed * dt;
  if (
    (auto || c.assist ? d < 0.04 && c.speed < 1.1 : d < 1.9 && c.speed < 2) ||
    (d < 7 && c.speed < 1.55 && keys.door)
  ) {
    c.stage = 'dock';
    c.speed = c.accel = 0;
    c.dwell = 0;
    c.s = stops[c.next].s;
    c.arrival = c.passengers;
    emit('arrive');
    return;
  }
  if (d <= travel) {
    c.comfort = Math.max(0, c.comfort - 10);
    c.minComfort = Math.min(c.comfort, c.minComfort);
    c.passed = true;
    c.approach = false;
    emit('miss');
  }
  c.s = mod(c.s + travel, length);
}
