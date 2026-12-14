const groups = [
  ['Painéis', 4, 7], ['Comércio', 9, 18], ['Aplicações', 20, 25],
  ['Cadastros e usuários', 28, 36], ['Perfis e preferências', 37, 48],
  ['Artigos e páginas especiais', 49, 57], ['Faturamento', 59, 62],
  ['Autenticação simulada', 64, 69], ['Fluxos em etapas', 71, 74],
];

function directory(root, entries) {
  for (const [title, from, to] of groups) {
    const group = document.createElement('details');
    const heading = document.createElement('summary');
    heading.textContent = title;
    group.append(heading);
    for (const entry of entries) {
      const id = Number(entry.source?.slice(4));
      if (entry.type !== 'page' || !(id >= from && id <= to)) continue;
      const link = document.createElement('a');
      link.href = entry.route;
      link.textContent = entry.label;
      group.append(link);
    }
    root.append(group);
  }
}

const states = ['Recebida', 'Processando', 'Falha', 'Concluída'];
const teams = ['Atendimento', 'Operações', 'Financeiro'];
const seed = [
  ['Acesso ao portal', 0, 0], ['Atualização cadastral', 1, 3],
  ['Ajuste de cobrança', 2, 0], ['Revisão de relatório', 1, 2],
];

export function renderWorkflows(main, entries) {
  const section = document.createElement('div');
  main.append(section);
  section.className = 'workflow';
  section.innerHTML = `
    <a class="d-inline-block mb-3" href="#templates-title">Ir para os modelos por área</a>
    <section class="surface demo" aria-labelledby="queue-title">
      <div class="action-row justify-content-between">
        <h2 id="queue-title">Fila de atendimento</h2>
        <button class="btn btn-primary" id="create-ticket">Nova solicitação</button>
      </div>
      <p>Cadastre uma solicitação e processe-a na fila. Os dados são fictícios e voltam ao estado inicial ao recarregar.</p>
      <div class="workflow-metrics" role="group" aria-label="Filtrar por situação"></div>
      <div class="action-row my-3">
        <label class="flex-grow-1">Buscar na fila<input type="search" class="form-control" placeholder="Código, assunto ou equipe"></label>
        <button class="btn btn-outline-secondary" id="clear-search">Limpar filtros</button>
        <button class="btn btn-outline-secondary" id="report">Exportar CSV</button>
      </div>
      <label class="d-flex gap-2"><input type="checkbox" id="simulate-error"> Simular falha no próximo processamento</label>
      <p role="status" class="my-2" id="queue-status"></p>
      <div class="workflow-list"></div>
    </section>
    <details class="surface demo mt-3"><summary>Histórico de operações</summary><ol id="operations" class="mt-3"></ol></details>
    <section class="section-space" aria-labelledby="templates-title">
      <h2 id="templates-title" tabindex="-1">Modelos por área</h2>
      <p>Abra uma área para experimentar as páginas do catálogo com dados de demonstração.</p>
      <div class="workflow-directory"></div>
    </section>
    <dialog aria-labelledby="ticket-title" class="surface demo">
      <form>
        <h2 id="ticket-title"></h2>
        <fieldset>
          <legend class="fs-6">Etapa 1 de 2 · Dados</legend>
          <label class="d-block mb-3">Assunto<input class="form-control" name="subject" required maxlength="80" minlength="3"></label>
          <label class="d-block">Equipe<select class="form-select" name="team">${teams.map(team => '<option>' + team + '</option>').join('')}</select></label>
        </fieldset>
        <p id="summary" tabindex="-1"></p>
        <div class="action-row mt-3">
          <button type="submit" class="btn btn-primary"></button>
          <button type="button" class="btn btn-outline-secondary" id="back">Voltar</button>
          <button type="button" class="btn btn-outline-secondary" id="cancel">Cancelar</button>
        </div>
      </form>
    </dialog>`;
  const get = selector => section.querySelector(selector);
  directory(get('.workflow-directory'), entries);
  let serial = 204;
  const tickets = seed.map(([subject, team, state], i) =>
    ({ id: 'NX-' + (serial - i), subject, team: teams[team], state }));
  const search = get('input[type=search]');
  const status = get('#queue-status');
  const failure = get('#simulate-error');
  const list = get('.workflow-list');
  const dialog = get('dialog');
  const form = get('form');
  const { subject, team } = form.elements;
  const summary = get('#summary');
  const submit = get('[type=submit]');
  const back = get('#back');
  let selected = null;
  let active = null;
  let step;

  function log(message) {
    status.textContent = message;
    const event = document.createElement('li');
    event.textContent = new Date().toLocaleTimeString('pt-BR') + ' · ' + message;
    get('#operations').prepend(event);
  }

  function visible() {
    const query = search.value.trim().toLocaleLowerCase('pt-BR');
    return tickets.filter(t => (selected === null || selected === t.state) &&
      [t.id, t.subject, t.team].join(' ').toLocaleLowerCase('pt-BR').includes(query));
  }

  function resetFilters() {
    search.value = '';
    selected = null;
  }

  const metrics = states.map((state, index) => {
    const button = document.createElement('button');
    button.className = 'workflow-metric';
    button.innerHTML = '<span></span><strong></strong><progress aria-hidden="true"></progress>';
    button.firstChild.textContent = state;
    button.onclick = () => {
      selected = selected === index ? null : index;
      render();
    };
    get('.workflow-metrics').append(button);
    return button;
  });

  function render() {
    metrics.forEach((button, index) => {
      const count = tickets.filter(t => t.state === index).length;
      button.setAttribute('aria-pressed', String(selected === index));
      button.querySelector('strong').textContent = count;
      button.lastChild.max = tickets.length || 1;
      button.lastChild.value = count;
    });
    const rows = visible();
    get('#report').disabled = !rows.length;
    list.replaceChildren();
    if (!rows.length) list.textContent = tickets.length ? 'Nenhuma solicitação encontrada.' : 'Fila vazia. Crie uma solicitação para começar.';
    for (const ticket of rows) {
      const row = document.createElement('article');
      row.id = ticket.id;
      row.tabIndex = -1;
      row.setAttribute('aria-labelledby', 'title-' + ticket.id);
      row.innerHTML = '<div><h3></h3><span></span></div><div class="action-row"></div>';
      row.querySelector('h3').id = 'title-' + ticket.id;
      row.querySelector('h3').textContent = ticket.id + ' · ' + ticket.subject;
      row.querySelector('span').textContent = ticket.team + ' · ' + states[ticket.state];
      const action = (label, handler) => {
        const button = document.createElement('button');
        button.className = 'btn btn-outline-secondary btn-sm';
        button.textContent = label;
        button.onclick = handler;
        row.lastChild.append(button);
      };
      if (ticket.state !== 1) {
        if (ticket.state !== 3) {
          action(ticket.state === 2 ? 'Tentar novamente' : 'Processar', () => processTicket(ticket));
          action('Editar', () => open(ticket));
        }
        action('Excluir', () => open(ticket, true));
      }
      list.append(row);
    }
  }

  function refresh(id) {
    const focused = document.activeElement.closest('.workflow-list article')?.id;
    render();
    if (id || focused) (document.getElementById(id || focused) ?? search).focus();
  }

  function processTicket(ticket) {
    const fail = failure.checked;
    failure.checked = false;
    ticket.state = 1;
    log(ticket.id + ' em processamento.');
    refresh(ticket.id);
    setTimeout(() => {
      ticket.state = fail ? 2 : 3;
      log(ticket.id + (fail ? ' falhou. Tente novamente.' : ' concluída.'));
      refresh();
    }, 900);
  }

  function show(next) {
    step = next;
    const editing = step === 'edit';
    get('fieldset').hidden = get('fieldset').disabled = !editing;
    back.hidden = step !== 'review';
    summary.hidden = editing;
    submit.textContent = editing ? 'Revisar' : step === 'delete' ? 'Confirmar exclusão' : 'Salvar';
    if (!editing) summary.textContent = step === 'delete'
      ? 'Excluir ' + active.id + ' · ' + active.subject + '?'
      : 'Etapa 2 de 2 · ' + subject.value.trim() + ' · ' + team.value;
    (editing ? subject : step === 'delete' ? get('#cancel') : summary).focus();
  }

  function open(ticket, remove = false) {
    active = ticket;
    get('#ticket-title').textContent = remove ? 'Excluir solicitação' : ticket ? 'Editar solicitação' : 'Nova solicitação';
    subject.value = ticket?.subject ?? '';
    subject.setCustomValidity('');
    team.value = ticket?.team ?? teams[0];
    dialog.showModal();
    show(remove ? 'delete' : 'edit');
  }

  get('#create-ticket').onclick = () => open(null);
  get('#cancel').onclick = () => dialog.close();
  back.onclick = () => show('edit');
  subject.oninput = () => subject.setCustomValidity('');
  form.onsubmit = event => {
    event.preventDefault();
    if (step === 'edit') {
      if (subject.value.trim().length < 3) {
        subject.setCustomValidity('Informe pelo menos três caracteres.');
        return subject.reportValidity();
      }
      return show('review');
    }
    if (step === 'delete') {
      tickets.splice(tickets.indexOf(active), 1);
      log(active.id + ' excluída.');
    } else {
      const ticket = active ?? { id: 'NX-' + (++serial), state: 0 };
      ticket.subject = subject.value.trim();
      ticket.team = team.value;
      if (!active) tickets.unshift(ticket);
      log(ticket.id + (active ? ' atualizada.' : ' cadastrada.'));
      active = ticket;
      resetFilters();
    }
    dialog.close();
    refresh(active.id);
  };
  search.oninput = () => render();
  get('#clear-search').onclick = () => { resetFilters(); render(); search.focus(); };
  get('#report').onclick = () => {
    const quote = value => '"' + value.replace(/^([\s]*[=+@-])/, "'$1").replaceAll('"', '""') + '"';
    const csv = visible().map(t => [t.id, t.subject, t.team, states[t.state]].map(quote).join(';'));
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob(['\ufeffCódigo;Assunto;Equipe;Situação\r\n' + csv.join('\r\n')], { type: 'text/csv;charset=utf-8' }));
    link.download = 'atendimento.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    log('Relatório exportado com ' + csv.length + (csv.length === 1 ? ' registro.' : ' registros.'));
  };
  log('Fila iniciada com quatro solicitações.');
  render();
}
