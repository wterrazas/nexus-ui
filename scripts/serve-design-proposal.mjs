import { governanceAssets } from '../governance/assets.mjs';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

import { prototypeFamilies } from '../apps/design-proposal/prototype-examples.js';
import { componentFamilies } from '../apps/design-proposal/component-examples.js';
import { renderComponentDownload } from './render-component-download.mjs';

const root = new URL('../', import.meta.url);
const downloads = new Map([...Object.values(componentFamilies), ...prototypeFamilies].map(family => [family.id, family]));
const app = 'apps/design-proposal/';
export const proposalAssets = new Map([
  ['/secondary-buttons.css', app + 'secondary-buttons.css'],
  ['/proposal.css', app + 'proposal.css'],
  ['/workflows.js', app + 'workflows.js'],
  ['/apps.js', app + 'apps.js'], ['/apps.css', app + 'apps.css'],
  ['/shop.js', app + 'shop.js'],
  ['/shop.css', app + 'shop.css'],
  ['/assets/catalog.webp', app + 'assets/catalog.webp'],
  ['/assets/categories.webp', app + 'assets/categories.webp'],
  ['/assets/grid-products.webp', app + 'assets/grid-products.webp'],
  ['/assets/post-parka.webp', app + 'assets/post-parka.webp'],
  ['/assets/project-covers.webp', app + 'assets/project-covers.webp'],
  ['/assets/sneakers.webp', app + 'assets/sneakers.webp'],
  ['/studio.js', app + 'studio.js'],
  ['/apexcharts.min.js', 'node_modules/apexcharts/dist/apexcharts.min.js'],
  ['/apex-license.txt', 'node_modules/apexcharts/LICENSE'],
  ['/assets/lost-studio.webp', app + 'assets/lost-studio.webp'],
  ['/assets/lenses.webp', app + 'assets/lenses.webp'],
  ['/assets/portal-door.webp', app + 'assets/portal-door.webp'],
  ['/assets/crew.webp', app + 'assets/crew.webp'],
  ['/journal.js', app + 'journal.js'],
  ['/assets/journal-top.webp', app + 'assets/journal-top.webp'],
  ['/assets/journal-grid.webp', app + 'assets/journal-grid.webp'],
  ['/studio-docs.js', app + 'studio-docs.js'],
  ['/studio.css', app + 'studio.css'],
  ['/assets/manual.pdf', app + 'assets/manual.pdf'],
  ['/assets/campanha.docx', app + 'assets/campanha.docx'],
  ['/assets/ativos.zip', app + 'assets/ativos.zip'],
  ['/assets/world.svg', app + 'assets/world.svg'],
  ['/menu.js', app + 'menu.js'],
  ['/proposal.js', app + 'proposal.js'],
  ['/project-progress.js', app + 'project-progress.js'],
  ['/samples.js', app + 'samples.js'],
  ['/component-examples.js', app + 'component-examples.js'],
  ['/prototype-examples.js', app + 'prototype-examples.js'],
  ['/chart-examples.js', app + 'chart-examples.js'],
  ['/advanced-chart-examples.js', app + 'advanced-chart-examples.js'],
  ['/map-examples.js', app + 'map-examples.js'],
  ['/dashboard-examples.js', app + 'dashboard-examples.js'],
  ['/commerce-examples.js', app + 'commerce-examples.js'],
  ['/catalog-record-examples.js', app + 'catalog-record-examples.js'],
  ['/transaction-examples.js', app + 'transaction-examples.js'],
  ['/seller-mail-examples.js', app + 'seller-mail-examples.js'],
  ['/application-examples.js', app + 'application-examples.js'],
  ['/planning-examples.js', app + 'planning-examples.js'],
  ['/account-examples.js', app + 'account-examples.js'],
  ['/user-settings-examples.js', app + 'user-settings-examples.js'],
  ['/community-examples.js', app + 'community-examples.js'],
  ['/personal-profile-examples.js', app + 'personal-profile-examples.js'],
  ['/personal-settings-examples.js', app + 'personal-settings-examples.js'],
  ['/personal-workflow-examples.js', app + 'personal-workflow-examples.js'],
  ['/article-examples.js', app + 'article-examples.js'],
  ['/service-state-examples.js', app + 'service-state-examples.js'],
  ['/help-pricing-examples.js', app + 'help-pricing-examples.js'],
  ['/invoice-examples.js', app + 'invoice-examples.js'],
  ['/auth-demo-examples.js', app + 'auth-demo-examples.js'],
  ['/checkout-listing-examples.js', app + 'checkout-listing-examples.js'],
  ['/context-panel-examples.js', app + 'context-panel-examples.js'],
  ['/report-panel-examples.js', app + 'report-panel-examples.js'],
  ['/panel-action-examples.js', app + 'panel-action-examples.js'],
  ['/component-pages.js', app + 'component-pages.js'],
  ['/pattern-examples.js', app + 'pattern-examples.js'],
  ['/navigation-examples.js', app + 'navigation-examples.js'],
  ['/presentation-examples.js', app + 'presentation-examples.js'],
  ['/interface-examples.js', app + 'interface-examples.js'],
  ['/interaction-examples.js', app + 'interaction-examples.js'],
  ['/form-step-examples.js', app + 'form-step-examples.js'],
  ['/table-examples.js', app + 'table-examples.js'],
  ['/form-layout-examples.js', app + 'form-layout-examples.js'],
  ['/form-workflow-examples.js', app + 'form-workflow-examples.js'],
  ['/assets/form-workflows.css', 'packages/form-workflows/index.css'],
  ['/modules/form-workflows.js', 'packages/form-workflows/index.js'],
  ['/field-extras-examples.js', app + 'field-extras-examples.js'],
  ['/assets/field-extras.css', 'packages/field-extras/index.css'],
  ['/modules/field-extras.js', 'packages/field-extras/index.js'],
  ['/choice-examples.js', app + 'choice-examples.js'],
  ['/editor-examples.js', app + 'editor-examples.js'],
  ['/assets/editors.css', 'packages/editors/index.css'],
  ['/modules/editors.js', 'packages/editors/index.js'],
  ['/form-examples.js', app + 'form-examples.js'],
  ['/font-awesome-groups.js', app + 'font-awesome-groups.js'],
  ['/assets/forms.css', 'packages/forms/index.css'],
  ['/modules/forms.js', 'packages/forms/index.js'],
  ['/utility-examples.js', app + 'utility-examples.js'],
  ['/icon-groups.js', app + 'icon-groups.js'],
  ['/assets/utilities.css', 'packages/utilities/index.css'],
  ['/modules/utilities.js', 'packages/utilities/index.js'],
  ['/assets/phosphor/regular/style.css', 'node_modules/@phosphor-icons/web/src/regular/style.css'],
  ['/assets/phosphor/regular/Phosphor.woff2', 'node_modules/@phosphor-icons/web/src/regular/Phosphor.woff2'],
  ['/assets/phosphor/fill/style.css', 'node_modules/@phosphor-icons/web/src/fill/style.css'],
  ['/assets/phosphor/fill/Phosphor-Fill.woff2', 'node_modules/@phosphor-icons/web/src/fill/Phosphor-Fill.woff2'],
  ['/assets/font-awesome/css/all.min.css', 'node_modules/@fortawesome/fontawesome-free/css/all.min.css'],
  ['/assets/font-awesome/LICENSE.txt', 'node_modules/@fortawesome/fontawesome-free/LICENSE.txt'],
  ...['fa-solid-900', 'fa-regular-400', 'fa-brands-400', 'fa-v4compatibility'].map(name =>
    ['/assets/font-awesome/webfonts/' + name + '.woff2', 'node_modules/@fortawesome/fontawesome-free/webfonts/' + name + '.woff2']),
  ['/assets/phosphor/LICENSE.txt', 'node_modules/@phosphor-icons/web/LICENSE'],
  ['/guided-examples.js', app + 'guided-examples.js'],
  ['/sequence-examples.js', app + 'sequence-examples.js'],
  ['/assets/sequences.css', 'packages/sequences/index.css'],
  ['/modules/sequences.js', 'packages/sequences/index.js'],
  ['/widget-examples.js', app + 'widget-examples.js'],
  ['/operational-media.js', app + 'operational-media.js'],
  ['/assets/widgets.css', 'packages/widgets/index.css'],
  ['/modules/widgets.js', 'packages/widgets/index.js'],
  ['/assets/revisao-operacional.webm', app + 'assets/revisao-operacional.webm'],
  ['/assets/interactions.css', 'packages/interactions/index.css'],
  ['/modules/interactions.js', 'packages/interactions/index.js'],
  ['/assets/team-portraits.webp', app + 'assets/team-portraits.webp'],
  ['/assets/interface.css', 'packages/interface/index.css'],
  ['/modules/interface.js', 'packages/interface/index.js'],
  ['/assets/presentation.css', 'packages/presentation/index.css'],
  ['/modules/presentation.js', 'packages/presentation/index.js'],
  ['/workspace-examples.js', app + 'workspace-examples.js'],
  ['/assets/project-lead.webp', app + 'assets/project-lead.webp'],
  ['/assets/workspace-courtyard.webp', app + 'assets/workspace-courtyard.webp'],
  ['/assets/loading.css', 'packages/loading/index.css'],
  ['/modules/loading.js', 'packages/loading/index.js'],
  ['/assets/navigation.css', 'packages/navigation/index.css'],
  ['/modules/navigation.js', 'packages/navigation/index.js'],
  ['/assets/patterns.css', 'packages/patterns/index.css'],
  ['/modules/patterns.js', 'packages/patterns/index.js'],
  ['/assets/tokens.json', 'packages/tokens/index.json'],
  ['/assets/contracts.json', 'packages/contracts.json'],
  ['/assets/tokens.css', 'packages/tokens/index.css'],
  ['/assets/feedback.css', 'packages/feedback/index.css'],
  ['/modules/feedback.js', 'packages/feedback/index.js'],
  ['/assets/bootstrap.css', 'node_modules/bootstrap/dist/css/bootstrap.min.css'],
  ['/assets/bootstrap.rtl.css', 'node_modules/bootstrap/dist/css/bootstrap.rtl.min.css'],
  ['/assets/urbanist-license.txt', 'node_modules/@fontsource-variable/urbanist/LICENSE'],
  ['/assets/urbanist.css', 'node_modules/@fontsource-variable/urbanist/index.css'],
  ['/modules/catalog.js', 'packages/catalog/index.js'],
  ['/modules/appearance.js', 'packages/appearance/index.js'],
  ['/api/navigation.json', 'docs/design/catalog-navigation.json'],
  ['/api/examples.json', 'docs/benchmark/example-inventory.json'],
]);
const contentTypes = {
  pdf:'application/pdf', zip:'application/zip', docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  svg: 'image/svg+xml', html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8',
  js: 'text/javascript; charset=utf-8', json: 'application/json; charset=utf-8',
  txt: 'text/plain; charset=utf-8', woff2: 'font/woff2', webp: 'image/webp', webm: 'video/webm',
};

