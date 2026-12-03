import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { chromium } from '@playwright/test';

const base = 'https://templates-preview.com/dashboard/avava-studioos/bootstrap/';
const sizes = { desktop: [1440, 960], tablet: [768, 1024], mobile: [390, 844] };
const toggleSelector = 'main [data-bs-toggle]:is(button,a,input,[role=button]), main details > summary';
const testedKinds = new Set(['modal', 'offcanvas', 'collapse', 'tab', 'pill', 'dropdown', 'button', 'details']);

export function benchmarkRoute(url) {
  try {
    const parsed = new URL(url);
    return parsed.href.startsWith(base) && /^[a-z0-9-]+\.html$/.test(parsed.pathname.slice(new URL(base).pathname.length))
      && !parsed.search && !parsed.hash;
  } catch {
    return false;
  }
}

export function summarizeStates(checks) {
  const counts = { observed: 0, unchanged: 0, skipped: 0, error: 0 };
  for (const { result } of checks) counts[result] += 1;
  return counts;
}

function inventory() {
  const root = document.querySelector('main') ?? document.body;
  const normalize = value => value?.trim().replace(/\s+/g, ' ').slice(0, 120) ?? '';
  const visible = element => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden';
  const regions = [...root.querySelectorAll('.card')].filter(card =>
    visible(card) && !card.parentElement.closest('.card') && !card.closest('.modal,.offcanvas,[role=dialog]'));
  const groups = regions.map((region, index) => ({
    id: `G${index + 1}`,
    title: normalize(region.querySelector('.card-title,h2,h3,h4,h5,h6')?.textContent),
    region,
  }));
  if (!groups.length) groups.push({ id: 'G1', title: normalize(root.querySelector('h1,h2')?.textContent), region: root });

  const selectors = {
    button: '.btn, button:not(.btn)',
    choice: 'input:is([type=checkbox],[type=radio])',
    input: 'input:not([type=hidden],[type=checkbox],[type=radio],[type=submit]),textarea,select',
    badge: '.badge', alert: '.alert', avatar: '.avatar', progress: '[role=progressbar],.progress',
    table: 'table', chart: '.apexcharts-canvas,canvas', map: '.leaflet-container,.jvm-container',
    accordion: '.accordion-item', details: 'details', tab: '[data-bs-toggle=tab],[data-bs-toggle=pill]',
    carousel: '.carousel', frame: 'iframe', image: 'img', code: 'pre,code',
  };
  function variant(element, kind) {
    const categories = [...element.classList].filter(name =>
      /^(btn|badge|alert|table|avatar|progress|form-control|form-select|form-check|text-bg|bg|rounded)-[\w-]+$/.test(name));
    const flags = ['disabled', 'readonly', 'required', 'checked', 'multiple', 'aria-invalid', 'aria-pressed', 'aria-expanded']
      .flatMap(name => name.startsWith('aria-')
        ? (element.hasAttribute(name) ? [name + '=' + element.getAttribute(name)] : [])
        : (element[name] || element.hasAttribute(name) ? [name] : []));
    const type = (kind === 'input' || kind === 'choice') ? (element.getAttribute('type') ?? element.localName) : '';
    const toggle = element.getAttribute('data-bs-toggle');
    return [type, ...categories, ...flags, toggle && 'toggle=' + toggle].filter(Boolean).join(' ');
  }

  return groups.map(({ id, title, region }) => {
    const samples = Object.entries(selectors).flatMap(([kind, selector]) => {
      const signatures = new Map();
      for (const element of region.querySelectorAll(selector)) {
        if (!visible(element)) continue;
        const signature = variant(element, kind);
        signatures.set(signature, (signatures.get(signature) ?? 0) + 1);
      }
      return [...signatures].map(([signature, count]) => ({ kind, signature, count }));
    });
    return { id, title, samples };
  });
}

