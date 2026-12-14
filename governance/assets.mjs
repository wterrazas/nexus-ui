import { readFileSync } from 'node:fs';
import pkg from '../package.json' with { type: 'json' };
import contracts from '../packages/contracts.json' with { type: 'json' };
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
const index = [
  '# Nexus UI ' + pkg.version, '', '> Componentes para sistemas internos. Consulte o contrato antes de editar.', '',
  '## Recursos', '- [Instruções e skills](/ia)', '- [Manifesto](' + base + 'manifest.json' + ')',
  '- [Catálogo](' + manifest.catalog + ')',
  '- [Schema do manifesto](' + base + 'manifest.schema.json)',
  '- [Schema do catálogo](' + base + 'catalog.schema.json)',
  '- [Tokens](/assets/tokens.json)', '- [Modelos e fluxos](/fluxos)', '',
  '## Componentes', ...components.map(item => '- [' + item.title + '](' + item.documentation + ') — ' + item.id), '',
];
export const governanceAssets = new Map([
  ['/llms.txt', index.join('\n')],
  [base + 'manifest.json', json(manifest)], [base + 'catalog.json', json(catalog)],
  [base + 'manifest.schema.json', json(manifestSchema)], [base + 'catalog.schema.json', json(catalogSchema)],
  [base + 'install.mjs', read('install.mjs').replace('/* BUNDLE */ null', () => JSON.stringify(files))],
]);
