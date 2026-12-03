import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const base = new URL('https://templates-preview.com/dashboard/avava-studioos/bootstrap/');
const output = process.env.BENCHMARK_OUTPUT ?? '.benchmark/avava';
const browserExecutable = process.env.BENCHMARK_CHROMIUM;
const startDelay = Number(process.env.BENCHMARK_DELAY_MS ?? 650);
const batchSize = Number(process.env.BENCHMARK_LIMIT ?? Infinity);
const concurrency = Number(process.env.BENCHMARK_CONCURRENCY ?? 1);
const saveScreenshots = process.env.BENCHMARK_SCREENSHOTS === '1';
const desktop = { width: 1440, height: 960 };
const mobile = { width: 390, height: 844 };

export function classifyLink(rawUrl) {
  const url = new URL(rawUrl, base);
  if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return 'outside';
  if (url.pathname !== base.pathname && !url.pathname.endsWith('.html')) return 'other-resource';
  return url.hash ? 'anchor' : 'route';
}

export function routeKey(rawUrl) {
  const url = new URL(rawUrl, base);
  url.hash = '';
  if (url.pathname === base.pathname) url.pathname += 'index.html';
  return url.href;
}

async function waitForFonts(page) {
  await page.evaluate(() => Promise.race([
    document.fonts.ready,
    new Promise(resolve => setTimeout(resolve, 1800)),
  ]));
}

