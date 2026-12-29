import { greetCat, setupPark } from './park.js';
import { createViewer } from './viewing.js';
import { volumeCards, setupVolumes } from './worlds.js';
import { dreamCollection, setupDreams } from './dreams.js';

const $ = selector => document.querySelector(selector);
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;

const featured = [
  'cinema', 'living-worlds', 'six-dreams', 'songjian-tinglan', 'one-more-fish', 'cloudline', 'nightwatch',
  'roundland', 'aphelion', 'pelican-bicycle', 'windflower-meadow',
  'paws-pigment', 'swordlife', 'desert-oasis', 'shiokaze-line',
  'mini-world', 'particle-sea', 'yunagi-coast', 'link-creatures'
];
// Center the scene, keeping the original project screenshots intact.
const framing = {
  'lift-89': [1, 24, 50], 'borrowed-moon': [1, 26, 50],
  'songjian-tinglan': [1.29, 50, 43], 'one-more-fish': [1.6, 100, 56],
  cloudline: [1.59, 100, 53], nightwatch: [1.61, 98, 48],
  roundland: [1.59, 76, 39], aphelion: [2.2, 56, 46],
  'windflower-meadow': [1.18, 50, 48], 'pelican-bicycle': [1.25, 48, 67],
  'shiokaze-line': [1.12, 50, 45], 'desert-oasis': [1.1, 80, 62],
  'yunagi-coast': [1.12, 50, 50], 'mini-world': [1.75, 62, 51],
  'link-creatures': [2.28, 24, 83], swordlife: [1.78, 78, 45],
  'eizan-summer': [1.2, 50, 44], 'satoyama-line': [1.3, 50, 37],
  'voxel-waterfall': [1.17, 50, 55]
};
const categoryIcons = new Map([
  ['全部', 'all'], ['游戏与模拟', 'game'], ['场景与漫游', 'scene'],
  ['互动叙事', 'story'], ['视觉与交互', 'spark'], ['互动实验', 'experiment']
]);
const categoryBreaks = [1100, 960, 814, 488].map(width =>
  matchMedia(`(min-width: ${width}px)`));

const requested = new URLSearchParams(location.search).get('room');
const room = ['annex', 'cinema', 'worlds', 'dreams'].includes(requested) ? requested : 'main';
const roomLink = document.querySelector('[data-room="' + room + '"]');
roomLink.setAttribute('aria-current', 'page');
if (room !== 'main') document.title = roomLink.textContent + ' · 小创意游乐场';
let projects = [];
let category = '全部';
let view = 'discover';
let loaded = false;
let randomProject, showcase;
const savedItems = new Map();
let visibleProjects = [];
const search = $('#search');
const sort = $('#sort');
const filters = $('#categories');
const grid = $('#projects');

function readList(key) {
  try {
    const list = JSON.parse(localStorage.getItem('idea-hub:' + key));
    if (Array.isArray(list)) return list.filter(id => typeof id === 'string');
  } catch {}
  return [];
}

function saveList(key, ids) {
  try { localStorage.setItem('idea-hub:' + key, JSON.stringify(ids)); } catch {}
}

let visited = readList('visited');
let favorites = readList('favorites');

function inView() {
  if (view === 'discover') {
    if (room === 'worlds' || room === 'dreams') return projects;
    if (sort.value === 'oldest' || (room === 'cinema' && category === '微光三部曲' && sort.value === 'curated')) return projects;
    const latest = projects.slice().reverse();
    if (sort.value === 'latest') return latest;
    const picks = featured.map(id => projects.find(p => p.id === id)).filter(Boolean);
    return picks.concat(latest.filter(p => !featured.includes(p.id)));
  }
  const ids = view === 'recent' ? visited : favorites;
  return ids.slice().reverse().map(id => savedItems.get(id)).filter(Boolean);
}

// The theater is already a category, so use the series marked on its cards.
const cinemaIcons = new Map([
  ['全部','all'], ['刘慈欣','story'], ['微光三部曲','spark'],
  ['自由探索','scene'], ['AI 与未来','experiment'], ['短片合集','shorts']
]);

const volumeIcons = new Map([['全部','all'], ['正篇','story'], ['特别篇','spark']]);

function groupFor(p) {
  if (room === 'worlds') return p.special ? '特别篇' : '正篇';
  if (room !== 'cinema') return p.category;
  const [series, type] = p.label.split(' · ');
  if (series === 'AI' || series === '未来') return 'AI 与未来';
  if (series === '原创' && type === '四部曲') return '短片合集';
  if (type === '自由探索') return type;
  return series;
}

