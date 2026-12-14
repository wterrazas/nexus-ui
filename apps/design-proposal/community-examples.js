import { example } from './chart-examples.js';
import { btn, buttons, metric, progress, sections, table } from './dashboard-examples.js';
import { choose, grid, input } from './commerce-examples.js';

const connections = (...args) => example('AV-M036', ...args);
const profile = (...args) => example('AV-M037', ...args);
const teams = (...args) => example('AV-M038', ...args);
const base = '/catalogo/paginas/usuarios';
export const status = name => `<p class="nexus-dashboard-status mb-0" role="status" data-community-status="${name}"></p>`;
export const action = (label, name, id = '', attributes = '') => btn(label, `data-community-action="${name}" data-id="${id}" ${attributes}`);
export const list = (items, columns = false) => `<ul class="nexus-app-items${columns ? ' nexus-app-grid' : ''}" role="list">${items.join('')}</ul>`;
const member = `<div class="nexus-account-person"><span class="nexus-account-avatar" aria-hidden="true">LN</span>
  <div><strong>Lia Nunes</strong><p class="mb-0">Design de produto · Estúdio Maré</p></div></div>`;
export const profileFollow = member + buttons(action('Seguir Lia Nunes', 'follow', '', 'aria-pressed="false"')) + status('follow');
export const filter = (label, categories) => grid(input('Buscar ' + label, 'type="search" data-community-search'),
  choose('Categoria de ' + label, categories, 'data-community-filter'));
export const catalogItem = (name, category, body) => `<li data-community-item data-category="${category}" data-find="${name} ${category}"><strong>${name}</strong><p>${category}</p>${body}</li>`;
export const confirm = `<dialog class="nexus-record-dialog" aria-labelledby="community-confirm-title">
  <h3 id="community-confirm-title"></h3><p>A alteração vale durante esta demonstração.</p>
  <form method="dialog" class="nexus-record-actions"><button class="btn btn-outline-secondary" value="cancel" autofocus>Cancelar</button>
  <button class="btn btn-primary" value="confirm">Confirmar ação</button></form></dialog>`;

const providers = [
  ['agenda', 'Agenda Maré', 'Agenda', 'Ativo'],
  ['chat', 'Chat Aurora', 'Chat', 'Ativo'],
  ['design', 'Mesa de Design', 'Design', 'Reconexão pendente'],
  ['files', 'Arquivos Horizonte', 'Arquivos', 'Pausado'],
  ['social', 'Rede Farol', 'Social', 'Disponível'],
  ['crm', 'Clientes Estuário', 'CRM', 'Disponível'],
];
export const appRow = (id, name, category, state, options = '') => `<li data-integration="${id}" data-name="${name}" data-state="${state}"${state === 'Disponível' ? ' hidden' : ''}>
  <strong>${name}</strong><p>${category} · <span data-integration-state>${state}</span></p>
  <details class="nexus-dashboard-menu"><summary>Opções de ${name}</summary>
  ${buttons(action('Pausar ' + name, 'pause-app', id), action('Reconectar ' + name, 'reconnect', id), action('Desconectar ' + name, 'disconnect-app', id))}
  ${options}</details></li>`;
const connectionExamples = [
  connections('G1/identidade', 'Identidade do membro', 'Vínculos do perfil demonstrativo.', 'estado papel equipe indicadores',
    member + '<p>Ativa · Administradora · Produto</p>' + grid(metric('12', 'Atividades recentes'), metric('2', 'Vínculos de equipe'))),
  connections('G2/entrada', 'Contas fictícias de entrada', 'Vincule e desvincule uma conta de demonstração.',
    'conectar desconectar', list([
      `<li><strong>Conta do estúdio</strong><p data-identity-state>Conectada</p>${buttons(action('Desconectar conta do estúdio', 'identity'))}</li>`,
    ]) + status('identity')),
  connections('G3/integracoes', 'Aplicativos conectados', 'Gerencie a ativação e confira opções para cada aplicativo fictício.',
    'calendario mensagens design arquivos ativar-ou-desativar opcoes reconectar', list(providers.map(args => appRow(...args)), true) + status('apps') + confirm, 'full'),
  connections('G4/disponiveis', 'Catálogo de aplicativos', 'Combine busca e categoria para localizar uma integração.',
    'busca todos agenda arquivos chat social crm conectar-ficticiamente', `<div data-community-directory>
    ${filter('aplicativos', ['Todos', 'Agenda', 'Arquivos', 'Chat', 'Design', 'Social', 'CRM'])}
    ${list(providers.map(([id, name, category]) => catalogItem(name, category, buttons(action('Conectar ' + name, 'connect-app', id)))), true)}
    ${status('results')}${status('catalog')}</div>`, 'full'),
  connections('G5/tokens', 'Gestão simulada de chaves', 'Crie e revogue identificadores locais de exemplo.',
    'criar-exemplo revogar-exemplo', buttons(action('Criar chave de exemplo', 'create-key', '', 'aria-controls="community-key"')) +
      `<div id="community-key" hidden><p>Identificador ilustrativo <strong data-demo-key></strong></p>${buttons(action('Revogar chave de exemplo', 'revoke-key'))}</div>` + status('key')),
  connections('G6/resumo', 'Resumo de integrações', 'Confira quantos aplicativos estão conectados e quantos precisam de reconexão.',
    'total-conectado-e-alerta', '<p data-community-summary>4 aplicativos conectados · 1 reconexão pendente.</p>'),
  connections('G7/atividade', 'Atividade de integrações', 'Consulte as últimas alterações nesta demonstração.',
    'eventos-recentes-simulados', '<ul class="nexus-app-items" role="list" data-community-history><li>Reconexão solicitada para Mesa de Design.</li><li>Agenda Maré conectada.</li></ul>'),
  connections('G8/rodape', 'Rodapé de integrações', 'Salve as alterações nesta sessão ou volte ao diretório.',
    'voltar-a-lista salvar estado-salvo', `<div class="nexus-record-actions">
      <a class="btn btn-outline-secondary" href="${base}/lista" data-account-return="lista-de-usuarios">Voltar à lista de usuários</a>
      ${action('Salvar integrações', 'save')}</div>${status('save')}`, 'full'),
];

