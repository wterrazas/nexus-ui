import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createAppearance } from 'nexus-ui/appearance';

const key = 'nexus-ui:appearance:v1';

function setup(initial) {
  const attrs = new Map();
  const values = new Map(initial === undefined ? [] : [[key, initial]]);
  const media = new EventTarget();
  media.matches = false;
  const events = new EventTarget();
  const storage = {
    getItem: name => values.get(name) ?? null,
    setItem: (name, value) => values.set(name, value),
    removeItem: name => values.delete(name),
  };
  return { root: { setAttribute: (name, value) => attrs.set(name, value) }, attrs, storage, media, events };
}

test('aplica preferências persistidas e preserva modo e direção independentes', () => {
  const options = setup('{"mode":"dark","direction":"rtl"}');
  const appearance = createAppearance(options);
  assert.deepEqual(appearance.getState(), { mode: 'dark', theme: 'dark', direction: 'rtl' });
  assert.equal(options.attrs.get('data-bs-theme'), 'dark');
  assert.equal(options.attrs.get('dir'), 'rtl');
  appearance.setMode('light');
  assert.equal(appearance.getState().direction, 'rtl');
  appearance.setDirection('ltr');
  assert.deepEqual(JSON.parse(options.storage.getItem(key)), { mode: 'light', direction: 'ltr' });
  appearance.dispose();
});

test('o modo automático acompanha a mídia e o modo explícito preserva a escolha', () => {
  const options = setup();
  const appearance = createAppearance(options);
  const seen = [];
  const stop = appearance.subscribe(state => seen.push(state.theme));
  options.media.matches = true;
  options.media.dispatchEvent(new Event('change'));
  appearance.setMode('light');
  options.media.matches = false;
  options.media.dispatchEvent(new Event('change'));
  assert.deepEqual(seen, ['dark', 'light']);
  stop();
  appearance.setMode('dark');
  assert.deepEqual(seen, ['dark', 'light']);
  appearance.dispose();
});

test('sincroniza preferências compatíveis entre abas e restaura os padrões', () => {
  const options = setup('{"mode":"dark","direction":"invalida"}');
  const appearance = createAppearance({ ...options, defaultDirection: 'rtl' });
  assert.equal(appearance.getState().direction, 'rtl');
  const dispatch = name => options.events.dispatchEvent(Object.assign(new Event('storage'), { key: name }));
  options.storage.setItem(key, '{"mode":"light","direction":"ltr"}');
  dispatch('other');
  assert.equal(appearance.getState().theme, 'dark');
  dispatch(key);
  assert.deepEqual(appearance.getState(), { mode: 'light', theme: 'light', direction: 'ltr' });
  appearance.reset();
  assert.equal(options.storage.getItem(key), null);
  assert.deepEqual(appearance.getState(), { mode: 'system', theme: 'light', direction: 'rtl' });
  appearance.dispose();
  options.storage.setItem(key, '{"mode":"dark","direction":"rtl"}');
  dispatch(key);
  assert.equal(appearance.getState().mode, 'system');
});

test('aceita renderização sem navegador, dados inválidos e armazenamento indisponível', () => {
  const unavailable = () => { throw new Error('indisponível'); };
  const appearance = createAppearance({
    storage: { getItem: unavailable, setItem: unavailable, removeItem: unavailable },
  });
  assert.deepEqual(appearance.getState(), { mode: 'system', theme: 'light', direction: 'ltr' });
  assert.equal(appearance.setMode('dark').theme, 'dark');
  assert.equal(appearance.reset().theme, 'light');
  assert.throws(() => appearance.setMode('outra-paleta'), /inválido/);
  assert.throws(() => appearance.setDirection('vertical'), /inválida/);
  assert.throws(() => createAppearance({ defaultMode: 'inválido' }), /padrão/);
});

test('uma preferência nova usa a outra escolha já persistida por outra aba', () => {
  const options = setup();
  const appearance = createAppearance(options);
  options.storage.setItem(key, '{"direction":"rtl"}');
  appearance.setMode('dark');
  assert.deepEqual(appearance.getState(), { mode: 'dark', theme: 'dark', direction: 'rtl' });
  assert.deepEqual(JSON.parse(options.storage.getItem(key)), { mode: 'dark', direction: 'rtl' });
  appearance.dispose();
});