function buildFilters() {
  const names = room === 'dreams' ? [] : [...new Set(projects.map(groupFor))];
  const icons = room === 'worlds' ? volumeIcons : room === 'cinema' ? cinemaIcons : categoryIcons;
  const primary = [...icons.keys()].filter(c => c === '全部' || names.includes(c));
  const limit = room === 'worlds' ? primary.length : 2 + categoryBreaks.filter(query => query.matches).length;
  const main = primary.slice(0, limit);
  const extra = [...primary.slice(limit), ...names.filter(c => !icons.has(c))];
  const button = c => `<button class="category" data-category="${escape(c)}" aria-pressed="false">
    ${icons.has(c) ? icon(icons.get(c)) : ''}
    ${c === '全部' ? '全部<span class="suffix">作品</span><span id="total"></span>' : escape(c)}</button>`;
  filters.innerHTML = main.map(button).join('') + (extra.length ? `
    <details class="more">
      <summary><span>更多</span>${icon('chevron')}</summary>
      <div class="choices">${extra.map(button).join('')}</div>
    </details>` : '');
}

function updateFilters(count) {
  $('#total').textContent = count;
  for (const button of filters.querySelectorAll('.category')) {
    button.setAttribute('aria-pressed', String(button.dataset.category === category));
  }
  const more = filters.querySelector('.more');
  if (more) {
    const selected = more.querySelector('[aria-pressed=true]');
    more.classList.toggle('selected', !!selected);
    more.querySelector('summary span').textContent = selected ? category : '更多';
  }
}

function chooseRandom() {
  const link = $('#random');
  const pool = visibleProjects.filter(p => p.available);
  if (!pool.length) {
    link.setAttribute('aria-disabled', 'true');
    link.removeAttribute('href');
    return;
  }
  const single = pool.length === 1;
  link.querySelector('.icon').toggleAttribute('hidden', single);
  link.querySelector('span').textContent = room === 'annex' ? (single ? '查看相片' : '抽张相片') :
    room === 'cinema' ? (single ? '查看电影票' : '随机看一部') :
    room === 'dreams' ? (single ? '打开作品' : '随机做个梦') :
    single ? (pool[0].topic ? '进入专题' : '打开作品') : '随机玩一个';
  const choices = pool.length > 1 ? pool.filter(p => p !== randomProject) : pool;
  randomProject = choices[Math.floor(Math.random() * choices.length)];
  link.href = randomProject.url;
  link.dataset.id = randomProject.id;
  link.target = '_blank';
  link.rel = 'noopener';
  link.removeAttribute('aria-disabled');
}

function downloadLinks(p) {
  if (!p.attachments?.length) return '';
  const files = p.attachments.map(path => {
    const name = path.split('/').pop();
    const url = './projects/' + p.id + '/' + path.split('/').map(encodeURIComponent).join('/');
    const ext = name.lastIndexOf('.');
    return `<a href="${escape(url)}" download="${escape(name)}"><span>${escape(name.slice(0, ext))}</span>
      <small>${escape(name.slice(ext + 1).toUpperCase())}</small></a>`;
  });
  return `<details class="downloads"><summary>${icon('chevron')}随附文件（${files.length}）</summary>${files.join('')}</details>`;
}

