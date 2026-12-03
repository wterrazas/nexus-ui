import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';
import { benchmarkRoute } from './inspect-avava-examples.mjs';

const toggleSelector = 'main [data-bs-toggle]:is(button,a,input,[role=button]), main details > summary';
const simpleClass = /^\.[\w-]+$/;
const viewports = [{ width: 1440, height: 960 }, { width: 390, height: 844 }];
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

export function anchorDestination(href) {
  const url = new URL(href);
  const id = decodeURIComponent(url.hash.slice(1));
  url.hash = '';
  if (!id || !benchmarkRoute(url.href)) throw new Error('Âncora fora do inventário público: ' + href);
  return { page: url.href, id };
}

function inspectStructure(anchorIds) {
  const root = document.querySelector('main') ?? document.body;
  const normalize = text => text?.trim().replace(/\s+/g, ' ').slice(0, 90) ?? '';
  const visible = element => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden';

  const anchors = Object.fromEntries(anchorIds.map(id => {
    const matches = [...document.querySelectorAll('[id],a[name]')].filter(element =>
      element.id === id || (element.localName === 'a' && element.getAttribute('name') === id));
    const target = matches[0];
    const panel = target?.closest('.tab-pane,.collapse,.modal,.offcanvas,[hidden]');
    return [id, {
      matches: matches.length,
      tag: target?.localName ?? null,
      visible: Boolean(target && visible(target)),
      enclosingPanel: panel?.id || null,
    }];
  }));

  const groups = [...root.querySelectorAll('.card')].filter(card =>
    visible(card) && !card.parentElement.closest('.card') && !card.closest('.modal,.offcanvas,[role=dialog]'));
  if (!groups.length) groups.push(root);
  const units = 'form,fieldset,table,figure,details,.accordion-item,[role=tabpanel],.apexcharts-canvas,.leaflet-container';
  const examples = groups.map((group, index) => ({
    id: `G${index + 1}`,
    label: normalize(group.querySelector('.card-title,h1,h2,h3,h4,h5,h6')?.textContent),
    boundaries: [...group.querySelectorAll(units)].filter(unit =>
      !unit.parentElement.closest(units) || !group.contains(unit.parentElement.closest(units)))
      .map((unit, position) => ({
        id: `E${position + 1}`,
        kind: unit.getAttribute('role') || (unit.matches('.accordion-item') ? 'accordion-item' :
          unit.matches('.apexcharts-canvas') ? 'chart' : unit.matches('.leaflet-container') ? 'map' : unit.localName),
        label: normalize(unit.getAttribute('aria-label') ??
          unit.querySelector('legend,caption,figcaption,summary,h2,h3,h4,h5,h6')?.textContent),
        visible: visible(unit),
        controls: unit.querySelectorAll('button,[role=button],input:not([type=hidden]),select,textarea').length,
      })),
  }));

  return { anchors, examples };
}

function describeControl(element) {
  const kind = element.localName === 'summary' ? 'details' : element.dataset.bsToggle;
  const target = element.getAttribute('data-bs-target') ?? element.getAttribute('href') ?? '';
  const menu = element.closest('.dropdown-menu');
  const panel = element.closest('.tab-pane,.collapse,.modal,.offcanvas,details');
  return {
    kind, target,
    disabled: element.matches(':disabled,[aria-disabled=true],.disabled'),
    submits: Boolean(element.form && element.type === 'submit'),
    context: menu ? 'dropdown-menu' : (panel?.id || panel?.localName || null),
  };
}

function stateOf(element, target) {
  const panel = /^#[\w-]+$/.test(target) ? document.getElementById(target.slice(1)) : null;
  const group = /^\.[\w-]+$/.test(target) ? [...document.querySelectorAll(target)] : [];
  const describedBy = element.getAttribute('aria-describedby')?.split(/\s+/)
    .map(id => document.getElementById(id)).filter(Boolean) ?? [];
  return {
    expanded: element.getAttribute('aria-expanded'),
    selected: element.getAttribute('aria-selected'),
    active: element.classList.contains('active'),
    panelActive: panel?.classList.contains('active') ?? null,
    panelOpen: group.length ? group.map(item => item.classList.contains('show')) : (panel?.classList.contains('show') ?? null),
    detailsOpen: element.localName === 'summary' ? element.parentElement.open : null,
    hint: describedBy.some(item => item.matches('.tooltip.show,.popover.show,[role=tooltip].show')),
  };
}

