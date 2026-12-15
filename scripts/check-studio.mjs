import { chromium, expect } from '@playwright/test';
import axe from 'axe-core';
import { once } from 'node:events';
import { createProposalServer } from './serve-design-proposal.mjs';
import manifest from '../docs/design/catalog-navigation.json' with { type: 'json' };
const server = createProposalServer().listen(0, '127.0.0.1');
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
  p.setDefaultTimeout(4000);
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
    if (n === 1) {
      await p.locator('[data-key=receita] [data-op=tab]').last().click();
      await expect(p.locator('[data-key=receita] .plot:visible .apexcharts-xaxis-texts-g')).toContainText('T4');
      await p.locator('[data-op=approve]').first().click();
      await expect(p.locator('[data-approved]')).toContainText('1 / 3');
    }
    if (n === 2) {
      await p.locator('[data-op=region]:visible').first().click();
      await expect(p.locator('[data-region]:visible')).toContainText('América');
    }
    if (n === 3) {
      const pin = p.locator('[data-op=country]').first();
      await pin.click();
      await expect(p.locator('[data-key=diretorio] select').first()).toHaveValue(
        await pin.getAttribute('title'),
      );
    }
    if (n === 4) {
      await p.locator('.studio summary').filter({ hasText: 'Adicionar' }).click();
      await p.locator('.studio [data-op=new]').first().click();
      await p.locator('.studio dialog input').first().fill('Projeto local');
      await p.locator('.studio dialog [value=save]').click();
      await expect(p.locator('[data-task]').filter({ hasText: 'Projeto local' })).toHaveCount(1);
      const task = p.locator('[data-task]').first(),
        col = p.locator('[data-column]').last();
      const count = await col.locator('article').count();
      await task.dragTo(col);
      await expect(col.locator('article')).toHaveCount(count + 1);
    }
    const demo = await context.newPage();
    demo.on('pageerror', (e) => errors.push(e.stack));
    await p.bringToFront();
    for (const [i, trigger] of (await p.locator('.studio button[data-portal-only]').all()).entries()) {
      await trigger.click();
      const copy = p.locator('.studio-source .btn-primary');
      await expect(copy).toBeEnabled();
      if (!i) {
        await copy.click();
        await expect(p.locator('.studio-source [role=status]')).toHaveText('Código copiado.');
      }
      const fragment = i
        ? await p.locator('.studio-source code').textContent()
        : await p.evaluate(() => navigator.clipboard.readText());
      expect(fragment.includes('data-portal-only')).toBe(false);
      await demo.setContent(fragment);
      await expect(demo.locator('.studio section')).toHaveCount(i ? 1 : [12, 13, 12, 11][n - 1]);
      if (!i && n < 4) {
        await demo.bringToFront();
        await checkHover(demo, n);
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