function projectCard(p) {
  const id = escape(p.id);
  const name = escape(p.name);
  const crop = framing[p.id];
  const imageStyle = crop ? `style="--zoom:${crop[0]};--x:${crop[1]}%;--y:${crop[2]}%"` : '';
  const target = p.topic ? '' : 'target="_blank" rel="noopener"';
  const link = p.available ? `href="${escape(p.url)}" ${target} title="${escape(p.hint)}"` : 'aria-disabled="true"';
  const label = p.category === '万物生长' ? 'growth' : categoryIcons.get(p.category) || 'other';
  const volume = room === 'worlds';
  const detail = volume ? `<span class="volume-details"><b>${escape(p.chapter)}</b><span>${icon('play')}${escape(p.duration)}</span></span>` : '';
  const meta = volume || room === 'dreams' ? '' : `<div class="meta"><span class="tag ${label}">${escape(p.tag || p.category)}</span><span>${p.available ? escape(p.label) : '作品暂不可用'}</span></div>`;
  const actions = volume ? `<div class="chapter-actions">
    <a data-id="${id}" href="${escape(p.url)}" target="_blank" rel="noopener" aria-label="${escape(p.action)} · ${name}">${icon('play')}${escape(p.action)}</a>
    ${p.special ? '' : `<a data-id="${id}" href="${escape(p.explore)}" target="_blank" rel="noopener" aria-label="自由探索 · ${name}">${icon('explore')}自由探索</a>`}
  </div>` : '';
  const ticket = room === 'cinema' && p.preview && p.available;
  return `<article class="project" data-id="${id}">
    <a data-id="${id}" ${link} ${ticket ? 'aria-haspopup="dialog"' : ''} aria-label="${ticket ? '查看电影票' : p.available ? escape(p.action) : '暂不可用'}：${name}">
      <div class="preview" style="background:${escape(p.color)}">
        <span class="fallback">${name}</span>
        ${p.preview ? `<img src="${escape(p.preview)}" alt="" loading="lazy" ${imageStyle}>` : ''}
        ${detail}
      </div>
      <div class="info">
        <h3>${name}${p.topic ? '<span class="topic-tag">专题' + icon('up') + '</span>' : ''}</h3>
        ${meta}
        <p>${escape(p.description)}</p>
      </div>
    </a>
    ${actions}
    ${downloadLinks(p)}
    <button class="favorite" aria-pressed="${favorites.includes(p.id)}" aria-label="收藏${name}">${icon('heart')}</button>
  </article>`;
}

function render() {
  if (!loaded) return;
  const query = search.value.trim().replace(/^《(.+)》$/, '$1').toLowerCase();
  const source = inView();
  const matches = source.filter(p => {
    const text = [p.name, p.description, p.label, p.category, p.keywords].join(' ').toLowerCase();
    return text.includes(query);
  });
  visibleProjects = matches.filter(p => category === '全部' || groupFor(p) === category);
  const summary = $('#summary');
  const compact = view !== 'discover' || query !== '';
  $('.hero').classList.toggle('compact', compact);
  showcase?.sync(visibleProjects, compact);
  summary.hidden = !compact;
  summary.textContent = view === 'discover' ? '搜索结果' : view === 'recent' ? '最近玩过' : '我的收藏';
  $('.sort').hidden = room === 'worlds' || room === 'dreams' || view !== 'discover';
  updateFilters(matches.length);
  $('#result-count').textContent = `${category}，${visibleProjects.length} 个小创意`;
  $('#empty').hidden = visibleProjects.length > 0;
  if (!visibleProjects.length) {
    if (room === 'annex' && !projects.length && view === 'discover') {
      $('#empty h2').textContent = '别馆还没有作品';
      $('#empty p').textContent = '这里单独陈列主馆以外的作品。';
      $('#clear').textContent = '返回主馆';
      chooseRandom();
      return;
    }
    const fresh = source.length === 0 && view !== 'discover';
    const saved = view === 'favorites';
    $('#empty h2').textContent = fresh ? (saved ? '还没有收藏作品' : '还没有玩过的作品') : '还没有找到这个小创意。';
    $('#empty p').textContent = fresh ? (saved ? '点击作品右上角的爱心，收藏喜欢的作品。' : '打开过的作品会出现在这里。') : '换个词试试，或者回到全部作品。';
  }
  grid.innerHTML = visibleProjects.map(projectCard).join('');
  chooseRandom();
}

// Keep each collection searchable by its individual titles, captions and aliases.
function topicCard(destination, card, members) {
  return {
    ...card, topic: true, url: '?room=' + destination, action: '进入专题',
    keywords: ['专题', card.keywords, ...members.flatMap(p =>
      [p.name, p.description, p.label, p.category, p.keywords])].join(' ')
  };
}

function mainCards(main, films, album, volumes, dreams) {
  return main.flatMap(p => {
    if (p === films[0]) return [topicCard('cinema', {
      id: 'cinema', name: '科幻放映厅', category: '科幻放映厅', tag: '互动电影',
      available: films.some(film => film.available), color: '#191d48', preview: './cinema.jpg',
      label: films.length + ' 部作品', hint: '拖动胶片，选一部作品',
      description: '拖动胶片，从《窗外》飞向银河，或在《梦之海》听大海升空。'
    }, films)];
    if (p === album) return [topicCard('worlds', {
      ...p, name: '万物生长', category: '万物生长', tag: '微缩世界',
      preview: volumes.find(v => v.slug === 'island')?.preview || p.preview,
      hint: '翻看十卷微缩世界与圣诞特别篇', label: '十卷与特别篇'
    }, volumes)];
    if (p === dreams?.album) return [topicCard('dreams', {
      ...p, hint: '打开六扇窗，选一篇故事', label: '六篇互动故事'
    }, dreams.stories)];
    if (films.includes(p) || dreams?.stories.includes(p)) return [];
    return [p];
  });
}

