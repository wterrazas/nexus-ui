import assert from 'node:assert/strict';
import { test } from 'node:test';
import { classifyLink, routeKey } from '../scripts/benchmark-avava.mjs';

const base = 'https://templates-preview.com/dashboard/avava-studioos/bootstrap/';

test('reconhece somente rotas da edição Bootstrap e registra âncoras à parte', () => {
  assert.equal(classifyLink(base), 'route');
  assert.equal(classifyLink(base + 'ui-buttons.html?sample=1'), 'route');
  assert.equal(classifyLink(base + 'ui-buttons.html#example'), 'anchor');
  assert.equal(classifyLink(base + 'assets/palette.css'), 'other-resource');
  assert.equal(classifyLink(new URL('../react/index.html', base)), 'outside');
  assert.equal(classifyLink('https://example.com/ui-buttons.html'), 'outside');
});

test('normaliza a página inicial e mantém variantes por query', () => {
  assert.equal(routeKey(base), routeKey(base + 'index.html'));
  assert.equal(routeKey(base + 'ui-buttons.html?a=1#section'), base + 'ui-buttons.html?a=1');
  assert.notEqual(routeKey(base + 'ui-buttons.html?a=1'), routeKey(base + 'ui-buttons.html?a=2'));
});
