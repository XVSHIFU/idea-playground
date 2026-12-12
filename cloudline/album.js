// Photos are kept apart from the compact journey save. Failed writes stay
// available for downloading until the tab is closed.
export function makeAlbum() {
  const memory = new Map();
  let db;
  function open() {
    if (!db)
      db = new Promise((resolve, reject) => {
        const r = indexedDB.open('cloudline-photos-v2', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('cards', { keyPath: 'id' });
        r.onsuccess = () => resolve(r.result);
        r.onerror = r.onblocked = () => reject(r.error);
      });
    return db;
  }
  async function run(fn, mode = 'readonly') {
    const d = await open();
    return new Promise((resolve, reject) => {
      const t = d.transaction('cards', mode),
        request = fn(t.objectStore('cards'));
      t.oncomplete = () => resolve(request.result);
      t.onabort = () => reject(t.error);
    });
  }
  return {
    async add(card) {
      try {
        await run((s) => s.put(card), 'readwrite');
        return true;
      } catch {
        memory.set(card.id, card);
        return false;
      }
    },
    async remove(id) {
      if (memory.delete(id)) return;
      await run((s) => s.delete(id), 'readwrite');
    },
    async all() {
      let list = [];
      try {
        list = await run((s) => s.getAll());
      } catch {}
      return list
        .concat([...memory.values()])
        .filter((p) => Number.isSafeInteger(p.id) && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p.url))
        .sort((a, b) => b.id - a.id);
    },
  };
}

export function postcard(canvas, st, weather) {
  const paper = document.createElement('canvas'),
    scale = Math.min(1, 1600 / Math.max(canvas.width, canvas.height));
  const width = Math.round(canvas.width * scale),
    height = Math.round(canvas.height * scale);
  const ink = '#164940',
    edge = Math.round(width * 0.017),
    foot = Math.round(width * 0.076);
  paper.width = width + edge * 2;
  paper.height = height + edge + foot;
  const ctx = paper.getContext('2d');
  ctx.fillStyle = '#fff7e4';
  ctx.fillRect(0, 0, paper.width, paper.height);
  ctx.drawImage(canvas, edge, edge, width, height);
  ctx.fillStyle = ink;
  ctx.textBaseline = 'middle';
  const y = height + edge + foot * 0.5;
  ctx.font = '900 ' + width * 0.032 + 'px SeaSong, SimSun, serif';
  ctx.fillText(st.name, edge + width * 0.006, y);
  ctx.textAlign = 'right';
  ctx.font = '600 ' + width * 0.021 + 'px Georgia, sans-serif';
  ctx.fillText(
    'C L O U D L I N E   /   ' + weather + '   ·   ' + new Date().toLocaleDateString('sv-SE'),
    paper.width - edge - width * 0.08,
    y
  );
  ctx.translate(paper.width - edge - width * 0.036, y);
  ctx.rotate(-0.24);
  ctx.strokeStyle = ctx.fillStyle = '#b34e32';
  ctx.lineWidth = width * 0.002;
  for (const r of [0.026, 0.032]) {
    ctx.beginPath();
    ctx.arc(0, 0, width * r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.font = 'bold ' + width * 0.023 + 'px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText(st.code, 0, 0);
  return { url: paper.toDataURL('image/jpeg', 0.935), stamp: st.id, id: Date.now() };
}
