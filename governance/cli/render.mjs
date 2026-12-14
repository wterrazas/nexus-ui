import { chromium } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import axe from 'axe-core';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import tokens from '../../packages/tokens/index.json' with { type: 'json' };
import limits from '../../release/budgets.json' with { type: 'json' };
import { local, hash } from './source.mjs';

const rgb = hex => 'rgb(' + hex.slice(1).match(/../g).map(pair => parseInt(pair, 16)).join(', ') + ')';

async function visual(page, job, stack) {
  const { theme, width, check } = job;
  const path = theme === 'dark' ? '../../release/baselines/' + stack + '-' + width + '.png' : './light-' + width + '.png';
  const reference = PNG.sync.read(await readFile(new URL(path, import.meta.url)));
  const shot = PNG.sync.read(await page.screenshot({ animations: 'disabled', caret: 'hide', fullPage: true }));
  const ratio = shot.width === reference.width && shot.height === reference.height
    ? pixelmatch(reference.data, shot.data, null, shot.width, shot.height, { threshold: 0.1 }) / (shot.width * shot.height) : 1;
  check('visual', ratio <= limits.maxDiffRatio, 'Diferença ' + ratio + ' · máximo ' + limits.maxDiffRatio, 'document');
}

async function evaluate(page, job, stack) {
  const { theme, width, direction, check } = job;
  const el = selector => page.locator(selector).first();
  const html = el('html');
  // Angular initializes the controls after the document load event.
  if (stack === 'angular') await el('nexus-billing[data-runtime]').waitFor({ state: 'attached' });
  await el('main h1').waitFor();
  if (theme === 'dark') await page.getByRole('button', { name: 'Tema', exact: true }).click();
  if (direction === 'rtl') await page.getByRole('button', { name: 'Direção', exact: true }).click();
  await page.waitForLoadState('networkidle');
  await page.mouse.move(0, 0);
  await page.evaluate(async () => {
    document.activeElement.blur();
    await document.fonts.ready;
  });
  const actualTheme = await html.getAttribute('data-bs-theme');
  const actualDir = await html.getAttribute('dir');
  check('theme', actualTheme === theme, actualTheme === theme ? theme : 'Tema divergente', 'html');
  check('direction', actualDir === direction, actualDir === direction ? direction : 'Direção divergente', 'html');
  const metrics = await page.evaluate(() => {
    const root = document.documentElement;
    const card = document.querySelector('main section');
    const css = getComputedStyle(card || root);
    return {
      width: root.scrollWidth, radius: css.borderRadius, padding: css.padding,
      font: getComputedStyle(document.body).fontFamily.includes('Urbanist Variable') &&
        [...document.fonts].some(face => face.family.includes('Urbanist Variable') && face.status === 'loaded'),
      text: css.color, background: css.backgroundColor,
      values: ['--text', '--surface'].map(name => css.getPropertyValue(name).trim().toLowerCase()),
    };
  });
  const selector = 'main section';
  const official = tokens.themes[theme];
  const matches = metrics.values[0] === official.text && metrics.values[1] === official.surface;
  check('tokens', matches, matches ? 'Compatíveis' : 'Valores divergentes', selector);
  check('surface', metrics.text === rgb(official.text) && metrics.background === rgb(official.surface),
    metrics.text + ' / ' + metrics.background, selector);
  check('radius', metrics.radius === '22px', metrics.radius, selector);
  check('padding', metrics.padding === '20px', metrics.padding, selector);
  check('font', metrics.font, metrics.font ? 'Urbanist Variable' : 'Fonte ausente', 'body');
  check('overflow', metrics.width <= width, metrics.width + ' px', 'html');
  const mounted = await el('main.nexus-feedback [data-nexus-tabs]').isVisible();
  check('markup', mounted, mounted ? 'Visível' : 'Ausente', '[data-nexus-tabs]');
  await visual(page, job, stack);

  await page.addScriptTag({ content: axe.source });
  const violations = [];
  async function audit(state) {
    const result = await page.evaluate(async () => (await window.axe.run({
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    })).violations.map(v => ({ id: v.id, impact: v.impact, count: v.nodes.length })));
    for (const item of result) violations.push({ ...item, state });
  }
  await audit('inicial');
  async function exercise(id, selector, action) {
    let pass = false;
    try { pass = await action(); } catch (error) {
      if (error.name !== 'TimeoutError') throw error;
    }
    check(id, pass, pass ? 'Estado confirmado' : 'Estado esperado ausente', selector);
    return pass;
  }
  const focused = selector => el(selector).evaluate(node => node === document.activeElement);
  const table = await exercise('keyboard', '#bars', async () => {
    await el('#bars').press(direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight');
    return await focused('#rows') && await el('#summary table').isVisible();
  });
  if (table) {
    await audit('tabela');
    await el('#rows').press('Home');
  }
  await exercise('filter', '[data-count="2"]', async () => {
    await el('[data-count="2"]').check();
    return (await el('[data-nexus-filters] [role=status]').innerText()).includes('6 faturas');
  });
  const form = await exercise('form', '[data-nexus-validation]', async () => {
    await el('form [type=submit]').click();
    if (!await focused('[data-validation-summary]')) return false;
    await el('#email').fill('teste@example.invalid');
    return await el('[data-validation-summary]').isHidden();
  });
  const modal = await exercise('dialog', '[data-open-dialog]', async () => {
    await el('[data-open-dialog]').click();
    if (!await el('dialog').isVisible()) return false;
    await audit('diálogo');
    await page.keyboard.press('Escape');
    return await el('dialog').isHidden() && await focused('[data-open-dialog]');
  });
  if ((table && modal && form) || violations.length) {
    check('axe', !violations.length, violations.map(v => v.state + '/' + v.id + ' × ' + v.count).join(', ') || 'Sem violações',
      'document', violations.some(v => ['serious', 'critical'].includes(v.impact)));
  }
}

async function scenario(browser, job, { base, config, root, digests }) {
  const page = await browser.newPage({ viewport: { width: job.width, height: 850 }, reducedMotion: 'reduce',
    locale: 'pt-BR', timezoneId: 'UTC', colorScheme: 'light', serviceWorkers: 'block', acceptDownloads: false });
  const resources = new Set();
  let blocked = false;
  try {
    page.setDefaultTimeout(2000);
    await page.clock.setFixedTime(new Date('2026-12-14T12:00:00Z'));
    page.on('pageerror', () => { blocked = true; });
    await page.context().routeWebSocket('**/*', socket => socket.close());
    await page.context().route('**/*', async route => {
      const request = route.request();
      const url = new URL(request.url());
      try {
        if (url.origin !== base.origin || request.method() !== 'GET') throw new Error();
        if (Object.hasOwn(config.fixtures, url.pathname)) return await route.fulfill({ json: config.fixtures[url.pathname] });
        const file = url.pathname.slice(1) + (url.pathname.endsWith('/') ? 'index.html' : '');
        if (!/^[\w./-]+\.(html|css|js|woff2|png|svg)$/.test(file)) throw new Error();
        if (!Object.hasOwn(digests, file)) throw new Error();
        const bytes = await local(root, file);
        if (base.protocol === 'http:') {
          const auth = process.env.NEXUS_AUDIT_TEST_TOKEN;
          const headers = auth ? { authorization: 'Bearer ' + auth } : {};
          const response = await route.fetch({ headers, maxRedirects: 0, timeout: 4000 });
          if (!response.ok() || !bytes.equals(await response.body())) throw new Error();
        }
        if (Object.hasOwn(digests, file) && hash(bytes) !== digests[file]) throw new Error();
        resources.add(file);
        await route.fulfill({ body: bytes, contentType: ({
          html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', woff2: 'font/woff2',
          png: 'image/png', svg: 'image/svg+xml',
        })[file.split('.').at(-1)] });
      } catch {
        blocked = true;
        await route.abort().catch(() => {});
      }
    });
    await page.goto(base.origin + job.route, { timeout: 10000 });
    await evaluate(page, job, config.stack);
    if (blocked || !resources.has('assets/nexus.min.css') ||
      !resources.has(config.stack === 'html' ? 'assets/nexus.min.js' : 'main.js')) throw new Error();
  } finally {
    await page.context().close();
  }
}

export async function render(options) {
  const browser = await chromium.launch();
  try {
    for (const job of options.jobs) {
      try { await scenario(browser, job, options); }
      catch { options.errors.push([job.route, job.width, job.theme, 'Evidência indisponível ou recurso bloqueado'].join(' ')); }
    }
  } finally {
    await browser.close();
  }
}
