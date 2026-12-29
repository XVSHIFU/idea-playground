// The park has no stored state. The clock resumes when the visitor cycles
// back to the local time of day, or when the page is reopened.
export function greetCat(reduced) {
  const cat = document.getElementById('mascot');
  const expressions = ['wink', 'surprise', 'happy'];
  let index = 0, reset, bounce;
  cat.addEventListener('click', () => {
    clearTimeout(reset);
    cat.dataset.face = expressions[index++ % expressions.length];
    bounce?.cancel();
    if (!reduced.matches) {
      bounce = cat.animate([
        { transform:'scale(1.1,.88)' },
        { transform:'translateY(-5px) rotate(-10deg)' },
        { transform:'none' }
      ], {duration:370, easing:'ease-out'});
    }
    reset = setTimeout(() => delete cat.dataset.face, 1450);
  });
}

function lightPark(hero) {
  const sky = hero.querySelector('.stars');
  const sun = hero.querySelector('#sun');
  const names = {day:'白天', dusk:'黄昏', night:'夜晚'};
  const next = {day:'dusk', dusk:'night', night:'day'};
  // Stagger the stars across the whole sky, leaving the title area clear.
  for (let i = 0; i < 49; i++) {
    const star = document.createElement('i');
    star.style.left = (i * 61.803 % 100) + '%';
    star.style.top = (i * i * 7.83 + 9) % 96 + '%';
    star.style.animationDelay = -i * .37 + 's';
    sky.append(star);
  }
  let override, timer;
  function localPhase() {
    const hour = new Date().getHours();
    return hour < 6 || hour >= 19 ? 'night' : hour >= 17 ? 'dusk' : 'day';
  }
  function setPhase() {
    clearTimeout(timer);
    const phase = override || localPhase();
    hero.dataset.sky = phase;
    sun.title = names[phase] + ' · 切换到' + names[next[phase]];
    sun.setAttribute('aria-label', sun.title);
    if (!override) {
      const now = new Date(), boundary = new Date(now);
      const hour = [6,17,19,30].find(h => h > now.getHours());
      boundary.setHours(hour,0,0,0);
      timer = setTimeout(setPhase, boundary - now + 100);
    }
  }
  setPhase();
  sun.hidden = false;
  document.addEventListener('visibilitychange', () => { if (!document.hidden) setPhase(); });
  sun.onclick = () => {
    const manual = next[hero.dataset.sky];
    override = manual === localPhase() ? null : manual;
    setPhase();
  };
}

// Each burst consists only of short-lived transform animations.
function burst(hero, x, y, radius, delay, reduced) {
  const colors = ['#ffce32','#ff7463','#fff7bd','#84efff','#ff91ce'];
  const tail = document.createElement('i');
  tail.className = 'firework';
  tail.style.left = x + '%';
  tail.style.top = y + '%';
  hero.append(tail);
  for (let i = 0; i < 16; i++) {
    const spark = document.createElement('i');
    const angle = i * Math.PI / 8;
    const length = radius * (i % 2 ? .64 : 1);
    const dx = Math.cos(angle) * length, dy = Math.sin(angle) * length;
    spark.style.color = colors[i % colors.length];
    tail.append(spark);
    const end = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + (i * 22.5 + 90) + 'deg)';
    spark.animate(reduced.matches ? [{transform:end, opacity:1},{transform:end,opacity:0}] : [
      {transform:'scale(.1)',opacity:0},
      {transform:'scale(1)',opacity:1,offset:.1},
      {transform:end,opacity:1,offset:.58},
      {transform:'translateY(14px) ' + end + ' scale(.25)',opacity:0}
    ], {delay:reduced.matches ? 0 : delay, duration:reduced.matches ? 750 : 900, easing:'cubic-bezier(.21,.64,.37,1)',fill:'both'});
  }
  setTimeout(() => tail.remove(), delay + 960);
}

