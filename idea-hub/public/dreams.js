// The order, clues and line drawings come from the original collection.
const windows = [
  {
    id: 'dream-bloom', cover: 'bloom', glow: '#f49879', clue: '轻轻按住那朵花，等一座城醒来。',
    mark: '<path d="M26 27Q12 26 8 12Q23 9 28 24Q17 5 30 3Q36 9 30 22Q38 7 48 12Q48 24 32 26Q41 23 43 32Q34 38 29 27Q25 38 15 33Q12 26 26 27ZM29 27Q28 37 22 43M25 39Q13 42 7 34Q19 34 25 39M28 35Q39 40 49 32"/><circle cx="28.8" cy="25.7" r="3.42"/>'
  },
  {
    id: 'dream-cat', cover: 'cat', glow: '#ffb45f', clue: '凌晨两点，跟上那串金色的爪印。',
    mark: '<path d="M10 18Q8 11 12 4Q19 7 22 12Q29 10 34 12Q39 5 45 4Q48 13 46 19Q53 36 30 38Q5 39 10 18 M19 22l2 2m15-2-2 2m-9 4q2 2 5 0 M27.5 29q0 4-4 3m4-3q0 4 4 3M15 27l-12-2m12 5L4 33m36-6 12-2m-12 5 11 3"/>'
  },
  {
    id: 'dream-silk', cover: 'silk', glow: '#67cfc2', clue: '轻轻一提，绣绷里就有了山。',
    mark: '<path d="M5 32Q22 23 34 29L51 10 M12 38Q30 37 37 28Q40 24 46 22L53 23 49 21 52 18Q41 16 36 19C27 12 26 5 26 3Q20 14 31 20Q15 14 13 6Q12 19 28 24Q12 20 6 17Q9 25 20 26M35 29Q40 33 46 31Q35 40 25 37M7 35Q20 29 29 31"/><circle cx="45" cy="20" r=".66"/>'
  },
  {
    id: 'dream-next-bus', cover: 'june', glow: '#ffb36a', clue: '十七路又来了，耳机里还剩半首歌。',
    mark: '<g transform="rotate(-9 29 22)"><rect x="6" y="7" width="44" height="29" rx="3"/><rect x="11" y="12" width="34" height="16" rx="2.5"/><path d="M12 36l4-6h24l4 6 M15 15h26M24 22h8"/><circle cx="19" cy="22" r="3"/><circle cx="37" cy="22" r="3"/><path d="M29 36q-1 6 9 6Q49 41 54 34"/></g>'
  },
  {
    id: 'dream-rooftop', cover: 'whale', glow: '#75c8ff', clue: '雨停了，伞上却有潮声。',
    mark: '<path d="M3 19Q9 10 24 13C34 15 37 22 46 15Q41 10 42 5Q46 7 49 12Q51 8 55 9Q55 14 49 16Q42 29 24 28C13 28 7 24 3 19Z M3 19Q10 22 17 20M22 23Q20 29 29 33Q26 29 27 26 M6 34q6-3 11 0t11 0t11 0t10 0 M11 38q4-2 8 0m15 0q4-2 8 0"/><circle cx="17" cy="19" r=".9"/>'
  },
  {
    id: 'dream-summer', cover: 'summer', glow: '#eeee83', clue: '把扇叶倒着转，暑假就能重来。',
    mark: '<circle cx="28" cy="18.6" r="15.84"/><circle cx="28" cy="18.6" r="3.01"/><path d="M25 17Q13 16 18 10Q25 4 28 15 M31 17Q37 7 40 15Q40 23 31 20 M29 21Q34 32 26 30Q18 27 26 21 M24 34L21 40M32 34L35 40M16 41Q16 39 28 39Q40 39 40 41L41 44H15Z M2 19Q6 17 8 19 M5 25H11 M44 11Q49 10 50 12T56 11 M48 18H53"/>'
  },
];

export function dreamCollection(catalog) {
  const find = id => catalog.find(p => p.id === id && !p.annex && p.available);
  const album = find('six-dreams');
  const stories = windows.map(w => find(w.id));
  // Leave independent entries visible if the complete set is ever withdrawn.
  if (!album || !stories.every(Boolean)) return null;
  return { album, stories };
}

export function setupDreams(hero, { album, stories }) {
  const stage = hero.querySelector('.dream-scene');
  const row = stage.querySelector('.dream-windows');
  const clue = stage.querySelector('.dream-clue span');
  const invitation = clue.textContent;
  const tools = document.querySelector('.dream-tools');
  const original = tools.querySelector('.dream-album');
  const random = hero.querySelector('#random');
  const actions = random.parentElement;
  original.href = album.url;
  original.dataset.id = album.id;
  original.title = album.hint;

  const doors = stories.map((story, i) => {
    const art = windows[i];
    const link = document.createElement('a');
    link.className = 'dream-window';
    link.href = story.url;
    link.dataset.id = story.id;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', '进入' + story.name);
    link.setAttribute('aria-keyshortcuts', String(i + 1));
    link.style.setProperty('--glow', art.glow);
    link.innerHTML = `<span class="dream-frame">
      <img alt="" draggable="false" width="720" height="1152">
      <span class="dream-caption">
        <svg viewBox="0 0 56 44" aria-hidden="true">${art.mark}</svg>
        <span></span>
      </span>
    </span>
    <svg class="dream-glint" aria-hidden="true" viewBox="0 0 24 24"><use href="#dream-star"/></svg>`;
    const title = link.querySelector('.dream-caption span');
    // Keep natural phrase breaks in long titles and on narrow phones.
    const split = { bloom: 6, cat: 3, whale: 5 }[art.cover];
    if (split) {
      const line = document.createElement('span');
      line.textContent = story.name.slice(0, split);
      title.append(line, story.name.slice(split));
    } else {
      title.textContent = story.name;
    }
    const image = link.querySelector('img');
    image.addEventListener('error', () => {
      if (story.preview) image.src = story.preview;
      else image.remove();
    }, { once: true });
    image.src = './projects/six-dreams/art/' + art.cover + '.webp';
    link.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') clue.textContent = art.clue;
    });
    link.addEventListener('focus', () => { clue.textContent = art.clue; });
    link.addEventListener('blur', () => { clue.textContent = invitation; });
    row.append(link);
    return link;
  });

  row.addEventListener('pointerleave', () => {
    const focused = doors.indexOf(document.activeElement);
    clue.textContent = focused < 0 ? invitation : windows[focused].clue;
  });
  // Use the same shortcuts as the collection, without intercepting text input.
  document.addEventListener('keydown', event => {
    if (stage.hidden || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        event.defaultPrevented || event.isComposing || event.repeat ||
        event.target.closest('input, select, textarea, button, [contenteditable]') ||
        stage.getBoundingClientRect().bottom < 0) return;
    if (/^[1-6]$/.test(event.key)) {
      event.preventDefault();
      doors[Number(event.key) - 1].click();
      return;
    }
    const i = doors.indexOf(document.activeElement);
    if (i < 0) return;
    const columns = getComputedStyle(row).gridTemplateColumns.split(' ').length;
    const by = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: -columns, ArrowDown: columns }[event.key];
    if (!by || Math.abs(by) >= doors.length) return;
    event.preventDefault();
    doors[(i + by + doors.length) % doors.length].focus();
  });

  return {
    sync(list, compact) {
      stage.hidden = compact;
      tools.hidden = compact;
      hero.setAttribute('aria-labelledby', compact ? 'summary' : 'dream-title');
      const container = compact ? actions : tools;
      if (random.parentElement !== container) container.prepend(random);
    }
  };
}
