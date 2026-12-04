import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';

const base = 'https://templates-preview.com/dashboard/avava-studioos/bootstrap/';
const galleries = [
  ['line-icons', 307],
  ['filled-icons', 307],
  ['font-awesome', 354],
];
const browser = await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });

try {
  for (const [name, total] of galleries) {
    const url = base + 'icons-' + name + '.html';
    const context = await browser.newContext({
      ignoreHTTPSErrors: process.env.BENCHMARK_IGNORE_HTTPS === '1',
      permissions: ['clipboard-read', 'clipboard-write'],
    });
    try {
      const page = await context.newPage();
      await context.route('**/*', route => {
        const request = route.request();
        if (request.method() !== 'GET' ||
            (request.isNavigationRequest() && !request.frame().parentFrame() && request.url() !== url)) {
          return route.abort();
        }
        return route.continue();
      });
      await page.goto(url, { waitUntil: 'load', timeout: 30_000 });
      const categories = await page.evaluate(() => {
        const headings = [...document.querySelectorAll('main h2, main h3, main h4, main h5, main h6')]
          .filter(element => / \d+$/.test(element.textContent.trim()));
        const groups = headings.map(heading => {
          const [, label, total] = heading.textContent.trim().match(/^(.*) (\d+)$/);
          return { label, expected: Number(total), actual: 0 };
        });
        for (const icon of document.querySelectorAll('main .iconset-cell[data-copy]')) {
          const category = headings.findLastIndex(heading =>
            heading.compareDocumentPosition(icon) & Node.DOCUMENT_POSITION_FOLLOWING);
          if (category < 0) throw new Error('Ícone sem categoria');
          groups[category].actual++;
        }
        return groups;
      });
      assert.ok(categories.length >= 12);
      for (const group of categories) assert.equal(group.actual, group.expected, group.label);
      const cells = page.locator('main .iconset-cell[data-copy]');
      assert.equal(await cells.count(), total);
      const search = page.locator('main [data-icon-search]');
      await search.fill('house');
      const matches = cells.filter({ visible: true });
      const count = await matches.count();
      assert.ok(count > 0 && count < total);
      const first = matches.first();
      const expected = await first.getAttribute('data-copy');
      assert.ok(expected);
      await first.click();
      assert.equal(await page.evaluate(() => navigator.clipboard.readText()), expected);
      await search.fill('');
      assert.equal(await matches.count(), total);
      console.log(name + ': ' + total + ' identificadores, busca e cópia verificadas.');
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
