import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { benchmarkRoute, summarizeStates } from '../scripts/inspect-avava-examples.mjs';

const base = 'https://templates-preview.com/dashboard/avava-studioos/bootstrap/';

test('a inspeção detalhada aceita somente documentos canônicos conhecidos da edição Bootstrap', () => {
  assert.equal(benchmarkRoute(base + 'about.html'), true);
  for (const invalid of [
    base, base + 'x.html?sample=1', base + 'x.html#demo', base + 'assets/x.html',
    'https://example.com/dashboard/avava-studioos/bootstrap/x.html', 'não é URL',
  ]) assert.equal(benchmarkRoute(invalid), false, invalid);
});

test('estados sem mudança, ignorados e erros permanecem separados dos observados', () => {
  assert.deepEqual(summarizeStates([
    { result: 'observed' }, { result: 'observed' }, { result: 'unchanged' },
    { result: 'skipped' }, { result: 'error' },
  ]), { observed: 2, unchanged: 1, skipped: 1, error: 1 });
});

test('a proposta liga cada entrada do benchmark a um nó e cada atalho a uma página canônica', async () => {
  const { entries, status } = JSON.parse(await readFile('docs/design/catalog-navigation.json', 'utf8'));
  const sourceMenu = (await readFile('docs/benchmark/menu-inventory.csv', 'utf8')).trimEnd().split('\n').slice(1);
  const sourceIds = sourceMenu.map(row => row.match(/^"(AV-M\d+)"/)[1]);
  assert.equal(status, 'proposed');
  assert.deepEqual(entries.map(entry => entry.source), sourceIds);
  const ids = new Set(entries.map(entry => entry.id));
  assert.equal(ids.size, entries.length);
  const pages = entries.filter(entry => entry.type === 'page');
  const urls = new Set(pages.map(entry => entry.route));
  assert.equal(urls.size, pages.length);
  const groups = new Set(entries.filter(entry => entry.type === 'group').map(entry => entry.id));
  for (const entry of entries) {
    assert.ok(entry.label.trim());
    if (entry.parent) assert.ok(groups.has(entry.parent));
    if (entry.type === 'shortcut') assert.ok(urls.has(entry.route));
  }
});

test('a avaliação do protótipo cobre todas as páginas em cada viewport e modo', async () => {
  const { observations, pageErrors } = JSON.parse(await readFile('docs/benchmark/prototype-observations.json', 'utf8'));
  const { checks } = JSON.parse(await readFile('docs/benchmark/prototype-accessibility.json', 'utf8'));
  assert.deepEqual(pageErrors, []);
  assert.equal(checks.length, observations.length * 6);

  const seen = new Set(checks.map(({ route, viewport, theme }) => [route, viewport, theme].join('/')));
  assert.equal(seen.size, checks.length);
  for (const { id, measurements } of observations) {
    for (const viewport of ['desktop', 'tablet', 'mobile']) {
      for (const theme of ['dark', 'light']) {
        assert.equal(measurements[`${viewport}-${theme}`].theme, theme);
        assert.ok(seen.has([id, viewport, theme].join('/')));
      }
    }
  }
});

test('a evidência detalhada preserva o estado e os seis layouts de cada rota medida', async () => {
  const { routes } = JSON.parse(await readFile('docs/benchmark/visual-observations.json', 'utf8'));
  const detail = JSON.parse(await readFile('docs/benchmark/route-detail.json', 'utf8'));
  const summary = JSON.parse(await readFile('docs/benchmark/detail-summary.json', 'utf8'));
  assert.deepEqual(Object.keys(detail), Object.keys(routes));
  let samples = 0;
  for (const route of Object.values(detail)) {
    for (const mode of ['dark', 'light']) {
      assert.ok(route[mode].verifiedMode);
      assert.deepEqual(Object.keys(route[mode].layouts), ['desktop', 'tablet', 'mobile']);
      for (const layout of Object.values(route[mode].layouts)) {
        assert.equal(layout.theme, mode);
        ++samples;
      }
    }
  }
  assert.equal(summary.viewportSamples, samples);
  assert.equal(summary.documentsInBothModesAndAllViewports, Object.keys(detail).length);
  const { checks } = JSON.parse(await readFile('docs/benchmark/scenario-observations.json', 'utf8'));
  assert.equal(summary.specializedScenarios.divergences, checks.filter(check => check.result === 'divergence').length);
});
