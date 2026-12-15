import assert from 'node:assert/strict';
import { once } from 'node:events';
import { chromium, firefox } from '@playwright/test';
import { createProposalServer } from './serve-design-proposal.mjs';
import manifest from '../docs/design/catalog-navigation.json' with { type: 'json' };

const server = createProposalServer().listen(0, '127.0.0.1');
await once(server, 'listening');
const origin = 'http://127.0.0.1:' + server.address().port;
const path = manifest.entries.find(e => e.source === 'AV-M140').route;
try {
  for (const engine of [chromium, firefox]) {
    const browser = await engine.launch();
    try {
      const page = await browser.newPage({ viewport: { width: 1440, height: 946 } });
      page.setDefaultTimeout(6000);
      await page.goto(origin);
      for (const [mode, system, expected] of [
        ['light', 'dark', 'light'], ['dark', 'light', 'dark'],
        ['system', 'light', 'light'], ['system', 'dark', 'dark'], ['invalid', 'light', 'dark'],
      ]) {
        await page.emulateMedia({ colorScheme: system });
        await page.evaluate(mode => localStorage.setItem('nexus-ui:appearance:v1',
          mode === 'invalid' ? '{' : JSON.stringify({ mode })), mode);
        const gate = Promise.withResolvers();
        await page.route('**/proposal.js', async route => {
          await gate.promise;
          await route.continue();
        }, { times: 1 });
        try {
          await page.goto(origin + path, { waitUntil: 'commit' });
          await page.waitForSelector('.sidebar', { state: 'visible' });
          await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done()))));
          assert.equal(await page.locator('html').getAttribute('data-bs-theme'), expected);
          assert.equal(await page.locator('body').evaluate(el => getComputedStyle(el).backgroundColor),
            expected === 'light' ? 'rgb(238, 241, 245)' : 'rgb(17, 18, 25)');
        } finally { gate.resolve(); }
        const active = page.locator('#catalog-nav .menu-section > a[aria-current]');
        await active.waitFor();
        assert.equal(await page.locator('html').getAttribute('data-bs-theme'), expected);
        assert.equal(await active.evaluate(el => getComputedStyle(el).backgroundColor),
          expected === 'light' ? 'rgb(244, 247, 249)' : 'rgb(28, 34, 46)');
        if (engine === chromium && mode === expected) {
          await active.evaluate(el => el.scrollIntoView({ block: 'center' }));
          const { x,y,width,height } = await active.boundingBox();
          await page.screenshot({ path: '/tmp/nexus-selected-' + mode + '.png', clip: { x:x-14, y:y-6, width:width+28, height:height+12 } });
        }
        console.log(engine.name(), mode, expected);
      }
    } finally { await browser.close(); }
  }
} finally { server.close(); }
