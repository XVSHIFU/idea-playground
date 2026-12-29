// A panel links to the next scene in this specific branch of the original deck.
const floors = ['03 晒衣台', '27 露天剧场', '89 天台'];
const skip = get('skip');
const restart = get('restart');
let current = 1, playing = false, timer, deadline, remaining = 0;
function state(text, canSkip, paused) {
  go.querySelector('span').textContent = text;
  go.querySelector('.play').toggleAttribute('hidden', playing || go.disabled);
  go.querySelector('.pause').toggleAttribute('hidden', !playing);
  skip.disabled = !canSkip;
  if (paused) audio.pause();
}
function schedule() {
  deadline = performance.now() + remaining;
  timer = setTimeout(() => show(current + 1), remaining);
}
function show(n) {
  clearTimeout(timer);
  current = n;
  const item = pages[n];
  const choosing = item.targets?.length === 3;
  const caption = /^\d+$/.test(item.caption) ? '电梯正在移动' : item.caption;
  const title = choosing ? '请按一个楼层' : caption;
  get('caption').textContent = title;
  page.alt = title || '89 号电梯';
  page.src = 'pages/' + item.image;
  get('screen').classList.toggle('choosing', choosing);
  choices.replaceChildren();
  restart.disabled = false;
  go.disabled = choosing;
  playing = !!item.ms;
  if (item.sound) cue(item.sound);
  if (choosing) {
    item.targets.forEach((target, i) => {
      const button = document.createElement('button');
      button.className = 'floor';
      button.title = button.ariaLabel = floors[i];
      button.onclick = () => show(target);
      choices.append(button);
    });
    state('请选择楼层', false);
  } else if (item.ms) {
    remaining = item.ms;
    schedule();
    state('暂停', true);
    new Image().src = 'pages/' + pages[n + 1].image;
  } else {
    state('再乘一次', false);
  }
}

restart.onclick = () => show(1);
skip.onclick = () => { if (pages[current].ms) show(current + 1); };
go.onclick = () => {
  if (restart.disabled || pages[current].targets?.length === 1) return show(1);
  if (playing) {
    clearTimeout(timer);
    remaining = Math.max(1, deadline - performance.now());
    playing = false;
    state('继续', true, true);
  } else {
    playing = true;
    if (audio.src && !audio.ended) audio.play().catch(() => {});
    schedule();
    state('暂停', true);
  }
};
page.onclick = () => go.click();
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
  if (event.key === ' ' && event.target.closest('button:focus-visible')) return;
  if (event.key === ' ') go.click();
  else if (event.key === 'ArrowRight') skip.click();
  else if (/^[123]$/.test(event.key) && choices.childElementCount) choices.children[Number(event.key)-1].click();
  else return;
  event.preventDefault();
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) return;
  if (playing) go.click();
  else audio.pause();
});
