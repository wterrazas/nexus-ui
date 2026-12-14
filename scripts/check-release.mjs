import assert from 'node:assert/strict';
import { cpus, platform } from 'node:os';
import { readFile, writeFile, stat } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve, sep } from 'node:path';
import { chromium, firefox, expect } from '@playwright/test';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';
import axe from 'axe-core';
import pkg from '../package.json' with { type: 'json' };
import limits from '../release/budgets.json' with { type: 'json' };

const update = process.argv.includes('--update');
assert.ok(!update || !process.env.CI, 'A CI não pode alterar as referências.');
const out = resolve('artifacts', pkg.version);
const report = { version: pkg.version, platform: platform(), cpu: cpus()[0].model, sizes: {}, cases: [] };
const failures = [];
function check(actual, max, label) {
  if (!Number.isFinite(actual) || actual > max) failures.push(label + ' = ' + actual + ' > ' + max);
}
for (const [id, file] of Object.entries({
  npm: 'nexus-ui-' + pkg.version + '.tgz', local: 'nexus-ui-' + pkg.version + '-local.tgz',
  'nexus.min.css': 'html/assets/nexus.min.css', 'nexus.min.js': 'html/assets/nexus.min.js',
})) {
  report.sizes[id] = (await stat(resolve(out, file))).size;
  check(report.sizes[id], limits.maxBytes[id], id);
}
for (const [key, path] of Object.entries(pkg.exports)) {
  const module = path.endsWith('.js');
  const name = key.slice(2) + (module ? '.js' : '');
  const source = await readFile(resolve(out, 'html/modules', name));
  assert.ok(source.equals(await readFile(resolve('dist', module ? 'modules' : 'assets', name))), name);
}

async function compare(page, id) {
  const file = 'release/baselines/' + id + '.png';
  const shot = await page.screenshot({ animations: 'disabled', caret: 'hide', fullPage: true });
  if (update) {
    await writeFile(resolve(out, id + '.png'), shot);
    return 0;
  }
  const expected = PNG.sync.read(await readFile(file));
  const actual = PNG.sync.read(shot);
  const { width, height } = expected;
  let ratio = 1;
  if (actual.width === width && actual.height === height) {
    const diff = new PNG({ width, height });
    ratio = pixelmatch(expected.data, actual.data, diff.data, width, height, { threshold: 0.1 }) / (width * height);
    if (ratio > limits.maxDiffRatio) await writeFile(resolve(out, id + '-diff.png'), PNG.sync.write(diff));
  }
  if (ratio > limits.maxDiffRatio) await writeFile(resolve(out, id + '-actual.png'), shot);
  check(ratio, limits.maxDiffRatio, id);
  return ratio;
}

