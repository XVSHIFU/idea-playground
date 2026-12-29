// The pot opens the hidden page. Normal page turns pass over it.
let current = 1;
const historyStack = [];
const back = get('back');

function turn(to, reverse = false) {
  if (!pages[to]) return;
  if (to === 1) historyStack.length = 0;
  else if (!reverse) historyStack.push(current);
  current = to;
  const info = pages[to];
  page.src = 'pages/' + info.image;
  page.alt = get('caption').textContent = info.caption;
  back.disabled = !historyStack.length;
  const last = to === pages.length - 1;
  go.querySelector('span').textContent = last ? '再读一次' : to === 1 ? '翻开绘本' : '下一页';
  choices.replaceChildren();
  if (info.targets) {
    const button = document.createElement('button');
    button.className = last ? 'moon' : 'pot';
    button.title = button.ariaLabel = last ? '点月亮回到封面' : '点青花锅，听听小猫怎么说';
    button.onclick = () => turn(info.targets[0]);
    choices.append(button);
  }
  cue(info.sound);
  // Book pages are loaded on demand, one turn ahead.
  if (!last) new Image().src = 'pages/' + pages[following()].image;
}

function following() {
  if (current === pages.length - 1) return 1;
  return current + (pages[current + 1].hidden ? 2 : 1);
}
go.onclick = () => turn(following());
back.onclick = () => { if (historyStack.length) turn(historyStack.pop(), true); };
page.onclick = () => go.click();
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
  if (event.key === ' ' && event.target.closest('button:focus-visible')) return;
  if (event.key === 'ArrowLeft') back.click();
  else if (['ArrowRight', ' '].includes(event.key)) go.click();
  else return;
  event.preventDefault();
});
document.addEventListener('visibilitychange', () => { if (document.hidden) audio.pause(); });
