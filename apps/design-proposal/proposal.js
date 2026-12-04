import { createCatalog, createExampleIndex } from '/modules/catalog.js';
import { createAppearance } from '/modules/appearance.js';
import { componentFamilies } from '/component-examples.js';
import { renderComponents } from '/component-pages.js';
import { descriptions, renderers, routes } from '/samples.js';

const main = document.querySelector('main');
const sidebar = document.querySelector('#catalog-nav');
const preferences = createAppearance();
const bootstrap = document.querySelector('#bootstrap-sheet');
function updateDirection({ direction }) {
  bootstrap.href = direction === 'rtl' ? '/assets/bootstrap.rtl.css' : '/assets/bootstrap.css';
}
updateDirection(preferences.getState());
preferences.subscribe(updateDirection);

const sampleLinks = [
  ['buttons', 'Componentes', 'Ações e estados de interação'],
  ['form', 'Formulários', 'Preenchimento e mensagens de retorno'],
  ['table', 'Tabelas', 'Pesquisa, navegação e exportação'],
  ['dashboard', 'Painéis', 'Indicadores e evolução no tempo'],
];

function home() {
  main.innerHTML = `<section class="intro" aria-labelledby="home-title">
    <div class="intro-copy">
      <h1 id="home-title">Catálogo de interface</h1>
      <p>Explore componentes e padrões para produtos corporativos e experimente como eles se comportam nos fluxos de trabalho.</p>
      <a class="btn btn-primary" href="${componentFamilies.alertas.route}">Explorar componentes <span class="arrow" aria-hidden="true">→</span></a>
    </div>
    <div class="intro-example">
      <div class="preview-panel">
        <div class="split preview-title"><strong>Fila de solicitações</strong><span>Hoje</span></div>
        <div class="preview-row"><div><strong>Acesso ao portal</strong><small>NX-204 · Atendimento</small></div><span class="state waiting">Em análise</span></div>
        <div class="preview-row"><div><strong>Atualização cadastral</strong><small>NX-203 · Operações</small></div><span class="state done">Concluída</span></div>
        <a class="preview-link" href="${routes.table}">Abrir tabela de exemplo <span class="arrow" aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>
  <section class="section-space" aria-labelledby="samples-title">
    <div class="section-heading"><h2 id="samples-title">Exemplos navegáveis</h2><a href="/aparencia">Ajustar aparência <span class="arrow" aria-hidden="true">→</span></a></div>
    <div class="sample-grid">${sampleLinks.map(([key, area, focus]) => `
      <a class="surface sample-card" href="${routes[key]}">
        <span class="area">${area}</span><span class="arrow" aria-hidden="true">→</span>
        <h3>${descriptions[key][0]}</h3><p>${focus}</p>
      </a>`).join('')}</div>
  </section>
  <section class="section-space surface browse"><h2>Encontre uma página</h2><p>Use a navegação por área ou busque pelo nome de um componente, tela ou fluxo.</p>
    <button type="button" class="btn btn-outline-secondary" id="browse-search">Buscar no catálogo</button>
  </section>`;
  main.querySelector('#browse-search').addEventListener('click', openSearch);
}

const dialog = document.querySelector('#search-dialog');
const search = document.querySelector('#search-input');
const results = document.querySelector('#search-results');
let catalog;
function openSearch() {
  if (dialog.open) return;
  dialog.showModal();
  search.focus();
}
document.querySelector('#open-search').addEventListener('click', openSearch);
document.querySelector('#toggle-menu').addEventListener('click', event => {
  const button = event.currentTarget;
  const open = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!open));
  sidebar.classList.toggle('expanded', !open);
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey &&
      !event.target.closest('input, textarea, select, [contenteditable]') && !dialog.open) {
    event.preventDefault();
    openSearch();
  }
});
function link(label, path) {
  const anchor = document.createElement('a');
  anchor.href = path;
  anchor.textContent = label;
  if (path === currentPath) anchor.setAttribute('aria-current', 'page');
  return anchor;
}

function renderSearch() {
  const matches = catalog?.search(search.value) ?? [];
  results.replaceChildren(...matches.map(entry => {
    const item = document.createElement('li');
    item.append(link(entry.label, entry.route));
    const breadcrumb = document.createElement('small');
    breadcrumb.textContent = catalog.breadcrumbs(entry.id).slice(0, -1).map(node => node.label).join(' / ');
    item.append(breadcrumb);
    return item;
  }));
  document.querySelector('#search-status').textContent = search.value.trim() ?
    (matches.length ? 'Resultados exibidos: ' + matches.length : 'Nenhuma página encontrada.') : 'Digite para buscar por assunto ou página.';
}
search.addEventListener('input', renderSearch);
dialog.addEventListener('close', () => {
  search.value = '';
  renderSearch();
});
document.querySelector('#search-form').addEventListener('submit', event => {
  event.preventDefault();
  const first = results.querySelector('a');
  if (first) first.click();
});

