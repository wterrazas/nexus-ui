import { chromium, expect } from '@playwright/test';
import { once } from 'node:events';
import { createProposalServer } from './serve-design-proposal.mjs';
import manifest from '../docs/design/catalog-navigation.json' with { type: 'json' };
const server = createProposalServer().listen(0, '127.0.0.1');
await once(server, 'listening');
const browser = await chromium.launch();
const p = await browser.newPage({
  permissions: ['clipboard-read', 'clipboard-write'],
  viewport: { width: 1560, height: 980 },
});
p.setDefaultTimeout(15000);
p.on('console', (m) => {
  if (m.type() === 'error') console.log(m.text().slice(0, 400));
});
const errors = [];
p.on('pageerror', (e) => {
  errors.push(e.message);
  console.log(e.stack.slice(0, 350));
});
const routes = manifest.entries.filter((x) => x.parent === 'relatorios.comercio');
expect(routes).toHaveLength(10);
const open = async (i) => {
  await p.goto('http://127.0.0.1:' + server.address().port + routes[i].route);
  await p.locator('.shop header').waitFor();
};
try {
  for (const [i, route] of routes.entries()) {
    await open(i);
    const count = await p.locator('.shop section').count();
    console.log(i, route.label, count);
    expect(count).toBe([9, 10, 6, 6, 5, 7, 8, 7, 14, 11][i]);
    await expect(
      p.locator('.studio[data-nexus-component],.studio section[data-nexus-component]'),
    ).toHaveCount(count + 1);
    for (const plot of await p.locator('.shop .plot').all()) {
      await plot.scrollIntoViewIfNeeded();
      const r = await plot.locator('.apexcharts-grid').first().boundingBox();
      await p.mouse.move(r.x + r.width * 0.52, r.y + r.height * 0.45);
      const tooltip = plot.locator('.apexcharts-tooltip.apexcharts-active');
      await expect(tooltip).toBeVisible();
      await expect(tooltip.locator('.apexcharts-tooltip-text-y-value').first()).toHaveText(/\d/);
      await p.mouse.move(1, 1);
      await expect(tooltip).toHaveCount(0);
    }
    const demo = await browser.newPage();
    demo.on('pageerror', (e) => errors.push(e.message));
    await p.bringToFront();
    await expect(p.locator('.studio-source,[data-portal-only]')).toHaveCount(0);
    const keys = await p
      .locator('.studio section')
      .evaluateAll((nodes) => nodes.map((node) => node.dataset.key));
    for (const [i, key] of ['', ...keys].entries()) {
      const fragment = await p.evaluate(
        async (id) => (await import('/studio-docs.js')).exportComponent(id),
        key,
      );
      expect(fragment.includes('data-portal-only')).toBe(false);
      await demo.setContent(fragment);
      await expect(demo.locator('.shop section')).toHaveCount(i ? 1 : count);
      expect(errors).toEqual([]);
      await p.keyboard.press('Escape');
    }
    await demo.close();
    await p.locator('#quick-theme').click();
    await p.evaluate(() => (document.documentElement.dir = 'rtl'));
    await p.setViewportSize({ width: 360, height: 780 });
    await expect
      .poll(() => p.locator('.shop').evaluate((el) => el.scrollWidth - el.clientWidth))
      .toBeLessThan(2);
    await p.setViewportSize({ width: 1560, height: 980 });
    await p.locator('#quick-theme').click();
    await p.evaluate(() => (document.documentElement.dir = 'ltr'));
  }
  const field = (k) => p.locator('.shop [data-f="' + k + '"]').first();
  const click = (name) => p.locator('.shop').getByRole('button', { name, exact: true }).first().click();
  const submit = () => p.locator('.shop dialog [type=submit]').click();
  await open(2);
  const bodyRows = p.locator('#exemplo-lista tbody tr');
  await expect(bodyRows).toHaveCount(10);
  await expect(bodyRows.first()).toContainText('Sérum facial');
  await expect(p.locator('#exemplo-margem strong')).toHaveText('65%');
  await click('Próxima página');
  await expect(bodyRows).toHaveCount(8);
  await expect(bodyRows.first()).toContainText('Suéter Merino');
  await click('Preço');
  await expect(bodyRows.first()).toContainText('$28,00');
  await click('Preço');
  await expect(bodyRows.first()).toContainText('$329,00');
  await click('Estoque baixo 4');
  await expect(bodyRows).toHaveCount(4);
  await p.locator('.column-menu summary').click();
  await p.locator('.column-menu').getByText('Margem').click();
  await expect(p.locator('thead')).not.toContainText('Margem');
  await p.keyboard.press('Escape');
  await p.getByLabel('Selecionar página', { exact: true }).check();
  await expect(p.locator('.batch')).toContainText('4 selecionados');
  await click('Limpar');
  await click('Todos 18');
  await field('limit').selectOption('1');
  await expect(bodyRows).toHaveCount(18);
  await bodyRows.first().locator('.eye').click();
  await expect(p.locator('.shop dialog')).toContainText('Casaco de lã');
  await p.keyboard.press('Escape');
  const download = p.waitForEvent('download');
  await click('Exportar CSV');
  expect((await download).suggestedFilename()).toBe('produtos.csv');
  await open(3);
  const gridItems = p.locator('#exemplo-grade article');
  await expect(gridItems).toHaveCount(12);
  const feature = gridItems.first().locator('.feature');
  await feature.click();
  await expect(feature).toHaveAttribute('aria-pressed', 'true');
  await click('Carregar mais · 6 restantes');
  await expect(gridItems).toHaveCount(18);
  await expect(p.locator('#exemplo-grade')).toContainText('1–18 de 18 produtos');
  await click('Estoque baixo 4');
  await expect(gridItems).toHaveCount(4);
  await expect(gridItems.first().locator('.size-list .empty')).toHaveCount(2);
  await gridItems.first().locator('.quick').click();
  await expect(p.locator('.grid-detail')).toContainText('Tamanho 41 esgotado');
  await click('Próximo');
  await expect(p.locator('.grid-detail')).toContainText('Casaco de lã');
  await click('Fechar');
  await p.getByLabel('Selecionar todos os exibidos').check();
  await expect(p.locator('.batch')).toContainText('4 selecionados');
  await click('Limpar');
  await click('Esgotados 2');
  await expect(gridItems).toHaveCount(2);
  await click('Lista');
  await p.waitForURL('**/lista-de-produtos');
  await open(0);
  const grid = p.locator('#exemplo-lista article');
  await expect(grid).toHaveCount(12);
  await expect(p.locator('.ring9')).toHaveText('55');
  await field('desc').fill('a'.repeat(80));
  await expect(p.locator('.ring9')).toHaveText('75');
  await click('Descartar');
  await click('Recolher tudo');
  await expect(p.locator('#exemplo-arvore tbody tr')).toHaveCount(6);
  await click('Expandir tudo');
  await expect(p.locator('#exemplo-arvore tbody tr')).toHaveCount(17);
  await click('Ocultas 2');
  await expect(grid).toHaveCount(2);
  await click('Todas 12');
  await field('find').fill('Tênis');
  await expect(grid).toHaveCount(1);
  await click('Ocultar');
  await expect(grid.getByText('Publicar')).toBeVisible();
  await click('Publicar');
  await field('find').fill('');
  await click('Crescimento');
  await p.locator('.block9').first().hover();
  await expect(p.locator('.block9 > span').first()).toContainText('48,2');
  await click('Repor');
  await expect(p.locator('.shop header')).toContainText('12 pendências');
  await click('Nova categoria');
  await field('name').fill('Teste de categoria');
  await click('Salvar');
  await open(1);
  const readiness = p.locator('#exemplo-prontidao strong');
  await expect(readiness).toHaveText('35');
  await expect(p.locator('.thumbs button')).toHaveCount(9);
  await click('Foto 2');
  await field('role').selectOption('0');
  await expect(p.locator('#exemplo-previa .shoe')).toHaveAttribute('aria-label', 'Lateral');
  await click('Preencher textos alternativos');
  await expect(p.locator('#exemplo-midia')).toContainText('9 de 9 descritas');
  await field('price').fill('129');
  await expect(p.locator('.breakdown')).toContainText('$62,36');
  await expect(p.locator('.breakdown')).toContainText('58%');
  await field('desc').fill('a'.repeat(120));
  await expect(readiness).toHaveText('70');
  await field('sizes').fill('44');
  await field('sizes').press('Enter');
  await expect(field('plainStock')).toHaveValue('32');
  await click('Remover 44');
  await expect(field('plainStock')).toHaveValue('24');
  await click('Agendado');
  await expect(field('date')).toBeVisible();
  await click('Rascunho');
  await field('name').fill('Tênis verde');
  await field('desc').fill('Descrição de teste');
  await p.keyboard.press('Control+a');
  await click('Negrito');
  await expect(p.locator('.rich b')).toHaveText('Descrição de teste');
  await field('price').fill('123');
  await field('cat').selectOption({ label: 'Teste de categoria' });
  await click('Publicar');
  await p.waitForURL('**/lista-de-produtos');
  await field('find').fill('Tênis verde');
  await expect(p.locator('.shop tbody tr')).toHaveCount(1);
  await click('Grade');
  await p.waitForURL('**/grade-de-produtos');
  await field('find').fill('Tênis verde');
  await click('Prévia rápida');
  await expect(p.locator('.shop dialog')).toContainText('$123,00');
  await open(4);
  await click('Novo projeto');
  await field('client').fill('Equipe');
  await field('name').fill('Teste de projeto');
  await field('due').fill('2027-01-03');
  await submit();
  await expect(p.locator('.shop .tiles')).toContainText('Teste de projeto');
  await open(5);
  await click('7D');
  await expect(p.locator('.shop .apexcharts-bar-area').first()).toBeAttached();
  await click('Último pagamento');
  await click('Reembolsar');
  await field('amount').fill('10');
  await submit();
  await expect(p.locator('#exemplo-distribuicao')).toContainText('€10,00');
  await open(7);
  await click('Aprovar');
  await expect(p.locator('#exemplo-ativos strong')).toHaveText('20');
  await click('Vendedor do mês');
  await click('Repassar agora');
  await submit();
  await expect(p.locator('#exemplo-repasse strong')).toHaveText('€0,00');
  await open(9);
  await p.locator('#exemplo-fila button').filter({ hasText: 'Manter' }).first().click();
  await expect(p.locator('#exemplo-moderacao strong')).toHaveText('2');
  await click('Responder');
  await click('Agradecimento');
  await submit();
  expect(errors).toEqual([]);
} finally {
  await browser.close();
  server.close();
}
