import { renderProjectProgress } from '/project-progress.js';
import { createCatalog, createExampleIndex } from '/modules/catalog.js';
import { createAppearance } from '/modules/appearance.js';
import { prototypeFamilies } from '/prototype-examples.js';
import { componentFamilies } from '/component-examples.js';
import { renderComponents } from '/component-pages.js';
import { descriptions, renderers, routes } from '/samples.js';

const main = document.querySelector('main');
const sidebar = document.querySelector('#catalog-nav');
const preferences = createAppearance({ defaultMode: 'dark' });
const bootstrap = document.querySelector('#bootstrap-sheet');
const quickTheme = document.querySelector('#quick-theme');
const quickDirection = document.querySelector('#quick-direction');
quickTheme.addEventListener('click', () => preferences.setMode(preferences.getState().theme === 'dark' ? 'light' : 'dark'));
quickDirection.addEventListener('click', () => preferences.setDirection(preferences.getState().direction === 'rtl' ? 'ltr' : 'rtl'));
function updateDirection({ direction, theme }) {
  bootstrap.href = direction === 'rtl' ? '/assets/bootstrap.rtl.css' : '/assets/bootstrap.css';
  quickTheme.setAttribute('aria-pressed', String(theme === 'dark'));
  quickDirection.setAttribute('aria-pressed', String(direction === 'rtl'));
}
updateDirection(preferences.getState());
preferences.subscribe(updateDirection);

const [tablePrototype, formPrototype] = prototypeFamilies;
const sampleLinks = [
  { route: routes.buttons, title: 'Botões', area: 'Componentes', focus: 'Ações e estados de interação' },
  { ...formPrototype, area: 'Formulários', focus: 'Campos, seleção e validação' },
  { ...tablePrototype, area: 'Tabelas', focus: 'Estilos e densidade de registros' },
  { route: routes.dashboard, title: 'Visão geral', area: 'Painéis', focus: 'Indicadores e evolução no tempo' },
];

function home() {
  main.innerHTML = `<section class="intro" aria-labelledby="home-title">
    <div class="intro-copy">
      <h1 id="home-title">Catálogo de interface</h1>
      <p>Explore componentes e padrões para produtos corporativos e experimente como eles se comportam nos fluxos de trabalho.</p>
      <a class="btn btn-outline-secondary" href="/fluxos">Modelos e fluxos</a>
      <a class="btn btn-outline-secondary" href="/ia">IA e agentes</a>
      <a class="btn btn-outline-secondary" href="/andamento">Andamento do projeto</a>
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
    <div class="sample-grid">${sampleLinks.map(({ route, title, area, focus }) => `
      <a class="surface sample-card" href="${route}">
        <span class="area">${area}</span><span class="arrow" aria-hidden="true">→</span>
        <h3>${title}</h3><p>${focus}</p>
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
const searchStatus = document.querySelector('#search-status');
let catalog;
let searchOrigin;
let searchAnnouncement;
function openSearch() {
  if (dialog.open) return;
  searchOrigin = document.activeElement;
  search.value = '';
  renderSearch(true);
  dialog.showModal();
  search.focus();
}
document.querySelector('#open-search').addEventListener('click', openSearch);
document.querySelector('#sidebar-search').addEventListener('click', openSearch);
document.querySelector('#rail-toggle').addEventListener('click', event => {
  const button = event.currentTarget;
  const collapsed = document.querySelector('.workspace').toggleAttribute('data-rail-collapsed');
  button.setAttribute('aria-expanded', String(!collapsed));
  button.setAttribute('aria-label', collapsed ? 'Expandir menu' : 'Recolher menu');
});
document.querySelector('#toggle-menu').addEventListener('click', event => {
  const button = event.currentTarget;
  const open = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!open));
  sidebar.classList.toggle('expanded', !open);
  if (!open) revealActiveRailLink();
});
document.addEventListener('keydown', event => {
  const shortcut = event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey;
  if (shortcut && !event.defaultPrevented && !event.isComposing &&
      !event.target.closest('input, textarea, select, [contenteditable]') && !document.querySelector('dialog:modal')) {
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

function renderSearch(announceImmediately = false) {
  const matches = catalog?.search(search.value) ?? [];
  results.replaceChildren(...matches.map(entry => {
    const item = document.createElement('li');
    item.append(link(entry.label, entry.route));
    const breadcrumb = document.createElement('small');
    breadcrumb.textContent = catalog.breadcrumbs(entry.id).slice(0, -1).map(node => node.label).join(' / ');
    item.append(breadcrumb);
    return item;
  }));
  const message = search.value.trim() ?
    (matches.length ? 'Resultados exibidos: ' + matches.length : 'Nenhuma página encontrada.') : 'Digite para buscar por assunto ou página.';
  window.clearTimeout(searchAnnouncement);
  const announce = () => {
    if (searchStatus.textContent !== message) searchStatus.textContent = message;
  };
  if (announceImmediately) announce();
  else searchAnnouncement = window.setTimeout(announce, 300);
}
search.addEventListener('input', () => renderSearch());
dialog.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.isComposing) return;
  event.preventDefault();
  dialog.close();
});
dialog.addEventListener('close', () => {
  if (dialog.open) return;
  window.clearTimeout(searchAnnouncement);
  if (document.activeElement === document.body || dialog.contains(document.activeElement)) {
    const returnTarget = searchOrigin?.isConnected && searchOrigin !== document.body && searchOrigin.getClientRects().length
      ? searchOrigin : document.querySelector('#open-search');
    returnTarget.focus();
  }
});
document.querySelector('#search-form').addEventListener('submit', event => {
  event.preventDefault();
  const first = results.querySelector('a');
  if (first) first.click();
});

