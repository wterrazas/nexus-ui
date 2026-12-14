import { columns, example } from './chart-examples.js';
import { btn, buttons, metric, table } from './dashboard-examples.js';
import { choose, grid, input } from './commerce-examples.js';
import { records } from './catalog-record-examples.js';

const list = (...args) => example('AV-M059', ...args);
const preview = (...args) => example('AV-M060', ...args);
const edit = (...args) => example('AV-M061', ...args);
const base = '/catalogo/paginas/faturas';
const label = name => `<p class="nexus-dashboard-status mb-0" role="status" data-invoice-feedback="${name}"></p>`;
const action = (text, name, extra = '') => btn(text, `data-invoice-action="${name}" ${extra}`);
const link = (name, path, filename) => `<a class="d-inline-block py-1" href="${base}/${path}" data-example-file="${filename}">${name}</a>`;
const clients = [
  ['Aurora', 'financeiro@aurora.example.invalid', 'Rua das Flores, 12', 'DEMO-AUR'],
  ['Horizonte', 'contato@horizonte.example.invalid', 'Praça Norte, 4', 'DEMO-HOR'],
  ['Estúdio Maré', 'contato@mare.example.invalid', 'Rua do Porto, 36', 'DEMO-MAR'],
  ['Alameda', 'financeiro@alameda.example.invalid', 'Avenida Central, 18', 'DEMO-ALA'],
  ['Farol', 'contato@farol.example.invalid', 'Rua do Sol, 8', 'DEMO-FAR'],
];
const makeInvoice = (id, client, project, stage, issue, term, price, paid = 0) => ({
  id, number: id, client, project, stage, issue, term, paid, currency: 'EUR', order: 'PED-' + id.slice(3),
  items: [{ description: 'Serviço de projeto', detail: 'Etapa demonstrativa', quantity: 1, price }],
  tax: 'Isenção', discountType: 'Sem desconto', discountValue: 0, bank: 'Conta do estúdio',
  online: false, reminders: [], notes: '', events: [],
});
const seed = [
  { ...makeInvoice('NX-1042','Aurora','Campanha Aurora','Enviada','2026-12-10',14,50000),
    items: [
      { description: 'Pesquisa de produto', detail: 'Entrevistas e síntese', quantity: 2, price: 15000 },
      { description: 'Oficina de projeto', detail: 'Planejamento e facilitação', quantity: 1, price: 20000 },
    ] },
  makeInvoice('NX-1041','Horizonte','Portal Horizonte','Visualizada','2026-12-08',14,43000),
  makeInvoice('NX-1040','Estúdio Maré','Identidade Maré','Paga','2026-12-05',14,36500,36500),
  makeInvoice('NX-1039','Alameda','Temporada Alameda','Vencida','2026-11-25',14,26000),
  makeInvoice('NX-1038','Farol','Lançamento Farol','Rascunho','2026-12-12',30,19500),
  makeInvoice('NX-1037','Aurora','Campanha Aurora','Paga','2026-12-03',14,32000,32000),
];
const draft = { ...makeInvoice('', 'Aurora', '', 'Rascunho', '2026-12-14', 14, 0),
  order: '', items: [], bank: 'Conta em EUR' };
const sources = {
  Projeto: { project: 'Portal Horizonte', client: 'Horizonte', order: 'PROJ-HOR-12',
    items: [{ description: 'Produção', detail: 'Entrega do projeto', quantity: 2, price: 18000 }] },
  Orçamento: { project: 'Campanha Aurora', client: 'Aurora', order: 'ORC-AUR-14',
    items: [{ description: 'Edição', detail: 'Orçamento aprovado no cenário', quantity: 2, price: 12000 },
      { description: 'Licença de uso', detail: 'Uso editorial', quantity: 1, price: 9000 }] },
};
const data = mode => `<script type="application/json" data-invoice-demo="${mode}">${JSON.stringify({ clients, seed, draft, sources })}</script>`;
const rowTemplate = `<template data-invoice-row-template><tr data-record-item><th scope="row"></th><td></td><td></td><td class="text-nowrap"></td><td class="text-nowrap"></td>
  <td><details class="nexus-dashboard-menu"><summary></summary><div class="nexus-record-actions">
    ${link('Abrir prévia', 'visualizar', 'previa-da-fatura')}${link('Editar fatura', 'editar', 'editar-fatura')}
    ${action('Baixar resumo', 'export-row')}</div></details></td></tr></template>`;
