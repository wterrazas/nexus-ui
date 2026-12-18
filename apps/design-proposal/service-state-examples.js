import { example } from './chart-examples.js';
import { btn, buttons, metric, table } from './dashboard-examples.js';
import { choose, grid, input } from './commerce-examples.js';

const missing = (...args) => example('AV-M052', ...args);
const maintenance = (...args) => example('AV-M053', ...args);
const launch = (...args) => example('AV-M054', ...args);
const base = '/catalogo/paginas/area-pessoal';
const status = name => `<p class="nexus-dashboard-status mb-0" role="status" data-service-status="${name}"></p>`;
const action = (label, name, value = '', attrs = '') => btn(label, `data-service-action="${name}" data-value="${value}" ${attrs}`);
const destination = (label, route, file, attributes = '') =>
  `<a class="d-inline-block py-1" href="${route}" data-example-file="${file}" ${attributes}>${label}</a>`;
export const destinations = [
  ['painel', 'Painel', '/catalogo/relatorios/paineis/visao-geral', 'visao-geral', 'Resumo operacional e indicadores.', 'visão geral indicadores'],
  ['projetos', 'Projetos', '/catalogo/relatorios/comercio/grade-de-projetos', 'grade-de-projetos', 'Carteira, etapas e responsáveis.', 'carteira equipes'],
  ['agenda', 'Agenda', '/catalogo/aplicacoes/agenda', 'agenda', 'Calendário com os próximos compromissos.', 'calendário compromissos'],
  ['chat', 'Conversas', '/catalogo/aplicacoes/conversas', 'conversas', 'Canais, mensagens e conversas da equipe.', 'chat mensagens'],
  ['usuarios', 'Usuários', '/catalogo/paginas/usuarios/lista', 'lista-de-usuarios', 'Diretório de membros da equipe.', 'pessoas equipe membros'],
  ['ajuda', 'Central de ajuda', base + '/manutencao#apoio-manutencao', 'manutencao', 'Informações de suporte e disponibilidade.', 'suporte atendimento'],
];
const missingExamples = [
  missing('G1/erro', 'Página de recurso não encontrado', 'Busque um atalho, volte à página anterior ou abra o painel.',
    'erro-404 buscar voltar', `<div data-service-recovery>
      <p><strong class="h4">404 · Página não encontrada</strong></p>
      <form data-service-search>${grid(input('Buscar atalhos de recuperação', 'type="search" data-service-query'),
        '<div><button class="btn btn-primary" type="submit">Buscar atalhos</button></div>')}</form>
      ${status('search')}${buttons(destination('Voltar', destinations[0][2], destinations[0][3], 'data-service-back'))}</div>`, 'full'),
  ...destinations.map(([key, name, route, file, description, keywords], index) =>
    missing('G' + (index + 2) + '/' + key, 'Recuperação · ' + name, description, key === 'ajuda' ? 'central-de-ajuda' : key,
      `<div data-service-destination="${name} ${keywords}">${destination('Abrir ' + name, route, file)}</div>`)),
];

const steps = [
  ['Preparação', 'Cópia de trabalho verificada e janela de manutenção aberta.'],
  ['Atualização', 'Atualização aplicada ao ambiente demonstrativo.'],
  ['Verificação', 'Verificação de sessões, agenda e arquivos concluída.'],
  ['Reabertura', 'Serviços demonstrativos liberados.'],
];
const enrollment = (kind, label, button) => `<form data-service-enrollment="${kind}">
  ${grid(input(label, 'type="email" id="service-email-' + kind + '" placeholder="nome@example.invalid" required maxlength="120"'),
    `<div><button class="btn btn-primary" type="submit">${button}</button></div>`)}
  ${status(kind)}</form>`;
