import * as T from 'three';
import { makeRail } from './rail.js';
import { makeMarine } from './marine.js';
import { makeTown } from './towns.js';
import { makeTram, makeBoarding } from './tram.js';
import { makeWildlife } from './whales.js';
import { makeSound } from './sound.js';
import {
  frame,
  at,
  stops,
  length,
  tunnelStart,
  tunnelEnd,
  inTunnel,
  period,
  mod,
  clamp,
  mix,
  smooth,
  remaining,
  conditions,
  routeState,
  drive,
  V,
} from './line.js';
import { makeAlbum, postcard } from './album.js';
import { makeWorkshop } from './workshop.js';

const $ = (id) => document.getElementById(id);
const media = JSON.parse($('media').textContent);
const font = new FontFace('SeaSong', 'url(data:font/woff;base64,' + media.font + ')', { weight: '900' });
document.fonts.add(font);
font.load().catch(() => {});
const sound = makeSound(media.voices),
  album = makeAlbum();
const btn = (a, label, ico, cls = '', show = false) =>
  `<button data-act="${a}" class="${cls}" title="${label}" aria-label="${label}">${icon(ico)}${show ? `<span>${label}</span>` : ''}</button>`;
function icon(id) {
  return `<svg class="ic" aria-hidden="true"><use href="#i-${id}"/></svg>`;
}
const modes = ['列车长', '旅客模式', '慢生活'];
const views = ['跟车', '全景', '驾驶室', '车厢', '靠海座', '靠站座', '小满身边', '车头'];
const kits = ['翡翠原色', '花灯藤架', '海蓝假日'];
const times = ['随车流转', '清晨', '晴昼', '落日', '星夜'],
  weatherNames = ['晴空', '薄雾', '小雨'];
const key = 'cloudline-seabreeze-v2';
let storeOK = true;
function load() {
  const base = {
    coins: 120,
    stamps: [],
    kit: 0,
    unlocked: [0, 1],
    journeys: 0,
    streak: 0,
    audio: true,
    assist: true,
  };
  try {
    const v = JSON.parse(localStorage.getItem(key) || localStorage.getItem('cloudline-save-v1') || '{}');
    if (!v || typeof v !== 'object') return base;
    for (const n of ['coins', 'journeys', 'streak'])
      if (Number.isSafeInteger(v[n]) && v[n] >= 0) base[n] = v[n];
    base.stamps = stops
      .filter((st) => Array.isArray(v.stamps) && v.stamps.includes(st.id))
      .map((st) => st.id);
    if (v.kit === 2 || (Array.isArray(v.unlocked) && v.unlocked.includes(2))) base.unlocked.push(2);
    if (base.unlocked.includes(v.kit)) base.kit = v.kit;
    for (const b of ['audio', 'assist']) if (typeof v[b] === 'boolean') base[b] = v[b];
  } catch {
    storeOK = false;
  }
  return base;
}
const save = load();
function persist() {
  try {
    localStorage.setItem(key, JSON.stringify(save));
    storeOK = true;
  } catch {
    storeOK = false;
    pop('浏览器禁止存档，本次进度只保留到关闭页面');
  }
}
let world, renderer, camera, marine, rail, tram, towns, boarding, wildlife;
let car = routeState(),
  mode = 0,
  home = true,
  view = 0,
  time = 0,
  odometer = 0,
  film = false,
  filmEnd = false,
  seenWhale = false;
let phaseChoice = 0,
  phase = 1,
  weatherChoice = 0,
  weather = 0,
  startStation = 0;
let walkZ = -3.25,
  walkX = 0,
  yaw = 0,
  pitch = 0,
  zoom = 1,
  hide = false,
  drag = null,
  photo = null,
  section = 'stamps';
let last = 0,
  accumulator = 0,
  tickUI = 0,
  uiTimer,
  tipTimer,
  tip = '',
  quality = 1,
  frameCost = 0,
  frameCount = 0,
  lastSwitch = -400;
const keys = new Set(),
  held = { power: false, brake: false },
  reduced = matchMedia('(prefers-reduced-motion: reduce)');
const modal = $('sheet'),
  canvas = $('world');
const wide = () => innerWidth / innerHeight > 1.2 || innerHeight <= 540;
const paused = () => modal.open || document.hidden;
const currentId = () =>
  home ? startStation : car.stage === 'dock' || car.stage === 'closing' ? car.next : car.origin;
