const $ = sel => document.querySelector(sel);
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const scenePath = volume => './worlds/' + volume.file;
const items = $('#works');

// One link opens the full growth sequence. A second skips to the live world.
items.innerHTML = volumes.map(v => `
  <article id="${v.slug}">
    <a class="art" href="${scenePath(v)}?play=1" aria-label="观看《${v.name}》生长动画，共 ${v.stages} 阶段">
      <img src="${v.slug === 'island' ? './art/lighthouse.webp' : v.cover}" alt="" width="640" height="400" loading="lazy" decoding="async">
      <span class="ribbon">${v.chapter}</span>
      <span class="duration">${icon('play')}${v.duration}</span>
      <span class="hover-play">${icon('play')}</span>
    </a>
    <div class="about">
      <h3><span>${v.chapter}</span>${v.name}</h3>
      <p>${v.line}</p>
    </div>
    <div class="links">
      <a href="${scenePath(v)}?play=1" aria-label="观看生长 · ${v.name}">${icon('play')}观看生长</a>
      <a href="${scenePath(v)}" aria-label="自由探索 · ${v.name}">${icon('compass')}自由探索</a>
    </div>
  </article>`).join('');

const modes = [...document.querySelectorAll('[data-layout]')];
function layout(value) {
  items.className = value;
  modes.forEach(b => b.setAttribute('aria-pressed', b.dataset.layout === value));
  try { localStorage.setItem('living-worlds:layout', value); } catch {}
}
modes.forEach(b => b.onclick = () => layout(b.dataset.layout));
try { if (localStorage.getItem('living-worlds:layout') === 'compact') layout('compact'); } catch {}
const target = volumes.find(v => '#' + v.slug === location.hash);
if (target) document.getElementById(target.slug).scrollIntoView({block:'center',behavior:'instant'});

if (location.pathname.includes('/projects/living-worlds/')) $('.brand').href = '../../';
else $('.brand').href = 'https://xvshifu.github.io/idea-playground/';
function surprise() {
  $('.random').href = scenePath(volumes[Math.floor(Math.random() * volumes.length)]);
}
window.addEventListener('pageshow', surprise);
const guide = $('dialog');
$('#how').onclick = () => guide.showModal();
guide.onclick = e => {
  if (e.target !== guide) return;
  const r = guide.getBoundingClientRect();
  if (e.clientX < r.left || e.clientY < r.top || e.clientX > r.right || e.clientY > r.bottom) guide.close();
};

// Hold the chosen cover until a deliberate click. Decode before cross-fading.
let at = volumes.length - 1;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
async function choose(direction) {
  at = (at + direction + volumes.length) % volumes.length;
  const v = volumes[at];
  const img = new Image();
  img.src = v.cover;
  try { await img.decode(); } catch { return; }
  if (v !== volumes[at]) return;
  const old = $('#poster');
  old.removeAttribute('id');
  img.alt = '';
  img.id = 'poster';
  old.after(img);
  if (!reduce.matches) {
    img.animate([{opacity:0},{opacity:1}],{duration:540,easing:'ease-in-out'}).finished
      .then(() => old.remove(), () => old.remove());
  } else old.remove();
  $('.horizon').style.setProperty('--sea', 'url("' + v.cover + '")');
  $('#enter-cover').href = $('#scene').href = scenePath(v);
  $('#enter-cover').title = '自由探索《' + v.name + '》';
  $('#scene').innerHTML = `<small>${v.chapter}</small><strong>${v.name}</strong>${icon('arrow')}`;
}
document.querySelectorAll('[data-step]').forEach(b => b.onclick = () => choose(Number(b.dataset.step)));

// Fine contour lines and a few floating points of light over the sea.
$('.currents').innerHTML = Array.from({length:18}, (_, n) =>
  `<path d="M-15 ${55+n*5}C195 ${285-n*6} 355 ${3+n*3} 558 ${108-n*4}S750 ${62+n*4} 788 90"/>`
).join('');
for (let n = 1; n <= 42; n++) {
  const dot = document.createElement('i');
  dot.style.cssText = `left:${n*17.37%54}%;top:${n*34.847%98}%;--size:${1+n%3}px;animation-delay:-${n*.64}s;animation-duration:${9+n%8}s`;
  $('.motes').append(dot);
}
