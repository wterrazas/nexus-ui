import { columns, example } from './chart-examples.js';
import { btn, buttons, metric, money, progress, sections, table } from './dashboard-examples.js';
import { choose, grid, input } from './commerce-examples.js';
import { records } from './catalog-record-examples.js';

const seller = (...args) => example('AV-M017', ...args);
const review = (...args) => example('AV-M018', ...args);
const mail = (...args) => example('AV-M020', ...args);
const wide = 'full';
const result = '<p class="nexus-dashboard-status mb-0" role="status" data-seller-status></p>';
const list = entries => `<ul class="nexus-dashboard-records">${entries.map(text => `<li>${text}</li>`).join('')}</ul>`;
const action = (label, message) => btn(label, `data-seller-action="${message}"`);
const local = content => `<div data-seller-local>${content}${result}</div>`;
const dates = [['06/12', 14], ['09/12', 21], ['13/12', 26]];
const stockRows = [
  ['Bolsa Aurora', 44, 149, 12, 'Ativos'], ['Caderno Maré', 19, 42, 2, 'Ativos|Estoque baixo'],
  ['Carteira Norte', 8, 96, 0, 'Rascunhos'], ['Estojo Verde', 13, 55, 8, 'Ativos'],
];
const sellerProducts = records(grid(input('Buscar produtos da loja', 'type="search" data-record-search'),
  choose('Estado dos produtos da loja', ['Todos', 'Ativos', 'Estoque baixo', 'Rascunhos'], 'data-record-filter="state"'),
  choose('Ordenar produtos da loja', ['Vendas', 'Preço', 'Nome'], 'data-record-sort')),
  table('Produtos da loja Aurora', ['Produto', 'Vendas', 'Preço', 'Estoque', 'Situação', 'Ações'],
    stockRows.map(([name, sales, price, stock, state]) => ({
      attrs: `data-record-item data-name="${name}" data-find="${name}" data-state="${state}" data-stock-qty="${stock}"
        data-sort-0="-${sales}" data-sort-1="${price}" data-sort-2="${name}"`,
      cells: [name, sales, money(price), `<span data-seller-stock>${stock}</span>`, `<span data-seller-product-state>${state.replace('|', ' · ')}</span>`,
        buttons(btn('Ocultar ' + name, 'data-seller-hide'), btn('Repor ' + name, 'data-seller-restock'))],
    }))), 'paged');
