import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import os from 'node:os';
import { mkdtemp, mkdir, writeFile, readFile, rm, unlink, realpath } from 'node:fs/promises';
import { createProject, registerProject } from '../project.mjs';
import { HUB_ASSETS, loadProjects, readJson, validateProjects, exists } from '../catalog.mjs';
import { buildSite } from '../build.mjs';
import { createPreview } from '../preview.mjs';
import { createHub } from '../../idea-hub/server.mjs';

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'idea-playground-test-'));
  t.after(async () => {
    const canonical = await realpath(root);
    if (path.dirname(canonical) !== await realpath(os.tmpdir()) || !path.basename(canonical).startsWith('idea-playground-test-')) throw new Error('Unsafe test cleanup');
    await rm(canonical, { recursive: true, force: true });
  });
  await mkdir(path.join(root, 'idea-hub/public'), { recursive: true });
  await writeFile(path.join(root, 'idea-hub/projects.json'), '[]');
  const samples = {
    'index.html': '<title>Hub</title><a href="./open/test-project">Go</a>',
    'app.js': "fetch('./catalog.json')", 'style.css': 'body{}', 'favicon.svg': '<svg/>'
  };
  for (const name of ['index.html', ...HUB_ASSETS]) {
    await writeFile(path.join(root, 'idea-hub/public', name), samples[name] || '');
  }
  return root;
}

test('initializer creates isolated hidden draft; enabling validates and updates same record', async t => {
  const root = await fixture(t);
  await createProject('test-project', { root, name: '测试 <作品>' });
  let catalog = await loadProjects(root);
  assert.equal(catalog.length, 1); assert.equal(catalog[0].enabled, false);
  assert.match(await readFile(path.join(root, 'test-project/index.html'), 'utf8'), /测试 &lt;作品&gt;/);
  await assert.rejects(createProject('test-project', { root }), /already exists/);
  await assert.rejects(createProject('../outside', { root }), /lowercase/);
  await registerProject('test-project', { root, enable: true });
  catalog = await loadProjects(root); assert.equal(catalog.length, 1); assert.equal(catalog[0].enabled, true);
  await createProject('next-project', { root });
  catalog = await loadProjects(root); assert.notEqual(catalog[0].port, catalog[1].port);
});

test('new projects keep a unique port when the original 100 ports are full', async t => {
  const root = await fixture(t);
  await createProject('test-project', { root });
  const [sample] = await loadProjects(root);
  const catalog = Array.from({ length: 100 }, (_, i) => ({
    ...sample, id: 'item-' + i, directory: '../item-' + i, port: 4300 + i
  }));
  await Promise.all(catalog.map(p => mkdir(path.join(root, p.id))));
  await writeFile(path.join(root, 'idea-hub/projects.json'), JSON.stringify(catalog));
  await createProject('next-project', { root });
  assert.equal((await loadProjects(root)).at(-1).port, 4400);
});

test('build exports only declared assets, rewrites entry, and serves under repository subpath', async t => {
  const root = await fixture(t);
  await createProject('test-project', { root });
  await createProject('draft-project', { root });
  await registerProject('test-project', { root, enable: true });
  await writeFile(path.join(root, 'test-project/private.txt'), 'DO NOT PUBLISH');
  const output = await buildSite(root);
  const catalog = await readJson(path.join(output, 'catalog.json'));
  assert.equal(catalog.length, 1); assert.equal(catalog[0].preview, null);
  assert.equal(await exists(path.join(output, 'projects/test-project/private.txt')), false);
  assert.equal(await exists(path.join(output, 'projects/draft-project/index.html')), false);
  assert.match(await readFile(path.join(output, 'index.html'), 'utf8'), /\.\/projects\/test-project\/index.html/);
  const preview = await createPreview({ port: 0, root: output, base: '/nested-repository/' });
  try {
    assert.equal((await fetch(new URL(catalog[0].url, preview.url))).status, 200);
    assert.equal((await fetch(new URL('style.css', preview.url))).status, 200);
    assert.equal((await fetch(new URL('/style.css', preview.url))).status, 404);
    assert.equal((await fetch(new URL('./%2e%2e%2fpackage.json', preview.url))).status, 404);
  } finally { await preview.close(); }
});

