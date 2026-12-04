import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

import { componentFamilies } from '../apps/design-proposal/component-examples.js';
import { renderComponentDownload } from './render-component-download.mjs';

const root = new URL('../', import.meta.url);
const app = 'apps/design-proposal/';
const paths = new Map([
  ['/proposal.css', app + 'proposal.css'],
  ['/proposal.js', app + 'proposal.js'],
  ['/samples.js', app + 'samples.js'],
  ['/component-examples.js', app + 'component-examples.js'],
  ['/component-pages.js', app + 'component-pages.js'],
  ['/pattern-examples.js', app + 'pattern-examples.js'],
  ['/navigation-examples.js', app + 'navigation-examples.js'],
  ['/presentation-examples.js', app + 'presentation-examples.js'],
  ['/interface-examples.js', app + 'interface-examples.js'],
  ['/interaction-examples.js', app + 'interaction-examples.js'],
  ['/assets/interactions.css', 'packages/interactions/index.css'],
  ['/modules/interactions.js', 'packages/interactions/index.js'],
  ['/assets/team-portraits.webp', app + 'assets/team-portraits.webp'],
  ['/assets/interface.css', 'packages/interface/index.css'],
  ['/modules/interface.js', 'packages/interface/index.js'],
  ['/assets/presentation.css', 'packages/presentation/index.css'],
  ['/modules/presentation.js', 'packages/presentation/index.js'],
  ['/workspace-examples.js', app + 'workspace-examples.js'],
  ['/assets/workspace-courtyard.webp', app + 'assets/workspace-courtyard.webp'],
  ['/assets/loading.css', 'packages/loading/index.css'],
  ['/modules/loading.js', 'packages/loading/index.js'],
  ['/assets/navigation.css', 'packages/navigation/index.css'],
  ['/modules/navigation.js', 'packages/navigation/index.js'],
  ['/assets/patterns.css', 'packages/patterns/index.css'],
  ['/modules/patterns.js', 'packages/patterns/index.js'],
  ['/assets/tokens.css', 'packages/tokens/index.css'],
  ['/assets/feedback.css', 'packages/feedback/index.css'],
  ['/modules/feedback.js', 'packages/feedback/index.js'],
  ['/assets/bootstrap.css', 'node_modules/bootstrap/dist/css/bootstrap.min.css'],
  ['/assets/bootstrap.rtl.css', 'node_modules/bootstrap/dist/css/bootstrap.rtl.min.css'],
  ['/assets/urbanist.css', 'node_modules/@fontsource-variable/urbanist/index.css'],
  ['/modules/catalog.js', 'packages/catalog/index.js'],
  ['/modules/appearance.js', 'packages/appearance/index.js'],
  ['/api/navigation.json', 'docs/design/catalog-navigation.json'],
  ['/api/examples.json', 'docs/benchmark/example-inventory.json'],
]);
const contentTypes = {
  html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8',
  js: 'text/javascript; charset=utf-8', json: 'application/json; charset=utf-8',
  woff2: 'font/woff2', webp: 'image/webp',
};

export function createProposalServer() {
  return createServer(async (request, response) => {
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    const url = new URL(request.url, 'http://localhost');
    const path = url.pathname;
    const familyKey = path.match(/^\/exemplos\/([a-z]+(?:-[a-z]+)*)\.html$/)?.[1];
    const family = Object.hasOwn(componentFamilies, familyKey) ? componentFamilies[familyKey] : null;
    const font = path.match(/^\/assets\/files\/(urbanist-[a-z0-9-]+\.woff2)$/)?.[1];
    const appRoute = path === '/' || path === '/aparencia' ||
      /^\/catalogo\/[a-z0-9-]+(?:\/[a-z0-9-]+)*\/?$/.test(path);
    const file = paths.get(path) ?? (font && 'node_modules/@fontsource-variable/urbanist/files/' + font) ??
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
      response.writeHead(200, {
        'Content-Type': contentTypes[file.split('.').at(-1)],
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
