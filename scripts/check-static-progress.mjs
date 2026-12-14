import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import axe from 'axe-core';
import { chromium } from '@playwright/test';

const dist = resolve(process.argv[2] ?? 'dist');
const browser = await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });
try {
  for (const mode of ['static', 'no-js', 'dynamic']) {
    const javaScriptEnabled = mode !== 'no-js';
    const dynamic = mode === 'dynamic';
    const page = await browser.newPage({ javaScriptEnabled, viewport: { width: 320, height: 700 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', async route => {
      const { pathname } = new URL(route.request().url());
      if (!dynamic && pathname.startsWith('/api/')) return route.abort();
      const file = pathname.replace(/^\/andamento\/?$/, dynamic ? '/index.html' : '/andamento/index.html');
      await route.fulfill({ path: resolve(dist, '.' + file) });
    });
    await page.goto('https://nexus.invalid/andamento' + (javaScriptEnabled ? '' : '/'));
    if (dynamic) await page.locator('#progress-overall').waitFor({ timeout: 5000 });
    const bars = await page.locator('main progress').evaluateAll(items =>
      items.map(item => [item.getAttribute('aria-labelledby'), item.value, item.max]));
    assert.ok(bars.length, 'Painel vazio com os JSONs indisponíveis');
    assert.equal(await page.locator('main h1').count(), 1);
    for (const [id, done, total] of [['overall', 11, 19], ['stage-1', 5, 5], ['routes', 132, 132], ['examples', 937, 937], ['variants', 3681, 3681]]) {
      assert.deepEqual(bars.filter(([label]) => label === 'progress-' + id), [['progress-' + id, done, total]]);
    }
    assert.equal(await page.locator('.progress-milestones li').count(), 19);
    assert.equal(await page.locator('main [role=alert]').count(), 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
    if (javaScriptEnabled) {
      assert.ok(await page.locator('#catalog-nav a').count());
      await page.addScriptTag({ content: axe.source });
      const issues = await page.evaluate(async () => (await window.axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      })).violations.map(item => item.id));
      assert.deepEqual(issues, []);
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log('Painel dinâmico e HTML estático sem API validados, inclusive sem JavaScript.');
} finally {
  await browser.close();
}
