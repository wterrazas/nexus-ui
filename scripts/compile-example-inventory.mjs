import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { prototypeFamilies } from '../apps/design-proposal/prototype-examples.js';
import { componentFamilies } from '../apps/design-proposal/component-examples.js';

function fail(message) {
  throw new TypeError(message);
}

export function compileExampleInventory(groups, reviews) {
  const byGroup = new Map();
  const destinations = new Map();
  const entries = [];
  for (const group of groups) {
    const key = group.url + '#' + group.id;
    if (byGroup.has(key)) fail('Grupo duplicado na evidência: ' + key);
    byGroup.set(key, group);
    if (!destinations.has(group.url)) {
      destinations.set(group.url, {
        source: group.source, url: group.url, plannedRoute: group.plannedRoute,
        groups: 0, reviewedGroups: 0, explanatoryGroups: 0, examples: 0, variants: 0,
      });
    }
    destinations.get(group.url).groups += 1;
  }

  const reviewed = new Set();
  for (const review of reviews) {
    const key = review.url + '#' + review.group;
    const group = byGroup.get(key);
    if (!group || review.referenceTitle !== group.label || reviewed.has(key)) {
      fail('A revisão não corresponde a um grupo único da evidência: ' + key);
    }
    reviewed.add(key);
    const destination = destinations.get(group.url);
    destination.reviewedGroups += 1;
    if (typeof review.evidence !== 'string' || !review.evidence.trim()) fail('Grupo sem evidência: ' + key);
    if (review.explanation) {
      if (review.examples?.length) fail('Um grupo documental contém exemplos: ' + key);
      destination.explanatoryGroups += 1;
      continue;
    }
    if (!Array.isArray(review.examples) || !review.examples.length) fail('Grupo revisado sem exemplos: ' + key);

    const exampleIds = new Set();
    for (const example of review.examples) {
      if (!/^[a-z0-9-]+$/.test(example.id) || exampleIds.has(example.id) ||
          typeof example.label !== 'string' || !example.label.trim() ||
          !Array.isArray(example.variants) || !example.variants.length ||
          (example.states !== undefined && (!Array.isArray(example.states) ||
            example.states.some(state => typeof state !== 'string' || !state.trim())))) {
        fail('Exemplo sem identificação, duplicado ou sem variantes: ' + key);
      }
      exampleIds.add(example.id);
      const variants = new Set();
      const labels = new Set();
      for (const variant of example.variants) {
        const label = typeof variant?.label === 'string' ? variant.label.trim().toLocaleLowerCase('pt-BR') : '';
        if (!/^[a-z0-9-]+$/.test(variant?.id ?? '') || !label || variants.has(variant.id) || labels.has(label)) {
          fail('Variante vazia ou duplicada: ' + key + '/' + example.id);
        }
        variants.add(variant.id);
        labels.add(label);
      }
      const reference = group.source + '/' + group.id + '/' + example.id;
      const item = {
        reference, source: group.source, url: group.url, group: group.id, referenceTitle: group.label,
        plannedRoute: group.plannedRoute, label: example.label, variants: example.variants,
        observedStates: example.states ?? [], referenceEvidence: review.evidence,
        implementation: null, snippet: null, test: null,
      };
      entries.push(item);
      destination.examples += 1;
      destination.variants += variants.size;
    }
  }

  const counts = [...destinations.values()].map(result => ({
    ...result, complete: result.reviewedGroups === result.groups,
  }));
  const pending = [...byGroup].filter(([key]) => !reviewed.has(key)).map(([, group]) => group);
  return { counts, entries, pending };
}

const implementedFamilies = [
  ...Object.values(componentFamilies),
  ...prototypeFamilies.map(family => ({ ...family, examples: family.examples.filter(example => example.reference) })),
];

export function linkComponentExamples(entries, families = implementedFamilies) {
  const byReference = new Map(entries.map(entry => [entry.reference, entry]));
  for (const family of Object.values(families)) {
    for (const example of family.examples) {
      const entry = byReference.get(example.reference);
      const variantIds = new Set(entry?.variants.map(variant => variant.id));
      const covered = new Set(example.variants);
      if (entry?.plannedRoute !== family.route || entry.implementation ||
          !covered.size || covered.size !== example.variants.length ||
          [...covered].some(variant => !variantIds.has(variant))) {
        fail('Implementação incompatível com o inventário: ' + example.reference);
      }
      entry.implementation = family.route + '#exemplo-' + example.id;
      entry.snippet = '/exemplos/' + family.id + '.html';
      entry.test = 'scripts/check-design-proposal.mjs';
      entry.implementedVariants = entry.variants.filter(variant => covered.has(variant.id)).map(variant => variant.id);
    }
  }
  return entries;
}

