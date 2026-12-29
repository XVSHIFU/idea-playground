// Both the gallery and its independent HTML scenes use this reading order.
const volumes = [
  ['jiangnan', '一滴江南', 38, 7, '一滴雨落入瓷盘，乌篷船穿过开满春花的石桥。'],
  ['whale', '鲸落万物生', 42, 7, '鲸骨沉入海底，珊瑚在肋骨之间长成花园。'],
  ['clockwork', '发条之城', 42, 7, '齿轮咬合，环城小火车驶过黄铜钟楼。'],
  ['tree', '树上人间', 60, 9, '橡实破壳，树枝托起木屋，吊桥连起灯火。'],
  ['terraces', '山有千层', 42, 8, '泉水漫过层层梯田，白鹭飞过一山金黄。'],
  ['spring', '开往春天的列车', 60, 9, '回到 1992 年，坐上绿皮火车，穿过桃花与铁桥。'],
  ['changan', '纸上长安', 76, 11, '书页铺开宫阙与街市，待到上元，满城点灯。'],
  ['underground', '雨滴地下城', 82, 13, '沿一滴雨深入土层，看蚁道、水车和发光的菌林。'],
  ['stardust', '星尘造物', 90, 14, '尘埃凝成蓝色星球，城市的灯光亮到太空。'],
  ['island', '会旅行的岛', 112, 16, '灯塔亮起，整座港口悄悄偏离了原来的位置。']
].map(([slug, name, seconds, stages, line], index) => {
  const num = String(index + 1).padStart(2, '0');
  return {
    name, seconds, stages, line, num, slug, chapter: '卷' + '一二三四五六七八九十'[index],
    duration: Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0'),
    file: num + '-' + slug + '.html',
    cover: './art/' + num + '.webp'
  };
});

