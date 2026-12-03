import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { summarizeStates } from './inspect-avava-examples.mjs';

const input = process.argv[2] ?? '.benchmark/examples.json';
const output = process.argv[3] ?? 'docs/benchmark';
const inventory = JSON.parse(await readFile(join(output, 'visual-observations.json'), 'utf8'));
const detail = JSON.parse(await readFile(input, 'utf8'));
const scenarios = JSON.parse(await readFile('.benchmark/scenarios.json', 'utf8'));
const navigation = JSON.parse(await readFile('docs/design/catalog-navigation.json', 'utf8'));

const sources = new Map(navigation.entries.map(entry => [entry.source, entry]));
const modeNames = ['dark', 'light'];
const sizes = ['desktop', 'tablet', 'mobile'];
const urls = Object.keys(inventory.routes);
const states = [];
const rowData = new Map();
const details = {};
const summary = {
  expectedDocuments: urls.length,
  documentsInBothModesAndAllViewports: 0,
  documentsWithAnyLayout: 0,
  documentsPending: 0,
  viewportSamples: 0,
  overflow: { desktop: 0, tablet: 0, mobile: 0 },
  darkGroups: 0,
  lightGroups: 0,
};

for (const url of urls) {
  const page = detail[url];
  const checks = page?.dark?.checks ?? [];
  states.push(...checks);
  let verified = 0;
  for (const mode of modeNames) {
    const evidence = page?.[mode];
    for (const size of sizes) {
      const layout = evidence?.layouts?.[size];
      if (layout?.theme !== mode) continue;
      ++verified;
      ++summary.viewportSamples;
      if (layout.documentWidth > layout.width) ++summary.overflow[size];
    }
  }
  const state = verified === 6 ? 'grupos-e-layouts-observados' : verified ? 'layouts-parciais' : 'pendente';
  if (verified > 0) ++summary.documentsWithAnyLayout;
  if (verified === 6) ++summary.documentsInBothModesAndAllViewports;
  else ++summary.documentsPending;
  summary.darkGroups += page?.dark?.groups?.length ?? 0;
  summary.lightGroups += page?.light?.groups?.length ?? 0;
  rowData.set(url, { state, verified, counts: summarizeStates(checks), page });
  if (page) details[url] = page;
}

summary.genericInteractions = summarizeStates(states);
summary.specializedScenarios = {
  observed: scenarios.checks.filter(check => check.result === 'observed').length,
  pending: scenarios.checks.filter(check => check.result === 'pending').length,
  divergences: scenarios.checks.filter(check => check.result === 'divergence').length,
};

const json = '{\n' + Object.entries(details).map(([url, page]) =>
  '  ' + JSON.stringify(url) + ': ' + JSON.stringify(page)).join(',\n') + '\n}\n';
await writeFile(join(output, 'route-detail.json'), json);
await writeFile(join(output, 'detail-summary.json'), JSON.stringify(summary, null, 2) + '\n');
await writeFile(join(output, 'scenario-observations.json'), JSON.stringify(scenarios, null, 2) + '\n');

const csv = row => row.map(value => '"' + String(value ?? '').replaceAll('"', '""') + '"').join(',');
const index = [
  ['url', 'estado', 'amostras_viewport', 'grupos_escuro', 'grupos_claro', 'observadas', 'sem_mudanca',
    'ignoradas', 'erros_execucao', 'falha_navegacao_escuro', 'falha_navegacao_claro'],
  ...[...rowData].map(([url, { state, verified, counts, page }]) => [
    url, state, verified, page?.dark?.groups?.length, page?.light?.groups?.length,
    counts.observed, counts.unchanged, counts.skipped, counts.error, page?.dark?.error, page?.light?.error,
  ]),
].map(csv).join('\n') + '\n';
await writeFile(join(output, 'route-detail-index.csv'), index);

const menu = (await readFile(join(output, 'menu-inventory.csv'), 'utf8')).trimEnd().split('\n').slice(1);
const coverageRows = [
  ['id_menu', 'url_avava', 'estado_observacao', 'contagem_exemplos_confirmada', 'contagem_variantes_confirmada',
    'destino_nexus', 'snippet', 'teste', 'estado_paridade'],
  ...menu.map(row => {
    const menuId = row.match(/^"(AV-M\d+)"/)?.[1];
    const entry = sources.get(menuId);
    if (!entry) throw new Error('Entrada de navegação sem destino planejado: ' + menuId);
    const url = row.match(/"(https:\/\/templates-preview\.com\/[^"]+)"/)?.[1] ?? '';
    const state = rowData.get(url)?.state ?? (entry.type === 'group' ? 'agrupador' : 'pendente');
    return [menuId, url, state, '', '', entry.route ?? entry.id, '', '', 'pendente'];
  }),
];
await writeFile(join(output, 'coverage-matrix.csv'), coverageRows.map(csv).join('\n') + '\n');
console.log(JSON.stringify(summary));
