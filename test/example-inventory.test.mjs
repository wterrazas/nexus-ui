import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { createCatalog, createExampleIndex } from 'nexus-ui/catalog';
import { compileExampleInventory, linkComponentExamples } from '../scripts/compile-example-inventory.mjs';

const lookup = async filename => JSON.parse(await readFile(filename, 'utf8'));
const [navigation, manifest, manual, summary] = await Promise.all([
  lookup('docs/design/catalog-navigation.json'),
  lookup('docs/benchmark/example-inventory.json'),
  lookup('docs/benchmark/example-review.json'),
  lookup('docs/benchmark/example-review-summary.json'),
]);
const groups = (await readFile('docs/benchmark/example-boundaries.ndjson', 'utf8')).trimEnd().split('\n').map(JSON.parse);
const catalog = createCatalog(navigation);
const buttonRoute = '/catalogo/componentes/interface/botoes';

test('a contagem por rota só fecha após todos os grupos terem uma revisão', () => {
  const result = compileExampleInventory(groups, manual);
  const resolved = result.counts.filter(count => count.complete);
  assert.equal(resolved.length, summary.routesWithReviewedCounts);
  assert.equal(result.entries.length, summary.examples);
  assert.deepEqual(linkComponentExamples(result.entries), manifest.examples);
  assert.equal(resolved.length, result.counts.length);
  const partial = compileExampleInventory(groups, manual.slice(1));
  assert.equal(partial.counts.filter(count => count.complete).length, resolved.length - 1);
  assert.equal(partial.pending.length, 1);
  const advanced = resolved.find(item => item.url.endsWith('/datatables-advanced.html'));
  assert.equal(advanced.explanatoryGroups, 3);
  assert.equal(advanced.examples, 1);
});

test('o compilador rejeita evidência desatualizada, grupos repetidos e variantes duplicadas', () => {
  const first = manual[0];
  assert.throws(() => compileExampleInventory(groups, [{ ...first, referenceTitle: 'Grupo diferente' }]), /evidência/);
  assert.throws(() => compileExampleInventory(groups, [first, first]), /único/);
  const example = first.examples[0];
  assert.throws(() => compileExampleInventory(groups, [{
    ...first, examples: [{ ...example, variants: [example.variants[0], example.variants[0]] }],
  }]), /duplicada/);
});

test('a API vincula referências e variantes à página correspondente do catálogo', () => {
  const index = createExampleIndex(catalog, manifest);
  const examples = index.forRoute(buttonRoute + '?exemplo=estados');
  assert.ok(examples.length > 0);
  const entry = index.get('AV-M086/G1/solidos');
  assert.ok(examples.includes(entry));
  assert.equal(entry.variants.find(variant => variant.id === 'contraste').label, 'Contraste');
  assert.deepEqual(index.forRoute('/catalogo/inexistente'), []);
  assert.equal(index.get('AV-M086/G1/inexistente'), null);
  assert.throws(() => entry.variants.pop(), TypeError);
});

test('a API rejeita a ligação de um exemplo com outra página e IDs duplicados', () => {
  const entry = manifest.examples.find(example => example.plannedRoute === buttonRoute);
  assert.throws(() => createExampleIndex(catalog, {
    version: 1, examples: [{ ...entry, plannedRoute: '/catalogo/componentes/interface/dialogos' }],
  }), /página do catálogo/);
  assert.throws(() => createExampleIndex(catalog, {
    version: 1, examples: [entry, entry],
  }), /página do catálogo/);
});

test('a fila contém exatamente os grupos ainda sem revisão', async () => {
  const { pending } = compileExampleInventory(groups, manual);
  const reviewedKeys = new Set(manual.map(group => group.url + '#' + group.group));
  const pendingKeys = pending.map(group => group.url + '#' + group.id);
  assert.equal(pending.length, summary.pendingGroups);
  assert.equal(pending.length + manual.length, groups.length);
  assert.equal(new Set(pendingKeys).size, pending.length);
  assert.ok(pendingKeys.every(key => !reviewedKeys.has(key)));
  const csv = await readFile('docs/benchmark/example-review-queue.csv', 'utf8');
  assert.equal(csv.trimEnd().split('\n').length, pending.length + 1);
  for (const group of pending) assert.ok(csv.includes('"' + group.url + '","' + group.id + '"'));
});

test('vincula as famílias entregues e rejeita referência incorreta', () => {
  const { entries } = compileExampleInventory(groups, manual);
  const linked = linkComponentExamples(entries);
  const sizes = linked.find(item => item.reference === 'AV-M092/G2/tamanhos');
  assert.deepEqual(sizes.implementedVariants, ['pequeno', 'padrao', 'grande', 'extragrande', 'tela-inteira']);
  assert.match(sizes.implementation, /dialogos#exemplo-tamanhos$/);
  for (const source of ['AV-M083', 'AV-M084', 'AV-M085', 'AV-M086', 'AV-M087', 'AV-M088', 'AV-M089', 'AV-M090', 'AV-M091', 'AV-M092', 'AV-M093', 'AV-M094', 'AV-M095', 'AV-M096', 'AV-M097', 'AV-M098', 'AV-M099', 'AV-M100', 'AV-M101', 'AV-M103', 'AV-M104', 'AV-M105', 'AV-M106', 'AV-M107', 'AV-M108']) {
    const family = linked.filter(entry => entry.source === source);
    assert.ok(family.length);
    for (const entry of family) {
      assert.deepEqual(entry.implementedVariants, entry.variants.map(variant => variant.id));
    }
  }
  assert.throws(() => linkComponentExamples(entries, {
    invalid: { route: '/catalogo/componentes/interface/dialogos', examples: [{ reference: 'desconhecida' }] },
  }), /incompatível/);
});