async function revealParent(page, control) {
  const parents = await control.evaluate(element => {
    const result = [];
    for (let node = element.parentElement; node && node !== document.body; node = node.parentElement) {
      if (node.matches('.dropdown-menu') && !node.classList.contains('show')) {
        const toggle = node.parentElement.querySelector(':scope > [data-bs-toggle="dropdown"]');
        const list = [...document.querySelectorAll('main [data-bs-toggle="dropdown"]')];
        if (toggle && list.includes(toggle)) result.unshift({ menu: list.indexOf(toggle) });
      }
      if (node.matches('details:not([open])')) {
        const summary = node.querySelector(':scope > summary');
        const list = [...document.querySelectorAll('main details > summary')];
        if (summary && list.includes(summary)) result.unshift({ details: list.indexOf(summary) });
      }
      if (node.id && node.matches('.tab-pane:not(.active),.collapse:not(.show),.modal:not(.show),.offcanvas:not(.show)')) {
        const id = '#' + node.id;
        const list = [...document.querySelectorAll('main [data-bs-toggle]')];
        const trigger = list.find(candidate => !candidate.disabled &&
          (candidate.getAttribute('data-bs-target') ?? candidate.getAttribute('href')) === id);
        if (trigger) result.unshift({ trigger: list.indexOf(trigger) });
      }
    }
    return result;
  });
  for (const parent of parents) {
    const locator = 'menu' in parent
      ? page.locator('main [data-bs-toggle="dropdown"]').nth(parent.menu)
      : 'details' in parent
        ? page.locator('main details > summary').nth(parent.details)
        : page.locator('main [data-bs-toggle]').nth(parent.trigger);
    if (!await locator.isVisible() || await locator.evaluate(node => node.form && node.type === 'submit')) continue;
    await locator.click({ timeout: 950 }).catch(() => {});
  }
}

async function inspectControl(page, entry) {
  const index = Number(entry.id.slice(1)) - 1;
  const control = page.locator(toggleSelector).nth(index);
  if (!await control.count()) return { status: 'changed-dom' };
  let details = await control.evaluate(describeControl);
  if (details.kind !== entry.kind || details.target !== entry.target) return { status: 'changed-dom' };
  if (details.disabled) return { status: 'disabled', ...details };
  const localTarget = !details.target || details.target.startsWith('#') ||
    (details.kind === 'collapse' && simpleClass.test(details.target));
  if (details.submits || (!localTarget && details.kind !== 'tooltip')) {
    return { status: 'navigation-or-submit', ...details };
  }

  try {
    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      if (!await control.isVisible()) await revealParent(page, control);
      if (!await control.isVisible()) continue;
      details = await control.evaluate(describeControl);
      const { kind, target } = details;
      const before = await control.evaluate(stateOf, target);
      if (['tab', 'pill', 'list'].includes(kind) && before.active && before.panelActive) {
        return { status: 'active-initially', ...details, viewport: viewport.width, before };
      }
      if (!['tooltip', 'popover', 'list', 'tab', 'pill', 'modal', 'offcanvas', 'collapse', 'details', 'dropdown'].includes(kind)) {
        return { status: 'unsupported', ...details, viewport: viewport.width };
      }
      if (kind === 'tooltip' || kind === 'popover') {
        const trigger = await control.getAttribute('data-bs-trigger');
        if (kind === 'tooltip' || trigger?.includes('hover')) await control.hover({ timeout: 950 });
        else await control.click({ timeout: 950 });
      } else {
        await control.click({ timeout: 950 });
      }
      let after = before;
      for (let trial = 0; trial < 6 && JSON.stringify(before) === JSON.stringify(after); trial += 1) {
        await delay(65);
        after = await control.evaluate(stateOf, target);
      }
      const status = JSON.stringify(before) === JSON.stringify(after) ? 'unchanged' : 'observed';
      return { status, ...details, viewport: viewport.width, before, after };
    }
    return { status: 'hidden-at-both-widths', ...details };
  } catch (error) {
    return { status: 'blocked-interaction', ...details, reason: error.message.split('\n')[0] };
  }
}

