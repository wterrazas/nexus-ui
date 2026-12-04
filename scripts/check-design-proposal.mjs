import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { once } from 'node:events';
import { chromium, expect } from '@playwright/test';
import axe from 'axe-core';
import { routes } from '../apps/design-proposal/samples.js';
import { createProposalServer } from './serve-design-proposal.mjs';

const server = createProposalServer().listen(0, '127.0.0.1');
await once(server, 'listening');
const origin = 'http://127.0.0.1:' + server.address().port;
let browser;

try {
  browser = await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });
  const context = await browser.newContext({
    colorScheme: 'light',
    permissions: ['clipboard-read', 'clipboard-write'],
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (!response.ok()) errors.push(response.status() + ' ' + response.url());
  });
  const open = path => page.goto(origin + path);

  async function audit() {
    await page.addScriptTag({ content: axe.source });
    const result = await page.evaluate(() => window.axe.run({
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'] },
    }));
    assert.deepEqual(result.violations.map(item => ({
      rule: item.id, targets: item.nodes.map(node => [node.target, node.failureSummary]),
    })), [], 'Acessibilidade em ' + page.url());
  }

  await open('/');
  await expect(page.getByRole('heading', { name: 'Catálogo de interface' })).toBeVisible();
  await expect(page.locator('#catalog-nav a')).toHaveCount(132);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.evaluate(() => [...document.fonts].some(face =>
    face.family.includes('Urbanist') && face.status === 'loaded')), true);
  await audit();
  await page.keyboard.press('/');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('searchbox').fill('caixa de dialogo');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Diálogos modais' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Exemplos e variantes de referência' })).toBeVisible();

  await open(routes.buttons);
  await page.getByRole('button', { name: 'Salvar alteração' }).click();
  await expect(page.locator('main [role="status"]').first()).toHaveText('Alteração salva.');
  await expect(page.getByRole('button', { name: 'Indisponível' })).toBeDisabled();
  await page.getByRole('button', { name: 'Copiar HTML' }).click();
  await expect(page.getByText('HTML copiado.')).toBeVisible();
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /<button/);
  await audit();
  await page.getByRole('link', { name: 'Ver exemplos e variantes de referência' }).click();
  await expect(page.getByRole('heading', { name: 'Exemplos e variantes de referência' })).toBeVisible();
  await page.getByRole('link', { name: 'Voltar à amostra navegável' }).click();
  await expect(page.getByRole('heading', { name: 'Hierarquia de ações' })).toBeVisible();

  await open(routes.form);
  await page.getByRole('button', { name: 'Enviar solicitação' }).click();
  await expect(page.getByLabel('Nome completo')).toHaveAttribute('aria-invalid', 'true');
  await page.getByLabel('Nome completo').fill('Maria Silva');
  await page.getByLabel('E-mail corporativo').fill('maria@example.com');
  await page.getByLabel('Equipe').selectOption('Operações');
  await page.getByRole('button', { name: 'Enviar solicitação' }).click();
  await expect(page.getByText('Solicitação registrada nesta demonstração.')).toBeVisible();
  await audit();

  await open(routes.table);
  await page.getByRole('button', { name: 'Próxima' }).click();
  await expect(page.getByText('5–8 de 8 solicitações')).toBeVisible();
  await page.getByRole('button', { name: 'Anterior' }).click();
  await page.getByRole('button', { name: 'Assunto' }).click();
  await expect(page.locator('th[aria-sort]')).toHaveText(/Assunto/);
  await page.getByLabel('Buscar solicitação').fill('permissao');
  await expect(page.getByText('Permissão de edição')).toBeVisible();
  await page.getByLabel('Status', { exact: true }).selectOption('Concluída');
  await expect(page.getByText('Nenhuma solicitação encontrada.')).toBeVisible();
  await page.getByLabel('Status', { exact: true }).selectOption('');
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Exportar CSV' }).click(),
  ]);
  assert.equal(download.suggestedFilename(), 'solicitacoes-nexus.csv');
  assert.match(await readFile(await download.path(), 'utf8'), /NX-202,Permissão de edição/);
  await audit();

  await open(routes.dashboard);
  await expect(page.locator('#chart li')).toHaveCount(7);
  await page.getByLabel('Período', { exact: true }).selectOption('month');
  await expect(page.locator('#chart li')).toHaveCount(4);
  await audit();

  await open(routes.appearance);
  await page.getByLabel('Tema').selectOption('dark');
  await page.getByLabel('Direção de leitura').selectOption('rtl');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'dark');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('#bootstrap-sheet')).toHaveAttribute('href', '/assets/bootstrap.rtl.css');
  await audit();
  await page.getByLabel('Direção de leitura').selectOption('ltr');
  for (const path of ['/', routes.buttons, routes.form, routes.table, routes.dashboard]) {
    await open(path);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'dark');
    await audit();
  }

  for (const width of [320, 375, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', ...Object.values(routes)]) {
      await open(path);
      await expect(page.locator('h1')).toBeVisible();
      assert.equal(await page.evaluate(() =>
        document.documentElement.scrollWidth <= document.documentElement.clientWidth), true, width + ' ' + path);
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Restaurar padrões' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'light');
  await page.getByRole('button', { name: 'Explorar catálogo' }).click();
  await expect(page.getByRole('navigation', { name: 'Todas as páginas' })).toBeVisible();
  await page.getByText('Componentes', { exact: true }).click();
  await expect(page.getByText('Interface', { exact: true })).toBeVisible();
  await page.getByText('Interface', { exact: true }).click();
  await page.getByRole('link', { name: 'Botões', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Botões' })).toBeVisible();
  assert.deepEqual(errors, []);
  console.log('Fluxos, axe em claro e escuro, RTL e oito larguras de 320 a 1920 px verificados no Chromium.');
} finally {
  await browser?.close();
  server.close();
}
