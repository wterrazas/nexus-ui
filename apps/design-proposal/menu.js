// The numeric keys are the stable AV-M identifiers in menu-inventory.csv.
const sections = [
  ['Relatórios gerais', [
    ['gauge', 'Painéis', 4, 'Visão geral 1|Visão geral 2|Visão geral 3|Visão geral 4'],
    ['briefcase', 'Comércio eletrônico', 9, 'Categorias|Adicionar produto|Lista de produtos|Grade de produtos|Grade de projetos|Lista de transações|Detalhes da transação|Lista de vendedores|Detalhes do vendedor|Avaliações'],
  ]],
  ['Aplicativos', [
    ['tray', 'E-mail', 20], ['folder', 'Gerenciador de arquivos', 21, null, 5],
    ['credit-card', 'Ponto de venda', 22], ['chat-circle', 'Conversas', 23, null, 3],
    ['note-pencil', 'Publicação', 24], ['calendar-blank', 'Calendário', 25],
  ]],
  ['Páginas', [
    ['database', 'Cadastros', 28, 'Lista de dados|Formulário'],
    ['users', 'Usuários', 31, 'Lista|Conta|Segurança|Cobrança e planos|Notificações|Conexões|Perfil|Equipes|Projetos|Conexões do perfil'],
    ['file-text', 'Páginas', 42, 'Conta|Segurança|Cobrança e planos|Notificações|Conexões|Atualizar perfil|Alterar senha|Lista de artigos|Detalhes do artigo|Escrever publicação|Erro|Em manutenção|Em breve|Não autorizado|Perguntas frequentes|Preços'],
    ['receipt', 'Faturas', 59, 'Lista de faturas|Prévia|Editar|Adicionar'],
    ['lock-simple', 'Autenticação', 64, 'Entrar|Cadastrar|Verificar e-mail|Redefinir senha|Esqueci a senha|Duas etapas'],
    ['text-indent', 'Exemplos de assistentes', 71, 'Finalizar compra|Anúncio de imóvel|Criar negociação'],
    ['square', 'Exemplos de modais', 74],
  ]],
  ['Componentes', [
    ['identification-card', 'Cartões', 77, 'Básicos|Avançados|Estatísticas|Análises|Ações'],
    ['cards', 'Interface do usuário', 83, 'Sanfona|Alertas|Etiquetas|Botões|Carrossel|Conteúdo expansível|Menus suspensos|Rodapé|Grupos de itens|Modais|Barra de navegação|Painel lateral|Paginação e trilhas|Progresso|Indicadores de carga|Abas e pílulas|Avisos temporários|Dicas e balões|Tipografia'],
    ['squares-four', 'Interface estendida', 103, 'Avatar|Bloqueio de interface|Arrastar e soltar|Reprodutor de mídia|Rolagem personalizada|Avaliação por estrelas|SweetAlert2|Divisor de texto|Linha do tempo básica|Linha do tempo em tela cheia|Visita guiada|Árvore de itens|Diversos'],
    ['terminal-window', 'Ícones', 117, 'Ícones de contorno|Ícones preenchidos|Font Awesome'],
  ]],
  ['Formulários e tabelas', [
    ['toggle-left', 'Elementos de formulário', 122, 'Campos de entrada|Seletores|Caixas e botões de opção|Opções personalizadas|Editores|Interruptores|Extras|Seletores de data|Controles deslizantes|Envio de arquivos'],
    ['layout', 'Layouts de formulário', 133, 'Vertical|Horizontal|Ações fixas'],
    ['list-numbers', 'Assistente de formulário', 137, 'Numerado|Ícones|Vertical'],
    ['check-square', 'Validação de formulário', 140], ['table', 'Tabelas', 141],
    ['grid-four', 'Tabelas de dados', 143, 'Básicas|Avançadas|Agrupamento de linhas|Editáveis|Extensões'],
  ]],
  ['Gráficos e mapas', [
    ['chart-pie-slice', 'Gráficos', 150, 'Linhas e áreas|Barras|Pizza e rosca|Radar|Mistos|Minigráficos'],
    ['map-trifold', 'Mapas Leaflet', 156],
  ]],
];

