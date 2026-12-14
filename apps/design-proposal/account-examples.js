import { example } from './chart-examples.js';
import { btn, buttons, metric, table, sections } from './dashboard-examples.js';
import { choose, grid, input } from './commerce-examples.js';
import { records, open } from './catalog-record-examples.js';

const registration = (...args) => example('AV-M029', ...args);
const members = (...args) => example('AV-M031', ...args);
const account = (...args) => example('AV-M032', ...args);
const live = attribute => `<p role="status" class="nexus-dashboard-status mb-0" ${attribute}></p>`;
const labeled = (label, content) => `<label class="nexus-dashboard-field"><span>${label}</span>${content}</label>`;
const area = (label, attributes) => labeled(label, `<textarea class="form-control" rows="4" ${attributes}></textarea>`);
const field = (form, label, name, attributes = '') => input(label, `name="${name}" form="${form}" ${attributes}`);
const choice = (form, label, name, values) => choose(label, values, `name="${name}" form="${form}"`);
const clientId = 'nexus-client-record';
const profileId = 'nexus-account-record';
const clientField = (...args) => field(clientId, ...args);
const clientChoice = (...args) => choice(clientId, ...args);
const profileField = (...args) => field(profileId, ...args);
const profileChoice = (...args) => choice(profileId, ...args);
const avatar = (mark, attributes = '') => `<span class="nexus-account-avatar" ${attributes} aria-hidden="true">${mark}</span>`;
const registrationExamples = [
  registration('G1/cadastro', 'Informações básicas de cliente', 'Preencha os dados de um cliente fictício. O logotipo é opcional.',
    'logo-opcional iniciais-de-fallback nome site setor dados-complementares',
    grid(clientField('Nome do cliente', 'clientName', 'required maxlength="80"'),
      clientField('Site do cliente', 'website', 'type="url" maxlength="160" placeholder="https://exemplo.invalid"'),
      clientChoice('Setor do cliente', 'sector', ['Serviços', 'Tecnologia', 'Varejo', 'Indústria']),
      clientChoice('Estado do cliente', 'state', ['Prospecto', 'Ativo', 'Arquivado']),
      clientField('Logotipo do cliente', 'logo', 'type="file" accept="image/png,image/jpeg,image/webp"'),
      area('Dados complementares', `name="extra" form="${clientId}" maxlength="300"`)), 'full'),
  registration('G2/equipe', 'Responsáveis e etiquetas', 'Defina um responsável e organize etiquetas locais.',
    'selecionar-responsavel adicionar-etiqueta remover-etiqueta', clientChoice('Responsável pelo cliente', 'owner', ['Lia Nunes', 'João Alves', 'Bia Torres']) +
      `<form data-client-tag-form>${grid(input('Nova etiqueta', 'name="tag" maxlength="40" required'), '<div><button class="btn btn-outline-secondary">Adicionar etiqueta</button></div>')}</form>
      <ul class="nexus-account-tags" role="list" data-client-tags></ul>`),
  registration('G3/comercial', 'Informações comerciais', 'Informe a receita anual, escolha a moeda e defina o pagamento.',
    'receita-no-ano eur usd condicoes-de-pagamento', grid(clientField('Receita no ano', 'revenue', 'type="number" min="0" max="999999999" step=".01"'),
      clientChoice('Moeda da receita', 'currency', ['EUR', 'USD']),
      clientChoice('Condições de pagamento', 'payment', ['À vista', '30 dias', '60 dias']))),
  registration('G4/contatos', 'Gestão de contatos', 'Adicione contatos fictícios e defina o principal.',
    'adicionar-contato nome e-mail funcao definir-principal remover-contato-ficticio',
    `<form data-client-contact-form>${grid(input('Nome do contato', 'name="contactName" required maxlength="80"'),
      input('E-mail do contato', 'name="email" type="email" required maxlength="100"'),
      input('Função do contato', 'name="role" required maxlength="80"'))}<button class="btn btn-primary">Adicionar contato</button></form>
      <ul class="nexus-app-items mt-3" role="list" data-client-contacts></ul>`, 'full'),
  registration('G5/notas', 'Notas de cliente', 'Registre histórico e preferências na sessão.',
    'campo-de-texto-sobre-historico-e-preferencias', area('Histórico e preferências', `name="notes" form="${clientId}" maxlength="500"`)),
  registration('G6/salvar', 'Rodapé de edição', 'Salve um rascunho, confirme os dados ou volte ao último estado salvo.',
    'cancelar salvar-rascunho salvar-exemplo', `<form id="${clientId}" class="nexus-record-actions">
      ${btn('Cancelar alterações', 'data-client-action="cancel"')}${btn('Salvar rascunho', 'data-client-action="draft"')}
      <button class="btn btn-primary" type="submit">Salvar registro</button></form>${live('data-client-feedback')}`, 'full'),
  registration('G7/previa', 'Prévia em edição', 'A prévia reflete as mudanças no formulário.',
    'iniciais-site-setor-estado-e-responsavel', `<div class="nexus-account-person">${avatar('CL', 'data-client-avatar')}
      <div><strong data-client-preview-name>Cliente sem nome</strong><p class="mb-0" data-client-preview-summary></p></div></div>`),
  registration('G8/completude', 'Completude do registro', 'Progresso dos dados principais e do contato.',
    'indicador-de-conclusao', '<label class="nexus-dashboard-progress">Completude do cliente<progress max="100" value="0" data-client-progress></progress></label><p data-client-progress-label>0%</p>'),
  registration('G9/historico', 'Histórico do registro', 'Consulte eventos locais e simule a exclusão da edição.',
    'eventos-anteriores excluir-registro-ficticio', '<ul class="nexus-app-items" role="list" data-client-history><li>Cadastro demonstrativo iniciado.</li></ul>' +
      buttons(btn('Simular exclusão do registro', 'data-client-action="delete"'))),
];

