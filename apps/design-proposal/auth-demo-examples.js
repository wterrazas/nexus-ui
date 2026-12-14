import { example } from './chart-examples.js';
import { btn, buttons } from './dashboard-examples.js';
import { grid, input } from './commerce-examples.js';
import { carousel } from './presentation-examples.js';
import { wizard } from './form-layout-examples.js';

const login = (...args) => example('AV-M064', ...args);
const signup = (...args) => example('AV-M065', ...args);
const base = '/catalogo/paginas/autenticacao';
const status = name => `<p class="nexus-dashboard-status mb-0" role="status" data-auth-status="${name}"></p>`;
const destination = (label, route, file) => `<a class="d-inline-block py-1" href="${base}/${route}" data-example-file="${file}">${label}</a>`;
const panorama = [
  ['Projetos do estúdio', 'Acompanhe os trabalhos e os próximos compromissos.'],
  ['Conversa com a equipe', 'Consulte mensagens e decisões no mesmo espaço.'],
  ['Carteira de faturas', 'Revise entregas, valores e vencimentos demonstrativos.'],
];
const providers = (mode, items) => `<div data-auth-providers="${mode}">${buttons(...items.map(([id, label]) =>
  btn(label, `data-auth-provider="${id}"`)))}${status('providers')}</div>`;
const externalProviders = [['google','Google'], ['apple','Apple'], ['microsoft','Microsoft']];
const secret = (label, id) => input(label, `type="password" id="${id}" autocomplete="new-password" minlength="8" required data-auth-secret`);
const visibility = btn('Mostrar senha', 'data-auth-visibility aria-pressed="false"');
const submit = label => `<button class="btn btn-primary" type="submit">${label}</button>`;
const recoveryStatus = id => `<p class="nexus-dashboard-status mb-0" id="${id}" role="status" data-auth-recovery-status></p>`;
const rotation = title => `<div class="nexus-presentation">${carousel(title, {
  count: 3, fade: true, autoplay: false, caption: 'below', content: panorama,
})}</div>`;

const loginExamples = [
  login('G1/apresentacao', 'Carrossel de apoio à tela de entrada', 'Navegue pelas três capas ou inicie a rotação.',
    'primeira-capa segunda-capa terceira-capa anterior proxima reproduzir', rotation('Áreas do estúdio'), 'full'),
  login('G1/credenciais', 'Entrada por credenciais fictícias', 'Use lia@example.invalid e demo-nexus-2026 para experimentar a entrada.',
    'e-mail senha mostrar-senha manter-sessao', `<form data-auth-form="login">
      ${grid(input('E-mail de teste', 'id="auth-login-email" type="email" placeholder="lia@example.invalid" required data-auth-email'),
        secret('Senha de teste', 'auth-login-secret'))}
      ${buttons(visibility)}<label><input class="form-check-input" type="checkbox" data-auth-remember> Manter sessão de demonstração</label>
      <div class="nexus-record-actions"><button class="btn btn-primary" type="submit">Entrar na demonstração</button>
      ${btn('Encerrar sessão fictícia', 'data-auth-end hidden')}</div>${status('form')}</form>
      <div class="nexus-record-actions">${destination('Abrir cadastro de conta', 'registro', 'cadastro-de-conta')}
      ${destination('Recuperar senha', 'recuperar-senha', 'recuperacao-de-senha')}</div>`, 'full'),
  login('G1/provedores', 'Alternativas simuladas de entrada', 'Selecione um método e confira a confirmação no exemplo.',
    'google apple microsoft chave-de-acesso link-por-e-mail', providers('login', [
      ...externalProviders, ['key','Chave de acesso de teste'], ['email','Simular link por e-mail'],
    ]), 'full'),
];

