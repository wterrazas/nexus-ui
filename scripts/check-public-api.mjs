import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from '@playwright/test';
import contract from 'nexus-ui/contracts.json' with { type: 'json' };

const temp = await mkdtemp(join(tmpdir(), 'nexus-contracts-'));
const root = join(temp, 'node_modules/nexus-ui');
let browser;
try {
  await mkdir(root, { recursive: true });
  const tar = execFileSync('npm', ['pack', '--silent', '--pack-destination', temp], { encoding: 'utf8' }).trim().split('\n').at(-1);
  execFileSync('tar', ['-xf', join(temp, tar), '-C', root, '--strip-components=1']);
  const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
  assert.deepEqual(pkg.exports, contract.exports);
  for (const key of Object.keys(contract.exports)) {
    const actual = execFileSync(process.execPath, ['--input-type=module', '-e',
      'console.log(import.meta.resolve(process.argv[1]))', pkg.name + key.slice(1)], { cwd: temp, encoding: 'utf8' });
    await readFile(new URL(actual.trim()));
  }
  browser = await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });
  const page = await browser.newPage();
  await page.route('**/*', route => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/') return route.fulfill({ contentType: 'text/html', body: '<main></main>' });
    return route.fulfill({ path: join(root, path) });
  });
  await page.goto('https://nexus.invalid/');
  await page.addStyleTag({ url: '/packages/tokens/index.css' });
  const { themes } = JSON.parse(await readFile(join(root, contract.exports['./tokens.json']), 'utf8'));
  await page.evaluate(async ({ contract, themes }) => {
    const root = document.querySelector('main');
    for (const [key, names] of Object.entries(contract.functions)) {
      const api = await import('/' + contract.exports[key].slice(2));
      for (const name of names.filter(name => name.startsWith('mount'))) {
        for (let i = 0; i < 2; i++) {
          const dispose = api[name](root);
          if (typeof dispose !== 'function') throw Error(name);
          dispose();
        }
      }
    }
    for (const [theme, values] of Object.entries(themes)) {
      root.dataset.bsTheme = theme;
      const styles = getComputedStyle(root);
      for (const [key, expected] of Object.entries(values)) {
        if (styles.getPropertyValue('--' + key).trim() !== String(expected)) throw Error(theme + ' ' + key);
      }
    }
  }, { contract, themes });
  console.log('Pacote validado em consumidor isolado, incluindo montagem, descarte e CSS dos dois temas.');
} finally {
  await browser?.close();
  await rm(temp, { recursive: true, force: true });
}