const showReference = new URLSearchParams(location.search).has('referencia');
const currentPath = location.pathname.replace(/\/$/, '') || '/';
const formBase = '/catalogo/formularios-e-tabelas';
const graphBase = '/catalogo/visualizacao/graficos';
const railSections = [
  ['Visão geral', [['Dashboard', '⌂', [['Visão geral', routes.dashboard]], 'relatorios.paineis', 'Outros painéis'], ['Operações comerciais', '▥', [], 'relatorios.comercio']]],
  ['Fundamentos', [['Identidade visual', '◇', [['Tipografia', componentFamilies.tipografia.route]]]]],
  ['Componentes', [
    ['Interface', '⊙', [['Botões', routes.buttons], ['Badges e alertas', componentFamilies.alertas.route]], 'componentes.interface', 'Mais componentes'],
    ['Formulários', '▤', [['Campos e seleção', formBase + '/campos/entradas']], 'formularios-e-tabelas.campos', 'Outros campos'],
    ['Painéis de conteúdo', '▣', [], 'componentes.paineis-de-conteudo'],
    ['Interações avançadas', '↔', [], 'componentes.interacoes'],
    ['Ícones', '◇', [], 'componentes.icones'],
  ]],
  ['Formulários e tabelas', [
    ['Tabelas', '▦', [['Tabelas básicas', formBase + '/tabelas']]],
    ['Datatables', '⊞', [['Básica', componentFamilies['tabelas-interativas-basicas'].route], ['Avançada', routes.table], ['Agrupamento', formBase + '/tabelas-interativas/agrupamento'],
      ['Editável', formBase + '/tabelas-interativas/edicao']], 'formularios-e-tabelas.tabelas-interativas'],
    ['Layouts de formulário', '▤', [], 'formularios-e-tabelas.layouts'],
    ['Formulário em etapas', '⇥', [], 'formularios-e-tabelas.formulario-em-etapas'],
    ['Validação', '✓', [['Validação de formulário', routes.form]]],
  ]],
  ['Gráficos e dados', [['Gráficos', '◴', [['Linhas e áreas', graphBase + '/linhas-e-areas'], ['Barras e colunas', graphBase + '/barras'],
    ['Pizza e donut', graphBase + '/setores'], ['Radar e dispersão', graphBase + '/radar'],
    ['Mistos e sparklines', graphBase + '/combinados']], 'visualizacao.graficos', 'Outros gráficos'], ['Mapas', '◎', [['Mapas', '/catalogo/visualizacao/mapas']]]]],
  ['Aplicações e modelos', [['Aplicações', '⊞', [], 'aplicacoes'], ['Modelos de página', '▤', [], 'paginas']]],
];
const featuredRoutes = new Set(railSections.flatMap(([, groups]) => groups.flatMap(([, , links]) => links.map(([, route]) => route))));

