import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { classifyLink, routeKey } from './benchmark-avava.mjs';

const input = process.argv[2] ?? '.benchmark/avava/checkpoint.json';
const output = process.argv[3] ?? 'docs/benchmark';
const data = JSON.parse(await readFile(input, 'utf8'));
await mkdir(output, { recursive: true });

function csvCell(value) {
  return '"' + String(value ?? '').replaceAll('"', '""') + '"';
}

async function saveCsv(name, rows) {
  const content = rows.map(row => row.map(csvCell).join(',')).join('\n') + '\n';
  await writeFile(join(output, name), content);
}

async function saveJson(name, object) {
  await writeFile(join(output, name), JSON.stringify(object, null, 2) + '\n');
}

const routes = new Map([
  ...data.visited.map(item => [item.url, item]),
  ...data.pending.map(item => [item.url, item]),
]);

function routeStatus(item) {
  if (item.error) return 'bloqueado';
  if (!item.measurements) return 'na-fila';
  return item.finalUrl !== item.url ? 'redirecionado-observado' : 'amostra-automatizada';
}

const menus = (data.menu ?? []).map((entry, position) => {
  const { section, group, label, href, controls, expanded } = entry;
  const isSection = controls?.startsWith('nav-sec-');
  const isGroup = controls?.startsWith('nav-sub-');
  const path = isSection ? [label] : [section, isGroup ? '' : group, label].filter(Boolean);
  const kind = href ? classifyLink(href) : 'expansor';
  const target = (kind === 'route' || kind === 'anchor') ? routeKey(href) : '';
  return {
    id: 'AV-M' + String(position + 1).padStart(3, '0'),
    path, label, href, controls, expanded, kind, target, status: target ? routeStatus(routes.get(target) ?? {}) : kind,
  };
});

await saveCsv('menu-inventory.csv', [
  ['id', 'nivel', 'caminho', 'rotulo', 'tipo', 'url', 'controle', 'expandido_inicialmente', 'id_nexus', 'estado'],
  ...menus.map(item => [
    item.id, item.path.length, item.path.join(' / '), item.label, item.kind, item.href,
    item.controls, item.expanded, '', item.status,
  ]),
]);

await saveCsv('route-inventory.csv', [
  ['url', 'origem', 'categorias_menu', 'http', 'url_final', 'titulo', 'estado', 'modo_viewport_medido', 'pendencia'],
  ...[...routes].map(([url, item]) => [
    url, item.source, menus.filter(menu => menu.target === url).map(menu => menu.path.join(' / ')).join(' | '),
    item.status, item.finalUrl, item.title, routeStatus(item),
    Object.values(item.measurements ?? {}).map(sample => `${sample.theme ?? 'indefinido'} ${sample.width}×${sample.height}`).join(' | '),
    item.error ?? 'Estados e exemplos precisam de revisão individual',
  ]),
]);

await saveCsv('coverage-matrix.csv', [
  ['id_menu', 'url_avava', 'estado_observacao', 'contagem_exemplos_confirmada', 'contagem_variantes_confirmada', 'destino_nexus', 'snippet', 'teste', 'estado_paridade'],
  ...menus.map(item => [item.id, item.href, item.status, '', '', '', '', '', 'pendente']),
]);

const observed = data.visited.filter(item => item.measurements);
await saveJson('visual-observations.json', {
  method: 'Playwright getComputedStyle e retângulo do primeiro elemento renderizado por papel',
  scope: 'Amostragem automática do controle em repouso, sem aceite de tokens ou reprodução de ativos.',
  routes: Object.fromEntries(observed.map(item => [
    item.url, Object.entries(item.measurements).map(([key, sample]) => ({
      key, theme: sample.theme, direction: sample.direction,
      viewport: [sample.width, sample.height], documentWidth: sample.documentWidth,
      fonts: [...new Set(sample.fonts)],
      variables: sample.variables,
      nodes: Object.fromEntries(Object.entries(sample.nodes).map(([role, node]) => [
        role, {
          tag: node.tag, bounds: [node.width, node.height], fontFamily: node.fontFamily,
          fontSize: node.fontSize, fontWeight: node.fontWeight, lineHeight: node.lineHeight,
          color: node.color, background: node.backgroundColor, borderColor: node.borderColor,
          borderWidth: node.borderWidth, borderRadius: node.borderRadius, padding: node.padding, gap: node.gap,
        },
      ])),
    })),
  ])),
});

await saveCsv('example-candidates.csv', [
  ['url', 'ordem_cabecalho', 'elemento', 'rotulo_observado', 'estado'],
  ...observed.flatMap(item => item.headings
    .map((heading, position) => [heading, position + 1])
    .filter(([heading]) => heading.tag !== 'h1')
    .map(([heading, position]) => [item.url, position, heading.tag, heading.label, 'candidato-a-revisao'])),
]);

await saveJson('page-observations.json', {
  scope: 'Títulos e sinais DOM para triagem. Sinais não representam contagens verificadas de exemplos ou variantes.',
  anchors: data.anchors,
  publicLinksOutsideRouteQueue: data.resources,
  pages: observed.map(item => ({
    url: item.url,
    title: item.title,
    headings: item.headings,
    signals: item.signals,
    failedAssets: item.failedAssets,
  })),
});

const summary = {
  menuEntries: menus.length,
  menuDestinations: new Set(menus.map(item => item.target).filter(Boolean)).size,
  discoveredDocuments: routes.size,
  measuredDocuments: observed.length,
  documentsWithBothModes: observed.filter(item => {
    const modes = new Set(Object.values(item.measurements).map(sample => sample.theme));
    return modes.has('dark') && modes.has('light');
  }).length,
  viewportSamples: observed.reduce((sum, item) => sum + Object.keys(item.measurements).length, 0),
  blockedDocuments: data.visited.filter(item => item.error).length,
  queuedDocuments: data.pending.length,
  anchors: Object.keys(data.anchors).length,
};
await saveJson('summary.json', summary);
console.log(JSON.stringify(summary));
