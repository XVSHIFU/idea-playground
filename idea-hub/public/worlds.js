// A volume keeps the same identity in the main gallery and the collection.
const aliases = {
  jiangnan: '一滴江南-烟雨春汀',
  tree: '树上人间-从一颗种子开始',
  christmas: '今晚星星坐火车'
};

export function volumeCards(album) {
  const base = './projects/' + album.id + '/';
  return album.volumes.map(v => {
    const explore = base + 'worlds/' + v.file;
    const action = v.special ? '进入雪镇' : '观看生长';
    return {
      ...v, volume: true, id: album.id + '-' + v.slug, category: '万物生长',
      available: true, color: album.color, label: v.chapter + ' · ' + v.duration,
      description: v.line, keywords: album.name + ' ' + (aliases[v.slug] || ''),
      action, hint: action + ' · ' + v.name, explore,
      url: v.special ? explore : explore + '?play=1',
      preview: base + v.cover.slice(2)
    };
  });
}

export function setupVolumes(hero, album, volumes, reduced) {
  const stage = hero.querySelector('.volume');
  const art = stage.querySelector('.volume-art');
  const caption = stage.querySelector('.volume-caption');
  const watch = stage.querySelector('.watch');
  const explore = stage.querySelector('.explore');
  const controls = stage.querySelector('.volume-switch');
  const tools = document.querySelector('.volume-tools');
  const tour = tools.querySelector('.tour');
  const regular = volumes.filter(v => !v.special);
  const seconds = regular.reduce((sum, v) => sum + v.seconds, 0);

  function linkTo(link, item, href) {
    link.href = href;
    link.dataset.id = item.id;
  }
  linkTo(tools.querySelector('.album-link'), album, album.url);
  linkTo(tour, regular[0], regular[0].url + '&tour=1');
  tour.querySelector('time').textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  tour.querySelector('time').dateTime = 'PT' + seconds + 'S';

  // The contour lines follow the water under the title in the original album.
  for (let i = 0; i < 13; i++) {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    line.setAttribute('d', `M-10 ${5 + i * 3} C140 ${170 - i * 5} 340 ${-50 + i * 7} 615 ${80 - i * 5}`);
    stage.querySelector('.currents').append(line);
  }

  let items = [], selected, request = 0;
  async function show(item) {
    if (selected === item) return;
    selected = item;
    const ticket = ++request;
    const picture = new Image();
    picture.alt = '';
    picture.draggable = false;
    if (item.slug === 'underground') picture.className = 'cutaway';
    picture.src = item.preview;
    try { await picture.decode(); } catch { /* Keep the links usable without the image. */ }
    if (request !== ticket) return;

    // Commit the artwork, title and destinations together, even on fast swipes.
    const previous = art.lastElementChild;
    stage.dataset.scene = item.slug;
    caption.querySelector('span').textContent = item.chapter;
    caption.querySelector('strong').textContent = item.name;
    caption.querySelector('p').textContent = item.line;
    watch.querySelector('span').textContent = item.action;
    watch.querySelector('time').textContent = item.duration;
    watch.querySelector('time').dateTime = 'PT' + item.seconds + 'S';
    explore.hidden = !!item.special;
    linkTo(explore, item, item.explore);
    linkTo(watch, item, item.url);
    linkTo(art, item, item.url);
    art.title = item.action + ' · ' + item.name;
    art.replaceChildren();
    if (picture.naturalWidth) {
      stage.style.setProperty('--painting', 'url("' + item.preview + '")');
      if (previous && !reduced.matches) {
        art.append(previous);
        picture.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' })
          .finished.then(() => previous.remove(), () => previous.remove());
      }
      art.append(picture);
    } else {
      stage.style.removeProperty('--painting');
    }
  }

  function step(by) {
    if (items.length > 1) show(items[(items.indexOf(selected) + by + items.length) % items.length]);
  }
  controls.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button) step(Number(button.dataset.step));
  });
  document.addEventListener('keydown', event => {
    if (stage.hidden || controls.hidden || event.altKey || event.ctrlKey || event.metaKey ||
        event.target.closest('input, select, textarea, [contenteditable]') ||
        !['ArrowLeft', 'ArrowRight'].includes(event.key) || hero.getBoundingClientRect().bottom < 0) return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  });

  // Leave vertical scrolling to the browser. A drag must never launch a scene.
  let start, dragged = false;
  art.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    dragged = false;
    start = { id: event.pointerId, x: event.clientX, y: event.clientY };
    art.setPointerCapture(event.pointerId);
  });
  art.addEventListener('pointerup', event => {
    if (event.pointerId !== start?.id) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    start = null;
    dragged = Math.hypot(dx, dy) > 10;
    if (Math.abs(dx) > Math.max(36, Math.abs(dy))) step(dx < 0 ? 1 : -1);
  });
  art.addEventListener('lostpointercapture', () => { start = null; });
  art.addEventListener('click', event => {
    if (!dragged) return;
    event.preventDefault();
    event.stopPropagation();
    dragged = false;
  });

  return {
    sync(list, compact) {
      stage.hidden = compact || !list.length;
      tools.hidden = compact;
      hero.setAttribute('aria-labelledby', compact ? 'summary' : 'volume-title');
      if (stage.hidden) return;
      items = list;
      controls.hidden = items.length < 2;
      show(items.includes(selected) ? selected : items[0]);
    }
  };
}
