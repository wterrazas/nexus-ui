import { wizard } from './form-layout-examples.js';

function example(source, key, variants, title, description, markup) {
  return { id: key.split('/').at(-1), reference: source + '/' + key, variants: variants.split(' '), title, description, markup };
}
const iconExample = (...args) => example('AV-M138', ...args);
const verticalExample = (...args) => example('AV-M139', ...args);
const validationExample = (...args) => example('AV-M140', ...args);
const status = '<p class="mb-0" role="status"></p>';
const button = (label, type = 'submit', style = 'primary') => `<button class="btn btn-${style}" type="${type}">${label}</button>`;
const input = (id, label, attributes = '') => `<div><label for="${id}">${label}</label><input class="form-control" id="${id}" name="${id}" ${attributes}></div>`;
const review = (label, id) => `<dl><dt>${label}</dt><dd data-wizard-value="${id}"></dd></dl>`;

const iconSteps = [
  iconExample('G1/campanha', 'briefing publico canais revisao-do-lancamento', 'Lançamento em etapas com ícones',
    'Defina a campanha, o público e os canais antes de revisar o lançamento fictício.',
    wizard([
      ['Briefing',input('launch-name','Nome da campanha','required')],
      ['Público',input('launch-audience','Público da campanha','required')],
      ['Canais',input('launch-channel','Canal principal','required')],
      ['Revisão do lançamento',review('Campanha','launch-name') + review('Público','launch-audience') + review('Canal','launch-channel')],
    ], { icons: ['clipboard-text','users','megaphone','rocket'] })),
  iconExample('G2/loja', 'conectar mapear-campos testar ativar-ficticiamente', 'Integração de loja em etapas',
    'Valide os dados de uma integração fictícia no navegador.',
    wizard([
      ['Conectar',input('shop-url','URL da loja fictícia','type="url" required')],
      ['Mapear campos',input('shop-field','Campo de identificação','required')],
      ['Testar','<label><input class="form-check-input" type="checkbox" required> Confirmo a checagem fictícia</label>'],
      ['Ativar ficticiamente',review('Loja','shop-url') + review('Campo','shop-field')],
    ], { icons: ['plug','arrows-left-right','flask','check'] })),
  iconExample('G3/estados', 'concluido-com-marca erro-com-aviso atual futuro', 'Estados de etapas com ícones',
    'Combine rótulo, símbolo e estilo para informar o estado.',
    `<ol class="nexus-flow-steps" role="list" aria-label="Estados com ícones">${[
      ['Concluído','complete','check'],['Erro','invalid','warning'],['Atual','current','pencil'],['Futuro','future','clock'],
    ].map(([label,state,icon]) => `<li data-step-state="${state}"${state === 'current' ? ' aria-current="step"' : ''}>
      <span aria-hidden="true"><i class="ph ph-${icon}"></i></span><span>${label}</span></li>`).join('')}</ol>`),
];

const verticalSteps = [
  verticalExample('G1/estudio', 'perfil equipe cobranca integracoes identidade revisao', 'Configuração em navegação vertical',
    'Percorra as etapas do estúdio e revise os dados antes de concluir.',
    wizard([
      ['Perfil',input('studio-flow-name','Nome do estúdio fictício','required')],
      ['Equipe',input('studio-flow-team','Pessoa responsável','required')],
      ['Cobrança',input('studio-flow-billing','E-mail de cobrança','type="email" required')],
      ['Integrações',input('studio-flow-integration','URL de integração (opcional)','type="url"')],
      ['Identidade',input('studio-flow-color','Cor institucional','type="color" value="#2396aa"')],
      ['Revisão',review('Estúdio','studio-flow-name') + review('Responsável','studio-flow-team') + review('Cobrança','studio-flow-billing')],
    ], { vertical: true })),
  verticalExample('G2/publicacao', 'checagens midia aprovacoes publicacao-ficticia', 'Checklist de publicação',
    'Confirme as checagens e a aprovação antes de concluir a publicação fictícia.',
    wizard([
      ['Checagens','<label><input class="form-check-input" type="checkbox" required> Checagens de conteúdo concluídas</label>'],
      ['Mídia',input('publication-media','Link da mídia fictícia','type="url" required')],
      ['Aprovações','<label><input class="form-check-input" type="checkbox" required> Aprovação fictícia registrada</label>'],
      ['Publicação fictícia',review('Mídia','publication-media')],
    ], { vertical: true })),
  verticalExample('G3/estados', 'concluido atencao dois-campos-pendentes opcional bloqueado', 'Estados de navegação vertical',
    'Apresente o estado por texto e indique os campos pendentes quando houver.',
    `<div class="nexus-vertical-flow"><ol class="nexus-flow-steps" role="list" aria-label="Estados verticais">${[
      ['Concluído','complete'],['Atenção','invalid'],['Dois campos pendentes','current'],['Opcional','optional'],['Bloqueado','future'],
    ].map(([label,state],index) => `<li data-step-state="${state}"${state === 'current' ? ' aria-current="step"' : ''}>
      <span aria-hidden="true">${index+1}</span><span>${label}</span></li>`).join('')}</ol></div>`),
];

