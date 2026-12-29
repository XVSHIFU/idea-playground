const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
let playwright;
if (process.env.PLAYWRIGHT_PATH) playwright = require(process.env.PLAYWRIGHT_PATH);
else { try { playwright = require('@playwright/test'); } catch { playwright = require('../protocol-zoo/node_modules/@playwright/test'); } }
const root = path.resolve(__dirname, '..');
(async () => {
  const { createPreview } = await import(pathToFileURL(path.join(__dirname, 'preview.mjs')));
  const preview = await createPreview({ port: 0 });
  const channel = process.env.BROWSER_CHANNEL || (process.platform === 'win32' ? 'msedge' : 'chromium');
  const browser = await playwright.chromium.launch({ headless: true, ...(channel === 'chromium' ? {} : { channel }) });
  const errors = [], checked = new Set();
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
    context.on('page', page => {
      page.on('pageerror', error => errors.push(`${page.url()}: ${error.message}`));
      page.on('response', response => { if (response.status() >= 400 && !response.url().endsWith('/favicon.ico')) errors.push(`${response.status()} ${response.url()}`); });
      page.on('request', request => {
        const url = new URL(request.url());
        if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
        if (url.origin === new URL(preview.url).origin && !url.pathname.startsWith('/idea-playground/') && !url.pathname.endsWith('/favicon.ico')) errors.push(`Root-relative request: ${url.pathname}`);
      });
    });
    const page = await context.newPage();
    await page.goto(preview.url); await page.locator('.project').last().waitFor();
    const catalog = await (await fetch(new URL('catalog.json', preview.url))).json();
    const main = catalog.filter(p => !p.annex);
    const album = main.find(p => p.id === 'living-worlds' && p.available);
    const dreamIds = ['dream-bloom', 'dream-cat', 'dream-silk', 'dream-next-bus', 'dream-rooftop', 'dream-summer'];
    const stories = dreamIds.map(id => main.find(p => p.id === id && p.available));
    const dreams = stories.every(Boolean) && main.find(p => p.id === 'six-dreams' && p.available);
    const films = main.filter(p => p.category === '科幻放映厅');
    const cards = main.filter(p => !films.includes(p) && (!dreams || !stories.includes(p)));
    const ids = cards.map(p => p.id);
    if (films.length) ids.push('cinema');
    const displayed = await page.locator('.project').evaluateAll(list => list.map(p => p.dataset.id));
    assert.deepEqual(displayed.sort(), ids.sort(), 'Each topic replaces its members only in the main grid');
    const visited = () => page.evaluate(() => localStorage.getItem('idea-hub:visited'));
    const downloads = page.locator('.project .downloads a[download]');
    const expected = main.flatMap(p => (p.attachments || []).map(file => './projects/' + p.id + '/' + file));
    const links = await downloads.evaluateAll(items => items.map(a => decodeURI(a.getAttribute('href'))));
    assert.deepEqual(links.sort(), expected.sort());
    for (const href of links) assert.equal((await fetch(new URL(href, preview.url), { method: 'HEAD' })).status, 200, href);
    const sky = () => page.locator('.hero').getAttribute('data-sky');
    const initial = await sky();
    for (let i = 0; i < 3; i++) {
      const before = await sky();
      await page.locator('#sun').click();
      assert.equal(await sky(), { day: 'dusk', dusk: 'night', night: 'day' }[before]);
    }
    assert.equal(await sky(), initial);
    if (dreams) {
      const topic = page.locator('.project[data-id="six-dreams"] > a');
      for (const id of dreamIds) assert.equal(await page.locator('.project[data-id="' + id + '"]').count(), 0);
      assert.equal(await topic.getAttribute('href'), '?room=dreams');
      await page.getByRole('searchbox').fill(stories[1].name);
      assert.equal(await page.locator('.project').count(), 1);
      const before = await visited();
      await topic.click();
      await page.locator('.dream-window').last().waitFor();
      assert.equal(await page.locator('.rooms [aria-current]').getAttribute('data-room'), 'dreams');
      assert.deepEqual(await page.locator('.project h3').allTextContents(), stories.map(p => p.name));
      assert.equal(await page.locator('.dream-album').getAttribute('href'), dreams.url);
      const windows = await page.locator('.dream-window').evaluateAll(all => all.map(a => [a.dataset.id, a.getAttribute('href')]));
      assert.deepEqual(windows, stories.map(p => [p.id, p.url]));
      await page.locator('.dream-frame img').evaluateAll(images => Promise.all(images.map(img => img.decode())));
      assert.equal(await visited(), before, 'Entering the topic must not count as playing a story');
      await page.locator('.rooms [data-room="main"]').click();
      await page.locator('.project').first().waitFor();
    }
    if (album) {
      const { volumes } = album;
      assert.equal(volumes.filter(v => !v.special).length, 10);
      const topic = page.locator('.project[data-id="living-worlds"] > a');
      assert.equal(await page.locator('#worlds-link').getAttribute('href'), '?room=worlds');
      assert.equal(await topic.getAttribute('href'), '?room=worlds');
      await page.getByRole('searchbox').fill(volumes[0].name);
      assert.equal(await page.locator('.project').count(), 1);
      const before = await visited();
      await topic.click();
      const stage = page.locator('.volume');
      const scene = v => stage.locator(`.volume-art[data-id="living-worlds-${v.slug}"] img`).waitFor();
      const url = v => './projects/living-worlds/worlds/' + v.file;
      await scene(volumes[0]);
      assert.equal(await page.locator('.rooms [aria-current]').getAttribute('data-room'), 'worlds');
      assert.deepEqual(await page.locator('.project h3').allTextContents(), volumes.map(v => v.name));
      assert.equal(await page.locator('.album-link').getAttribute('href'), album.url);
      assert.equal(await page.locator('.tour').getAttribute('href'), url(volumes[0]) + '?play=1&tour=1');
      await stage.locator('[data-step="1"]').click();
      await scene(volumes[1]);
      assert.equal(await stage.locator('.watch').getAttribute('href'), url(volumes[1]) + '?play=1');
      assert.equal(await stage.locator('.explore').getAttribute('href'), url(volumes[1]));
      await page.keyboard.press('ArrowLeft');
      await scene(volumes[0]);
      await page.locator('[data-category="特别篇"]').click();
      await scene(volumes.find(v => v.special));
      assert.equal(await page.locator('.project').count(), 1);
      assert.equal(await stage.locator('.explore').isVisible(), false);
      assert.equal(await stage.locator('.volume-switch').isVisible(), false);
      assert.equal(await visited(), before, 'Browsing volumes must not mark a scene as played');
    }
    for (const room of ['annex', 'cinema']) {
      const before = await visited();
      if (room === 'cinema' && films.length) {
        await page.locator('.rooms [data-room="main"]').click();
        const topic = page.locator('.project[data-id="cinema"] > a');
        assert.equal(await topic.getAttribute('href'), '?room=cinema');
        await page.getByRole('searchbox').fill(films[0].name);
        assert.equal(await page.locator('.project').count(), 1);
        await topic.click();
      } else {
        await page.locator('.rooms [data-room="' + room + '"]').click();
      }
      const expected = room === 'annex' ? catalog.filter(p => p.annex) : films;
      await page.locator(expected.length ? '.project' : '#empty').first().waitFor();
      assert.equal(await page.locator('.project').count(), expected.length);
      if (!expected.some(p => p.available && p.preview)) continue;
      const shot = page.locator('.shot.current');
      const viewer = page.locator('#viewer');
      const href = await shot.getAttribute('href');
      await shot.click();
      await viewer.waitFor();
      const launch = viewer.locator(room === 'annex' ? '.open-print' : '.admit');
      assert.equal(await launch.getAttribute('href'), href);
      assert.equal(await launch.getAttribute('target'), '_blank');
      if (room === 'annex') {
        assert.equal(await viewer.locator('.back').getAttribute('aria-hidden'), 'false');
        await viewer.locator('.turn').click();
        assert.equal(await viewer.locator('.front').getAttribute('aria-hidden'), 'false');
        if (await viewer.locator('.draw').isVisible()) {
          await viewer.locator('.draw').click();
          assert.notEqual(await launch.getAttribute('href'), href);
        }
      }
      await page.keyboard.press('Escape');
      await viewer.waitFor({ state: 'hidden' });
      assert.equal(await shot.getAttribute('href'), href);
      assert.equal(await visited(), before, 'Previewing a work must not mark it as played');
    }
    await page.locator('.rooms [data-room="main"]').click();
    await page.locator('.project').first().waitFor();
    await page.getByRole('searchbox').fill('缓存'); assert.equal(await page.locator('.project').count(), cards.filter(p => [p.name,p.description,p.label,p.category,p.line].join(' ').includes('缓存')).length);
    await page.getByRole('searchbox').fill('not-a-project'); assert.equal(await page.locator('#empty').isVisible(), true);
    await page.locator('#clear').click();
    const popupPromise = page.waitForEvent('popup'); await page.locator('#random').click();
    const popup = await popupPromise; await popup.waitForLoadState(); assert.ok(popup.url().includes('/idea-playground/projects/') || ['dreams', 'worlds', 'cinema'].some(room => popup.url() === preview.url + '?room=' + room)); await popup.close();
    const queue = catalog.map(project => new URL(project.url, preview.url).href);
    while (queue.length) {
      const url = queue.shift().split('#')[0]; if (checked.has(url)) continue; checked.add(url);
      const trial = await context.newPage(); await trial.goto(url); await trial.waitForTimeout(180);
      const links = await trial.locator('a[href]').evaluateAll(anchors => anchors.map(a => a.href));
      for (const link of links) {
        const parsed = new URL(link); const clean = parsed.origin + parsed.pathname;
        if (parsed.origin !== new URL(preview.url).origin || !parsed.pathname.startsWith('/idea-playground/')) continue;
        if (parsed.pathname.endsWith('.html') && !checked.has(clean)) queue.push(clean);
        if (/\.(pdf|md|txt|pptx)$/i.test(parsed.pathname)) assert.equal((await fetch(clean, { method: 'HEAD' })).status, 200, clean);
      }
      await trial.close();
    }
    const output = path.join(root, '.impeccable/review/pages'); await fs.mkdir(output, { recursive: true });
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.evaluate(async () => {
        await document.fonts.ready;
        const images = Array.from(document.querySelectorAll('img[src]'));
        // A full-page capture includes cards below the lazy-loading threshold.
        for (const image of images) image.loading = 'eager';
        await Promise.all(images.map(image => image.decode()));
      });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      if (width !== 320) await page.screenshot({ path: path.join(output, `${width}.png`), fullPage: true });
    }
    assert.deepEqual(errors, []);
    const report = { projectCount: catalog.length, pagesChecked: [...checked], errors, widths: [1440, 390, 320] };
    await fs.writeFile(path.join(output, 'verification.json'), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
  } finally { await browser.close(); await preview.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