export function mountMenu(nav, entries, current) {
  const routes = new Map(entries.filter(e => e.type === 'page').map(e => [Number(e.source.slice(4)), e.route]));
  const active = current === '/' ? routes.get(4) : current;
  const anchor = (id, title) => {
    const route = routes.get(id);
    if (!route) throw Error('Destino ausente ' + id);
    return `<a href="${route}" ${active === route ? 'aria-current="page"' : ''}>${title}</a>`;
  };
  nav.innerHTML = sections.map(([title, groups]) => `
    <details open class="menu-section">
      <summary><span class="rail-section-name">${title}</span><small>${groups.length}</small><i></i></summary>
      ${groups.map(([icon, label, id, children, badge]) => {
        const items = children?.split('|');
        const count = items?.length ?? badge;
        const row = `<span class="rail-icon ph ph-${icon}" aria-hidden="true"></span><span class="menu-label">${label}</span>` +
          (count ? `<span class="rail-count">${count}</span>` : '');
        if (!items) return anchor(id, row);
        const links = items.map((name, index) => anchor(id + index, name)).join('');
        return `<details class="rail-branch" ${links.includes('aria-current') ? 'open' : ''}>
          <summary>${row}</summary><div>${links}</div></details>`;
      }).join('')}
    </details>`).join('');
  for (const row of nav.querySelectorAll('.rail-branch > summary, .menu-section > a')) {
    row.title = row.querySelector('.menu-label').textContent;
  }
  const search = document.querySelector('#sidebar-search');
  const box = document.createElement('div');
  box.className = 'menu-results';
  box.hidden = true;
  search.parentElement.after(box);
  const norm = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const pages = [...nav.querySelectorAll('a')].map(a => {
    const title = a.querySelector('.menu-label')?.textContent ?? a.textContent;
    const trail = [a.closest('.menu-section').querySelector('.rail-section-name').textContent,
      a.closest('.rail-branch')?.querySelector('.menu-label').textContent].filter(Boolean).join(' › ');
    return { title, trail, href: a.href, key: norm(title + ' ' + trail) };
  });
  let index = 0;
  function highlight() {
    [...box.querySelectorAll('a')].forEach((a,i) => a.classList.toggle('selected', i === index));
    box.querySelector('.selected')?.scrollIntoView({block:'nearest'});
  }
  function show() {
    const query = norm(search.value.trim());
    box.hidden = !query;
    if (!query) return;
    const matches = pages.filter(p => p.key.includes(query));
    box.innerHTML = matches.map(p => `<a href="${p.href}">${p.title}<small>${p.trail}</small></a>`).join('') +
      `<small role="status">${matches.length ? '↑ ↓ mover · Enter abrir · Esc fechar' : 'Nenhuma página encontrada'}</small>`;
    index = 0;
    highlight();
  }
  search.addEventListener('input', show);
  search.addEventListener('focus', show);
  document.addEventListener('focusin', e => {
    if (e.target !== search && !box.contains(e.target)) box.hidden = true;
  });
  document.addEventListener('pointerdown', e => {
    if (!search.parentElement.contains(e.target) && !box.contains(e.target)) box.hidden = true;
  });
  search.addEventListener('keydown', e => {
    const count = box.querySelectorAll('a').length;
    if (e.key === 'Escape') {
      box.hidden = true;
      search.value = '';
      search.blur();
    } else if (!box.hidden && count) {
      if (e.key === 'Enter') box.querySelector('.selected').click();
      if (['ArrowUp','ArrowDown'].includes(e.key)) {
        e.preventDefault();
        index = (index + count + (e.key === 'ArrowDown' ? 1 : -1)) % count;
        highlight();
      }
    }
  });
}