function collectDocument() {
  const normalize = text => text.trim().replace(/\s+/g, ' ');
  const sidebar = document.querySelector('#sidebar');
  const main = document.querySelector('main') ?? document.body;
  const menu = [...(sidebar?.querySelectorAll('a[href], button[aria-controls]') ?? [])].map((el) => {
    const label = el.querySelector('.nav__title,.nav__label')?.textContent ?? el.textContent;
    const item = el.closest('.nav__item');
    const section = el.closest('.nav__section');
    const sectionTitle = section?.querySelector(':scope > .nav__head .nav__title')?.textContent;
    const itemTitle = item?.querySelector(':scope > button .nav__label')?.textContent;
    return {
      label: normalize(label),
      section: sectionTitle ?? '',
      group: itemTitle ?? '',
      href: el instanceof HTMLAnchorElement ? el.href : null,
      controls: el.getAttribute('aria-controls'),
      expanded: el.getAttribute('aria-expanded'),
    };
  });
  const mainLinks = [...document.querySelectorAll('a[href]')].map(el => ({
    href: el.href,
    label: normalize(el.textContent).slice(0, 120),
    area: main.contains(el) ? 'main' : sidebar?.contains(el) ? 'sidebar' : 'other',
  }));
  const headings = [...main.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(el => ({
    tag: el.localName,
    label: normalize(el.textContent).slice(0, 160),
  }));
  const families = {
    buttons: 'button, [role="button"], .btn',
    fields: 'input:not([type=hidden]), select, textarea',
    tables: 'table',
    charts: '.apexcharts-canvas, canvas',
    cards: '.card',
    modals: '.modal, dialog',
    tabs: '[role=tab], [data-bs-toggle=tab]',
    disclosures: '[data-bs-toggle=collapse], details',
    menus: '[data-bs-toggle=dropdown]',
    carousels: '.carousel',
    frames: 'iframe',
    maps: '.leaflet-container, .jvm-container, .jvectormap-container',
  };
  const signals = Object.fromEntries(Object.entries(families).map(([key, selector]) => [
    key, main.querySelectorAll(selector).length,
  ]));
  return { title: document.title, headings, signals, menu, mainLinks };
}

function measureDocument() {
  const properties = [
    'fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'color', 'backgroundColor',
    'borderColor', 'borderWidth', 'borderRadius', 'padding', 'gap', 'boxShadow', 'outlineStyle',
  ];
  const selectors = {
    body: 'body', sidebar: '#sidebar', header: 'header', title: 'main h1, h1',
    section: 'main h2, h2', card: 'main .card, .card', button: 'main .btn, main button, .btn',
    primaryButton: 'main .btn-primary, .btn-primary', field: 'main .form-control, .form-control',
    tableHeader: 'main th, th', tableCell: 'main td, td',
  };
  const nodes = {};
  for (const [role, selector] of Object.entries(selectors)) {
    const found = [...document.querySelectorAll(selector)].find(element => element.getClientRects().length > 0);
    if (!found) continue;
    const style = getComputedStyle(found);
    const rect = found.getBoundingClientRect();
    nodes[role] = {
      tag: found.localName,
      width: Math.round(rect.width * 10) / 10,
      height: Math.round(rect.height * 10) / 10,
      ...Object.fromEntries(properties.map(property => [property, style[property]])),
    };
  }
  const style = getComputedStyle(document.documentElement);
  const variables = Object.fromEntries([
    '--bs-body-bg', '--bs-body-color', '--bs-secondary-color', '--bs-primary',
    '--bs-border-color', '--bs-body-font-family', '--bs-border-radius',
  ].map(name => [name, style.getPropertyValue(name).trim()]));
  return {
    width: innerWidth, height: innerHeight, documentWidth: document.documentElement.scrollWidth,
    theme: document.documentElement.getAttribute('data-bs-theme'),
    direction: document.documentElement.dir, fonts: [...document.fonts].filter(face => face.status === 'loaded').map(face => face.family),
    nodes, variables,
  };
}

async function optionalClick(page, selector) {
  const control = page.locator(selector).first();
  if (!await control.isVisible()) return false;
  try {
    await control.click({ timeout: 1200 });
    return true;
  } catch {
    return false;
  }
}

async function collectMeasurements(page, id) {
  const samples = {};
  async function capture(mode) {
    samples[mode] = await page.evaluate(measureDocument);
    if (saveScreenshots) {
      await page.screenshot({ path: join(output, 'screenshots', `${id}-${mode}.png`), animations: 'disabled', timeout: 5000 }).catch(() => {});
    }
  }
  const originalTheme = await page.locator('html').getAttribute('data-bs-theme');
  const otherTheme = originalTheme === 'dark' ? 'light' : 'dark';
  await capture('desktop');
  const themeAvailable = await optionalClick(page, '.theme-btn');
  if (themeAvailable) {
    await page.waitForFunction(theme => document.documentElement.getAttribute('data-bs-theme') === theme, otherTheme, { timeout: 1200 }).catch(() => {});
    await capture('desktop-after-theme');
  }
  await page.setViewportSize(mobile);
  await capture('mobile');
  if (themeAvailable && await optionalClick(page, '.theme-btn')) {
    await page.waitForFunction(theme => document.documentElement.getAttribute('data-bs-theme') === theme, originalTheme, { timeout: 1200 }).catch(() => {});
    await capture('mobile-after-theme');
  }
  if (!themeAvailable) {
    const standalone = page.url();
    try {
      await page.setViewportSize(desktop);
      await page.goto(base.href, { waitUntil: 'domcontentloaded', timeout: 12000 });
      if (await page.locator('html').getAttribute('data-bs-theme') !== otherTheme) {
        await optionalClick(page, '.theme-btn');
      }
      await page.goto(standalone, { waitUntil: 'domcontentloaded', timeout: 12000 });
      if (await page.locator('html').getAttribute('data-bs-theme') === otherTheme) {
        await waitForFonts(page);
        await capture('desktop-inherited-theme');
        await page.setViewportSize(mobile);
        await capture('mobile-inherited-theme');
      }
    } catch (error) {
      console.warn(`Unable to verify inherited theme for ${standalone}: ${error.message.split('\n')[0]}`);
    }
  }
  return samples;
}

function safeId(url) {
  const page = new URL(url);
  const relative = page.pathname.slice(base.pathname.length);
  const stem = relative.replace(/[^a-z0-9-]/gi, '-').replace(/-html$/, '');
  return page.search ? stem + '-' + createHash('sha256').update(page.search).digest('hex').slice(0, 10) : stem;
}

async function saveCheckpoint(file, state) {
  const temporary = file + '.tmp';
  await writeFile(temporary, JSON.stringify(state, null, 2) + '\n');
  await rename(temporary, file);
}

async function run() {
  await mkdir(output, { recursive: true });
  const checkpoint = join(output, 'checkpoint.json');
  const state = await readFile(checkpoint, 'utf8').then(JSON.parse).catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return { pending: [{ url: routeKey(base), source: null }], visited: [], anchors: {}, resources: {} };
  });
  if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > 2 ||
      !Number.isFinite(startDelay) || startDelay < 500 || !(batchSize > 0)) {
    throw new Error('Use 1 ou 2 navegadores, intervalo mínimo de 500 ms e limite positivo.');
  }
  const retryFailed = process.env.BENCHMARK_RETRY_FAILED === '1';
  const retryThemeless = process.env.BENCHMARK_RETRY_THEMELESS === '1';
  function shouldRetry(entry) {
    return (retryFailed && entry.error) ||
      (retryThemeless && entry.measurements && Object.keys(entry.measurements).length === 2);
  }
  const retries = state.visited.filter(shouldRetry);
  state.pending.push(...retries.map(({ url, source }) => ({ url, source })));
  state.visited = state.visited.filter(entry => !shouldRetry(entry));
  const seen = new Set([...state.pending, ...state.visited].map(entry => entry.url));
  const browser = await chromium.launch({ executablePath: browserExecutable });
  try {
    async function inspect(entry, offset) {
      if (offset) await new Promise(resolve => setTimeout(resolve, startDelay * offset));
      const context = await browser.newContext({
        viewport: desktop,
        ignoreHTTPSErrors: process.env.BENCHMARK_IGNORE_HTTPS === '1',
      });
      await context.route('**/*', async route => {
        const request = route.request();
        const ownDocument = request.isNavigationRequest() && request.frame().parentFrame() === null;
        const documentInScope = request.url().startsWith(base.href);
        if (!['GET', 'HEAD'].includes(request.method()) || (ownDocument && !documentInScope)) {
          await route.abort();
        } else {
          await route.continue();
        }
      });
      const page = await context.newPage();
      const failedAssets = new Set();
      page.on('requestfailed', request => {
        if (['stylesheet', 'script', 'font'].includes(request.resourceType())) failedAssets.add(request.url());
      });
      let observation;
      try {
        const response = await page.goto(entry.url, { waitUntil: 'domcontentloaded', timeout: 23000 });
        const status = response?.status();
        if (status >= 400) throw new Error(`HTTP ${status}`);
        await waitForFonts(page);
        const { menu, mainLinks, ...documentData } = await page.evaluate(collectDocument);
        for (const { href, label, area } of mainLinks) {
          const kind = classifyLink(href);
          if (kind === 'route') {
            const url = routeKey(href);
            if (!seen.has(url)) {
              seen.add(url);
              state.pending.push({ url, source: entry.url });
            }
          } else if (kind === 'anchor') {
            state.anchors[href] ??= { source: entry.url, label, area };
            const url = routeKey(href);
            if (!seen.has(url)) {
              seen.add(url);
              state.pending.push({ url, source: entry.url });
            }
          } else {
            const url = new URL(href);
            if (['http:', 'https:'].includes(url.protocol)) state.resources[href] ??= { source: entry.url, label, kind };
          }
        }
        observation = { ...entry, status, finalUrl: page.url(), ...documentData, failedAssets: [...failedAssets] };
        if (!state.menu?.length && menu.length) state.menu = menu;
        observation.measurements = await collectMeasurements(page, safeId(entry.url));
      } catch (error) {
        observation = { ...entry, error: error.message.split('\n')[0] };
      } finally {
        await context.close();
      }
      return observation;
    }

    for (let count = 0; state.pending.length && count < batchSize;) {
      const entries = state.pending.slice(0, Math.min(concurrency, batchSize - count));
      const observations = await Promise.all(entries.map(inspect));
      state.visited.push(...observations);
      state.pending.splice(0, entries.length);
      count += entries.length;
      await saveCheckpoint(checkpoint, state);
      for (const observation of observations) {
        console.log(`${state.visited.length} inspected, ${state.pending.length} queued: ${observation.url} (${observation.status ?? observation.error})`);
      }
      if (state.pending.length) await new Promise(resolve => setTimeout(resolve, startDelay));
    }
  } finally {
    await browser.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await run();
