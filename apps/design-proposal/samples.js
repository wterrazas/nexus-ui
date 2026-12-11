export const routes = {
  buttons: '/catalogo/componentes/interface/botoes',
  form: '/catalogo/formularios-e-tabelas/validacao',
  table: '/catalogo/formularios-e-tabelas/tabelas-interativas/filtros',
  dashboard: '/catalogo/relatorios/paineis/visao-geral',
  appearance: '/aparencia',
};

export const descriptions = {
  buttons: ['Botões', 'Escolha a ênfase de cada ação e confira seus estados de interação.'],
  form: ['Validação de formulário', 'Experimente o preenchimento e os retornos de erro e confirmação.'],
  table: ['Tabela com filtros avançados', 'Localize, ordene e exporte solicitações de exemplo.'],
  dashboard: ['Visão geral', 'Componentes, dados e padrões para sistemas internos.'],
  appearance: ['Aparência', 'Ajuste o tema e a direção de leitura do catálogo.'],
};

const requests = [
  ['NX-204', 'Acesso ao portal', 'Atendimento', 'Em análise'],
  ['NX-203', 'Atualização cadastral', 'Operações', 'Concluída'],
  ['NX-202', 'Permissão de edição', 'Plataforma', 'Recebida'],
  ['NX-201', 'Revisão de relatório', 'Operações', 'Em análise'],
  ['NX-200', 'Ajuste de cobrança', 'Financeiro', 'Concluída'],
  ['NX-199', 'Inclusão na equipe', 'Operações', 'Recebida'],
  ['NX-198', 'Restaurar acesso', 'Plataforma', 'Concluída'],
  ['NX-197', 'Verificar pagamento', 'Financeiro', 'Em análise'],
];

function badge(status) {
  const tone = { 'Em análise': 'waiting', Concluída: 'done', Recebida: 'received' }[status];
  return '<span class="state ' + tone + '">' + status + '</span>';
}

function form(root) {
  root.innerHTML = `<section class="surface demo form-panel" aria-labelledby="request-heading">
    <h2 id="request-heading">Nova solicitação</h2>
    <form id="request-form">
      <div class="field"><label for="request-name">Nome completo</label><input class="form-control" id="request-name" name="name" required minlength="3"></div>
      <div class="field"><label for="request-email">E-mail corporativo</label><input class="form-control" id="request-email" name="email" type="email" required placeholder="nome@empresa.com"></div>
      <div class="field"><label for="request-team">Equipe</label><select id="request-team" name="team" class="form-select" required><option value="">Selecione a equipe</option><option>Atendimento</option><option>Operações</option><option>Plataforma</option></select></div>
      <div class="action-row"><button class="btn btn-primary" type="submit">Enviar solicitação</button><button class="btn btn-outline-secondary" type="reset">Limpar</button></div>
      <p class="feedback" role="status"></p>
    </form>
  </section>`;
  const form = root.querySelector('form');
  const status = form.querySelector('[role="status"]');
  form.addEventListener('invalid', event => {
    event.target.setAttribute('aria-invalid', 'true');
    status.textContent = 'Revise os campos destacados.';
  }, true);
  form.addEventListener('input', event => {
    if (event.target.validity.valid) event.target.removeAttribute('aria-invalid');
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.reset();
    status.textContent = 'Solicitação registrada nesta demonstração.';
  });
  form.addEventListener('reset', () => {
    form.querySelectorAll('[aria-invalid]').forEach(input => input.removeAttribute('aria-invalid'));
    status.textContent = '';
  });
}

