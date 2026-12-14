import { example } from './chart-examples.js';
import { btn, buttons, table } from './dashboard-examples.js';
import { choose, grid, input } from './commerce-examples.js';

const access = (...args) => example('AV-M055', ...args);
const faq = (...args) => example('AV-M056', ...args);
const prices = (...args) => example('AV-M057', ...args);
const base = '/catalogo/paginas/area-pessoal';
const status = name => `<p class="nexus-dashboard-status mb-0" role="status" data-help-status="${name}"></p>`;
const action = (label, name, value = '', attrs = '') => btn(label, `data-help-action="${name}" data-value="${value}" ${attrs}`);
const destination = (label, route, file) => `<a class="d-inline-block py-1" href="${route}" data-example-file="${file}">${label}</a>`;
const roles = ['Leitor', 'Colaborador', 'Editor'];
const accessExamples = [
  access('G1/restricao', 'Página de acesso negado', 'Confira qual recurso precisa de permissão.',
    'erro-403 identidade-do-recurso', '<p><strong class="h4">403 · Acesso negado</strong></p><dl class="nexus-sale-facts"><div><dt>Recurso</dt><dd>Relatório de faturamento</dd></div><div><dt>Equipe</dt><dd>Estúdio Maré</dd></div></dl>', 'full'),
  access('G2/solicitar', 'Solicitação fictícia de acesso', 'Escolha o que precisa fazer e o motivo da solicitação.',
    'ver comentar editar selecao-de-necessidade', `<form data-demo-access>
      ${grid(choose('Permissão solicitada', ['Ver', 'Comentar', 'Editar'], 'data-access-permission'),
        choose('Necessidade de acesso', ['Selecione', 'Consulta pontual', 'Colaboração de projeto', 'Responsabilidade recorrente'], 'data-access-need'))}
      <button class="btn btn-primary mt-2" type="submit">Solicitar permissão fictícia</button>${status('access')}</form>`, 'full'),
  access('G3/papeis', 'Resumo de papéis e permissões', 'Compare o que os papéis demonstrativos permitem fazer.',
    'comparacao-de-capacidades', table('Capacidades por papel', ['Capacidade', ...roles], [
      ['Visualizar relatório', 'Sim', 'Sim', 'Sim'], ['Comentar no relatório', 'Por solicitação', 'Sim', 'Sim'],
      ['Editar dados de faturamento', 'Por solicitação', 'Por solicitação', 'Sim'],
    ]), 'full'),
  access('G4/alternativas', 'Ações durante a espera', 'Continue em uma área do catálogo ou consulte a central de ajuda.',
    'alternativas-de-navegacao', buttons(
      destination('Abrir painel', '/catalogo/relatorios/paineis/visao-geral', 'visao-geral'),
      destination('Abrir perguntas frequentes', base + '/perguntas-frequentes', 'perguntas-frequentes'),
    ), 'full'),
];

const topics = ['Convites', 'Planos', 'Autenticação', 'Calendário'];
const questions = [
  ['convite', 'Convites', 'Como acompanho um convite?', 'Abra a lista de usuários para consultar o estado dos convites antes de reenviar uma solicitação.'],
  ['papel', 'Convites', 'Quem define o papel de uma pessoa convidada?', 'A pessoa responsável pelo acesso define o papel. Use a menor permissão suficiente para o trabalho.'],
  ['planos', 'Planos', 'Onde comparo planos e vagas?', 'Abra Planos e preços e escolha o período, a moeda e o tamanho da equipe para comparar as ofertas.'],
  ['ciclo', 'Planos', 'Onde vejo o ciclo de cobrança?', 'A comparação informa se o preço considera um mês ou doze meses. A página de cobrança mostra o ciclo da assinatura demonstrativa.'],
  ['senha', 'Autenticação', 'Como altero a senha de teste?', 'Na página Alterar senha, siga as etapas de identificação, senha atual e confirmação. Use somente as credenciais fictícias mostradas no exemplo.'],
  ['segundo-fator', 'Autenticação', 'Onde configuro o segundo fator?', 'Abra Segurança da conta e consulte as opções de verificação e recuperação da demonstração.'],
  ['calendario', 'Calendário', 'Como encontro um compromisso no calendário?', 'Abra Agenda, escolha um período e use os filtros para localizar o compromisso.'],
  ['participantes', 'Calendário', 'Onde consulto os participantes de um evento?', 'Abra o detalhe do compromisso para ler o horário, a equipe e as pessoas convidadas.'],
];
const question = ([id, , title, answer]) => `<details class="nexus-dashboard-menu my-2" data-help-question id="ajuda-${id}">
  <summary class="py-1">${title}</summary><p class="mt-2">${answer}</p>
  ${buttons(action('Útil', 'helpful', 'yes', 'aria-pressed="false"'), action('Não útil', 'helpful', 'no', 'aria-pressed="false"'))}
  ${status('question')}</details>`;