function railItem(element) {
  const item = document.createElement('li');
  item.append(element);
  return item;
}

function railBranch(label, glyph, list, expanded = false) {
  if (!list.children.length) return null;
  const details = document.createElement('details');
  details.className = 'rail-branch';
  details.open = expanded || Boolean(list.querySelector('[aria-current="page"]'));
  const summary = document.createElement('summary');
  const icon = document.createElement('span');
  icon.className = 'rail-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = glyph;
  const name = document.createElement('span');
  name.textContent = label;
  const count = document.createElement('span');
  count.className = 'rail-count';
  count.setAttribute('aria-hidden', 'true');
  count.textContent = String(list.querySelectorAll('a').length);
  summary.append(icon, name, count);
  details.append(summary, list);
  return details;
}

function railChildren(parentId) {
  const list = document.createElement('ul');
  if (!parentId) return list;
  for (const entry of catalog.children(parentId)) {
    if (entry.type === 'shortcut' || featuredRoutes.has(entry.route)) continue;
    const element = entry.type === 'group'
      ? railBranch(entry.label, '▤', railChildren(entry.id))
      : link(entry.label, entry.route);
    if (element) list.append(railItem(element));
  }
  return list;
}

function renderRail() {
  for (const [heading, groups] of railSections) {
    const section = document.createElement('section');
    section.className = 'rail-section';
    const title = document.createElement('p');
    title.textContent = heading;
    title.className = 'rail-section-name';
    section.append(title);
    for (const [label, glyph, links, parentId, subgroup] of groups) {
      const children = railChildren(parentId);
      const list = subgroup ? document.createElement('ul') : children;
      list.prepend(...links.map(([text, path]) => railItem(link(text, path))));
      if (subgroup) {
        const branch = railBranch(subgroup, glyph, children);
        if (branch) list.append(railItem(branch));
      }
      const branch = railBranch(label, glyph, list, ['Dashboard', 'Interface', 'Formulários'].includes(label));
      if (branch) section.append(branch);
    }
    sidebar.append(section);
  }
  revealActiveRailLink();
}

function revealActiveRailLink() {
  const active = sidebar.querySelector('[aria-current="page"]');
  if (active && sidebar.clientHeight) {
    const bounds = sidebar.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    if (item.bottom > bounds.bottom) sidebar.scrollTop += item.bottom - bounds.bottom + 14;
  }
}

function breadcrumbs(title, entry) {
  const trail = document.querySelector('#breadcrumb');
  const homeLink = link('Nexus', '/');
  const label = document.createElement('span');
  label.className = 'breadcrumb-current';
  label.textContent = title;
  label.setAttribute('aria-current', 'page');
  if (currentPath === '/') {
    trail.replaceChildren(label);
    return;
  }
  const parents = entry ? catalog.breadcrumbs(entry.id).slice(0, -1) : [];
  const context = parents.at(-1);
  const group = document.createElement('span');
  group.textContent = context?.label ?? '';
  trail.replaceChildren(homeLink, ...(context ? [group] : []), label);
}