const showReference = new URLSearchParams(location.search).has('referencia');
const currentPath = location.pathname.replace(/\/$/, '') || '/';
document.querySelectorAll('.top-nav a').forEach(anchor => {
  if (anchor.pathname === currentPath) anchor.setAttribute('aria-current', 'page');
});
function sidebarTree(parentId, ancestors) {
  const list = document.createElement('ul');
  for (const entry of catalog.children(parentId)) {
    if (entry.type === 'shortcut') continue;
    const item = document.createElement('li');
    if (entry.type === 'group') {
      const branch = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = entry.label;
      branch.open = ancestors.has(entry.id);
      branch.append(summary, sidebarTree(entry.id, ancestors));
      item.append(branch);
    } else {
      item.append(link(entry.label, entry.route));
    }
    list.append(item);
  }
  return list;
}

function pageHeader(title, text, entry) {
  const crumbs = document.createElement('div');
  crumbs.className = 'breadcrumbs';
  crumbs.append(link('Catálogo', '/'));
  for (const node of entry ? catalog.breadcrumbs(entry.id).slice(0, -1) : []) {
    const part = document.createElement('span');
    part.textContent = node.label;
    crumbs.append(part);
  }
  const header = document.createElement('header');
  header.className = 'page-heading';
  const h1 = document.createElement('h1');
  h1.textContent = title;
  const description = document.createElement('p');
  description.textContent = text;
  header.append(crumbs, h1, description);
  main.append(header);
  document.title = title + ' · Nexus UI';
}

function inventory(examples) {
  const section = document.createElement('section');
  section.className = 'surface demo inventory';
  const heading = document.createElement('h2');
  heading.textContent = 'Exemplos e variantes de referência';
  const count = document.createElement('p');
  const variants = examples.reduce((total, example) => total + example.variants.length, 0);
  const number = new Intl.NumberFormat('pt-BR');
  count.textContent = number.format(examples.length) + (examples.length === 1 ? ' exemplo' : ' exemplos') +
    ' e ' + number.format(variants) + (variants === 1 ? ' variante.' : ' variantes.');
  const list = document.createElement('ul');
  for (const example of examples) {
    const item = document.createElement('li');
    if (example.variants.length > 0) {
      const group = document.createElement('details');
      const title = document.createElement('summary');
      title.textContent = example.label + ' (' + example.variants.length + ')';
      const variants = document.createElement('ul');
      for (const variant of example.variants) {
        const variantItem = document.createElement('li');
        variantItem.textContent = variant.label;
        variants.append(variantItem);
      }
      group.append(title, variants);
      item.append(group);
    } else {
      item.textContent = example.label;
    }
    if (example.implementation) {
      const demo = link('Abrir demonstração', example.implementation);
      demo.className = 'inventory-example-link';
      item.append(demo);
    }
    list.append(item);
  }
  const source = document.createElement('a');
  source.textContent = 'Consultar demonstração de referência';
  if (examples.length > 0) source.href = examples[0].url;
  section.append(heading, count, list);
  if (source.href) section.append(source);
  main.append(section);
}

async function loadJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error('Falha ao obter ' + url);
  return response.json();
}

async function start() {
  if (currentPath === '/') home();
  catalog = createCatalog(await loadJson('/api/navigation.json'));
  const entry = catalog.resolve(currentPath);
  sidebar.append(sidebarTree(null, new Set(entry ? catalog.breadcrumbs(entry.id).map(node => node.id) : [])));
  renderSearch();
  if (currentPath === '/') return;
  const sample = Object.keys(routes).find(key => routes[key] === currentPath);
  const family = Object.values(componentFamilies).find(item => item.route === currentPath);
  if ((sample || family) && (!showReference || !entry)) {
    const [title, description] = family ? [family.title, family.description] : descriptions[sample];
    pageHeader(title, description, entry);
    const panel = document.createElement('div');
    panel.className = 'demo-stack';
    main.append(panel);
    if (family) {
      renderComponents(panel, family, preferences);
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } else renderers[sample](panel, preferences);
    if (entry) {
      const reference = link('Ver exemplos e variantes de referência', entry.route + '?referencia=1');
      reference.className = 'reference-link';
      main.append(reference);
    }
    return;
  }
  if (entry) {
    pageHeader(entry.label, 'Página de inventário para planejar a implementação no Nexus UI.', entry);
    if (sample || family) {
      const demo = link('Voltar à amostra navegável', entry.route);
      demo.removeAttribute('aria-current');
      demo.className = 'reference-link return-link';
      main.append(demo);
    }
    const examples = createExampleIndex(catalog, await loadJson('/api/examples.json'));
    inventory(examples.forRoute(entry.route));
    return;
  }
  pageHeader('Página não encontrada', 'Use a busca ou volte ao catálogo.');
  main.append(link('Voltar ao catálogo', '/'));
}

start().catch(error => {
  console.error(error);
  const status = document.createElement('p');
  status.setAttribute('role', 'alert');
  status.textContent = 'Não foi possível carregar o catálogo. Recarregue a página para tentar novamente.';
  main.append(status);
});
