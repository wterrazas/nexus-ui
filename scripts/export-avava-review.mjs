import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { anchorDestination } from './review-avava-gaps.mjs';

const output = 'docs/benchmark';
const structure = JSON.parse(await readFile(process.argv[2] ?? '.benchmark/gap-structure.json', 'utf8'));
const controls = JSON.parse(await readFile(process.argv[3] ?? '.benchmark/gap-controls.json', 'utf8'));
const pagination = JSON.parse(await readFile(process.argv[4] ?? '.benchmark/gap-pagination.json', 'utf8'));
const anchorActions = JSON.parse(await readFile(process.argv[5] ?? '.benchmark/gap-anchor-actions.json', 'utf8'));
const before = JSON.parse(await readFile(join(output, 'route-detail.json'), 'utf8'));
const originalAnchors = JSON.parse(await readFile(join(output, 'page-observations.json'), 'utf8')).anchors;
const menu = (await readFile(join(output, 'menu-inventory.csv'), 'utf8')).trimEnd().split('\n').slice(1);
const map = JSON.parse(await readFile('docs/design/catalog-navigation.json', 'utf8')).entries;
const menuById = new Map(map.map(entry => [entry.source, entry]));
const destination = new Map();
for (const row of menu) {
  const [, id] = row.match(/^"(AV-M\d+)"/) ?? [];
  const [, href] = row.match(/"(https:\/\/templates-preview\.com\/[^"]+)"/) ?? [];
  const entry = menuById.get(id);
  if (href && entry?.type === 'page') destination.set(href, entry);
}

const summary = {
  routes: Object.keys(before).length,
  structuresObserved: 0,
  groupsObserved: 0,
  structuralBoundaries: 0,
  anchorStatuses: {},
  controlStatuses: {},
};
const add = (object, key) => { object[key] = (object[key] ?? 0) + 1; };
const anchorRows = [];
for (const [href, source] of Object.entries(originalAnchors)) {
  const { page } = anchorDestination(href);
  const observed = structure[page]?.anchors?.find(anchor => anchor.href === href);
  let status = 'pending';
  if (observed) {
    if (observed.matches > 1) status = 'duplicate-target';
    else if (observed.matches === 1) status = observed.visible ? 'visible-target'
      : (anchorActions[href]?.status ?? 'hidden-target');
    else if (observed.id.toLowerCase() === 'top') status = 'scroll-top-keyword';
    else status = 'missing-in-observed-dom';
  }
  add(summary.anchorStatuses, status);
  anchorRows.push({
    href, source: source.source, label: source.label, area: source.area,
    status, matches: observed?.matches ?? null, tag: observed?.tag ?? null,
    enclosingPanel: observed?.enclosingPanel ?? null,
    actionViewport: anchorActions[href]?.viewport ?? null,
  });
}

const groupRows = [];
const controlRows = [];
const evidence = {};
for (const [url, previous] of Object.entries(before)) {
  const groups = structure[url]?.groups;
  if (groups) {
    ++summary.structuresObserved;
    for (const group of groups) {
      ++summary.groupsObserved;
      summary.structuralBoundaries += group.boundaries.length;
      const baseline = previous.dark.groups?.find(item => item.id === group.id && item.title === group.label);
      groupRows.push({
        url, source: destination.get(url)?.source ?? null, plannedRoute: destination.get(url)?.route ?? null, ...group,
        exampleReview: 'candidate', observedVariantSignatures: baseline?.samples?.length ?? null,
      });
    }
  }
  const reviewed = new Map([
    ...(controls[url]?.controls ?? []), ...(pagination[url] ?? []),
  ].map(item => [item.id, item]));
  for (const entry of previous.dark.checks.filter(item => item.result === 'skipped')) {
    const observed = reviewed.get(entry.id);
    const status = observed?.status ?? 'pending';
    add(summary.controlStatuses, status);
    controlRows.push({
      url, id: entry.id, kind: entry.kind, target: entry.target, status,
      viewport: observed?.viewport ?? null,
      context: observed?.context ?? null,
      paginationPage: observed?.page ?? null,
      before: observed?.before ?? null,
      after: observed?.after ?? null,
      reason: observed?.reason ?? controls[url]?.error ?? null,
    });
  }
  if (structure[url]?.error || controls[url]?.error) {
    evidence[url] = { structure: structure[url]?.error ?? null, controls: controls[url]?.error ?? null };
  }
}

function csv(rows) {
  return rows.map(row => row.map(item => '"' + String(item ?? '').replaceAll('"', '""') + '"').join(',')).join('\n') + '\n';
}

async function writeJson(name, data) {
  await writeFile(join(output, name), JSON.stringify(data, null, 2) + '\n');
}

const groupsNdjson = groupRows.map(row => JSON.stringify(row)).join('\n') + '\n';
await writeFile(join(output, 'example-boundaries.ndjson'), groupsNdjson);
await writeFile(join(output, 'anchor-review.csv'), csv([
  ['destino', 'origem', 'rotulo', 'area', 'estado', 'ocorrencias_id', 'elemento', 'painel', 'viewport_interacao'],
  ...anchorRows.map(row => [
    row.href, row.source, row.label, row.area, row.status, row.matches, row.tag, row.enclosingPanel, row.actionViewport,
  ]),
]));
await writeJson('control-recheck.json', controlRows);
await writeJson('gap-summary.json', { ...summary, routeErrors: evidence });
console.log(JSON.stringify(summary));