function wheel(hero, reduced) {
  const wheel = hero.querySelector('.whirl');
  const parts = [...hero.querySelectorAll('.rotor,.swing')];
  let slowDown, taps = [], lastBurst = -Infinity;
  wheel.onclick = () => {
    const now = performance.now();
    taps = taps.filter(t => now - t < 1600);
    taps.push(now);
    if (taps.length >= 3 && now - lastBurst > 1400) {
      lastBurst = now;
      taps = [];
      const radius = Math.min(64, hero.clientWidth * .075);
      burst(hero, 75, 34, radius, 0, reduced);
      burst(hero, 93, 51, radius * .82, 190, reduced);
      burst(hero, 57, 41, radius * .7, 360, reduced);
    }
    if (reduced.matches) {
      const turn = Number(hero.dataset.turn || 0) + 45;
      hero.dataset.turn = turn;
      parts.forEach(el => el.style.transform = 'rotate(' + (el.matches('.rotor') ? turn : -turn) + 'deg)');
      return;
    }
    const spins = parts.flatMap(el => el.getAnimations());
    spins.forEach(a => a.updatePlaybackRate(10));
    clearTimeout(slowDown);
    slowDown = setTimeout(() => spins.forEach(a => a.updatePlaybackRate(1)), 1800);
  };
}

function coaster(hero, reduced) {
  const cart = hero.querySelector('#coaster');
  const rail = hero.querySelector('#rail');
  const button = hero.querySelector('.launch');
  const home = 329, end = rail.getTotalLength();
  let distance = home, frame, grab, moved;
  function put(d) {
    distance = d;
    const t = Math.min(end - 1, d);
    const p = rail.getPointAtLength(t), q = rail.getPointAtLength(t+1);
    const theta = Math.atan2(q.y-p.y, q.x-p.x);
    // Continue along the final tangent until the car clears the banner.
    const x = p.x + (d-t)*Math.cos(theta), y = p.y + (d-t)*Math.sin(theta);
    cart.setAttribute('transform', 'translate(' + x + ' ' + (y+1) + ') rotate(' + (theta*180/Math.PI) + ')');
    button.style.left = (x-133) / 740 * 100 + '%';
    button.style.top = (y-151) / 284 * 100 + '%';
  }
  function ride(launch, returnOnly = false) {
    cancelAnimationFrame(frame);
    if (reduced.matches) {
      put(launch || returnOnly || distance !== home ? home : 430);
      if (launch) burst(hero, 89, 41, 36, 0, reduced);
      return;
    }
    const start = performance.now(), from = distance;
    const peak = launch ? end + 275 : 604;
    const duration = returnOnly ? 560 : launch ? 2000 : 2100;
    let airborne = false;
    function tick(time) {
      const t = Math.min(1, Math.max(0, (time-start)/duration));
      if (returnOnly) put(home + (from-home)*(1-t)**3);
      else if (t < .46) put(from + (peak-from)*(1-Math.cos(Math.PI*t/.46))/2);
      else put(home + (peak-home)*(1+Math.cos(Math.PI*(t-.46)/.54))/2);
      if (launch && distance > end-80 && !airborne) {
        airborne = true;
        burst(hero, 93, 40, 37, 0, reduced);
      }
      if (t < 1 && !reduced.matches) frame = requestAnimationFrame(tick);
      else put(home);
    }
    frame = requestAnimationFrame(tick);
  }
  button.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0) return;
    moved = false;
    button.setPointerCapture(e.pointerId);
    grab = { id:e.pointerId, x:e.clientX, scale:740 / hero.querySelector('.park').clientWidth };
  };
  button.onpointermove = e => {
    if (grab?.id !== e.pointerId) return;
    const delta = e.clientX - grab.x;
    if (!moved) {
      if (Math.abs(delta)<5) return;
      moved = true;
      cancelAnimationFrame(frame);
      grab.from = distance;
    }
    put(Math.max(233, Math.min(end, grab.from + delta * grab.scale * 1.12)));
  };
  function release(e) {
    if (grab?.id !== e.pointerId) return;
    grab = null;
    if (!moved) return;
    const launch = e.type === 'pointerup' && distance > 536;
    ride(launch, !launch);
  }
  button.onpointerup = button.onpointercancel = button.onlostpointercapture = release;
  button.onclick = e => { if (!e.detail || !moved) ride(false); };
  button.onkeydown = e => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (!e.repeat) ride(true);
    }
  };
}

export function setupPark(hero, reduced) {
  lightPark(hero);
  wheel(hero, reduced);
  coaster(hero, reduced);
}