const sellerExamples = [
  seller('G1/perfil', 'Perfil da loja', 'Identidade e situação operacional da loja fictícia.',
    'identidade-resumo-e-acao-de-suspensao-ficticia', local(metric('Aurora Studio', 'Loja de acessórios · Brasil') +
      '<p data-seller-store-state>Ativa</p>' + buttons(btn('Simular suspensão', 'data-seller-suspend')))),
  seller('G2/receita', 'Receita da loja', 'Receita do último mês.', 'valor-e-variacao', metric(money(28600), 'Receita', '+8%')),
  seller('G3/pedidos', 'Pedidos da loja', 'Volume no último mês.', 'total-e-variacao', metric('84', 'Pedidos', '+12 pedidos')),
  seller('G4/valor', 'Valor médio por pedido', 'Receita média por pedido no último mês.', 'valor-e-variacao', metric(money(340), 'Por pedido', '+3%')),
  seller('G5/devolucoes', 'Taxa de devolução', 'Parcela de pedidos devolvidos.', 'percentual-e-variacao', metric('2,4%', 'Pedidos devolvidos', '−0,5 p.p.')),
  seller('G6/vendas', 'Vendas por período', 'Compare as vendas nos três intervalos.', 'sete-dias trinta-dias doze-meses',
    sections([['Sete dias', dates], ['Trinta dias', [['Sem. 1', 17], ['Sem. 2', 20], ['Sem. 3', 21], ['Sem. 4', 26]]],
      ['Doze meses', [['1º tri', 146], ['2º tri', 171], ['3º tri', 214], ['4º tri', 245]]]].map(([label, rows], i) =>
      [label, columns('Vendas · ' + label, ['Pedidos'], rows, { max: i === 2 ? 260 : 40 })]), 'Período das vendas'), wide),
  seller('G7/repasse', 'Histórico de repasses', 'Consulte os valores e simule um adiantamento.',
    'acao-de-repasse-ficticio', local(table('Repasses da Aurora', ['Data', 'Valor', 'Situação'], [
      ['03/12', money(3700), 'Pago'], ['10/12', money(4100), 'Pago'], ['17/12', money(2800), 'Previsto'],
    ]) + buttons(action('Simular repasse', 'Solicitação fictícia de repasse registrada.')))),
  seller('G8/produtos', 'Produtos da loja', 'Filtre, ordene, oculte ou reponha itens na demonstração.',
    'ordenacao-por-vendas-preco-e-nome todos ativos estoque-baixo rascunhos ocultar repor-estoque', sellerProducts, wide),
  seller('G9/avaliacoes', 'Avaliações da loja', 'Leia os comentários e registre uma resposta local.',
    'comentarios-com-resposta-ficticia', local(list(['Lia · Excelente acabamento.', 'João · A entrega foi rápida.']) +
      '<form data-seller-message="Resposta fictícia registrada."><label class="nexus-dashboard-field">Resposta da loja<textarea class="form-control" name="message" required maxlength="300"></textarea></label><button class="btn btn-primary mt-2">Registrar resposta</button></form>')),
  seller('G10/atividade', 'Atividade e notas internas', 'Alterne a categoria e registre notas nesta sessão.',
    'tudo eventos notas adicionar-nota', `<div data-seller-activity>${choose('Tipo de atividade', ['Tudo', 'Eventos', 'Notas'], 'data-seller-activity-filter')}
      <ul class="nexus-dashboard-records"><li data-activity="Eventos">Repasse de dezembro processado.</li><li data-activity="Notas">Conferir inventário na sexta.</li></ul>
      <form><label class="nexus-dashboard-field">Nova nota<input class="form-control" name="message" required maxlength="180"></label><button class="btn btn-primary mt-2">Adicionar nota</button></form>${result}</div>`),
  seller('G11/contato', 'Identificação e contato', 'Dados fictícios para conferir a ação de cópia.',
    'copiar-identificacao-fiscal-de-exemplo copiar-e-mail-de-exemplo', `<div data-sale-example><p>ID fiscal de exemplo · NX-FISCAL-042</p><p>aurora@example.invalid</p>
      ${buttons(btn('Copiar identificação fiscal', 'data-sale-copy="NX-FISCAL-042"'), btn('Copiar e-mail', 'data-sale-copy="aurora@example.invalid"'))}
      <label class="nexus-dashboard-field" data-sale-copy-fallback hidden>Texto para copiar <input class="form-control" readonly></label>
      <p role="status" data-sale-status></p></div>`),
  seller('G12/verificacao', 'Estado da verificação da loja', 'Documentação complementar aguardando conferência.',
    'enviar-lembrete-ficticio', local(metric('Pendente', 'Confirmação de endereço') + buttons(action('Simular lembrete de verificação', 'Lembrete de verificação simulado.')))),
  seller('G13/comissao', 'Comissão da loja', 'Resumo de comissão da operação fictícia.', 'resumo-de-comissao', metric('8%', 'Comissão base', 'Repasse semanal')),
  seller('G14/saude', 'Saúde da conta da loja', 'Indicadores operacionais da carteira.', 'indicadores-de-condicao-operacional',
    grid(progress('Entregas no prazo · 96%', 96), progress('Respostas às avaliações · 78%', 78))),
];

