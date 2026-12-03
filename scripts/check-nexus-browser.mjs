import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const resources = new Map([
  ['/', ['text/html', '<!doctype html><html lang="pt-BR"><title>Teste do catálogo</title><main></main></html>']],
  ['/catalog.js', ['text/javascript', await readFile(new URL('../packages/catalog/index.js', import.meta.url))]],
  ['/appearance.js', ['text/javascript', await readFile(new URL('../packages/appearance/index.js', import.meta.url))]],
  ['/manifest.json', ['application/json', await readFile(new URL('../docs/design/catalog-navigation.json', import.meta.url))]],
  ['/examples.json', ['application/json', await readFile(new URL('../docs/benchmark/example-inventory.json', import.meta.url))]],
]);
const server = createServer((request, response) => {
  const resource = resources.get(request.url);
  if (request.method !== 'GET' || !resource) return response.writeHead(404).end();
  const [type, content] = resource;
  return response.writeHead(200, {
    'Content-Type': type + '; charset=utf-8',
    'Content-Security-Policy': "default-src 'self'; object-src 'none'; base-uri 'none'",
  }).end(content);
});
await new Promise((resolve, reject) => {
  server.once('error', reject);
  server.listen(0, '127.0.0.1', resolve);
});

let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });
  const origin = 'http://127.0.0.1:' + server.address().port;
  const context = await browser.newContext({ colorScheme: 'dark' });
  const page = await context.newPage();
  await page.goto(origin);
  const result = await page.evaluate(async () => {
    const { createCatalog, createExampleIndex } = await import('/catalog.js');
    const response = await fetch('/manifest.json');
    const manifest = await response.json();
    const catalog = createCatalog(manifest);
    const page = catalog.search('caixa de dialogo')[0];
    const shortcut = catalog.get('atalho-agenda');
    const exampleManifest = await fetch('/examples.json').then(result => result.json());
    const examples = createExampleIndex(catalog, exampleManifest);
    const anatomy = examples.forRoute(page.route).find(entry => entry.reference === 'AV-M092/G1/anatomia');
    return {
      route: page?.route,
      breadcrumbs: catalog.breadcrumbs(page.id).map(node => node.label),
      canonicalShortcut: catalog.resolve(shortcut.route).label,
      exampleLabel: anatomy?.label,
      availablePages: manifest.entries.filter(entry => entry.type === 'page')
        .filter(entry => catalog.resolve(entry.route)?.id === entry.id).length,
    };
  });
  assert.equal(result.route, '/catalogo/componentes/interface/dialogos');
  assert.deepEqual(result.breadcrumbs, ['Componentes', 'Interface', 'Diálogos modais']);
  assert.equal(result.canonicalShortcut, 'Agenda');
  assert.equal(result.exampleLabel, 'Anatomia estática do diálogo');
  assert.equal(result.availablePages, 132);
  const other = await context.newPage();
  await other.goto(origin);

  async function startAppearance(tab) {
    return tab.evaluate(async () => {
      const { createAppearance } = await import('/appearance.js');
      window.appearance = createAppearance();
      return window.appearance.getState();
    });
  }

  const first = await startAppearance(page);
  await startAppearance(other);
  assert.equal(first.theme, 'dark');
  await page.evaluate(() => {
    window.appearance.setMode('light');
    window.appearance.setDirection('rtl');
  });
  await other.waitForFunction(() => document.documentElement.dataset.bsTheme === 'light' &&
    document.documentElement.dir === 'rtl');
  await other.reload();
  assert.deepEqual(await startAppearance(other), { mode: 'light', theme: 'light', direction: 'rtl' });
  await page.evaluate(() => window.appearance.reset());
  await other.waitForFunction(() => document.documentElement.dataset.bsTheme === 'dark' &&
    document.documentElement.dir === 'ltr');
  await page.emulateMedia({ colorScheme: 'light' });
  await page.waitForFunction(() => document.documentElement.dataset.bsTheme === 'light');
  console.log('Chromium carregou os módulos sem build, resolveu 132 caminhos, carregou o inventário de exemplos e sincronizou a aparência entre abas.');
} finally {
  try {
    await browser?.close();
  } finally {
    server.close();
  }
}