const listExamples = [
  list('G1/indicadores', 'Resumo da carteira de faturas', 'Consulte os saldos de faturas emitidas e os pagamentos da amostra.',
    'em-aberto pagas-no-periodo atrasos', data('list') + `<div data-invoice-metrics>${grid(metric('—', 'Em aberto'), metric('—', 'Pagas no período'), metric('—', 'Faturas em atraso'))}</div>`, 'full'),
  list('G2/recebimento', 'Série de valores recebidos', 'Compare três períodos de recebimentos de exemplo em euros.',
    'recebimentos-por-periodo', columns('Recebimentos em euros', ['Recebido'], [['Outubro', 520], ['Novembro', 630], ['Dezembro', 685]], { max: 800 }), 'full'),
  list('G3/lista', 'Lista de faturas', 'Combine busca, estado e cliente. Abra, edite ou baixe um resumo da fatura.',
    'todas rascunhos enviadas visualizadas pagas vencidas busca cliente acoes-por-registro',
    `<div data-invoice-list>${records(grid(input('Buscar faturas', 'type="search" data-record-search'),
      choose('Estado das faturas', ['Todas', 'Rascunho', 'Enviada', 'Visualizada', 'Paga', 'Vencida'], 'data-record-filter="state"'),
      choose('Cliente das faturas', ['Todos', ...clients.map(([name]) => name)], 'data-record-filter="client"')),
      table('Carteira de faturas', ['Fatura', 'Cliente', 'Estado', 'Vencimento', 'Total', 'Ações'], []), 'paged')}${rowTemplate}</div>`, 'full'),
  list('G4/clientes', 'Clientes com maior valor', 'Ranking de cinco clientes por valor total em EUR, incluindo rascunhos.',
    'cinco-posicoes', '<ol data-invoice-ranking></ol>'),
  list('G5/vencimentos', 'Vencimentos próximos', 'Veja os vencimentos em aberto nos 14 dias seguintes a 14/12/2026.',
    'faturas-dos-proximos-quatorze-dias', '<ul class="nexus-app-items" role="list" data-invoice-dues></ul>'),
  list('G6/recorrencia', 'Faturas recorrentes', 'Consulte duas recorrências da carteira fictícia.',
    'dois-casos-recorrentes', table('Recorrências da carteira', ['Cliente', 'Serviço', 'Periodicidade', 'Próxima emissão'], [
      ['Aurora', 'Acompanhamento de campanha', 'Mensal', '10/01/2027'],
      ['Estúdio Maré', 'Revisão de marca', 'Trimestral', '05/03/2027'],
    ]), 'full'),
];

const reminderFields = (context = '') => grid(...['Três dias antes', 'No vencimento', 'Sete dias depois'].map(name =>
  `<label><input class="form-check-input" type="checkbox" data-invoice-reminder="${name}" ${context}> ${name}</label>`));
const previewExamples = [
  preview('G1/registro', 'Registro de pagamento fictício', 'Informe um valor até o saldo em aberto para simular um pagamento.',
    'valor registrar-pagamento', data('preview') + `<p><strong data-invoice-number></strong> · <span data-invoice-client></span></p>
      <p data-invoice-balance></p><form data-invoice-payment>${input('Valor do pagamento fictício', 'id="invoice-payment-amount" type="number" min="0.01" step=".01" required')}
      <button class="btn btn-primary mt-2" type="submit">Registrar pagamento fictício</button></form>${label('payment')}`, 'full'),
  preview('G2/historico', 'Histórico da fatura', 'Confira a emissão, o envio e as ações registradas no cenário local.',
    'criacao envio eventos-posteriores', '<ul class="nexus-app-items" role="list" data-invoice-events></ul>'),
  preview('G3/link', 'Compartilhamento de fatura', 'Copie a URL e configure o estado fictício de pagamento online.',
    'copiar-link alternar-pagamento-online-simulado', buttons(action('Copiar link da fatura', 'copy'),
      action('Pagamento online simulado', 'online', 'aria-pressed="false"')) +
      '<div data-invoice-copy hidden>' + input('Link da fatura para copiar', 'readonly') + '</div>' + label('sharing')),
  preview('G4/lembretes', 'Lembretes de vencimento', 'Escolha quando os lembretes aconteceriam.',
    'tres-dias-antes no-vencimento sete-dias-depois', reminderFields() + label('reminders')),
  preview('G5/contexto', 'Projeto associado à fatura', 'Consulte o projeto e a situação da fatura selecionada.',
    'identidade-e-estado', '<p><strong data-invoice-project></strong><br><span data-invoice-state-label></span></p>' +
      '<div data-invoice-preview-items>' + table('Itens da fatura em prévia', ['Descrição', 'Quantidade', 'Tarifa', 'Subtotal'], []) + '</div>' +
      '<p class="mt-2" data-invoice-preview-adjustments></p>' +
      buttons(link('Voltar à lista de faturas', 'lista', 'lista-de-faturas'), link('Editar esta fatura', 'editar', 'editar-fatura')), 'full'),
];