const reviews = [
  ['R-44', 'Bolsa Aurora', 5, 13, 'Publicadas|Com fotos', 'Bom acabamento e ótimo espaço.'],
  ['R-43', 'Caderno Maré', 4, 8, 'Publicadas|Sem resposta', 'Gostei do papel.'],
  ['R-42', 'Estojo Verde', 2, 15, 'Sinalizadas|Sem resposta', 'O zíper chegou travado.'],
  ['R-41', 'Carteira Norte', 1, 6, 'Ocultas', 'Recebi outra cor.'],
  ['R-40', 'Bolsa Aurora', 3, 9, 'Publicadas|Com fotos', 'O envio atrasou um dia.'],
  ['R-39', 'Caderno Maré', 5, 10, 'Publicadas|Sem resposta', 'Voltaria a comprar.'],
];
const reviewTable = records(grid(input('Buscar avaliações', 'type="search" data-record-search'),
  choose('Nota das avaliações', ['Todas', '5', '4', '3', '2', '1'], 'data-record-filter="rating"'),
  choose('Estado das avaliações', ['Todas', 'Sem resposta', 'Sinalizadas', 'Publicadas', 'Ocultas', 'Com fotos'], 'data-record-filter="state"'),
  choose('Ordenar avaliações', ['Mais recentes', 'Menor nota', 'Mais úteis'], 'data-record-sort')) +
  '<label><input class="form-check-input" type="checkbox" data-review-all> Selecionar nesta página</label>',
  table('Avaliações do catálogo', ['Código', 'Produto', 'Nota', 'Situação', 'Comentário', 'Seleção'], reviews.map(([id, name, grade, useful, state, comment], i) => ({
    attrs: `data-record-item data-name="${id}" data-find="${id} ${name} ${comment}" data-rating="${grade}" data-state="${state}"
      data-sort-0="${i}" data-sort-1="${grade}" data-sort-2="-${useful}"`,
    cells: [id, name, grade, state.replace('|', ' · '), comment, `<label><input class="form-check-input" type="checkbox" data-review-pick> Selecionar ${id}</label>`],
  }))), 'paged');
