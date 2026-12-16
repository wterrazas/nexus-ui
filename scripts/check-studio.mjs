import { chromium, expect } from '@playwright/test';
import axe from 'axe-core';
import { once } from 'node:events';
import { createProposalServer } from './serve-design-proposal.mjs';
import manifest from '../docs/design/catalog-navigation.json' with { type: 'json' };
const server = createProposalServer().listen(0, '127.0.0.1');
async function checkFiles(p) {
  const files = ['manual.pdf', 'campanha.docx', 'ativos.zip'];
  for (const [i, name] of files.entries()) {
    await p.locator('[data-op=file]').nth(i).click();
    const [download] = await Promise.all([p.waitForEvent('download'), p.locator('[data-op=save]').click()]);
    expect(download.suggestedFilename()).toBe(name);
    expect(await download.failure()).toBeNull();
    await p.keyboard.press('Escape');
  }
}
async function checkRecords(p, n) {
  const op = (x) => p.locator('[data-op="' + x + '"]').first();
  const dialog = p.locator('.studio dialog');
  const save = async (index, values, cancel = false) => {
    await p.locator('.studio summary').filter({ hasText: 'Adicionar' }).click();
    await p.locator('.tools [data-op=new]').nth(index).click();
    const fields = dialog.locator('input,select');
    await expect(fields).toHaveCount(values.length);
    for (const [i, v] of values.entries()) if (v !== null) await fields.nth(i).fill(v);
    await dialog
      .locator(cancel ? '[value=cancel]' : '[value=save]')
      .first()
      .click();
    await expect(dialog).not.toBeVisible();
  };
  if (n === 1) {
    await p.locator('.top-profile').click();
    await expect(p.locator('#account-menu')).toBeVisible();
    await p.keyboard.press('Escape');
    await p.locator('#alerts-toggle').click();
    await p.locator('#mark-alerts').click();
    await expect(p.locator('#studio-alerts small')).toHaveText('0 novas');
    await p.keyboard.press('Escape');
    await expect(p.locator('.days .chosen')).toHaveText('16');
    await op('forward').click();
    await expect(p.locator('#exemplo-calendario h2')).toContainText('2027');
    await op('back').click();
    await op('page-next').click();
    await expect(p.locator('[data-top] .pane:visible')).toContainText('7–12');
    await op('page-back').click();
    await op('bill-0').click();
    await op('option1').click();
    await expect(p.locator('[data-bills]')).toContainText('$60.800');
    await op('bill-0').click();
    await op('option1').click();
    await expect(p.locator('[data-bills]')).toContainText('$48.000');
  }
  if (n === 2) {
    await save(0, ['Descartar', '4'], true);
    await expect(p.locator('[data-work]')).not.toContainText('Descartar');
    await save(0, ['Tarefa local', '4']);
    await expect(p.locator('[data-work]')).toContainText('Tarefa local');
    await op('give-2').click();
    await expect(p.locator('[data-work]')).toContainText('129 de 200');
    await save(1, ['Empresa local', null, '3400']);
    await expect(p.locator('[data-accounts]')).toContainText('Empresa local');
    await save(2, [null, '1000', null]);
    await expect(p.locator('[data-payments]')).toContainText('$29.970');
  }
  if (n === 3) {
    await save(0, ['Empresa local', null, null, null, '123']);
    await expect(p.locator('[data-directory]')).toContainText('Empresa local');
    await save(1, [null, 'Revisão local', '16:00', null]);
    await expect(p.locator('[data-calls]')).toContainText('Revisão local');
    await save(2, [null, null]);
    await expect(p.locator('[data-risk]')).toContainText('$116 mil');
  }
  if (n === 4) {
    await save(0, ['Cliente local', 'Projeto local', null, null, null, '25']);
    for (const selector of ['[data-task]', '.timeline:visible', '[data-margin]'])
      await expect(p.locator(selector).filter({ hasText: 'Projeto local' }).first()).toBeVisible();
    await expect(p.locator('[data-totals]')).toContainText('$375 mil');
    await save(1, [null, '4']);
    await expect(p.locator('[data-hours]')).toContainText('220 h');
    await save(2, [null, null, 'Entrega local']);
    await expect(p.locator('[data-count]')).toContainText('0 de 7');
    await expect(p.locator('[data-deadlines]')).toContainText('Entrega local');
  }
}
async function checkHover(page, n) {
  const [key, slot, count, expected] = [
    null,
    ['receita', 7, 11, ['Ago', 'Este ano', '$52k', 'Ano anterior', '$34k']],
    [
      'comparativo',
      7.5,
      12,
      ['Ago', 'Receita', '$46k', 'Despesas', '$30k', 'Lucro', '$16k', 'Ano anterior', '$41k'],
    ],
    ['comparacao', 7.5, 12, ['Jun', 'Novos', '2', 'Recorrentes', '7']],
  ][n];
  const c = page.locator('[data-key=' + key + '] .plot:visible');
  await c.scrollIntoViewIfNeeded();
  await page.waitForTimeout(650);
  const r = await c.locator('.apexcharts-grid').first().boundingBox();
  await page.mouse.move(r.x + (r.width * slot) / count, r.y + r.height * 0.45);
  const tooltip = c.locator('.apexcharts-tooltip.apexcharts-active');
  for (const value of expected) await expect(tooltip).toContainText(value);
  // SVG vertical lines have a zero-width bounding box even when painted.
  const guide = c.locator('.apexcharts-xcrosshairs.apexcharts-active').first();
  await expect(guide).toBeAttached();
  expect(Number(await guide.getAttribute('x'))).toBeGreaterThan(0);
  await page.mouse.move(1, 1);
  await expect(tooltip).toHaveCount(0);
}
await once(server, 'listening');
const browser = await chromium.launch();
try {
  const context = await browser.newContext({ permissions: ['clipboard-write', 'clipboard-read'] });
  const p = await context.newPage();
  p.setDefaultTimeout(15000);
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.stack));
  for (const n of [1, 2, 3, 4]) {
    const entry = manifest.entries.find((e) => e.source === 'AV-M00' + (n + 3));
    await p.setViewportSize({ width: 1440, height: 960 });
    await p.goto('http://127.0.0.1:' + server.address().port + entry.route, { waitUntil: 'networkidle' });
    console.log(n, errors);
    if (n < 4) {
      await checkHover(p, n);
      await p.locator('#quick-theme').click();
      await checkHover(p, n);
      await p.locator('#quick-theme').click();
    } else {
      const project = p.locator('.lane button:visible').nth(3);
      await project.hover();
      await expect(project.locator('[role=tooltip]')).toBeVisible();
      await expect(project.locator('[role=tooltip]')).toContainText('12% concluído');
    }
    await expect(p.locator('.studio section')).toHaveCount([12, 13, 12, 11][n - 1]);
    await p.addScriptTag({ content: axe.source });
    for (const width of [1440, 320]) {
      await p.setViewportSize({ width, height: 900 });
      if (width === 320) await p.locator('#quick-theme').click();
      const issues = await p.evaluate(async () =>
        (
          await axe.run(document.querySelector('.studio'), {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
          })
        ).violations.map((v) => [v.id, v.nodes.length, v.nodes[0].target, v.nodes[0].failureSummary]),
      );
      expect(issues).toEqual([]);
      expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      if (width === 320) await p.locator('#quick-theme').click();
    }
    await p.setViewportSize({ width: 1440, height: 960 });
    if (n === 2) {
      const card = (key) => p.locator('[data-key="' + key + '"]');
      const select = async (key, label) =>
        card(key).getByRole('button', { name: label, exact: true }).click();
      await select('meta', 'Lento');
      await expect(card('meta').locator('.pane:not([hidden])')).toContainText('$69.050');
      await select('funil', '30D');
      await expect(card('funil').locator('.pane:visible')).toContainText('33 clientes');
      await select('pagamentos', '7 dias');
      await expect(card('pagamentos').locator('[data-payments]>.switch>.pane:visible')).toContainText(
        '$40.370',
      );
      await select('regioes', 'Crescimento');
      await expect(p.locator('[data-op=region]:visible').first()).toHaveText('Ásia-Pacífico');
      await select('regioes', 'Receita');
      await select('saude-clientes', 'Saudáveis 3');
      await expect(card('saude-clientes').locator('tbody:visible tr')).toHaveCount(3);
      await select('capacidade', 'Redefinir');
      await p.locator('[data-op=assign]').click();
      await expect(p.locator('[data-work]')).toContainText('Tudo atribuído');
      await select('capacidade', 'Redefinir');
      await select('comparativo', 'Lucro');
      await expect(p.locator('[data-op=series-2]:visible')).toHaveAttribute('aria-pressed', 'false');
      await select('comparativo', 'Lucro');
    }
    if (n === 4) {
      const card = (key) => p.locator('[data-key="' + key + '"]');
      const choose = async (key, name) => card(key).getByRole('button', { name, exact: true }).click();
      await choose('cronograma', 'Digital');
      await expect(p.locator('.lane:visible')).toHaveCount(3);
      await choose('cronograma', 'Todos');
      await choose('tempo', 'Mês');
      await expect(p.locator('[data-hours] .pane:visible')).toContainText('910 h');
      await choose('tempo', 'Esta semana');
      await choose('capacidade', 'Reequilibrar');
      await expect(p.locator('.heat-note')).toContainText('Olivia');
      await expect(p.locator('[data-heat]')).toContainText('118%');
      await card('espera').locator('button').first().click();
      await expect(card('espera').locator('button').first()).toBeDisabled();
      const toggle = card('margem').locator('input');
      await toggle.check();
      await expect(p.locator('[data-margin] tbody tr')).toHaveCount(3);
      await expect(p.locator('[data-totals]')).toContainText('$350 mil');
      await toggle.uncheck();
    }
    await checkRecords(p, n);
    if (n === 1) await checkFiles(p);
    if (n === 1) {
      await p.locator('[data-key=receita] [data-op=tab]').last().click();
      await expect(p.locator('[data-key=receita] .plot:visible .apexcharts-xaxis-texts-g')).toContainText(
        'T4',
      );
      await p.locator('[data-op=approve]').first().click();
      await expect(p.locator('[data-approved]')).toContainText('1 / 3');
    }
    if (n === 2) {
      await p.locator('[data-op=region]:visible').first().click();
      await expect(p.locator('[data-region]:visible')).toContainText('América');
    }
    if (n === 3) {
      const op = (key) => p.locator('[data-op="' + key + '"]');
      await op('nps').nth(1).click();
      await expect(p.locator('[data-nps]')).toContainText('64 respostas');
      await op('duration').last().click();
      await expect(op('slot').first()).toHaveText('15:00–16:00');
      await op('compare').click();
      await expect(p.locator('[data-key=comparacao] .apexcharts-legend:visible')).toContainText(
        'Novos · ano anterior',
      );
      await op('compare').click();
      await op('page1').click();
      await expect(p.locator('[data-directory]')).toContainText('Neon');
      await op('metric').last().click();
      await expect(p.locator('.map-info')).toContainText('+41%');
      await expect(p.locator('.countries path')).toHaveCount(13);
      await op('zoom').first().click();
      await expect(p.locator('[data-scale]')).toHaveText('125%');
      await op('zoom').last().click();
      const pin = p.locator('[data-op=country]').first();
      await pin.hover();
      // checkRecords added a US client with $123 mil of annual revenue.
      await expect(p.locator('.map-tooltip')).toContainText('$853 mil');
      await pin.click();
      await expect(p.locator('[data-key=diretorio] select').first()).toHaveValue(
        await pin.getAttribute('title'),
      );
    }
    if (n === 4) {
      const task = p.locator('[data-task]').first(),
        col = p.locator('[data-column]').last();
      const count = await col.locator('article').count();
      await task.dragTo(col);
      await expect(col.locator('article')).toHaveCount(count + 1);
    }
    const demo = await context.newPage();
    demo.on('pageerror', (e) => errors.push(e.stack));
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
      await expect(demo.locator('.studio section')).toHaveCount(i ? 1 : [12, 13, 12, 11][n - 1]);
      if (n === 3 && key === 'mapa') {
        await expect(demo.locator('.countries path')).toHaveCount(13);
        await demo.locator('[data-op=metric]').nth(1).click();
        await expect(demo.locator('.map-info strong')).toHaveText('59');
      }
      if (!i && n < 4) {
        await demo.bringToFront();
        await checkHover(demo, n);
        if (n === 1) await checkFiles(demo);
        await p.bringToFront();
      }
      expect(errors).toEqual([]);
      await p.keyboard.press('Escape');
    }
    await demo.close();
  }
} finally {
  await browser.close();
  server.close();
}
