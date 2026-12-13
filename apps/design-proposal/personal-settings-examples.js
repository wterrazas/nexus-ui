import { example } from './chart-examples.js';
import { btn, buttons, table } from './dashboard-examples.js';
import { grid, input } from './commerce-examples.js';
import { status, action, setting, toggle, field, list, confirm } from './user-settings-examples.js';

const security = (...args) => example('AV-M043', ...args);
const billing = (...args) => example('AV-M044', ...args);
const notifications = (...args) => example('AV-M045', ...args);
const base = '/catalogo/paginas/area-pessoal';
const footer = (kind, label, extra = '') => `<form id="nexus-${kind}" class="nexus-record-actions" data-user-settings="${kind}">
  ${extra}<button class="btn btn-primary" type="submit">${label}</button></form>${status('save')}`;
const sessionNames = ['Notebook do estúdio', 'Celular de trabalho', 'Navegador do coworking'];
const recent = sessionNames.map((name, index) => [name, ['13/12 · 09:15', '12/12 · 17:40', '12/12 · 10:20'][index],
  ['Sessão atual', 'Lia Nunes', 'Em verificação'][index]]);

const securityExamples = [
  security('G1/senha', 'Alteração fictícia de senha', 'Use o valor de teste demo-atual e crie uma nova senha fictícia com pelo menos oito caracteres.',
    'senha-atual nova-senha repetir exibir atualizar', `<form data-demo-password>
      ${grid(input('Senha atual de teste', 'name="current" type="password" autocomplete="off" required'),
        input('Nova senha de teste', 'name="next" type="password" autocomplete="off" minlength="8" required'),
        input('Repetir senha de teste', 'name="repeat" type="password" autocomplete="off" minlength="8" required'))}
      ${buttons(action('Exibir senhas de teste', 'show-password'), '<button class="btn btn-primary" type="submit">Atualizar senha fictícia</button>')}
      </form>${status('password')}`, 'full'),
  security('G2/segundo-fator', 'Configuração de segundo fator', 'Alterne o estado do segundo fator no exemplo.',
    'configurar-em-demonstracao', buttons(btn('Usar segundo fator', 'data-user-action="personal-factor" aria-pressed="false"')) + status('factor')),
  security('G3/chaves', 'Chaves de acesso simuladas', 'Adicione identificadores de exemplo e gerencie a lista.',
    'menu-da-chave adicionar-chave', '<ul class="nexus-app-items" role="list" data-passkey-list></ul>' +
      buttons(action('Adicionar chave fictícia', 'add-passkey')) + status('keys')),
  security('G4/recuperacao', 'Métodos de recuperação', 'Escolha opções predefinidas para experimentar a troca ou inclusão.',
    'alterar adicionar', '<p data-recovery-summary></p>' + setting('Método de recuperação', ['E-mail de reserva', 'Telefone de teste', 'Códigos impressos'], 'recovery') +
      buttons(action('Definir método principal', 'set-recovery'), action('Adicionar método de reserva', 'add-recovery')) + status('recovery')),
  security('G5/sessoes', 'Sessões da conta', 'A sessão atual é mantida ao encerrar outras. Sinalize sessões que não reconhece.',
    'encerrar-outras encerrar-individualmente sinalizar-sessao-nao-reconhecida', list(sessionNames.map((name, index) =>
      index ? `<div data-other-session><strong>${name}</strong>${buttons(action('Encerrar ' + name, 'personal-session', name),
        action('Sinalizar ' + name, 'flag-session', name))}</div>` : `<strong>${name}</strong> · Sessão atual`)) +
      buttons(action('Encerrar outras sessões', 'personal-sessions')) + status('sessions') + confirm, 'full'),
  security('G6/alerta', 'Resumo de risco', 'Veja o estado de atenção a partir das ações da demonstração.',
    'estado-de-atencao', '<p class="mb-0" data-personal-risk></p>'),
  security('G7/entradas', 'Lista de entradas recentes', 'Consulte o histórico dos três dispositivos fictícios.',
    'registros-de-sessao-ficticios', table('Entradas recentes da conta', ['Dispositivo', 'Horário', 'Registro'], recent), 'full'),
  security('G8/avisos', 'Preferências de e-mail de segurança', 'Escolha os eventos que aparecem nos avisos da demonstração.',
    'novo-dispositivo senha-ou-segundo-fator nova-chave-de-acesso', grid(toggle('Novo dispositivo', 'mail-device', true),
      toggle('Senha ou segundo fator', 'mail-credential', true), toggle('Nova chave de acesso', 'mail-key', true)) +
      footer('personal-security', 'Salvar avisos de segurança'), 'full'),
];