function table(root) {
  root.innerHTML = `<section class="surface demo" data-span="full" aria-labelledby="table-heading">
    <div class="split"><h2 id="table-heading">Solicitações internas</h2><button class="btn btn-outline-secondary" type="button" id="export">Exportar CSV</button></div>
    <div class="filters">
      <div class="field"><label for="table-query">Buscar solicitação</label><input id="table-query" class="form-control" type="search" placeholder="ID, assunto ou equipe"></div>
      <div class="field"><label for="table-status">Status</label><select class="form-select" id="table-status"><option value="">Todos</option><option>Recebida</option><option>Em análise</option><option>Concluída</option></select></div>
    </div>
    <div class="table-responsive" role="region" aria-label="Resultados da tabela" tabindex="0">
      <table class="table align-middle"><caption class="visually-hidden">Solicitações de demonstração</caption><thead><tr>
        <th scope="col"><button class="sort" type="button" data-sort="0">ID ↕</button></th>
        <th scope="col"><button class="sort" type="button" data-sort="1">Assunto ↕</button></th>
        <th scope="col">Equipe</th><th scope="col">Status</th>
      </tr></thead><tbody></tbody></table>
    </div>
    <div class="split pager"><p role="status"></p><div class="action-row"><button class="btn btn-outline-secondary" id="previous">Anterior</button><button class="btn btn-outline-secondary" id="next">Próxima</button></div></div>
  </section>`;
  const query = root.querySelector('#table-query');
  const status = root.querySelector('#table-status');
  const previous = root.querySelector('#previous');
  const next = root.querySelector('#next');
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  const pageSize = 4;
  let start = 0;
  let column = 0;
  let direction = -1;
  function rows() {
    const term = normalize(query.value.trim());
    return requests.filter(row => (!status.value || row[3] === status.value) && normalize(row.slice(0, 3).join(' ')).includes(term))
      .sort((left, right) => direction * left[column].localeCompare(right[column], 'pt-BR'));
  }
  function render() {
    const matching = rows();
    const page = matching.slice(start, start + pageSize);
    root.querySelector('tbody').innerHTML = page.map(row => '<tr><td class="request-id">' + row[0] + '</td><td>' + row[1] +
      '</td><td>' + row[2] + '</td><td>' + badge(row[3]) + '</td></tr>').join('') ||
      '<tr><td colspan="4">Nenhuma solicitação encontrada.</td></tr>';
    root.querySelector('[role="status"]').textContent = matching.length ?
      (start + 1) + '–' + (start + page.length) + ' de ' + matching.length + ' solicitações' : '0 solicitações';
    previous.disabled = start === 0;
    next.disabled = start + pageSize >= matching.length;
    root.querySelector('#export').disabled = matching.length === 0;
    root.querySelectorAll('[data-sort]').forEach(button => {
      button.closest('th').removeAttribute('aria-sort');
      if (Number(button.dataset.sort) === column) {
        button.closest('th').setAttribute('aria-sort', direction > 0 ? 'ascending' : 'descending');
      }
    });
  }
  const restart = () => { start = 0; render(); };
  query.addEventListener('input', restart);
  status.addEventListener('change', restart);
  previous.addEventListener('click', () => { start -= pageSize; render(); });
  next.addEventListener('click', () => { start += pageSize; render(); });
  root.querySelectorAll('[data-sort]').forEach(button => button.addEventListener('click', () => {
    const selected = Number(button.dataset.sort);
    direction = selected === column ? -direction : 1;
    column = selected;
    restart();
  }));
  root.querySelector('#export').addEventListener('click', () => {
    const csv = [['ID', 'Assunto', 'Equipe', 'Status'], ...rows()].map(row => row.join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'solicitacoes-nexus.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  render();
}

const dashboardData = {
  week: { received: [12, 18, 16, 24, 20, 8, 6], done: [9, 15, 13, 19, 18, 7, 5], labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'], response: '2h 18min' },
  month: { received: [66, 82, 73, 104], done: [52, 70, 58, 86], labels: ['Sem. 1', 'Sem. 2', 'Sem. 3', 'Sem. 4'], response: '2h 42min' },
};

function dashboard(root) {
  root.innerHTML = `<div class="dashboard-hero-grid">
    <section class="surface demo dashboard-library" aria-labelledby="dashboard-library-title">
      <div><h2 id="dashboard-library-title">Biblioteca de interface</h2><p>Padrões de design para sistemas internos</p>
        <h3>Construa com consistência.</h3><p>Componentes, dados e padrões de interação.</p>
        <ul class="dashboard-rings" role="list">
          ${[['Entrega', 87], ['Capacidade', 72], ['Orçamento', 64]].map(([label, value]) =>
            `<li><span class="dashboard-ring" style="--ring-value:${value}%"><strong>${value}%</strong></span><span>${label}</span></li>`,
          ).join('')}
        </ul>
        <a class="btn btn-contrast" href="${routes.buttons}">Explorar componentes <span class="arrow" aria-hidden="true">→</span></a>
      </div>
      <div class="dashboard-mark" aria-hidden="true"></div>
    </section>
    <section class="surface demo dashboard-projects" aria-labelledby="dashboard-budget-title">
      <h2 id="dashboard-budget-title">Acompanhamento de projetos</h2><p>Indicadores fictícios do mês</p>
      <div class="dashboard-total"><span>Orçamento total</span><strong>R$ 480.000</strong></div>
      <h3>Execução orçamentária</h3>
      <div class="dashboard-budget-track" role="progressbar" aria-label="Orçamento utilizado" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64"><span></span></div>
      <dl class="dashboard-budget-values"><div><dt>Utilizado</dt><dd>R$ 307.200</dd></div><div><dt>Disponível</dt><dd>R$ 172.800</dd></div></dl>
    </section>
  </div>
  <section class="surface demo dashboard-summary" aria-labelledby="dashboard-heading">
    <h2 id="dashboard-heading">Resumo operacional</h2><p>Este mês · todos os sistemas</p>
    <div class="metrics">${[['Receita', 'R$ 412.600', '18%'], ['Novos projetos', '24', '9%'],
      ['Horas registradas', '1.436 h', '4%'], ['Unidades ativas', '38', '14%']].map(([label, value, change]) =>
      `<article class="metric"><span>${label}</span><strong>${value}</strong><small><span class="dashboard-trend" aria-hidden="true">↑</span> ${change} vs. mês anterior</small></article>`,
    ).join('')}</div>
  </section>
  <div class="dashboard-chart-grid">
    <section class="surface demo" aria-labelledby="chart-title">
      <div class="split dashboard-chart-heading">
        <div><h2 id="chart-title">Volume de solicitações</h2><div class="legend"><span>Recebidas</span><span>Concluídas</span></div></div>
        <div class="period"><label for="period">Período</label><select class="form-select" id="period"><option value="week">Últimos 7 dias</option><option value="month">Últimas 4 semanas</option></select></div>
      </div>
      <ul class="chart" id="chart"></ul>
      <div id="metrics" class="metrics dashboard-chart-metrics"></div>
    </section>
    <section class="surface demo" aria-labelledby="dashboard-revenue-title">
      <h2 id="dashboard-revenue-title">Receita por serviço</h2><p>Distribuição das áreas</p>
      <div class="dashboard-donut" aria-hidden="true"></div>
      <ul class="dashboard-services"><li>Operações · 45%</li><li>Plataforma · 33%</li><li>Atendimento · 22%</li></ul>
    </section>
  </div>`;
  const period = root.querySelector('#period');
  function render() {
    const { received, done, labels, response } = dashboardData[period.value];
    const sum = values => values.reduce((total, value) => total + value, 0);
    const metrics = [['Recebidas', sum(received)], ['Concluídas', sum(done)],
      ['Em andamento', sum(received) - sum(done)], ['Tempo médio de resposta', response]];
    root.querySelector('#metrics').innerHTML = metrics.map(([label, value]) =>
      '<article class="surface metric"><span>' + label + '</span><strong>' + value + '</strong></article>').join('');
    const maximum = Math.max(...received);
    root.querySelector('#chart').innerHTML = labels.map((label, index) => `
      <li><span class="visually-hidden">${label}, ${received[index]} recebidas e ${done[index]} concluídas</span>
        <div class="bars" aria-hidden="true"><div style="--height:${received[index] / maximum * 100}%"><span>${received[index]}</span></div>
        <div style="--height:${done[index] / maximum * 100}%"><span>${done[index]}</span></div></div><span aria-hidden="true">${label}</span>
      </li>`).join('');
  }
  period.addEventListener('change', render);
  render();
}

function appearance(root, preferences) {
  root.innerHTML = `<section class="surface demo form-panel" aria-labelledby="prefs-title">
    <h2 id="prefs-title">Preferências de exibição</h2>
    <div class="field"><label for="mode">Tema</label><select class="form-select" id="mode"><option value="system">Seguir o sistema</option><option value="light">Claro</option><option value="dark">Escuro</option></select></div>
    <div class="field"><label for="direction">Direção de leitura</label><select class="form-select" id="direction"><option value="ltr">Esquerda para direita</option><option value="rtl">Direita para esquerda</option></select></div>
    <button class="btn btn-outline-secondary" type="button" id="reset-appearance">Restaurar padrões</button>
    <p class="feedback" role="status"></p>
  </section>`;
  const mode = root.querySelector('#mode');
  const direction = root.querySelector('#direction');
  function render(state) {
    mode.value = state.mode;
    direction.value = state.direction;
    root.querySelector('[role="status"]').textContent = 'Tema em uso: ' + (state.theme === 'dark' ? 'escuro.' : 'claro.');
  }
  mode.addEventListener('change', () => preferences.setMode(mode.value));
  direction.addEventListener('change', () => preferences.setDirection(direction.value));
  root.querySelector('#reset-appearance').addEventListener('click', () => preferences.reset());
  preferences.subscribe(render);
  render(preferences.getState());
}

export const renderers = { form, table, dashboard, appearance };
