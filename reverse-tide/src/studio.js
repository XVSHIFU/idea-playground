(() => {
  'use strict';
  const by = id => document.getElementById(id);
  const { width:W, height:H, count, limit, Experiment } = ReverseTide;
  const stage = by('surface'), canvas = by('scene');
  const ctx = canvas.getContext('2d', { alpha:false, desynchronized:false });
  const negative = by('negative'), scale = by('scale'), time = by('time');
  const lens = by('lens'), point = by('pin'), zoom = by('zoom').getContext('2d');
  const method = by('method'), quiet = by('quiet');
  const main = by('main'), other = by('other'), compare = by('compare');
  const pivot = scale.querySelector('.pivot'), restart = by('startOver');
  const format = new Intl.NumberFormat('en-US');
  const num = n => format.format(n);
  const pad = t => String(t).padStart(3,'0');
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const rasterCache = new WeakMap();
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let experiment, module, mask, imageMask, mismatch = 0, result = 0;
  let state = 'loading', sequence = null, noticeTimer;
  let marked = false, maskChosen = false, lastPin = null;
  const sampleX=966, sampleY=330;
  let focusX = sampleX, focusY = sampleY, selectedRun=null;
  let frameId = 0, previousTime = 0, credit = 0, seekGoal = null;
  let activePointer = null, autoResume = false, preview = null;
  const sample = new Uint8ClampedArray(8*8*4);
  const coarse = matchMedia('(pointer:coarse)');
  quiet.checked = motion.matches;

  function paper() {
    const swatch = document.createElement('canvas');
    swatch.width = swatch.height = 288;
    const brush = swatch.getContext('2d');
    const pixels = brush.createImageData(288,288);
    let seed = 719;
    const rand = () => ((seed = (Math.imul(1664525,seed) + 1013904223) >>> 0) / 4294967296);
    for (let i = 0; i < pixels.data.length; i+=4) {
      const a = rand(), b = rand();
      pixels.data[i] = a < .56 ? 86 : 255;
      pixels.data[i+1] = a < .56 ? 68 : 255;
      pixels.data[i+2] = a < .56 ? 40 : 241;
      pixels.data[i+3] = (a < .56 ? 10 : 66) * b;
    }
    brush.putImageData(pixels,0,0);
    brush.lineWidth = .55;
    for (let i=0; i<580; i++) {
      const x = rand()*288, y = rand()*288, len = 1+rand()*5;
      brush.strokeStyle = rand()>.5 ? '#9c723522' : '#fffff587';
      brush.beginPath(); brush.moveTo(x,y);
      brush.lineTo(x+len*Math.cos(i),y+len*Math.sin(i)); brush.stroke();
    }
    document.documentElement.style.setProperty('--tooth','url("'+swatch.toDataURL()+'")');
  }

  function makeRuler() {
    time.max = limit;
    const marks = document.createDocumentFragment();
    for (let t=0; t<=limit; t++) {
      const tick = document.createElement('i');
      tick.style.left = (100*t/limit)+'%';
      if (!(t%20)) {
        tick.className = 'big';
        const label = document.createElement('span');
        label.textContent = t;
        tick.append(label);
      }
      marks.append(tick);
    }
    by('ticks').append(marks);
  }

  // Initial condition and independent end-of-trip check only. The PNG
  // is 1855 pixels wide. Repeat its final column to close the 8-pixel grid.
  function printBytes() {
    const c = document.createElement('canvas');
    c.width=W; c.height=H;
    const g = c.getContext('2d', { willReadFrequently:true, alpha:false });
    g.drawImage(negative,0,0);
    g.drawImage(negative,W-2,0,1,H,W-1,0,1,H);
    const data = g.getImageData(0,0,W,H).data;
    c.width=c.height=1;
    return data;
  }
  function compile() {
    for (const data of bytecode) {
      const binary = Uint8Array.from(atob(data), ch => ch.charCodeAt(0));
      if (WebAssembly.validate(binary)) return new WebAssembly.Module(binary);
    }
    throw Error('请用支持 WebAssembly 的浏览器打开');
  }
  function raster(bytes) {
    if (!rasterCache.has(bytes)) rasterCache.set(bytes, new ImageData(bytes,W,H));
    return rasterCache.get(bytes);
  }
  function render() {
    preview = null;
    const exp = experiment;
    if (exp.pin && marked && !mask) {
      imageMask = new ImageData(W,H);
      mask = new Uint32Array(imageMask.data.buffer);
    }
    mismatch = exp.delta(marked ? mask : null);
    ctx.putImageData(exp.pin && marked ? imageMask : raster(exp.sea.bytes),0,0);
    const t = exp.time;
    by('now').textContent = pad(t);
    if (seekGoal === null) time.value = t;
    time.setAttribute('aria-valuetext','第 '+t+' 步，共 '+limit+' 步');
    scale.style.setProperty('--at',(100*t/limit)+'%');
    pivot.hidden = !exp.pin;
    if (exp.pin) scale.style.setProperty('--pivot',(100*exp.pin.time/limit)+'%');
  }
  function notice(text, duration=2250) {
    clearTimeout(noticeTimer);
    by('notice').textContent = text;
    by('notice').hidden = false;
    if (duration) noticeTimer = setTimeout(() => by('notice').hidden=true,duration);
  }
  function report(err) {
    console.error(err);
    cancelAnimationFrame(frameId);
    sequence = null;
    state = 'error';
    notice(err.message || '画面载入失败，请重新打开文件。',0);
    by('story').textContent = '暂时无法演算，请重新载入。';
    main.disabled = false;
    main.dataset.action = 'reload';
    main.querySelector('span').textContent = '重新载入';
    other.hidden = compare.hidden = restart.hidden = true;
    time.disabled = true;
  }
  async function init() {
    paper(); makeRuler();
    main.disabled = other.disabled = time.disabled = true;
    await negative.decode();
    if (negative.naturalWidth !== W-1 || negative.naturalHeight !== H)
      throw Error('底稿尺寸不符，请使用完整的《逆潮》文件。');
    module = compile();
    experiment = new Experiment(module,printBytes());
    // An isolated 8×8 excerpt for the explanatory diagram only.
    for (let y=0; y<8; y++) {
      const start = ((304+y)*W+960)*4;
      sample.set(experiment.sea.bytes.subarray(start,start+32),y*32);
    }
    makeExample(false);
    state = 'home';
    main.disabled = other.disabled = time.disabled = false;
    render();
    sync(false);
  }
  function cap(action, text, icon) { return { action, text, icon }; }
  const homeKey = cap('round','原样往返','go');
  const pickKey = cap('pick','改一粒','change');
  const backKey = cap('back','倒推回去','rewind');
  const cureKey = cap('cure','找回这一粒','mend');

  function label(button, value) {
    button.hidden = !value;
    if (!value) return;
    if (button.dataset.action === value.action &&
        button.querySelector('span').textContent === value.text) return;
    button.dataset.action = value.action;
    button.querySelector('span').textContent = value.text;
    button.querySelector('use').setAttribute('href','#'+value.icon);
  }
  function caption(title, info='') {
    if (by('story').textContent !== title) by('story').textContent = title;
    if (by('detail').textContent !== info) by('detail').textContent = info;
  }
  function countLine() {
    const p = experiment.pin;
    if (!p) return;
    const amount = experiment.time === 0 ? result : mismatch;
    const hint = '第 '+p.time+' 步，蓝色值 '+p.before+' → '+p.after+'。';
    caption(num(amount)+' 个像素不同。', (marked
      ? '朱红色标出了不同的像素。'
      : hint) + (!sequence ? '按住画面对照。' : ''));
  }
  function sync(announce=true) {
    const p = experiment.pin, t = experiment.time;
    const picking = state === 'aim';
    stage.classList.toggle('targeting',picking);
    stage.classList.toggle('peekable', !!p && !sequence);
    lens.hidden = point.hidden = !(picking || state==='touch' || state==='rejoin');
    if (!lens.hidden) positionLens();
    restart.hidden = state==='home' || state==='complete' || state==='rescued' || picking;
    compare.hidden = !p || state==='touch' || state==='rejoin';
    compare.querySelector('span').textContent = marked ? '看画面' : '看差异';
    compare.setAttribute('aria-pressed',String(marked));
    let first = homeKey, second = pickKey;
    if (sequence) {
      const { phase, paused } = sequence;
      first = paused ? cap('resume','继续','play') : cap('pause','暂停','pause');
      second = null;
      switch (phase) {
        case 'out':
          caption(paused ? '潮水停在了这里。' : '98,368 粒墨正在交换位置。', paused
            ? '拖动刻度尺，或选一粒墨改变回程。' : '走到第 '+limit+' 步后，自动倒推。');
          second = pickKey;
          break;
        case 'goPick':
          caption('等画散开，再选一个像素。',paused ? '可以直接在这里选点。' : '也可以提前选点，缩短回程。');
          second = cap('pick','现在选点','change');
          break;
        case 'repeat':
          caption('重做第 '+sequence.goal+' 步的实验。','到达选定的时刻后，自动翻转同一位置的一位。');
          break;
        case 'turn':
          caption('鲸鱼还在这幅画里吗？','下一刻，从这里倒推。');
          second = pickKey;
          break;
        case 'back':
          caption(paused ? '倒推已暂停。' : '潮水正沿着来路退回。','每一步，都从眼前这幅画往回算。');
          if (!p) second = pickKey;
          break;
        case 'touch':
          caption('只改了一个像素。','蓝色值从 '+p.before+' 变成 '+p.after+'。');
          break;
        case 'altered':
        case 'find':
          countLine();
          if (phase === 'find') {
            by('detail').textContent = '正在回到第 '+p.time+' 步，寻找那一个像素。';
          }
          break;
        case 'rejoin':
          caption('找到了。只剩一个像素不同。','把蓝色值从 '+p.after+' 改回 '+p.before+'。');
          break;
        case 'mended':
          caption('那一粒已经改回来了。','现在再倒推一次。');
          break;
        case 'homeward':
          caption(paused ? '倒推已暂停。' : '沿着同一条路，再回来一次。','这次，只有刚刚修复的画面在往回走。');
          break;
      }
    } else if (picking) {
      first = cap('confirm','就改这里','change');
      second = cap('cancel','取消','stop');
      caption('点一下画，选一粒墨。',coarse.matches ? '按住拖动放大镜，松手确认。' : '也可用方向键移动，回车确认。');
    } else if (p) {
      first = cureKey;
      second = null;
      countLine();
    } else if (state === 'complete' || state === 'rescued') {
      caption(state==='rescued' ? '鲸鱼回来了。一粒不差。' : '一粒不差。',
        '逐一核对了 '+num(count)+' 个像素，差异为 0。');
      first = pickKey;
      second = cap('round','再往返一次','go');
    } else if (state === 'failure') {
      first = cap('restart','从头开始','reset');
      second = null;
      caption('还有 '+num(result)+' 个像素不同。','这次没有完全复原。');
    } else if (t > 0) {
      first = backKey;
      caption('从这里倒推，还是改一粒再走？','拖动刻度尺，可以继续改变步数。');
    } else {
      caption('只改一个像素，\n海还能回到原样吗？');
    }
    label(main,first); label(other,second);
    if (announce) {
      const text = by('story').textContent + by('detail').textContent;
      by('spoken').textContent = text;
      canvas.setAttribute('aria-label',!p && !t ? '一头座头鲸跃出蓝色海面，远处有朱红的太阳和一艘小帆船。' :
        '第 '+t+' 步。'+text);
    }
  }

  function positionLens() {
    const w = stage.clientWidth, h = stage.clientHeight;
    const x = (focusX+.5) * w / W, y = (focusY+.5) * h / H;
    point.style.left = x+'px'; point.style.top = y+'px';
    const d = lens.offsetWidth, r = d/2, gap=16;
    // Keep the center pixel visible even when the pointer meets a corner.
    const lifted = y > d+gap || y >= h/2;
    const left = (h < d*2+gap*2 && y>h-d-gap && y<d+gap)
      ? (x < w/2 ? x+gap : x-d-gap) : x-r;
    const top = left===x-r ? (lifted ? y-d-gap : y+gap) : y-r;
    lens.style.left = clamp(left,3,w-d-3)+'px';
    lens.style.top = clamp(top,3,h-d-3)+'px';
    const src = experiment.sea.bytes;
    zoom.fillStyle = '#0e3041'; zoom.fillRect(0,0,132,132);
    zoom.imageSmoothingEnabled = false;
    zoom.drawImage(canvas,focusX-5,focusY-5,11,11,0,0,132,132);
    zoom.fillStyle='#f8f3dc44';
    for (let i=1;i<11;i++) {
      zoom.fillRect(i*12,0,1,132);
      zoom.fillRect(0,i*12,132,1);
    }
    const current = src[4*(focusY*W+focusX)+2];
    const blue = state==='touch' ? lastPin.before : current;
    by('blue').textContent = '蓝 '+blue+' → '+(blue^1);
  }
  function setFocus(e) {
    const r = stage.getBoundingClientRect();
    focusX = clamp(Math.floor((e.clientX-r.left)*W/r.width),0,W-1);
    focusY = clamp(Math.floor((e.clientY-r.top)*H/r.height),0,H-1);
    positionLens();
  }
  function pick() {
    if (experiment.pin) return;
    if (!experiment.time) {
      if (sequence && sequence.phase==='goPick') {
        experiment.seek(1); render();
      } else {
        begin('goPick', limit);
        return;
      }
    }
    halt();
    state = 'aim';
    sync();
    if (document.activeElement===other || document.activeElement===time)
      main.focus({ preventScroll:true });
  }
  function confirm() {
    if (state !== 'aim') return;
    experiment.flip(focusX,focusY);
    lastPin = experiment.pin;
    maskChosen = marked = false;
    render();
    begin('touch',experiment.time,quiet.checked ? 500 : 980);
  }
  function toggleMark() {
    if (!experiment.pin) return;
    maskChosen = true;
    marked = !marked;
    render(); sync();
  }
  function startPreview(source) {
    if (preview!==null || sequence || seekGoal!==null || !experiment?.pin) return false;
    preview = source;
    ctx.putImageData(raster(experiment.control.bytes),0,0);
    caption('同一步，没动过的那片海。','松开即可返回。');
    return true;
  }
  function endPreview(source=preview) {
    if (preview===null || source!==preview) return;
    render(); sync(false);
  }
  function cleanResult(repaired=false) {
    // Deliberately check only AFTER the backward computation reaches zero.
    result = experiment.check(printBytes());
    state = result ? 'failure' : repaired ? 'rescued' : 'complete';
    sync();
  }
  function wrongResult() {
    result = experiment.check(printBytes());
    if (mismatch !== result) throw Error('对照画面与底稿不一致，请重新开始。');
    state = 'damaged';
    if (!maskChosen) { marked=false; render(); }
    sync();
  }
  function halt() {
    cancelAnimationFrame(frameId);
    frameId = previousTime = credit = 0;
    seekGoal = null;
    sequence = null;
    autoResume = false;
    activePointer=null;
  }

  function request() {
    if (!frameId && !method.open && !document.hidden) frameId = requestAnimationFrame(frame);
  }
  function begin(phase, goal, wait=0) {
    halt();
    state = phase;
    sequence = { phase, goal, wait, paused:false };
    sync();
    request();
  }
  function settle(phase) {
    sequence = null;
    const pin = experiment.pin;
    switch (phase) {
      case 'out': begin('turn',limit,quiet.checked ? 950 : 840); break;
      case 'turn': begin('back',0); break;
      case 'goPick': pick(); break;
      case 'repeat':
        state='aim';
        confirm();
        break;
      case 'back': cleanResult(); break;
      case 'touch':
        if (!maskChosen) marked = !quiet.checked;
        render();
        begin('altered',0);
        break;
      case 'altered': wrongResult(); break;
      case 'find':
        marked = false;
        focusX = pin.x; focusY = pin.y;
        render();
        begin('rejoin',pin.time,1200);
        break;
      case 'rejoin':
        experiment.undoFlip();
        marked = maskChosen = false;
        render();
        begin('mended',experiment.time,quiet.checked ? 500 : 600);
        break;
      case 'mended': begin('homeward',0); break;
      case 'homeward': cleanResult(true); break;
    }
  }
  function pause(set) {
    if (!sequence) return;
    sequence.paused = set;
    previousTime = 0;
    if (!set) request();
    else { cancelAnimationFrame(frameId); frameId = 0; }
    sync();
  }

  function frame(now) {
    frameId = 0;
    if (method.open || document.hidden) return;
    try {
      if (seekGoal !== null) {
        const goal = seekGoal, d = goal-experiment.time;
        const end = performance.now()+10;
        // Bound synchronous work, even when the pointer jumps a full page.
        if (d) do {
          experiment.seek(experiment.time+Math.sign(d));
        } while (experiment.time!==goal && performance.now()<end);
        if (experiment.time===goal) seekGoal=null;
        if (seekGoal!==null) {
          if (!quiet.checked) render();
          request();
          return;
        }
        manual();
        return;
      }
      if (!sequence || sequence.paused) return;
      const dt = previousTime ? clamp(now-previousTime,0,80) : 0;
      previousTime = now;
      const { phase, goal } = sequence;
      if (sequence.wait>0) {
        sequence.wait -= dt;
        if (sequence.wait>0) { request(); return; }
      }
      const pos = experiment.time, left = goal-pos;
      if (left) {
        const rate = phase==='goPick' || phase==='repeat' || phase==='find' ? 60
          : 14 + 34 * Math.min(pos / 54, 1);
        credit += dt * rate / 1000;
        const steps = quiet.checked ? Math.abs(left) : Math.min(Math.floor(credit),Math.abs(left));
        if (steps > 0) {
          const next = pos + steps*Math.sign(left);
          if (quiet.checked) {
            const end = performance.now()+9;
            do {
              experiment.seek(experiment.time+Math.sign(left));
            } while (experiment.time!==next && performance.now()<end);
          } else {
            experiment.seek(next);
            credit -= steps;
          }
          if (!quiet.checked || experiment.time===goal) {
            render();
            if (experiment.pin && experiment.time!==0) {
              if (phase==='find') by('story').textContent = num(mismatch)+' 个像素不同。';
              else countLine();
            }
          }
        }
        if (experiment.time!==goal) { request(); return; }
      }
      settle(phase);
    } catch (err) { report(err); }
  }
  function manual() {
    halt();
    state = 'manual';
    render();
    if (experiment.time===0) {
      if (experiment.pin) { wrongResult(); return; }
      if (experiment.check(printBytes())!==0) { cleanResult(); return; }
      state='home';
    }
    sync();
  }
  function moveTo(t) {
    const goal = clamp(Math.round(t),0,limit);
    if (sequence || state==='aim') {
      halt();
      state='manual';
      sync(false);
    }
    time.value=goal;
    seekGoal=goal;
    request();
  }
  function flushSeek() {
    if (seekGoal===null) return;
    experiment.seek(seekGoal);
    manual();
  }
  function reset() {
    halt();
    marked = maskChosen = false;
    focusX = sampleX; focusY = sampleY;
    lastPin=null;
    experiment = new Experiment(module,printBytes());
    state='home';
    render(); sync();
  }
  function handle(action) {
    try {
      endPreview();
      if (action==='reload') { window.location.reload(); return; }
      if (!experiment) return;
      flushSeek();
      switch (action) {
        case 'round': begin('out',limit); break;
        case 'back': begin('back',0); break;
        case 'pause': pause(true); break;
        case 'resume': pause(false); break;
        case 'pick': pick(); break;
        case 'cancel': manual(); break;
        case 'confirm': confirm(); break;
        case 'compare': toggleMark(); break;
        case 'restart': reset(); break;
        case 'cure':
          if (experiment.pin) {
            if (!maskChosen) marked=!quiet.checked;
            render();
            begin('find',experiment.pin.time);
          }
          break;
      }
    } catch (err) { report(err); }
  }

  for (const b of [main,other]) {
    b.addEventListener('click',() => {
      flushSeek();
      if (!b.hidden) handle(b.dataset.action);
      if (b.hidden) main.focus({ preventScroll:true });
    });
  }
  compare.addEventListener('click',() => handle('compare'));
  restart.addEventListener('click',() => handle('restart'));
  time.addEventListener('input',() => moveTo(time.valueAsNumber));
  time.addEventListener('pointerdown',() => {
    if (sequence || state==='aim') manual();
  });
  stage.addEventListener('pointerdown',e => {
    if (e.button!==0 || !e.isPrimary) return;
    if (startPreview(e.pointerId)) {
      stage.setPointerCapture(e.pointerId);
      return;
    }
    if (state!=='aim') return;
    activePointer=e.pointerId;
    stage.setPointerCapture(e.pointerId);
    setFocus(e);
  });
  stage.addEventListener('pointermove',e => {
    if (state==='aim' && e.isPrimary && (e.pointerType==='mouse' || activePointer===e.pointerId)) setFocus(e);
  });
  stage.addEventListener('pointerup',e => {
    endPreview(e.pointerId);
    if (state!=='aim' || activePointer!==e.pointerId) return;
    activePointer=null;
    const r=stage.getBoundingClientRect();
    if (e.clientX>=r.left && e.clientX<=r.right && e.clientY>=r.top && e.clientY<=r.bottom) {
      setFocus(e);
      handle('confirm');
    }
  });
  for (const event of ['pointercancel','lostpointercapture']) {
    stage.addEventListener(event,e => {
      if (activePointer===e.pointerId) activePointer=null;
      endPreview(e.pointerId);
    });
  }
  stage.addEventListener('contextmenu',e => {
    if (state==='aim' || preview!==null) e.preventDefault();
  });
  new ResizeObserver(() => { if (!lens.hidden) positionLens(); }).observe(stage);
  window.addEventListener('blur',() => endPreview());
  window.addEventListener('keyup',e => { if (e.code==='KeyC') endPreview('keyboard'); });
  window.addEventListener('keydown',e => {
    if (!experiment || method.open || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    if (e.code==='KeyC' && !e.repeat && startPreview('keyboard')) {
      e.preventDefault(); return;
    }
    if (state==='aim') {
      const amount = e.shiftKey ? 12 : 1;
      switch (e.key) {
        case 'ArrowLeft': focusX = clamp(focusX-amount,0,W-1); break;
        case 'ArrowRight': focusX = clamp(focusX+amount,0,W-1); break;
        case 'ArrowUp': focusY = clamp(focusY-amount,0,H-1); break;
        case 'ArrowDown': focusY = clamp(focusY+amount,0,H-1); break;
        case 'Escape': handle('cancel'); break;
        case 'Enter':
          if (e.target.closest('button') && e.target!==main) return;
          handle('confirm'); break;
        default: return;
      }
      e.preventDefault();
      if (state==='aim') positionLens();
      return;
    }
    if (e.key===' ' && !e.repeat) {
      if (e.target.closest('button') && e.target!==main && e.target.matches(':focus-visible') && !sequence) return;
      e.preventDefault();
      flushSeek(); handle(main.dataset.action);
    }
    if (e.target===time) return;
    if (e.key==='ArrowLeft' || e.key==='ArrowRight') {
      e.preventDefault();
      const step = e.shiftKey ? 10 : 1;
      moveTo((seekGoal ?? experiment.time)+(e.key==='ArrowLeft' ? -step : step));
    }
  });

  function suspend() {
    endPreview();
    if (sequence && !sequence.paused) { pause(true); autoResume=true; }
    if (frameId) { cancelAnimationFrame(frameId); frameId=0; }
  }
  function wake() {
    if (method.open || document.hidden) return;
    if (autoResume) { autoResume=false; pause(false); }
    if (seekGoal!==null) request();
  }
  document.addEventListener('visibilitychange',() => document.hidden ? suspend() : wake());
  const drawChart = notebook(records,count,t => {
    selectedRun=t;
    method.close();
  });
  function openSheet(showLog) {
    const title=showLog?'logTitle':'methodTitle';
    if (!method.open) suspend();
    by('guide').hidden=showLog;
    by('log').hidden=!showLog;
    method.setAttribute('aria-labelledby',title);
    by('close').setAttribute('aria-label',showLog?'关闭实验手记':'关闭原理');
    if (!method.open) method.showModal();
    method.scrollTop = 0;
    if (showLog) drawChart();
    by(title).focus({preventScroll:true});
  }
  for (const id of ['read','openGuide']) by(id).addEventListener('click',() => openSheet(false));
  for (const id of ['stamp','openLog']) by(id).addEventListener('click',() => openSheet(true));
  by('close').addEventListener('click',() => method.close());
  method.addEventListener('close',() => {
    if (selectedRun!==null && experiment) {
      const target=selectedRun;
      selectedRun=null;
      reset();
      begin('repeat',target);
      main.focus({preventScroll:true});
      return;
    }
    wake();
  });
  method.addEventListener('click',e => {
    if (e.target!==method) return;
    const r=method.getBoundingClientRect();
    if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) method.close();
  });
  function makeExample(flipped) {
    const data = sample.slice();
    const chosen = 8+2;
    if (flipped) data[chosen*4+2] ^= 1;
    let total=0;
    for (let p=2; p<data.length; p+=4) total+=data[p];
    const odd=!!(total & 1);
    const diagram=by('diagram');
    diagram.classList.toggle('odd',odd);
    diagram.setAttribute('aria-label',odd ? '四粒墨按逆时针方向换位' : '四粒墨按顺时针方向换位');
    for (const box of diagram.querySelectorAll('.square')) {
      for (let k=0; k<4; k++) {
        const cell=box.children[k] || box.appendChild(document.createElement('canvas'));
        cell.width=cell.height=96;
        const g=cell.getContext('2d');
        for (let j=0; j<16; j++) {
          const x=j%4, y=j>>2;
          const p=(y+4*(k>>1))*8+x+4*(k%2);
          const [r,green,b] = data.subarray(4*p,4*p+3);
          g.fillStyle='rgb('+r+','+green+','+b+')';
          g.fillRect(x*24,y*24,24,24);
          g.strokeStyle=p===chosen?'#ff4719':'#f9e9ce4f';
          g.lineWidth=p===chosen?5:1;
          g.strokeRect(x*24+2,y*24+2,20,20);
        }
      }
    }
    by('exampleSum').textContent='蓝色总和 '+num(total);
    by('exampleText').textContent=odd?'奇数，逆时针':'偶数，顺时针';
    by('demo').textContent=flipped?'改回 '+sample[chosen*4+2]:'把 '+sample[chosen*4+2]+' 改成 '+(sample[chosen*4+2]^1);
    by('demo').setAttribute('aria-pressed',String(flipped));
  }
  by('demo').addEventListener('click',() => makeExample(by('demo').getAttribute('aria-pressed')!=='true'));
  if (motion.addEventListener) motion.addEventListener('change',ev => quiet.checked=ev.matches);

  by('saveImage').addEventListener('click',() => {
    if (!experiment) return;
    endPreview();
    flushSeek();
    const name = '逆潮-第'+pad(experiment.time)+'步'+(experiment.pin ? marked ? '-差异' : '-改一粒' : '')+'.png';
    canvas.toBlob(blob => {
      if (!blob) { notice('存图失败，请再试一次。'); return; }
      const url = URL.createObjectURL(blob), link=document.createElement('a');
      link.href=url; link.download=name;
      document.body.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      notice('已生成「'+name+'」');
    },'image/png');
  });
  init().catch(report);
})();