function layout() {
  const root = document.querySelector('main') ?? document.body;
  return {
    theme: document.documentElement.dataset.bsTheme ?? null,
    width: innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    mainWidth: Math.round(root.getBoundingClientRect().width),
    tables: [...root.querySelectorAll('table')].filter(node => node.getClientRects().length).length,
    charts: root.querySelectorAll('.apexcharts-canvas,canvas').length,
  };
}

function describeToggle(element) {
  const kind = element.localName === 'summary' ? 'details' : element.dataset.bsToggle;
  const target = element.getAttribute('data-bs-target') ?? element.getAttribute('href') ?? '';
  return { kind, target, blocked: element.matches(':disabled,[aria-disabled=true]') };
}

function toggleState(element, { kind, target }) {
  const targetName = /^#[\w-]+$/.test(target) ? target.slice(1) : null;
  const panel = kind === 'details' ? element.parentElement :
    kind === 'dropdown' ? element.parentElement?.querySelector('.dropdown-menu') :
    (targetName ? document.getElementById(targetName) : null);
  if (kind === 'details') return panel?.open ?? null;
  if (kind === 'button') return element.classList.contains('active');
  if (kind === 'tab' || kind === 'pill') {
    return panel ? element.classList.contains('active') && panel.classList.contains('active') : null;
  }
  if (kind === 'dropdown') return panel ? panel.classList.contains('show') : element.getAttribute('aria-expanded') === 'true';
  return panel ? panel.classList.contains('show') : null;
}

async function auditToggles(page) {
  const results = [];
  for (const [index, element] of (await page.locator(toggleSelector).all()).entries()) {
    const details = await element.evaluate(describeToggle);
    const row = { id: `T${index + 1}`, ...details };
    const externalTarget = details.target && !details.target.startsWith('#');
    if (!testedKinds.has(details.kind) || externalTarget || details.blocked ||
        !await element.isVisible() || await element.evaluate(node => node.form && node.type === 'submit')) {
      results.push({ ...row, result: 'skipped', reason: 'hidden, disabled, external, submit or unsupported' });
      continue;
    }
    let before;
    try {
      before = await element.evaluate(toggleState, details);
      if (before === null || (['tab', 'pill'].includes(details.kind) && before)) {
        results.push({ ...row, result: 'skipped', reason: before === null ? 'no resolved target' : 'already active' });
        continue;
      }
      await element.click({ timeout: 750 });
      let after = before;
      for (let attempt = 0; attempt < 6 && after === before; attempt += 1) {
        await new Promise(resolve => setTimeout(resolve, 65));
        after = await element.evaluate(toggleState, details);
      }
      results.push({ ...row, result: before === after ? 'unchanged' : 'observed', before, after });
      if (after !== before && ['dropdown', 'modal', 'offcanvas'].includes(details.kind)) {
        if (details.kind === 'dropdown') {
          await page.keyboard.press('Escape');
        } else {
          const overlay = page.locator(details.target);
          await page.keyboard.press('Escape');
          await overlay.waitFor({ state: 'hidden', timeout: 350 }).catch(() => {});
          if (await overlay.isVisible()) {
            const dismiss = overlay.locator(`[data-bs-dismiss=${details.kind}]:is(button,a)`).first();
            if (await dismiss.isVisible()) {
              await dismiss.click({ timeout: 850 }).catch(() => {});
              await overlay.waitFor({ state: 'hidden', timeout: 450 }).catch(() => {});
            }
          }
          if (await overlay.isVisible()) {
            await page.reload({ waitUntil: 'load', timeout: 12000 }).catch(() => {});
          }
        }
      }
    } catch (error) {
      results.push({ ...row, result: 'error', reason: error.message.split('\n')[0] });
    }
  }
  return results;
}

