// Usage: node scripts/export-component.mjs AV-M004/receita receita.html light ltr
import { writeFile } from 'node:fs/promises';
import { once } from 'node:events';
import { chromium } from '@playwright/test';
import { governanceAssets } from '../governance/assets.mjs';
import { componentFamilies } from '../apps/design-proposal/component-examples.js';
import { prototypeFamilies } from '../apps/design-proposal/prototype-examples.js';
import { renderComponentDownload } from './render-component-download.mjs';
import { createProposalServer } from './serve-design-proposal.mjs';

const [id, file, theme = 'light', direction = 'ltr'] = process.argv.slice(2);
const index = JSON.parse(governanceAssets.get('/governance/v1/reuse.json'));
const group = index.find((item) => item.components.some((example) => example.id === id));
if (!group || !file || !['light', 'dark'].includes(theme) || !['ltr', 'rtl'].includes(direction)) {
  throw Error('Use ID do índice, destino.html, light ou dark e ltr ou rtl.');
}
const { key } = group.components.find((example) => example.id === id);
let html;
if (!group.module) {
  const family = [...Object.values(componentFamilies), ...prototypeFamilies].find(
    (f) => f.id === group.family,
  );
  html = await renderComponentDownload(
    { ...family, examples: family.examples.filter((e) => e.id === key) },
    new URLSearchParams({ tema: theme, direcao: direction }),
  );
} else {
  const server = createProposalServer().listen(0, '127.0.0.1');
  await once(server, 'listening');
  let browser;
  try {
    browser = await chromium.launch();
    const page = await browser.newPage();
    await page.addInitScript(
      ([mode, direction]) => {
        localStorage.setItem('nexus-ui:appearance:v1', JSON.stringify({ mode, direction }));
      },
      [theme, direction],
    );
    await page.goto('http://127.0.0.1:' + server.address().port + group.route);
    await page.locator('[data-nexus-component="' + id + '"]').waitFor({ state: 'attached' });
    const fragment = await page.evaluate(
      async (key) => (await import('/studio-docs.js')).exportComponent(key),
      key,
    );
    html = `<!doctype html><html lang="pt-BR" dir="${direction}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${id}</title><body style="background:${theme === 'light' ? '#e7ecf2' : '#111219'}">${fragment}</body></html>`;
  } finally {
    await browser?.close();
    server.close();
  }
}
await writeFile(file, html, { flag: 'wx' });