async function exercise(browser, app, width) {
  const portal = app === 'portal';
  const compact = width === 360;
  const root = portal ? resolve('dist') : resolve(out, app);
  const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: 'reduce',
    locale: 'pt-BR', timezoneId: 'UTC', colorScheme: 'light', serviceWorkers: 'block' });
  page.setDefaultTimeout(6000);
  const errors = [];
  const id = app + '-' + width;
  const row = { id, browser: browser.browserType().name(), engine: browser.version(), bytes: 0, actions: {} };
  report.cases.push(row);
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(r.url()); });
  await page.clock.setFixedTime(new Date('2026-12-14T12:00:00Z'));
  await page.route('**/*', async route => {
    const { pathname, origin } = new URL(route.request().url());
    const path = resolve(root, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
    if (origin !== 'https://nexus.invalid' || !path.startsWith(root + sep)) {
      errors.push(origin);
      return route.abort();
    }
    try {
      const { size } = await stat(path);
      row.bytes += size;
      await route.fulfill({ path });
    } catch (error) {
      errors.push(error.message);
      await route.abort();
    }
  });
  const start = performance.now();
  await page.goto('https://nexus.invalid/' + (portal ? 'fluxos/' : ''));
  if (app === 'angular') await expect(page.locator('nexus-billing')).toHaveAttribute('data-runtime', /^21\./);
  const main = page.locator('main');
  await expect(main.locator('h1')).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  row.loadMs = Math.round(performance.now() - start);
  check(row.loadMs, limits.maxLoadMs[app], id + ' carga');
  const button = name => main.getByRole('button', { name, exact: true });
  async function action(name, fn) {
    const before = performance.now();
    await fn();
    const ms = row.actions[name] = Math.round(performance.now() - before);
    check(ms, limits.maxActionMs, id + ' ' + name);
  }
  row.initialBytes = row.bytes;
  await action('tema', async () => {
    if (portal) await page.locator('#quick-theme').click();
    else await button('Tema').click();
    await expect(page.locator('html')).toHaveAttribute('data-bs-theme', portal ? 'light' : 'dark');
  });
  if (compact) {
    if (portal) await page.locator('#quick-direction').click();
    else await button('Direção').click();
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await page.waitForFunction(() => [...document.styleSheets].some(sheet => sheet.href?.includes('bootstrap.rtl')));
  }
  await page.mouse.move(0, 0);
  await page.evaluate(async () => {
    document.activeElement.blur();
    await document.fonts.ready;
    await Promise.all(document.getAnimations().filter(a => a.effect.getTiming().iterations !== Infinity).map(a => a.finished.catch(() => {})));
  });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
  if (row.browser === 'chromium') row.diff = await compare(page, id);
  await page.addScriptTag({ content: axe.source });
  async function audit() {
    const issues = await page.evaluate(async () => (await window.axe.run({
      runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'] },
    })).violations.map(v => [v.id, v.nodes.map(n => n.target)]));
    assert.deepEqual(issues, []);
  }
  await audit();
  if (portal) {
    await action('filtro', async () => {
      await main.getByRole('searchbox').fill('204');
      await expect(main.locator('article')).toHaveCount(1);
    });
    await action('dialogo', async () => {
      await button('Nova solicitação').click();
      await expect(page.getByRole('dialog')).toBeVisible();
    });
  } else {
    const chart = main.getByRole('tab', { name: 'Gráfico' });
    const table = main.getByRole('tab', { name: 'Tabela' });
    await action('tabela', async () => {
      await chart.press(compact ? 'ArrowLeft' : 'ArrowRight');
      await expect(table).toBeFocused();
      await expect(main.getByRole('row', { name: 'Vencidas 2' })).toBeVisible();
    });
    await audit();
    await action('grafico', async () => {
      await table.press('Home');
      await expect(main.getByRole('meter', { name: 'Em aberto' })).toHaveAttribute('value', '4');
    });
    await action('filtro', async () => {
      await main.getByRole('checkbox', { name: 'Vencidas' }).check();
      await expect(main.locator('[data-nexus-filters] [role=status]')).toContainText('6 faturas');
    });
    await button('Validar contato').click();
    await expect(main.locator('[data-validation-summary]')).toBeFocused();
    await main.locator('#email').fill('teste@example.invalid');
    await expect(main.locator('[data-validation-summary]')).toBeHidden();
    await expect(main.locator('#email')).toHaveValue('teste@example.invalid');
    await action('formulario', async () => {
      await main.locator('#email').press('Enter');
      await expect(main.locator('form [role=status]')).toContainText('Contato validado');
    });
    await action('dialogo', async () => {
      await button('Simular envio').click();
      await expect(page.getByRole('dialog')).toBeVisible();
    });
  }
  await audit();
  if (portal) await page.keyboard.press('Escape');
  else {
    await button('Confirmar').click();
    await expect(main.locator('[data-nexus-dialog] [role=status]')).toHaveText('Envio simulado.');
  }
  await expect(page.getByRole('dialog')).toHaveCount(0);
  if (portal) {
    await page.goto('https://nexus.invalid/catalogo/componentes/interface/paginacao-e-caminho/');
    const pages = page.getByRole('navigation', { name: 'Quatro páginas de solicitações' });
    await expect(pages).toBeVisible();
    await action('paginacao', async () => {
      await pages.getByRole('button', { name: 'Próxima' }).press('Enter');
      await expect(pages.getByRole('button', { name: 'Página 2', exact: true })).toHaveAttribute('aria-current', 'page');
    });
    await page.goto('https://nexus.invalid/catalogo/visualizacao/graficos/radar/');
    const chart = page.getByRole('heading', { name: 'Competências contra meta' }).locator('..');
    await expect(chart).toBeVisible();
    await action('grafico', async () => {
      await chart.getByText('Ver dados do gráfico', { exact: true }).press('Enter');
      await expect(chart.getByRole('row', { name: 'Pesquisa 78 85 -7' })).toBeVisible();
    });
  }
  assert.deepEqual(errors, []);
  check(row.initialBytes, limits.maxBytes[app], id + ' bytes');
  console.log(JSON.stringify(row));
  await page.close();
}

try {
  for (const engine of [chromium, firefox]) {
    const browser = await engine.launch();
    try {
      const local = await browser.newPage({ offline: true });
      await local.goto(pathToFileURL(resolve(out, 'html/index.html')).href);
      await local.getByRole('checkbox', { name: 'Vencidas' }).check();
      await expect(local.locator('[data-nexus-filters] [role=status]')).toContainText('6 faturas');
      await local.close();
      for (const app of ['html', 'angular', 'portal']) {
        for (const width of [1280, 360]) await exercise(browser, app, width);
      }
    } finally {
      await browser.close();
    }
  }
  assert.equal(report.cases.length, 12);
  assert.deepEqual(failures, []);
  if (update) {
    for (const { id } of report.cases.filter(c => c.browser === 'chromium')) {
      await writeFile('release/baselines/' + id + '.png', await readFile(resolve(out, id + '.png')));
    }
  }
  report.passed = true;
} finally {
  await writeFile(resolve(out, 'report.json'), JSON.stringify({ ...report, failures }, null, 2) + '\n');
}
