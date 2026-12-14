import { example } from './chart-examples.js';
import { btn, buttons, metric } from './dashboard-examples.js';
import { choose, grid, input } from './commerce-examples.js';
import { wizard } from './form-layout-examples.js';
import { action, appRow, catalogItem, confirm, filter, list, status } from './community-examples.js';

const connections = (...args) => example('AV-M046', ...args);
const profile = (...args) => example('AV-M047', ...args);
const password = (...args) => example('AV-M048', ...args);
const base = '/catalogo/paginas/area-pessoal';
const live = name => `<p class="nexus-dashboard-status mb-0" role="status" data-personal-flow-status="${name}"></p>`;
const providers = [
  ['agenda', 'Agenda Maré', 'Calendário', 'Ativo', 'account'],
  ['chat', 'Chat Aurora', 'Chat', 'Ativo', 'account'],
  ['files', 'Arquivos Horizonte', 'Arquivos', 'Reconexão pendente', 'studio'],
  ['publishing', 'Publicações Farol', 'Publicação', 'Reconexão pendente', 'studio'],
  ['social', 'Rede Alameda', 'Redes sociais', 'Disponível', 'account'],
  ['crm', 'Clientes Estuário', 'CRM', 'Disponível', 'studio'],
];
const syncOptions = (id, name) => `<fieldset class="mt-2"><legend class="h6">Conteúdo de ${name}</legend>
  <label><input class="form-check-input" type="checkbox" data-sync-topic value="Novidades" checked> Novidades</label>
  <label><input class="form-check-input" type="checkbox" data-sync-topic value="Atividade" checked> Atividade</label>
  ${buttons(action('Salvar sincronização de ' + name, 'configure-sync', id), action('Sincronizar ' + name, 'sync', id))}</fieldset>`;
const integrations = scope => `<ul class="nexus-app-items nexus-app-grid" role="list">${providers.filter(row => row[4] === scope)
  .map(([id, name, category, state]) => appRow(id, name, category, state, syncOptions(id, name))).join('')}</ul>`;
const connectionExamples = [
  connections('G1/estado', 'Resumo de conexões', 'Confira o total e restaure as integrações com reconexão pendente.',
    'total-e-correcao-em-lote', '<p data-community-summary>4 aplicativos conectados · 2 reconexões pendentes.</p>' +
    buttons(action('Reconectar integrações pendentes', 'reconnect-all')) + status('apps')),
  connections('G2/aplicativos', 'Aplicativos da conta', 'Escolha quais eventos sincronizar em cada aplicativo fictício.',
    'sincronizar-ficticiamente menu configurar-conteudo-sincronizado', integrations('account'), 'full'),
  connections('G3/integracoes', 'Aplicativos do estúdio', 'Reconecte arquivos ou publicações e configure a sincronização.',
    'arquivos publicacao reconectar configurar-sincronizacao', integrations('studio'), 'full'),
  connections('G4/catalogo', 'Catálogo de integrações', 'Combine busca e categoria e conecte uma opção fictícia.',
    'todos calendario arquivos chat redes-sociais crm busca conectar-em-demonstracao', `<div data-community-directory>
      ${filter('integrações', ['Todas', 'Calendário', 'Arquivos', 'Chat', 'Publicação', 'Redes sociais', 'CRM'])}
      <ul class="nexus-app-items nexus-app-grid" role="list">${providers.map(([id, name, category]) =>
        catalogItem(name, category, buttons(action('Conectar ' + name, 'connect-app', id)))).join('')}</ul>
      ${status('results')}${status('catalog')}</div>`, 'full'),
  connections('G5/entrada', 'Alternativas de entrada associadas', 'Simule o vínculo ou a remoção da conta do estúdio.',
    'conectar desconectar', '<p data-identity-state>Conectada</p>' +
    buttons(action('Desconectar conta do estúdio', 'identity')) + status('identity')),
  connections('G6/terceiros', 'Acesso de terceiros', 'Revogue individualmente um acesso de demonstração.',
    'revogacao-ficticia-individual', '<ul class="nexus-app-items" role="list">' + ['Leitor Aurora', 'Relatórios Maré'].map(name =>
      `<li><strong>${name}</strong>${buttons(action('Revogar acesso de ' + name, 'revoke-third-party', name))}</li>`).join('') + '</ul>' +
    status('third-party') + confirm),
  connections('G7/chaves', 'Gestão simulada de chaves', 'Crie e revogue um identificador de teste.',
    'criar-exemplo revogar-exemplo', buttons(action('Criar chave de exemplo', 'create-key')) +
    `<div id="community-key" hidden><p>Identificador de teste <strong data-demo-key></strong></p>${buttons(action('Revogar chave de exemplo', 'revoke-key'))}</div>` + status('key')),
  connections('G8/atividade', 'Histórico de atividade de aplicativos', 'Acompanhe sincronizações e outros eventos locais.',
    'eventos-de-notificacao-e-sincronizacao', '<ul class="nexus-app-items" role="list" data-community-history><li>Notificação fictícia recebida por Agenda Maré.</li><li>Arquivos Horizonte solicitou nova conexão.</li></ul>', 'full'),
];

