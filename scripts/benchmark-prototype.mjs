import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from '@playwright/test';
import axe from 'axe-core';

const reference = process.argv[2];
if (!reference) throw new Error('Uso: npm run benchmark:prototype -- /caminho/nexus-ui-avava.html');

const output = process.env.BENCHMARK_OUTPUT ?? '.benchmark/prototype';
const desktop = { width: 1440, height: 960 };
const mobile = { width: 390, height: 844 };
const viewports = { desktop, tablet: { width: 768, height: 1024 }, mobile };
const markup = await readFile(reference);
await mkdir(output, { recursive: true });

const server = createServer((request, response) => {
  if (request.method === 'GET' && request.url === '/') {
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    response.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; font-src data:; form-action 'none'; base-uri 'none'");
    response.end(markup);
  } else {
    response.writeHead(404).end();
  }
});

await new Promise((resolve, reject) => {
  server.once('error', reject);
  server.listen(0, '127.0.0.1', resolve);
});

let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });
  const url = `http://127.0.0.1:${server.address().port}/`;
  const context = await browser.newContext({ viewport: desktop, permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  await page.addInitScript({ content: axe.source });
  await page.goto(url);
  const groups = await page.locator('#nav .navhead').evaluateAll(buttons => buttons.map(button => button.dataset.group));
  for (const group of groups) {
    const button = page.locator(`#nav [data-group=${JSON.stringify(group)}]`);
    if (await button.getAttribute('aria-expanded') === 'false') await button.click();
  }
  const pages = await page.locator('#nav .navitem').evaluateAll(buttons => buttons.map(button => ({
    id: button.dataset.go,
    label: button.textContent.trim(),
  })));

  async function capture(item, viewport, theme) {
    await page.setViewportSize(viewports[viewport]);
    if (await page.locator('html').getAttribute('data-theme') !== theme) await page.locator('#theme').click();
    const sample = await page.evaluate(() => {
      const selectors = {
        body: 'body', sidebar: '.side', header: '.topbar', heading: 'main h1',
        panel: 'main .panel', button: 'main .btn', field: 'main input', table: 'main table',
      };
      const nodes = {};
      for (const [role, selector] of Object.entries(selectors)) {
        const element = document.querySelector(selector);
        if (!element) continue;
        const metrics = getComputedStyle(element);
        const { width, height } = element.getBoundingClientRect();
        nodes[role] = {
          width, height, color: metrics.color, backgroundColor: metrics.backgroundColor,
          fontFamily: metrics.fontFamily, fontSize: metrics.fontSize, fontWeight: metrics.fontWeight,
          borderRadius: metrics.borderRadius, padding: metrics.padding, lineHeight: metrics.lineHeight,
        };
      }
      return {
        heading: document.querySelector('main h1')?.textContent.trim(),
        theme: document.documentElement.dataset.theme,
        width: innerWidth, documentWidth: document.documentElement.scrollWidth,
        headings: [...document.querySelectorAll('main h2')].map(node => node.textContent.trim()),
        snippets: document.querySelectorAll('main [data-code]').length,
        nodes,
      };
    });
    if (process.env.BENCHMARK_SCREENSHOTS === '1') {
      await page.screenshot({ path: join(output, `${item.id}-${viewport}-${theme}.png`), animations: 'disabled' });
    }
    return sample;
  }

  const observations = [];
  const accessibility = [];
  async function scan() {
    return page.evaluate(async () => {
      const options = { runOnly: { type: 'tag', values: [
        'wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa',
      ] } };
      const result = await window.axe.run(options);
      const summarize = items => items.map(item => ({
        id: item.id,
        impact: item.impact,
        affectedNodes: item.nodes.length,
        exampleTargets: item.nodes.slice(0, 3).map(node => node.target),
      }));
      return { violations: summarize(result.violations), needsReview: summarize(result.incomplete) };
    });
  }
  for (const item of pages) {
    await page.goto(`${url}#${item.id}`);
    const measurements = {};
    for (const viewport of Object.keys(viewports)) {
      for (const theme of ['dark', 'light']) {
        measurements[`${viewport}-${theme}`] = await capture(item, viewport, theme);
        accessibility.push({ route: item.id, viewport, theme, ...await scan() });
      }
    }
    observations.push({ ...item, measurements });
  }

  await page.setViewportSize(desktop);
  await page.goto(`${url}#buttons`);
  await page.keyboard.press('Control+k');
  const searchFocused = await page.locator('#navsearch').evaluate(input => input === document.activeElement);
  await page.locator('#navsearch').fill('Botões');
  const searchResult = await page.locator('#nav .navitem').allTextContents();
  await page.locator('#navsearch').fill('');
  const initialTheme = await page.locator('html').getAttribute('data-theme');
  await page.locator('#theme').click();
  const alternateTheme = await page.locator('html').getAttribute('data-theme');
  await page.reload();
  const restoredTheme = await page.locator('html').getAttribute('data-theme');
  await page.locator('#rtl').click();
  const rtl = await page.locator('html').getAttribute('dir');
  await page.locator('#rtl').click();
  await page.locator('main [data-code]').first().click();
  const modalOpened = await page.locator('#modal').evaluate(dialog => dialog.open);
  await page.locator('#modal [data-action="copy"]').click();
  const snippet = await page.locator('#snippet').textContent();
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  await page.keyboard.press('Escape');
  const modalClosedWithEscape = await page.locator('#modal').evaluate(dialog => !dialog.open);
  await page.setViewportSize(mobile);
  await page.locator('#mobile').click();
  const mobileMenuOpened = await page.locator('body').evaluate(body => body.classList.contains('mobileopen'));
  await page.setViewportSize(desktop);
  await page.goto(`${url}#forms`);
  const form = page.locator('#demoform');
  const formInvalidWhileEmpty = await form.evaluate(el => !el.checkValidity());
  await page.locator('#f1').fill('Pessoa de teste');
  await page.locator('#f2').fill('teste@example.invalid');
  await form.getByRole('button', { name: 'Salvar registro' }).click();
  const formValidAfterFill = await form.evaluate(el => el.checkValidity());

  await page.goto(`${url}#advanced`);
  const visibleRows = page.locator('#rows tr');
  const firstBeforeSort = await visibleRows.first().textContent();
  await page.locator('[data-sort="amount"]').click();
  await page.locator('[data-sort="amount"]').click();
  const firstAfterSort = await visibleRows.first().textContent();
  await page.locator('#query').fill('registro-inexistente');
  const emptyTable = await visibleRows.count() === 1 && await visibleRows.first().locator('td').count() === 1;
  await page.locator('[data-action="clear"]').click();
  const rowsAfterReset = await visibleRows.count();

  await page.goto(`${url}#grouped`);
  const group = page.locator('main details').first();
  await group.locator('summary').click();
  const groupClosed = await group.evaluate(el => !el.open);

  await page.goto(`${url}#editable`);
  const firstValue = page.locator('[data-value]').first();
  await firstValue.fill('1234');
  await page.locator('[data-save]').first().click();
  await page.goto(`${url}#overview`);
  await page.goto(`${url}#editable`);
  const editKeptWhileNavigating = await firstValue.inputValue() === '1234';

  await page.goto(`${url}#lines`);
  const toggle = page.locator('[data-series-toggle]').first();
  const activeSeries = await toggle.getAttribute('aria-pressed');
  await toggle.click();
  const seriesToggled = await toggle.getAttribute('aria-pressed') !== activeSeries;

  const result = {
    observations, pageErrors,
    interactions: {
      searchFocused, searchResult, initialTheme, alternateTheme, restoredTheme, rtl, modalOpened,
      copiedSnippet: snippet?.length > 0 && clipboard === snippet, modalClosedWithEscape, mobileMenuOpened,
      formInvalidWhileEmpty, formValidAfterFill, tableSortChanged: firstBeforeSort !== firstAfterSort,
      emptyTable, rowsAfterReset, groupClosed, editKeptWhileNavigating, seriesToggled,
    },
  };
  await writeFile(join(output, 'observations.json'), JSON.stringify(result, null, 2) + '\n');
  await writeFile(join(output, 'accessibility.json'),
    JSON.stringify({ axeVersion: axe.version, checks: accessibility }, null, 2) + '\n');
  console.log(`${observations.length} rotas internas inspecionadas, ${accessibility.length} varreduras axe, ${pageErrors.length} erros de JavaScript.`);
} finally {
  try {
    await browser?.close();
  } finally {
    server.close();
  }
}
