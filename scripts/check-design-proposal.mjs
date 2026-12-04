import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';
import { chromium, firefox, expect } from '@playwright/test';
import axe from 'axe-core';
import { routes } from '../apps/design-proposal/samples.js';
import { componentFamilies } from '../apps/design-proposal/component-examples.js';
import { createProposalServer } from './serve-design-proposal.mjs';

const server = createProposalServer().listen(0, '127.0.0.1');
await once(server, 'listening');
const origin = 'http://127.0.0.1:' + server.address().port;
let browser;
let firefoxBrowser;
let downloadsDirectory;
const { alertas, dialogos, abas } = componentFamilies;
const componentRoutes = Object.values(componentFamilies).map(family => family.route);
const contract = JSON.parse(await readFile(new URL('../docs/benchmark/visual-contract.json', import.meta.url), 'utf8'));
const rules = Object.fromEntries(contract.rules.map(rule => [rule.id, rule]));
const rgb = hex => 'rgb(' + hex.slice(1).match(/../g).map(channel => parseInt(channel, 16)).join(', ') + ')';

try {
  browser = await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });
  const context = await browser.newContext({
    colorScheme: 'light',
    permissions: ['clipboard-read', 'clipboard-write'],
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  page.setDefaultTimeout(10_000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (!response.ok()) errors.push(response.status() + ' ' + response.url());
  });
  const open = path => page.goto(origin + path);

  async function audit(target = page) {
    await target.addScriptTag({ content: axe.source });
    const result = await target.evaluate(() => window.axe.run({
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'] },
    }));
    assert.deepEqual(result.violations.map(item => ({
      rule: item.id, targets: item.nodes.map(node => [node.target, node.failureSummary]),
    })), [], 'Acessibilidade em ' + target.url());
  }

  async function checkCanvas(theme) {
    const styles = await page.locator('body').evaluate(body => {
      const { backgroundColor, color, fontFamily, fontSize, lineHeight } = getComputedStyle(body);
      return { backgroundColor, color, fontFamily, fontSize, lineHeight };
    });
    const color = rules['canvas-text'].expected[theme];
    const type = rules['body-type'].expected;
    assert.equal(styles.backgroundColor, rgb(color.background));
    assert.equal(styles.color, rgb(color.color));
    assert.ok(styles.fontFamily.includes(type.family));
    assert.equal(parseFloat(styles.fontSize), type.sizeCssPx);
    assert.equal(parseFloat(styles.lineHeight), type.lineHeightCssPx);
  }

  await open('/');
  await expect(page.getByRole('heading', { name: 'Catálogo de interface' })).toBeVisible();
  await expect(page.locator('#catalog-nav a')).toHaveCount(132);
  await checkCanvas('light');
  const primaryRule = rules['primary-action'];
  const primary = page.locator('.intro .btn-primary');
  await expect(primary).toHaveCSS('background-color', rgb(primaryRule.expected.background));
  assert.ok((await primary.boundingBox()).height >= primaryRule.expected.minHeightCssPx - primaryRule.toleranceCssPx);
  await primary.hover();
  await expect(primary).toHaveCSS('background-color', rgb(primaryRule.expected.hoverBackground));
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.evaluate(() => [...document.fonts].some(face =>
    face.family.includes('Urbanist') && face.status === 'loaded')), true);
  await audit();
  await page.keyboard.press('/');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('searchbox').fill('caixa de dialogo');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Diálogos modais' })).toBeVisible();
  await page.getByRole('link', { name: 'Ver exemplos e variantes de referência' }).click();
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

  await open(alertas.route);
  const warning = page.getByRole('region', { name: 'Prazo próximo' });
  const dismiss = warning.getByRole('button', { name: 'Dispensar aviso: Prazo próximo' });
  const restore = warning.getByRole('button', { name: 'Restaurar aviso: Prazo próximo' });
  await dismiss.focus();
  await page.keyboard.press('Enter');
  await expect(restore).toBeFocused();
  await expect(warning.getByRole('status')).toHaveText('Aviso dispensado.');
  await restore.click();
  await expect(dismiss).toBeFocused();
  await audit();

  await open(dialogos.route);
  const launcher = page.getByRole('button', { name: 'Abrir revisão do lote' });
  await launcher.focus();
  await page.keyboard.press('Enter');
  const modal = page.getByRole('dialog', { name: 'Revisar lote de solicitações' });
  await expect(modal.getByRole('button', { name: 'Cancelar' })).toBeFocused();
  await audit();
  await page.keyboard.press('Escape');
  await expect(modal).toBeHidden();
  await expect(launcher).toBeFocused();
  await launcher.click();
  await modal.getByRole('button', { name: 'Confirmar revisão' }).click();
  await expect(page.getByText('Revisão confirmada nesta demonstração.', { exact: true })).toBeVisible();
  const widths = [];
  for (const label of ['Pequeno', 'Padrão', 'Grande', 'Extragrande']) {
    await page.getByRole('button', { name: label, exact: true }).click();
    const sized = page.getByRole('dialog', { name: 'Encaminhar solicitação' });
    await expect(sized).toBeVisible();
    widths.push((await sized.boundingBox()).width);
    await sized.getByRole('button', { name: 'Fechar diálogo' }).click();
  }
  assert.ok(widths.every((width, index) => index === 0 || width > widths[index - 1]));
  await page.getByRole('button', { name: 'Abrir conferência de registros' }).click();
  const scrolling = page.getByRole('region', { name: 'Registros para conferência' });
  assert.ok(await scrolling.evaluate(element => element.scrollHeight > element.clientHeight));
  await page.keyboard.press('Escape');
  await page.getByRole('link', { name: 'Ver exemplos e variantes de referência' }).click();
  await page.getByRole('link', { name: 'Abrir demonstração' }).last().click();
  await expect(page).toHaveURL(/#exemplo-rolagem$/);

  await open(abas.route);
  await page.getByRole('tab', { name: 'Resumo' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Produção (3)' })).toBeFocused();
  await expect(page.getByRole('tabpanel', { name: 'Produção (3)' })).toBeVisible();
  await page.keyboard.press('End');
  await expect(page.getByRole('tab', { name: 'Arquivos (2)' })).toBeFocused();
  await expect(page.getByRole('tab', { name: 'Chat' })).toBeDisabled();
  await page.getByRole('tab', { name: 'Atividade' }).click();
  await expect(page.getByRole('tabpanel', { name: 'Atividade' })).toBeVisible();
  await page.getByRole('tab', { name: 'Perfil' }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('tab', { name: 'Segurança' })).toBeFocused();
  await expect(page.getByRole('tabpanel', { name: 'Segurança' })).toBeVisible();
  const code = page.locator('#exemplo-abas details');
  await code.getByText('Ver código HTML').click();
  await code.getByRole('button', { name: 'Copiar trecho HTML' }).click();
  await expect(code.getByRole('status')).toHaveText('Trecho HTML copiado.');
  await audit();

  downloadsDirectory = await mkdtemp(join(tmpdir(), 'nexus-exemplos-'));
  const standalone = await browser.newContext({ offline: true });
  try {
    for (const family of Object.values(componentFamilies)) {
      await open(family.route);
      const [artifact] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('link', { name: 'Baixar exemplos em HTML' }).click(),
      ]);
      assert.equal(artifact.suggestedFilename(), 'nexus-' + family.id + '.html');
      const file = join(downloadsDirectory, artifact.suggestedFilename());
      await artifact.saveAs(file);
      const consumer = await standalone.newPage();
      const html = await readFile(file, 'utf8');
      await consumer.setContent(html);
      await expect(consumer.getByRole('heading', { name: family.title, exact: true })).toBeVisible();
      if (family === alertas) {
        await consumer.getByRole('button', { name: 'Dispensar aviso: Prazo próximo' }).click();
        await expect(consumer.getByRole('button', { name: 'Restaurar aviso: Prazo próximo' })).toBeFocused();
      } else if (family === dialogos) {
        await consumer.getByRole('button', { name: 'Abrir revisão do lote' }).click();
        await expect(consumer.getByRole('dialog')).toBeVisible();
        await consumer.keyboard.press('Escape');
        await expect(consumer.getByRole('dialog')).toBeHidden();
      } else {
        await consumer.getByRole('tab', { name: 'Produção (3)' }).click();
        await expect(consumer.getByRole('tabpanel', { name: 'Produção (3)' })).toBeVisible();
      }
      await consumer.close();
    }
  } finally {
    await standalone.close();
  }

  await open(routes.appearance);
  await page.getByLabel('Tema').selectOption('dark');
  await page.getByLabel('Direção de leitura').selectOption('rtl');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'dark');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('#bootstrap-sheet')).toHaveAttribute('href', '/assets/bootstrap.rtl.css');
  await audit();
  await open(abas.route);
  await page.getByRole('tab', { name: 'Resumo' }).focus();
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('tab', { name: 'Produção (3)' })).toBeFocused();
  await open(routes.appearance);
  await page.getByLabel('Direção de leitura').selectOption('ltr');
  for (const path of ['/', routes.buttons, routes.form, routes.table, routes.dashboard, ...componentRoutes]) {
    await open(path);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'dark');
    if (path === '/') await checkCanvas('dark');
    await audit();
  }

  for (const width of [320, 375, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', ...Object.values(routes), ...componentRoutes]) {
      await open(path);
      await expect(page.locator('h1')).toBeVisible();
      assert.equal(await page.evaluate(() =>
        document.documentElement.scrollWidth <= document.documentElement.clientWidth), true, width + ' ' + path);
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await open(routes.appearance);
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
  console.log('Fluxos, exemplos offline, axe em claro e escuro, RTL e oito larguras verificados no Chromium.');
  if (process.env.NEXUS_TEST_FIREFOX === '1') {
    firefoxBrowser = await firefox.launch();
    const fox = await firefoxBrowser.newPage({ colorScheme: 'dark', viewport: { width: 390, height: 844 } });
    await fox.goto(origin + alertas.route);
    await fox.getByRole('button', { name: 'Dispensar aviso: Prazo próximo' }).click();
    await expect(fox.getByRole('button', { name: 'Restaurar aviso: Prazo próximo' })).toBeFocused();
    await audit(fox);
    await fox.goto(origin + dialogos.route);
    await fox.getByRole('button', { name: 'Abrir revisão do lote' }).focus();
    await fox.keyboard.press('Enter');
    await expect(fox.getByRole('dialog')).toBeVisible();
    await fox.keyboard.press('Escape');
    await expect(fox.getByRole('button', { name: 'Abrir revisão do lote' })).toBeFocused();
    await audit(fox);
    await fox.goto(origin + abas.route);
    await fox.getByRole('tab', { name: 'Resumo' }).focus();
    await fox.keyboard.press('ArrowRight');
    await expect(fox.getByRole('tabpanel', { name: 'Produção (3)' })).toBeVisible();
    await audit(fox);
    console.log('Alertas, diálogos e abas verificados no Firefox.');
  }
} finally {
  await firefoxBrowser?.close();
  await browser?.close();
  if (downloadsDirectory) await rm(downloadsDirectory, { recursive: true, force: true });
  server.close();
}