const people = [
  ['Lia Nunes', 'Produto', 'Ativos', 'Administradora'], ['João Alves', 'Operações', 'Ativos', 'Editor'],
  ['Bia Torres', 'Produto', 'Convidados', 'Leitora'], ['Rui Lima', 'Suporte', 'Suspensos', 'Leitor'],
  ['Ana Lima', 'Suporte', 'Ativos', 'Editora'], ['Mara Souza', 'Operações', 'Convidados', 'Leitora'],
  ['Leo Reis', 'Produto', 'Ativos', 'Editor'], ['Iara Melo', 'Operações', 'Ativos', 'Leitora'],
];
const memberTable = records(grid(input('Buscar membros', 'type="search" data-record-search'),
  choose('Estado do membro', ['Todos', 'Ativos', 'Convidados', 'Suspensos'], 'data-record-filter="state"'),
  choose('Equipe do membro', ['Todas', 'Produto', 'Operações', 'Suporte'], 'data-record-filter="team"'),
  choose('Densidade dos membros', ['Confortável', 'Compacta'], 'data-record-density'),
  choose('Membros por página', ['4', '8'], 'data-record-page-size')),
  table('Diretório de usuários', ['Membro', 'Equipe', 'Estado', 'Papel', 'Ações'], people.map(([name, team, state, role]) => ({
    attrs: `data-record-item data-name="${name}" data-find="${name} ${team}" data-team="${team}" data-state="${state}" data-detail="${team} · ${role}"`,
    cells: [name, team, state, role, `<details class="nexus-dashboard-menu"><summary>Ações de ${name}</summary>
      ${buttons(open(name), btn('Registrar acompanhamento', 'data-record-follow'))}</details>`],
  }))), 'paged');
const memberExamples = [
  members('G1/total', 'Total de usuários', 'Membros da equipe e convites em aberto.', 'equipe convidados',
    grid(metric('6', 'Na equipe'), metric('2', 'Convidados'))),
  members('G2/atividade', 'Usuários ativos nos últimos sete dias', 'Atividade no período demonstrativo.',
    'total-e-percentual', metric('5', 'Usuários ativos', '62,5% dos oito registros')),
  members('G3/convites', 'Convites aguardados', 'Convites fictícios sem resposta.', 'total-e-idade-do-mais-antigo',
    metric('2', 'Convites pendentes', 'Mais antigo há seis dias')),
  members('G4/vagas', 'Vagas no plano', 'Ocupação do plano demonstrativo.', 'ocupadas-e-disponiveis',
    grid(metric('8', 'Vagas ocupadas'), metric('4', 'Vagas disponíveis'))),
  members('G5/membros', 'Diretório de membros', 'Busque, filtre, ajuste a densidade e consulte ações de cada membro.',
    'busca estado equipe densidade-da-lista tamanho-da-pagina acoes-individuais', memberTable, 'full'),
];

