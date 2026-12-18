import { destinations } from './service-state-examples.js';
import { contributors, stories, topics } from './journal.js';
import { studio } from './studio.js';

// Only the portal imports this module. Exports are built from the renderer, never the portal DOM.
async function embeddedStyles(view, id) {
  const response = await fetch('/studio.css');
  if (!response.ok) throw Error();
  const font = await dataURL('/assets/files/urbanist-latin-wght-normal.woff2');
  const license = await fetch('/assets/urbanist-license.txt');
  if (!license.ok) throw Error('Licença Urbanist indisponível');
  let css =
    '/*! ' +
    (await license.text()) +
    ' */\n@font-face{font-family:"Urbanist Variable";font-weight:100 900;src:url(' +
    font +
    ') format("woff2")}\n' +
    (await response.text());
  if (view >= 9) {
    const extra = await fetch(view >= 20 ? '/apps.css' : '/shop.css');
    if (!extra.ok) throw Error();
    css += await extra.text();
    if (view === 52) css = css.replaceAll('/assets/lost-studio.webp', await dataURL('/assets/lost-studio.webp'));
    if (view === 53) css = css.replaceAll('/assets/lenses.webp', await dataURL('/assets/lenses.webp'));
    if (view === 54) css = css.replaceAll('/assets/portal-door.webp', await dataURL('/assets/portal-door.webp'));
    if (view === 55) css = css.replaceAll('/assets/crew.webp', await dataURL('/assets/crew.webp'));
    if (view === 49) for (const name of ['journal-top', 'journal-grid']) {
      const path = '/assets/' + name + '.webp';
      css = css.replaceAll(path, await dataURL(path));
    }
    css = css.replaceAll('/assets/catalog.webp', await dataURL('/assets/catalog.webp'));
    if (view === 9 || view === 11 || view === 12 || view === 17 || view === 18 || view === 22)
      css = css.replaceAll('/assets/categories.webp', await dataURL('/assets/categories.webp'));
    if (view === 10 || view === 12)
      css = css.replaceAll('/assets/sneakers.webp', await dataURL('/assets/sneakers.webp'));
    if (view === 12 || view === 17 || view === 18)
      css = css.replaceAll('/assets/grid-products.webp', await dataURL('/assets/grid-products.webp'));
    if (view === 24)
      css = css.replaceAll('/assets/post-parka.webp', await dataURL('/assets/post-parka.webp'));
    if (view === 13 || view === 24)
      css = css.replaceAll('/assets/project-covers.webp', await dataURL('/assets/project-covers.webp'));
  }
  for (const file of ['team-portraits.webp', 'workspace-courtyard.webp', 'world.svg']) {
    const path = '/assets/' + file;
    const needed =
      file === 'world.svg'
        ? view === 3 && (!id || id === 'mapa')
        : file === 'workspace-courtyard.webp'
          ? view >= 20 || view === 13 || (view === 1 && (!id || id === 'lancamento'))
          : true;
    if (!needed) {
      css = css.replaceAll('url(' + path + ')', 'none');
      continue;
    }
    const url = await dataURL(path);
    css = css.replaceAll(path, url);
  }
  const portrait = '/assets/project-lead.webp';
  return view === 1 && (!id || id === 'lancamento')
    ? css.replaceAll(portrait, await dataURL(portrait))
    : css.replaceAll('url(' + portrait + ')', 'none');
}

async function dataURL(path) {
  const data = await fetch(path);
  if (!data.ok) throw Error();
  const blob = await data.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
const files = ['manual.pdf', 'campanha.docx', 'ativos.zip'].map((name) => ({ name, url: '/assets/' + name }));
const instances = new WeakMap();
export function displayStudio(main, view, renderer = studio) {
  const root = document.createElement('div');
  main.append(root);
  instances.set(root, { view, renderer });
  const identify = () => {
    root.dataset.nexusComponent = 'AV-M' + String(view < 9 ? view + 3 : view).padStart(3, '0');
    for (const card of root.querySelectorAll('section[data-key]'))
      card.dataset.nexusComponent = root.dataset.nexusComponent + '/' + card.dataset.key;
  };
  renderer(root, view, '', view === 52 ? destinations : (view === 49 || view === 51) ? { contributors, stories, topics } : files, identify);
  identify();
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
// Export initial states only. Never serialize the user's DOM, messages or uploads.
export async function exportComponent(id = '', root = document.querySelector('.studio')) {
  const { view, renderer } = instances.get(root);
  const parent = id
    ? [...root.querySelectorAll('section[data-key]')].find((x) => x.dataset.key === id)
    : root.querySelector('header');
  if (!parent) throw new RangeError('Componente desconhecido');
  const css = await embeddedStyles(view, id);
  let bundle = '';
  if (
    view < 20 &&
    (view >= 9 || parent === root.querySelector('header') || parent.querySelector('[data-chart]'))
  ) {
    const [lib, license] = await Promise.all(
      ['/apexcharts.min.js', '/apex-license.txt'].map(async (path) => {
        const response = await fetch(path);
        if (!response.ok) throw Error();
        return response.text();
      }),
    );
    bundle = `<script>/*! ${license} */
${lib.replace(/<\/script/gi, '<\\/script')}
</script>`;
  }
  const attachments = view === 52 ? destinations : (view === 49 || view === 51) ? { contributors, stories, topics } :
    view === 1 && (!id || id === 'aprovacoes')
      ? await Promise.all(files.map(async (file) => ({ name: file.name, url: await dataURL(file.url) })))
      : [];

  const theme = document.documentElement.dataset.bsTheme;
  const fragment = `${bundle}<style>${css}</style>
<div data-bs-theme="${theme}" dir="${document.documentElement.dir}"><div ${id ? 'data-single' : ''}></div></div>
<script>(${renderer.toString()})(document.currentScript.previousElementSibling.firstElementChild,${view},${JSON.stringify(id)},${JSON.stringify(attachments)});</script>`;
  return fragment;
}