const faqExamples = [
  faq('G1/busca', 'Busca de perguntas frequentes', 'Busque termos nas perguntas e respostas e refine por assunto.',
    'termo-livre convites planos autenticacao calendario', `<div data-help-search>${grid(input('Buscar perguntas', 'type="search" data-help-query'),
      choose('Assunto das perguntas', ['Todos', ...topics], 'data-help-topic'))}${status('search')}</div>`, 'full'),
  faq('G2/perguntas', 'Perguntas agrupadas com avaliação', 'Abra ou feche uma resposta e indique se ela ajudou.',
    'expandir recolher marcar-como-util marcar-como-nao-util', topics.map(topic =>
      `<div data-help-group="${topic}" class="mb-3"><h3 class="h5">${topic}</h3>${questions.filter(row => row[1] === topic).map(question).join('')}</div>`).join(''), 'full'),
  faq('G3/videos', 'Guias em vídeo', 'Escolha um trecho da vinheta demonstrativa da central de atendimento.',
    'lista-de-guias', `<div class="nexus-video-wrap" data-nexus-video>
      <div class="nexus-widget-body nexus-video-shell" data-video-shell>
        <video controls playsinline preload="metadata" aria-describedby="faq-guide-description" src="/assets/revisao-operacional.webm">Seu navegador não oferece reprodução de vídeo.</video></div>
      <p id="faq-guide-description" class="mt-2">Vinheta de 16 segundos. A câmera aproxima o pátio e a entrada da central. O vídeo tem trilha instrumental e títulos na imagem.</p>
      <ul class="nexus-video-notes" role="list">
        <li>${btn('Introdução da central', 'data-video-time="0"')}</li>
        <li>${btn('Entrada da equipe', 'data-video-time="4"')}</li>
        <li>${btn('Área de revisão', 'data-video-time="8"')}</li>
      </ul><p class="nexus-widget-status" role="status" data-video-status></p></div>`, 'full'),
  faq('G4/citadas', 'Perguntas em destaque', 'Os links abrem a resposta e levam o foco até a pergunta.',
    'links-para-perguntas-e-expansao-do-alvo', `<ul>${[questions[0], questions[2], questions[4]].map(([id, , title]) =>
      `<li><a class="d-inline-block py-1" href="#ajuda-${id}" data-help-anchor>${title}</a></li>`).join('')}</ul>`),
  faq('G5/apoio', 'Opções de atendimento', 'Conheça os canais da equipe demonstrativa de suporte.',
    'canais-de-contato-e-identidade-da-equipe', '<p><strong>Equipe de Operações</strong></p><ul><li>E-mail de exemplo <span class="text-break">suporte@example.invalid</span></li><li>Atendimento demonstrativo em dias úteis, das 9h às 17h.</li></ul>' +
    destination('Consultar apoio durante manutenção', base + '/manutencao#apoio-manutencao', 'manutencao')),
  faq('G6/estado', 'Estado do serviço', 'Confira o estado atual e os incidentes fictícios anteriores.',
    'operacao-normal historico-de-incidentes', '<p><strong>Operação normal</strong></p><details class="nexus-dashboard-menu"><summary class="py-1">Histórico de incidentes</summary><ul class="mt-2"><li>10/12/2026 · Atraso na sincronização da agenda · Resolvido.</li><li>03/12/2026 · Consulta de arquivos degradada · Resolvido.</li></ul></details>', 'full'),
];

const plans = [
  ['individual', 'Individual', 1, [1900, 2100, 1600], 'Para organizar o trabalho de uma pessoa.', ['Agenda e projetos', '1 GB de armazenamento', 'Atendimento padrão']],
  ['estudio', 'Estúdio', 12, [2900, 3200, 2500], 'Para equipes que compartilham projetos e aprovações.', ['Agenda e projetos', '20 GB de armazenamento', 'Atendimento padrão']],
  ['agencia', 'Agência', 40, [4200, 4600, 3600], 'Para equipes com vários clientes e fluxos de aprovação.', ['Agenda e projetos', '100 GB de armazenamento', 'Atendimento prioritário']],
];
const supplements = [
  ['storage', 'Armazenamento adicional', [500, 600, 400]],
  ['support', 'Suporte prioritário', [1200, 1400, 1000]],
  ['brand', 'Portal com marca própria', [1800, 2000, 1500]],
];
const currencies = ['EUR', 'USD', 'GBP'];
const offer = ([id, title, capacity, rates, intro, features]) => `<div data-price-plan="${id}" data-plan-name="${title}" data-capacity="${capacity}" data-rates="${rates.join(',')}">
  <p>${intro}</p><p><strong data-price-unit></strong></p><p data-price-total></p>
  <ul>${features.map(feature => `<li>${feature}</li>`).join('')}</ul>
  <p data-price-capacity></p>${buttons(action('Selecionar ' + title, 'plan', id, 'aria-pressed="false"'))}</div>`;
