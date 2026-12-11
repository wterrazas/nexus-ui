const route = '/catalogo/formularios-e-tabelas/tabelas-interativas';
const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const money = value => currency.format(value);
const col = (label, type = 'text') => ({ label, type });
const example = (source, key, title, description, variants, markup) => ({
  id: key.split('/').at(-1), reference: source + '/' + key, title, description, variants: variants.split(' '), markup, span: 'full',
});

function table(title, columns, rows, { style = '', sorted = false, total = '' } = {}) {
  return `<div class="nexus-prototype-overflow" role="region" aria-label="Área rolável: ${title}" tabindex="0">
    <table class="table nexus-prototype-table ${style}"><caption class="visually-hidden">${title}</caption>
      <thead><tr>${columns.map(({ label, type }, index) => `<th scope="col">${sorted
        ? `<button type="button" class="nexus-table-sort" data-sort-column="${index}" data-sort-type="${type}">${label}<span aria-hidden="true">↕</span></button>`
        : label}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(([first, ...cells]) => `<tr><th scope="row">${first}</th>${cells.map(cell =>
        typeof cell === 'object' ? `<td data-sort-value="${cell.value}">${cell.label}</td>` : `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
      ${total ? `<tfoot><tr><th scope="row" colspan="${columns.length - 1}">Total</th><td>${total}</td></tr></tfoot>` : ''}
    </table>
  </div>`;
}

const amount = value => ({ value, label: money(value) });
const date = value => ({ value, label: value.split('-').reverse().join('/') });
const state = (label, tone) => `<span class="nexus-prototype-state" data-state="${tone}">${label}</span>`;
const columns = (...labels) => labels.map(label => col(label));
const team = [
  ['Lia Nunes', 'Design', 'Recife'], ['João Alves', 'Engenharia', 'Curitiba'], ['Bia Torres', 'Operações', 'São Paulo'],
];
const expenses = [['Hospedagem', 'Infraestrutura', 840], ['Pesquisa', 'Produto', 1250], ['Licenças', 'Operações', 460]];
const projects = [
  ['Portal Aurora', 'Design e Produto', 'Em análise', 'info', 64, 12400, '18/12/2026', 'Revisão da página inicial'],
  ['Painel Horizonte', 'Dados e Operações', 'Concluído', 'success', 100, 8400, '21/12/2026', 'Entregue à equipe de operações'],
];
const basic = (key, title, description, variant, headers, rows, { id, ...settings } = {}) => ({
  ...example('AV-M141', key, title, description, variant, table(title, headers, rows, settings)),
  id: id ?? key.split('/').at(-1),
});

export const tableExamples = [
  basic('G1/basica', 'Tabela básica', 'Cabeçalhos de coluna e de linha identificam os dados da equipe.', 'cabecalhos-e-dados-de-equipe',
    columns('Pessoa', 'Equipe', 'Cidade'), team),
  basic('G2/listras', 'Tabela com linhas alternadas', 'O fundo alternado facilita a leitura entre colunas.', 'cabecalhos-e-dados-de-equipe',
    columns('Pessoa', 'Equipe', 'Cidade'), team, { style: 'nexus-table-striped' }),
  basic('G3/hover', 'Tabela com realce ao apontar', 'Aponte para destacar uma linha de faturamento.', 'linhas-de-faturamento-com-status-e-valor',
    columns('Fatura', 'Estado', 'Valor'), [['FT-101', state('Pago', 'success'), amount(2840)], ['FT-102', state('Vencido', 'danger'), amount(1720)]], { style: 'nexus-table-highlight' }),
  basic('G4/bordas', 'Tabela com bordas', 'A grade delimita as horas de cada trimestre.', 'servicos-e-quatro-periodos-trimestrais',
    columns('Serviço', '1º trimestre', '2º trimestre', '3º trimestre', '4º trimestre'), [['Design', 120, 146, 135, 153], ['Pesquisa', 76, 85, 88, 90]], { id: 'grade-trimestres', style: 'nexus-table-bordered' }),
  basic('G5/compacta', 'Tabela compacta com total', 'O rodapé reúne o total das despesas exibidas.', 'itens-categorias-valores-e-total',
    columns('Item', 'Categoria', 'Valor'), expenses.map(([name, category, value]) => [name, category, amount(value)]),
    { id: 'total-despesas', style: 'nexus-table-compact', total: money(expenses.reduce((sum, [, , value]) => sum + value, 0)) }),
  basic('G6/sem-borda', 'Tabela sem bordas', 'Compare as tarifas por unidade com separação pelo espaçamento.', 'servicos-unidades-e-tarifas',
    columns('Serviço', 'Unidade', 'Tarifa'), [['Design', 'Hora', amount(180)], ['Pesquisa', 'Sessão', amount(260)]], { style: 'table-borderless' }),
  basic('G7/projetos', 'Tabela operacional de projetos', 'Veja o andamento e abra os detalhes de cada projeto.', 'identidade equipe estado progresso orcamento vencimento acoes-por-linha',
    columns('Projeto', 'Equipe', 'Estado', 'Progresso', 'Orçamento', 'Vencimento', 'Ações'), projects.map(([name, team, label, tone, percent, value, due, detail]) =>
      [name, team, state(label, tone), `<span class="nexus-table-progress"><progress max="100" value="${percent}" aria-label="Progresso de ${name}"></progress> ${percent}%</span>`,
        amount(value), due, `<details><summary>Detalhes de ${name}</summary><p class="mb-0">${detail}</p></details>`])),
  basic('G8/responsiva', 'Tabela com vários meses', 'Use a rolagem horizontal para consultar todos os meses e o total.', 'dados-mensais-e-total-com-rolagem-horizontal',
    columns('Cliente', 'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Total'), ['Aurora', 'Vértice', 'Maré'].map((name, index) => {
      const months = [1200, 1600, 1450, 1800, 1950, 2130].map(value => value + index * 320);
      return [name, ...months.map(amount), amount(months.reduce((sum, value) => sum + value, 0))];
    })),
];

const clients = [
  ['Estúdio Maré', 'Recife'], ['Alameda', 'Curitiba'], ['Canto Norte', 'Belém'], ['Ateliê Ipê', 'Goiânia'],
  ['Vértice', 'São Paulo'], ['Casa Horizonte', 'Salvador'], ['Aurora', 'Cuiabá'], ['Pátio Azul', 'Manaus'],
  ['Coletivo Farol', 'Natal'], ['Linha Clara', 'Vitória'], ['Vista Sul', 'Porto Alegre'], ['Ponto Novo', 'Brasília'],
];
const invoices = [['Pago', 'success'], ['Enviado', 'info'], ['Vencido', 'danger'], ['Rascunho', 'warning']];
const owners = ['Lia Nunes', 'João Alves', 'Bia Torres'];
const field = (label, control) => `<label class="nexus-table-field"><span>${label}</span>${control}</label>`;
const select = (key, options) => `<select class="form-select" data-table-filter="${key}">${options.map(([value, label]) =>
  `<option value="${value}">${label}</option>`).join('')}</select>`;
function interactive(title, headers, rows, { search = '', filters = '' } = {}) {
  return `<div data-nexus-interactive-table>
    ${search ? `<div class="nexus-table-controls">
      ${field(search, '<input type="search" class="form-control" data-table-search>')}
      ${filters}
      ${field('Registros por página', '<select class="form-select" data-table-size><option>5</option><option>10</option><option>20</option></select>')}
      ${filters ? '<button class="btn btn-outline-secondary" type="button" data-table-clear>Limpar filtros</button>' : ''}
    </div>` : ''}
    ${table(title, headers, rows, { sorted: true })}
    ${search ? `<div class="nexus-table-footer">
      <p role="status" data-table-count class="mb-0"></p>
      <nav aria-label="Paginação de ${title}" data-table-pagination>
        <button class="btn btn-outline-secondary" type="button" data-table-move="-1">Anterior</button>
        <span data-table-pages></span>
        <button class="btn btn-outline-secondary" type="button" data-table-move="1">Próxima</button>
      </nav>
    </div>` : ''}
  </div>`;
}
const clientTable = example('AV-M143', 'G1/clientes', 'Tabela interativa com paginação',
  'Busque clientes, ordene pelas colunas e altere a quantidade de registros por página.',
  'busca ordenacao-por-cliente ordenacao-por-cidade ordenacao-por-projetos ordenacao-por-receita ordenacao-por-status ordenacao-por-atividade paginas-numeradas anterior proxima tamanho-da-pagina',
  interactive('Clientes do estúdio', [col('Cliente'), col('Cidade'), col('Projetos', 'number'), col('Receita', 'number'), col('Estado'), col('Última atividade', 'date')],
    clients.map(([name, city], index) => [name, city, (index * 7) % 13 + 1, amount(1800 + ((index * 7) % 13) * 920),
      index % 3 ? state('Ativo', 'success') : state('Em pausa', 'warning'), date('2026-12-' + String(index + 1).padStart(2, '0'))]),
    { search: 'Buscar clientes' }));
const fileTable = example('AV-M143', 'G2/arquivos', 'Tabela de arquivos', 'Ordene por nome, tipo, tamanho ou data de modificação.',
  'ordenar-por-nome ordenar-por-tipo ordenar-por-tamanho ordenar-por-modificacao',
  interactive('Arquivos de projeto', [col('Nome'), col('Tipo'), col('Tamanho', 'number'), col('Modificação', 'date')], [
    ['Relatório', 'PDF', { value: 1250, label: '1,25 MB' }, date('2026-12-09')],
    ['Cronograma', 'CSV', { value: 84, label: '84 KB' }, date('2026-11-28')],
    ['Identidade visual', 'PNG', { value: 760, label: '760 KB' }, date('2026-12-03')],
  ]));
const invoiceTable = example('AV-M144', 'G1/tabela', 'Tabela com filtros combináveis',
  'Combine estado, responsável, faixa de valor e texto. A tabela mostra quantos registros atendem à combinação.',
  'todos-os-estados pago enviado vencido rascunho responsavel faixa-de-valor pesquisa-textual tamanho-de-pagina ordenacao paginacao',
  interactive('Faturas do estúdio', [col('Fatura'), col('Cliente'), col('Responsável'), col('Estado da fatura'), col('Valor', 'number'), col('Vencimento', 'date')],
    clients.map(([name], index) => [`FT-${201 + index}`, name, owners[index % owners.length], state(...invoices[index % invoices.length]),
      amount(900 + index * 850), date('2026-12-' + String(index + 12))]), {
    search: 'Buscar faturas',
    filters: field('Estado da fatura', select('3', [['', 'Todos os estados'], ...invoices.map(([label]) => [label, label])])) +
      field('Responsável', select('2', [['', 'Todos os responsáveis'], ...owners.map(name => [name, name])])) +
      field('Faixa de valor', select('4', [['', 'Todos os valores'], ['0:2000', 'Até R$ 2.000'], ['2000:5000', 'Acima de R$ 2.000 até R$ 5.000'], ['5000:Infinity', 'Acima de R$ 5.000']])),
  }));

export const interactiveTableFamilies = [
  { id: 'tabelas-interativas-basicas', route: route + '/basicas', title: 'Tabela interativa básica',
    description: 'Explore busca, ordenação e paginação em tabelas de clientes e arquivos.', examples: [clientTable, fileTable] },
  { id: 'tabelas-filtros', route: route + '/filtros', title: 'Tabela com filtros avançados',
    description: 'Localize solicitações e experimente filtros combináveis numa tabela de faturas.', examples: [invoiceTable] },
].map(family => ({ ...family, modules: ['widgets'], layout: 'prototype-grid', wrapper: 'nexus-widgets' }));
