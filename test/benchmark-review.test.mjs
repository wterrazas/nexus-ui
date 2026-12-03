import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { anchorDestination } from '../scripts/review-avava-gaps.mjs';

const base = 'https://templates-preview.com/dashboard/avava-studioos/bootstrap/';

test('âncoras aceitam fragmentos em documentos conhecidos e recusam destinos fora da edição', () => {
  assert.deepEqual(anchorDestination(base + 'faq.html#pergunta%2D1'), { page: base + 'faq.html', id: 'pergunta-1' });
  assert.throws(() => anchorDestination(base + 'faq.html'), /fora do inventário/);
  assert.throws(() => anchorDestination('https://example.org/faq.html#main'), /fora do inventário/);
  assert.throws(() => anchorDestination(base + 'faq.html?mode=other#main'), /fora do inventário/);
});

test('evidências retomam cada controle ignorado e preservam o caráter de candidato dos grupos', async () => {
  const summary = JSON.parse(await readFile('docs/benchmark/gap-summary.json', 'utf8'));
  const original = JSON.parse(await readFile('docs/benchmark/route-detail.json', 'utf8'));
  const rechecked = JSON.parse(await readFile('docs/benchmark/control-recheck.json', 'utf8'));
  const boundaries = (await readFile('docs/benchmark/example-boundaries.ndjson', 'utf8'))
    .trimEnd().split('\n').map(JSON.parse);
  const expected = Object.entries(original).flatMap(([url, observation]) =>
    observation.dark.checks.filter(check => check.result === 'skipped').map(check => url + '#' + check.id));
  assert.deepEqual(rechecked.map(item => item.url + '#' + item.id), expected);
  assert.equal(Object.values(summary.controlStatuses).reduce((sum, count) => sum + count, 0), expected.length);
  const anchors = (await readFile('docs/benchmark/anchor-review.csv', 'utf8')).trimEnd().split('\n').slice(1);
  assert.equal(Object.values(summary.anchorStatuses).reduce((sum, count) => sum + count, 0), anchors.length);
  assert.equal(boundaries.length, summary.groupsObserved);
  assert.equal(boundaries.reduce((sum, group) => sum + group.boundaries.length, 0), summary.structuralBoundaries);
  assert.equal(new Set(boundaries.map(group => group.url)).size, summary.structuresObserved);
  assert.ok(boundaries.every(group => group.exampleReview === 'candidate' && group.source && group.plannedRoute));
});
