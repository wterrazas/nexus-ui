import { example } from './chart-examples.js';
import { btn, buttons, metric, sections, table } from './dashboard-examples.js';
import { choose, grid, input } from './commerce-examples.js';

const security = (...args) => example('AV-M033', ...args);
const billing = (...args) => example('AV-M034', ...args);
const notifications = (...args) => example('AV-M035', ...args);
const base = '/catalogo/paginas/usuarios';
export const status = name => `<p class="nexus-dashboard-status mb-0" role="status" data-user-status="${name}"></p>`;
export const action = (label, name, value = '') => btn(label, `data-user-action="${name}" data-value="${value}"`);
export const setting = (label, values, name) => choose(label, values, `data-user-setting="${name}"`);
export const toggle = (label, name, checked = false) => `<label><input class="form-check-input" type="checkbox" data-user-setting="${name}"${checked ? ' checked' : ''}> ${label}</label>`;
export const field = (label, name, attributes) => input(label, `data-user-setting="${name}" ${attributes}`);
export const list = items => `<ul class="nexus-app-items" role="list">${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
const identity = `<div class="nexus-account-person"><span class="nexus-account-avatar" aria-hidden="true">LN</span>
  <div><strong>Lia Nunes</strong><p class="mb-0">Ativa · Administradora · Produto</p></div></div>
  ${grid(metric('12', 'Atividades recentes'), metric('2', 'Vínculos de equipe'))}`;
const footer = (kind, label) => `<div class="nexus-record-actions">
  <a class="btn btn-outline-secondary" href="${base}/lista" data-account-return="lista-de-usuarios">Voltar à lista de usuários</a>
  <button class="btn btn-primary" type="submit" form="nexus-user-${kind}">${label}</button></div>${status('save')}
  <form id="nexus-user-${kind}" data-user-settings="${kind}"></form>`;
export const confirm = `<dialog class="nexus-record-dialog" aria-labelledby="nexus-user-confirm"><h3 id="nexus-user-confirm"></h3>
  <p>A ação vale para os dados fictícios desta página.</p>
  <form method="dialog" class="nexus-record-actions"><button class="btn btn-outline-secondary" value="cancel" autofocus>Cancelar</button>
  <button class="btn btn-primary" value="confirm">Confirmar ação</button></form></dialog>`;
const devices = ['Notebook do estúdio', 'Celular de trabalho', 'Tablet de reuniões'];
const deviceList = (names, type, verb) => `<ul class="nexus-app-items" role="list">${names.map(name =>
  `<li data-user-item="${type}"><strong>${name}</strong>${buttons(action(verb + ' ' + name, type, name))}</li>`).join('')}</ul>`;
const entrances = [
  ['13/12 · 09:15', 'Notebook do estúdio', 'Concluída'],
  ['12/12 · 17:40', 'Celular de trabalho', 'Falha'],
  ['12/12 · 11:20', 'Tablet de reuniões', 'Concluída'],
];
const history = rows => table('Histórico de entradas fictícias', ['Horário', 'Dispositivo', 'Resultado'], rows);

const securityExamples = [
  security('G1/identidade', 'Identidade do membro', 'Estado e vínculos do perfil demonstrativo.', 'estado papel equipe indicadores', identity),
  security('G2/senha', 'Controle administrativo de senha', 'Simule uma recuperação ou marque a troca na próxima entrada.',
    'enviar-recuperacao-ficticia exigir-troca-na-proxima-entrada', buttons(action('Simular recuperação de senha', 'recover')) +
      toggle('Exigir troca na próxima entrada', 'password') + status('password')),
  security('G3/dois-fatores', 'Controle administrativo de dois fatores', 'Configure uma exigência fictícia e experimente a geração e a redefinição.',
    'exigir solicitar gerar-exemplo redefinir-em-demonstracao', setting('Política de dois fatores', ['Solicitar', 'Exigir'], 'factors') +
      buttons(action('Gerar código de exemplo', 'generate'), action('Redefinir segundo fator', 'reset-factor')) + status('factors')),
  security('G4/sessoes', 'Sessões fictícias do membro', 'Confirme o encerramento de uma sessão ou de todas.',
    'encerrar-todas encerrar-individualmente', deviceList(devices.slice(0, 2), 'session', 'Encerrar sessão de') +
      buttons(action('Encerrar todas as sessões', 'sessions')) + status('sessions') + confirm, 'full'),
  security('G5/historico', 'Histórico de entradas', 'Consulte todas as entradas ou filtre as falhas.', 'todas falhas',
    sections([['Todas', history(entrances)], ['Falhas', history(entrances.filter(row => row[2] === 'Falha'))]], 'Filtro de entradas'), 'full'),
  security('G6/regras', 'Regras de acesso', 'Ajuste as regras do cenário local.', 'restricao-por-rede oito-horas vinte-e-quatro-horas sete-dias',
    grid(toggle('Restringir à rede do estúdio', 'network'),
      setting('Duração máxima da sessão', ['8 horas', '24 horas', '7 dias'], 'duration'))),
  security('G7/pontuacao', 'Pontuação de segurança', 'A pontuação demonstrativa acompanha as regras selecionadas.', 'pontuacao-e-itens-de-atencao',
    '<p><strong data-security-score>60 / 100</strong></p><p data-security-advice></p>'),
  security('G8/visao-geral', 'Resumo de segurança', 'Confira as sessões e a política em vigor na demonstração.', 'visao-rapida-de-acesso',
    '<p class="mb-0" data-security-summary></p>'),
  security('G9/rodape', 'Rodapé de configuração de segurança', 'Salve a configuração durante a demonstração ou volte ao diretório.',
    'voltar-a-lista salvar estado-salvo', footer('security', 'Salvar segurança'), 'full'),
];

const plans = [
  ['Essencial', 8, 'R$ 89', 'R$ 890'], ['Estúdio', 12, 'R$ 149', 'R$ 1.490'], ['Organização', 24, 'R$ 269', 'R$ 2.690'],
];
const invoices = [['NX-221', 'Novembro', '149,00', 'Paga'], ['NX-222', 'Dezembro', '149,00', 'Pendente']];
const paymentMethods = ['Cartão de teste final 0042', 'Cartão de teste final 0086', 'Carteira de teste'];
const billingExamples = [
  billing('G1/identidade', 'Identidade do membro', 'Estado e vínculos do perfil demonstrativo.', 'estado papel equipe indicadores', identity),
  billing('G2/plano', 'Plano atual', 'Simule ajustes de capacidade e restaure a última configuração salva.',
    'cancelar-simulacao reduzir-vagas aumentar-vagas remover-vagas-sem-uso', '<p data-billing-seats></p>' +
      buttons(action('Reduzir vagas', 'seat', '-1'), action('Aumentar vagas', 'seat', '1'),
        action('Remover vagas sem uso', 'clear-seats'), action('Cancelar simulação', 'cancel-plan')) + status('plan')),
  billing('G3/comparacao', 'Comparação de planos', 'Compare preços e limites antes de escolher um plano fictício.',
    'mensal anual limite-do-plano plano-atual alterar-em-demonstracao',
    setting('Ciclo de cobrança', ['Mensal', 'Anual'], 'cycle') +
    table('Planos e limites', ['Plano', 'Limite de vagas', 'Preço por ciclo', 'Seleção'], plans.map(([name, limit, monthly, annual]) => [
      name, limit, `<span data-plan-price data-monthly="${monthly}" data-annual="${annual}">${monthly}</span>`,
      btn('Selecionar ' + name, `data-user-action="plan" data-plan="${name}" data-limit="${limit}"`),
    ])), 'full'),
  billing('G4/pagamento', 'Meios de pagamento fictícios', 'Adicione, selecione e remova opções de teste.',
    'adicionar trocar remover definir-principal', setting('Meio de pagamento selecionado', paymentMethods, 'payment') +
      '<p data-billing-payment></p>' + buttons(action('Adicionar meio de teste', 'add-payment'),
        action('Definir como principal', 'primary-payment'), action('Remover meio selecionado', 'remove-payment')) + status('payment')),
  billing('G5/faturamento', 'Dados de faturamento', 'Use os dados fictícios de faturamento deste exemplo.',
    'empresa identificacao-fiscal endereco e-mail-de-faturamento', grid(field('Empresa de faturamento', 'company', 'value="Estúdio Maré" maxlength="80"'),
      field('Identificação fiscal fictícia', 'tax', 'value="DEMO-0042" maxlength="30"'),
      field('Endereço de faturamento', 'address', 'value="Rua da Aurora, 42" maxlength="120"'),
      field('E-mail de faturamento', 'email', 'type="email" value="financeiro@example.invalid"')), 'full'),
  billing('G6/faturas', 'Faturas do plano', 'Consulte faturas simuladas e registre um pagamento fictício.',
    'todas nao-pagas pagar-ficticiamente', setting('Filtro de faturas', ['Todas', 'Não pagas'], 'invoice-filter') +
      table('Faturas fictícias', ['Fatura', 'Referência', 'Valor', 'Estado', 'Ação'], invoices.map(([id, month, amount, state]) => ({
        attrs: `data-invoice="${id}" data-amount="${amount}"`,
        cells: [id, month, 'R$ ' + amount, `<span data-invoice-state>${state}</span>`,
          state === 'Pendente' ? action('Simular pagamento de ' + id, 'invoice', id) : 'Concluída'],
      }))) + status('invoices') + confirm, 'full'),
  billing('G7/vaga', 'Uso de vaga', 'Alterne a participação fictícia entre vaga paga e convidado.',
    'vaga-paga converter-em-convidado', setting('Uso de vaga do membro', ['Vaga paga', 'Convidado'], 'seat-type')),
  billing('G8/gastos', 'Gasto e exportação', 'Confira o gasto simulado e baixe o histórico em CSV.',
    'resumo-de-gasto baixar-faturas-ficticias', '<p data-billing-spend></p>' + buttons(action('Baixar faturas fictícias', 'export-invoices'))),
  billing('G9/rodape', 'Rodapé de configuração de faturamento', 'Salve no exemplo ou volte ao diretório.',
    'voltar-a-lista salvar estado-salvo', footer('billing', 'Salvar faturamento'), 'full'),
];

const topics = ['Projetos', 'Agenda', 'Chat', 'Publicações'];
const levels = ['Tudo', 'Somente importantes', 'Desativado'];
const notificationExamples = [
  notifications('G1/identidade', 'Identidade do membro', 'Estado e vínculos do perfil demonstrativo.', 'estado papel equipe indicadores', identity),
  notifications('G2/preferencias', 'Preferências de notificação', 'Escolha um perfil ou decida o nível de cada assunto.',
    'tudo recomendado focado minimo personalizado projetos agenda chat publicacoes somente-importantes desativado',
    setting('Perfil de notificações', ['Recomendado', 'Tudo', 'Focado', 'Mínimo', 'Personalizado'], 'preset') +
      grid(...topics.map((label, index) => setting('Avisos de ' + label, levels, 'topic-' + index))), 'full'),
  notifications('G3/resumo', 'Resumo por e-mail', 'Escolha a frequência e o horário no exemplo.',
    'desligado diario semanal horario', grid(setting('Frequência do resumo', ['Desligado', 'Diário', 'Semanal'], 'digest'),
      field('Horário do resumo', 'digest-time', 'type="time" value="09:00"'))),
  notifications('G4/silencio', 'Período de silêncio', 'Configure o intervalo e decida se alertas importantes serão exibidos.',
    'inicio fim fim-de-semana manter-importantes', grid(field('Início do silêncio', 'quiet-start', 'type="time" value="22:00"'),
      field('Fim do silêncio', 'quiet-end', 'type="time" value="07:00"'),
      toggle('Silenciar no fim de semana', 'weekend'), toggle('Manter avisos importantes', 'important', true))),
  notifications('G5/volume', 'Volume e pausa temporária', 'Simule uma pausa e ajuste o volume por canal.',
    'uma-hora ate-amanha uma-semana volume-por-canal', grid(setting('Pausar notificações', ['Sem pausa', 'Uma hora', 'Até amanhã', 'Uma semana'], 'pause'),
      setting('Volume no navegador', ['Normal', 'Baixo', 'Mudo'], 'browser-volume'),
      setting('Volume no celular', ['Normal', 'Baixo', 'Mudo'], 'mobile-volume')), 'full'),
  notifications('G6/dispositivos', 'Dispositivos para notificações', 'Simule um alerta local ou confirme a remoção de um dispositivo.',
    'tres-dispositivos notificacao-de-teste-ficticia remover', deviceList(devices, 'device', 'Remover') +
      buttons(action('Simular notificação de teste', 'test-notification')) + status('devices') + confirm, 'full'),
  notifications('G7/previa', 'Prévia de notificações', 'Consulte exemplos conforme a configuração atual.', 'amostras-para-o-membro',
    `<p data-notification-summary></p>${list(topics.map((topic, index) => `<span data-notification-topic="${index}">${topic}</span>`))}`),
  notifications('G8/rodape', 'Rodapé de preferências', 'Salve as preferências durante a demonstração ou volte ao diretório.',
    'voltar-a-lista salvar estado-salvo', footer('notifications', 'Salvar notificações'), 'full'),
];

export const userSettingsFamilies = [
  { id: 'seguranca-do-usuario', route: base + '/seguranca', title: 'Segurança do usuário', description: 'Experimente regras de acesso e ações de proteção com dados fictícios.', examples: securityExamples },
  { id: 'cobranca-e-planos-do-usuario', route: base + '/planos', title: 'Cobrança e planos do usuário', description: 'Compare planos, ajuste vagas e consulte faturas de uma conta fictícia.', examples: billingExamples },
  { id: 'notificacoes-do-usuario', route: base + '/notificacoes', title: 'Notificações do usuário', description: 'Configure canais, pausas e períodos de silêncio em uma demonstração local.', examples: notificationExamples },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] }));
