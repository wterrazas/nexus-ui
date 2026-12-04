import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');

export async function renderComponentDownload(family, query) {
  const theme = query.get('tema') === 'dark' ? 'dark' : 'light';
  const direction = query.get('direcao') === 'rtl' ? 'rtl' : 'ltr';
  const bootstrapPath = direction === 'rtl' ? 'bootstrap.rtl.min.css' : 'bootstrap.min.css';
  const mounts = { feedback: 'mountFeedback', patterns: 'mountPatterns', navigation: 'mountNavigation', loading: 'mountLoading', presentation: 'mountPresentation' };
  const modules = family.modules ?? [family.module ?? 'feedback'];
  const [bootstrap, license, tokens, ...parts] = await Promise.all([
    read('node_modules/bootstrap/dist/css/' + bootstrapPath),
    read('node_modules/bootstrap/LICENSE'),
    read('packages/tokens/index.css'),
    ...modules.map(id => read('packages/' + id + '/index.css')),
    ...modules.map(id => read('packages/' + id + '/index.js')),
  ]);
  const styles = parts.slice(0, modules.length).join('\n');
  const script = parts.slice(modules.length).join('\n');
  const initializers = modules.map(id => mounts[id] + "(document.querySelector('main'));").join('\n');
  const mediaPath = '/assets/workspace-courtyard.webp';
  let media = mediaPath;
  if (family.examples.some(example => example.markup.includes(mediaPath))) {
    const image = await readFile(new URL('apps/design-proposal' + mediaPath, root));
    media = 'data:image/webp;base64,' + image.toString('base64');
  }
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
    <div class="${family.wrapper ?? 'nexus-feedback'}">${example.markup.replaceAll(mediaPath, media)}</div>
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