function pageHeader(title, text, entry) {
  breadcrumbs(title, entry);
  const header = document.createElement('header');
  header.className = 'page-heading';
  const h1 = document.createElement('h1');
  h1.textContent = title;
  const description = document.createElement('p');
  description.textContent = text;
  const copy = document.createElement('div');
  copy.className = 'page-heading-copy';
  copy.append(h1, description);
  const actions = document.createElement('div');
  actions.className = 'page-heading-actions';
  header.append(copy, actions);
  main.append(header);
  document.title = title + ' · Nexus UI';
  return actions;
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
      demo.setAttribute('aria-label', 'Abrir demonstração: ' + example.label);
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
  const embedded = document.querySelector('#progress-navigation');
  const navigation = embedded ? JSON.parse(embedded.textContent) : await loadJson('/api/navigation.json');
  catalog = createCatalog(navigation);
  const entry = catalog.resolve(currentPath);
  renderRail();
  renderSearch(true);
  if (currentPath === '/') {
    breadcrumbs('Catálogo', entry);
    return;
  }
  if (currentPath === '/ia') {
    pageHeader('IA e agentes', 'Consulte os componentes do Nexus UI e prepare seu projeto para trabalhar com agentes.');
    main.insertAdjacentHTML('beforeend', `
      <div class="demo-stack" data-layout="agent-guides">
        <section class="surface demo">
          <h2>Explorar a biblioteca</h2>
          <p>Comece pelo <a href="/llms.txt">índice llms.txt</a>. Cada família aponta para uma página com exemplos.</p>
          <ul>
            <li><a href="/governance/v1/manifest.json">Manifesto</a> · <a href="/governance/v1/manifest.schema.json">Schema do manifesto</a></li>
            <li><a href="/governance/v1/catalog.json">Catálogo</a> · <a href="/governance/v1/catalog.schema.json">Schema do catálogo</a></li>
          </ul>
          <p>Compare a versão da biblioteca no manifesto com a versão instalada antes de usar os contratos v1.</p>
        </section>
        <section class="surface demo text-break">
          <h2>Escolher uma skill</h2>
          <h3 class="h6">nexus-ui-design-system</h3>
          <p>Crie ou adapte uma tela com os componentes do catálogo, preservando as regras do produto.</p>
          <h3 class="h6">nexus-ui-audit</h3>
          <p>Revise a tela em modo de leitura. Correções exigem autorização e comparação antes e depois.</p>
        </section>
      </div>
      <section class="surface demo mt-3 text-break">
        <h2>Instalar no projeto</h2>
        <p>Baixe e revise o arquivo. Com Node.js 24, execute os comandos na pasta do arquivo e substitua ./projeto pelo caminho do consumidor.</p>
        <a href="/governance/v1/install.mjs" download="install.mjs" class="btn btn-outline-secondary mb-3">Baixar instalador</a>
        <ol>
          <li>Confira o plano de instalação <code class="text-reset d-block" dir="ltr">node install.mjs --check ./projeto</code></li>
          <li>Instale as duas skills <code class="text-reset d-block" dir="ltr">node install.mjs --install ./projeto</code></li>
          <li>Abra uma nova sessão no projeto e solicite a skill pelo nome. Os arquivos ficam em <code class="text-reset" dir="ltr">.agents/skills</code>.</li>
        </ol>
      </section>`);
    return;
  }
  if (currentPath === '/fluxos') {
    const { renderWorkflows } = await import('/workflows.js');
    pageHeader('Modelos e fluxos', 'Simule o atendimento de uma solicitação ou explore os modelos por área.');
    renderWorkflows(main, navigation.entries);
    return;
  }
  if (currentPath === '/andamento') {
    document.querySelector('#progress-link').setAttribute('aria-current', 'page');
    breadcrumbs('Andamento do projeto');
    document.title = 'Andamento do projeto · Nexus UI';
    if (!embedded) {
      main.innerHTML = renderProjectProgress(navigation.entries, await loadJson('/api/examples.json'));
    }
    return;
  }
  const sample = Object.keys(routes).find(key => routes[key] === currentPath);
  const family = [...Object.values(componentFamilies), ...prototypeFamilies].find(item => item.route === currentPath);
  if ((sample || family) && (!showReference || !entry)) {
    const [title, description] = family ? [family.title, family.description] : descriptions[sample];
    const actions = pageHeader(title, description, entry);
    const panel = document.createElement('div');
    panel.className = 'demo-stack';
    main.append(panel);
    if (family) {
      if (sample === 'form') renderers.form(panel, preferences);
      if (sample === 'table') renderers.table(panel, preferences);
      if (sample === 'dashboard') renderers.dashboard(panel, preferences);
      renderComponents(panel, family, preferences, actions);
      const target = document.getElementById(location.hash.slice(1));
      if (target?.classList.contains('component-example')) {
        if (document.activeElement === document.body) {
          const heading = target.querySelector('h2');
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
        }
        target.scrollIntoView();
      } else {
        target?.scrollIntoView();
      }
    } else {
      renderers[sample](panel, preferences);
    }
    if (sample === 'dashboard') {
      const components = link('Ver componentes →', routes.buttons);
      components.className = 'btn btn-contrast';
      actions.append(components);
    }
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
