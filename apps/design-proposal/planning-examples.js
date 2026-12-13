import { columns, example } from './chart-examples.js';
import { btn, buttons, metric, sections, table } from './dashboard-examples.js';
import { choose, grid, input } from './commerce-examples.js';
import { open, records } from './catalog-record-examples.js';

const publication = (...args) => example('AV-M024', ...args);
const agenda = (...args) => example('AV-M025', ...args);
const feedback = attr => `<p role="status" class="nexus-dashboard-status mb-0" ${attr}></p>`;
const editorial = [
  ['Resumo de novembro', 'Blog', 'Publicadas', '2026-12-08'],
  ['Bastidores da produção', 'Instagram', 'Publicadas', '2026-12-10'],
  ['Guia de lançamento', 'Blog', 'Próximas', '2026-12-15'],
  ['Campanha Horizonte', 'Instagram', 'Próximas', '2026-12-17'],
  ['Resumo da campanha', 'E-mail', 'Próximas', '2026-12-18'],
  ['Tendências de janeiro', 'Blog', 'Próximas', '2026-12-22'],
  ['Retrospectiva da equipe', 'E-mail', 'Próximas', '2026-12-24'],
];
const pubExamples = [
  publication('G1/publicadas', 'Publicações do mês', 'Volume publicado no período demonstrativo.', 'volume-e-variacao',
    metric('24', 'Publicações no mês', '+4 ante o mês anterior')),
  publication('G2/agendadas', 'Publicações agendadas', 'Quantidade prevista e próxima data na amostra.', 'total-e-proxima-data',
    metric('5', 'Publicações agendadas', 'Próxima em 15/12/2026')),
  publication('G3/rascunhos', 'Rascunhos de publicação', 'Conteúdos ainda sem data.', 'registros-sem-data',
    '<ul><li>Guia de marca · sem data</li><li>Novidades do estúdio · sem data</li></ul>'),
  publication('G4/alcance', 'Alcance editorial', 'Alcance agregado da campanha demonstrativa.', 'media-e-total',
    grid(metric('48 mil', 'Alcance total'), metric('2 mil', 'Média por publicação'))),
  publication('G5/cronograma', 'Cronograma editorial', 'Alterne o estado editorial, navegue por semana e filtre o canal.',
    'proximas publicadas semana-anterior proxima-semana dias-com-publicacoes filtrar-canal itens-no-cronograma', `<div data-editorial>
      ${grid(choose('Estado editorial', ['Próximas', 'Publicadas'], 'data-editorial-state'),
        choose('Canal editorial', ['Todos', 'Blog', 'Instagram', 'E-mail'], 'data-editorial-channel'))}
      ${buttons(btn('Semana anterior', 'data-editorial-step="-1"'), btn('Próxima semana', 'data-editorial-step="1"'))}
      ${feedback('data-editorial-period')}
      <ul class="nexus-app-items" role="list">${editorial.map(([title, channel, state, date]) =>
        `<li data-editorial-item data-date="${date}" data-state="${state}" data-channel="${channel}"><time datetime="${date}">${date.split('-').reverse().join('/')}</time> · <strong>${title}</strong> · ${channel}</li>`).join('')}</ul>
      <p data-editorial-empty hidden>Nenhuma publicação para estes filtros.</p></div>`, 'full'),
  publication('G6/aprovacao', 'Publicações aguardando revisão', 'Registre aprovação ou solicitação de alterações na sessão.',
    'aprovar-em-demonstracao solicitar-alteracoes', `<div data-editorial-review>${table('Fila editorial', ['Conteúdo', 'Decisão', 'Ações'],
      ['Guia de marca', 'Novidades do estúdio'].map(name => [name, '<span data-editorial-decision>Pendente</span>',
        buttons(btn('Aprovar ' + name, 'data-editorial-review-action="Aprovada"'), btn('Solicitar alterações em ' + name, 'data-editorial-review-action="Alterações solicitadas"'))]))}
      ${feedback('data-editorial-review-status')}</div>`, 'full'),
  publication('G7/canais', 'Alcance por canal', 'Compare o alcance demonstrativo por canal.', 'comparacao-por-canal',
    columns('Alcance editorial por canal', ['Mil pessoas'], [['Blog', 18], ['Instagram', 22], ['E-mail', 8]], { max: 24 })),
];

