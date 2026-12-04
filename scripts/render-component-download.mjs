import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');

export async function renderComponentDownload(family, query) {
  const theme = query.get('tema') === 'dark' ? 'dark' : 'light';
  const direction = query.get('direcao') === 'rtl' ? 'rtl' : 'ltr';
  const bootstrapPath = direction === 'rtl' ? 'bootstrap.rtl.min.css' : 'bootstrap.min.css';
  const mounts = { patterns: 'mountPatterns', navigation: 'mountNavigation' };
  const mount = mounts[family.module] ?? 'mountFeedback';
  const componentPath = 'packages/' + (Object.hasOwn(mounts, family.module) ? family.module : 'feedback') + '/';
  const [bootstrap, license, tokens, styles, script] = await Promise.all([
    read('node_modules/bootstrap/dist/css/' + bootstrapPath),
    read('node_modules/bootstrap/LICENSE'),
    read('packages/tokens/index.css'),
    read(componentPath + 'index.css'),
    read(componentPath + 'index.js'),
  ]);
  return `<!doctype html>
<html lang="pt-BR" dir="${direction}" data-bs-theme="${theme}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${family.title} · Nexus UI</title>
  <!-- Bootstrap · ${license} -->
  <style>
  ${bootstrap.replace(/\/\*# sourceMappingURL=.*?\*\//, '')}
  ${tokens}
  ${styles}
  main { max-inline-size: 55rem; margin-inline: auto; padding: 1.25rem; }
  main > section { padding: 1rem; margin-block-start: 1rem; background: var(--surface); border: 1px solid var(--line); border-radius: .75rem; }
  </style>
</head>
<body>
<main>
  <h1>${family.title}</h1>
  <p>${family.description}</p>
  ${family.examples.map(example => `<section aria-labelledby="exemplo-${example.id}">
    <h2 id="exemplo-${example.id}">${example.title}</h2>
    <p>${example.description}</p>
    <div class="${family.wrapper ?? 'nexus-feedback'}">${example.markup}</div>
  </section>`).join('\n  ')}
</main>
<script type="module">
${script.replaceAll('</script', '<\\/script')}
${mount}(document.querySelector('main'));
</script>
</body>
</html>
`;
}