const signupExamples = [
  signup('G1/apresentacao', 'Carrossel de apoio ao cadastro', 'Conheça as áreas demonstrativas antes de começar.',
    'primeira-capa segunda-capa terceira-capa reproduzir', rotation('Apresentação do cadastro'), 'full'),
  signup('G1/etapas', 'Cadastro fictício em etapas', 'Informe os dados de exemplo da conta, do estúdio e da equipe.',
    'conta estudio equipe resultado', wizard([
      ['Conta', input('Nome para o assistente', 'name="wizard-account" required maxlength="80"')],
      ['Estúdio', input('Nome do estúdio fictício', 'name="wizard-studio" required maxlength="80"')],
      ['Equipe', input('Pessoas na equipe fictícia', 'name="wizard-team" type="number" min="1" max="100" value="1" required')],
      ['Resultado', '<dl class="nexus-sale-facts"><div><dt>Conta</dt><dd data-wizard-value="wizard-account"></dd></div><div><dt>Estúdio</dt><dd data-wizard-value="wizard-studio"></dd></div><div><dt>Pessoas</dt><dd data-wizard-value="wizard-team"></dd></div></dl>'],
    ]) + status('wizard'), 'full'),
  signup('G1/credenciais', 'Cadastro por e-mail', 'Use um endereço terminado em example.invalid e uma senha fictícia de ao menos oito caracteres.',
    'nome e-mail senha mostrar-senha termos-e-preferencias', `<form data-auth-form="signup">
      ${grid(input('Nome de exemplo', 'id="auth-signup-name" maxlength="80" required'),
        input('E-mail de cadastro fictício', 'id="auth-signup-email" type="email" required data-auth-email'),
        secret('Senha fictícia de cadastro', 'auth-signup-secret'))}
      ${buttons(visibility)}
      <div class="d-grid gap-1"><label><input class="form-check-input" type="checkbox" required> Aceito os termos da demonstração</label>
      <label><input class="form-check-input" type="checkbox" data-auth-updates> Incluir preferência por novidades</label></div>
      <button class="btn btn-primary mt-2" type="submit">Concluir cadastro fictício</button>${status('form')}</form>
      ${destination('Voltar para Entrar', 'entrar', 'entrar')}`, 'full'),
  signup('G1/provedores', 'Alternativas simuladas de cadastro', 'Experimente os três botões de provedor na demonstração.',
    'google apple microsoft', providers('signup', externalProviders), 'full'),
];

const verifyEmail = example('AV-M066', 'G1/codigo', 'Verificação fictícia de e-mail',
  'Consulte o código na ajuda da demonstração.',
  'seis-digitos verificar reenvio-com-espera ajuda-expansivel', `
  <form class="d-grid gap-2" data-auth-recovery="verify">
    ${grid(input('Código de seis dígitos', 'id="auth-verify-code" type="text" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required aria-errormessage="auth-verify-feedback"'))}
    ${buttons(submit('Verificar código'), btn('Simular reenvio', 'data-auth-resend'))}
    ${recoveryStatus('auth-verify-feedback')}
    <details><summary>Ajuda com o código</summary><p class="mb-0">Use o código fictício <strong>204816</strong>.</p></details>
  </form>
  <div data-auth-recovery-next hidden>${destination('Abrir redefinição de senha', 'redefinir-senha', 'redefinicao-de-senha')}</div>
  `, 'full');

const resetPassword = example('AV-M067', 'G1/senha', 'Redefinição fictícia de senha',
  'Digite uma senha fictícia com oito caracteres ou use o exemplo preenchido.',
  'gerar-exemplo nova-senha confirmacao-de-senha exibir-senha encerrar-outras-sessoes-ficticias resultado', `
  <form class="d-grid gap-2" data-auth-recovery="reset">
    ${grid(secret('Nova senha fictícia', 'auth-reset-password'),
      input('Confirme a nova senha', 'type="password" id="auth-reset-confirm" autocomplete="new-password" minlength="8" required aria-errormessage="auth-reset-feedback"'))}
    ${buttons(btn('Preencher senha de exemplo', 'data-auth-generate'), visibility)}
    <label><input class="form-check-input" type="checkbox" data-auth-end-other> Encerrar outras sessões fictícias</label>
    ${buttons(submit('Redefinir senha fictícia'))}
    ${recoveryStatus('auth-reset-feedback')}
  </form>
  ${destination('Voltar para Entrar', 'entrar', 'entrar')}
  `, 'full');

