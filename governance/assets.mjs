import { readFileSync } from 'node:fs';
import pkg from '../package.json' with { type: 'json' };
import contracts from '../packages/contracts.json' with { type: 'json' };
import navigation from '../docs/design/catalog-navigation.json' with { type: 'json' };
import inventory from '../docs/benchmark/example-inventory.json' with { type: 'json' };
import { componentFamilies } from '../apps/design-proposal/component-examples.js';
import { prototypeFamilies } from '../apps/design-proposal/prototype-examples.js';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const json = value => JSON.stringify(value) + '\n';
const base = '/governance/v1/';
const skills = ['nexus-ui-design-system', 'nexus-ui-audit'];
const version = { schemaVersion: 1, libraryVersion: pkg.version };
const manifest = {
  ...contracts, dependencies: pkg.dependencies, skills,
  catalog: base + 'catalog.json', documentation: '/ia', recipes: '/fluxos',
  props: { root: contracts.mount.argument }, events: [],
  tokens: './tokens.json', installer: base + 'install.mjs',
};
const entries = new Map(inventory.examples.map(item => [item.reference, item]));
const components = [...Object.values(componentFamilies), ...prototypeFamilies].map(family => ({
  id: family.id, title: family.title, documentation: family.route,
  selector: '.' + (family.wrapper ?? 'nexus-feedback').split(' ').join('.'),
  modules: (family.modules ?? [family.module ?? 'feedback']).map(name => './' + name),
  examples: family.examples.filter(item => item.reference).map(item => {
    const entry = entries.get(item.reference);
    return {
      id: entry.reference, title: entry.label, variants: entry.variants, states: entry.observedStates,
      demo: entry.implementation, html: entry.snippet, test: entry.test,
    };
  }),
}));
const catalog = { ...version, components };

// Draft 7. Only the keys of public maps (exports, services…) are open.
const string = { type: 'string', minLength: 1 };
const list = (items, minItems = 1) => ({ type: 'array', items, minItems });
const strings = list(string);
const dictionary = additionalProperties => ({ type: 'object', minProperties: 1, additionalProperties });
const record = properties => ({ type: 'object', required: Object.keys(properties), properties, additionalProperties: false });
const schema = fields => ({
  $schema: 'http://json-schema.org/draft-07/schema#',
  ...record({ schemaVersion: { const: 1 }, libraryVersion: { ...string, pattern: '^[0-9]+[.][0-9]+[.][0-9]+$' }, ...fields }),
});
const manifestSchema = schema({
  tokenVersion: string, exports: dictionary(string), functions: dictionary(strings), services: dictionary(strings),
  mount: record({ argument: string, returns: string, lifecycle: string }), modes: strings, directions: strings,
  cssProperties: strings, dependencies: dictionary(string), skills: strings, catalog: string, documentation: string,
  props: dictionary(string), events: list(string, 0),
  recipes: string, tokens: string, installer: string,
});
const catalogSchema = schema({
  components: list(record({
    id: string, title: string, documentation: string, selector: string, modules: strings,
    examples: list(record({
      id: string, title: string, variants: list(record({ id: string, label: string })), states: list(string, 0),
      demo: string, html: string, test: string,
    })),
  })),
});
const files = {};
for (const name of skills) {
  files[name + '/SKILL.md'] = read(name + '/SKILL.md');
  files[name + '/lookup.mjs'] = read('lookup.mjs');
  files[name + '/references/manifest.json'] = json(manifest);
  files[name + '/references/catalog.json'] = json(catalog);
}
// Keep the public component IDs in sync with navigation and the mounted renderers.
const reuse = navigation.entries.filter(entry => entry.type === 'page').map(entry => {
  const family = components.find(item => item.documentation === entry.route);
  const source = [...Object.values(componentFamilies), ...prototypeFamilies].find(item=>item.id===family.id);
  const view = Number(entry.source.slice(-3));
  const interactive = (view >= 4 && view <= 7) || (view >= 9 && view <= 18) || (view >= 20 && view <= 25) || view === 28 || view === 29 || (view >= 31 && view <= 40) || (view >= 42 && view <= 49) || view === 51 || view === 52 || view === 53 || view === 54 || view === 55;
  return {
    route: entry.route, title: entry.label, family: family.id,
    ...(interactive ? { renderer: view <= 7 ? 'studio.js' : view <= 18 ? 'shop.js' : 'apps.js', module: '/studio-docs.js', method: 'exportComponent' } : {}),
    components: source.examples.map(example => {
      const key = example.id;
      return { id: (interactive ? entry.source : family.id) + '/' + key, key, title: example.title, demo: family.documentation+'#exemplo-'+key, ...(!interactive ? { html: '/exemplos/'+family.id+'.html' } : {}) };
    }),
  };
});
const index = [
  '# Nexus UI ' + pkg.version, '', '> Componentes para sistemas internos. Consulte o contrato antes de editar.', '',
  '## Reutilização fiel', '- [Índice das páginas e componentes](/governance/v1/reuse.json)',
  'Identifique data-nexus-component na rota. Quando houver module, execute no navegador da página const html = await (await import("/studio-docs.js")).exportComponent(key). Para a página inteira use a chave vazia. Preserve o HTML, estilos, fontes, licenças e interações.',
  'Nas demais rotas, abra o HTML indicado e use a seção #exemplo-<key> com seus módulos e tokens. Não inclua a interface do catálogo.', '',
  '## Recursos', '- [Instruções e skills](/ia)', '- [Manifesto](' + base + 'manifest.json' + ')',
  '- [Catálogo](' + manifest.catalog + ')',
  '- [Schema do manifesto](' + base + 'manifest.schema.json)',
  '- [Schema do catálogo](' + base + 'catalog.schema.json)',
  '- [Tokens](/assets/tokens.json)', '- [Modelos e fluxos](/fluxos)', '',
  '## Componentes', ...components.map(item => '- [' + item.title + '](' + item.documentation + ') — ' + item.id), '',
];
export const governanceAssets = new Map([
  [base + 'reuse.json', json(reuse)],
  ['/llms.txt', index.join('\n')],
  [base + 'manifest.json', json(manifest)], [base + 'catalog.json', json(catalog)],
  [base + 'manifest.schema.json', json(manifestSchema)], [base + 'catalog.schema.json', json(catalogSchema)],
  [base + 'install.mjs', read('install.mjs').replace('/* BUNDLE */ null', () => JSON.stringify(files))],
]);
