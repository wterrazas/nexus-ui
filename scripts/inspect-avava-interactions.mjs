import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { chromium, expect } from '@playwright/test';

const base = 'https://templates-preview.com/dashboard/avava-studioos/bootstrap/';
const cases = [
  ['datatables-basic', 'pesquisa-vazia-e-restauracao', async page => {
    const search = page.getByRole('searchbox', { name: 'Search Studio clients' });
    const table = page.locator('main table').first();
    const rows = table.locator('tbody tr');
    await expect(rows.nth(1)).toBeVisible();
    const initial = await rows.count();
    await search.fill('NexusUI_no_matching_record');
    await expect(rows.first().locator('td[colspan]')).toBeVisible();
    await search.fill('');
    await expect(rows).toHaveCount(initial);
  }],
  ['datatables-basic', 'paginacao-e-ordenacao', async page => {
    const table = page.locator('main table').first();
    const firstCell = table.locator('tbody tr').first().locator('td').first();
    const before = await firstCell.innerText();
    await page.getByRole('button', { name: 'Page 2', exact: true }).first().click();
    await expect(firstCell).not.toHaveText(before);
    const sorter = table.locator('.datatable-sorter').first();
    await sorter.click();
    const sorted = await firstCell.innerText();
    await sorter.click();
    await expect(firstCell).not.toHaveText(sorted);
  }],
  ['datatables-advanced', 'filtro-de-estado-e-reset', async page => {
    const filter = page.locator('main button[data-status]').nth(1);
    await filter.click();
    await expect(filter).toHaveClass(/\bactive\b/);
    await page.locator('main [data-filter-reset]').click();
    await expect(filter).not.toHaveClass(/\bactive\b/);
  }],
  ['datatables-row-grouping', 'troca-de-criterio-e-colapso', async page => {
    const tabs = page.locator('main [data-group-by]');
    const names = page.locator('main button.group-toggle');
    const initial = await names.first().innerText();
    await tabs.nth(1).click();
    await expect(names.first()).not.toHaveText(initial);
    await page.getByRole('button', { name: 'Collapse all' }).click();
    await expect(names.first()).toHaveAttribute('aria-expanded', 'false');
    await page.getByRole('button', { name: 'Expand all' }).click();
    await expect(names.first()).toHaveAttribute('aria-expanded', 'true');
  }],
  ['datatables-editable', 'edicao-em-celula-e-cancelamento', async page => {
    const price = page.locator('main table tbody tr').first().locator('td').nth(2);
    const value = await price.innerText();
    await price.dblclick();
    const editor = price.locator('input');
    await expect(editor).toBeVisible();
    await editor.fill('1234');
    await editor.press('Escape');
    await expect(price).toHaveText(value);
  }],
  ['datatables-extensions', 'visibilidade-de-colunas', async page => {
    const table = page.locator('main table').first();
    const headers = table.locator('thead th:visible');
    const before = await headers.count();
    await page.getByRole('button', { name: 'Columns' }).click();
    const choice = page.locator('main input[data-column]:enabled').first();
    await choice.uncheck();
    await expect(headers).toHaveCount(before - 1);
    await choice.check();
    await expect(headers).toHaveCount(before);
  }],
  ['datatables-extensions', 'exportacao-csv-local', async page => {
    const [download] = await Promise.all([
      page.waitForEvent('download', { timeout: 3500 }),
      page.getByRole('button', { name: 'CSV', exact: true }).click(),
    ]);
    expect(download.suggestedFilename()).toMatch(/\.csv$/i);
    expect(await download.failure()).toBeNull();
  }],
  ['form-date-pickers', 'calendario-data-e-intervalo', async page => {
    for (const [id, count] of [['dp-due', 1], ['dp-range', 2]]) {
      const input = page.locator('#' + id);
      const before = await input.inputValue();
      await input.click();
      const calendar = page.locator('.flatpickr-calendar.open');
      await expect(calendar).toBeVisible();
      const days = calendar.locator('.flatpickr-day:not(.flatpickr-disabled,.prevMonthDay,.nextMonthDay)');
      for (let index = 0; index < count; index += 1) await days.nth(index + 1).click();
      await expect(input).not.toHaveValue(before);
    }
  }],
  ['form-validation', 'estados-de-validez-sem-envio', async page => {
    const input = page.locator('#va-email');
    await input.fill('texto-sem-dominio');
    await page.keyboard.press('Tab');
    expect(await input.evaluate(element => element.validity.typeMismatch)).toBe(true);
    await input.fill('pessoa@example.invalid');
    expect(await input.evaluate(element => element.validity.valid)).toBe(true);
    await expect(page.locator('#fs-error')).toHaveClass(/\bis-invalid\b/);
    await expect(page.locator('#fs-warning')).toHaveClass(/\bis-warning\b/);
    await expect(page.locator('#fs-success')).toHaveClass(/\bis-valid\b/);
  }],
  ['charts-line-and-area', 'curva-do-grafico', async page => {
    const control = page.locator('main [data-curve]').nth(1);
    const path = page.locator('main .apexcharts-line-series path.apexcharts-line').first();
    await expect(path).toHaveAttribute('d', /[A-Z]/);
    const before = await path.getAttribute('d');
    await control.click();
    await expect(control).toHaveClass(/\bactive\b/);
    await expect(path).not.toHaveAttribute('d', before);
  }],
  ['maps-leaflet', 'filtro-de-marcadores', async page => {
    const markers = page.locator('main .leaflet-marker-pane > *');
    await expect(markers.first()).toBeAttached();
    const initial = await markers.count();
    const filter = page.locator('main [data-map-filter]').nth(1);
    await filter.click();
    await expect(filter).toHaveClass(/\bactive\b/);
    await expect(markers).not.toHaveCount(initial);
  }],
  ['ui-tooltips-and-popovers', 'tooltip-no-hover-e-popover-no-clique', async page => {
    const tooltip = page.locator('main button[data-bs-toggle=tooltip]').first();
    await tooltip.hover();
    await expect(page.locator('.tooltip.show')).toBeVisible();
    await page.mouse.move(0, 0);
    await expect(page.locator('.tooltip.show')).toHaveCount(0);
    await page.locator('main button[data-bs-toggle=popover]').first().click();
    await expect(page.locator('.popover.show')).toBeVisible();
  }],
  ['ui-buttons', 'carregamento-sem-mudar-largura', async page => {
    const panel = page.locator('main .card').filter({ has: page.getByText('States', { exact: true }) });
    const button = panel.locator('button.btn-primary');
    await page.evaluate(() => document.fonts.ready.then(() => null));
    const before = (await button.boundingBox()).width;
    await button.click();
    await expect(button).toBeDisabled();
    const inProgress = (await button.boundingBox()).width;
    await expect(button).toBeEnabled({ timeout: 3500 });
    if (Math.abs(inProgress - before) > 1) {
      return {
        result: 'divergence',
        reason: `A largura passou de ${before.toFixed(1)} para ${inProgress.toFixed(1)} CSS px durante o carregamento.`,
      };
    }
  }],
  ['ui-alerts', 'dispensar-alerta', async page => {
    const alert = page.locator('main .alert-dismissible:visible').first();
    const dismissible = page.locator('main .alert-dismissible:visible');
    const count = await dismissible.count();
    await alert.locator('button[data-bs-dismiss=alert]').click();
    await expect(dismissible).toHaveCount(count - 1);
  }],
  ['ui-modals', 'teclado-e-retorno-de-foco', async page => {
    const launcher = page.locator('main button[data-bs-target="#modal-sm"]').first();
    await launcher.focus();
    await launcher.press('Enter');
    const dialog = page.locator('#modal-sm');
    await expect(dialog).toBeVisible();
    expect(await dialog.evaluate(el => el.contains(document.activeElement))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(launcher).toBeFocused();
  }],
  ['ui-toasts', 'exibicao-e-fechamento-local', async page => {
    const control = page.locator('main button[data-show-toast]').first();
    const id = (await control.getAttribute('data-show-toast')).replace(/^#/, '');
    await control.click();
    const toast = page.locator(`[id="${id}"].toast`);
    await expect(toast).toBeVisible();
    await toast.getByRole('button', { name: 'Close' }).click();
    await expect(toast).toBeHidden();
  }],
  ['app-calendar', 'alternancia-de-calendario-e-dialogo', async page => {
    const list = page.locator('main [data-cal-view]').last();
    await list.click();
    await expect(list).toHaveClass(/\bactive\b/);
    await page.locator('main [data-new-event]').click();
    const modal = page.locator('.modal.show').filter({ has: page.locator('#ev-name') });
    await expect(modal).toBeVisible();
    await modal.locator('[data-bs-dismiss=modal]').first().click();
    await expect(modal).toHaveCount(0);
  }],
  ['ext-treeview', 'expandir-e-recolher-subarvores', async page => {
    const summary = page.locator('main details').first();
    await page.getByRole('button', { name: 'Expand all', exact: true }).click();
    await expect(summary).toHaveAttribute('open', '');
    await page.getByRole('button', { name: 'Collapse all', exact: true }).click();
    await expect(summary).not.toHaveAttribute('open', '');
  }],
  ['form-selects', 'selecao-de-cidade-dependente', async page => {
    const country = page.getByLabel('Shoot country', { exact: true });
    const city = page.getByLabel('City', { exact: true });
    await expect(city).toBeDisabled();
    await country.selectOption({ label: 'Norway' });
    await expect(city).toBeEnabled();
    await expect.poll(() => city.locator('option').count()).toBeGreaterThan(1);
    await country.selectOption({ index: 0 });
    await expect(city).toBeDisabled();
  }],
  ['form-checkboxes-and-radios', 'escolha-coletiva-e-indeterminada', async page => {
    const master = page.locator('main input[data-check-all]');
    const children = page.locator('main input[type=checkbox][name="deliverable[]"]');
    expect(await children.count()).toBe(5);
    await master.check();
    for (const child of await children.all()) await expect(child).toBeChecked();
    await children.first().uncheck();
    await expect.poll(() => master.evaluate(input => input.indeterminate)).toBe(true);
  }],
  ['form-switches', 'notificacoes-com-opcoes-dependentes', async page => {
    const parent = page.locator('main input[data-switch-parent]');
    const children = page.locator('#dep-children input[type=checkbox]');
    expect(await children.count()).toBe(3);
    await parent.uncheck();
    for (const child of await children.all()) await expect(child).toBeDisabled();
    await parent.check();
    for (const child of await children.all()) await expect(child).toBeEnabled();
  }],
  ['form-file-upload', 'anexo-de-exemplo-local', async page => {
    const button = page.getByRole('button', { name: 'Add sample files', exact: true });
    const card = page.locator('main .card').filter({ has: button });
    const removable = card.getByRole('button', { name: /remove/i });
    const initial = await removable.count();
    await button.click();
    await expect.poll(() => removable.count()).toBeGreaterThan(initial);
    const next = await removable.count();
    await removable.first().click();
    await expect(removable).toHaveCount(next - 1);
  }],
  ['auth-login', 'alternar-visibilidade-da-senha-sem-autenticar', async page => {
    const input = page.getByLabel('Password', { exact: true });
    const toggle = page.locator('main button[data-password-toggle]').first();
    await expect(input).toHaveAttribute('type', 'password');
    await toggle.click();
    await expect(input).toHaveAttribute('type', 'text');
    await toggle.click();
    await expect(input).toHaveAttribute('type', 'password');
    await expect(input).toHaveValue('');
  }],
  ['wizard-numbered', 'avanco-e-retorno-sem-envio', async page => {
    const step = page.locator('main [data-wizard-next]').first();
    const personal = page.locator('#num-first');
    await expect(personal).toBeHidden();
    await step.click();
    await expect(personal).toBeHidden();
    await page.locator('#num-username').fill('pessoateste');
    await page.locator('#num-email').fill('pessoa@example.invalid');
    await page.locator('#num-password').fill('ExemploLocal156!');
    await page.locator('#num-role').selectOption({ index: 1 });
    await step.click();
    await expect(personal).toBeVisible();
    await page.locator('main [data-wizard-prev]').first().click();
    await expect(personal).toBeHidden();
    await expect(page.locator('#num-email')).toHaveValue('pessoa@example.invalid');
  }],
];

const output = process.env.BENCHMARK_SCENARIO_OUTPUT ?? '.benchmark/scenarios.json';
const focus = process.env.BENCHMARK_SCENARIO;
const requested = focus ? new Set(focus.split(',').map(item => item.trim())) : null;
const selected = cases.filter(([, scenario]) => !requested || requested.has(scenario));
if (requested && selected.length !== requested.size) throw new Error('Cenário desconhecido: ' + focus);
const previous = focus ? await readFile(output, 'utf8').then(JSON.parse).catch(error => {
  if (error.code !== 'ENOENT') throw error;
  return null;
}) : null;
const browser = await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });
const checks = [];
try {
  for (const [route, scenario, check] of selected) {
    const url = base + route + '.html';
    const context = await browser.newContext({
      viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce',
      ignoreHTTPSErrors: process.env.BENCHMARK_IGNORE_HTTPS === '1',
    });
    try {
      await context.route('**/*', requestRoute => {
        const request = requestRoute.request();
        const navigation = request.isNavigationRequest() && !request.frame().parentFrame();
        if (request.method() !== 'GET' || (navigation && request.url() !== url)) return requestRoute.abort();
        return requestRoute.continue();
      });
      const page = await context.newPage();
      page.setDefaultTimeout(2500);
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 18000 });
      const outcome = await check(page);
      checks.push({ route: route + '.html', scenario, result: 'observed', ...outcome });
    } catch (error) {
      checks.push({ route: route + '.html', scenario, result: 'pending', reason: error.message.split('\n').find(Boolean) });
    } finally {
      console.log(JSON.stringify(checks.at(-1)));
      await context.close();
    }
    await new Promise(resolve => setTimeout(resolve, 600));
  }
} finally {
  await browser.close();
}
await mkdir(dirname(output), { recursive: true });
const byScenario = new Map([...(previous?.checks ?? []), ...checks].map(item => [item.scenario, item]));
const ordered = cases.flatMap(([, scenario]) => byScenario.has(scenario) ? [byScenario.get(scenario)] : []);
await writeFile(output, JSON.stringify({ viewport: [1440, 960], checks: ordered }, null, 2) + '\n');