function csv(rows) {
  return rows.map(row => row.map(cell => '"' + String(cell ?? '').replaceAll('"', '""') + '"').join(',')).join('\n') + '\n';
}

function readCsvLine(line) {
  return [...line.matchAll(/"((?:""|[^"])*)"(?:,|$)/g)].map(match => match[1].replaceAll('""', '"'));
}

async function run() {
  const base = 'docs/benchmark/';
  const groups = (await readFile(base + 'example-boundaries.ndjson', 'utf8')).trimEnd().split('\n').map(JSON.parse);
  const reviews = JSON.parse(await readFile(base + 'example-review.json', 'utf8'));
  const inventory = compileExampleInventory(groups, reviews);
  const { counts, entries, pending } = inventory;
  linkComponentExamples(entries);
  const countByUrl = new Map(counts.map(count => [count.url, count]));
  const summary = {
    routes: counts.length,
    routesWithReviewedCounts: counts.filter(route => route.complete).length,
    groups: groups.length,
    reviewedGroups: reviews.length,
    pendingGroups: pending.length,
    examples: entries.length,
    variants: entries.reduce((sum, entry) => sum + entry.variants.length, 0),
  };
  const coverage = (await readFile(base + 'coverage-matrix.csv', 'utf8')).trimEnd().split('\n').map(readCsvLine);
  if (coverage[0]?.[3] !== 'contagem_exemplos_confirmada' ||
      coverage[0]?.[4] !== 'contagem_variantes_confirmada' ||
      coverage.slice(1).some(row => row.length !== coverage[0].length)) {
    throw new Error('A matriz de cobertura deve ser gerada antes de aplicar as contagens.');
  }
  for (const row of coverage.slice(1)) {
    const reviewedCount = countByUrl.get(row[1]);
    row[3] = reviewedCount?.complete ? reviewedCount.examples : '';
    row[4] = reviewedCount?.complete ? reviewedCount.variants : '';
  }
  await writeFile(base + 'example-inventory.csv', csv([
    ['id_exemplo', 'id_variante', 'id_menu', 'url_referencia', 'grupo', 'secao_origem', 'exemplo_planejado',
      'variante', 'estados_observados', 'evidencia', 'rota_nexus', 'implementacao', 'snippet', 'teste', 'estado'],
    ...entries.flatMap(entry => entry.variants.map(variant => {
      const linked = entry.implementedVariants?.includes(variant.id);
      return [
        entry.reference, entry.reference + '/' + variant.id, entry.source, entry.url, entry.group,
        entry.referenceTitle, entry.label, variant.label, entry.observedStates.join(' | '), entry.referenceEvidence,
        entry.plannedRoute, linked ? entry.implementation : '', linked ? entry.snippet : '', linked ? entry.test : '',
        linked ? 'implementacao-vinculada' : 'referencia-revisada',
      ];
    })),
  ]));
  await writeFile(base + 'example-review-queue.csv', csv([
    ['id_menu', 'url_referencia', 'grupo', 'secao_origem', 'rota_nexus',
      'limites_estruturais_detectados', 'assinaturas_de_variantes_observadas'],
    ...pending.map(group => [
      group.source, group.url, group.id, group.label, group.plannedRoute,
      group.boundaries.length, group.observedVariantSignatures,
    ]),
  ]));
  await writeFile(base + 'example-route-counts.csv', csv([
    ['id_menu', 'url_referencia', 'rota_nexus', 'grupos', 'grupos_revisados', 'grupos_documentais',
      'exemplos_revisados', 'variantes_revisadas', 'status_contagem'],
    ...counts.map(count => [
      count.source, count.url, count.plannedRoute, count.groups, count.reviewedGroups, count.explanatoryGroups,
      count.examples, count.variants, count.complete ? 'todos-os-grupos-revisados' : 'parcial',
    ]),
  ]));
  await writeFile(base + 'example-inventory.json', '{\n  "version": 1,\n  "examples": [\n' +
    entries.map(entry => '    ' + JSON.stringify(entry)).join(',\n') + '\n  ]\n}\n');
  await writeFile(base + 'example-review-summary.json', JSON.stringify(summary, null, 2) + '\n');
  await writeFile(base + 'coverage-matrix.csv', csv(coverage));
  console.log(JSON.stringify(summary));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await run();
