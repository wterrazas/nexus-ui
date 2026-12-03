import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { chromium } from '@playwright/test';
import { benchmarkRoute } from './inspect-avava-examples.mjs';

const structures = JSON.parse(await readFile(process.argv[2] ?? '.benchmark/gap-structure.json', 'utf8'));
const output = process.argv[3] ?? '.benchmark/gap-anchor-actions.json';
const links = Object.values(structures).flatMap(route => route.anchors ?? [])
  .filter(anchor => anchor.matches === 1 && !anchor.visible &&
    benchmarkRoute(anchor.source) && benchmarkRoute(anchor.href.split('#')[0]));
const options = {
  viewport: { width: 1440, height: 960 },
  reducedMotion: 'reduce',
  ignoreHTTPSErrors: process.env.BENCHMARK_IGNORE_HTTPS === '1',
};
const browser = await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });
const context = await browser.newContext(options);
let source;
let destination;
await context.route('**/*', route => {
  const request = route.request();
  if (request.method() !== 'GET' ||
      ['xhr', 'fetch', 'eventsource', 'websocket'].includes(request.resourceType()) ||
      (request.isNavigationRequest() && !request.frame().parentFrame() &&
        ![source, destination].includes(request.url()))) return route.abort();
  return route.continue();
});
const page = await context.newPage();
const audit = {};
try {
  for (const anchor of links) {
    source = anchor.source;
    destination = anchor.href.split('#')[0];
    const selector = await page.goto(source, { waitUntil: 'domcontentloaded', timeout: 15000 })
      .then(() => page.evaluate(href => {
        const links = [...document.querySelectorAll('a[href]')];
        return links.findIndex(link => link.href === href && link.getClientRects().length > 0);
      }, anchor.href));
    if (selector === -1) {
      audit[anchor.href] = { status: 'hidden-link-unavailable' };
      continue;
    }
    try {
      await page.locator('a[href]').nth(selector).click({ timeout: 1500 });
      await page.waitForFunction(id => Boolean(document.getElementById(id)?.getClientRects().length),
        anchor.id, { timeout: 1800 });
      audit[anchor.href] = { status: 'revealed-by-link', viewport: 1440 };
    } catch (error) {
      audit[anchor.href] = { status: 'hidden-after-link', reason: error.message.split('\n')[0], viewport: 1440 };
    }
    console.log(anchor.href + ': ' + audit[anchor.href].status);
    await new Promise(resolve => setTimeout(resolve, 500));
  }
} finally {
  await browser.close();
}
await mkdir(dirname(output), { recursive: true });
await writeFile(output, JSON.stringify(audit) + '\n');
