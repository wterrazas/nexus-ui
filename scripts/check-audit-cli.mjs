import assert from 'node:assert/strict';
import { cp, mkdtemp, readFile, readdir, rm, writeFile, appendFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { checks, version, summarize } from '../governance/cli/rules.mjs';

const run = promisify(execFile);
const cli = resolve('governance/cli/nexus-ui');
const temp = await mkdtemp(join(tmpdir(), 'nexus-cli-'));
const read = path => readFile(path, 'utf8');
const token = 'TEST-AUTH-DO-NOT-REPORT';
async function invoke(root, code, command, ...args) {
  const result = await run(cli, [command, '--root', root, ...args], {
    env: { ...process.env, NEXUS_AUDIT_TEST_TOKEN: token },
  }).catch(error => error);
  assert.equal(result.code ?? 0, code, result.stderr + result.stdout.slice(0, 160));
  return result.stdout;
}
async function audit(root, id, code, ...args) {
  const out = join(temp, id);
  const before = await read(join(root, 'nexus-ui.json'));
  if (args[0] === '--review-file') {
    const result = await run(resolve('governance/cli/gate.sh'), [root, out], {
      env: { ...process.env, NEXUS_REVIEW_FILE: args[1] },
    }).catch(error => error);
    assert.equal(result.code ?? 0, code, result.stderr + result.stdout);
  } else await invoke(root, code, 'audit', ...args, '--out', out);
  assert.equal(await read(join(root, 'nexus-ui.json')), before);
  const report = JSON.parse(await read(join(out, 'audit.json')));
  assert.equal(report.code, code);
  for (const ext of ['json', 'html', 'md']) {
    const content = await read(join(out, 'audit.' + ext));
    assert.ok(content.includes(report.status));
    assert.ok(!content.includes(token) && !content.includes('PRIVATE-FIXTURE'));
  }
  console.log(id, report.status, report.percent, report.coverage.complete, report.coverage.planned);
  return report;
}

const rows = Object.keys(checks).map(id => ({ id, status: 'ok' }));
const exact = rows.map(row => row.id === 'direction' || row.id === 'theme' ? { ...row, status: 'falha' } : row);
assert.equal(summarize(exact).code, 0);
assert.equal(summarize(exact, 96).code, 1);
const below = summarize([...exact, ...Array.from({ length: 2500 }, (_, i) => ({ id: 'font', status: i ? 'ok' : 'falha' }))], 1);
assert.equal(below.percent.toFixed(2), '95.00');
assert.equal(below.code, 1);
assert.equal(summarize([...rows, { id: 'manual', critical: true, status: 'falha' }]).code, 1);
assert.equal(summarize(rows.slice(1)).code, 2);

const server = createServer(async (req, res) => {
  if (req.headers.authorization !== 'Bearer ' + token) return res.writeHead(401).end();
  try {
    const data = await readFile(join(temp, 'angular', req.url === '/' ? 'index.html' : req.url));
    res.end(data);
  } catch { res.writeHead(404).end(); }
});
try {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  for (const stack of ['html', 'angular']) {
    const root = join(temp, stack);
    await cp(resolve('artifacts', version, stack), root, { recursive: true });
    const original = await readdir(root);
    const config = JSON.parse(await invoke(root, 0, 'init', '--dry-run'));
    assert.deepEqual(await readdir(root), original);
    assert.equal(config.stack, stack);
    assert.equal(config.detectedVersion, version);
    await invoke(root, 0, 'init');
    await invoke(root, 2, 'init');
    const file = join(root, 'nexus-ui.json');
    const save = () => writeFile(file, JSON.stringify(config));
    const args = stack === 'angular' ? ['--url', 'http://127.0.0.1:' + server.address().port] : [];
    config.fixtures = { '/api/test': { value: 'PRIVATE-FIXTURE' } };
    await save();
    const partial = await audit(root, stack + '-source', 2, '--source', ...args);
    assert.ok(partial.coverage.missing.includes('visual'));
    // Synthetic reviews exist only in these ephemeral test projects.
    config.review = { id: 'TEST', passed: true, fingerprint: partial.fingerprint, expires: '2099-01-01' };
    await save();
    const review = join(temp, stack + '-review.json');
    const gate = ['--review-file', review, '--min-score', '95'];
    await writeFile(review, JSON.stringify(config.review));
    const good = await audit(root, stack + '-pass', 0, ...args, ...gate);
    assert.equal(good.percent, 100);
    assert.equal(good.coverage.complete, good.coverage.planned);
    if (stack === 'angular') continue;
    await invoke(root, 2, 'audit', '--source', '--out', join(temp, stack + '-pass'));
    await writeFile(review, JSON.stringify({ ...config.review, expires: '2000-01-01' }));
    const expired = await audit(root, 'expired', 2, ...gate);
    assert.deepEqual(expired.coverage.missing, ['manual']);
    await writeFile(review, JSON.stringify({ ...config.review, passed: false }));
    const rejected = await audit(root, 'manual-rejection', 1, ...gate);
    assert.ok(rejected.percent >= 95 && rejected.criticalFailures === 1);
    await appendFile(join(root, 'consumer.css'), '\nsection { padding: 2px; }');
    const changed = await audit(root, 'changed', 2, '--source');
    assert.notEqual(changed.fingerprint, good.fingerprint);
    config.review = { ...config.review, fingerprint: changed.fingerprint, expires: '2099-01-01' };
    await save();
    await writeFile(review, JSON.stringify(config.review));
    const bad = await audit(root, 'padding', 1, ...gate);
    assert.ok(bad.percent < 95);
    assert.ok(bad.rows.some(row => row.id === 'visual' && row.status === 'falha'));
    await cp(resolve('artifacts', version, stack, 'consumer.css'), join(root, 'consumer.css'));
    await appendFile(join(root, 'assets/nexus.min.js'), '\n// unexpected bundle');
    const modified = await audit(root, 'modified', 2, '--source');
    assert.equal(modified.criticalFailures, 1);
    await writeFile(review, JSON.stringify({ ...config.review, fingerprint: modified.fingerprint }));
    const critical = await audit(root, 'critical', 1, ...gate);
    assert.equal(critical.criticalFailures, 1);
    await cp(resolve('artifacts', version, stack, 'assets/nexus.min.js'), join(root, 'assets/nexus.min.js'));
    await writeFile(review, JSON.stringify({ ...config.review, fingerprint: partial.fingerprint }));
    const restored = await audit(root, 'restored', 0, ...gate);
    assert.equal(restored.percent, 100);
    config.version = '0.0.0';
    await save();
    await invoke(root, 2, 'audit', '--source');
  }
} finally {
  server.close();
  await rm(temp, { recursive: true, force: true });
}
