import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import contract from '../packages/contracts.json' with { type: 'json' };
import source from '../packages/tokens/source.json' with { type: 'json' };

const formats = new Map([
  ['color', /^#[0-9a-f]{6}$/i],
  ['dimension', /^\d+(?:\.\d+)?(?:rem|px)$/],
  ['duration', /^\d+ms$/],
  ['fontFamily', /^[a-zA-Z -]+(?:, [a-zA-Z -]+)*$/],
  ['fontVariant', /^tabular-nums$/],
  ['shadow', /^0 \d+px \d+px #[0-9a-f]{8}$/i],
]);

const rgb = hex => hex.slice(1).match(/../g).map(pair => parseInt(pair, 16));
function luminance(hex) {
  return rgb(hex).reduce((total, channel, i) => {
    const c = channel / 255;
    return total + [0.2126, 0.7152, 0.0722][i] * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  }, 0);
}

const pairs = [
  ['text', 'canvas'], ['text', 'surface'], ['muted', 'surface'], ['accent', 'surface'],
  ['primary-ink', 'primary'], ['primary-ink', 'primary-hover'], ['contrast-ink', 'contrast-fill'],
  ['done-ink', 'done-bg'], ['waiting-ink', 'waiting-bg'], ['received-ink', 'received-bg'],
  ['focus', 'surface', 3], ['focus', 'canvas', 3], ['interactive-border', 'surface', 3],
];

export function generate({ schemaVersion, version, tokens, contrast }) {
  const mandatory = new Map(pairs.map(([fg, bg, min = 4.5]) => [fg + '/' + bg, min]));
  for (const { foreground, background, minimum } of contrast) {
    const key = foreground + '/' + background;
    assert.ok(Number.isFinite(minimum) && minimum >= (mandatory.get(key) ?? 3), key);
    assert.equal(tokens[foreground]?.$type, 'color', key);
    assert.equal(tokens[background]?.$type, 'color', key);
    mandatory.delete(key);
  }
  assert.equal(mandatory.size, 0, 'Critério de contraste obrigatório ausente');
  assert.equal(schemaVersion, 1);
  assert.equal(version, contract.tokenVersion);
  const themes = {};
  let css = '/* Gerado por npm run tokens:build. Edite source.json. */\n';
  for (const mode of ['light', 'dark']) {
    const values = themes[mode] = {};
    const visiting = new Set();
    function resolve(id) {
      if (Object.hasOwn(values, id)) return values[id];
      assert.ok(Object.hasOwn(tokens, id), 'Referência inexistente: ' + id);
      assert.ok(!visiting.has(id), 'Ciclo: ' + id);
      visiting.add(id);
      const { layer, $type: type, $value } = tokens[id];
      assert.match(id, /^[a-z][a-z0-9-]*$/);
      assert.ok(['primitive', 'semantic', 'component'].includes(layer), id);
      assert.deepEqual(Object.keys($value).sort(), ['dark', 'light'], id);
      let value = $value[mode];
      const alias = /^\{([a-z][a-z0-9-]*)\}$/.exec(value)?.[1];
      if (alias) {
        value = resolve(alias);
        assert.equal(tokens[alias].$type, type, 'Alias incompatível: ' + id);
      }
      assert.ok(type === 'integer' ? Number.isSafeInteger(value) :
        typeof value === 'string' && formats.get(type)?.test(value), 'Valor inválido: ' + id);
      visiting.delete(id);
      return values[id] = value;
    }
    const selector = mode === 'light' ? ':root, [data-bs-theme="light"]' : '[data-bs-theme="dark"]';
    css += selector + ' {\n  color-scheme: ' + mode + ';\n';
    for (const [id, token] of Object.entries(tokens)) {
      const value = resolve(id);
      const raw = token.$value[mode];
      const output = String(raw).startsWith('{') ? 'var(--' + raw.slice(1, -1) + ')' : value;
      css += '  --' + id + ': ' + output + ';\n';
    }
    for (const [key, target] of [['bs-link-color-rgb', 'bs-link-color'], ['bs-link-hover-color-rgb', 'link-hover']]) {
      values[key] = rgb(values[target]).join(', ');
      css += '  --' + key + ': ' + values[key] + ';\n';
    }
    css += '}\n';
    assert.deepEqual(Object.keys(values).map(id => '--' + id).sort(), contract.cssProperties);
    for (const { foreground, background, minimum } of contrast) {
      const a = luminance(values[foreground]);
      const b = luminance(values[background]);
      assert.ok((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) >= minimum,
        'Contraste insuficiente: ' + [mode, foreground, background].join(' '));
    }
  }
  return { css, json: JSON.stringify({ schemaVersion, version, themes }, null, 2) + '\n' };
}

if (import.meta.main) {
  for (const [extension, content] of Object.entries(generate(source))) {
    const file = new URL('../packages/tokens/index.' + extension, import.meta.url);
    if (process.argv.includes('--check')) {
      assert.ok(await readFile(file, 'utf8') === content, 'Execute npm run tokens:build para atualizar ' + file.pathname);
    } else await writeFile(file, content);
  }
}
