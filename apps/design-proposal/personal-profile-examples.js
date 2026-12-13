import { example } from './chart-examples.js';
import { btn, buttons, metric, table } from './dashboard-examples.js';
import { choose, grid, input } from './commerce-examples.js';
import { profileFollow } from './community-examples.js';

const projects = (...args) => example('AV-M039', ...args);
const connections = (...args) => example('AV-M040', ...args);
const account = (...args) => example('AV-M042', ...args);
const status = name => `<p class="nexus-dashboard-status mb-0" role="status" data-personal-status="${name}"></p>`;
const action = (label, name) => btn(label, `data-personal-action="${name}"`);
const list = entries => `<ul class="nexus-app-items" role="list">${entries.map(item => `<li>${item}</li>`).join('')}</ul>`;
const avatar = initials => `<span class="nexus-account-avatar" aria-hidden="true">${initials}</span>`;
const field = (label, name, attributes = '') => input(label, `name="${name}" form="personal-profile-form" ${attributes}`);
const setting = (label, name, options) => choose(label, options, `name="${name}" form="personal-profile-form"`);
const groups = ['Estúdio', 'Clientes'];
const people = [
  ['João Alves', 'JA', 'Operações', 'Estúdio', true, ['Produto', 'Aurora', 'Pesquisa']],
  ['Bia Torres', 'BT', 'Pesquisa', 'Estúdio', true, ['Produto', 'Aurora', 'Entrevistas']],
  ['Rui Lima', 'RL', 'Atendimento', 'Clientes', false, ['Aurora', 'Horizonte']],
  ['Mara Lima', 'ML', 'Design', 'Estúdio', true, ['Produto', 'Horizonte', 'Design']],
  ['Iara Souza', 'IS', 'Operações', 'Clientes', false, ['Horizonte']],
  ['Ana Melo', 'AM', 'Editorial', 'Clientes', false, ['Aurora', 'Editorial']],
  ['Leo Reis', 'LR', 'Design', 'Estúdio', true, ['Design']],
  ['Nina Luz', 'NL', 'Produção', 'Clientes', false, ['Produção']],
  ['Davi Alves', 'DA', 'Planejamento', 'Clientes', false, ['Aurora']],
];
const projectData = [
  ['Campanha Aurora', 'Campanha em andamento', 'Aurora', 'Design', 'Em andamento', '2026-12-13'],
  ['Portal Horizonte', 'Projeto digital', 'Horizonte', 'Pesquisa', 'Em revisão', '2026-12-11'],
  ['Caderno Estuário', 'Produção editorial', 'Estuário', 'Design', 'Ativo', '2026-12-09'],
  ['Lançamento Farol', 'Lançamento', 'Farol', 'Coordenação', 'Em andamento', '2026-12-08'],
  ['Temporada Alameda', 'Produção sazonal', 'Alameda', 'Coordenação', 'Pausado', '2026-12-05'],
  ['Identidade Maré', 'Revisão de identidade', 'Maré', 'Design', 'Em revisão', '2026-12-03'],
  ['Laboratório Horizonte', 'Estudo visual', 'Horizonte', 'Pesquisa', 'Ativo', '2026-12-01'],
];
const projectKeys = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
const clients = [...new Set(projectData.map(row => row[2]))];
const projectExamples = [
  projects('G1/perfil', 'Cabeçalho de perfil', 'Siga o perfil fictício do portfólio.', 'identidade seguir', profileFollow),
  projects('G2/filtros', 'Filtros de portfólio', 'Combine estado, cliente e papel. Escolha a ordem dos cartões.',
    'todos em-andamento em-revisao ativos pausados cliente papel ordenacao', `<div data-personal-directory="projects">${grid(
      choose('Estado do projeto', ['Todos', 'Em andamento', 'Em revisão', 'Ativo', 'Pausado'], 'data-personal-filter="state"'),
      choose('Cliente do projeto', ['Todos', ...clients], 'data-personal-filter="client"'),
      choose('Papel no projeto', ['Todos', 'Design', 'Pesquisa', 'Coordenação'], 'data-personal-filter="role"'),
      choose('Ordenar projetos', ['Mais recentes', 'Nome do projeto'], 'data-personal-sort'))}${status('results')}</div>`, 'full'),
  ...projectData.map(([name, description, client, role, state, updated], index) => projects(
    'G' + (index + 3) + '/projeto-' + projectKeys[index], name, description + '.', 'cliente-e-equipe',
    `<dl class="nexus-sale-facts" data-personal-card data-name="${name}" data-state="${state}" data-client="${client}" data-role="${role}" data-date="${updated}">
      <div><dt>Cliente</dt><dd>${client}</dd></div><div><dt>Papel</dt><dd>${role}</dd></div>
      <div><dt>Equipe</dt><dd>${role === 'Coordenação' ? 'Operações' : 'Produto'}</dd></div><div><dt>Estado</dt><dd>${state}</dd></div></dl>`)),
  projects('G10/proximos', 'Próximos projetos', 'Consulte os compromissos planejados do portfólio.',
    'resumo-dos-proximos-compromissos', `<div data-personal-end>${table('Agenda do portfólio', ['Projeto', 'Compromisso', 'Data'], [
      ['Campanha Aurora', 'Revisão de criação', '15 dez.'], ['Portal Horizonte', 'Validação do protótipo', '18 dez.'],
    ])}</div>`, 'full'),
  projects('G11/clientes', 'Clientes do portfólio', 'Clientes que participam dos exemplos acima.',
    'seis-clientes-ficticios', list(clients)),
];

