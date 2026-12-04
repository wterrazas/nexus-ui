import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const app = 'apps/design-proposal/';
const paths = new Map([
  ['/proposal.css', app + 'proposal.css'],
  ['/proposal.js', app + 'proposal.js'],
  ['/samples.js', app + 'samples.js'],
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
  woff2: 'font/woff2',
};

export function createProposalServer() {
  return createServer(async (request, response) => {
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    const path = new URL(request.url, 'http://localhost').pathname;
    const font = path.match(/^\/assets\/files\/(urbanist-[a-z0-9-]+\.woff2)$/)?.[1];
    const appRoute = path === '/' || path === '/aparencia' ||
      /^\/catalogo\/[a-z0-9-]+(?:\/[a-z0-9-]+)*\/?$/.test(path);
    const file = paths.get(path) ?? (font && 'node_modules/@fontsource-variable/urbanist/files/' + font) ??
      (appRoute ? app + 'index.html' : null);
    try {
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