const people = names => `<ul class="nexus-record-team" role="list">${names.map(([initials, name, role]) =>
  `<li><span aria-hidden="true">${initials}</span><div><strong>${name}</strong><small>${role}</small></div></li>`).join('')}</ul>`;
const coworkers = [['JA', 'João Alves', 'Operações'], ['BT', 'Bia Torres', 'Pesquisa'], ['ML', 'Mara Lima', 'Design']];
const changes = [
  ['Projetos', 'Aprovou o mapa de navegação do projeto Aurora.'],
  ['Publicações', 'Publicou a síntese de pesquisa do Estúdio Maré.'],
  ['Comentários', 'Comentou a revisão do projeto Horizonte.'],
];
const history = rows => list(rows.map(([category, item]) => `<li><strong>${category}</strong><p class="mb-0">${item}</p></li>`));
const profileExamples = [
  profile('G1/perfil', 'Cabeçalho de perfil', 'Confira a identidade e siga a atividade do perfil fictício.', 'identidade seguir', profileFollow),
  profile('G2/sobre', 'Resumo de perfil', 'Copie o endereço demonstrativo ou o link do perfil.',
    'copiar-e-mail-ficticio copiar-link-do-perfil', '<p>Lia pesquisa e desenha fluxos para a equipe de Produto.</p>' +
      buttons(action('Copiar e-mail fictício', 'copy', 'lia@example.invalid'), action('Copiar link do perfil', 'copy', 'profile',
        'data-profile-url="https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site' + base + '/perfil"')) +
      '<div data-community-copy hidden>' + input('Texto para copiar', 'readonly') + '</div>' + status('copy')),
  profile('G3/competencias', 'Competências do perfil', 'Competências praticadas na equipe.', 'etiquetas-de-competencias',
    '<ul class="nexus-account-tags" role="list"><li>Pesquisa com usuários</li><li>Design de interação</li><li>Acessibilidade</li></ul>'),
  profile('G4/equipes', 'Equipes do perfil', 'Conheça o grupo principal de trabalho.', 'identidade-de-equipe-e-grupo-de-membros',
    '<p><strong>Produto do Estúdio Maré</strong> · Equipe interna</p>' + people(coworkers)),
  profile('G5/projetos', 'Indicador de projetos', 'Distribuição dos projetos por estado.', 'planejados em-andamento publicados',
    grid(metric('3', 'Planejados'), metric('4', 'Em andamento'), metric('9', 'Publicados'))),
  profile('G6/tarefas', 'Indicador de tarefas', 'Compare os prazos e consulte o histórico semanal.', 'no-prazo em-atraso historico-por-semana',
    grid(metric('12', 'No prazo'), metric('2', 'Em atraso')) +
      table('Histórico semanal de tarefas', ['Semana', 'No prazo', 'Em atraso'], [['7–13 dez.', 12, 2], ['30 nov.–6 dez.', 9, 1]]), 'full'),
  profile('G7/avaliacao', 'Avaliação de clientes', 'Compare a nota média e a distribuição das avaliações.',
    'nota-e-distribuicao-por-estrelas', metric('4,6 de 5', 'Nota média', '20 avaliações') +
      [15, 3, 1, 1, 0].map((count, index) => progress(`${5 - index} estrelas · ${count} de 20`, count, 20)).join('')),
  profile('G8/portfolio', 'Seleção de trabalhos', 'Alterne entre o trabalho em destaque e os registros de projeto.', 'trabalho-em-destaque-e-midias',
    sections([['Estúdio Maré', `<figure class="mt-3 mb-0"><img class="img-fluid rounded" src="/assets/workspace-courtyard.webp"
      alt="Pátio com mesas e vegetação" width="900" height="506"><figcaption>Ambiente de trabalho registrado para o projeto Estúdio Maré.</figcaption></figure>`],
    ['Horizonte', '<ul class="mt-3"><li>Mapa de jornada de atendimento</li><li>Revisão do roteiro de pesquisa</li></ul>']], 'Trabalho do portfólio')),
  profile('G9/atividade', 'Atividade do perfil', 'Alterne entre tipos de evento no histórico.',
    'tudo projetos publicacoes comentarios', sections([['Tudo', history(changes)], ...changes.map(row => [row[0], history([row])])], 'Tipo de atividade do perfil'), 'full'),
  profile('G10/colaboradores', 'Colaboradores frequentes', 'Pessoas que colaboraram nos últimos projetos.',
    'grupo-com-identificacao', people(coworkers)),
];