const contactExamples = [
  connections('G1/perfil', 'Cabeçalho de perfil', 'Siga a atividade do perfil fictício.', 'identidade seguir', profileFollow),
  connections('G2/proximos', 'Contatos próximos', 'Identifique as pessoas que colaboram com mais frequência.',
    'grupo-de-avatares', '<ul class="nexus-record-team" role="list">' +
      people.slice(0, 3).map(([name, initials, role]) => `<li>${avatar(initials)}<div><strong>${name}</strong><small>${role}</small></div></li>`).join('') + '</ul>'),
  connections('G3/filtros', 'Filtros de conexões', 'Filtre por grupo, busque nomes ou vínculos e altere a ordem.',
    'todas estudio clientes busca mais-vinculos-em-comum conectados-recentemente', `<div data-personal-directory="contacts">${grid(
      choose('Grupo de conexões', ['Todas', ...groups], 'data-personal-filter="group"'),
      input('Buscar conexões', 'type="search" data-personal-search'),
      choose('Ordenar conexões', ['Mais vínculos em comum', 'Conectados recentemente'], 'data-personal-sort'))}${status('results')}</div>`, 'full'),
  ...people.map(([name, initials, role, group, following, ties], index) => connections(
    'G' + (index + 4) + '/pessoa-' + (index + 1), name, role + ' · ' + group,
    `${following ? 'seguindo' : 'seguir'} ${['', 'um-vinculo-exibido', 'dois-vinculos-exibidos', 'tres-vinculos-exibidos'][ties.length]}`,
    `<div data-personal-card data-name="${name}" data-find="${name} ${role} ${ties.join(' ')}" data-group="${group}"
      data-common="${ties.length}" data-recent="${index + 1}">
      <div class="nexus-account-person">${avatar(initials)}<p class="mb-0">${ties.length} ${ties.length === 1 ? 'vínculo em comum' : 'vínculos em comum'}</p></div>
      ${list(ties)}${buttons(btn('Seguir ' + name, `data-personal-follow="${name}" aria-pressed="${following}"`))}${status('contact')}</div>`)),
  connections('G13/rede', 'Distribuição da rede de contatos', 'Consulte conexões por grupo e vínculos em comum.',
    'identidades-e-vinculos-em-comum', `<div data-personal-end>${grid(...groups.map(group => metric(
      people.filter(person => person[3] === group).length, group)))}${table('Vínculos por contato', ['Pessoa', 'Grupo', 'Em comum'],
      people.map(([name, , , group, , ties]) => [name, group, ties.length]))}</div>`, 'full'),
  connections('G14/sugestoes', 'Pessoas sugeridas', 'Simule uma nova conexão a partir das sugestões.',
    'tres-sugestoes-com-acao-de-conectar-ficticiamente', list(['Lu Cardoso', 'Sol Duarte', 'Caio Paz'].map(name =>
      `<strong>${name}</strong>${buttons(btn('Conectar ' + name, `data-personal-suggest="${name}" aria-pressed="false"`))}`)) + status('suggestions'), 'full'),
];

const footer = `<form id="personal-profile-form" class="nexus-record-actions">
  ${action('Descartar alterações', 'discard')}<button class="btn btn-primary" type="submit">Salvar minha conta</button></form>${status('form')}`;