async function load() {
  $('#status').textContent = '正在打开作品目录…';
  $('#retry').hidden = true;
  try {
    const response = await fetch('./catalog.json');
    if (!response.ok) throw new Error('Catalog unavailable');
    const catalog = await response.json();
    const main = catalog.filter(p => !p.annex);
    const films = main.filter(p => p.category === '科幻放映厅');
    const dreams = dreamCollection(catalog);
    const album = main.find(p => p.id === 'living-worlds' && p.available && p.volumes?.length);
    const volumes = album ? volumeCards(album) : [];
    if (room === 'dreams') {
      if (!dreams) throw new Error('Dream collection unavailable');
      projects = dreams.stories;
      showcase = setupDreams(hero, dreams);
    } else if (room === 'worlds') {
      if (!album) throw new Error('Album unavailable');
      projects = volumes;
      showcase = setupVolumes(hero, album, volumes, reduced);
    } else if (room === 'annex') {
      projects = catalog.filter(p => p.annex);
    } else if (room === 'cinema') {
      projects = films;
    } else {
      // Only discovery is grouped. Keep the original IDs for favorites and history.
      projects = mainCards(main, films, album, volumes, dreams);
      for (const p of [...films, ...volumes, ...(dreams?.stories || [])]) savedItems.set(p.id, p);
    }
    for (const p of projects) savedItems.set(p.id, p);
    if (room === 'dreams') savedItems.set(dreams.album.id, dreams.album);
    $('.rooms [data-room="dreams"]').hidden = !dreams;
    $('.rooms [data-room="worlds"]').hidden = !album;
    $('#worlds-link').hidden = room !== 'main' || !album;
  } catch {
    $('#status').textContent = '作品目录没有加载成功。请检查连接，然后重试。';
    $('#retry').hidden = false;
    return;
  }
  loaded = true;
  $('#status').textContent = '';
  buildFilters();
  render();
}

function showView(next) {
  view = next;
  category = '全部';
  search.value = '';
  for (const tab of $('#views').querySelectorAll('button')) {
    tab.setAttribute('aria-pressed', String(tab.dataset.view === view));
  }
  render();
  window.scrollTo(0, 0);
}

$('#views').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) showView(button.dataset.view);
});

for (const breakpoint of categoryBreaks) {
  breakpoint.addEventListener('change', () => {
    if (!loaded) return;
    buildFilters();
    render();
  });
}
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  category = button.dataset.category;
  const menu = filters.querySelector('details');
  if (menu?.open) {
    menu.open = false;
    if (menu.contains(button)) menu.querySelector('summary').focus();
  }
  render();
});

search.addEventListener('input', render);
sort.addEventListener('change', render);
$('#clear').addEventListener('click', () => {
  if (room === 'annex' && !projects.length) return location.assign('./');
  showView('discover');
  search.focus({ preventScroll: true });
});
$('#retry').addEventListener('click', load);

grid.addEventListener('error', event => {
  if (event.target.tagName === 'IMG') event.target.remove();
}, true);
grid.addEventListener('click', event => {
  const button = event.target.closest('.favorite');
  if (!button) return;
  const id = button.closest('article').dataset.id;
  const saved = favorites.includes(id);
  favorites = saved ? favorites.filter(item => item !== id) : [...favorites, id];
  saveList('favorites', favorites);
  if (view === 'favorites') {
    const index = [...grid.querySelectorAll('button')].indexOf(button);
    render();
    const buttons = grid.querySelectorAll('button');
    (buttons[index] || buttons[index - 1] || $('#clear')).focus({ preventScroll: true });
  } else {
    button.setAttribute('aria-pressed', String(!saved));
  }
});

