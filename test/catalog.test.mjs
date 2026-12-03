import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { createCatalog } from 'nexus-ui/catalog';

const data = JSON.parse(await readFile('docs/design/catalog-navigation.json', 'utf8'));
const catalog = createCatalog(data);

test('resolve as URLs de página e conserva os agrupadores no caminho', () => {
  const route = '/catalogo/componentes/interface/botoes';
  const page = catalog.resolve(route + '/?tab=exemplos#variantes');
  assert.equal(page.label, 'Botões');
  assert.deepEqual(catalog.breadcrumbs(page.id).map(entry => entry.label), ['Componentes', 'Interface', 'Botões']);
  assert.ok(catalog.children(page.parent).includes(page));
  assert.equal(catalog.get(page.id), page);
  assert.equal(catalog.resolve('https://example.org' + route), null);
  assert.equal(catalog.resolve('/catalogo/pagina-inexistente'), null);
});

test('mantém os atalhos no menu e os resolve para a mesma página canônica', () => {
  for (const shortcut of catalog.children().filter(entry => entry.type === 'shortcut')) {
    const destination = catalog.resolve(shortcut.route);
    assert.equal(destination.type, 'page');
    assert.notEqual(destination.id, shortcut.id);
  }
  assert.equal(catalog.children().filter(entry => entry.type === 'shortcut').length, 3);
});

test('busca por rótulo, categoria, sinônimo e referência com ordem previsível', () => {
  const buttons = catalog.resolve('/catalogo/componentes/interface/botoes');
  assert.equal(catalog.search('BOTOES')[0], buttons);
  assert.equal(catalog.search('button')[0], buttons);
  assert.equal(catalog.search('AV-M086')[0], buttons);
  assert.equal(catalog.search('abrir agenda')[0].label, 'Agenda');
  assert.ok(catalog.search('interface ações').includes(buttons));
  assert.equal(catalog.search('tabela', { limit: 1 }).length, 1);
  assert.ok(catalog.search('tabela', { limit: 30 }).every(entry => entry.type === 'page'));
  assert.deepEqual(catalog.search(''), []);
  assert.deepEqual(catalog.search('dashboard', { limit: 0 }), []);
});

test('valida caminhos canônicos, hierarquias e atalhos quebrados', () => {
  const group = { id: 'g', label: 'Grupo', type: 'group' };
  const page = { id: 'a', label: 'Página', type: 'page', parent: 'g', route: '/catalogo/pagina' };
  const manifest = (...entries) => ({ version: 1, entries });
  assert.throws(() => createCatalog(manifest(group, page, { ...page, id: 'b' })), /canônica duplicada/);
  assert.throws(() => createCatalog(manifest({ ...group, parent: 'g' })), /Hierarquia/);
  assert.throws(() => createCatalog(manifest(group, { ...page, parent: 'x' })), /Hierarquia/);
  assert.throws(() => createCatalog(manifest(group, { ...page, type: 'shortcut' })), /sem página/);
  assert.throws(() => createCatalog(manifest(group, { ...page, route: '/catalogo/../pagina' })), /inválido/);
  assert.throws(() => createCatalog({ version: 2 }), /incompatível/);
});

test('não altera a busca original se o manifesto ou resultados forem modificados', () => {
  const input = JSON.parse(JSON.stringify(data));
  const isolated = createCatalog(input);
  input.entries.find(entry => entry.source === 'AV-M086').label = 'Outro';
  assert.equal(isolated.search('Botões')[0].label, 'Botões');
  assert.throws(() => isolated.children().pop(), TypeError);
  assert.throws(() => isolated.search('Botões')[0].keywords.push('palavra'), TypeError);
});
