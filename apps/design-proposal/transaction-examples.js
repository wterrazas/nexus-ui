import { columns, example } from './chart-examples.js';
import { btn, buttons, metric, money, sections, table } from './dashboard-examples.js';
import { choose, grid, input } from './commerce-examples.js';
import { open, records } from './catalog-record-examples.js';

const base = '/catalogo/relatorios/comercio';
const transaction = (...args) => example('AV-M014', ...args);
const detail = (...args) => example('AV-M015', ...args);
const seller = (...args) => example('AV-M016', ...args);
const wide = 'full';
const result = '<p class="nexus-dashboard-status mb-0" role="status" data-sale-status></p>';
const stateTone = { Pagas: 'success', Pendentes: 'warning', Reembolsadas: 'info', Falhas: 'danger', 'Em disputa': 'warning',
  Ativas: 'success', Suspensas: 'secondary' };
const badge = state => `<span class="nexus-prototype-state" data-state="${stateTone[state]}">${state}</span>`;
const menu = (name, kind = 'Detalhes') => `<details class="nexus-dashboard-menu"><summary>Ações de ${name}</summary>${buttons(open(name, kind))}</details>`;
const definitions = pairs => `<dl class="nexus-sale-facts">${pairs.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
const periods = ['Sete dias', 'Trinta dias', 'Noventa dias'];
const periodChart = (title, periodLabel, labels, datasets) => sections(datasets.map((rows, index) => [
  periods[index], columns(title + ' · ' + periods[index], labels, rows, {
    max: Math.ceil(Math.max(...rows.flatMap(([, ...values]) => values)) / 20) * 20,
  }),
]), periodLabel);
const transactions = [
  ['TX-701', 'Aurora', 'Pagas', 'Cartão', 'Loja', 390, '2026-12-13'],
  ['TX-702', 'Estúdio Maré', 'Pendentes', 'Pix', 'Loja', 520, '2026-12-12'],
  ['TX-703', 'Vértice', 'Reembolsadas', 'Cartão', 'Marketplace', 168, '2026-12-11'],
  ['TX-704', 'Farol', 'Falhas', 'Cartão', 'Loja', 216, '2026-12-10'],
  ['TX-705', 'Alameda', 'Em disputa', 'Cartão', 'Marketplace', 780, '2026-12-09'],
  ['TX-706', 'Pátio Norte', 'Pagas', 'Pix', 'Marketplace', 630, '2026-12-08'],
  ['TX-707', 'Horizonte', 'Pendentes', 'Boleto', 'Assistido', 950, '2026-12-07'],
  ['TX-708', 'Ponto Sul', 'Pagas', 'Pix', 'Assistido', 145, '2026-12-06'],
];
const displayDate = iso => iso.split('-').reverse().join('/');
const txControls = grid(input('Buscar transações', 'type="search" data-record-search'),
  choose('Situação do pagamento', ['Todas', 'Pagas', 'Pendentes', 'Reembolsadas', 'Falhas', 'Em disputa'], 'data-record-filter="state"'),
  choose('Meio de pagamento', ['Todos', 'Cartão', 'Pix', 'Boleto'], 'data-record-filter="method"'),
  choose('Canal de venda', ['Todos', 'Loja', 'Marketplace', 'Assistido'], 'data-record-filter="channel"'),
  choose('Ordenar transações', ['Mais recentes', 'Maior valor'], 'data-record-sort')) +
  buttons(btn('Exportar transações em CSV', 'data-record-export="transacoes-nexus.csv"'));
const txTable = table('Transações do período', ['Transação', 'Cliente', 'Situação', 'Meio', 'Canal', 'Valor', 'Data', 'Ações'],
  transactions.map(([id, name, state, method, channel, amount, date]) => ({
    attrs: `data-record-item data-name="${id}" data-find="${id} ${name}" data-state="${state}" data-method="${method}"
      data-channel="${channel}" data-sort-0="-${date.replaceAll('-', '')}" data-sort-1="-${amount}"
      data-detail="${name} · ${method} · ${channel} · ${money(amount)} · ${displayDate(date)}"`,
    cells: [id, name, badge(state), method, channel, money(amount), displayDate(date), menu(id)],
  })));
const transactionExamples = [
  transaction('G1/receita', 'Receita dos últimos trinta dias', 'Receita recebida no intervalo demonstrativo.', 'valor-e-variacao',
    metric(money(84520), 'Receita recebida', '+8,4% ante o período anterior')),
  transaction('G2/transacoes', 'Volume de transações', 'Quantidade de operações no período.', 'total-e-variacao', metric('214', 'Transações', '+16 ante o período anterior')),
  transaction('G3/valor-medio', 'Valor médio por pedido', 'Valor médio por operação no período.', 'valor-e-variacao', metric(money(395), 'Por pedido', '+2%')),
  transaction('G4/reembolsos', 'Indicador de reembolsos', 'Reembolsos registrados no período demonstrativo.', 'total-e-percentual', metric('6', 'Reembolsos', '2,8% das transações')),
  transaction('G5/repasse', 'Repasse pendente', 'Saldo com previsão de repasse.', 'valor-e-previsao', metric(money(7040), 'A repassar', 'Previsão em 16/12/2026')),
  transaction('G6/volume', 'Gráfico de volume transacional', 'Compare pagamentos, reembolsos e tarifas ao longo do tempo.',
    'sete-dias trinta-dias noventa-dias pagos reembolsos tarifas', periodChart('Volume transacional', 'Período das transações',
      ['Pagos', 'Reembolsos', 'Tarifas'], [
        [['Seg', 18, 1, 3], ['Qua', 25, 2, 3], ['Sex', 30, 2, 4]],
        [['Sem. 1', 52, 3, 7], ['Sem. 2', 68, 4, 9], ['Sem. 3', 47, 5, 6], ['Sem. 4', 74, 3, 9]],
        [['Out', 160, 9, 23], ['Nov', 189, 14, 28], ['Dez', 214, 15, 30]],
      ]), wide),
  transaction('G7/lista', 'Tabela de transações com filtros', 'Combine situação, meio e canal. O CSV inclui todos os resultados filtrados.',
    'exportar-csv busca todas pagas pendentes reembolsadas falhas em-disputa meio-de-pagamento canal ordenacao', records(txControls, txTable, 'paged'), wide),
];
const copyFallback = '<label class="nexus-dashboard-field" data-sale-copy-fallback hidden>Texto para copiar <input class="form-control" readonly></label>';
const paymentDetail = `<div data-sale-example>
  ${definitions([['Identificador', 'TX-701'], ['Situação', '<span data-sale-payment-state>Paga</span>'], ['Valor', money(390)], ['Meio', 'Cartão']])}
  ${buttons(btn('Copiar identificador', 'data-sale-copy="TX-701"'),
    btn('Reenviar recibo', 'data-sale-action="Reenvio de recibo simulado para TX-701."'),
    btn('Baixar fatura', 'data-sale-invoice'), btn('Simular reembolso', 'data-sale-refund'))}${copyFallback}${result}
  <dialog class="nexus-record-dialog" aria-label="Confirmar reembolso fictício" data-sale-confirm>
    <h3>Confirmar reembolso de TX-701?</h3><p>O estado muda apenas nesta demonstração.</p>
    <form method="dialog" class="nexus-record-actions">
      <button class="btn btn-outline-secondary" value="cancel" autofocus>Cancelar</button>
      <button class="btn btn-primary" value="confirm">Confirmar reembolso</button>
    </form>
  </dialog>
