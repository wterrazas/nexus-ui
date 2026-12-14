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
      ${destination('Abrir cadastro de conta', 'registro', 'cadastro-de-conta')}`, 'full'),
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

export const authDemoFamilies = [
  { id: 'entrar', route: base + '/entrar', title: 'Entrar', description: 'Experimente métodos fictícios de entrada em um cenário local.', examples: loginExamples, modules: ['widgets', 'presentation'] },
  { id: 'cadastro-de-conta', route: base + '/registro', title: 'Cadastro de conta', description: 'Experimente um cadastro fictício por e-mail, provedor ou assistente.', examples: signupExamples, modules: ['widgets', 'presentation', 'form-workflows'] },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets' }));