const maintenanceExamples = [
  maintenance('G1/aviso', 'Aviso de manutenção programada', 'A janela fictícia vai de 20h a 21h, no horário de Brasília.',
    'e-mail solicitar-notificacao-ficticia', enrollment('maintenance', 'E-mail fictício para manutenção', 'Simular pedido de aviso'), 'full'),
  maintenance('G2/progresso', 'Progresso de manutenção', 'Avance as etapas para ver as atualizações e a disponibilidade.',
    'etapas-e-andamento', `<div data-service-maintenance>
      <label class="nexus-dashboard-progress">Progresso da janela de manutenção
        <progress value="1" max="${steps.length}" data-service-progress></progress></label>
      <ol>${steps.map(([label, message], index) =>
        `<li data-service-step data-message="${message}">${label} · <strong>${index === 0 ? 'Concluída' : 'Pendente'}</strong></li>`).join('')}</ol>
      ${buttons(action('Simular próxima etapa', 'advance'))}${status('maintenance-progress')}</div>`, 'full'),
  maintenance('G3/atualizacoes', 'Atualizações de manutenção', 'Consulte as ocorrências mais recentes da janela.',
    'horario-autoria-e-mensagem', '<ul class="nexus-app-items" role="list" data-service-updates><li><strong>20h00 · Operações</strong><p class="mb-0">Cópia de trabalho verificada e janela de manutenção aberta.</p></li></ul>'),
  maintenance('G4/disponibilidade', 'Disponibilidade durante manutenção', 'Veja o que continua disponível e o que retorna na reabertura.',
    'recursos-disponiveis-no-periodo', table('Recursos durante a manutenção', ['Recurso', 'Estado'], [
      ['Projetos', 'Somente leitura'], ['Arquivos da equipe', 'Somente leitura'], ['Novos comentários', 'Temporariamente pausados'],
    ].map(([name, state]) => [name, `<span data-service-availability>${state}</span>`])), 'full'),
  maintenance('G5/mudancas', 'Mudanças previstas', 'Consulte o conteúdo previsto para depois da janela.',
    'lista-de-novidades-apos-a-manutencao', '<ul><li>Novos filtros na carteira de projetos.</li><li>Atualização na consulta de versões de arquivos.</li><li>Melhorias na navegação por teclado nas conversas.</li></ul>'),
  maintenance('G6/suporte', 'Apoio durante manutenção', 'Consulte o contato de plantão no cenário demonstrativo.',
    'contato-de-plantao', '<div id="apoio-manutencao"><p><strong>Equipe de Operações</strong><br>Plantão durante a janela de manutenção.</p><p class="text-break mb-0">suporte@example.invalid</p></div>'),
  maintenance('G7/historico', 'Histórico de manutenção', 'Veja as janelas fictícias anteriores.',
    'ocorrencias-anteriores', table('Histórico de janelas de manutenção', ['Data', 'Escopo', 'Resultado'], [
      ['10/12/2026', 'Agenda e alertas', 'Concluída em 35 minutos'],
      ['03/12/2026', 'Arquivos de equipe', 'Concluída em 42 minutos'],
      ['26/11/2026', 'Catálogo', 'Concluída em 25 minutos'],
    ]), 'full'),
];

const roadmap = [['Prévia', 'Fluxos de projeto e aprovação disponíveis para a equipe de teste.'],
  ['Acesso antecipado', 'Convites em grupos pequenos para avaliar o fluxo de entrega.'],
  ['Disponibilidade geral', 'Cronograma a definir após a revisão da prévia.']];