const teamList = [
  ['produto', 'Produto do Estúdio Maré', 'Equipes internas', true],
  ['aurora', 'Aurora Pesquisa', 'Equipes de clientes', false],
  ['horizonte', 'Horizonte Atendimento', 'Equipes de clientes', false],
  ['farol', 'Pesquisa Farol', 'Equipes internas', false],
  ['estuário', 'Operações Estuário', 'Equipes internas', false],
  ['alameda', 'Alameda Projetos', 'Equipes de clientes', false],
];
const join = ([id, name, , joined]) => buttons(action((joined ? 'Sair de ' : 'Participar de ') + name, 'join', id,
  `data-joined="${joined}" data-team-name="${name}"`));
const teamExamples = [
  teams('G1/perfil', 'Cabeçalho de perfil', 'Confira quem participa das equipes e siga o perfil fictício.', 'identidade seguir', profileFollow),
  teams('G2/lista', 'Lista de equipes do perfil', 'Busque equipes, filtre a categoria e experimente participar.',
    'entrar-em-equipe-ficticia todas equipes-internas equipes-de-clientes busca', `<div data-community-directory>
      ${filter('equipes', ['Todas', 'Equipes internas', 'Equipes de clientes'])}
      ${list(teamList.map(team => catalogItem(team[1], team[2], join(team))), true)}
      ${status('results')}${status('teams')}</div>`, 'full'),
  teams('G3/interna', 'Cartão de equipe interna', 'Conheça responsáveis e o total de membros adicionais.',
    'membros-e-contador-adicional', '<p><strong>Produto do Estúdio Maré</strong></p>' + people(coworkers) + '<p class="mt-2 mb-0">Mais 4 membros</p>'),
  teams('G4/cliente-a', 'Equipe de cliente fictício', 'Conheça as pessoas de Aurora Pesquisa.',
    'membros-da-primeira-equipe', '<p><strong>Aurora Pesquisa</strong></p>' + people([coworkers[1], ['RL', 'Rui Lima', 'Atendimento']])),
  teams('G5/cliente-b', 'Equipe de cliente fictício', 'Conheça as pessoas de Horizonte Atendimento.',
    'membros-da-segunda-equipe', '<p><strong>Horizonte Atendimento</strong></p>' + people([coworkers[0], ['IS', 'Iara Souza', 'Operações']])),
  teams('G6/agenda', 'Agenda da equipe', 'Consulte eventos, horários e participantes fictícios.',
    'eventos-com-horarios-e-participantes', table('Agenda de equipes', ['Evento', 'Horário', 'Participantes'], [
      ['Planejamento de produto', '14 dez. · 09:00', 'Lia Nunes e João Alves'],
      ['Entrevistas da Aurora', '15 dez. · 14:30', 'Bia Torres e Rui Lima'],
    ]), 'full'),
  teams('G7/sugestoes', 'Sugestões de equipe', 'Experimente participar das equipes sugeridas para o perfil.',
    'tres-sugestoes-com-acao-de-participar', list(teamList.slice(3).map(team => `<li><strong>${team[1]}</strong>${join(team)}</li>`), true) + status('suggestions'), 'full'),
];

export const communityFamilies = [
  { id: 'conexoes-do-usuario', route: base + '/conexoes', title: 'Conexões do usuário', description: 'Gerencie contas, integrações e chaves em uma demonstração local.', examples: connectionExamples },
  { id: 'perfil', route: base + '/perfil', title: 'Perfil', description: 'Consulte competências, colaboração, trabalhos e atividade de um perfil fictício.', examples: profileExamples },
  { id: 'equipes', route: base + '/equipes', title: 'Equipes', description: 'Explore equipes, consulte agendas e experimente participar.', examples: teamExamples },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] }));
