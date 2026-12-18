'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { buildMenuTemplate } = require('../src/main/menu.js');
const { translate } = require('../src/shared/i18n.js');
const { PreviewHost } = require('../src/renderer/preview-host.js');

test('Menu Fichier : copie du nom, active seulement si le document a un fichier', () => {
  const calls = [];
  const actions = new Proxy({}, { get: (_o, name) => () => calls.push(name) });
  for (const [hasFile, lang] of [[true, 'fr'], [false, 'en']]) {
    const t = (k, p) => translate(lang, k, p);
    const view = { editorVisible: true, previewVisible: true, toolbarVisible: true };
    const file = buildMenuTemplate({ t, recent: [], hasFile, view, actions })[0].submenu;
    const items = ['menu.copyName', 'menu.copyPath'].map((k) => file.find((i) => i.label === t(k)));
    assert.deepEqual(items.map((i) => i.enabled), [hasFile, hasFile]);
    items.forEach((i) => i.click());
  }
  assert.deepEqual(calls, ['copyFileName', 'copyFilePath', 'copyFileName', 'copyFilePath']);
});

test('Aperçu : la molette règle le zoom par pas de 10 %, borné, et survit au rechargement', (t) => {
  let onMessage;
  global.window = { addEventListener: (_type, fn) => { onMessage = fn; } };
  t.after(() => delete global.window);
  t.mock.timers.enable({ apis: ['setInterval'] });
  const sent = [];
  const iframe = { contentWindow: { postMessage: (m) => sent.push(m) }, addEventListener: () => {} };
  const host = new PreviewHost(iframe, {});
  const receive = (data) => onMessage({ source: iframe.contentWindow, data });

  receive({ type: 'ready' });
  receive({ type: 'wheel-zoom', dir: 1 });
  assert.deepEqual(sent.at(-1), { type: 'zoom', factor: 1.1 });
  for (let i = 0; i < 40; i++) receive({ type: 'wheel-zoom', dir: 1 });
  assert.equal(host.zoom, 3);
  for (let i = 0; i < 40; i++) receive({ type: 'wheel-zoom', dir: -1 });
  assert.equal(host.zoom, 0.5);

  sent.length = 0;
  receive({ type: 'ready' }); // iframe rechargée
  assert.deepEqual(sent, [{ type: 'zoom', factor: 0.5 }]);
  host.setZoom(1);
  assert.deepEqual(sent.at(-1), { type: 'zoom', factor: 1 });
});
