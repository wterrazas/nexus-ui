import { createHash } from 'node:crypto';
import { readFile, realpath, readdir } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import core from './core-0.2.0.json' with { type: 'json' };
import { version } from './rules.mjs';

export const hash = content => createHash('sha256').update(content).digest('hex');
export async function local(root, file) {
  const path = await realpath(resolve(root, file));
  if (!path.startsWith(root + sep)) throw new Error('Caminho externo');
  return readFile(path);
}

async function optional(root, file) {
  try {
    return (await local(root, file)).toString();
  } catch (error) {
    if (error.code === 'ENOENT') return '';
    throw error;
  }
}

export async function discover(root) {
  const pkg = JSON.parse(await optional(root, 'package.json') || '{}');
  const release = JSON.parse(await optional(root, 'version.json') || '{}');
  const markup = await optional(root, 'index.html');
  const deps = { ...pkg.devDependencies, ...pkg.dependencies };
  const angular = !!deps['@angular/core'] || markup.includes('<nexus-billing');
  const bundle = angular ? await optional(root, 'main.js') : '';
  const known = angular && hash(bundle) === core.angular['main.js'];
  const routes = ['/'];
  for (const entry of await readdir(root, { withFileTypes: true })) {
    if (!entry.isDirectory() || ['node_modules', 'assets', 'modules'].includes(entry.name)) continue;
    if (/^[a-z0-9_-]+$/i.test(entry.name) && await optional(root, entry.name + '/index.html')) routes.push('/' + entry.name + '/');
  }
  return {
    contract: 1, version, stack: angular ? 'angular' : 'html',
    detectedVersion: known ? version : release.name === 'nexus-ui' ? release.version : deps['nexus-ui'] ?? null,
    routes: routes.sort(), themes: ['light', 'dark'], widths: [360, 1280],
    fixtures: {}, review: null,
  };
}

export async function inspect(root, stack, routes) {
  const digests = {};
  let approved = true;
  const paths = [...Object.keys(core[stack]), ...routes.map(route => route.slice(1) + 'index.html'),
    'consumer.css', 'assets/urbanist.css', 'main.js', 'version.json', 'package.json', 'assets/bootstrap.min.css', 'assets/bootstrap.rtl.min.css'];
  for (const file of new Set(paths)) {
    const content = await optional(root, file);
    digests[file] = hash(content);
    if (core[stack][file] && digests[file] !== core[stack][file]) approved = false;
  }
  for (const font of ['latin', 'latin-ext']) {
    const name = 'assets/files/urbanist-' + font + '-wght-normal.woff2';
    try { digests[name] = hash(await local(root, name)); }
    catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
  const markup = await optional(root, 'index.html');
  const metadata = JSON.parse(await optional(root, 'version.json') || '{}');
  if (stack === 'html' && (metadata.name !== 'nexus-ui' || metadata.version !== version)) approved = false;
  if (!Object.keys(core[stack]).every(path => markup.includes('"' + path + '"') || markup.includes("'" + path + "'"))) approved = false;
  const script = await optional(root, 'main.js');
  const entry = await optional(root, 'main.ts') || await optional(root, 'src/main.ts') || script;
  return {
    approved, digests,
    signals: {
      import: /from\s*['"]nexus-ui\//.test(entry) || /NexusUI\.mount/.test(script),
      markup: /data-nexus-|<nexus-billing/.test(markup),
      tokens: /var\(--[\w-]+/.test(await optional(root, 'consumer.css')),
      stylesheet: /assets\/nexus\.min\.css/.test(markup),
    },
  };
}
