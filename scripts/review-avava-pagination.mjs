import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { chromium } from '@playwright/test';
import { benchmarkRoute } from './inspect-avava-examples.mjs';

const previous = JSON.parse(await readFile(process.argv[2] ?? '.benchmark/gap-controls.json', 'utf8'));
const output = process.argv[3] ?? '.benchmark/gap-pagination.json';
const targets = Object.entries(previous)
  .filter(([url]) => benchmarkRoute(url))
  .map(([url, route]) => [url, (route.controls ?? [])
    .filter(control => control.kind === 'dropdown' && control.status === 'hidden-at-both-widths')])
  .filter(([, list]) => list.length);
const selector = 'main [data-bs-toggle]:is(button,a,input,[role=button]), main details > summary';
const browser = await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });
const context = await browser.newContext({
  viewport: { width: 1440, height: 960 },
  reducedMotion: 'reduce',
  ignoreHTTPSErrors: process.env.BENCHMARK_IGNORE_HTTPS === '1',
});
const page = await context.newPage();
let allowedUrl;
await context.route('**/*', route => {
  const request = route.request();
  if (request.method() !== 'GET' ||
      ['xhr', 'fetch', 'eventsource', 'websocket'].includes(request.resourceType()) ||
      (request.isNavigationRequest() && !request.frame().parentFrame() && request.url() !== allowedUrl)) {
    return route.abort();
  }
  return route.continue();
});

const result = {};
try {
  for (const [url, items] of targets) {
    allowedUrl = url;
    const hits = [];
    result[url] = hits;
    try {
      const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
      if (!response?.ok()) throw new Error(`HTTP ${response?.status() ?? 'sem resposta'}`);
      await page.waitForLoadState('load', { timeout: 1200 }).catch(() => {});
      const remaining = new Map(items.map(item => [item.id, item]));
      const pager = page.getByRole('button', { name: 'Next page', exact: true });
      const next = await pager.count() === 1 ? pager : page.locator('main button[data-list-more]');
      if (await next.count() !== 1) {
        console.log(url.split('/').at(-1) + ': controle de avanço indisponível');
        continue;
      }
      for (let index = 1; index <= 12 && remaining.size; index += 1) {
        for (const [id, item] of remaining) {
          const button = page.locator(selector).nth(Number(id.slice(1)) - 1);
          if (!await button.isVisible()) continue;
          const declarative = await button.evaluate(element =>
            element.dataset.bsToggle === 'dropdown' && !(element.form && element.type === 'submit') &&
            !element.matches(':disabled,[aria-disabled=true],.disabled') &&
            (!element.hasAttribute('href') || element.getAttribute('href').startsWith('#')));
          if (!declarative) continue;
          const before = await button.getAttribute('aria-expanded');
          await button.click({ timeout: 1100 });
          const after = await button.getAttribute('aria-expanded');
          if (before !== after && after === 'true') {
            hits.push({
              id, kind: item.kind, target: item.target, status: 'observed-after-pagination',
              viewport: 1440, page: index, before, after,
            });
            remaining.delete(id);
          }
          await page.keyboard.press('Escape');
        }
        if (!remaining.size || !await next.isVisible() || !await next.isEnabled() ||
            await next.evaluate(element => element.matches('.disabled,[aria-disabled=true]') ||
              Boolean(element.form && element.type === 'submit'))) break;
        await next.click({ timeout: 1100 });
      }
      console.log(`${url.split('/').at(-1)}: ${hits.length}/${items.length} menus verificados pela paginação`);
    } catch (error) {
      console.log(url.split('/').at(-1) + ': ' + error.message.split('\n')[0]);
    }
    await new Promise(resolve => setTimeout(resolve, 500));
  }
} finally {
  await browser.close();
}
await mkdir(dirname(output), { recursive: true });
await writeFile(output, JSON.stringify(result) + '\n');