const auto = () => mode !== 0;
function createScene() {
  const scene = (world = new T.Scene());
  renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  });
  camera = new T.PerspectiveCamera(45, innerWidth / innerHeight, 0.045, 1800);
  resize();
  marine = makeMarine(scene, renderer);
  towns = stops.map((st) => {
    const town = makeTown(st.id, st.name, st.height),
      p = frame(st.s);
    town.root.position.copy(st.p);
    town.root.quaternion.copy(p.q);
    scene.add(town.root);
    return town;
  });
  marine.setIslands(stops.map((st) => frame(st.s).local(32, 0)));
  rail = makeRail(scene);
  tram = makeTram();
  scene.add(tram.root);
  boarding = makeBoarding(scene);
  wildlife = makeWildlife(scene);
  // Ground the wheels on the deck without an expensive shadow map on mobile.
  const mat = new T.MeshBasicMaterial({
    color: 0x1d191e,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const shadow = new T.Mesh(new T.PlaneGeometry(2.69, 10.3), mat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.024;
  tram.root.add(shadow);
}
function resize() {
  const ratio = Math.min(devicePixelRatio || 1.25, Math.sqrt(2080000 / (innerWidth * innerHeight)), 1.8);
  renderer.setPixelRatio(ratio * quality);
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
function setView(n) {
  view = mod(n, views.length);
  yaw = pitch = walkX = 0;
  walkZ = -3.25;
  zoom = 1;
  drag = null;
  $('cam').innerHTML = icon('focus') + '<span>' + views[view] + '</span>';
  $('cam').title = views[view] + ' · 切换视角 C';
  $('cam').setAttribute('aria-label', $('cam').title);
  if (!home) {
    $('traveller').hidden = mode === 0;
    $('traveller').innerHTML =
      view === 3
        ? '<button data-walk="-1">向后</button><button data-act="seat">' +
          icon('chair') +
          '入座</button><button data-walk="1">向前</button>'
        : '<button data-act="aisle">' +
          icon('walk') +
          '走动</button><button data-act="seat">' +
          icon('chair') +
          (view === 4 ? '换座' : '靠窗') +
          '</button>';
  }
}
function cameraPose(a, s) {
  let eye,
    look,
    fov,
    ox = 0,
    oy = 0;
  const portrait = !wide();
  const bridge = car.next === 3 && car.stage === 'drive',
    d = tunnelEnd - s;
  const insideTunnel = s > tunnelStart - 16 && s < tunnelEnd + 15;
  let selected = view;
  if (home) {
    eye = portrait ? [-10.55, 5.38, 15.83] : [-9.55, 5.35, 13.7];
    look = [0, 1.99, 0];
    fov = portrait ? 48 : 39.5;
    ox = portrait ? 0 : innerWidth / innerHeight < 1.4 ? 0.17 : 0.159;
    oy = portrait ? 0.016 : 0;
    if (!reduced.matches) {
      eye[1] += 0.21 * Math.sin(time * 0.33);
      eye[0] += 0.38 * Math.sin(time * 0.19);
    }
  } else {
    if (mode === 2 && hide && !film && !reduced.matches) {
      const u = time - lastSwitch;
      if (u > 13 && !insideTunnel) {
        setView([0, 1, 7, 4, 0, 3, 5][Math.floor(time / 13) % 7]);
        lastSwitch = time;
        selected = view;
      }
    }
    if (insideTunnel && selected < 2) selected = 7;
    if (film && bridge) {
      if (d > -23) selected = 7;
      else if (d > -45) selected = 6;
      else if (d > -79) selected = 4;
      else selected = 0;
    }
    switch (selected) {
      case 0:
        eye = portrait ? [-7.05, 5.48, -15.6] : [-7.1, 5.3, -13.7];
        look = [0, 1.6, 1.45];
        fov = 47;
        break;
      case 1:
        eye = [-21, 12.1, 17];
        look = [1, 1.4, -0.6];
        fov = 45;
        break;
      case 2:
        eye = [0, 2.24, 3.89];
        look = [0, 1.9, 6.9];
        fov = 66;
        break;
      case 3:
        eye = [walkX, 2.23, walkZ];
        look = [walkX, 1.99, walkZ + 4];
        fov = 68;
        break;
      case 4:
      case 5: {
        const side = selected === 4 ? -1 : 1;
        eye = [0.69 * side, 2.05, -0.47];
        look = [5 * side, 1.78, -0.37];
        fov = 65;
        if (film && bridge && d < 0) {
          eye = [-1.24, 2.23, -0.47];
          look = [-12, -2.81, 0.32];
          fov = 55;
        }
        break;
      }
      case 6:
        eye = [-0.79, 2.13, 1.49];
        look = [portrait ? -1.025 : -1.39, 1.91, 0.52];
        fov = 59;
        break;
      case 7:
        eye = [0, 2.75, 5.32];
        look = [0, 2.3, 16.5];
        fov = 66;
        break;
    }
    if (film && bridge && selected === 7) {
      const clear = smooth((12 - d) / 12);
      look = [
        portrait ? 6.35 * clear - 16.3 * smooth((-d - 2) / 19) : 0.2 * clear - 1.4 * smooth((-d - 6) / 18),
        2.45 + 0.34 * clear,
        18,
      ];
      fov = 77;
    }
    if (film && bridge && selected === 0) {
      const t = clamp((-d - 79) / 18);
      eye = [-21 + t * 5, 9 - t * 2.5, -14];
      look = [5, 9 - t * 6, 2];
      fov = 56;
    }
    if (portrait) fov += selected <= 1 ? 21 : 11;
  }
  const inside = selected > 1 && !home;
  const pos = V(...eye),
    aim = V(...look);
  if (!inside) {
    const v = pos.clone().sub(aim),
      l = v.length() * zoom;
    const theta = Math.atan2(v.z, v.x) + yaw,
      el = clamp(Math.asin(v.y / v.length()) + pitch, -0.065, 1.37);
    pos
      .set(Math.cos(theta) * Math.cos(el), Math.sin(el), Math.sin(theta) * Math.cos(el))
      .multiplyScalar(l)
      .add(aim);
  } else {
    const f = aim.clone().sub(pos);
    const side = f
      .clone()
      .cross(V(0, 1, 0))
      .normalize();
    f.applyAxisAngle(side, pitch).applyAxisAngle(V(0, 1, 0), yaw);
    aim.copy(pos).add(f);
    fov *= zoom;
  }
  camera.position.copy(a.local(pos.x, pos.y, pos.z));
  camera.up.set(0, 1, 0);
  camera.lookAt(a.local(aim.x, aim.y, aim.z));
  if (home && portrait)
    fov = Math.max(fov, (2 * Math.atan(5.7 / 18.5 / (innerWidth / innerHeight)) * 180) / Math.PI);
  camera.fov = fov;
  if (home)
    camera.setViewOffset(
      innerWidth,
      innerHeight,
      -innerWidth * ox,
      -innerHeight * oy,
      innerWidth,
      innerHeight
    );
  else if (camera.view?.enabled) camera.clearViewOffset();
  camera.updateProjectionMatrix();
  return { inside: inside && selected !== 7, eye: pos };
}
function scenePosition() {
  if (!home) return car.s;
  return startStation === 0 ? 93 : stops[startStation].s + 25;
}
function paint() {
  const s = scenePosition(),
    a = frame(s),
    tunnel = inTunnel(s);
  const dusk = 1 - smooth(Math.abs(phase - 3)),
    night = clamp(Math.max(dusk, tunnel));
  const whale = s > tunnelEnd - 4 && s < stops[3].s + 26;
  const pov = cameraPose(a, s);
  tram.root.position.copy(a.p);
  tram.root.quaternion.copy(a.q);
  const lean = car.speed * car.speed * conditions(s, weather).bend;
  tram.root.rotateZ(
    -clamp(lean * 0.01, 0, 0.04) + Math.sin(odometer * 1.7) * 0.0011 * (reduced.matches ? 0 : 1)
  );
  marine.update({ time, camera, phase, weather, tunnel });
  towns.forEach((t) => t.update(time, dusk));
  rail(time, s, camera.position);
  tram.update({
    time,
    speed: car.speed,
    night,
    door: car.door,
    kit: save.kit,
    next: stops[car.next].name,
    passengers: car.passengers,
    tunnel,
    whale,
    rain: clamp(weather - 1),
    ...pov,
  });
  boarding({ time, car });
  wildlife(time, s);
  renderer.render(world, camera);
}
function pop(msg, duration = 2400) {
  clearTimeout(uiTimer);
  $('pop').textContent = msg;
  $('pop').hidden = false;
  uiTimer = setTimeout(() => ($('pop').hidden = true), duration);
}
function note(msg, duration = 3400) {
  clearTimeout(tipTimer);
  tip = msg;
  tipTimer = setTimeout(() => {
    tip = '';
  }, duration);
}
function stopInput() {
  keys.clear();
  doorTap = false;
  drag = null;
  held.power = held.brake = false;
  $('power').classList.remove('on');
  $('brake').classList.remove('on');
}
function event(name) {
  const station = stops[car.next];
  if (name === 'start') {
    filmEnd = false;
    if (car.next !== 3) sound.announce(car.next);
    note((mode === 0 ? '下一站 · ' : '自动行驶 · ') + station.name);
  }
  if (name === 'near') {
    sound.play('bell');
    note((mode === 0 && !save.assist ? '提前制动 · ' : '即将到达 · ') + station.name);
  }
  if (name === 'miss') note('错过站台了，沿环线再绕一圈。可开启进站辅助。', 6200);
  if (name === 'arrive') {
    sound.play('arrive');
    const good = car.minComfort >= 65;
    const income = good ? 75 : Math.round(20 + car.comfort * 0.3);
    save.coins += income;
    save.journeys++;
    save.streak = good ? save.streak + 1 : 0;
    const first = !save.stamps.includes(car.next);
    if (first) save.stamps.push(car.next);
    persist();
    stopInput();
    if (film) {
      film = false;
      filmEnd = true;
      setView(0);
      setHidden(false);
    }
    note(station.name + '　' + (first ? '收集到站印章' : '已到站') + ' · +' + income + ' 里程币', 4200);
  }
  if (name === 'close') {
    sound.play('door');
    note('车门关闭，请坐稳', 1100);
  }
}
function simulate(dt) {
  time += dt;
  const target = phaseChoice ? phaseChoice - 1 : home ? 1 : period(car.s);
  let delta = mod(target - phase + 2, 4) - 2;
  phase = mod(phase + delta * (1 - Math.exp(-2.6 * dt)), 4);
  weather = mix(weather, weatherChoice, 1 - Math.exp(-2.8 * dt));
  if (home) return;
  if (view === 3) {
    walkZ = clamp(walkZ + dt * 1.65 * (+keys.has('forward') - keys.has('back')), -3.84, 3.77);
    walkX = clamp(walkX + dt * (+keys.has('KeyA') - keys.has('KeyD')), -0.32, 0.32);
  }
  const turn = +keys.has('ArrowLeft') - keys.has('ArrowRight');
  yaw += turn * dt * 1.12;
  const motion = {
    power: held.power || keys.has('KeyW'),
    brake: held.brake || keys.has('KeyS'),
    door: doorTap,
  };
  drive(car, dt, motion, auto(), weather, event);
  doorTap = false;
  odometer += car.speed * dt;
  if (car.s > tunnelEnd - 14 && car.s < tunnelEnd + 72 && !seenWhale) {
    seenWhale = true;
    sound.announce(3);
    note('白鲸港在前方，海豚在靠海一侧。', 5000);
  }
  if (car.s < tunnelStart - 30) seenWhale = false;
}
function animate(now) {
  requestAnimationFrame(animate);
  let dt = last ? Math.min(0.24, (now - last) / 1000) : 0;
  last = now;
  if (paused()) return;
  accumulator += dt;
  while (accumulator >= 1 / 60) {
    simulate(1 / 60);
    accumulator -= 1 / 60;
  }
  if ((tickUI -= dt) <= 0) {
    tickUI = 0.077;
    if (!home) hud();
    sound.update(time, car.speed, odometer, clamp(weather - 1), inTunnel(car.s), view >= 2 && view <= 6);
  }
  paint();
  if (frameCount++ > 6 && frameCount < 67) frameCost += dt;
  if (frameCount === 67 && frameCost / 59 > 0.046 && quality === 1 && innerWidth * innerHeight > 560000) {
    quality = 0.81;
    resize();
  }
}
function toolbar() {
  $('toolbar').innerHTML =
    btn('map', '线路图', 'map', 'optional text-btn', true) +
    btn('journal', '旅行手记', 'book', 'optional text-btn', true) +
    btn('sky', '时间与天气', 'time', 'during') +
    btn('audio', save.audio ? '关闭声音' : '开启声音', save.audio ? 'unmute' : 'mute') +
    btn(home ? 'help' : 'pause', home ? '乘车指南' : '暂停与菜单', home ? 'help' : 'pause', '') +
    btn('more', '更多功能', 'dots', 'small-nav');
}
function setHidden(value) {
  hide = value;
  $('chrome').hidden = hide;
  if (hide) {
    $('pop').hidden = true;
    canvas.focus({ preventScroll: true });
  }
}
function begin(n, special = false) {
  if (modal.open) closePanel();
  $('pop').hidden = true;
  mode = n;
  home = false;
  film = special;
  filmEnd = false;
  seenWhale = false;
  stopInput();
  car = routeState(special ? 2 : startStation);
  car.assist = save.assist;
  if (special) {
    car.s = tunnelStart - 29;
    car.speed = 10.6;
    car.stage = 'drive';
    phaseChoice = 0;
    weatherChoice = 0;
    weather = 0;
  }
  phase = phaseChoice ? phaseChoice - 1 : period(car.s);
  $('cover').hidden = true;
  $('running').hidden = false;
  sound.set(save.audio);
  sound.play('door');
  setView(mode === 0 ? 0 : mode === 1 ? 3 : 1);
  configureMode();
  lastSwitch = time;
  note(
    mode === 0
      ? '按住动力或 W 启程，松开滑行'
      : mode === 1
        ? '拖动环视 · 点入座选一扇窗'
        : '轻点画面可以显示菜单',
    5300
  );
  setHidden(n === 2 || special);
  if (n === 2) pop('轻点画面可以显示菜单', 2100);
  hud();
  canvas.focus({ preventScroll: true });
  last = performance.now();
}
function configureMode() {
  $('driver').hidden = mode !== 0;
  $('tripMode').innerHTML = icon(['train', 'chair', 'leaf'][mode]) + '<span>' + modes[mode] + '</span>';
  $('tripMode').ariaLabel = '切换模式，当前' + modes[mode];
  $('traveller').hidden = mode === 0;
  toolbar();
}
function toHome() {
  closePanel();
  home = true;
  film = false;
  mode = 0;
  setView(0);
  car = routeState(startStation);
  stopInput();
  $('cover').hidden = false;
  $('running').hidden = true;
  setHidden(false);
  toolbar();
}
function setText(id, msg) {
  if ($(id).textContent !== String(msg)) $(id).textContent = msg;
}
function hud() {
  const st = stops[car.next],
    d = remaining(car),
    km = Math.round(car.speed * 3.6),
    dock = ['dock', 'closing'].includes(car.stage);
  const { wind, limit } = conditions(car.s, weather);
  setText('stationCode', st.code);
  setText('stationName', st.name);
  setText('nextLabel', dock ? '本站 · ' + car.passengers + ' 人' : '下一站 · ' + car.passengers + ' 人');
  setText('distance', dock ? '停靠' : Math.ceil(d) + ' m');
  setText('speed', String(km).padStart(2, '0'));
  $('needle').setAttribute('stroke-dasharray', (km / 58) * 100 + ' 100');
  setText('comfort', '舒适 ' + Math.round(car.comfort) + '%');
  setText('advice', (wind ? '侧风 ' : '建议 ') + limit + ' km/h');
  $('advice').style.color = km > limit ? '#ffac81' : '';
  setText('assist', save.assist ? '进站辅助 开' : '手动进站');
  $('assist').ariaPressed = String(save.assist);
  const manualDoor = mode === 0 && !car.assist && car.stage === 'drive' && d < 7 && car.speed < 1.55;
  $('doors').hidden = !dock && !manualDoor;
  if (manualDoor) {
    $('doors').disabled = false;
    setText('doors', '开门停靠　E');
  }
  if (dock) {
    $('doors').disabled = car.dwell < 4.25 || car.stage === 'closing';
    setText(
      'doors',
      car.stage === 'closing' ? '正在关门' : car.dwell < 4.25 ? '旅客上下车中' : '关门发车　E'
    );
  }
  let h = tip;
  if (!h && mode === 0) {
    if (car.stage === 'ready') h = '按住动力或 W 启程';
    else if (car.stage === 'drive' && d < 12 && !save.assist && car.speed < 1.5)
      h = d < 7 ? '点开门或按 E 停靠' : '再向前滑行几米';
    else if (car.stage === 'drive' && km < 1) h = '按住动力继续前进';
    else if (d < 48 && !save.assist) h = '靠近站台，按住制动';
    else if (km > limit + 1) h = wind ? '桥上有侧风，轻轻制动' : '松开动力，弯道减速';
  }
  if (!h && filmEnd && dock) h = '已抵达白鲸港，打开手记读小满的来信';
  $('hint').hidden = !h;
  if (h) setText('hint', h);
}

let workshop,
  previewKit = 0;
let panel = '',
  photos = [],
  panelVersion = 0;
const labels = {
  map: '海岸环线',
  journal: '旅行手记',
  sky: '时间与天气',
  mode: '换一种旅行方式',
  pause: '列车暂停中',
  more: '随车菜单',
  view: '选择视角',
  help: '乘车指南',
  photo: '沿途明信片',
  story: '旅人来信',
};
const option = (kind, i, label, active, sub = '') =>
  `<button data-${kind}="${i}" aria-pressed="${active}"><span>${label}${sub ? `<small>${sub}</small>` : ''}</span>${active ? icon('ok') : ''}</button>`;
const printIcons = ['train', 'time', 'leaf', 'sunset', 'walk', 'ticket'];
function stamp(st, earned) {
  return `<span class="stamp ${earned ? 'earned' : ''}" style="--tilt:${[-8, 5, -6, 6, -3, 10][st.id]}deg"><small>CL · ${st.code}</small>${icon(printIcons[st.id])}</span>`;
}
function mapBody() {
  const here = currentId();
  return `<p>${home ? '选一站出发，再回到首页挑选乘车方式。' : '行驶方向从盐光总站到星灯终点站，再回到盐光。'}</p>
 <div class="route">${stops
   .map(
     (st) => `<button data-stop="${st.id}" class="${st.id === here ? 'here' : ''}">
 <b>${st.code}</b><span>${st.name}<small>${st.note}</small></span><em>${here === st.id ? (home ? '出发站' : car.stage === 'drive' ? '已出发' : '本站') : !home && st.id === car.next ? '下一站' : save.stamps.includes(st.id) ? '已盖章' : home ? '选这里' : '详情'}</em></button>`
   )
   .join('')}</div>
 <p class="muted">环线全长 ${(length / 1000).toFixed(2)} 公里　·　每站停靠后盖章</p>`;
}
function journalBody() {
  const tabs = ['stamps', 'photos', 'shop'];
  let body = `<div class="tabs">${['车站印章', '沿途照片', '电车工坊'].map((s, i) => option('tab', tabs[i], s, tabs[i] === section)).join('')}</div>`;
  if (section === 'stamps')
    body += `<p>已收集 ${save.stamps.length} / 6 枚　·　点亮的印章里有旅人的来信。</p>
 <div class="stamps">${stops.map((st) => `<button data-story="${st.id}">${stamp(st, save.stamps.includes(st.id))}${st.name}</button>`).join('')}</div>
 <p class="muted">已停靠 ${save.journeys} 站　·　连续舒适抵达 ${save.streak} 站</p>`;
  if (section === 'photos') body += '<div id="pictures">正在翻相册…</div>';
  if (section === 'shop')
    body += `<div class="workshop"><canvas id="sample" aria-label="奥利弗工坊的改装预览"></canvas><b>OLIVER CLOUDWORKS</b></div>
 <div class="kits">${kits
   .map((kit, i) => {
     const owned = save.unlocked.includes(i);
     return `<button data-kit="${i}" aria-pressed="${i === previewKit}"><i>${icon('train')}</i><span>${kit}<small>${['奶油车顶，墨绿车身', '车身挂上串灯和藤蔓', '集齐任意三枚印章即可购买'][i]}</small></span><em>${i === save.kit ? '已装配' : owned ? '免费' : '150 币'}</em></button>`;
   })
   .join(
     ''
   )}</div><div class="actions"><p>余额 ${save.coins} 里程币</p><button id="applyKit" data-act="apply" class="primary">装配</button></div><p class="credit">全程舒适度保持在 65% 以上，每次到站可得 75 枚里程币。</p>`;
  return body + (!storeOK ? '<p>无法存档，进度会在关闭页面后丢失。</p>' : '');
}
async function fillAlbum(version) {
  const cards = await album.all();
  if (version !== panelVersion || !modal.open) return;
  photos = cards;
  $('pictures').innerHTML = cards.length
    ? `<p>保存在当前浏览器，点击照片可以下载明信片。</p><div class="photos">${cards.map((p, i) => `<button data-photo="${i}"><img src="${p.url}" alt="${stops[p.stamp]?.name || '沿途'}明信片"></button>`).join('')}</div>`
    : `<div class="blank">${icon('photo')}<strong>这里还没有照片</strong><p>出发后，点相机或按 P 留下窗外的风景。</p></div>`;
}
function content(kind, index) {
  if (kind === 'map') return mapBody();
  if (kind === 'journal') return journalBody();
  if (kind === 'story') {
    const st = stops[index],
      collected = save.stamps.includes(index);
    return `<div class="letter">${stamp(st, collected)}<h3>${st.name}</h3><small>${st.en}</small><p>${st.note}</p>
  ${collected ? `<blockquote>“${st.story}”</blockquote><strong>${st.who}</strong>` : '<p>在这里停靠，就能读到这位旅人的来信。</p>'}</div>
  <div class="actions">${btn('map', '线路图', 'map', '', true)}${btn('stamps', '回到手记', 'book', 'primary', true)}</div>`;
  }
  if (kind === 'photo')
    return `<img class="postcard" src="${photo.url}" alt="沿途明信片">
 <p id="photoStatus">${photo.caption || '照片已保存在当前浏览器'}</p>
 <div class="actions"><button data-act="remove">删除照片</button>${btn('photos', '相册', 'book', '', true)}<a class="primary" download="云海电车-${photo.id}.jpg" href="${photo.url}">${icon('down')}下载</a></div>`;
  if (kind === 'sky')
    return `<h3>时刻</h3><div class="opts">${times.map((t, i) => option('time', i, t, phaseChoice === i)).join('')}</div>
 <h3>天气</h3><div class="opts">${weatherNames.map((s, i) => option('weather', i, s, weatherChoice === i)).join('')}</div>
 <p>选「随车流转」，环岛一周就能看完一次日出日落。</p><div class="actions">${btn('resume', '选好了', 'ok', 'primary', true)}</div>`;
  if (kind === 'view')
    return `<p>按 C 可依次切换，拖动画面环视，滚轮拉近或拉远。</p><div class="grid">${views.map((s, i) => option('view', i, s, i === view)).join('')}</div>`;
  if (kind === 'mode')
    return `<p>列车会保留现在的位置、速度和乘客。</p><div class="opts vertical">${modes.map((s, i) => option('mode', i, s, i === mode, ['控制动力和制动，平稳进站', '列车自动驾驶，在车厢里走动、换座', '自动驾驶，隐藏界面，沿途切换视角'][i])).join('')}</div>`;
  if (kind === 'help')
    return `<div class="guide"><h3>驾驶电车</h3><p>按住 W 加速，松开滑行，按住 S 制动。参考仪表上的建议速度，侧风、急弯和急刹都会影响舒适度。</p>
 <p>默认辅助进站。关闭辅助后，在距站台 7 米内降到 5 km/h 以下按 E 开门。上下车结束后按 E 关门发车。</p>
 <h3>车厢漫游</h3><p>旅客模式下，点「走动」进入过道，按住向前或向后移动。也可以用 W / S 移动、A / D 侧身。点「入座」坐到海边，再点「换座」看另一边。</p>
 <h3>随车工具</h3><p>拖动画面环视，C 换视角，P 拍照，M 查看线路图，Esc 暂停。按 H 隐藏界面，轻点画面可恢复。慢生活会自动切换镜头。</p></div>
 <div class="actions">${btn('resume', '知道了', 'ok', 'primary', true)}</div>`;
  const tools = [
    ['map', '线路图', 'map'],
    ['journal', '旅行手记', 'book'],
    ['shop', '电车工坊', 'train'],
    ['sky', '时间与天气', 'time'],
    ['help', '乘车指南', 'help'],
  ];
  if (!home)
    tools.push(['mode', '切换模式', 'chair'], ['view', '选择视角', 'focus'], ['hide', '隐藏界面', 'eye']);
  return `<div class="grid">${tools.map((a) => btn(...a, '', true)).join('')}</div>
 <div class="actions">${home ? '' : btn('home', '返回首页', 'prev', '', true)}${btn('resume', home ? '返回' : '继续旅程', 'next', 'primary', true)}</div>`;
}
function renderKit() {
  if (!workshop) workshop = makeWorkshop();
  workshop(renderer, $('sample'), previewKit);
  paint();
  for (const el of modal.querySelectorAll('[data-kit]'))
    el.setAttribute('aria-pressed', String(+el.dataset.kit === previewKit));
  const owned = save.unlocked.includes(previewKit),
    same = save.kit === previewKit;
  const locked = save.stamps.length < 3,
    short = save.coins < 150;
  $('applyKit').disabled = same || (!owned && (locked || short));
  $('applyKit').textContent = same
    ? '已装配'
    : owned
      ? '装配到电车'
      : locked
        ? '需三枚印章'
        : short
          ? '里程币不足'
          : '购买并装配 · 150 币';
}
function applyKit() {
  if (!save.unlocked.includes(previewKit)) {
    if (save.stamps.length < 3 || previewKit !== 2 || save.coins < 150) return;
    save.coins -= 150;
    save.unlocked.push(previewKit);
  }
  save.kit = previewKit;
  persist();
  closePanel();
  sound.play('stamp');
  pop('已装配 · ' + kits[previewKit]);
  paint();
}
function openPanel(kind, index) {
  panel = kind;
  panelVersion++;
  stopInput();
  sound.pause(true);
  modal.dataset.panel = kind;
  modal.innerHTML = `<header><h2 id="sheetTitle">${labels[kind]}</h2>${btn('resume', '关闭', 'close')}</header><div class="body">${content(kind, index)}</div>`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  modal.querySelector('header button').focus({ preventScroll: true });
  if (kind === 'journal' && section === 'photos') fillAlbum(panelVersion);
  if (kind === 'journal' && section === 'shop') {
    previewKit = save.kit;
    renderKit();
  }
}
function closePanel() {
  if (modal.open) modal.close();
  panel = '';
  panelVersion++;
  modal.textContent = '';
  sound.pause(false);
  last = performance.now();
  canvas.focus({ preventScroll: true });
}
function capture() {
  paint();
  photo = postcard(canvas, stops[car.next], weatherNames[Math.round(weather)]);
  photo.caption = '正在收入相册…';
  const card = photo;
  sound.play('shutter');
  openPanel('photo');
  album.add(card).then((ok) => {
    card.caption = ok ? '已收入相册，照片保存在当前浏览器。' : '本次照片只能临时保留，请下载保存。';
    if (photo === card && panel === 'photo') $('photoStatus').textContent = card.caption;
  });
}
async function removePhoto(b) {
  if (!b.dataset.confirm) {
    b.dataset.confirm = 'yes';
    b.textContent = '确认删除';
    return;
  }
  b.disabled = true;
  const version = panelVersion;
  try {
    await album.remove(photo.id);
    if (version === panelVersion) {
      section = 'photos';
      openPanel('journal');
    }
  } catch {
    if (version === panelVersion) {
      $('photoStatus').textContent = '未能删除照片，请稍后重试。';
      b.disabled = false;
    }
  }
}

let doorTap = false;
function changeView(n) {
  film = false;
  lastSwitch = time;
  setView(n);
}
function doorControl() {
  if (mode !== 0 || home) return;
  if (car.stage === 'dock' && car.dwell < 4.25) {
    note('请等待旅客上下车');
    return;
  }
  doorTap = true;
}
function hideControls() {
  if (home) return;
  if (modal.open) closePanel();
  lastSwitch = time;
  if (hide && film) {
    film = false;
    setView(0);
  }
  setHidden(!hide);
}
function action(a, b) {
  switch (a) {
    case 'home':
      toHome();
      break;
    case 'resume':
      closePanel();
      break;
    case 'sunset':
      begin(1, true);
      break;
    case 'assist':
      save.assist = car.assist = !save.assist;
      persist();
      hud();
      break;
    case 'audio':
      save.audio = sound.set(!save.audio);
      persist();
      toolbar();
      if (save.audio) sound.play('bell');
      pop(save.audio ? '声音已开启' : '已静音', 1350);
      break;
    case 'photo':
      capture();
      break;
    case 'seat':
      changeView(view === 4 ? 5 : 4);
      note(view === 4 ? '靠海座 · 拖动环视' : '靠站座 · 拖动环视');
      break;
    case 'aisle':
      changeView(3);
      note('按住向前或向后，拖动环视');
      break;
    case 'hide':
      hideControls();
      break;
    case 'remove':
      removePhoto(b);
      break;
    case 'apply':
      applyKit();
      break;
    case 'stamps':
    case 'photos':
    case 'shop':
      section = a;
      openPanel('journal');
      break;
    case 'map':
    case 'view':
    case 'mode':
    case 'sky':
    case 'help':
    case 'more':
    case 'journal':
    case 'pause':
      openPanel(a);
      break;
  }
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  const d = b.dataset;
  if (b.id === 'doors') {
    doorControl();
    return;
  }
  if ('start' in d) begin(+d.start);
  else if ('stop' in d) {
    if (!home) {
      openPanel('story', +d.stop);
      return;
    }
    startStation = +d.stop;
    car = routeState(startStation);
    closePanel();
    $('coast').textContent = stops[startStation].name + ' 出发　 /　全 六 站';
    $('departure').textContent = stops[startStation].name + ' 发车';
  } else if ('story' in d) openPanel('story', +d.story);
  else if ('view' in d) {
    closePanel();
    changeView(+d.view);
  } else if ('mode' in d) {
    mode = +d.mode;
    closePanel();
    configureMode();
    changeView(mode === 0 ? 0 : mode === 1 ? 3 : 1);
    if (mode === 2) {
      setHidden(true);
      pop('轻点画面可以显示菜单', 2100);
    } else note(mode === 0 ? '手动驾驶 · W 加速，S 制动' : '自动行驶 · 点入座看风景');
  } else if ('weather' in d || 'time' in d) {
    if ('weather' in d) weather = weatherChoice = +d.weather;
    else {
      phaseChoice = +d.time;
      phase = phaseChoice ? phaseChoice - 1 : home ? 1 : period(car.s);
    }
    paint();
    openPanel('sky');
  } else if ('tab' in d) {
    section = d.tab;
    openPanel('journal');
  } else if ('kit' in d) {
    previewKit = +d.kit;
    renderKit();
  } else if ('photo' in d) {
    photo = photos[+d.photo];
    openPanel('photo');
  } else if (d.act) action(d.act, b);
});
modal.addEventListener('cancel', (e) => {
  e.preventDefault();
  closePanel();
});
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closePanel();
  }
});
function pedal(id, down) {
  held[id] = down;
  $(id).classList.toggle('on', down);
  if (down && id === 'power' && car.stage === 'ready') car.wanted = true;
}
function input(b, down) {
  if (b.dataset.walk) {
    const name = b.dataset.walk === '1' ? 'forward' : 'back';
    if (down) keys.add(name);
    else keys.delete(name);
  } else pedal(b.id, down);
}
document.addEventListener('pointerdown', (e) => {
  const b = e.target.closest('.pedal,[data-walk]');
  if (!b || e.button !== 0 || paused()) return;
  e.preventDefault();
  b.setPointerCapture(e.pointerId);
  input(b, true);
});
document.addEventListener('lostpointercapture', (e) => {
  const b = e.target.closest?.('.pedal,[data-walk]');
  if (b) input(b, false);
});
document.addEventListener('contextmenu', (e) => {
  if (e.target.closest('.pedal,[data-walk],canvas')) e.preventDefault();
});
canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || drag || home) return;
  canvas.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw, pitch, moved: false };
});
canvas.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) < 5) return;
  drag.moved = true;
  lastSwitch = time;
  if (film) {
    film = false;
    setView(0);
    return;
  }
  yaw = drag.yaw + dx * (view <= 1 ? -0.006 : 0.0045);
  pitch = clamp(drag.pitch + dy * 0.0044, view <= 1 ? -0.28 : -1.26, 1.25);
});
canvas.addEventListener('pointerup', (e) => {
  if (drag && drag.id === e.pointerId && !drag.moved && hide) hideControls();
  drag = null;
});
canvas.addEventListener('lostpointercapture', () => (drag = null));
canvas.addEventListener(
  'wheel',
  (e) => {
    if (home) return;
    e.preventDefault();
    zoom = clamp(zoom * Math.exp(e.deltaY * 0.00085), 0.62, view <= 1 ? 1.63 : 1.27);
  },
  { passive: false }
);
function command(e, down) {
  const k = e.code;
  if (e.metaKey || e.ctrlKey || e.altKey || paused()) return;
  if (k === 'Escape' && !home && down && !e.repeat) {
    e.preventDefault();
    if (hide) hideControls();
    else openPanel('pause');
    return;
  }
  if (down && !e.repeat && k === 'KeyM') {
    openPanel('map');
    return;
  }
  if (home) return;
  if ((k === 'Space' || k === 'Enter') && e.target.closest?.('button')) {
    const b = e.target.closest('.pedal,[data-walk]');
    if (b) {
      e.preventDefault();
      input(b, down);
    }
    return;
  }
  if (
    ![
      'KeyW',
      'KeyS',
      'KeyA',
      'KeyD',
      'KeyC',
      'KeyE',
      'KeyP',
      'KeyH',
      'ArrowRight',
      'ArrowLeft',
      'ArrowUp',
      'ArrowDown',
    ].includes(k)
  )
    return;
  e.preventDefault();
  if (e.repeat) return;
  if (down) {
    if (k === 'KeyH') {
      hideControls();
      return;
    }
    if (k === 'KeyC') {
      changeView(view + 1);
      return;
    }
    if (k === 'KeyP') {
      capture();
      return;
    }
    if (k === 'KeyE') {
      doorControl();
      return;
    }
  }
  const vertical = ['KeyW', 'KeyS', 'ArrowUp', 'ArrowDown'].includes(k);
  const forward = k === 'KeyW' || k === 'ArrowUp';
  if (vertical && mode === 0) {
    pedal(forward ? 'power' : 'brake', down);
    return;
  }
  const key = vertical ? (forward ? 'forward' : 'back') : k;
  if (down) keys.add(key);
  else keys.delete(key);
}
window.addEventListener('keydown', (e) => command(e, true));
window.addEventListener('keyup', (e) => command(e, false));
window.addEventListener('blur', stopInput);
document.addEventListener('visibilitychange', () => {
  stopInput();
  last = performance.now();
});
window.addEventListener('resize', () => {
  if (renderer && world && tram) {
    resize();
    paint();
  }
});
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  $('boot').hidden = false;
  $('boot').querySelector('p').textContent = '画面连接中断，等待显卡恢复。';
  stopInput();
});
canvas.addEventListener('webglcontextrestored', () => {
  $('boot').hidden = true;
  resize();
  last = performance.now();
});
try {
  createScene();
  toolbar();
  setView(0);
  setHidden(false);
  paint();
  window.cloudline = {
    track: () => ({
      closed: true,
      joinDistance: at(0).distanceTo(at(length)),
      stationDistances: stops.map((st) => st.s),
    }),
    snapshot: () => ({
      home,
      mode: modes[mode],
      view: views[view],
      hidden: hide,
      paused: paused(),
      film,
      stage: car.stage,
      target: stops[car.next].name,
      s: car.s,
      distance: remaining(car),
      speed: car.speed,
      comfort: car.comfort,
      passengers: car.passengers,
      door: car.door,
      walkZ,
      assist: car.assist,
      weather,
      phase,
      routeLength: length,
      coins: save.coins,
      kit: save.kit,
      stamps: [...save.stamps],
      journeys: save.journeys,
      drawCalls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
    }),
  };
  $('boot').hidden = true;
  $('app').dataset.ready = 'true';
  requestAnimationFrame(animate);
} catch (e) {
  console.error(e);
  $('boot').querySelector('p').textContent = '无法加载三维场景，请使用支持 WebGL 2 的浏览器并开启硬件加速。';
}
