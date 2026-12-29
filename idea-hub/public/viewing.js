// These are previews of existing links. Only the real launch links open a tab.
export function createViewer(reduced) {
  const dialog = document.getElementById('viewer');
  const $ = selector => dialog.querySelector(selector);
  const film = $('.screening'), card = $('.postcard'), studio = $('.star-studio');
  const projection = $('.projection'), album = $('.album'), print = $('.print');
  const admit = $('.admit'), openPrint = $('.open-print');
  // Drawing is the canvas's touch gesture. Keep the next tap available.
  $('canvas').addEventListener('touchmove', e => {
    if (e.cancelable) e.preventDefault();
  }, {passive:false});
  const serial = n => 'NO. ' + String(n).padStart(2, '0');
  let active, pool, photo, stopDrawing, printNumber;
  const ease = 'cubic-bezier(.19,.73,.24,1)';

  function show(panel, focus, title) {
    active = panel;
    for (const el of [film, card, studio]) el.hidden = el !== panel;
    dialog.setAttribute('aria-label', title);
    dialog.showModal();
    dialog.scrollTop = 0;
    focus.focus({preventScroll:true});
  }

  function close() {
    if (!dialog.open) return;
    stopDrawing?.();
    stopDrawing = null;
    dialog.classList.remove('closing');
    for (const animation of active.getAnimations({subtree:true})) animation.cancel();
    dialog.close();
    active = null;
  }

  function dismiss() {
    if (!dialog.open || dialog.classList.contains('closing')) return;
    if (reduced.matches) return close();
    dialog.classList.add('closing');
    active.animate([{opacity:1}, {opacity:0, transform:'translateY(8px) scale(.985)'}],
      {duration:165, easing:'ease-in', fill:'both'}).onfinish = close;
  }
  dialog.addEventListener('cancel', e => { e.preventDefault(); dismiss(); });
  $('.dismiss').onclick = dismiss;
  let outside;
  dialog.onpointerdown = e => { outside = e.target === dialog; };
  dialog.onclick = e => { if (outside && e.target === dialog) dismiss(); };

  function assign(link, p) {
    link.href = p.url;
    link.dataset.id = p.id;
  }

  // Lift the selected frame from the strip, including the physical tilt of the strip.
  function lift(panel, source) {
    if (reduced.matches) return;
    let start = {transform:'translateY(16px) scale(.91)', opacity:0};
    if (source) {
      const a = source.getBoundingClientRect(), b = panel.getBoundingClientRect();
      const dx = a.x + a.width/2 - b.x - b.width/2;
      const dy = a.y + a.height/2 - b.y - b.height/2;
      let angle = 0, magnification = 1;
      for (const el of [source.closest('.axis'), source.closest('.shot')]) {
        if (!el) continue;
        const transform = getComputedStyle(el).transform;
        if (transform === 'none') continue;
        const m = new DOMMatrix(transform);
        angle += Math.atan2(m.b, m.a);
        magnification *= Math.hypot(m.a, m.b);
      }
      const scale = magnification * Math.max(source.offsetWidth / b.width, source.offsetHeight / b.height);
      start = {transform:'translate(' + dx + 'px,' + dy + 'px) rotate(' + angle +
        'rad) scale(' + scale + ')', opacity:0};
      // Crop the opening frame like the strip instead of stretching the image.
      if (panel === projection) {
        const inset = 50 * (1 - magnification * source.offsetHeight / (scale * b.height));
        start.clipPath = 'inset(' + inset + '% 0)';
      }
    }
    const end = {transform:'none',opacity:1};
    if (start.clipPath) end.clipPath = 'inset(0% 0)';
    panel.animate([start, {opacity:1,offset:.2}, end], {duration:395, easing:ease});
  }

  function screen(p, number, source) {
    $('.projection img').alt = p.name;
    $('.projection img').src = p.preview;
    $('.bill h2').textContent = p.name;
    $('.bill p').textContent = p.hint;
    $('.bill .imprint span').textContent = p.label;
    $('.stub .serial').textContent = serial(number);
    assign(admit,p);
    show(film, admit, p.name + ' · 科幻放映厅');
    lift(projection, source);
  }

  function turn(back) {
    card.classList.toggle('turned', back);
    $('.turn span').textContent = back ? '翻到正面' : '翻到背面';
    $('.front').setAttribute('aria-hidden', String(back));
    $('.back').setAttribute('aria-hidden', String(!back));
  }
  $('.turn').onclick = print.onclick = () => turn(!card.classList.contains('turned'));

  function setPhoto(p) {
    photo = p;
    $('.postcard-photo').alt = p.name;
    $('.postcard-photo').src = p.preview;
    $('.front strong').textContent = $('.back h2').textContent = p.name;
    $('.story').textContent = p.description;
    $('.instructions').textContent = p.hint;
    $('.postmark span').textContent = p.label;
    $('.postmark .serial').textContent = serial(printNumber(p));
    assign(openPrint,p);
    dialog.setAttribute('aria-label', p.name + ' · 别馆');
  }

  function inspect(p, list, source, numberOf) {
    printNumber = numberOf;
    pool = list;
    setPhoto(p);
    $('.draw').hidden = pool.length < 2;
    turn(!!source);
    show(card, $('.turn'), p.name + ' · 别馆');
    lift(album, source);
    if (source && !reduced.matches) {
      const crop = source.querySelector('img')?.style;
      if (crop?.transform) {
        const image = $('.postcard-photo');
        image.style.transformOrigin = crop.transformOrigin;
        image.animate([{transform:crop.transform}, {transform:'none'}], {duration:350, easing:'ease-in-out'});
      }
      const flip = print.animate([{ transform:'rotateY(0deg)' },{transform:'rotateY(180deg)'}],
        {duration:480, delay:130, fill:'backwards', easing:'cubic-bezier(.38,.03,.17,1)'});
      // Tapping the photo while it is being picked up takes priority.
      const interrupt = () => flip.cancel();
      dialog.addEventListener('click', interrupt, {once:true});
      flip.onfinish = flip.oncancel = () => dialog.removeEventListener('click', interrupt);
    }
  }
  $('.draw').onclick = () => {
    const choices = pool.filter(p => p !== photo);
    if (!choices.length) return;
    // A new print always lands face up, even when drawn from the back.
    turn(false);
    print.getAnimations({subtree:true}).forEach(a => a.cancel());
    album.getAnimations().forEach(a => a.cancel());
    setPhoto(choices[Math.floor(Math.random() * choices.length)]);
    if (!reduced.matches) album.animate([
      {transform:'translate(10%,-9%) rotate(6deg)', opacity:.12},
      {transform:'translate(-.6%,0) rotate(-.8deg)', opacity:1, offset:.78},
      {transform:'none', opacity:1}
    ], {duration:390, easing:ease});
  };

  function openStudio() {
    const canvas = $('canvas');
    show(studio, canvas, '零号胶片 · 星星画室');
    stopDrawing = drawSky(canvas, $('.clear-sky'));
  }
  return { screen, inspect, close, studio:openStudio };
}