const field = (text, name, attrs = '') => input(text, `name="${name}" form="invoice-edit" ${attrs}`);
const setting = (text, name, values) => choose(text, values, `name="${name}" form="invoice-edit"`);
const itemSuggestions = [['Produção',18000], ['Edição',12000], ['Licença de uso',9000], ['Deslocamento',3500]];
const clientFields = mode => data(mode) + setting('Cliente da fatura', 'client', clients.map(([name]) => name)) +
  '<dl class="nexus-sale-facts"><div><dt>E-mail</dt><dd dir="ltr" data-invoice-client-email></dd></div><div><dt>Endereço</dt><dd data-invoice-client-address></dd></div><div><dt>Identificação fictícia</dt><dd data-invoice-client-ref></dd></div></dl>';
const details = grid(field('Número da fatura', 'number', 'maxlength="32" required'),
  field('Data de emissão', 'issue', 'type="date" required'), field('Projeto da fatura', 'project', 'maxlength="80" required'),
  field('Número do pedido', 'order', 'maxlength="40"'), setting('Prazo de pagamento', 'term', ['À vista', '7 dias', '14 dias', '30 dias'])) +
  '<p data-invoice-due></p>';
const items = extras => `<ol class="nexus-app-items" role="list" data-invoice-items></ol>
  <template data-invoice-item-template><li><fieldset><legend class="h6" data-invoice-item-title></legend>
    ${grid(field('Descrição', 'line-description', 'maxlength="80" required data-invoice-item-field="description"'),
      field('Detalhe', 'line-detail', 'maxlength="100" data-invoice-item-field="detail"'),
      field('Quantidade', 'line-quantity', 'type="number" min="1" max="999" step="1" required data-invoice-item-field="quantity"'),
      field('Tarifa', 'line-price', 'type="number" min="0.01" max="999999" step=".01" required data-invoice-item-field="price"'))}
    ${buttons(action('Mover para cima', 'up'), action('Mover para baixo', 'down'), action('Duplicar item', 'duplicate-item'), action('Remover item', 'remove-item'))}
    <p class="mb-0" data-invoice-line-total></p></fieldset></li></template>
  ${buttons(action('Adicionar item', 'add-item'), ...extras)}
  ${grid(setting('Tipo de desconto', 'discountType', ['Sem desconto', 'Percentual', 'Valor fixo']),
    field('Valor do desconto', 'discountValue', 'type="number" min="0" step=".01"'))}${label('items')}`;
const taxes = grid(setting('Tratamento tributário', 'tax', ['Alíquota padrão', 'Isenção', 'Inversão tributária']),
  setting('Moeda da fatura', 'currency', ['EUR', 'NOK', 'SEK'])) +
  '<dl class="nexus-sale-facts"><div><dt>Subtotal</dt><dd data-invoice-subtotal></dd></div><div><dt>Desconto</dt><dd data-invoice-discount></dd></div><div><dt>Tributo fictício</dt><dd data-invoice-tax></dd></div><div><dt>Total</dt><dd data-invoice-total></dd></div></dl>';
const paymentOptions = accounts => grid(setting('Conta bancária fictícia', 'bank', accounts),
  '<label><input class="form-check-input" type="checkbox" name="online" form="invoice-edit"> Habilitar pagamento online simulado</label>');
const terms = creating => `<label class="nexus-dashboard-field"><span>Notas da fatura</span>
  <textarea class="form-control" name="notes" form="invoice-edit" rows="4" maxlength="600"></textarea></label>
  ${buttons(action('Inserir juros', 'note', 'data-note="Juros de exemplo: 1% ao mês após o vencimento."'),
    action('Inserir agradecimento', 'note', 'data-note="Agradecemos a parceria."'),
    action('Inserir prazo', 'note', 'data-note="Observe a data de vencimento indicada na fatura."'))}
  <form id="invoice-edit" class="nexus-record-actions" novalidate><button class="btn btn-primary" type="submit">${creating ? 'Criar fatura fictícia' : 'Salvar fatura'}</button>
    ${creating ? '' : action('Duplicar fatura fictícia', 'duplicate-invoice') + action('Excluir fatura fictícia', 'delete-invoice')}</form>
  ${creating ? '' : `<dialog class="nexus-record-dialog" aria-labelledby="invoice-delete-heading"><h3 id="invoice-delete-heading">Excluir esta fatura fictícia?</h3>
    <p>Confirme a remoção do registro nesta sessão.</p><form method="dialog" class="nexus-record-actions">
    <button class="btn btn-outline-secondary" value="cancel" autofocus>Cancelar</button><button class="btn btn-primary" value="confirm">Confirmar exclusão</button></form></dialog>`}
  ${label('edit')}${buttons(link('Voltar à lista de faturas', 'lista', 'lista-de-faturas'), link('Abrir a prévia da fatura', 'visualizar', 'previa-da-fatura'))}`;