</div>`;
const eventRows = [
  ['Pagamento autorizado', 'Pagamento', '13/12 · 09:20', 'Cartão autorizado na demonstração.'],
  ['Repasse programado', 'Repasse', '13/12 · 09:21', 'Previsão para 16/12/2026.'],
  ['Notificação entregue', 'Webhooks', '13/12 · 09:22', 'Evento fictício sinalizado como entregue.'],
  ['Nota da equipe', 'Notas', '13/12 · 10:03', 'Pedido conferido pela equipe de operação.'],
];
const history = records(grid(input('Buscar eventos', 'type="search" data-record-search'),
  choose('Categoria do histórico', ['Todos', 'Pagamento', 'Repasse', 'Webhooks', 'Notas'], 'data-record-filter="group"')),
  table('Eventos de TX-701', ['Evento', 'Categoria', 'Horário', 'Detalhes'], eventRows.map(([name, group, time, description]) => ({
    attrs: `data-record-item data-name="${name}" data-find="${name} ${description}" data-group="${group}" data-state="${group}" data-detail="${description}"`,
    cells: [name, group, time, open(name)],
  }))), 'paged');
const addresses = [['Cobrança', 'Rua Exemplo, 40 · São Paulo · SP'], ['Entrega', 'Alameda Demonstração, 15 · São Paulo · SP']];
const detailExamples = [
  detail('G1/pagamento', 'Detalhes e ações do pagamento fictício', 'Consulte TX-701 e experimente as ações locais.',
    'copiar-id reenviar-recibo baixar-fatura reembolsar-em-demonstracao', paymentDetail, wide),
  detail('G2/pedido', 'Itens e total do pedido', 'Composição dos itens e total pago.', 'resumo-do-pedido',
    table('Pedido TX-701', ['Item', 'Quantidade', 'Subtotal'], [['Bolsa Aurora', 2, money(298)], ['Estojo Verde', 1, money(55)],
      ['Envio e tributos', '—', money(37)], ['Total do pedido', '—', money(390)]])),
  detail('G3/distribuicao', 'Distribuição do valor', 'O valor pago é dividido entre repasse, tarifa e tributos.',
    'composicao-financeira-da-transacao', definitions([['Valor bruto', money(390)], ['Tarifa', money(14)], ['Tributos', money(18)], ['Repasse líquido', money(358)]])),
  detail('G4/historico', 'Histórico da transação', 'Consulte eventos e notas de TX-701 por categoria.',
    'eventos notas todos pagamento repasse webhooks detalhar-evento', history, wide),
  detail('G5/cliente', 'Identidade e contexto financeiro', 'Aurora · volumes de compra nos três últimos meses.',
    'cliente-e-serie-resumida', metric('Aurora', 'Cliente fictício') + columns('Compras de Aurora', ['Valor (R$)'],
      [['Out', 210], ['Nov', 305], ['Dez', 390]], { max: 400 })),
  detail('G6/cartao', 'Meio de pagamento mascarado', 'Cartão de demonstração com dados mascarados.',
    'cartao-ficticio', definitions([['Bandeira', 'Visa'], ['Cartão', '•••• 0421'], ['Validade fictícia', '08/29']])),
  detail('G7/risco', 'Avaliação de risco', 'Sinais exibidos em uma avaliação demonstrativa.',
    'estado-e-sinais-da-avaliacao', definitions([['Resultado', 'Baixo risco'], ['Valor', 'Compatível com o perfil'], ['Cobrança', 'Endereço conferido']])),
  detail('G8/endereco', 'Endereços da transação', 'Copie o endereço fictício de cobrança ou de entrega.',
    'cobranca entrega copiar-endereco-ficticio', `<div data-sale-example>${addresses.map(([label, value]) =>
      `<div class="nexus-sale-address"><strong>${label}</strong><p>${value}</p>${btn('Copiar endereço de ' + label.toLowerCase(), `data-sale-copy="${value}"`)}</div>`).join('')}${copyFallback}${result}</div>`),
];
const shops = [
  ['Aurora Studio', 'Brasil', 'Ativas', 28600, 4.9, 84], ['Casa Maré', 'Portugal', 'Ativas', 24200, 4.8, 71],
  ['Pátio Norte', 'Brasil', 'Ativas', 18700, 4.7, 65], ['Farol Loja', 'Canadá', 'Ativas', 15800, 4.5, 49],
  ['Vértice Lab', 'Portugal', 'Ativas', 11900, 4.4, 37], ['Ponte Criativa', 'Brasil', 'Pendentes', 0, 0, 0],
  ['Alameda Design', 'Canadá', 'Suspensas', 4200, 3.8, 12], ['Casa Tejo', 'Portugal', 'Pendentes', 0, 0, 0],
];
const decimal = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const sellerControls = grid(input('Buscar lojas', 'type="search" data-record-search'),
  choose('Situação da loja', ['Todas', 'Ativas', 'Pendentes', 'Suspensas'], 'data-record-filter="state"'),
  choose('País da loja', ['Todos', 'Brasil', 'Portugal', 'Canadá'], 'data-record-filter="country"'),
  choose('Ordenar lojas', ['Receita', 'Nota', 'Pedidos', 'Nome'], 'data-record-sort'));
const sellerTable = table('Diretório de lojas', ['Loja', 'País', 'Situação', 'Receita', 'Nota', 'Pedidos', 'Ações'],
  shops.map(([name, country, state, revenue, rating, orders]) => ({
    attrs: `data-record-item data-name="${name}" data-find="${name} ${country}" data-state="${state}" data-country="${country}"
      data-sort-0="-${revenue}" data-sort-1="-${rating}" data-sort-2="-${orders}" data-sort-3="${name}"
      data-detail="${country} · ${money(revenue)} · ${orders} pedidos"`,
    cells: [name, country, badge(state), money(revenue), rating ? decimal.format(rating) : '—', orders, menu(name)],
  })));
const sellerExamples = [
  seller('G1/receita', 'Receita das lojas', 'Compare a receita agregada das lojas por período.',
    'sete-dias trinta-dias noventa-dias', periodChart('Receita das lojas', 'Período das lojas', ['Receita (R$ mil)'], [
      [['Seg', 9], ['Qua', 15], ['Sex', 16]], [['Sem. 1', 19], ['Sem. 2', 22], ['Sem. 3', 26], ['Sem. 4', 32]],
      [['Out', 81], ['Nov', 92], ['Dez', 99]],
    ]), wide),
  seller('G2/ativos', 'Lojas ativas', 'Cinco lojas com operação ativa na demonstração.', 'indicador-e-grupo-de-pessoas',
    metric('5', 'Lojas ativas') + `<ul class="nexus-record-team" role="list">${shops.slice(0, 5).map(([name]) =>
      `<li><span aria-hidden="true">${name.split(' ').map(word => word[0]).join('')}</span><strong>${name}</strong></li>`).join('')}</ul>`),
  seller('G3/avaliacao', 'Avaliação média', 'Média das avaliações das cinco lojas ativas.', 'pontuacao-em-estrelas',
    metric('4,7 de 5', 'Avaliação média') + '<p class="nexus-sale-stars" aria-hidden="true">★★★★★</p>'),
  seller('G4/pendentes', 'Registros aguardando revisão', 'Inscrições na fila de revisão demonstrativa.',
    'indicador-de-volume', metric('3', 'Inscrições pendentes')),
  seller('G5/ranking', 'Ranking de lojas', 'As cinco primeiras posições em receita.', 'cinco-posicoes-com-identificacao',
    table('Ranking por receita', ['Posição', 'Loja', 'Receita'], shops.slice(0, 5).map(([name, , , amount], i) => [i + 1, name, money(amount)]))),
  seller('G6/inscricoes', 'Fila de inscrições fictícias', 'Registre uma decisão de revisão para cada candidatura.',
    'tres-candidatos rejeitar aprovar', `<div data-sale-example>${table('Fila de inscrições', ['Candidatura', 'Situação', 'Decisão'],
      ['Ponte Criativa', 'Casa Tejo', 'Estúdio Ria'].map(name => ({
        attrs: `data-sale-applicant="${name}"`,
        cells: [name, '<span data-sale-applicant-state>Pendente</span>',
          buttons(btn('Aprovar ' + name, 'data-sale-decision="Aprovada"'), btn('Rejeitar ' + name, 'data-sale-decision="Rejeitada"'))],
      })))}${result}</div>`, wide),
  seller('G7/lista', 'Tabela de lojas', 'Combine busca, situação e país. Ordene pelos indicadores ou pelo nome.',
    'busca todas ativas pendentes suspensas pais ordenar-por-receita ordenar-por-nota ordenar-por-pedidos ordenar-por-nome menu-por-linha paginacao',
    records(sellerControls, sellerTable, 'paged'), wide),
];

export const transactionFamilies = [
  { id: 'transacoes', title: 'Transações', description: 'Acompanhe o volume financeiro e consulte operações por situação, meio e canal.', examples: transactionExamples },
  { id: 'detalhe-da-transacao', title: 'Detalhe da transação', description: 'Consulte o pedido, o pagamento e o histórico da operação fictícia.', examples: detailExamples },
  { id: 'vendedores', title: 'Vendedores', description: 'Acompanhe a receita das lojas, o ranking e a fila de inscrições.', examples: sellerExamples },
].map(family => ({ ...family, route: base + '/' + family.id, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] }));
