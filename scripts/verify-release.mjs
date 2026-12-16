import { execFileSync } from 'node:child_process';
import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
import pkg from '../package.json' with { type: 'json' };

const out = resolve('artifacts', pkg.version);
await mkdir(out, { recursive: true });
const steps = [];
function run(...args) {
  console.log('▶', args.join(' '));
  execFileSync(args[0], args.slice(1), { stdio: 'inherit' });
  steps.push(args.join(' '));
}
const npm = name => run('npm', 'run', name);
const result = { version: pkg.version, node: process.version, steps, passed: false };
try {
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
  if (process.env.CI_COMMIT_TAG) assert.equal(process.env.CI_COMMIT_TAG, 'v' + pkg.version);
  assert.ok((await readFile('CHANGELOG.md', 'utf8')).includes('## ' + pkg.version + ' '));
  run('npm', 'ls', '--all', '--omit=dev');
  run('npm', 'audit', '--omit=dev', '--audit-level=high');
  run('npm', 'audit', '--prefix', 'consumers/angular', '--audit-level=high');
  for (const dir of ['scripts', 'packages', 'apps/design-proposal', 'consumers']) {
    for (const file of await readdir(dir, { recursive: true })) {
      if (/\.m?js$/.test(file) && !file.includes('node_modules/')) run('node', '--check', dir + '/' + file);
    }
  }
  npm('tokens:check');
  npm('tokens:build');
  run('node', '--test', '--test-isolation=none');
  npm('sites:build');
  run('python3', 'governance/check.py');
  run('python3', 'governance/gitlab/check.py');
  npm('release:build');
  assert.equal(await readFile(resolve(out, 'SHA256SUMS'), 'utf8'),
    await readFile(resolve('release', pkg.version, 'SHA256SUMS'), 'utf8'), 'Distribuição divergente da versão registrada');
  run('node', 'scripts/check-governance.mjs');
  run('node', 'scripts/check-menu.mjs');
  run('node', 'scripts/check-studio.mjs');
  run('node', 'scripts/check-shop.mjs');
  run('node', 'scripts/check-apps.mjs');
  run('node', 'scripts/check-first-paint.mjs');
  run('node', 'scripts/check-audit-cli.mjs');
  run('node', 'scripts/check-guided-parity.mjs');
  npm('test:contracts');
  npm('release:test');
  for (const suite of ['browser', 'progress', 'workflows', 'catalog-links', 'design:offline']) npm('test:' + suite);
  execFileSync('sha256sum', ['-c', 'SHA256SUMS'], { cwd: out, stdio: 'inherit' });
  const destination = resolve('dist/releases', pkg.version);
  await mkdir(destination, { recursive: true });
  for (const file of ['SHA256SUMS', 'nexus-ui-' + pkg.version + '.tgz', 'nexus-ui-' + pkg.version + '-local.tgz']) {
    await cp(resolve(out, file), resolve(destination, file));
  }
  result.passed = true;
} finally {
  await writeFile(resolve(out, 'pipeline.json'), JSON.stringify(result, null, 2) + '\n');
}