async function run() {
  const previous = JSON.parse(await readFile('docs/benchmark/route-detail.json', 'utf8'));
  const initial = JSON.parse(await readFile('docs/benchmark/page-observations.json', 'utf8'));
  const output = process.env.BENCHMARK_REVIEW_OUTPUT ?? '.benchmark/gap-review.json';
  const saved = await readFile(output, 'utf8').then(JSON.parse).catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return {};
  });
  const anchorMap = new Map();
  for (const [href, info] of Object.entries(initial.anchors)) {
    const { page, id } = anchorDestination(href);
    if (!anchorMap.has(page)) anchorMap.set(page, []);
    anchorMap.get(page).push({ href, id, ...info });
  }
  const controlsOnly = process.env.BENCHMARK_CONTROLS_ONLY === '1';
  const focus = process.env.BENCHMARK_ROUTE;
  const controlId = process.env.BENCHMARK_CONTROL;
  if (controlId && (!focus || !/^T[1-9]\d*$/.test(controlId))) {
    throw new Error('Configure BENCHMARK_ROUTE e um identificador de controle válido.');
  }
  const routes = [...new Set([...Object.keys(previous), ...anchorMap.keys()])].filter(url =>
    benchmarkRoute(url) &&
    (!controlsOnly || previous[url]?.dark.checks?.some(entry => entry.result === 'skipped')) &&
    (!focus || url.endsWith('/' + focus)) &&
    (focus || !saved[url] || (process.env.BENCHMARK_RETRY_FAILED === '1' &&
      (saved[url].error || saved[url].controls?.some(control => control.status === 'blocked-interaction')))));
  const limit = Number(process.env.BENCHMARK_LIMIT ?? Infinity);
  const retain = process.env.BENCHMARK_STRUCTURES_ONLY === '1';
  await mkdir(dirname(output), { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });
  const context = await browser.newContext({
    reducedMotion: 'reduce', viewport: viewports[0], ignoreHTTPSErrors: process.env.BENCHMARK_IGNORE_HTTPS === '1',
  });
  const page = await context.newPage();
  page.setDefaultTimeout(1500);
  let allowedUrl;
  await context.route('**/*', route => {
    const request = route.request();
    const top = request.isNavigationRequest() && !request.frame().parentFrame();
    const allowedType = ['document', 'stylesheet', 'script', 'font', 'image', 'media'].includes(request.resourceType());
    if (request.method() !== 'GET' || !allowedType || (top && request.url() !== allowedUrl)) return route.abort();
    return route.continue();
  });

  async function load(url) {
    await page.setViewportSize(viewports[0]);
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
    if (!response?.ok()) throw new Error(`HTTP ${response?.status() ?? 'sem resposta'}`);
    await page.waitForLoadState('load', { timeout: 800 }).catch(() => {});
  }

  try {
    for (const url of routes.slice(0, limit)) {
      const anchors = anchorMap.get(url) ?? [];
      const skipped = previous[url]?.dark.checks?.filter(entry =>
        entry.result === 'skipped' && (!controlId || entry.id === controlId)) ?? [];
      allowedUrl = url;
      let observation;
      try {
        await load(url);
        const actual = await page.evaluate(inspectStructure, anchors.map(anchor => anchor.id));
        const controls = controlId ? (saved[url]?.controls ?? []).filter(item => item.id !== controlId) : [];
        let last;
        if (!retain) {
          for (const entry of skipped) {
            if (last && !['disabled', 'changed-dom', 'navigation-or-submit'].includes(last.status)) {
              await load(url);
            }
            last = { id: entry.id, ...await inspectControl(page, entry) };
            controls.push(last);
            await delay(200);
          }
        }
        observation = {
          anchors: anchors.map(anchor => ({ ...anchor, ...actual.anchors[anchor.id] })),
          groups: actual.examples,
          controls: controls.sort((left, right) => Number(left.id.slice(1)) - Number(right.id.slice(1))),
        };
      } catch (error) {
        observation = { error: error.message.split('\n')[0] };
      }
      saved[url] = observation;
      await writeFile(output + '.tmp', JSON.stringify(saved) + '\n');
      await rename(output + '.tmp', output);
      console.log(`${Object.keys(saved).length} ${url.split('/').at(-1)} ${observation.error ??
        `${observation.anchors.length} links · ${observation.groups.length} groups · ${observation.controls.length} controls`}`);
      await delay(500);
    }
  } finally {
    await browser.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await run();