const plans = [['Individual', 1, 'R$ 49', 'R$ 490'], ['Estúdio', 8, 'R$ 119', 'R$ 1.190'], ['Agência', 20, 'R$ 229', 'R$ 2.290']];
const invoices = [['NX-300', 'Outubro', '119,00', 'Paga'], ['NX-301', 'Novembro', '119,00', 'Paga'], ['NX-302', 'Dezembro', '119,00', 'Pendente']];
const billingExamples = [
  billing('G1/plano', 'Resumo de plano atual', 'Alterne o ciclo de cobrança da assinatura fictícia.',
    'alternar-para-anual-em-demonstracao', '<p data-billing-cycle></p>' +
      buttons(action('Alternar para anual', 'toggle-cycle')) + status('plan')),
  billing('G2/comparar', 'Comparação de planos', 'Compare preços e limites. A equipe atual tem três membros.',
    'individual estudio agencia mensal anual restricoes-de-vagas', setting('Ciclo de cobrança', ['Mensal', 'Anual'], 'cycle') +
      table('Comparação de planos da conta', ['Plano', 'Limite de vagas', 'Preço por ciclo', 'Seleção'], plans.map(([name, limit, monthly, annual]) => [
        name, limit, `<span data-plan-price data-monthly="${monthly}" data-annual="${annual}">${monthly}</span>`,
        btn('Selecionar ' + name, `data-user-action="plan" data-plan="${name}" data-limit="${limit}"`) +
          (limit < 3 ? '<p class="mb-0">Até 1 membro</p>' : ''),
      ])), 'full'),
  billing('G3/vagas', 'Quantidade de vagas', 'Ajuste as vagas sem reduzir a capacidade abaixo dos membros atuais.',
    'reduzir aumentar membros', '<p data-billing-seats data-members="3"></p>' +
      buttons(action('Reduzir vagas', 'seat', '-1'), action('Aumentar vagas', 'seat', '1')) +
      list(['Lia Nunes', 'João Alves', 'Bia Torres'])),
  billing('G4/pagamento', 'Métodos fictícios de pagamento', 'Escolha uma opção de teste, defina a principal ou remova uma entrada.',
    'trocar remover definir-principal adicionar-cartao-de-exemplo',
    setting('Meio de pagamento selecionado', ['Cartão de teste final 0042', 'Carteira de teste', 'Cartão de teste final 0086'], 'payment') +
      '<p data-billing-payment></p>' + buttons(action('Adicionar cartão de exemplo', 'add-payment'),
        action('Definir como principal', 'primary-payment'), action('Remover meio selecionado', 'remove-payment')) + status('payment')),
  billing('G5/dados', 'Dados para faturamento', 'Salve os dados demonstrativos da conta.',
    'empresa identificacao-fiscal endereco e-mail-principal e-mails-adicionais salvar',
    grid(field('Empresa de faturamento', 'company', 'value="Estúdio Maré" required maxlength="80"'),
      field('Identificação fiscal fictícia', 'tax', 'value="DEMO-0042" maxlength="30"'),
      field('Endereço de faturamento', 'address', 'value="Rua da Aurora, 42" maxlength="120"'),
      field('E-mail principal de faturamento', 'email', 'type="email" value="financeiro@example.invalid" required'),
      field('E-mails adicionais', 'additional-email', 'type="email" multiple placeholder="contato@example.invalid"')) +
      footer('personal-billing', 'Salvar dados de faturamento'), 'full'),
  billing('G6/faturas', 'Faturas da conta', 'Filtre, exporte ou registre o pagamento de uma fatura de teste.',
    'todas pagas nao-pagas csv pagar-ficticiamente', setting('Filtro de faturas', ['Todas', 'Pagas', 'Não pagas'], 'invoice-filter') +
    table('Faturas da conta fictícia', ['Fatura', 'Referência', 'Valor', 'Estado', 'Ação'], invoices.map(([id, month, amount, state]) => ({
      attrs: `data-invoice="${id}" data-amount="${amount}"`,
      cells: [id, month, 'R$ ' + amount, `<span data-invoice-state>${state}</span>`,
        state === 'Pendente' ? action('Simular pagamento de ' + id, 'invoice', id) : 'Concluída'],
    }))) + buttons(action('Baixar faturas em CSV', 'export-invoices')) + status('invoices') + confirm, 'full'),
  billing('G7/gasto', 'Resumo financeiro do período', 'Confira o total dos pagamentos registrados no cenário.',
    'valor-de-gasto', '<p class="mb-0" data-billing-spend></p>'),
  billing('G8/limite', 'Alerta de orçamento', 'Defina um valor em reais e compare com o total pago.',
    'limite-numerico', field('Limite de orçamento em reais', 'budget', 'type="number" min="0" max="999999" step=".01" value="300"') +
    '<p data-billing-budget role="status"></p>'),
  billing('G9/cancelamento', 'Ações de assinatura', 'Experimente o atendimento e o cancelamento de uma assinatura de teste.',
    'suporte cancelar-em-demonstracao', buttons(action('Simular contato com suporte', 'billing-support'),
      action('Cancelar assinatura fictícia', 'cancel-subscription')) + status('subscription'), 'full'),
];

