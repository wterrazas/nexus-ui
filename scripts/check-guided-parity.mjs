import { chromium, expect } from '@playwright/test';
import { resolve } from 'node:path';
import axe from 'axe-core';
import { componentFamilies } from '../apps/design-proposal/component-examples.js';

async function audit(page) {
  const issues = await page.evaluate(async () => (await window.axe.run({
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
  })).violations.map(v => [v.id, v.nodes.map(n => n.target)]));
  expect(issues).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(page.viewportSize().width);
}

async function timeline(page) {
  const opener = page.locator('[data-open-timeline]');
  await expect(page.locator('[data-nexus-expanded-timeline] > p')).toContainText('NX-204');
  await opener.press('Enter');
  const dialog = page.locator('dialog[open]');
  await expect(dialog.locator('button')).toBeFocused();
  await expect(dialog.locator('time')).toHaveCount(6);
  await audit(page);
  for (const id of ['expanded', 'history']) {
    for (const month of [10, 11, 12]) {
      const hash = '#' + id + '-2026-' + month;
      await page.locator('a[href="' + hash + '"]').press('Enter');
      await expect(page.locator(hash)).toBeFocused();
    }
    if (id === 'expanded') {
      await dialog.evaluate(el => el.addEventListener('close', () => { el.dataset.closed = 'true'; }, { once: true }));
      await page.keyboard.press('Escape');
      await expect(page.locator('dialog[data-closed]')).toHaveCount(1);
      await expect(opener).toBeFocused();
    }
  }
  const form = page.locator('[data-nexus-chronology]');
  for (const [key, count] of Object.entries({ '': 6, file: 1, payment: 1, team: 1, comment: 1, milestone: 2 })) {
    await form.locator('[name=category]').selectOption(key);
    const rows = form.locator('li:visible');
    await expect(rows).toHaveCount(count);
    if (key) await expect(form.locator('li:visible[data-category="' + key + '"]')).toHaveCount(count);
  }
  await expect(form.locator('li:visible').first()).toContainText('Entrega aprovada');
  await form.locator('[name=order]').selectOption('oldest');
  await expect(form.locator('li:visible').first()).toContainText('Cronograma aprovado');
  await form.locator('input').fill('COORDENACAO');
  await expect(form.locator('li:visible')).toHaveCount(1);
  await form.locator('input').fill('inexistente');
  await expect(form.getByRole('status')).toHaveText('Nenhum evento encontrado.');
}

async function tour(page) {
  const groups = page.locator('[data-nexus-guide]');
  await expect(groups).toHaveCount(5);
  for (const [index, count] of [1, 4, 5, 1, 1].entries()) {
    const root = groups.nth(index);
    const openers = root.locator('[data-guide-start]');
    const panel = root.locator('[data-guide-panel]');
    await expect(openers).toHaveCount(count);
    for (let n = 0; n < count; n++) {
      const button = openers.nth(n);
      await button.press('Enter');
      await expect(panel).toBeFocused();
      const current = root.locator('[data-guide-step]:visible');
      if (count > 1) await expect(current.locator('h4')).toHaveText((await button.innerText()).replace('Orientar: ', ''));
      if (index !== 3) await expect(root.locator('[data-highlighted]')).toHaveAttribute('data-guide-target', await current.getAttribute('data-guide-step'));
      if (index === 0) {
        await audit(page);
        await panel.locator('[data-guide-action=next]').click();
        await expect(current.locator('h4')).toHaveText('Criar primeira fatura fictícia');
        await panel.locator('[data-guide-action=previous]').click();
        await expect(panel.locator('[data-guide-action=previous]')).toBeDisabled();
      }
      if (index === 3) {
        await panel.locator('[data-guide-action=next]').click();
        await expect(root.getByRole('status')).toHaveText('Tour concluído.');
      } else await page.keyboard.press('Escape');
      await expect(button).toBeFocused();
      await expect(root.locator('[data-highlighted]')).toHaveCount(0);
    }
  }
  const settings = groups.last();
  for (const mode of ['buttons', 'clear', 'target']) {
    await settings.locator('select').selectOption(mode);
    await settings.locator('[data-guide-start]').click();
    await expect(settings).toHaveAttribute('data-guide-active', mode);
    await settings.locator('[data-highlighted]').click();
    await expect(settings.locator('[data-guide-position]')).toHaveText(mode === 'target' ? 'Etapa 2 de 3' : 'Etapa 1 de 3');
    await settings.locator('[data-guide-action=close]').click();
    await expect(settings.getByRole('status')).toHaveText('Tour dispensado.');
  }
}

const browser = await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });
try {
  for (const [id, verify] of [['linha-do-tempo-ampla', timeline], ['orientacao-guiada', tour]]) {
    for (const [width, height, theme, dir] of [[1440, 900, 'dark', 'ltr'], [320, 500, 'light', 'rtl']]) {
      for (const standalone of [false, true]) {
        console.log(id, width, standalone ? 'HTML' : 'portal');
        const path = standalone ? '/exemplos/' + theme + '/' + dir + '/' + id + '.html' : componentFamilies[id].route;
        const page = await browser.newPage({ viewport: { width, height }, offline: true });
        page.setDefaultTimeout(5000);
        await page.route('**/*', route => {
          const url = new URL(route.request().url());
          if (url.host !== 'nexus.invalid') return route.abort();
          const file = url.pathname + (!standalone && url.pathname === path ? '/index.html' : '');
          return route.fulfill({ path: resolve('dist', '.' + file) });
        });
        await page.goto('https://nexus.invalid' + path);
        await page.locator('[data-open-timeline], [data-guide-start]').first().waitFor();
        if (!standalone && dir === 'rtl') {
          await page.evaluate(() => {
            document.querySelector('#quick-theme').click();
            document.querySelector('#quick-direction').click();
          });
        }
        await page.waitForLoadState('networkidle');
        await expect(page.locator('html')).toHaveAttribute('dir', dir);
        await expect(page.locator('html')).toHaveAttribute('data-bs-theme', theme);
        await page.addScriptTag({ content: axe.source });
        await audit(page);
        await verify(page);
        await page.close();
      }
    }
  }
} finally {
  await browser.close();
}