const message = id => `<p id="${id}-error" class="nexus-field-error mb-0" data-field-error="${id}"></p>`;
function verifiedInput(id, label, attributes = '') {
  return `<div><label for="${id}">${label}</label><input class="form-control" id="${id}" data-checked-field aria-describedby="${id}-error" ${attributes}>${message(id)}</div>`;
}
function verifiedForm(content, label) {
  return `<form class="nexus-flow-stack" data-nexus-validated-form novalidate>${content}
    <div>${button(label)}</div>${status}</form>`;
}

const validation = [
  validationExample('G1/cadastro', 'e-mail nome-de-usuario url senha confirmacao-de-senha aceite-de-termos', 'Cadastro com regras',
    'Use dados fictícios. Confira os formatos, a confirmação da senha e o aceite dos termos da demonstração.',
    verifiedForm(
      `<div class="nexus-flow-grid">${verifiedInput('validate-email','E-mail do cadastro','type="email" required')}
      ${verifiedInput('validate-username','Nome de usuário','required pattern="[a-z0-9_]{3,20}" data-validation-hint="Use de 3 a 20 letras minúsculas, números ou sublinhados."')}
      ${verifiedInput('validate-url','URL do perfil','type="url"')}
      ${verifiedInput('validate-password','Senha da demonstração','type="password" required minlength="8" autocomplete="new-password" data-validation-password data-validation-hint="Use pelo menos 8 caracteres."')}
      ${verifiedInput('validate-password-again','Confirmação da senha','type="password" required autocomplete="new-password" data-password-confirmation')}</div>
      <div><label><input class="form-check-input" id="validate-terms" type="checkbox" required data-checked-field aria-describedby="validate-terms-error"> Aceitar os termos da demonstração</label>${message('validate-terms')}</div>`,
      'Validar cadastro')),
  validationExample('G2/estados', 'neutro verificando erro aviso sucesso', 'Estados de validação',
    'Experimente os códigos ocupado, revisar e livre para comparar as respostas simuladas.',
    `<div class="nexus-flow-stack" data-nexus-validation-states data-validation-state="neutral">
      ${input('validate-check-code','Código fictício','aria-describedby="validate-check-status"')}
      <div>${button('Verificar código','button','outline-secondary')}</div>
      <p class="mb-0" role="status" id="validate-check-status">Digite um código fictício para verificar.</p>
    </div>`),
  validationExample('G3/dicas', 'faixa-de-orcamento prazo', 'Validação junto ao campo',
    'Confira a faixa de orçamento e a data mínima do prazo.',
    verifiedForm(verifiedInput('validate-budget','Faixa de orçamento (R$)','type="number" min="1000" max="15000" required') +
      verifiedInput('validate-deadline','Prazo','type="date" min="2026-12-11" data-date-label="11/12/2026" required'), 'Validar prazo e orçamento')),
  validationExample('G4/agrupados', 'seletor-de-cliente pelo-menos-um-canal', 'Validação de escolhas agrupadas',
    'Escolha um cliente e pelo menos um canal.',
    verifiedForm(`<div><label for="validate-client">Cliente para validação</label><select id="validate-client" class="form-select" required data-checked-field aria-describedby="validate-client-error">
      <option value="">Selecione</option><option>Estúdio Aurora</option><option>Ateliê Central</option></select>${message('validate-client')}</div>
      <fieldset class="nexus-flow-stack"><legend class="h6">Canais do cliente</legend>
        <label><input class="form-check-input" type="checkbox" id="validate-channels" data-validation-channel data-checked-field aria-describedby="validate-channels-error"> Portal</label>
        <label><input class="form-check-input" type="checkbox" data-validation-channel aria-describedby="validate-channels-error"> E-mail</label>
        ${message('validate-channels')}
      </fieldset>`, 'Validar escolhas')),
];

export const formStepFamilies = [
  { id: 'com-icones', route: '/catalogo/formularios-e-tabelas/formulario-em-etapas/com-icones', title: 'Etapas com ícones', description: 'Identifique cada etapa com texto e um ícone.', examples: iconSteps, iconWeights: ['regular'] },
  { id: 'etapas-verticais', route: '/catalogo/formularios-e-tabelas/formulario-em-etapas/vertical', title: 'Etapas verticais', description: 'Apresente as etapas ao lado do conteúdo e empilhe as seções em telas estreitas.', examples: verticalSteps },
  { id: 'validacao', route: '/catalogo/formularios-e-tabelas/validacao', title: 'Validação de formulário', description: 'Experimente regras, mensagens junto ao campo e estados de verificação.', examples: validation },
].map(family => ({ ...family, modules: ['form-workflows'], layout: 'catalog-grid', wrapper: 'nexus-form-workflows' }));