const recoverPassword = example('AV-M068', 'G1/recuperacao', 'Recuperação fictícia de conta',
  'Use um endereço terminado em example.invalid para simular a recuperação.',
  'e-mail link-de-recuperacao alternativa-por-mensagem-de-texto retorno-para-consultar-o-e-mail', `
  <form class="d-grid gap-2" data-auth-recovery="request">
    ${grid(input('E-mail de recuperação fictício', 'id="auth-recovery-email" type="email" placeholder="lia@example.invalid" required aria-errormessage="auth-recovery-feedback"'))}
    ${buttons(submit('Simular link de recuperação'), btn('Simular mensagem de texto', 'data-auth-recover-text'))}
    ${recoveryStatus('auth-recovery-feedback')}
  </form>
  <div data-auth-recovery-next hidden>${destination('Consultar e-mail fictício', 'verificar-email', 'verificacao-de-email')}</div>
  `, 'full');

const methods = [
  ['app', 'Aplicativo autenticador', '310482'],
  ['push', 'Notificação push', '580631'],
  ['sms', 'SMS', '942075'],
];
const twoStepVerification = example('AV-M069', 'G1/metodos', 'Verificação em duas etapas simulada',
  'Selecione um método e consulte o código fictício na ajuda.',
  'aplicativo notificacao-push sms seis-digitos confiar-no-dispositivo ajuda-expansivel', `
  <form class="d-grid gap-2" data-auth-two-step>
    <fieldset class="d-grid gap-1"><legend class="h6">Método de verificação</legend>
      ${methods.map(([id, label, code], index) => `<label><input class="form-check-input" type="radio" name="two-step-method"
        value="${id}" data-demo-code="${code}"${index === 0 ? ' checked' : ''}> ${label}</label>`).join('')}
    </fieldset>
    ${grid(input('Código do método escolhido', 'id="auth-two-step-code" type="text" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required aria-errormessage="auth-two-step-feedback"'))}
    <label><input class="form-check-input" type="checkbox" data-auth-trust> Confiar neste dispositivo na demonstração</label>
    ${buttons(submit('Confirmar segunda etapa'))}
    <p class="nexus-dashboard-status mb-0" id="auth-two-step-feedback" role="status" data-auth-two-step-status></p>
    <details><summary>Ajuda com a verificação</summary><p class="mb-0">Código fictício para o método selecionado:
      <strong data-auth-two-step-sample>${methods[0][2]}</strong>.</p></details>
  </form>
  ${destination('Voltar para Entrar', 'entrar', 'entrar')}
  `, 'full');

export const authDemoFamilies = [
  { id: 'entrar', route: base + '/entrar', title: 'Entrar', description: 'Experimente métodos fictícios de entrada em um cenário local.', examples: loginExamples, modules: ['widgets', 'presentation'] },
  { id: 'cadastro-de-conta', route: base + '/registro', title: 'Cadastro de conta', description: 'Experimente um cadastro fictício por e-mail, provedor ou assistente.', examples: signupExamples, modules: ['widgets', 'presentation', 'form-workflows'] },
  { id: 'verificacao-de-email', route: base + '/verificar-email', title: 'Verificação de e-mail', description: 'Confirme um código de teste e simule o reenvio.', examples: [verifyEmail], modules: ['widgets'] },
  { id: 'redefinicao-de-senha', route: base + '/redefinir-senha', title: 'Redefinição de senha', description: 'Compare duas senhas fictícias e confira o resultado da redefinição.', examples: [resetPassword], modules: ['widgets'] },
  { id: 'recuperacao-de-senha', route: base + '/recuperar-senha', title: 'Recuperação de senha', description: 'Simule um pedido de recuperação por e-mail ou mensagem de texto.', examples: [recoverPassword], modules: ['widgets'] },
  { id: 'duas-etapas', route: base + '/duas-etapas', title: 'Verificação em duas etapas', description: 'Compare três métodos locais de verificação com códigos de teste.', examples: [twoStepVerification], modules: ['widgets'] },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets' }));