async function openTheme(browser, mode) {
  const context = await browser.newContext({
    reducedMotion: 'reduce',
    ignoreHTTPSErrors: process.env.BENCHMARK_IGNORE_HTTPS === '1',
  });
  await context.route('**/*', route => {
    const request = route.request();
    const top = request.isNavigationRequest() && !request.frame().parentFrame();
    if (!['GET', 'HEAD'].includes(request.method()) || (top && request.url() !== base && !benchmarkRoute(request.url()))) {
      return route.abort();
    }
    return route.continue();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(1200);
  await page.goto(base, { waitUntil: 'domcontentloaded', timeout: 18000 });
  if (await page.locator('html').getAttribute('data-bs-theme') !== mode) {
    await page.locator('.theme-btn').click();
    await page.waitForFunction(target => document.documentElement.dataset.bsTheme === target, mode);
  }
  return page;
}

async function inspect(page, url, mode, interactions, screenshotDir) {
  await page.setViewportSize({ width: sizes.desktop[0], height: sizes.desktop[1] });
  const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 18000 });
  if (!response?.ok()) throw new Error(`HTTP ${response?.status() ?? 'sem resposta'}`);
  await page.waitForLoadState('load', { timeout: 1500 }).catch(() => {});
  const groups = await page.evaluate(inventory);
  const layouts = {};
  for (const [name, [width, height]] of Object.entries(sizes)) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    layouts[name] = await page.evaluate(layout);
    if (screenshotDir) {
      const stem = new URL(url).pathname.split('/').at(-1).replace(/\.html$/, '');
      await page.screenshot({
        path: join(screenshotDir, `${stem}-${mode}-${name}.png`), fullPage: true,
        animations: 'disabled', timeout: 6000,
      });
    }
  }
  const verifiedMode = layouts.desktop.theme === mode;
  let checks = [];
  if (interactions && mode === 'dark') {
    await page.setViewportSize({ width: sizes.desktop[0], height: sizes.desktop[1] });
    checks = await auditToggles(page);
  }
  return { verifiedMode, groups, layouts, checks };
}

async function run() {
  const input = JSON.parse(await readFile('docs/benchmark/visual-observations.json', 'utf8'));
  const output = process.env.BENCHMARK_DETAIL_OUTPUT ?? '.benchmark/examples.json';
  const screenshotDir = process.env.BENCHMARK_DETAIL_SCREENSHOTS === '1'
    ? join(dirname(output), 'detail-screenshots')
    : null;
  const state = await readFile(output, 'utf8').then(JSON.parse).catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return {};
  });
  const routeLimit = Number(process.env.BENCHMARK_LIMIT ?? Infinity);
  const focus = process.env.BENCHMARK_ROUTE;
  const routes = Object.keys(input.routes).filter(url =>
    benchmarkRoute(url) && (!focus || url.endsWith('/' + focus)) &&
    (!state[url] || (process.env.BENCHMARK_RETRY_FAILED === '1' && Object.values(state[url]).some(value =>
      value.error || value.checks?.some(check => check.result === 'error')))));
  await mkdir(dirname(output), { recursive: true });
  if (screenshotDir) await mkdir(screenshotDir, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });
  try {
    const pages = await Promise.all(['dark', 'light'].map(mode => openTheme(browser, mode)));
    for (const url of routes.slice(0, routeLimit)) {
      const entries = await Promise.all(['dark', 'light'].map(async (mode, index) => {
        for (let attempt = 0; attempt < 2; attempt += 1) {
          try {
            return [mode, await inspect(pages[index], url, mode, process.env.BENCHMARK_INTERACTIONS !== '0', screenshotDir)];
          } catch (error) {
            if (attempt === 1) return [mode, { error: error.message.split('\n')[0] }];
          }
        }
      }));
      state[url] = Object.fromEntries(entries);
      await writeFile(output + '.tmp', JSON.stringify(state) + '\n');
      await rename(output + '.tmp', output);
      console.log(`${Object.keys(state).length} ${url.split('/').at(-1)} ${entries.map(([mode, item]) =>
        item.error ? `${mode} ${item.error}` : `${mode} ${item.groups.length} group(s), ${item.checks.length} check(s)`).join(' / ')}`);
      await new Promise(resolve => setTimeout(resolve, 600));
    }
  } finally {
    await browser.close();
  }
}

if (process.argv[1]?.endsWith('/inspect-avava-examples.mjs')) await run();