const responseTemplates = [
  ['Agradecimento', 'Agradecemos sua avaliação e esperamos receber você novamente.'],
  ['Atraso de entrega', 'Agradecemos o aviso. Vamos conferir o prazo registrado no pedido.'],
  ['Produto divergente', 'Agradecemos o relato. Vamos revisar os dados do item com a equipe.'],
];
const reviewExamples = [
  review('G1/nota', 'Nota média das avaliações', 'Média das avaliações do período.', 'nota-e-variacao', metric('4,6 de 5', 'Nota média', '+0,2 ponto')),
  review('G2/volume', 'Volume de avaliações no período', 'Avaliações dos últimos 30 dias.', 'trinta-dias-e-variacao', metric('118', 'Avaliações', '+16 no período')),
  review('G3/respostas', 'Avaliações sem resposta', 'Parcela pendente e meta de atendimento.', 'percentual-e-meta', metric('21%', 'Sem resposta', 'Meta abaixo de 15%')),
  review('G4/moderacao', 'Avaliações em moderação', 'A fila demonstrativa requer revisão.', 'contagem-e-alerta', metric('3', 'Aguardando decisão')),
  review('G5/estrelas', 'Distribuição filtrável por estrelas', 'Selecione uma nota para filtrar a lista de avaliações.',
    'cinco-estrelas quatro-estrelas tres-estrelas duas-estrelas uma-estrela', buttons(...[[5, 64], [4, 28], [3, 12], [2, 9], [1, 5]].map(([grade, count]) =>
      btn(grade + (grade === 1 ? ' estrela' : ' estrelas') + ' · ' + count, `data-review-rating="${grade}" aria-pressed="false"`)))),
  review('G6/serie', 'Evolução da avaliação média', 'Média por semana no período.', 'media-por-semana',
    columns('Média semanal', ['Nota'], [['Sem. 1', 4.2], ['Sem. 2', 4.4], ['Sem. 3', 4.5], ['Sem. 4', 4.6]], { max: 5 })),
  review('G7/sentimento', 'Sentimento por assunto', 'Compare menções totais e negativas.', 'por-mencoes mais-negativos', sections([
    ['Por menções', table('Assuntos por menções', ['Assunto', 'Menções', 'Negativas'], [['Acabamento', 44, 3], ['Entrega', 35, 14], ['Embalagem', 22, 5]])],
    ['Mais negativos', table('Assuntos negativos', ['Assunto', 'Negativas'], [['Entrega', 14], ['Embalagem', 5], ['Acabamento', 3]])],
  ], 'Ordenação de sentimento')),
  review('G8/tabela', 'Lista de avaliações', 'Combine busca, nota e estado e selecione os resultados da página.',
    'busca nota mais-recentes menor-nota mais-uteis todas sem-resposta sinalizadas publicadas ocultas com-fotos selecao-coletiva', reviewTable, wide),
  review('G9/fila', 'Fila fictícia de moderação', 'Registre uma decisão local para cada item.', 'manter remover tres-itens-disponiveis', local(
    table('Moderação de avaliações', ['Avaliação', 'Motivo', 'Decisão', 'Ações'], [['R-42', 'Conteúdo sinalizado'], ['R-41', 'Produto divergente'], ['R-40', 'Foto em revisão']]
      .map(([id, reason]) => [id, reason, '<span data-review-decision>Pendente</span>',
        buttons(btn('Manter ' + id, 'data-review-moderate="Mantida"'), btn('Remover ' + id, 'data-review-moderate="Removida"'))]))), wide),
  review('G10/ranking', 'Produtos por nota', 'Compare as notas médias por produto.', 'comparacao-de-produtos',
    table('Notas por produto', ['Produto', 'Nota'], [['Bolsa Aurora', '4,9'], ['Caderno Maré', '4,7'], ['Estojo Verde', '4,2']])),
  { ...review('G11/respostas', 'Modelos de resposta', 'Consulte respostas sugeridas por situação.', 'respostas-sugeridas',
    sections(responseTemplates, 'Modelo de resposta')), id: 'modelos-de-resposta' },
];