const accountExamples = [
  account('G1/perfil', 'Prévia de identidade pessoal', 'Veja como o nome, a foto e a capa aparecem nesta sessão.',
    'nome-e-foto', `<img class="img-fluid rounded mb-3" data-personal-preview-cover alt="Capa do perfil" hidden>
      <div class="nexus-account-person"><span class="nexus-account-avatar" aria-hidden="true"><span data-personal-initials>LN</span>
      <img data-personal-preview-photo alt="" hidden></span>
      <div><strong data-personal-name>Lia Nunes</strong><p class="mb-0" data-personal-role>Designer de produto</p>
      <p class="mb-0" data-personal-preview-phone hidden></p></div></div>`),
  account('G2/completude', 'Indicador de completude', 'O progresso acompanha os dados e as competências principais.',
    'adicionar-competencias escolher-competencias-principais', '<label class="nexus-dashboard-progress">Completude do perfil<progress max="100" value="0" data-personal-progress></progress></label>' +
      '<p data-personal-progress-text></p><a href="#personal-skill-name">Editar competências</a>'),
  account('G3/midia', 'Editar foto e capa', 'Escolha arquivos PNG, JPEG ou WebP de até 2 MB para a prévia local.',
    'alterar-foto substituir-capa previa', grid(input('Foto de perfil', 'type="file" accept="image/png,image/jpeg,image/webp" data-personal-image="photo"'),
      input('Capa de perfil', 'type="file" accept="image/png,image/jpeg,image/webp" data-personal-image="cover"')) + status('media')),
  account('G4/dados', 'Dados pessoais', 'Edite os dados demonstrativos e o nome exibido na prévia.',
    'nome nome-publico cargo pronomes telefone descricao', grid(field('Nome completo', 'name', 'required value="Lia Nunes" maxlength="80"'),
      field('Nome público', 'publicName', 'maxlength="80"'), field('Cargo', 'role', 'value="Designer de produto" maxlength="80"'),
      field('Pronomes', 'pronouns', 'maxlength="40"'), field('Telefone', 'phone', 'type="tel" maxlength="30"'),
      '<label class="nexus-dashboard-field"><span>Sobre mim</span><textarea form="personal-profile-form" class="form-control" name="about" rows="3" maxlength="400"></textarea></label>'), 'full'),
  account('G5/email', 'Endereço principal da conta', 'Defina um endereço de e-mail fictício.', 'e-mail',
    field('E-mail principal', 'email', 'type="email" value="lia@example.invalid" required maxlength="120"')),
  account('G6/preferencias', 'Preferências regionais', 'Escolha idioma, fuso horário e formato de hora.',
    'idioma fuso formato-de-hora', grid(setting('Idioma', 'language', ['Português (Brasil)', 'English', 'Español']),
      setting('Fuso horário', 'zone', ['América/São Paulo', 'Europa/Lisboa', 'UTC']), setting('Formato de hora', 'timeFormat', ['24 horas', '12 horas']))),
  account('G7/visibilidade', 'Visibilidade do perfil', 'Escolha o público fictício e quais dados serão exibidos.',
    'estudio minhas-equipes estudio-e-clientes mostrar-telefone opcoes-de-exibicao',
    grid(setting('Quem pode ver o perfil', 'visibility', ['Estúdio', 'Minhas equipes', 'Estúdio e clientes']),
      '<label><input type="checkbox" class="form-check-input" name="showPhone" form="personal-profile-form"> Mostrar telefone</label>',
      '<label><input type="checkbox" class="form-check-input" name="showRole" form="personal-profile-form" checked> Mostrar cargo</label>')),
  account('G8/competencias', 'Gestão de competências', 'Adicione, remova e marque competências principais.',
    'adicionar remover marcar-como-principal', `<form data-personal-skill-form>${grid(input('Nova competência', 'id="personal-skill-name" name="skill" required maxlength="48"'),
      '<div><button class="btn btn-primary">Adicionar competência</button></div>')}</form>
      <ul class="nexus-app-items mt-3" role="list" data-personal-skills></ul>${status('skills')}`, 'full'),
  account('G9/dados-e-conta', 'Ações sobre dados fictícios da conta', 'Exporte os campos da demonstração ou confirme sua exclusão local.',
    'solicitar-exportacao excluir-conta-de-demonstracao', buttons(action('Exportar dados fictícios', 'export'), action('Excluir conta de demonstração', 'delete')) +
      `<dialog class="nexus-record-dialog" aria-labelledby="personal-delete-title"><h3 id="personal-delete-title">Excluir a conta de demonstração?</h3>
      <p>Os dados locais desta demonstração serão apagados.</p><form method="dialog" class="nexus-record-actions"><button class="btn btn-outline-secondary"
      value="cancel" autofocus>Cancelar</button><button class="btn btn-primary" value="confirm">Confirmar exclusão</button></form></dialog>${status('delete')}`, 'full'),
  account('G10/rodape', 'Ações de edição', 'Salve os dados para esta sessão ou restaure a última versão salva.',
    'descartar salvar estado-salvo', footer, 'full'),
];

export const personalProfileFamilies = [
  { id: 'projetos-do-perfil', route: '/catalogo/paginas/usuarios/projetos', title: 'Projetos do perfil', description: 'Explore um portfólio fictício por estado, cliente e papel.', examples: projectExamples },
  { id: 'conexoes-do-perfil', route: '/catalogo/paginas/usuarios/conexoes-do-perfil', title: 'Conexões do perfil', description: 'Consulte vínculos em comum, encontre contatos e simule conexões.', examples: contactExamples },
  { id: 'minha-conta', route: '/catalogo/paginas/area-pessoal/conta', title: 'Minha conta', description: 'Edite dados demonstrativos, imagem, competências e preferências do perfil.', examples: accountExamples },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] }));