function writeVideoRange(request, response, data) {
  const range = request.headers.range;
  if (!range || request.method !== 'GET') return false;
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!match) return false;
  const [, from, to] = match;
  const start = from ? Number(from) : Math.max(0, data.length - Number(to));
  const end = from && to ? Math.min(Number(to), data.length - 1) : data.length - 1;
  if (!Number.isSafeInteger(start) || end < start || start >= data.length) {
    response.writeHead(416, { 'Content-Range': 'bytes */' + data.length }).end();
    return true;
  }
  response.writeHead(206, {
    'Content-Type': contentTypes.webm,
    'Content-Range': 'bytes ' + start + '-' + end + '/' + data.length,
    'Content-Length': end + 1 - start,
    'Accept-Ranges': 'bytes',
    'X-Content-Type-Options': 'nosniff',
  }).end(data.subarray(start, end + 1));
  return true;
}

export function createProposalServer() {
  return createServer(async (request, response) => {
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    const url = new URL(request.url, 'http://localhost');
    const path = url.pathname;
    if (governanceAssets.has(path)) {
      const type = path.endsWith('.json') ? contentTypes.json : path.endsWith('.mjs') ? contentTypes.js : 'text/plain; charset=utf-8';
      response.writeHead(200, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff' })
        .end(request.method === 'HEAD' ? undefined : governanceAssets.get(path));
      return;
    }
    const familyKey = path.match(/^\/exemplos\/([a-z]+(?:-[a-z]+)*)\.html$/)?.[1];
    const family = downloads.get(familyKey);
    const font = path.match(/^\/assets\/files\/(urbanist-[a-z0-9-]+\.woff2)$/)?.[1];
    const appRoute = path === '/' || path === '/ia' || path === '/ia/' || path === '/aparencia' || path === '/andamento' || path === '/fluxos' || path === '/fluxos/' ||
      /^\/catalogo\/[a-z0-9-]+(?:\/[a-z0-9-]+)*\/?$/.test(path);
    const file = proposalAssets.get(path) ?? (font && 'node_modules/@fontsource-variable/urbanist/files/' + font) ??
      (appRoute ? app + 'index.html' : null);
    try {
      if (family) {
        const html = await renderComponentDownload(family, url.searchParams);
        response.writeHead(200, {
          'Content-Type': contentTypes.html,
          'Content-Disposition': 'attachment; filename="nexus-' + family.id + '.html"',
          'X-Content-Type-Options': 'nosniff',
        }).end(request.method === 'HEAD' ? undefined : html);
        return;
      }
      if (!file) {
        response.writeHead(404).end();
        return;
      }
      const data = await readFile(new URL(file, root));
      const extension = path.endsWith('-license.txt') ? 'txt' : file.split('.').at(-1);
      if (extension === 'webm' && writeVideoRange(request, response, data)) return;
      response.writeHead(200, {
        'Content-Type': contentTypes[extension],
        'Content-Length': data.length,
        ...(extension === 'webm' ? { 'Accept-Ranges': 'bytes' } : {}),
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff',
      }).end(request.method === 'HEAD' ? undefined : data);
    } catch (error) {
      response.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
    }
  });
}

if (process.argv[1] && new URL(import.meta.url).pathname === process.argv[1]) {
  const port = Number(process.env.PORT ?? 3000);
  createProposalServer().listen(port, '0.0.0.0', () => {
    console.log('Nexus UI em http://localhost:' + port);
  });
}
