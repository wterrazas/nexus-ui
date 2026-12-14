import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { chromium, firefox } from '@playwright/test';
import axe from 'axe-core';
import pkg from '../package.json' with { type: 'json' };
import { governanceAssets } from '../governance/assets.mjs';
import { createProposalServer } from './serve-design-proposal.mjs';

const read = path => readFile(path, 'utf8');
const { components, libraryVersion } = JSON.parse(await read('dist/governance/v1/catalog.json'));
const manifest = JSON.parse(await read('dist/governance/v1/manifest.json'));
assert.equal(manifest.libraryVersion, pkg.version);
assert.equal(libraryVersion, pkg.version);
assert.deepEqual(manifest.exports, pkg.exports);
const index = await read('dist/llms.txt');
assert.equal(new Set(components.map(item => item.id)).size, 132);
assert.equal(new Set(components.flatMap(item => item.examples.map(e => e.id))).size, 937);
assert.equal(components.flatMap(item => item.examples.flatMap(e => e.variants)).length, 3681);
for (const item of components) {
  assert.ok(index.includes('](' + item.documentation + ')'));
  for (const name of item.modules) assert.ok(manifest.functions[name]);
  for (const e of item.examples) {
    assert.ok(e.demo.startsWith(item.documentation + '#exemplo-'));
    assert.equal(e.html, '/exemplos/' + item.id + '.html');
    assert.equal(new Set(e.variants.map(v => v.id)).size, e.variants.length);
  }
}

const project = await mkdtemp(join(tmpdir(), 'nexus-consumer-'));
const installer = resolve('dist' + manifest.installer);
function run(status, script, ...args) {
  const result = spawnSync(process.execPath, [script, ...args], { cwd: project, encoding: 'utf8' });
  assert.equal(result.status, status, result.stderr);
  return result.stdout;
}
try {
  await writeFile(join(project, 'package.json'), JSON.stringify({ dependencies: { 'nexus-ui': pkg.version } }));
  run(0, installer, '--check', '.');
  assert.deepEqual(await readdir(project), ['package.json']);
  const installed = join(project, 'node_modules', pkg.name);
  await mkdir(installed, { recursive: true });
  const tarball = resolve('artifacts', pkg.version, pkg.name + '-' + pkg.version + '.tgz');
  execFileSync('tar', ['-xzf', tarball, '--strip-components=1', '-C', installed]);
  run(0, installer, '--install', '.');
  assert.match(run(0, installer, '--install', '.'), /instalados: 0/);
  const first = components[0];
  const example = first.examples[0];
  for (const name of ['nexus-ui-design-system', 'nexus-ui-audit']) {
    const folder = join(project, '.agents/skills', name);
    const skill = join(folder, 'SKILL.md');
    assert.ok((await read(skill)).startsWith('---\nname: ' + name + '\ndescription: '));
    const script = join(folder, 'lookup.mjs');
    run(0, script, '--verify', join(installed, 'package.json'));
    await writeFile(join(project, 'wrong-version.json'), JSON.stringify({ name: pkg.name, version: '0.0.0' }));
    run(1, script, '--verify', 'wrong-version.json');
    run(1, script, '--verify', 'package.json');
    const args = [first.id, example.id];
    assert.deepEqual(JSON.parse(run(0, script, ...args, example.variants[0].id)), example);
    run(1, script, 'inexistente');
    run(1, script, ...args, 'inexistente');
    await writeFile(skill, 'custom');
    run(1, installer, '--install', '.');
    assert.equal(await read(skill), 'custom');
    await writeFile(skill, await read('governance/' + name + '/SKILL.md'));
  }
  await symlink(project, join(project, 'linked'));
  run(1, installer, '--install', 'linked');
} finally {
  await rm(project, { recursive: true, force: true });
}

const browser = process.env.NEXUS_TEST_FIREFOX === '1'
  ? await firefox.launch()
  : await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });
const server = createProposalServer();
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const base = 'http://127.0.0.1:' + server.address().port;
const site = createServer(async (req, res) => {
  const path = new URL(req.url, base).pathname;
  const file = path === '/ia/' ? '/ia/index.html' : path;
  const mime = { html: 'text/html', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css' };
  try {
    const data = await readFile('dist' + file);
    res.writeHead(200, { 'Content-Type': mime[file.split('.').at(-1)] ?? 'application/octet-stream' }).end(data);
  } catch {
    res.writeHead(404).end();
  }
});
site.listen(0, '127.0.0.1');
await once(site, 'listening');
try {
  for (const [path, data] of governanceAssets) {
    assert.equal(await read('dist' + path), data);
    assert.equal(await (await fetch(base + path)).text(), data);
  }
  for (const width of [1440, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(width === 320 ? 'http://127.0.0.1:' + site.address().port + '/ia/' : base + '/ia');
    await page.getByRole('heading', { name: 'IA e agentes' }).waitFor({ timeout: 5000 });
    if (width === 320) {
      await page.evaluate(() => {
        document.querySelector('#quick-theme').click();
        document.querySelector('#quick-direction').click();
      });
    }
    await page.waitForLoadState('networkidle');
    assert.deepEqual(await page.evaluate(() => {
      const root = document.documentElement;
      return [root.dataset.bsTheme, root.dir, root.scrollWidth];
    }), width === 320 ? ['light', 'rtl', width] : ['dark', 'ltr', width]);
    const links = await page.locator('main a').evaluateAll(items => items.map(a => a.pathname));
    assert.deepEqual(links.sort(), [...governanceAssets.keys()].sort());
    const [download] = await Promise.all([
      page.waitForEvent('download'), page.locator('main a[download]').click(),
    ]);
    assert.equal(await read(await download.path()), governanceAssets.get(manifest.installer));
    await page.addScriptTag({ content: axe.source });
    const issues = await page.evaluate(async () => (await window.axe.run({
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    })).violations.map(item => [item.id, item.nodes.map(n => n.target)]));
    assert.deepEqual(issues, []);
    if (process.env.NEXUS_SCREENSHOTS) await page.screenshot({ path: '/tmp/nexus-ia-' + width + '.png', fullPage: true });
    await page.close();
  }
} finally {
  site.close();
  server.close();
  await browser.close();
}
console.log('Contratos, instalação, consultas e portal de IA validados.');