test('catalog rejects path escapes, duplicate ports, and missing declared assets', async t => {
  const root = await fixture(t);
  await createProject('test-project', { root });
  const catalog = await loadProjects(root);
  await assert.rejects(validateProjects([{ ...catalog[0], files: ['../secret.txt'] }], root), /unsafe/);
  await assert.rejects(validateProjects([{ ...catalog[0], directory: '../other' }], root), /directory/);
  await assert.rejects(validateProjects([catalog[0], { ...catalog[0], id: 'second' }], root), /port/);
  await registerProject('test-project', { root, enable: true });
  await unlink(path.join(root, 'test-project/app.js'));
  await assert.rejects(buildSite(root), /missing/);
});

test('serves declared GLB, compressed GLB, EXR and FLAC assets at the project subpath', async t => {
  const root = await fixture(t);
  await createProject('test-project', { root });
  const directory = path.join(root, 'test-project');
  const manifestPath = path.join(directory, 'integration.json');
  const manifest = await readJson(manifestPath);
  const media = { 'scene.glb': 'model/gltf-binary', 'cabin.glb.gz': 'application/gzip', 'sky.exr': 'image/x-exr', 'score.flac': 'audio/flac' };
  for (const name of Object.keys(media)) {
    await writeFile(path.join(directory, name), Buffer.from([0, 128, 255]));
    manifest.files.push(name);
  }
  await writeFile(manifestPath, JSON.stringify(manifest));
  await registerProject('test-project', { root, enable: true });
  const preview = await createPreview({ root: await buildSite(root), port: 0 });
  t.after(preview.close);
  for (const [name, type] of Object.entries(media)) {
    const response = await fetch(new URL('projects/test-project/' + name, preview.url));
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('content-type'), type);
    assert.deepEqual([...new Uint8Array(await response.arrayBuffer())], [0, 128, 255]);
  }
});

test('card downloads expose only listed extras, with matching paths on both servers', async t => {
  const root = await fixture(t);
  await createProject('test-project', { root });
  const directory = path.join(root, 'test-project');
  const manifest = await readJson(path.join(directory, 'integration.json'));
  const extras = ['extras/挑战 1.png', 'extras/模型.ply'];
  const bytes = Buffer.from([0, 128, 255]);
  await mkdir(path.join(directory, 'extras'));
  for (const name of [...extras, 'extras/private.png', '原件.pptx']) {
    await writeFile(path.join(directory, name), bytes);
  }
  manifest.files.push(...extras, '原件.pptx');
  await writeFile(path.join(directory, 'integration.json'), JSON.stringify(manifest));
  const project = await registerProject('test-project', { root, enable: true });
  const hub = await createHub({ port: 0, catalog: [project], baseDirectory: path.join(root, 'idea-hub') });
  t.after(hub.close);
  const preview = await createPreview({ root: await buildSite(root), port: 0 });
  t.after(preview.close);
  for (const base of [hub.url, preview.url]) {
    const [card] = await (await fetch(new URL('catalog.json', base))).json();
    assert.deepEqual(card.attachments, extras);
    const file = name => fetch(new URL('projects/test-project/' + name, base));
    for (const [i, name] of extras.entries()) {
      const response = await file(name);
      assert.equal(response.status, 200);
      assert.equal(response.headers.get('content-type'), ['image/png', 'application/octet-stream'][i]);
      assert.deepEqual(Buffer.from(await response.arrayBuffer()), bytes);
    }
    assert.equal((await file('extras/private.png')).status, 404);
  }
  const slides = await fetch(new URL('projects/test-project/原件.pptx', preview.url));
  assert.equal(slides.headers.get('content-type'), 'application/vnd.openxmlformats-officedocument.presentationml.presentation');
  assert.deepEqual(Buffer.from(await slides.arrayBuffer()), bytes);
});

test('incomplete primary app can publish explicitly declared usable fallback', async t => {
  const root = await fixture(t);
  await createProject('test-project', { root });
  const manifestPath = path.join(root, 'test-project/integration.json');
  const manifest = await readJson(manifestPath);
  manifest.fallback = 'print.html'; manifest.fallbackLabel = '打开纸笔版'; manifest.files.push('print.html');
  await writeFile(manifestPath, JSON.stringify(manifest));
  await writeFile(path.join(root, 'test-project/print.html'), '<title>Print</title>');
  await unlink(path.join(root, 'test-project/app.js'));
  await registerProject('test-project', { root, enable: true });
  const output = await buildSite(root);
  assert.equal((await readJson(path.join(output, 'catalog.json')))[0].url, './projects/test-project/print.html');
});
