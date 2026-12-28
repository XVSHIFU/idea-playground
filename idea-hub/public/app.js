const $ = selector => document.querySelector(selector);
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;

const featured = [
  'living-worlds', 'songjian-tinglan', 'one-more-fish', 'cloudline', 'nightwatch',
  'roundland', 'aphelion', 'pelican-bicycle', 'windflower-meadow',
  'paws-pigment', 'swordlife', 'desert-oasis', 'shiokaze-line',
  'mini-world', 'particle-sea', 'yunagi-coast', 'link-creatures'
];
const worldTitles = [
  '一滴江南-烟雨春汀', '鲸落万物生', '发条之城', '树上人间-从一颗种子开始', '山有千层',
  '开往春天的列车', '纸上长安', '雨滴地下城', '星尘造物', '会旅行的岛',
  '今晚，星星坐火车', '今晚星星坐火车', '圣诞特别篇', '雪镇', '堆雪人', '扔雪球'
].join(' ');
// Center the scene, keeping the original project screenshots intact.
const framing = {
  'living-worlds': [1.13, 30, 22],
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
const room = ['annex', 'cinema'].includes(requested) ? requested : 'main';
const roomLink = document.querySelector('[data-room="' + room + '"]');
roomLink.setAttribute('aria-current', 'page');
if (room !== 'main') document.title = roomLink.textContent + ' · 小创意游乐场';
let projects = [];
let category = '全部';
let view = 'discover';
let loaded = false;
let randomProject;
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
    if (sort.value === 'oldest') return projects;
    const latest = projects.slice().reverse();
    if (sort.value === 'latest') return latest;
    const picks = featured.map(id => projects.find(p => p.id === id)).filter(Boolean);
    return picks.concat(latest.filter(p => !featured.includes(p.id)));
  }
  const ids = view === 'recent' ? visited : favorites;
  return ids.slice().reverse().map(id => projects.find(p => p.id === id)).filter(Boolean);
}

function buildFilters() {
  const names = [...new Set(projects.map(p => p.category))];
  const primary = [...categoryIcons.keys()].filter(c => c === '全部' || names.includes(c));
  const limit = 2 + categoryBreaks.filter(query => query.matches).length;
  const main = primary.slice(0, limit);
  const extra = [...primary.slice(limit), ...names.filter(c => !categoryIcons.has(c))];
  const button = c => `<button class="category" data-category="${escape(c)}" aria-pressed="false">
    ${categoryIcons.has(c) ? icon(categoryIcons.get(c)) : ''}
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
  const choices = pool.length > 1 ? pool.filter(p => p !== randomProject) : pool;
  randomProject = choices[Math.floor(Math.random() * choices.length)];
  link.href = randomProject.url;
  link.dataset.id = randomProject.id;
  link.target = '_blank';
  link.rel = 'noopener';
  link.removeAttribute('aria-disabled');
}

function projectCard(p) {
  const id = escape(p.id);
  const name = escape(p.name);
  const crop = framing[p.id];
  const imageStyle = crop ? `style="--zoom:${crop[0]};--x:${crop[1]}%;--y:${crop[2]}%"` : '';
  const link = p.available ? `href="${escape(p.url)}" target="_blank" rel="noopener" title="${escape(p.hint)}"` : 'aria-disabled="true"';
  const label = categoryIcons.get(p.category) || 'other';
  return `<article class="project" data-id="${id}">
    <a data-id="${id}" ${link} aria-label="${p.available ? escape(p.action) : '暂不可用'}：${name}">
      <div class="preview" style="background:${escape(p.color)}">
        <span class="fallback">${name}</span>
        ${p.preview ? `<img src="${escape(p.preview)}" alt="" loading="lazy" ${imageStyle}>` : ''}
      </div>
      <div class="info">
        <h3>${name}</h3>
        <div class="meta"><span class="tag ${label}">${escape(p.category)}</span><span>${p.available ? escape(p.label) : '作品暂不可用'}</span></div>
        <p>${escape(p.description)}</p>
      </div>
    </a>
    <button class="favorite" aria-pressed="${favorites.includes(p.id)}" aria-label="收藏${name}">${icon('heart')}</button>
  </article>`;
}

function render() {
  if (!loaded) return;
  const query = search.value.trim().replace(/^《(.+)》$/, '$1').toLowerCase();
  const source = inView();
  const matches = source.filter(p => {
    const text = [p.name, p.description, p.label, p.category].join(' ').toLowerCase();
    return text.includes(query) || (p.id === 'living-worlds' && worldTitles.includes(query));
  });
  visibleProjects = matches.filter(p => category === '全部' || p.category === category);
  const summary = $('#summary');
  const compact = room !== 'main' || view !== 'discover' || query !== '';
  $('.hero').classList.toggle('compact', compact);
  summary.hidden = !compact;
  summary.textContent = room !== 'main' && !query && view === 'discover' ? roomLink.textContent : view === 'discover' ? '搜索结果' : view === 'recent' ? '最近玩过' : '我的收藏';
  $('.sort').hidden = view !== 'discover';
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

async function load() {
  $('#status').textContent = '正在打开作品目录…';
  $('#retry').hidden = true;
  try {
    const response = await fetch('./catalog.json');
    if (!response.ok) throw new Error('Catalog unavailable');
    const catalog = await response.json();
    projects = catalog.filter(p => room === 'annex' ? p.annex :
      !p.annex && (room === 'main' || p.category === '科幻放映厅'));
  } catch {
    $('#status').textContent = '作品目录没有加载成功。请检查连接，然后重试。';
    $('#retry').hidden = false;
    return;
  }
  const worlds = projects.find(p => p.id === 'living-worlds' && p.available && p.url);
  if (worlds) {
    const link = $('#worlds-link');
    link.href = worlds.url;
    link.dataset.id = worlds.id;
    link.hidden = false;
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
  const id = link.dataset.id;
  visited = visited.filter(item => item !== id).concat(id);
  saveList('visited', visited);
  if (view === 'recent') setTimeout(render, 0);
  else if (link.id === 'random') setTimeout(chooseRandom, 0);
});

document.addEventListener('keydown', event => {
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
load();