const editExamples = [
  edit('G1/cliente', 'Seleção do cliente fictício', 'Escolha uma empresa de exemplo e confira os dados associados.',
    'clientes-de-exemplo-e-dados-associados', clientFields('edit'), 'full'),
  edit('G2/detalhes', 'Edição de dados da fatura', 'Defina o número, a emissão, o projeto, o pedido e o prazo de pagamento.',
    'numero emissao projeto pedido prazo-de-pagamento', details, 'full'),
  edit('G3/itens', 'Edição de itens e desconto', 'Edite as linhas, altere a ordem e simule um desconto.',
    'reordenar descricao detalhe quantidade tarifa duplicar remover tipo-de-desconto', items([]), 'full'),
  edit('G4/tributos', 'Tributos e moeda', 'Escolha um tratamento tributário fictício e a moeda dos valores.',
    'aliquota-padrao isencao inversao-tributaria eur nok sek', taxes),
  edit('G5/pagamento', 'Pagamento e lembretes simulados', 'Selecione uma conta fictícia e configure as opções de pagamento e lembretes.',
    'contas-bancarias pagamento-online lembrete-antes no-vencimento apos-o-vencimento',
    paymentOptions(['Conta do estúdio', 'Conta de projetos', 'Conta em EUR', 'Conta em NOK']) +
    '<fieldset class="mt-3"><legend class="h6">Lembretes simulados</legend>' + reminderFields('form="invoice-edit"') + '</fieldset>'),
  edit('G6/termos', 'Notas e ações na edição', 'Registre condições de exemplo, salve, duplique ou exclua esta fatura fictícia.',
    'nota-livre juros agradecimento prazo duplicar excluir-fatura-ficticia', terms(false), 'full'),
];

const create = (...args) => example('AV-M062', ...args);
const createExamples = [
  create('G1/origem', 'Escolha da origem da fatura', 'Escolha uma origem e aplique os dados para preencher o formulário.',
    'projeto duplicacao orcamento em-branco', `<div data-invoice-origin-controls>${grid(choose('Origem da fatura',
      ['Em branco', 'Projeto', 'Duplicação', 'Orçamento'], 'data-invoice-origin'),
      choose('Fatura que será duplicada', ['Selecione'], 'data-invoice-copy-source'))}
    ${buttons(action('Aplicar origem da fatura', 'apply-origin'))}${label('origin')}</div>`, 'full'),
  create('G2/cliente', 'Seleção do cliente fictício', 'Confira os dados do cliente antes de montar a fatura.',
    'clientes-de-exemplo-e-dados-associados', clientFields('new'), 'full'),
  create('G3/detalhes', 'Dados iniciais da fatura', 'Defina os dados que identificam a fatura fictícia.',
    'numero emissao projeto pedido prazo-de-pagamento', details, 'full'),
  create('G4/itens', 'Montagem dos itens da fatura', 'Adicione uma linha em branco ou um serviço de exemplo. Ajuste a ordem e o desconto.',
    'linha-editavel adicionar reordenar remover producao edicao licenca-de-uso deslocamento desconto-percentual desconto-fixo',
    items(itemSuggestions.map(([name, cents]) => action('Adicionar ' + name, 'suggest-item', `data-description="${name}" data-price="${cents}"`))), 'full'),
  create('G5/tributos', 'Tributos e moeda', 'Escolha a moeda e confira o total com o tratamento tributário de exemplo.',
    'aliquota-padrao isencao inversao-tributaria eur nok sek', taxes),
  create('G6/pagamento', 'Configurar forma de pagamento', 'Escolha a conta fictícia e a opção de pagamento online.',
    'conta-em-eur conta-em-nok pagamento-online-simulado', paymentOptions(['Conta em EUR', 'Conta em NOK'])),
  create('G7/termos', 'Notas e termos de formulário', 'Complete as notas e crie a fatura fictícia quando estiver pronta.',
    'nota-livre juros agradecimento prazo', terms(true), 'full'),
];

export const invoiceFamilies = [
  { id: 'lista-de-faturas', route: base + '/lista', title: 'Lista de faturas', description: 'Acompanhe a carteira, os vencimentos e os recebimentos fictícios.', examples: listExamples },
  { id: 'previa-da-fatura', route: base + '/visualizar', title: 'Prévia da fatura', description: 'Consulte uma fatura fictícia e simule pagamento, compartilhamento e lembretes.', examples: previewExamples },
  { id: 'editar-fatura', route: base + '/editar', title: 'Editar fatura', description: 'Edite o cliente, as linhas e as condições de uma fatura fictícia.', examples: editExamples },
  { id: 'nova-fatura', route: base + '/nova', title: 'Nova fatura', description: 'Crie um rascunho por projeto, duplicação, orçamento ou em branco.', examples: createExamples },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] }));