(() => {
  // The hub's static build and local server need the same volume order and
  // captions as the offline gallery. Do not initialize scene controls in Node.
  if (typeof document === 'undefined') {
    module.exports = volumes;
    return;
  }
  const index = volumes.findIndex(v => location.pathname.endsWith('/' + v.file));
  if (index < 0) return;
  const params = new URLSearchParams(location.search);
  let tour = params.get('tour') === '1';
  const play = tour || params.get('play') === '1';
  const current = volumes[index], next = volumes[index + 1];
  const track = document.getElementById('track');
  const primary = document.getElementById('primary');
  const style = document.createElement('style');
  style.textContent = `
  .hidden #lv-tab,.clean #lv-tab,.hidden #lv-next,.clean #lv-next{display:none}
  #lv-tab,#lv-dialog,#lv-next{
    --paper:#fff3d9;--gold:#ffda94;color:var(--paper);font:14px/1.45 system-ui,sans-serif;letter-spacing:.04em;
    border:1px solid #ffffff36;box-shadow:0 3px 20px #02172827;background:#082530da;
    backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);touch-action:manipulation
  }
  #lv-tab{position:fixed;z-index:5;top:50%;left:max(12px,env(safe-area-inset-left));transform:translateY(-50%);
    padding:9px 8px;display:flex;flex-direction:column;gap:5px;cursor:pointer;border-radius:18px;font-size:12px}
  #lv-tab svg{display:block;width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.5}
  #lv-tab:hover,#lv-dialog a:hover,#lv-dialog button:hover,#lv-next:hover{background:#16404c;color:var(--gold)}
  #lv-dialog{inset:0 auto 0 max(12px,env(safe-area-inset-left));margin:auto 0;padding:14px;
    border-radius:20px;max-height:90vh;max-height:90dvh;overflow:auto;width:min(268px,90vw);
    touch-action:pan-y;overscroll-behavior:contain}
  #lv-dialog::backdrop{background:#04112064}
  #lv-dialog a,#lv-dialog button{display:flex;text-decoration:none;cursor:pointer;font:inherit;
    color:inherit;align-items:center;padding:8px 10px;border-radius:9px;gap:16px;touch-action:pan-y}
  #lv-dialog a[aria-current],#lv-dialog #lv-stop{background:#ffe9b81a;color:var(--gold)}
  #lv-dialog small{font:13px Georgia;color:var(--gold)}
  #lv-dialog span{margin-left:auto;opacity:.8;font-size:12px}
  #lv-dialog div{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ffffff35;
    margin-bottom:6px;padding-bottom:6px;color:var(--gold)}
  #lv-dialog a.lv-special{margin-top:5px;border-top:1px solid #ffffff35;border-radius:0;padding-top:11px;gap:9px;color:#ffedc6}
  #lv-dialog a.lv-special small{font:12px system-ui,sans-serif}
  #lv-dialog #lv-close{font:22px/1 system-ui}
  #lv-dialog #lv-stop{width:100%;margin-top:8px}
  #lv-next{position:fixed;z-index:6;bottom:26%;left:50%;transform:translateX(-50%);padding:10px 18px;
    line-height:1.6;border-radius:28px;cursor:pointer;width:max-content;max-width:95vw}
  @media(max-width:640px),(max-height:500px){#lv-tab{left:max(6px,env(safe-area-inset-left));padding:9px 6px;font-size:11px}}
  `;
  document.head.append(style);
  const tab = document.createElement('button');
  tab.id = 'lv-tab';
  tab.setAttribute('aria-haspopup', 'dialog');
  const dialog = document.createElement('dialog');
  dialog.id = 'lv-dialog';
  dialog.setAttribute('aria-label', '万物生长 · 十卷目录');
  document.body.append(tab,dialog);
  const label = () => {
    tab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>' +
      (tour ? '连播' : '目录');
    tab.title = tour ? '查看目录或退出连播' : '查看目录或返回专题';
  };
  label();
  let resume = false, offer = null, timer = null;
  const playing = () => primary.textContent.trim() === '暂停';
  function cancelAdvance() {
    clearTimeout(timer);
    offer?.remove();
    offer = null;
  }
  function stopTour() {
    tour = false;
    history.replaceState(null, '', current.file);
    cancelAdvance();
    label();
  }
  tab.onclick = () => {
    resume = playing();
    if (resume) primary.click();
    cancelAdvance();
    dialog.innerHTML = `
      <div><a href="../index.html#${current.slug}">← 返回专题首页</a>
      <button id="lv-close" aria-label="关闭目录" autofocus>×</button></div>
      ${volumes.map(v => `<a href="${v.file}${tour ? '?play=1&tour=1' : play ? '?play=1' : ''}" ${v===current ? 'aria-current="page"' : ''}>
        <small>${v.num}</small>${v.name}<span>${v.duration}</span></a>`).join('')}
      <a href="christmas.html" class="lv-special"><small>特别篇</small>今晚，星星坐火车</a>
      ${tour ? '<button id="lv-stop">退出连播，留在本卷</button>' : ''}`;
    dialog.querySelector('[aria-current]').onclick = e => { e.preventDefault(); dialog.close(); };
    dialog.querySelector('#lv-close').onclick = () => dialog.close();
    const stop = dialog.querySelector('#lv-stop');
    if (stop) stop.onclick = () => { stopTour(); dialog.close(); };
    dialog.showModal();
  };
  dialog.addEventListener('close', () => { if (resume && !playing()) primary.click(); });
  dialog.addEventListener('click', e => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    }
  });
  window.addEventListener('keydown', e => {
    if (dialog.open || e.target === tab || e.target === offer) e.stopPropagation();
  }, true);

  // Wait for the native clock to finish, including pauses and speed changes.
  // This also handles the last volume's non-linear timeline.
  function watch() {
    if (!tour) return;
    const atEnd = +track.value >= +track.max && !playing();
    if (atEnd && !dialog.open && !document.hidden) {
      if (!next) { stopTour(); return; }
      if (!offer) {
        offer = document.createElement('button');
        offer.id = 'lv-next';
        offer.textContent = '即将播放《' + next.name + '》 · 留在本卷';
        offer.onclick = stopTour;
        document.body.append(offer);
        timer = setTimeout(() => {
          if (tour && !document.hidden && !dialog.open && +track.value >= +track.max && !playing()) {
            location.replace(next.file + '?play=1&tour=1');
          } else cancelAdvance();
        }, 3500);
      }
    } else if (offer) cancelAdvance();
    setTimeout(watch, 220);
  }
  function start() {
    if (!window.ready) return void requestAnimationFrame(start);
    if (play) document.getElementById('reset').click();
    if (tour) watch();
  }
  start();
})();
