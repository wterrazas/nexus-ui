import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');

async function embedUrbanist() {
  const base = 'node_modules/@fontsource-variable/urbanist/';
  const [css, license] = await Promise.all([read(base + 'index.css'), read(base + 'LICENSE')]);
  const sources = await Promise.all([...css.matchAll(/url\(\.\/(files\/[a-z0-9-]+\.woff2)\)/g)].map(async ([reference, path]) => {
    const font = await readFile(new URL(base + path, root));
    return [reference, 'url(data:font/woff2;base64,' + font.toString('base64') + ')'];
  }));
  return {
    license,
    css: sources.reduce((result, [reference, embedded]) => result.replace(reference, embedded), css),
  };
}

export async function renderComponentDownload(family, query) {
  const theme = query.get('tema') === 'dark' ? 'dark' : 'light';
  const direction = query.get('direcao') === 'rtl' ? 'rtl' : 'ltr';
  const bootstrapPath = direction === 'rtl' ? 'bootstrap.rtl.min.css' : 'bootstrap.min.css';
  const mounts = { feedback: 'mountFeedback', patterns: 'mountPatterns', navigation: 'mountNavigation', loading: 'mountLoading', presentation: 'mountPresentation', interface: 'mountInterface', interactions: 'mountInteractions', widgets: 'mountWidgets', sequences: 'mountSequences' };
  const modules = family.modules ?? [family.module ?? 'feedback'];
  const [bootstrap, license, tokens, ...parts] = await Promise.all([
    read('node_modules/bootstrap/dist/css/' + bootstrapPath),
    read('node_modules/bootstrap/LICENSE'),
    read('packages/tokens/index.css'),
    ...modules.map(id => read('packages/' + id + '/index.css')),
    ...modules.map(id => read('packages/' + id + '/index.js')),
  ]);
  const font = family.embedUrbanist ? await embedUrbanist() : null;
  const styles = parts.slice(0, modules.length).join('\n');
  const script = parts.slice(modules.length).join('\n');
  const initializers = modules.map(id => mounts[id] + "(document.querySelector('main'));").join('\n');
  const assets = [
    ['/assets/workspace-courtyard.webp', 'image/webp'],
    ['/assets/team-portraits.webp', 'image/webp'],
    ['/assets/revisao-operacional.webm', 'video/webm'],
  ];
  const media = await Promise.all(assets
    .filter(([path]) => family.examples.some(example => example.markup.includes(path)))
    .map(async ([path, type]) => {
      const data = await readFile(new URL('apps/design-proposal' + path, root));
      return [path, 'data:' + type + ';base64,' + data.toString('base64')];
    }));
  return `<!doctype html>
<html lang="pt-BR" dir="${direction}" data-bs-theme="${theme}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${family.title} · Nexus UI</title>
  <!-- Bootstrap · ${license} -->
  ${font ? '<!-- Urbanist · ' + font.license + ' -->' : ''}
  <style>
  ${bootstrap.replace(/\/\*# sourceMappingURL=.*?\*\//, '')}
  ${tokens}
  ${font?.css ?? ''}
  ${styles}
  main { max-inline-size: 55rem; margin-inline: auto; padding: 1.25rem; }
  main > section { padding: 1rem; margin-block-start: 1rem; background: var(--surface); border: 1px solid var(--line); border-radius: var(--nexus-card-radius); }
  .btn { --bs-btn-border-radius: var(--nexus-pill); }
  </style>
</head>
<body>
<main>
  <h1>${family.title}</h1>
  <p>${family.description}</p>
  ${family.examples.map(example => `<section aria-labelledby="exemplo-${example.id}">
    <h2 id="exemplo-${example.id}">${example.title}</h2>
    <p>${example.description}</p>
    <div class="${family.wrapper ?? 'nexus-feedback'}">${media.reduce((markup, [path, embedded]) => markup.replaceAll(path, embedded), example.markup)}</div>
  </section>`).join('\n  ')}
</main>
<script type="module">
${script.replaceAll('</script', '<\\/script')}
${initializers}
</script>
</body>
</html>
`;
}