const channels = ['Aplicativo', 'E-mail', 'Push', 'Desktop'];
const muteTargets = ['Projeto Horizonte', 'Chat de produto', 'Equipe Aurora'];
const notificationExamples = [
  notifications('G1/foco', 'Pausa de notificações', 'Escolha a duração fictícia da pausa e confira o resultado na prévia.',
    'uma-hora ate-o-fim-da-tarde ate-amanha', setting('Pausar notificações', ['Sem pausa', 'Uma hora', 'Até o fim da tarde', 'Até amanhã'], 'pause')),
  notifications('G2/canais', 'Canais de notificação', 'Selecione onde deseja receber avisos e simule um envio.',
    'aplicativo e-mail push desktop envio-de-teste-ficticio', grid(...channels.map((channel, index) =>
      toggle(channel, 'channel-' + index, index < 2))) + buttons(action('Enviar notificação de teste', 'personal-test')) + status('test')),
  notifications('G3/regras', 'Regras por evento', 'Escolha um perfil geral e restrinja os eventos em cada canal.',
    'tudo recomendado mencoes-e-mensagens minimo opcoes-por-canal',
    setting('Perfil de eventos', ['Tudo', 'Recomendado', 'Menções e mensagens', 'Mínimo'], 'event-profile') +
      grid(...channels.map((channel, index) => setting('Eventos em ' + channel, ['Seguir perfil', 'Somente importantes', 'Nenhum'], 'channel-rule-' + index))), 'full'),
  notifications('G4/silenciar', 'Projetos, chats ou equipes silenciados', 'Adicione um alvo, procure na lista e remova o silêncio quando quiser.',
    'remover-silencio busca um-dia uma-semana ate-reativar', grid(setting('Conversa ou projeto', muteTargets, 'mute-target'),
      setting('Duração do silêncio', ['Um dia', 'Uma semana', 'Até reativar'], 'mute-duration')) +
      buttons(action('Silenciar item', 'mute')) + field('Buscar itens silenciados', 'mute-search', 'type="search"') +
      '<ul class="nexus-app-items mt-3" role="list" data-focus-mutes></ul>' + status('mutes'), 'full'),
  notifications('G5/agenda', 'Horários de foco', 'Escolha os dias e a janela de foco do exemplo.',
    'dias-uteis inicio fim fim-de-semana permitir-mencoes-de-clientes', grid(toggle('Dias úteis', 'focus-weekdays', true),
      field('Início do foco', 'focus-start', 'type="time" value="18:00"'), field('Fim do foco', 'focus-end', 'type="time" value="08:00"'),
      toggle('Fim de semana', 'focus-weekend'), toggle('Permitir menções de clientes', 'focus-clients', true))),
  notifications('G6/resumo', 'Resumo por e-mail', 'Defina a frequência e o horário do resumo de exemplo.',
    'desligado diario semanal horario', grid(setting('Frequência do resumo', ['Desligado', 'Diário', 'Semanal'], 'digest'),
      field('Horário do resumo', 'digest-time', 'type="time" value="09:00"'))),
  notifications('G7/som', 'Sons e indicadores', 'Ouça uma amostra local e escolha se a prévia mostra indicadores.',
    'sem-som toque estalo batida-suave reproduzir-amostra indicadores', grid(
      setting('Som de notificação', ['Sem som', 'Toque', 'Estalo', 'Batida suave'], 'sound'),
      toggle('Mostrar indicadores', 'badges', true)) + buttons(action('Reproduzir amostra', 'play-sound')) + status('sound')),
  notifications('G8/previa', 'Prévia de caixa de entrada', 'Veja os eventos que passariam pelas regras nesta demonstração.',
    'exemplos-de-notificacao', '<p data-focus-summary></p><ul class="nexus-app-items" role="list" data-focus-preview></ul>', 'full'),
  notifications('G9/rodape', 'Ações de preferências', 'Salve a configuração ou restaure as últimas preferências salvas.',
    'descartar salvar estado-salvo', footer('personal-notifications', 'Salvar preferências de notificação', action('Descartar preferências', 'discard-notifications')), 'full'),
];

export const personalSettingsFamilies = [
  { id: 'seguranca-da-conta', route: base + '/seguranca', title: 'Segurança da conta', description: 'Experimente senha, chaves e controles de sessão com dados fictícios.', examples: securityExamples },
  { id: 'cobranca-e-planos', route: base + '/planos', title: 'Cobrança e planos', description: 'Simule uma assinatura, consulte faturas e acompanhe o orçamento.', examples: billingExamples },
  { id: 'preferencias-de-notificacao', route: base + '/notificacoes', title: 'Preferências de notificação', description: 'Configure canais, períodos de foco, alertas e resumos em uma demonstração local.', examples: notificationExamples },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] }));