const accountExamples = [
  account('G1/identidade', 'Identidade do membro', 'Resumo do perfil demonstrativo e da situação atual.',
    'estado papel equipe indicadores', `<div class="nexus-account-person">${avatar('LN', 'data-account-avatar')}
      <div><strong data-account-name>Lia Nunes</strong><p class="mb-0" data-account-summary>Ativa · Administrador · Produto</p></div></div>
      ${grid(metric('12', 'Atividades recentes'), metric('2', 'Vínculos de equipe'))}`),
  account('G2/resumo', 'Resumo da conta', 'Consulte os vínculos e simule a preparação de uma recuperação.',
    'vinculos-e-acao-ficticia-de-recuperacao', '<ul><li>Equipe Produto</li><li>Grupo Operações internas</li></ul>' +
      buttons(btn('Simular recuperação da conta', 'data-account-action="recover"')) + live('data-account-action-status')),
  account('G3/perfil', 'Edição de perfil', 'Altere os dados fictícios do perfil.',
    'nome cargo e-mail telefone fuso idioma', grid(profileField('Nome do membro', 'profileName', 'value="Lia Nunes" required maxlength="80"'),
      profileField('Cargo', 'job', 'value="Analista de produto" maxlength="80"'), profileField('E-mail do membro', 'email', 'type="email" value="lia@example.invalid" required'),
      profileField('Telefone', 'phone', 'type="tel" value="+55 11 0000-0000" maxlength="30"'),
      profileChoice('Fuso horário da conta', 'zone', ['América/São Paulo', 'Europa/Lisboa', 'UTC']),
      profileChoice('Idioma da conta', 'locale', ['Português (Brasil)', 'English', 'Español'])), 'full'),
  account('G4/acesso', 'Papel e acesso', 'Escolha entre os perfis de acesso fictícios.',
    'administrador editor leitor equipe nivel-de-acesso', grid(profileChoice('Papel da conta', 'role', ['Administrador', 'Editor', 'Leitor']),
      profileChoice('Equipe da conta', 'team', ['Produto', 'Operações', 'Suporte']),
      profileChoice('Nível de acesso', 'access', ['Equipe', 'Organização', 'Somente leitura']))),
  account('G5/atividade', 'Atividade do membro', 'Alterne entre registros de trabalho e entradas.',
    'tudo trabalho entradas', sections([
      ['Tudo', '<ul><li>Atualizou o planejamento · Trabalho</li><li>Entrou na sessão demonstrativa · Entradas</li></ul>'],
      ['Trabalho', '<ul><li>Atualizou o planejamento</li></ul>'],
      ['Entradas', '<ul><li>Entrou na sessão demonstrativa</li></ul>'],
    ], 'Tipo de atividade da conta')),
  account('G6/acoes', 'Ações administrativas fictícias', 'Suspenda, transfira ou exclua a conta apenas na demonstração.',
    'suspender transferir excluir', `<div data-account-admin>${buttons(btn('Suspender conta', 'data-account-action="suspend"'),
      btn('Transferir conta', 'data-account-action="transfer"'), btn('Excluir conta fictícia', 'data-account-action="delete"'))}
      <dialog class="nexus-record-dialog" aria-label="Confirmar ação administrativa"><h3 data-account-dialog-title></h3>
        <p>A ação afeta somente o estado desta demonstração.</p>
        <form method="dialog" class="nexus-record-actions"><button class="btn btn-outline-secondary" value="cancel" autofocus>Cancelar</button>
        <button class="btn btn-primary" value="confirm">Confirmar ação</button></form></dialog>
      ${live('data-account-admin-status')}</div>`, 'full'),
  account('G7/rodape', 'Rodapé de edição de conta', 'Salve as alterações fictícias ou volte à lista de membros.',
    'voltar-a-lista salvar estado-salvo', `<form id="${profileId}" class="nexus-record-actions">
      <a class="btn btn-outline-secondary" href="/catalogo/paginas/usuarios/lista" data-account-return="lista-de-usuarios">Voltar à lista de usuários</a>
      <button class="btn btn-primary">Salvar conta</button></form>${live('data-account-feedback')}`, 'full'),
];
export const accountFamilies = [
  { id: 'formulario-de-cadastro', route: '/catalogo/paginas/cadastros/formulario', title: 'Formulário de cadastro', description: 'Edite um cadastro fictício com contatos, prévia e histórico.', examples: registrationExamples },
  { id: 'lista-de-usuarios', route: '/catalogo/paginas/usuarios/lista', title: 'Lista de usuários', description: 'Consulte membros, convites e ocupação da equipe.', examples: memberExamples },
  { id: 'conta-do-usuario', route: '/catalogo/paginas/usuarios/conta', title: 'Conta do usuário', description: 'Edite perfil e acesso e experimente ações administrativas simuladas.', examples: accountExamples },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] }));
