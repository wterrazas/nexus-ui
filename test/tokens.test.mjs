import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { generate } from '../scripts/tokens.mjs';
import source from '../packages/tokens/source.json' with { type: 'json' };
import contract from 'nexus-ui/contracts.json' with { type: 'json' };
import pkg from '../package.json' with { type: 'json' };
import manifest from '../docs/design/catalog-navigation.json' with { type: 'json' };
import inventory from '../docs/benchmark/example-inventory.json' with { type: 'json' };
import { createCatalog, createExampleIndex } from 'nexus-ui/catalog';
import { createAppearance } from 'nexus-ui/appearance';

test('CSS e JSON reproduzíveis nos dois temas', async () => {
  for (const [ext, result] of Object.entries(generate(source))) {
    assert.equal(await readFile(new URL(import.meta.resolve('nexus-ui/tokens.' + ext)), 'utf8'), result);
  }
});
for (const [name, mutate, pattern] of [
  ['ciclo', t => t.canvas.$value.dark = '{canvas}', /Ciclo/],
  ['referência', t => t.text.$value.light = '{missing}', /inexistente/],
  ['tipo', t => t.text.$value.light = '{nexus-pill}', /incompatível/],
  ['cor', t => t.text.$value.dark = 'red', /Valor inválido/],
  ['contraste', t => t.text.$value.light = '{canvas}', /Contraste/],
  ['modo', t => delete t.text.$value.dark, /text/],
  ['nome', t => t.Invalid = t.text, /Invalid/],
]) {
  test('Rejeita erro de ' + name, () => {
    const input = structuredClone(source);
    mutate(input.tokens);
    assert.throws(() => generate(input), pattern);
  });
}

test('Contrato de exportações e serviços públicos', async () => {
  assert.equal(pkg.version, contract.libraryVersion);
  assert.deepEqual(pkg.exports, contract.exports);
  for (const key of Object.keys(contract.exports)) {
    const path = 'nexus-ui' + key.slice(1);
    assert.ok((await readFile(new URL(import.meta.resolve(path)))).length);
    if (contract.functions[key]) assert.deepEqual(Object.keys(await import(path)), contract.functions[key]);
  }
  const catalog = createCatalog(manifest);
  const services = { createCatalog: catalog, createExampleIndex: createExampleIndex(catalog, inventory), createAppearance: createAppearance() };
  for (const [name, service] of Object.entries(services)) {
    assert.deepEqual(Object.keys(service).filter(key => typeof service[key] === 'function'), contract.services[name]);
  }
  services.createAppearance.dispose();
});

test('Critérios de contraste obrigatórios não podem ser omitidos ou reduzidos', () => {
  const input = structuredClone(source);
  input.contrast.pop();
  assert.throws(() => generate(input), /obrigatório/);
  input.contrast[0].minimum = 1;
  assert.throws(() => generate(input), /text\/canvas/);
});