const comparison = [
  { cells: ['Agenda e projetos', 'Incluídos', 'Incluídos', 'Incluídos'], attrs: 'data-price-shared' },
  { cells: ['Período de teste', '14 dias', '14 dias', '14 dias'], attrs: 'data-price-shared' },
  ['Pessoas', '1', 'Até 12', 'Até 40'], ['Armazenamento', '1 GB', '20 GB', '100 GB'],
  ['Atendimento incluído', 'Padrão', 'Padrão', 'Prioritário'],
];
const priceExamples = [
  prices('G1/configuracao', 'Configuração da comparação de preço', 'Escolha período, moeda e quantidade de pessoas para recalcular a estimativa fictícia.',
    'mensal anual eur usd gbp quantidade-de-pessoas', `<div data-price-config>${grid(choose('Período de cobrança', ['Mensal', 'Anual'], 'data-price-period'),
      choose('Moeda dos preços', currencies, 'data-price-currency'),
      input('Quantidade de pessoas', 'type="number" min="1" max="100" value="1" required data-price-seats'))}${status('config')}</div>`, 'full'),
  prices('G2/individual', 'Oferta Individual', 'Compare o preço e o limite de uma pessoa.',
    'plano-com-aviso-de-capacidade', offer(plans[0])),
  prices('G3/estudio', 'Oferta Estúdio', 'Compare a oferta para equipes de até 12 pessoas.',
    'plano-intermediario', offer(plans[1])),
  prices('G4/agencia', 'Oferta Agência', 'Compare a oferta para equipes de até 40 pessoas.',
    'plano-avancado', offer(plans[2])),
  prices('G5/economia', 'Comparação de economia anual', 'Compare o valor de 12 cobranças mensais com a oferta anual para a equipe.',
    'exibir-valores-anuais', table('Economia anual na moeda escolhida', ['Plano', '12 mensalidades', 'Anual', 'Economia'],
      plans.map(([id, title]) => ({ attrs: `data-savings-plan="${id}"`,
        cells: [title, '<span data-savings-before></span>', '<span data-savings-after></span>', '<span data-savings-delta></span>'] }))), 'full'),
  prices('G6/complementos', 'Complementos de assinatura', 'Adicione opções de teste à estimativa da equipe.',
    'armazenamento suporte-prioritario portal-com-marca-propria', `<fieldset><legend class="h6">Complementos opcionais</legend>${grid(...supplements.map(([id, label, rates]) =>
      `<label><input class="form-check-input" type="checkbox" data-price-addon="${id}" data-rates="${rates.join(',')}"> ${label} <span data-addon-price></span></label>`))}</fieldset>`, 'full'),
  prices('G7/diferencas', 'Comparativo de planos', 'Mostre todos os recursos ou apenas o que muda de um plano para outro.',
    'todas-as-caracteristicas somente-diferencas', choose('Exibir características', ['Todas as características', 'Somente diferenças'], 'data-price-differences') +
    table('Características dos planos', ['Recurso', ...plans.map(plan => plan[1])], comparison), 'full'),
  prices('G8/perguntas', 'Perguntas de preço', 'Consulte as regras fictícias antes de escolher um teste.',
    'teste excesso-de-vagas convidados troca-de-plano', [
      ['Qual a duração do teste?', 'As três ofertas demonstram um período de teste de 14 dias.'],
      ['E se a equipe exceder as vagas?', 'Escolha um plano que comporte a equipe para gerar uma estimativa válida.'],
      ['Convidados ocupam vaga?', 'O exemplo considera apenas os membros informados na quantidade de pessoas.'],
      ['Posso trocar de plano?', 'Simule a troca selecionando outra oferta compatível com a equipe.'],
    ].map(([title, answer]) => `<details class="nexus-dashboard-menu my-2"><summary class="py-1">${title}</summary><p class="mb-0">${answer}</p></details>`).join(''), 'full'),
  prices('G9/teste', 'Início fictício de período de teste', 'Escolha uma oferta compatível para registrar o início de um teste local.',
    'chamada-para-avaliacao', '<p data-price-selected>Nenhum plano selecionado.</p>' +
    buttons(action('Iniciar teste fictício', 'trial')) + status('trial'), 'full'),
];

export const helpPricingFamilies = [
  { id: 'acesso-restrito', route: base + '/sem-acesso', title: 'Acesso restrito', description: 'Consulte o recurso restrito e simule a solicitação de permissão.', examples: accessExamples },
  { id: 'perguntas-frequentes', route: base + '/perguntas-frequentes', title: 'Perguntas frequentes', description: 'Busque orientações, avalie respostas e consulte a central de ajuda.', examples: faqExamples },
  { id: 'planos-e-precos', route: base + '/planos-e-precos', title: 'Planos e preços', description: 'Compare ofertas fictícias por período, moeda e tamanho da equipe.', examples: priceExamples },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] }));