document.addEventListener('click', event => {
  const menu = filters.querySelector('details[open]');
  if (menu && !menu.contains(event.target)) menu.open = false;
  const link = event.target.closest('a[data-id][href]');
  if (!link) return;
  if (link.getAttribute('href').startsWith('?room=')) {
    if (link.id === 'random') setTimeout(chooseRandom, 0);
    return;
  }
  const id = link.dataset.id;
  // Keep alternate clicks and the links in the viewer as ordinary new-tab links.
  const peek = !event.defaultPrevented && !event.button && !event.ctrlKey && !event.metaKey &&
    !event.shiftKey && !event.altKey && !link.closest('#viewer');
  const item = peek && (room === 'cinema' || room === 'annex') && projects.find(p => p.id === id);
  if (item?.preview && (room === 'cinema' || link.matches('.shot, #random'))) {
    event.preventDefault();
    showcase.pause();
    const pool = visibleProjects.filter(p => p.available && p.preview);
    const numberOf = hero.classList.contains('compact') ? p => pool.indexOf(p) + 1 : showcase.numberOf;
    if (room === 'cinema') {
      const source = link.matches('.now') ? $('.shot.current') : link;
      viewer.screen(item, numberOf(item), source.querySelector('.picture, .preview'));
    } else {
      viewer.inspect(item, pool, link.matches('.shot') ? link : null, numberOf);
    }
    if (link.id === 'random') chooseRandom();
    return;
  }
  if (link.closest('#viewer')) viewer.close();
  visited = visited.filter(item => item !== id).concat(id);
  saveList('visited', visited);
  if (view === 'recent') setTimeout(render, 0);
  else if (link.id === 'random') setTimeout(chooseRandom, 0);
});