const events = [
  ['Reunião Aurora', 'Clientes', 'Lia', '2026-12-13', '10:00', 'Revisão da proposta com o cliente.'],
  ['Captação Maré', 'Produções', 'João', '2026-12-14', '09:00', 'Captação de fotos de catálogo.'],
  ['Entrega de peças', 'Prazos', 'Bia', '2026-12-15', '15:00', 'Entrega dos materiais da campanha.'],
  ['Planejamento da equipe', 'Equipe', 'Lia', '2026-12-16', '11:00', 'Revisão das prioridades.'],
  ['Publicar campanha', 'Publicações', 'Bia', '2026-12-17', '14:00', 'Publicação fictícia da campanha Horizonte.'],
  ['Reunião de retrospectiva', 'Equipe', 'João', '2026-12-21', '16:00', 'Retrospectiva do ciclo de trabalho.'],
];
const agendaExamples = [
  agenda('G1/filtros', 'Filtros da agenda', 'Escolha uma categoria e uma pessoa para refinar o calendário e os próximos eventos.',
    'clientes producoes prazos equipe publicacoes filtrar-por-pessoa proximos-eventos',
    `<div data-agenda-filters>${grid(choose('Categoria da agenda', ['Todas', 'Clientes', 'Produções', 'Prazos', 'Equipe', 'Publicações'], 'data-agenda-category'),
      choose('Pessoa da agenda', ['Todas', 'Lia', 'João', 'Bia'], 'data-agenda-person'))}
      <h3>Próximos eventos</h3><ul class="nexus-app-items" role="list" data-agenda-upcoming></ul></div>`, 'full'),
  agenda('G2/calendario', 'Agenda com modos', 'Navegue por mês, semana, dia ou lista e consulte detalhes dos eventos.',
    'anterior proximo hoje mes semana dia lista detalhes-do-evento',
    `<div data-agenda-calendar>
      ${grid(choose('Modo da agenda', ['Mês', 'Semana', 'Dia', 'Lista'], 'data-agenda-mode'),
        buttons(btn('Período anterior', 'data-agenda-step="-1"'), btn('Hoje', 'data-agenda-today'), btn('Próximo período', 'data-agenda-step="1"')))}
      ${feedback('data-agenda-period')}
      <div data-agenda-grid></div>
      <template data-agenda-events>${events.map(([name, category, person, date, time, detail]) =>
        `<span data-title="${name}" data-category="${category}" data-person="${person}" data-date="${date}" data-time="${time}" data-detail="${detail}"></span>`).join('')}</template>
      <dialog class="nexus-record-dialog" aria-label="Detalhes do evento"><h3 data-agenda-title></h3><p data-agenda-detail></p>
        <form method="dialog"><button class="btn btn-primary">Fechar evento</button></form></dialog></div>`, 'full'),
];

const clients = [
  ['Aurora Studio', 'Lia', 'Varejo', 'Ativos'], ['Casa Maré', 'João', 'Tecnologia', 'Em revisão'],
  ['Pátio Norte', 'Bia', 'Varejo', 'Ativos'], ['Estúdio Ria', 'Lia', 'Serviços', 'Arquivados'],
  ['Alameda', 'Bia', 'Tecnologia', 'Ativos'], ['Farol Sul', 'João', 'Serviços', 'Em revisão'],
  ['Canto Verde', 'Lia', 'Serviços', 'Ativos'],
];
const registry = records(grid(input('Buscar registros de clientes', 'type="search" data-record-search'),
  choose('Responsável do registro', ['Todos', 'Lia', 'João', 'Bia'], 'data-record-filter="owner"'),
  choose('Setor do registro', ['Todos', 'Varejo', 'Tecnologia', 'Serviços'], 'data-record-filter="sector"'),
  choose('Estado do registro', ['Todos', 'Ativos', 'Em revisão', 'Arquivados'], 'data-record-filter="state"'),
  choose('Densidade da tabela', ['Confortável', 'Compacta'], 'data-record-density')) +
  '<label><input class="form-check-input" type="checkbox" data-record-select-page> Selecionar registros nesta página</label>',
  table('Consulta de clientes', ['Cliente', 'Responsável', 'Setor', 'Estado', 'Seleção', 'Ações'], clients.map(([name, owner, sector, state]) => ({
    attrs: `data-record-item data-name="${name}" data-find="${name} ${owner} ${sector}" data-owner="${owner}" data-sector="${sector}"
      data-state="${state}" data-detail="${owner} · ${sector}"`,
    cells: [name, owner, sector, state, `<label><input class="form-check-input" type="checkbox" data-record-pick> Selecionar ${name}</label>`,
      `<details class="nexus-dashboard-menu"><summary>Ações de ${name}</summary>${buttons(open(name), btn('Registrar acompanhamento', 'data-record-follow'))}</details>`],
  }))), 'paged');
const registryExamples = [
  example('AV-M028', 'G1/clientes', 'Lista operacional de clientes', 'Alterne a densidade, filtre, selecione e consulte os detalhes de cada registro.',
    'densidade-confortavel densidade-compacta busca responsavel setor estado selecao acoes-por-registro paginacao', registry, 'full'),
];

export const planningFamilies = [
  { id: 'publicacoes', route: '/catalogo/aplicacoes/publicacoes', title: 'Publicações', description: 'Acompanhe o cronograma, a revisão e o alcance editorial.', examples: pubExamples },
  { id: 'agenda', route: '/catalogo/aplicacoes/agenda', title: 'Agenda', description: 'Explore compromissos demonstrativos por período, categoria e pessoa.', examples: agendaExamples },
  { id: 'consulta-de-registros', route: '/catalogo/paginas/cadastros/lista', title: 'Consulta de registros', description: 'Consulte uma carteira fictícia com filtros, ações e seleção por página.', examples: registryExamples },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] }));
