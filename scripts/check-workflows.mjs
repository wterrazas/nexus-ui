import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium, expect } from '@playwright/test';
import axe from 'axe-core';

const dist = resolve(process.argv[2] ?? 'dist');
const browser = await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });
try {
  for (const [width, theme, direction] of [[1440, 'dark', 'ltr'], [320, 'light', 'rtl']]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => {
      const { origin, pathname } = new URL(route.request().url());
      if (origin !== 'https://nexus.invalid' || pathname.startsWith('/api/')) return route.abort();
      const file = pathname === '/fluxos' ? '/fluxos/index.html' : pathname;
      return route.fulfill({ path: resolve(dist, '.' + file) });
    });
    await page.goto('https://nexus.invalid/fluxos');
    const app = page.locator('.workflow');
    await expect(app).toBeVisible();
    if (theme === 'light') await page.locator('#quick-theme').click();
    if (direction === 'rtl') await page.locator('#quick-direction').click();
    await expect(page.locator('html')).toHaveAttribute('data-bs-theme', theme);
    await expect(page.locator('html')).toHaveAttribute('dir', direction);
    await page.addScriptTag({ content: axe.source });
    async function audit() {
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      const issues = await page.evaluate(async () => (await window.axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      })).violations.map(v => [v.id, v.nodes.map(n => n.target)]));
      assert.deepEqual(issues, []);
    }
    const links = await app.locator('.workflow-directory a').evaluateAll(items => items.map(a => a.pathname));
    assert.equal(links.length, 62);
    assert.equal(new Set(links).size, 62);
    for (const link of links) await access(resolve(dist, '.' + link, 'index.html'));
    await audit();
    if (process.env.NEXUS_SCREENSHOTS) {
      await page.screenshot({ path: resolve(process.env.NEXUS_SCREENSHOTS, 'fluxos-' + width + '.png'), fullPage: true });
    }
    const button = (name, scope = app) => scope.getByRole('button', { name, exact: true });
    const subject = app.getByLabel('Assunto', { exact: true });
    const search = app.getByRole('searchbox');
    const ticket = app.locator('#NX-205');
    await button('Nova solicitação').press('Enter');
    await subject.fill('   ');
    await button('Revisar').click();
    await expect(subject).toBeFocused();
    await subject.fill('Ajustar cadastro');
    await app.getByRole('combobox', { name: 'Equipe' }).selectOption('Financeiro');
    await button('Revisar').click();
    await expect(app.locator('#summary')).toContainText('Ajustar cadastro · Financeiro');
    await audit();
    await button('Voltar').click();
    await expect(subject).toHaveValue('Ajustar cadastro');
    await button('Revisar').click();
    await button('Salvar').click();
    await expect(ticket).toBeFocused();
    await button('Editar', ticket).click();
    await subject.fill('=teste;"<b>texto</b>"');
    await button('Revisar').click();
    await button('Salvar').click();
    await expect(ticket.locator('b')).toHaveCount(0);
    await search.fill('inexistente');
    await expect(app.getByText('Nenhuma solicitação encontrada.')).toBeVisible();
    await expect(button('Exportar CSV')).toBeDisabled();
    await search.fill('nx-205');
    await app.getByRole('checkbox').check();
    await button('Processar', ticket).click();
    await expect(ticket).toContainText('Processando');
    await expect(ticket).toContainText('Falha');
    await button('Tentar novamente', ticket).click();
    await expect(ticket).toContainText('Concluída');
    await app.locator('.workflow-metric').last().click();
    await expect(app.locator('article')).toHaveCount(1);
    const pending = page.waitForEvent('download');
    await button('Exportar CSV').click();
    const csv = await readFile(await (await pending).path(), 'utf8');
    assert.ok(csv.includes("'=teste;") && csv.includes('NX-205') && !csv.includes('NX-203'));
    await button('Excluir', ticket).click();
    await expect(button('Cancelar')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(ticket).toBeVisible();
    await button('Excluir', ticket).click();
    await button('Confirmar exclusão').click();
    await expect(ticket).toHaveCount(0);
    await button('Limpar filtros').click();
    await expect(app.locator('article')).toHaveCount(4);
    await app.getByText('Histórico de operações').click();
    await expect(app.locator('#operations')).toContainText('NX-205 excluída');
    for (const summary of await app.locator('.workflow-directory summary').all()) await summary.click();
    await audit();
    for (let remaining = 4; remaining > 0; remaining--) {
      const row = app.locator('article').first();
      await button('Excluir', row).click();
      await button('Confirmar exclusão').click();
    }
    await expect(app.getByText('Fila vazia.', { exact: false })).toBeVisible();
    await expect(button('Exportar CSV')).toBeDisabled();
    await page.reload();
    await expect(app.locator('article')).toHaveCount(4);
    await page.goto('https://nexus.invalid/exemplos/' + theme + '/' + direction + '/conta-do-usuario.html');
    const action = page.locator('[data-account-action="suspend"]');
    const admin = page.locator('[data-account-admin]');
    for (const state of ['Suspensa', 'Ativa', 'Suspensa', 'Ativa']) {
      await action.press('Enter');
      await admin.locator('[value=cancel]').press('Enter');
      await action.press('Enter');
      await admin.locator('[value=confirm]').press('Enter');
      await expect(page.locator('[data-account-summary]')).toContainText(state);
      await expect(action).toBeFocused();
    }
    assert.deepEqual(errors, []);
    console.log(width, theme, direction, 'fluxo validado e 62 destinos disponíveis');
    await page.close();
  }
} finally {
  await browser.close();
}