const imageInput = (title, name) => input(title, `type="file" accept="image/png,image/jpeg,image/webp" data-guided-image="${name}"`);
const previewFields = ['description', 'skill', 'work', 'availability'];
const profileExamples = [
  profile('G1/perfil', 'Edição de perfil em etapas', 'Edite o perfil demonstrativo e revise os dados antes de concluir.',
    'foto-e-capa sobre competencias trabalhos disponibilidade conclusao',
    wizard([
      ['Foto e capa', grid(imageInput('Foto do perfil', 'photo'), imageInput('Capa do perfil', 'cover')) + live('media')],
      ['Sobre', grid(input('Nome público', 'name="profileName" value="Lia Nunes" maxlength="80" required'),
        '<label class="nexus-dashboard-field"><span>Sobre o perfil</span><textarea class="form-control" name="description" rows="3" maxlength="280">Designer de produto no Estúdio Maré.</textarea></label>')],
      ['Competências', input('Competência em destaque', 'name="skill" value="Pesquisa com usuários" maxlength="80" required')],
      ['Trabalhos', input('Trabalho em destaque', 'name="work" value="Portfólio Horizonte" maxlength="100"')],
      ['Disponibilidade', choose('Disponibilidade do perfil', ['Disponível', 'Com agenda limitada', 'Indisponível'], 'name="availability"')],
      ['Conclusão', '<dl class="nexus-sale-facts"><div><dt>Nome público</dt><dd data-wizard-value="profileName"></dd></div><div><dt>Disponibilidade</dt><dd data-wizard-value="availability"></dd></div><div><dt>Competência</dt><dd data-wizard-value="skill"></dd></div></dl>'],
    ], { vertical: true }), 'full'),
  profile('G2/previa', 'Prévia do perfil em edição', 'A prévia acompanha as alterações de cada etapa.',
    'cartao-atualizado-pelo-fluxo', `<img class="img-fluid rounded mb-3" data-guided-preview-cover alt="Capa do perfil" hidden>
      <div class="nexus-account-person"><span class="nexus-account-avatar" aria-hidden="true"><span data-guided-initials>LN</span>
      <img data-guided-preview-photo alt="" hidden></span><strong data-guided-text="profileName">Lia Nunes</strong></div>
      <dl class="nexus-sale-facts">${previewFields.map((field, index) => `<div><dt>${['Sobre', 'Competência', 'Trabalho', 'Disponibilidade'][index]}</dt>
        <dd data-guided-text="${field}"></dd></div>`).join('')}</dl>${live('profile')}`, 'full'),
];

const secret = (label, name) => input(label, `id="guided-password-${name}" type="password" autocomplete="off" required${name === 'current' ? '' : ' minlength="8"'}`);
const passwordExamples = [
  password('G1/vencimento', 'Contexto da validade da senha', 'Confira a janela demonstrativa de atualização.',
    'indicador-de-expiracao', metric('14 dias', 'Até a expiração da senha fictícia')),
  password('G2/boas-praticas', 'Orientações em contexto', 'Consulte as recomendações antes de escolher um valor de teste.',
    'tres-dicas-para-escolher-a-senha', list(['Use uma frase longa e única.', 'Escolha um valor diferente das senhas anteriores.', 'Guarde senhas reais em um gerenciador de senhas.'].map(tip => `<li>${tip}</li>`))),
  password('G3/atualizar', 'Atualização fictícia de senha em três partes', 'Use demo-atual como senha atual de teste. Os campos são limpos ao concluir.',
    'identificacao-da-conta senha-atual nova-senha gerar-exemplo confirmar-nova-senha exibicao-da-senha opcoes-finais',
    wizard([
      ['Identificação da conta', input('E-mail fictício da conta', 'name="account" type="email" value="lia@example.invalid" required')],
      ['Senha atual e nova senha', grid(secret('Senha atual de teste', 'current'), secret('Nova senha de teste', 'next')) +
        buttons(btn('Gerar senha de exemplo', 'data-guided-generate'), btn('Exibir senhas de teste', 'data-guided-show aria-pressed="false"'))],
      ['Confirmação e opções finais', secret('Confirmar nova senha de teste', 'repeat') +
        buttons(btn('Exibir senhas de teste', 'data-guided-show aria-pressed="false"')) + '<label class="mt-2"><input class="form-check-input" type="checkbox" name="sessions"> Encerrar outras sessões na demonstração</label>'],
    ]) + live('password'), 'full'),
];

export const personalWorkflowFamilies = [
  { id: 'conexoes-da-conta', route: base + '/conexoes', title: 'Conexões da conta', description: 'Gerencie integrações, permissões e sincronizações fictícias.', examples: connectionExamples, modules: ['widgets'] },
  { id: 'editar-perfil', route: base + '/editar-perfil', title: 'Editar perfil', description: 'Edite um perfil em seis etapas e acompanhe a prévia.', examples: profileExamples, modules: ['widgets', 'form-workflows'] },
  { id: 'alterar-senha', route: base + '/alterar-senha', title: 'Alterar senha', description: 'Experimente a atualização de uma senha fictícia em três partes.', examples: passwordExamples, modules: ['widgets', 'form-workflows'] },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets' }));