const votes = [['Planejamento', 5], ['Faturamento', 3], ['Aplicativo móvel', 4]];
const launchExamples = [
  launch('G1/aviso', 'Anúncio de produto futuro', 'Conheça o fluxo de trabalho em preparação e simule sua entrada na lista de espera.',
    'e-mail lista-de-espera-ficticia grupo-de-participantes', enrollment('waitlist', 'E-mail fictício para a lista de espera', 'Entrar na lista de espera fictícia') +
    '<p class="mt-3 mb-0"><strong>Participantes da prévia</strong></p><ul><li>Lia Nunes · Produto</li><li>Bia Torres · Pesquisa</li><li>João Alves · Operações</li></ul>', 'full'),
  launch('G2/projetos', 'Prévia de recurso · Projetos', 'Veja um exemplo de resumo dos projetos da equipe.',
    'resumo-de-projetos', grid(metric('3', 'Em preparação'), metric('2', 'Em aprovação'), metric('1', 'Pronto para entrega'))),
  launch('G3/aprovacao', 'Prévia de recurso · Aprovação visual', 'Registre uma decisão local para esta amostra.',
    'aprovacao-visual', '<img class="img-fluid rounded mb-3" src="/assets/workspace-courtyard.webp" alt="Pátio do estúdio com mesas e vegetação" width="1200" height="675">' +
    buttons(action('Aprovar prévia', 'approval', 'Aprovada'), action('Pedir ajustes na prévia', 'approval', 'Ajustes solicitados')) + status('approval')),
  launch('G4/comentarios', 'Prévia de recurso · Comentários', 'Acrescente uma observação no trabalho fictício.',
    'comentarios-em-trabalho', `<ul class="nexus-app-items" role="list" data-service-comments><li><strong>Bia Torres</strong><p class="mb-0">Revisar o enquadramento da imagem antes da entrega.</p></li></ul>
    <form data-service-comment><label class="nexus-dashboard-field"><span>Seu comentário de teste</span>
    <textarea class="form-control" id="service-comment-text" rows="3" maxlength="300" required></textarea></label>
    <button class="btn btn-primary mt-2" type="submit">Adicionar comentário fictício</button></form>${status('comments')}`),
  launch('G5/entrega', 'Prévia de recurso · Entrega', 'Baixe a lista de materiais finais do projeto fictício.',
    'baixar-materiais-finais', '<ul><li>Capa de apresentação</li><li>Guia de aplicação</li><li>Checklist de entrega</li></ul>' +
    buttons(action('Baixar lista de materiais finais', 'download')) + status('download')),
  launch('G6/roadmap', 'Plano de disponibilidade', 'Acompanhe as etapas do lançamento demonstrativo.',
    'etapas-de-lancamento', '<ol>' + roadmap.map(([name, description]) =>
      `<li><strong>${name}</strong><p>${description}</p></li>`).join('') + '</ol>', 'full'),
  launch('G7/votacao', 'Votação fictícia de recursos', 'Escolha uma prioridade para a próxima edição.',
    'planejamento faturamento aplicativo-movel', `<ul class="nexus-app-items" role="list" data-service-votes>${votes.map(([label, total]) =>
      `<li>${action('Votar em ' + label, 'vote', label, 'aria-pressed="false"')} <span data-service-count data-initial="${total}">${total} votos</span></li>`).join('')}</ul>${status('vote')}`, 'full'),
  launch('G8/acesso', 'Pedido fictício de acesso antecipado', 'Informe o tamanho da equipe e selecione os interesses da prévia.',
    'tamanho-da-equipe interesses solicitar-acesso', `<form data-service-access>
      ${choose('Tamanho da equipe', ['Selecione', '2 a 5 pessoas', '6 a 15 pessoas', '16 pessoas ou mais'], 'id="service-team-size" data-service-team')}
      <fieldset class="mt-3"><legend class="h6">Interesses de acesso</legend>${grid(...votes.map(([name]) =>
        `<label><input class="form-check-input" type="checkbox" data-service-interest value="${name}"> ${name}</label>`))}</fieldset>
      <button class="btn btn-primary mt-3" type="submit">Solicitar acesso fictício</button>${status('access')}</form>`, 'full'),
];

export const serviceStateFamilies = [
  { id: 'pagina-de-erro', route: base + '/erro', title: 'Página de erro', description: 'Experimente caminhos de recuperação para um recurso não encontrado.', examples: missingExamples },
  { id: 'manutencao', route: base + '/manutencao', title: 'Manutenção', description: 'Acompanhe uma janela fictícia, consulte a disponibilidade e simule um pedido de aviso.', examples: maintenanceExamples },
  { id: 'em-breve', route: base + '/em-breve', title: 'Em breve', description: 'Explore uma prévia de produto, vote em recursos e simule a solicitação de acesso.', examples: launchExamples },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] }));