document.addEventListener('keydown', event => {
  if ($('#viewer').open) return;
  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && event.target !== search) {
    event.preventDefault();
    search.focus();
  }
  const menu = filters.querySelector('details[open]');
  if (event.key === 'Escape' && menu) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

window.addEventListener('storage', event => {
  if (!event.key || event.key.startsWith('idea-hub:')) {
    visited = readList('visited');
    favorites = readList('favorites');
    render();
  }
});
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const hero = $('.hero');
hero.dataset.room = room;
greetCat(reduced);
const viewer = createViewer(reduced);
if (room === 'main') {
  setupPark(hero, reduced);
} else {
  $('#intro-title').textContent = roomLink.textContent;
  $('.intro-copy').hidden = true;
  if (room === 'cinema' || room === 'annex') showcase = setupShowcase();
}

// Keep the film and prints attached to a continuous position in frame widths.
// Only the far ends of the strip are recycled, never the images under the pointer.
function setupShowcase() {
  const cinema = room === 'cinema';
  const stage = $('.showcase');
  const axis = $('.axis');
  const strip = $('.frames');
  const control = $('.transport');
  const ruler = $('.transport input');
  const title = $('.now');
  const counter = $('.position');
  const captions = $('.selection');
  const number = n => String(n).padStart(2, '0');
  const wrap = n => (n % items.length + items.length) % items.length;
  const key = 'idea-hub:strip:' + room;
  const shots = new Map();
  let items = [], position = 0, center = null, gesture, inertia, velocity = 0;
  let lastSelection, suppressClick = false, saveTimer;
  const bonus = $('.bonus');
  $('#random').setAttribute('aria-haspopup', 'dialog');
  if (cinema) title.setAttribute('aria-haspopup', 'dialog');
  const cue = cinema ? '拖动胶片' : '拖动相片';
  const action = cinema ? '查看电影票' : '翻看相片';
  function revealBonus() {
    if (cinema && items.length > 2) bonus.hidden = false;
  }
  bonus.onclick = () => {
    if (bonus.hidden) return;
    pause();
    bonus.hidden = true;
    ruler.focus({preventScroll:true});
    viewer.studio();
  };
  $('.gesture').textContent = cue;
  ruler.setAttribute('aria-label', cue + '，用左右方向键选择，回车' + action);

  function makeFrame(slot) {
    const idx = wrap(slot), p = items[idx];
    const a = document.createElement('a');
    a.href = p.url;
    a.dataset.id = p.id;
    a.dataset.number = number(idx + 1);
    a.tabIndex = -1;
    a.draggable = false;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', action + '，' + p.name);
    a.setAttribute('aria-haspopup', 'dialog');
    a.title = action + ' · ' + p.name;
    a.className = 'shot';
    if (!cinema) a.dataset.paper = idx % 4;
    const photo = document.createElement('span');
    photo.className = 'picture';
    const img = new Image();
    img.alt = '';
    img.draggable = false;
    img.decoding = 'async';
    if (!cinema && framing[p.id]) {
      const [zoom, x, y] = framing[p.id];
      img.style.transformOrigin = img.style.objectPosition = x + '% ' + y + '%';
      img.style.transform = 'scale(' + zoom + ')';
    }
    img.onerror = () => { photo.textContent = p.name; };
    img.src = p.preview;
    photo.append(img);
    const caption = document.createElement('span');
    caption.className = 'legend';
    caption.textContent = p.name;
    a.append(photo, caption);
    if (!cinema) {
      const fold = document.createElement('span');
      fold.className = 'peel';
      fold.textContent = '翻面';
      a.append(fold);
    }
    return a;
  }

  function draw(next) {
    // A pair has enough room for both originals. Keep it finite instead of
    // showing the same cover on both sides of the selected work.
    const short = items.length <= 2;
    position = short ? Math.max(0, Math.min(items.length - 1, next)) : next;
    if (position !== next) velocity = 0;
    const near = Math.round(position);
    if (near !== center) {
      center = near;
      const first = short ? 0 : near - 3;
      const last = short ? items.length - 1 : near + 3;
      for (const [slot, a] of shots) {
        if (slot < first || slot > last) {
          a.remove();
          shots.delete(slot);
        }
      }
      for (let slot = first; slot <= last; slot++) {
        if (!shots.has(slot)) {
          const a = makeFrame(slot);
          shots.set(slot, a);
          strip.append(a);
        }
        const a = shots.get(slot);
        a.style.left = (short ? slot : slot - near) * 100 + '%';
        a.classList.toggle('current', slot === near);
      }
      const idx = wrap(near), p = items[idx];
      title.href = p.url;
      title.dataset.id = p.id;
      title.querySelector('span').textContent = p.name;
      title.title = p.name;
      counter.textContent = number(idx + 1) + ' / ' + number(items.length);
      ruler.setAttribute('aria-valuetext', (idx + 1) + '，' + p.name);
    }
    const fraction = position - near;
    const offset = items.length === 2 ? 0.24 + position * 0.52 : fraction;
    strip.style.transform = 'translate3d(' + (-100 * offset) + '%,0,0)';
    ruler.value = Math.min(items.length - 1, Math.max(0, wrap(near) + fraction));
  }

  function remember() {
    if (!items.length || lastSelection !== '全部:curated') return;
    const id = items[wrap(center)].id;
    try { sessionStorage.setItem(key, JSON.stringify([id, position - center])); } catch {}
  }

  function stop() {
    cancelAnimationFrame(inertia);
    clearTimeout(saveTimer);
    velocity = 0;
    stage.classList.remove('coasting');
  }

  function pause() {
    stop();
    remember();
  }

  // Exponential friction in real time, with no snapping to integer frames.
  function coast() {
    if (reduced.matches || Math.abs(velocity) < 0.0002) return remember();
    stage.classList.add('coasting');
    let last = performance.now();
    function tick(now) {
      const elapsed = Math.min(64, Math.max(0, now - last));
      last = now;
      const decay = Math.exp(-elapsed / 215);
      draw(position + velocity * 215 * (1 - decay));
      velocity *= decay;
      if (Math.abs(velocity) > 0.00009 && !reduced.matches) inertia = requestAnimationFrame(tick);
      else { stop(); remember(); }
    }
    inertia = requestAnimationFrame(tick);
  }

  function pitch() {
    return axis.offsetWidth * (items.length === 2 ? 0.52 : 1);
  }
  stage.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0 || items.length < 2) return;
    suppressClick = Math.abs(velocity) > 0.001;
    // Keep a tap on its original link, even if a fast swipe leaves the banner.
    e.target.setPointerCapture(e.pointerId);
    stop();
    gesture = { id: e.pointerId, x: e.clientX, y: e.clientY, at: position,
      last: e.clientX, time: e.timeStamp, pitch: pitch(), moving: false };
  });

  stage.addEventListener('pointermove', e => {
    const g = gesture;
    if (!g || g.id !== e.pointerId || items.length < 2) return;
    const dx = e.clientX - g.x;
    if (!g.moving) {
      if (Math.abs(e.clientY - g.y) > 8) suppressClick = true;
      if (Math.abs(dx) < 5 || Math.abs(dx) < Math.abs(e.clientY - g.y)) return;
      stage.setPointerCapture(g.id);
      g.moving = suppressClick = true;
      stage.classList.add('dragging');
    }
    const dt = e.timeStamp - g.time;
    if (dt > 0) {
      const sample = (g.last - e.clientX) / g.pitch / Math.max(8,dt);
      velocity += (sample - velocity) * (1 - Math.exp(-dt / 32));
      g.last = e.clientX;
      g.time = e.timeStamp;
    }
    draw(g.at - dx / g.pitch);
  });

  function finish(e) {
    if (!gesture || gesture.id !== e.pointerId) return;
    const g = gesture;
    gesture = null;
    stage.classList.remove('dragging');
    if (!g.moving) return;
    if (e.type !== 'pointerup' || e.timeStamp - g.time > 75) velocity = 0;
    velocity = Math.min(0.016, Math.max(-0.016, velocity));
    if (Math.abs(velocity) > .006 && Math.abs(position - g.at) > .32) revealBonus();
    coast();
  }
  // Handled horizontal swipes must not start a native fling, which can eat
  // the next tap. Vertical scroll and two-finger zoom belong to the browser.
  stage.addEventListener('touchmove', e => {
    if (gesture?.moving && e.touches.length === 1 && e.cancelable) e.preventDefault();
  }, {passive:false});
  stage.addEventListener('pointerup', finish);
  stage.addEventListener('pointercancel', finish);
  // Touch transfers implicit capture from a frame to the track on first move.
  stage.addEventListener('lostpointercapture', e => { if (e.target === stage) finish(e); });
  stage.addEventListener('dragstart', e => e.preventDefault());
  stage.addEventListener('click', e => {
    if (suppressClick && e.detail) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  stage.addEventListener('wheel', e => {
    if (gesture || items.length < 2 || e.ctrlKey || e.metaKey) return;
    if (!e.shiftKey && Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const delta = e.deltaX || e.deltaY;
    const width = pitch();
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? width : 1;
    e.preventDefault();
    stop();
    if (Math.abs(delta * unit / width) > .8) revealBonus();
    draw(position + delta * unit / width);
    saveTimer = setTimeout(remember, 160);
  }, {passive:false});

  ruler.addEventListener('pointerdown', stop);
  ruler.addEventListener('input', () => {
    stop();
    if (Math.abs(ruler.valueAsNumber - wrap(center)) >= 5) revealBonus();
    draw(ruler.valueAsNumber);
    saveTimer = setTimeout(remember, 160);
  });
  ruler.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      return shots.get(center)?.click();
    }
    const target = { ArrowLeft:center-1, ArrowRight:center+1, ArrowUp:center+1, ArrowDown:center-1,
      Home:0, End:items.length-1, PageUp:center+5, PageDown:center-5 }[e.key];
    if (target === undefined) return;
    if (e.key === 'PageUp' || e.key === 'PageDown') revealBonus();
    e.preventDefault();
    stop();
    draw(target);
    remember();
  });
  window.addEventListener('pagehide', () => { stop(); remember(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { stop(); remember(); }
  });

  function sync(list, compact) {
    if (compact) { stop(); remember(); return; }
    const selection = category + ':' + sort.value;
    if (selection === lastSelection) return;
    bonus.hidden = true;
    stop();
    remember();
    suppressClick = false;
    lastSelection = selection;
    items = list.filter(p => p.available && p.preview);
    stage.hidden = captions.hidden = !items.length;
    control.hidden = items.length < 2;
    stage.classList.toggle('single', items.length === 1);
    stage.classList.toggle('pair', items.length === 2);
    if (!items.length) return;
    let start = 0;
    if (selection === '全部:curated') {
      const opening = cinema ? ['beyond-window', 'fleet-drop', 'unveil-sky'] : ['one-more-fish','cloudline'];
      for (const id of opening.reverse()) {
        const at = items.findIndex(p => p.id === id);
        if (at > 0) items.unshift(...items.splice(at,1));
      }
      try {
        const [id, offset] = JSON.parse(sessionStorage.getItem(key) || '[]');
        const index = items.findIndex(p => p.id === id);
        if (index >= 0 && Number.isFinite(offset) && Math.abs(offset) <= 0.5) start = index + offset;
      } catch {}
    }
    strip.replaceChildren();
    shots.clear();
    center = null;
    ruler.max = items.length - 1;
    draw(start);
  }
  return { sync, pause, numberOf: item => items.indexOf(item) + 1 };
}
load();
