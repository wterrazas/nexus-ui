import { columns, distribution, example, format } from './chart-examples.js';
import { atlantic, placesMap } from './map-examples.js';

const base = '/catalogo/relatorios/paineis';
const overview = (...args) => example('AV-M004', ...args);
const operations = (...args) => {
  const demo = example('AV-M005', ...args);
  return args[0] === 'G10/clientes' ? { ...demo, id: 'saude-clientes' } : demo;
};
const projects = (...args) => example('AV-M006', ...args);
const wide = 'full';
export const money = value => 'R$ ' + format(value);
export const btn = (name, attributes, style = 'outline-secondary') => `<button type="button" class="btn btn-${style}" ${attributes}>${name}</button>`;
export const buttons = (...children) => `<div class="nexus-dashboard-actions">${children.join('')}</div>`;
export const status = '<p class="nexus-dashboard-status mb-0" role="status" data-dashboard-status></p>';
export const action = (name, message, attributes = '') => btn(name, `data-dashboard-action="${message}" ${attributes}`);
const chip = (label, tone = 'info') => `<span class="nexus-prototype-state" data-state="${tone}">${label}</span>`;
export const metric = (value, label, detail = '') => `<div class="nexus-dashboard-metric"><strong>${value}</strong><span>${label}</span>${detail ? `<small>${detail}</small>` : ''}</div>`;
export const progress = (label, value, total = 100) => `<div class="nexus-dashboard-progress"><label>${label} <progress value="${value}" max="${total}"></progress></label></div>`;
const options = values => values.map((label, index) => `<option value="${index}">${label}</option>`).join('');
export const select = (label, values, attributes) => `<label class="nexus-dashboard-field"><span>${label}</span><select class="form-select" ${attributes}>${options(values)}</select></label>`;
export const sections = (views, label) => `<div data-dashboard-views>
  ${select(label, views.map(([name]) => name), 'data-dashboard-view')}
  ${views.map(([, html], index) => `<div data-dashboard-panel="${index}"${index ? ' hidden' : ''}>${html}</div>`).join('')}
</div>`;
export const pager = (label, previous, next, views, dismiss = false, initial = 0) => `<div data-dashboard-views data-dashboard-initial="${initial}" aria-label="${label}">
  ${buttons(btn(previous, 'data-dashboard-step="-1"'), btn(next, 'data-dashboard-step="1"'),
    ...(dismiss ? [btn('Dispensar nota', 'data-dashboard-dismiss')] : []))}
  <p role="status" data-dashboard-label class="nexus-dashboard-status">${views[initial][0]}</p>
  ${views.map(([name, html], index) => `<div data-dashboard-panel="${index}" data-dashboard-name="${name}"${index === initial ? '' : ' hidden'}>${html}</div>`).join('')}
</div>`;
export function table(title, headings, rows) {
  return `<div class="nexus-prototype-overflow" role="region" aria-label="Dados de ${title}" tabindex="0">
    <table class="table nexus-prototype-table"><caption class="visually-hidden">${title}</caption>
      <thead><tr>${headings.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(row => {
        const [label, ...cells] = Array.isArray(row) ? row : row.cells;
        return `<tr${row.attrs ? ' ' + row.attrs : ''}><th scope="row">${label}</th>${cells.map(cell => `<td>${cell}</td>`).join('')}</tr>`;
      }).join('')}</tbody>
    </table></div>`;
}
const menu = (name, ...actions) => `<details class="nexus-dashboard-menu"><summary>Ações de ${name}</summary>${buttons(...actions)}</details>`;
const recentInvoices = [
  ['FT-120', 'Estúdio Maré', 3800, 'Pago'], ['FT-121', 'Aurora', 4250, 'Enviado'],
  ['FT-122', 'Alameda', 1640, 'Vencido'], ['FT-123', 'Ponte Norte', 2910, 'Rascunho'],
];
function calendar(month) {
  const first = (new Date(Date.UTC(2026, month, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(2026, month + 1, 0)).getUTCDate();
  const weeks = Array.from({ length: Math.ceil((first + days) / 7) }, (_, week) =>
    `<tr>${Array.from({ length: 7 }, (_, day) => {
      const value = week * 7 + day - first + 1;
      return `<td${value === 11 && month === 11 ? ' aria-current="date"' : ''}>${value > 0 && value <= days ? value : ''}</td>`;
    }).join('')}</tr>`).join('');
  return `<table class="nexus-dashboard-calendar"><caption class="visually-hidden">Calendário mensal</caption>
    <thead><tr>${['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map(day => `<th scope="col">${day}</th>`).join('')}</tr></thead>
    <tbody>${weeks}</tbody></table>`;
}
const revenuePeriods = [
  ['Ano', [['Jan', 48], ['Mar', 52], ['Mai', 62], ['Jul', 73], ['Set', 79], ['Nov', 89]]],
  ['Semanas', [['Sem. 1', 19], ['Sem. 2', 24], ['Sem. 3', 21], ['Sem. 4', 25]]],
  ['Trimestres', [['1º tri', 150], ['2º tri', 181], ['3º tri', 224], ['4º tri', 250]]],
];
const overviewExamples = [
  overview('G1/lancamento', 'Destaque contextual do projeto', 'Acompanhe o estado e o próximo marco da campanha.',
    'capa-e-estado-do-lancamento', `<div class="nexus-dashboard-cover">${chip('Em preparação')}<strong>Campanha Horizonte</strong><p>Revisão criativa em 18 de dezembro</p></div>`),
  overview('G2/orcamento', 'Orçamento de campanha', 'Distribuição da verba aprovada entre as frentes de trabalho.',
    'verba-e-distribuicao', metric(money(48000), 'Verba aprovada') + distribution('Verba por frente', ['Criação', 'Produção', 'Mídia'], [16, 20, 12], 'R$ mil', true)),
  overview('G3/aprovacoes', 'Arquivos sujeitos a aprovação', 'Os menus oferecem ações locais para cada arquivo fictício.',
    'primeiro-arquivo segundo-arquivo terceiro-arquivo acao-de-aprovacao-ficticia menu-por-arquivo',
    table('Arquivos para aprovação', ['Arquivo', 'Estado', 'Ações'], ['Briefing.pdf', 'Peças.zip', 'Plano.pdf'].map(name =>
      [name, '<span data-dashboard-row-status>Em revisão</span>', menu(name, action('Aprovar', 'Arquivo aprovado nesta demonstração.', 'data-dashboard-replace="Aprovado"'), action('Ver detalhes', 'Arquivo da campanha Horizonte.'))])) + status, wide),
  overview('G4/responsavel', 'Responsável pelo projeto', 'Contato de referência para a campanha.',
    'identidade-e-funcao', '<div class="nexus-dashboard-person"><span aria-hidden="true">LN</span><div><strong>Lia Nunes</strong><p class="mb-0">Coordenação de criação</p></div></div>'),
  overview('G5/calendario', 'Calendário mensal em painel', 'Avance ou volte um mês no calendário da campanha.',
    'mes-anterior mes-seguinte', pager('Calendário', 'Mês anterior', 'Mês seguinte',
      [['Novembro de 2026', calendar(10)], ['Dezembro de 2026', calendar(11)], ['Janeiro de 2027', calendar(12)]], false, 1)),
  overview('G6/relatorio', 'Resumo de estúdio', 'Atualize a indicação de revisão do resumo local.',
    'resumo-com-atualizacao', metric('12', 'Entregas concluídas', 'Balanço do mês') + buttons(action('Atualizar resumo', 'Resumo atualizado nesta demonstração.')) + status),
  overview('G7/receita', 'Relatório temporal de receita', 'Mude a escala do relatório para comparar períodos.',
    'ano semanas trimestres', sections(revenuePeriods.map(([label, rows]) =>
      [label, columns('Receita por ' + label.toLowerCase(), ['Receita (R$ mil)'], rows, { max: Math.ceil(Math.max(...rows.map(([, value]) => value)) / 20) * 20 })]), 'Escala de receita'), wide),
  overview('G8/servicos', 'Receita por categoria de serviço', 'Compare a contribuição de cada serviço no período.',
    'distribuicao-por-categoria-de-servico', distribution('Receita de serviços', ['Estratégia', 'Design', 'Produção'], [39, 51, 30], 'R$ mil', true)),
  overview('G9/faturas', 'Faturas recentes', 'Consulte os registros e acione o detalhamento local de cada fatura.',
    'quatro-registros-com-acoes-individuais', table('Faturas do estúdio', ['Fatura', 'Cliente', 'Valor', 'Situação', 'Ações'], recentInvoices.map(([id, client, amount, state]) =>
      [id, client, money(amount), state, menu(id, action('Consultar fatura', id + ' · ' + client + ' · ' + money(amount) + ' · ' + state))])) + status, wide),
  overview('G10/atividade', 'Atividade de equipe', 'Últimas atualizações registradas na campanha.',
    'registro-com-responsavel-e-horario', '<ol class="nexus-dashboard-records"><li><strong>Lia Nunes</strong> aprovou o briefing · <time datetime="2026-12-11T09:20:00">09:20</time></li><li><strong>João Alves</strong> adicionou o cronograma · <time datetime="2026-12-11T10:45:00">10:45</time></li></ol>'),
  overview('G11/projetos', 'Principais projetos', 'Consulte equipes, etapas e ações dos projetos em andamento.',
    'projeto-com-equipe-e-menu-de-acoes', table('Projetos principais', ['Projeto', 'Equipe', 'Progresso', 'Ações'],
      [['Horizonte', 'Criação', 72], ['Maré', 'Produção', 48], ['Aurora', 'Estratégia', 86]].map(([name, team, value]) =>
        [name, team, progress(value + '% concluído', value), menu(name, action('Consultar projeto', name + ' · ' + team + ' · ' + value + '% concluído.'))])) + status, wide),
  overview('G12/notas', 'Notas do dia', 'Navegue pelas notas e dispense a que estiver selecionada.',
    'anterior proxima dispensar', pager('Notas', 'Nota anterior', 'Próxima nota', [
      ['Nota 1 de 3', '<p>Revisar peças da campanha antes do envio.</p>'],
      ['Nota 2 de 3', '<p>Conferir a previsão de produção da próxima semana.</p>'],
      ['Nota 3 de 3', '<p>Atualizar o cronograma após a reunião com o cliente.</p>'],
    ], true)),
];

const comparison = [
  ['Semana', [['Seg', 24, 16, 8, 19], ['Qua', 30, 21, 9, 22], ['Sex', 37, 25, 12, 36]]],
  ['Mês', [['Sem. 1', 68, 49, 19, 63], ['Sem. 2', 73, 52, 21, 67], ['Sem. 3', 78, 56, 22, 70], ['Sem. 4', 88, 62, 26, 80]]],
  ['Ano', [['1º tri', 180, 127, 53, 163], ['2º tri', 203, 155, 48, 192], ['3º tri', 219, 158, 61, 211], ['4º tri', 244, 166, 78, 230]]],
];
const companyRows = [
  ['Aurora', 'Europa', 98000, 'Saudável', 'Ativo'],
  ['Maré', 'América Latina', 72000, 'Acompanhar', 'Em integração'],
  ['Alameda', 'América do Norte', 53000, 'Em risco', 'Em risco'],
  ['Ponte Norte', 'Europa', 65000, 'Saudável', 'Ativo'],
];
const healths = ['Saudável', 'Acompanhar', 'Em risco'];
function companyTable(directory = false) {
  const states = directory ? ['Ativo', 'Em integração', 'Em risco'] : healths;
  const regions = ['Europa', 'América Latina', 'América do Norte'];
  const title = directory ? 'Diretório de clientes' : 'Saúde da carteira';
  const rows = companyRows.map(([name, region, revenue, health, state]) => ({
    attrs: `data-dashboard-row data-state="${states.indexOf(directory ? state : health) + 1}" data-region="${regions.indexOf(region) + 1}"
      data-health="${healths.indexOf(health)}" data-revenue="${revenue}" data-name="${name}"`,
    cells: [name, region, money(revenue), directory ? state : health, directory
      ? `<label><input class="form-check-input" type="checkbox" data-dashboard-pick> Selecionar ${name}</label>`
      : `<span data-dashboard-row-status>Sem ação</span> ${action('Marcar ação para ' + name, 'Ação registrada para ' + name + '.', 'data-dashboard-replace="Ação registrada"')}`],
  }));
  return `<div data-dashboard-table>
    <div class="nexus-dashboard-actions">
      ${directory ? '<label class="nexus-dashboard-field">Buscar cliente <input class="form-control" type="search" data-dashboard-search></label>' : ''}
      ${directory ? select('Região', ['Todas', ...regions], 'data-dashboard-filter="region"') : ''}
      ${select(directory ? 'Situação dos clientes' : 'Saúde dos clientes', ['Todos', ...states], 'data-dashboard-filter="state"')}
      <label class="nexus-dashboard-field">Ordenar clientes<select class="form-select" data-dashboard-sort>
        ${directory ? '<option value="name">Nome</option>' : '<option value="health">Saúde</option>'}
        <option value="revenue">Receita</option></select></label>
      ${directory ? '<label><input type="checkbox" class="form-check-input" data-dashboard-all> Selecionar clientes visíveis</label>' : ''}
    </div>
    ${table(title, ['Cliente', 'Região', 'Receita', 'Situação', directory ? 'Seleção' : 'Ação'], rows)}
    ${status}
  </div>`;
}
const payments = [
  ['PG-601', 'Aurora', 2300, 'Pago', 0], ['PG-602', 'Maré', 1560, 'Vencido', 1],
  ['PG-603', 'Fornecedor de vídeo', 980, 'Saída', 4], ['PG-604', 'Alameda', 3400, 'Pago', 6],
  ['PG-605', 'Hospedagem', 280, 'Saída', 12],
];
const paymentStates = ['Pago', 'Vencido', 'Saída'];
const operationalExamples = [
  operations('G1/lucro', 'Lucro líquido por período', 'Acompanhe o lucro líquido em milhares de reais no intervalo escolhido.',
    'doze-meses seis-meses trinta-dias', sections([
      ['Doze meses', [['Jan–Mar', 52], ['Abr–Jun', 64], ['Jul–Set', 72], ['Out–Dez', 84]]],
      ['Seis meses', [['Jul', 20], ['Ago', 25], ['Set', 27], ['Out', 26], ['Nov', 28], ['Dez', 30]]],
      ['Trinta dias', [['Sem. 1', 6], ['Sem. 2', 7], ['Sem. 3', 8], ['Sem. 4', 9]]],
    ].map(([label, rows]) => [label, columns('Lucro líquido · ' + label, ['Lucro (R$ mil)'], rows,
      { max: Math.ceil(Math.max(...rows.map(([, value]) => value)) / 8) * 8 })]), 'Período de lucro'), wide),
  operations('G2/ticket', 'Valor médio de negociação', 'Valor médio dos negócios fechados neste mês.', 'indicador-de-valor-medio', metric(money(8450), 'Por negociação')),
  operations('G3/conversao', 'Conversão', 'Parcela das propostas convertidas em negócios.', 'indicador-percentual', metric('24%', 'Propostas convertidas')),
  operations('G4/clientes', 'Novos clientes', 'Clientes adicionados à carteira no mês.', 'indicador-de-volume', metric('18', 'Novos clientes')),
  operations('G5/despesas', 'Despesas', 'Total das despesas do mês.', 'indicador-financeiro', metric(money(62000), 'Despesas registradas')),
  operations('G6/comparativo', 'Receita e despesas', 'Compare receita, despesas, lucro e receita do ano anterior no período selecionado.',
    'semana mes ano receita despesas lucro ano-anterior', sections(comparison.map(([label, rows]) =>
      [label, columns('Comparativo · ' + label, ['Receita', 'Despesas', 'Lucro', 'Ano anterior'], rows, { max: label === 'Ano' ? 260 : label === 'Mês' ? 100 : 40 })]), 'Período do comparativo'), wide),
  operations('G7/meta', 'Meta mensal com cenários', 'Compare a execução atual com o mês anterior e um cenário de ritmo lento.',
    'atual mes-anterior ritmo-lento', sections([['Atual', 72], ['Mês anterior', 64], ['Ritmo lento', 49]].map(([label, value]) =>
      [label, metric(value + '%', 'Da meta de receita') + progress('Meta mensal', value)]), 'Cenário da meta')),
  operations('G8/origem', 'Origem dos clientes', 'Distribuição das entradas da carteira por canal.',
    'distribuicao-por-canal', distribution('Canais de aquisição', ['Indicação', 'Pesquisa', 'Eventos', 'Outros'], [18, 11, 8, 5], 'clientes', true)),
  operations('G9/funil', 'Funil de vendas', 'Compare quantos contatos avançaram em cada etapa.',
    'trinta-dias noventa-dias ano-corrente', sections([['Trinta dias', [120, 73, 42, 18]], ['Noventa dias', [315, 190, 122, 49]], ['Ano corrente', [995, 624, 390, 146]]].map(([label, values]) =>
      [label, '<div class="nexus-dashboard-funnel">' + values.map((value, index) =>
        progress(['Contatos', 'Qualificados', 'Propostas', 'Fechados'][index] + ' · ' + value, value, values[0])).join('') + '</div>']), 'Período do funil')),
  operations('G10/clientes', 'Clientes com saúde operacional', 'Filtre por saúde, ordene por receita e registre um encaminhamento fictício.',
    'todos saudaveis acompanhar em-risco ordenar-por-saude ordenar-por-receita marcar-acao', companyTable(), wide),
  operations('G11/capacidade', 'Carga da equipe com distribuição de tarefas', 'Distribua automaticamente as tarefas e restaure a configuração inicial.',
    'atribuir-automaticamente restaurar-atribuicoes tarefas-com-horas', `<div data-dashboard-work>
      ${buttons(btn('Atribuir automaticamente', 'data-dashboard-assign'), btn('Restaurar atribuições', 'data-dashboard-restore'))}
      <ul class="nexus-dashboard-records">${[['Revisar proposta', 4], ['Preparar relatório', 3], ['Validar cronograma', 2]].map(([name, hours]) =>
        `<li data-dashboard-task><strong>${name}</strong> · ${hours} h · <span data-dashboard-owner>Sem responsável</span></li>`).join('')}</ul>${status}</div>`),
  operations('G12/pagamentos', 'Pagamentos recentes', 'Combine intervalo e situação para consultar os pagamentos.',
    'quarenta-e-oito-horas sete-dias todos pago vencido saida', `<div data-dashboard-table>
      <div class="nexus-dashboard-actions">${select('Intervalo de pagamentos', ['Todos', 'Últimas 48 horas', 'Últimos 7 dias'], 'data-dashboard-filter="range"')}
      ${select('Situação de pagamentos', ['Todos', ...paymentStates], 'data-dashboard-filter="state"')}</div>
      ${table('Pagamentos da operação', ['Pagamento', 'Conta', 'Valor', 'Situação'], payments.map(([id, client, amount, state, days]) =>
        ({ attrs: `data-dashboard-row data-days="${days}" data-state="${paymentStates.indexOf(state) + 1}"`, cells: [id, client, money(amount), state] })))}${status}</div>`, wide),
  operations('G13/regioes', 'Comparação regional', 'Compare receita, crescimento e distância da meta por região.',
    'receita crescimento distancia-da-meta', table('Resultados regionais', ['Região', 'Receita', 'Crescimento', 'Distância da meta'],
      [['Europa', money(98000), '+12%', '+8 p.p.'], ['América Latina', money(72000), '+8%', '−3 p.p.'], ['América do Norte', money(53000), '+4%', '−7 p.p.']]), wide),
];

const sectors = ['Hospitalidade', 'Moda', 'Tecnologia', 'Alimentação', 'Varejo', 'Cultura'];
const regionalLocations = [
  ['Canadá', 'América do Norte', 26, 25, 22, 74000, 4], ['Estados Unidos', 'América do Norte', 23, 44, 32, 96000, 9],
  ['Portugal', 'Europa', 73, 63, 18, 58000, 13], ['Reino Unido', 'Europa', 73, 39, 15, 72000, 7],
  ['Alemanha', 'Europa', 85, 39, 12, 66000, 5],
];
const regionalViews = [
  ['Fluxos', ([, region]) => 'Origem dos projetos · ' + region],
  ['Receita', ([, , , , , revenue]) => money(revenue) + ' em receita'],
  ['Clientes', ([, , , , clients]) => clients + ' clientes'],
  ['Crescimento', ([, , , , , , growth]) => '+' + growth + '% no período'],
];
const calls = [
  ['Aurora', '11/12 · 14:00 UTC', '20261211T140000Z'], ['Maré', '14/12 · 15:30 UTC', '20261214T153000Z'],
];
const projectExamples = [
  projects('G1/clientes', 'Clientes no período com tendência', 'Volume mensal de clientes acompanhados.',
    'indicador-e-serie-resumida', metric('99', 'Clientes no período') + columns('Clientes acompanhados', ['Clientes'],
      [['Jul', 62], ['Ago', 71], ['Set', 76], ['Out', 82], ['Nov', 91], ['Dez', 99]], { max: 100 })),
  projects('G2/paises', 'Presença em países', 'Países com clientes ativos no período.', 'indicador-de-paises', metric('5', 'Países atendidos')),
  projects('G3/valor-medio', 'Valor médio por cliente', 'Receita média por cliente no período.',
    'indicador-financeiro', metric(money(3697), 'Por cliente')),
  projects('G4/retencao', 'Retenção e lembretes', 'Selecione os contatos e registre lembretes nesta demonstração.',
    'pessoas-em-acompanhamento acao-em-lote', `<div data-dashboard-table><ul class="nexus-dashboard-records">${['Aurora', 'Maré', 'Alameda'].map(name =>
      `<li><label><input type="checkbox" class="form-check-input" data-dashboard-pick> ${name}</label></li>`).join('')}</ul>
      ${buttons(btn('Registrar lembretes da seleção', 'data-dashboard-batch'))}${status}</div>`),
  projects('G5/mapa', 'Mapa de clientes por região', 'Mude o indicador e consulte países no mapa esquemático ou na lista.',
    'fluxos receita clientes crescimento aproximar afastar redefinir tela-cheia lista-de-paises',
    sections(regionalViews.map(([label, detail]) => [
      label, placesMap('Mapa regional · ' + label, regionalLocations.map(location => {
        const [name, , x, y] = location;
        return { name, detail: detail(location), x, y };
      }), label === 'Fluxos' ? atlantic.replace('</svg>', '<path class="nexus-map-route" d="M184 176Q395 35 584 252M584 156Q635 105 680 156"/></svg>') : atlantic,
      { zoom: true, fullscreen: true }),
    ]), 'Indicador do mapa regional'), wide),
  projects('G6/setores', 'Clientes por setor', 'Compare a distribuição por quantidade de clientes ou por receita.',
    'por-clientes por-receita hospitalidade moda tecnologia alimentacao varejo cultura', sections([
      ['Por clientes', distribution('Quantidade por setor', sectors, [17, 11, 26, 13, 19, 13], 'clientes', true)],
      ['Por receita', distribution('Receita por setor', sectors, [58, 42, 106, 49, 74, 37], 'R$ mil', true)],
    ], 'Medida por setor')),
  projects('G7/comparacao', 'Novos e recorrentes', 'Compare os dois grupos em períodos de doze ou seis meses e com o ano anterior.',
    'versus-ano-anterior doze-meses seis-meses novos recorrentes', sections([
      ['Doze meses', [['1º tri', 19, 32, 43], ['2º tri', 22, 39, 53], ['3º tri', 24, 43, 59], ['4º tri', 31, 55, 73]]],
      ['Seis meses', [['Jul', 7, 13, 16], ['Ago', 8, 14, 18], ['Set', 9, 16, 20], ['Out', 9, 16, 21], ['Nov', 10, 18, 24], ['Dez', 12, 21, 28]]],
    ].map(([label, rows]) => [label, columns('Carteira · ' + label, ['Novos', 'Recorrentes', 'Ano anterior'], rows, { max: label === 'Doze meses' ? 80 : 32 })]), 'Período de novos e recorrentes'), wide),
  projects('G8/satisfacao', 'Satisfação por região', 'Resultado percentual da última pesquisa por região.',
    'america-do-norte europa oriente-medio asia-pacifico america-latina', '<div class="nexus-dashboard-funnel">' +
      [['América do Norte', 92], ['Europa', 94], ['Oriente Médio', 88], ['Ásia-Pacífico', 90], ['América Latina', 96]]
        .map(([label, value]) => progress(label + ' · ' + value + '%', value)).join('') + '</div>'),
  projects('G9/agenda', 'Planejamento de chamadas entre fusos', 'Selecione duração, fuso de exibição e um horário em UTC.',
    'trinta-minutos uma-hora selecao-de-fuso selecao-de-horario', `<div data-dashboard-planner>
      <div class="nexus-dashboard-actions">${select('Duração da chamada', ['30 minutos', '1 hora'], 'data-dashboard-duration')}
      ${select('Fuso de exibição', ['Lisboa', 'São Paulo', 'Nova York'], 'data-dashboard-zone')}
      ${select('Horário em UTC', ['14:00', '15:30', '17:00'], 'data-dashboard-time')}</div>${status}</div>`),
  projects('G10/proximas', 'Próximas chamadas', 'Examine as datas e horários e simule ações de participação e lembrete. Baixe o convite para o calendário.',
    'participar lembrar sincronizar-calendario', table('Próximas reuniões', ['Cliente', 'Horário', 'Ações'], calls.map(([name, time, start]) =>
      [name, time, buttons(action('Participar de ' + name, 'Participação em ' + name + ' simulada.'), action('Lembrar ' + name, 'Lembrete de ' + name + ' registrado.'),
        btn('Baixar convite de ' + name, `data-dashboard-ics="${name}" data-dashboard-start="${start}"`))])) + status, wide),
  projects('G11/acompanhamento', 'Acompanhamento de retenção', 'Registre uma ação de acompanhamento por cliente.',
    'quatro-registros-com-acao-individual', table('Acompanhamento da carteira', ['Cliente', 'Situação', 'Ação'], companyRows.map(([name, , , health]) =>
      [name, health, action('Acompanhar ' + name, 'Acompanhamento de ' + name + ' registrado.')])) + status),
  projects('G12/diretorio', 'Diretório de clientes', 'Pesquise, filtre por região ou situação, ordene e selecione os clientes visíveis.',
    'busca regiao todos ativos em-integracao em-risco selecao-coletiva ordenacao', companyTable(true), wide),
];

export const dashboardFamilies = [
  { id: 'visao-geral', route: base + '/visao-geral', title: 'Visão geral', description: 'Componentes, dados e padrões para sistemas internos.', examples: overviewExamples },
  { id: 'painel-operacional', route: base + '/painel-operacional', title: 'Painel operacional', description: 'Acompanhe lucro, receitas, conversão, pagamentos e carga da equipe.', examples: operationalExamples },
  { id: 'painel-de-projetos', route: base + '/painel-de-projetos', title: 'Painel de projetos', description: 'Explore a carteira de clientes, retenção, satisfação e planejamento de chamadas.', examples: projectExamples },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] }));