const folders = ['Entrada', 'Favoritas', 'Adiadas', 'Enviadas', 'Rascunhos', 'Arquivo', 'Spam', 'Lixeira', 'Projetos', 'Financeiro'];
const conversations = [
  ['Lia Nunes', 'Revisão do projeto Aurora', 'Podemos revisar a proposta na próxima reunião?', 'Projetos', 'Entrada', true, 'proposta-aurora.txt'],
  ['João Alves', 'Comprovante do repasse', 'Segue a referência do repasse de dezembro.', 'Financeiro', 'Entrada', false, 'repasse-dezembro.txt'],
  ['Bia Torres', 'Agenda da equipe', 'Confirma a disponibilidade para quinta-feira?', 'Projetos', 'Entrada', true, ''],
  ['Rui Lima', 'Resumo enviado', 'Envio demonstrativo do resumo semanal.', 'Projetos', 'Enviadas', false, ''],
  ['Equipe Nexus', 'Rascunho de orçamento', 'Valores a revisar antes da reunião.', 'Financeiro', 'Rascunhos', false, ''],
  ['Operações', 'Histórico de novembro', 'Registro guardado para consulta.', 'Financeiro', 'Arquivo', false, ''],
  ['Equipe Nexus', 'Mensagem de teste', 'Mensagem fictícia classificada como spam.', '', 'Spam', false, ''],
];
const mailExamples = [
  mail('G1/pastas', 'Pastas e categorias de e-mail', 'Escolha uma pasta ou um rótulo para consultar as conversas.',
    'entrada favoritas adiadas enviadas rascunhos arquivo spam lixeira rotulos-tematicos',
    `<nav class="nexus-mail-folders" aria-label="Pastas do correio">${folders.map((folder, i) =>
      btn(folder, `data-mail-folder="${folder}" aria-pressed="${i === 0}"`)).join('')}</nav>`, wide),
  mail('G2/entrada', 'Lista de conversas', 'Busque pelo assunto ou remetente e filtre por leitura e anexos.',
    'busca todas nao-lidas com-arquivos favoritar arquivar adiar excluir-ficticiamente', `<div data-mail-list-scope>
      ${grid(input('Buscar conversas', 'type="search" data-mail-search'), choose('Filtrar conversas', ['Todas', 'Não lidas', 'Com arquivos'], 'data-mail-filter'))}
      <p role="status" data-mail-count></p>
      <ul class="nexus-mail-conversations" role="list">${conversations.map(([name, subject, body, tag, folder, unread, file]) =>
        `<li data-mail-item data-mail-name="${name}" data-mail-subject="${subject}" data-mail-body="${body}" data-mail-tag="${tag}"
          data-mail-location="${folder}" data-mail-unread="${unread}" data-mail-file="${file}">
          ${btn(subject, 'data-mail-open aria-pressed="false"')} <span>${name}<span class="visually-hidden" data-mail-read-label></span></span>
          ${btn('Favoritar ' + subject, 'data-mail-star aria-pressed="false"')}
          <details><summary>Ações de ${subject}</summary>${buttons(btn('Arquivar', 'data-mail-move="Arquivo"'),
            btn('Adiar', 'data-mail-move="Adiadas"'), btn('Mover para lixeira', 'data-mail-move="Lixeira"'))}</details>
        </li>`).join('')}</ul></div>`, wide),
  mail('G3/leitura', 'Leitura e composição de conversa', 'Leia, navegue e simule respostas ou encaminhamentos no catálogo.',
    'arquivar adiar marcar-como-nao-lida excluir-ficticiamente responder-a-todos encaminhar conversa-anterior conversa-seguinte anexos resposta-rapida',
    `<div data-mail-reader><p data-mail-empty>Selecione uma conversa para ler.</p>
      <div data-mail-content hidden>
        ${buttons(btn('Conversa anterior', 'data-mail-step="-1"'), btn('Conversa seguinte', 'data-mail-step="1"'))}
        <h3 data-mail-title tabindex="-1"></h3><p data-mail-sender></p><p data-mail-message></p>
        ${buttons(btn('Arquivar conversa', 'data-mail-move="Arquivo"'), btn('Adiar conversa', 'data-mail-move="Adiadas"'),
          btn('Marcar como não lida', 'data-mail-unread-action'), btn('Excluir conversa', 'data-mail-move="Lixeira"'),
          btn('Baixar anexo', 'data-mail-download hidden'))}
        <form data-mail-compose>${choose('Modo da mensagem', ['Resposta rápida', 'Responder a todos', 'Encaminhar'], 'name="mode"')}
          <label class="nexus-dashboard-field" data-mail-recipient hidden>Destinatário fictício<input class="form-control" name="recipient" type="email"></label>
          <label class="nexus-dashboard-field">Mensagem<textarea class="form-control" name="message" required maxlength="400"></textarea></label>
          <button type="submit" class="btn btn-primary mt-2">Simular envio</button>
        </form>
      </div><p role="status" data-mail-feedback></p>
    </div>`, wide),
];

export const sellerMailFamilies = [
  { id: 'detalhe-do-vendedor', route: '/catalogo/relatorios/comercio/detalhe-do-vendedor', title: 'Detalhe do vendedor',
    description: 'Consulte desempenho, repasses, produtos e saúde de uma loja fictícia.', examples: sellerExamples },
  { id: 'avaliacoes', route: '/catalogo/relatorios/comercio/avaliacoes', title: 'Avaliações',
    description: 'Analise notas, encontre comentários e experimente a fila de moderação.', examples: reviewExamples },
  { id: 'correio', route: '/catalogo/aplicacoes/correio', title: 'Correio',
    description: 'Organize conversas fictícias e simule leitura, respostas e encaminhamentos.', examples: mailExamples },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] }));
