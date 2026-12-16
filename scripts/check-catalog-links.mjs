import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import { once } from 'node:events';
import { resolve } from 'node:path';
import { chromium } from '@playwright/test';
import { componentFamilies } from '../apps/design-proposal/component-examples.js';
import { prototypeFamilies } from '../apps/design-proposal/prototype-examples.js';
import { createProposalServer } from './serve-design-proposal.mjs';

const output = resolve(process.argv[2] ?? 'dist');
const { entries } = JSON.parse(await readFile(resolve(output, 'api/navigation.json'), 'utf8'));
const reuse = JSON.parse(await readFile(resolve(output, 'governance/v1/reuse.json'), 'utf8'));
const { examples } = JSON.parse(await readFile(resolve(output, 'api/examples.json'), 'utf8'));
const routes = entries.filter(entry => entry.type === 'page').map(entry => entry.route);
const families = [...Object.values(componentFamilies), ...prototypeFamilies];
const familyByRoute = new Map(families.map(family => [family.route, family]));
const examplesByReference = new Map(examples.map(example => [example.reference, example]));
const matchedReferences = new Set();
let downloads = 0;
const bootstrap = new Map();
for (const direction of ['ltr', 'rtl']) {
  const filename = direction === 'rtl' ? 'bootstrap.rtl.min.css' : 'bootstrap.min.css';
  const css = await readFile(new URL('../node_modules/bootstrap/dist/css/' + filename, import.meta.url), 'utf8');
  bootstrap.set(direction, css.replace(/\/\*# sourceMappingURL=.*?\*\//, ''));
}

assert.equal(familyByRoute.size, families.length, 'Rotas de famílias duplicadas.');
assert.equal(examplesByReference.size, examples.length, 'Referências de exemplos duplicadas.');
assert.deepEqual([...familyByRoute.keys()].sort(), [...routes].sort(), 'Famílias e rotas do manifesto.');

function assertAnchors(actual, expected, source) {
  assert.deepEqual(actual.filter(anchor => expected.includes(anchor)).sort(), [...expected].sort(), source);
}

for (const family of families) {
  const metadata = family.examples.filter(example => example.reference);
  assert.ok(metadata.length, family.route + ' sem exemplos vinculados.');
  const anchors = metadata.map(example => {
    const entry = examplesByReference.get(example.reference);
    assert.ok(entry && !matchedReferences.has(example.reference), example.reference);
    matchedReferences.add(example.reference);
    const anchor = 'exemplo-' + example.id;
    assert.equal(entry.implementation, family.route + '#' + anchor, example.reference);
    assert.equal(entry.snippet, '/exemplos/' + family.id + '.html', example.reference);
    assert.deepEqual([...entry.implementedVariants].sort(), entry.variants.map(variant => variant.id).sort(), example.reference);
    return anchor;
  });
  await readFile(resolve(output, family.route.slice(1), 'index.html'), 'utf8');
  const options = [['light', 'ltr', ''], ...['light', 'dark'].flatMap(theme =>
    ['ltr', 'rtl'].map(direction => [theme, direction, theme + '/' + direction + '/']))];
  for (const [theme, direction, prefix] of options) {
    const file = resolve(output, 'exemplos', prefix + family.id + '.html');
    const html = await readFile(file, 'utf8');
    assert.ok(html.includes(`<html lang="pt-BR" dir="${direction}" data-bs-theme="${theme}">`), file);
    const packed = html.match(/atob\('([A-Za-z0-9+/=]+)'\)/)?.[1];
    assert.ok(packed && gunzipSync(Buffer.from(packed, 'base64')).toString() === bootstrap.get(direction), file);
    const headings = [...html.matchAll(/<h2 id="(exemplo-[a-z0-9-]+)">/g)].map(match => match[1]);
    assertAnchors(headings, anchors, file);
    downloads++;
  }
}
assert.equal(matchedReferences.size, examples.length, 'Exemplos do inventário sem família.');

const server = createProposalServer().listen(0, '127.0.0.1');
await once(server, 'listening');
const origin = 'http://127.0.0.1:' + server.address().port;
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });
  const offline = await browser.newContext({ offline: true });
  const sample = await offline.newPage();
  for (const theme of ['light', 'dark']) {
    for (const direction of ['ltr', 'rtl']) {
      const url = 'https://nexus.invalid/' + theme + '/' + direction + '/confirmacoes.html';
      await sample.route(url, route => route.fulfill({
        path: resolve(output, 'exemplos', theme, direction, 'confirmacoes.html'),
        contentType: 'text/html; charset=utf-8',
      }));
      await sample.goto(url);
      await sample.evaluate(() => nexusBootstrapReady);
      assert.equal(await sample.locator('#nexus-bootstrap').textContent(), bootstrap.get(direction));
      await sample.locator('[data-notice-open="notice-confirm-delete"]').click();
      await sample.getByRole('dialog').waitFor();
      await sample.keyboard.press('Escape');
    }
  }
  await offline.close();
  const context = await browser.newContext();
  const catalog = await context.newPage();
  const inventory = await context.newPage();
  for (const family of families) {
    const implementations = family.examples.filter(example => example.reference)
      .map(example => examplesByReference.get(example.reference).implementation);
    await Promise.all([
      (async () => {
        await catalog.goto(origin + family.route, { waitUntil: 'domcontentloaded' });
        const cards = catalog.locator('main .component-example[id]');
        await cards.first().waitFor({ state: 'attached' });
        const metadata = reuse.find(item => item.route === family.route);
        assert.equal(await catalog.locator('.component-source,.studio-source,[data-portal-only]').count(), 0);
        const ids = await cards.evaluateAll(nodes => nodes.map(node => node.dataset.nexusComponent));
        assert.deepEqual(ids.sort(), metadata.components.map(item=>item.id).sort(), family.route);
        const anchors = await cards.evaluateAll(sections => sections.map(section => section.id));
        assertAnchors(anchors, implementations.map(link => link.split('#')[1]), family.route);
      })(),
      (async () => {
        await inventory.goto(origin + family.route + '?referencia=1', { waitUntil: 'domcontentloaded' });
        const links = inventory.locator('main .inventory-example-link');
        await links.first().waitFor({ state: 'attached' });
        const destinations = await links.evaluateAll(items => items.map(item => item.getAttribute('href')));
        assert.deepEqual(destinations.sort(), implementations.sort(), family.route + '?referencia=1');
      })(),
    ]);
  }
} finally {
  try {
    await browser?.close();
  } finally {
    server.close();
  }
}
const variants = examples.reduce((count, example) => count + example.variants.length, 0);
console.log(`Vínculos verificados no Chromium: ${routes.length} rotas, ${examples.length} exemplos e ${variants} variantes no inventário. ${downloads} HTMLs estáticos inspecionados.`);