// A tiny, session-free drawing hidden in frame zero. The sky redraws only on
// interaction or resize. Normalized coordinates keep stars put on rotation.
function drawSky(canvas, clear) {
  const ctx = canvas.getContext('2d');
  const points = [], cursor = { x:.5, y:.5 };
  let pointer, width, height, keyboard = false, penDown = false;
  function star(x, y, size, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const theta = i * Math.PI/4;
      const r = i % 2 ? size * .32 : size;
      ctx.lineTo(x + r*Math.cos(theta), y + r*Math.sin(theta) * 1.18);
    }
    ctx.closePath();
    ctx.fill();
  }
  function paint() {
    ctx.clearRect(0,0,width,height);
    for (let i = 1; i <= 310; i++) {
      const x = (i * .618034 % 1) * width, y = (i*i*.15383 % 1) * height;
      if (i % 23 === 0) star(x,y,2.7,'#fff2ae');
      else {
        ctx.fillStyle = i % 3 ? '#b3c7ff88' : '#fffde4d0';
        ctx.fillRect(x,y,1 + i%2,1 + i%2);
      }
    }
    ctx.strokeStyle = '#ffdd8cb5';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (const p of points) {
      if (p.start) ctx.moveTo(p.x * width,p.y * height);
      else ctx.lineTo(p.x * width,p.y * height);
    }
    ctx.stroke();
    for (const p of points) star(p.x * width,p.y * height,p.start ? 9 : 6,'#fff09d');
    if (keyboard) {
      ctx.beginPath();
      ctx.arc(cursor.x * width,cursor.y * height,12,0,Math.PI*2);
      ctx.strokeStyle = 'white';
      ctx.stroke();
    }
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.setTransform(scale,0,0,scale,0,0);
    paint();
  }
  function add(x,y,start) {
    const last = points.at(-1);
    if (!start && last && Math.hypot((last.x-x)*width,(last.y-y)*height) < 32) return;
    points.push({x,y,start});
    if (points.length > 280) points.shift();
    paint();
  }
  function mark(e, start) {
    const b = canvas.getBoundingClientRect();
    const x = (e.clientX - b.left)/b.width, y = (e.clientY-b.top)/b.height;
    if (x >= 0 && x <= 1 && y >= 0 && y <= 1) add(x,y,start);
  }
  canvas.onpointerdown = e => {
    if (e.button || !e.isPrimary) return;
    keyboard = penDown = false;
    canvas.setPointerCapture(pointer = e.pointerId);
    mark(e,true);
  };
  canvas.onpointermove = e => { if (pointer === e.pointerId) mark(e,false); };
  canvas.onlostpointercapture = () => { pointer = undefined; };
  canvas.onkeydown = e => {
    const step = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if (!step && e.key !== ' ') return;
    e.preventDefault();
    keyboard = true;
    if (step) {
      cursor.x = Math.min(.98,Math.max(.02,cursor.x + step[0]*.06));
      cursor.y = Math.min(.98,Math.max(.02,cursor.y + step[1]*.08));
    } else if (!e.repeat) {
      penDown = !penDown;
      if (penDown) add(cursor.x,cursor.y,true);
    }
    if (penDown && step) add(cursor.x,cursor.y,false);
    paint();
  };
  clear.onclick = () => {
    points.length = 0;
    penDown = false;
    paint();
    canvas.focus({preventScroll:true});
  };
  const observer = new ResizeObserver(resize);
  resize();
  observer.observe(canvas);
  return () => {
    observer.disconnect();
    canvas.onpointerdown = canvas.onpointermove = canvas.onlostpointercapture = canvas.onkeydown = clear.onclick = null;
  };
}
