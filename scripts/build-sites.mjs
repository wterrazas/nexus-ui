import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { componentFamilies } from '../apps/design-proposal/component-examples.js';
import { prototypeFamilies } from '../apps/design-proposal/prototype-examples.js';
import { routes } from '../apps/design-proposal/samples.js';
import { renderComponentDownload } from './render-component-download.mjs';
import { proposalAssets } from './serve-design-proposal.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = resolve(process.argv[2] ?? resolve(root, 'dist'));
const fonts = 'node_modules/@fontsource-variable/urbanist/files';
const navigation = JSON.parse(await readFile(resolve(root, 'docs/design/catalog-navigation.json'), 'utf8'));

async function write(path, content) {
  const destination = resolve(output, path);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, content);
}

async function copy(path, source) {
  const destination = resolve(output, path);
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(resolve(root, source), destination);
}

const destinations = new Set([
  '/', '/andamento', ...Object.values(routes), ...navigation.entries.flatMap(entry => entry.route ?? []),
]);
const shell = (await readFile(resolve(root, 'apps/design-proposal/index.html'), 'utf8'))
  .replace('<html ', '<html data-static-site ');
const themes = ['light', 'dark'];
const directions = ['ltr', 'rtl'];
await Promise.all([
  ...[...destinations].map(route => write(route.slice(1) + (route === '/' ? '' : '/') + 'index.html', shell)),
  ...[...proposalAssets].map(([path, source]) => copy(path.slice(1), source)),
  ...await readdir(resolve(root, fonts)).then(names => names.filter(name => name.endsWith('.woff2'))
    .map(name => copy('assets/files/' + name, fonts + '/' + name))),
  ...[...Object.values(componentFamilies), ...prototypeFamilies].map(async family => {
    for (const theme of themes) {
      for (const direction of directions) {
        const html = await renderComponentDownload(family, new URLSearchParams({ tema: theme, direcao: direction }), { compact: true });
        await write(`exemplos/${theme}/${direction}/${family.id}.html`, html);
        if (theme === 'light' && direction === 'ltr') await write(`exemplos/${family.id}.html`, html);
      }
    }
  }),
]);
console.log(`Nexus UI · ${destinations.size} rotas no Site estático · ${output}`);
