function example(source, key, variants, title, description, markup) {
  return { id: key.split('/').at(-1), reference: source + '/' + key, variants: variants.split(' '), title, description, markup };
}

const variants = source => (...args) => example(source, ...args);
const toggle = variants('AV-M127');
const auxiliary = variants('AV-M128');
const date = variants('AV-M129');
const status = '<p class="mb-0" role="status"></p>';
const button = (label, attrs = '') => `<button type="button" class="btn btn-outline-secondary" ${attrs}>${label}</button>`;
const input = (label, attrs) => `<label class="d-block">${label}<input class="form-control" ${attrs}></label>`;
const wrap = (content, attrs = '', layout = 'stack') => `<div class="nexus-extra-${layout}" ${attrs}>${content}</div>`;

function switchRow(label, attributes = '', description = '', state = false) {
  return `<label class="nexus-switch-row"><span class="form-switch">
    <input class="form-check-input" type="checkbox" role="switch" ${attributes}></span>
    <span><strong>${label}</strong>${description ? `<small>${description}</small>` : ''}${state ? '<small aria-hidden="true" data-switch-state></small>' : ''}</span>
  </label>`;
}

const switches = [
  toggle('G1/basicos', 'fim-de-semana som-de-notificacao backup-ativo-desabilitado auditoria-desabilitada barra-lateral-compacta',
    'Interruptores e estados', 'Compare opções disponíveis e bloqueadas.',
    wrap([
      switchRow('Atendimento no fim de semana'), switchRow('Som de notificação', 'checked'),
      switchRow('Backup ativo', 'checked disabled'), switchRow('Auditoria indisponível', 'disabled'),
      switchRow('Barra lateral compacta'),
    ].join(''), '', 'grid')),
  toggle('G2/descricoes', 'barra-compacta acesso-antecipado analise-de-uso', 'Interruptores com descrição',
    'Explique o efeito de cada preferência.',
    wrap([
      switchRow('Barra compacta', '', 'Reduz a largura da navegação nesta configuração fictícia.'),
      switchRow('Acesso antecipado', '', 'Exibe recursos de demonstração em avaliação.'),
      switchRow('Análise de uso', 'checked', 'Inclui contagens fictícias no relatório de adoção.'),
    ].join(''))),
  toggle('G3/dependencia', 'notificacoes-por-e-mail mencoes respostas resumo-semanal', 'Opções dependentes',
    'Ative notificações por e-mail para liberar as preferências de envio.',
    wrap(switchRow('Notificações por e-mail', 'data-switch-master') +
      `<fieldset data-switch-dependents disabled class="nexus-extra-stack"><legend class="h6">Preferências de envio</legend>
        ${switchRow('Menções', 'checked')}${switchRow('Respostas')}${switchRow('Resumo semanal')}</fieldset>`, 'data-nexus-switches')),
  toggle('G4/confirmacao', 'desabilitar-configuracao-de-dois-fatores-ficticia', 'Mudança com confirmação',
    'Confirme a mudança de uma configuração fictícia de dois fatores. Nenhuma configuração de conta é alterada.',
    wrap(switchRow('Dois fatores na demonstração', 'data-confirm-switch checked') +
      `<dialog class="nexus-switch-confirm" aria-labelledby="switch-confirm-title">
        <h3 class="h5" id="switch-confirm-title">Desativar os dois fatores da demonstração?</h3>
        <p>A alteração afeta somente este exemplo.</p>
        <form method="dialog" class="nexus-extra-actions">
          <button class="btn btn-outline-secondary" value="cancel" autofocus>Manter ativo</button>
          <button class="btn btn-primary" value="confirm">Confirmar desativação</button>
        </form></dialog>` + status, 'data-nexus-switches')),
  toggle('G5/rotulos', 'campanha-ativa reter-faturas manutencao', 'Estado textual',
    'Exiba o estado por escrito junto com o controle.',
    wrap([switchRow('Campanha ativa','checked','',true), switchRow('Reter faturas','','',true), switchRow('Manutenção','','',true)].join(''), 'data-nexus-switches')),
  toggle('G6/extras', 'controle-de-tempo faturamento portal-do-cliente biblioteca-de-arquivos', 'Complementos',
    'Selecione os módulos fictícios habilitados para a unidade.',
    wrap(['Controle de tempo','Faturamento','Portal do cliente','Biblioteca de arquivos'].map(label => switchRow(label)).join(''), '', 'grid')),
];

function stepper(id, label, min, max, value) {
  return `<div data-nexus-stepper><label for="${id}">${label}</label>
    <div class="nexus-extra-actions">
      ${button('−', `data-step="down" aria-label="Diminuir ${label.toLowerCase()}"`)}
      <input class="form-control nexus-step-value" type="number" id="${id}" min="${min}" max="${max}" value="${value}">
      ${button('+', `data-step="up" aria-label="Aumentar ${label.toLowerCase()}"`)}
    </div></div>`;
}

function inlineEntry(id, label, value, type = 'text') {
  return wrap(`<div><strong>${label}</strong> <span data-edit-value>${value}</span></div>
    <div>${button('Editar ' + label.toLowerCase(), 'data-edit-open')}</div>
    <form class="nexus-extra-stack" hidden><label for="local-edit-${id}">Novo valor de ${label.toLowerCase()}</label>
      <input id="local-edit-${id}" class="form-control" type="${type}" required maxlength="80">
      <div class="nexus-extra-actions"><button class="btn btn-primary">Salvar</button>${button('Cancelar', 'data-edit-cancel')}</div>
    </form>${status}`, 'data-nexus-inline-edit');
}

const colorOptions = [['Ciano','#2396aa'],['Verde','#397349'],['Violeta','#7656ac'],['Âmbar','#ae710c'],['Coral','#be5857']];
const auxiliaryExamples = [
  auxiliary('G1/contagem', 'contagem-de-pessoas percentual-de-desconto', 'Controle numérico incremental',
    'Ajuste números com os botões ou pelo próprio campo.',
    wrap(stepper('step-people','Pessoas',1,50,4) + stepper('step-discount','Desconto (%)',0,100,10), '', 'grid')),
  auxiliary('G2/avaliacao', 'uma-estrela duas-estrelas tres-estrelas quatro-estrelas cinco-estrelas',
    'Avaliação em campo', 'Selecione uma nota de uma a cinco estrelas.',
    `<fieldset><legend class="h6">Avaliação da demonstração</legend><div class="nexus-extra-stars">
      ${Array.from({ length: 5 }, (_, index) => {
        const number = index + 1;
        return `<label><span aria-hidden="true">★</span><input class="form-check-input" type="radio" name="extra-rating" value="${number}" aria-label="${number} ${number === 1 ? 'estrela' : 'estrelas'}"><small aria-hidden="true">${number}</small></label>`;
      }).join('')}</div></fieldset>`),
  auxiliary('G3/cor', 'cinco-cores-predefinidas cor-personalizada entrada-hexadecimal',
    'Seletor de cor', 'Use uma cor sugerida, escolha pelo controle do navegador ou digite o código hexadecimal.',
    wrap(`<div class="nexus-extra-actions">${colorOptions.map(([name,value], index) =>
      `<button class="btn btn-outline-secondary nexus-color-choice" type="button" data-color-value="${value}" aria-pressed="${index === 0}"><i style="--swatch:${value}" aria-hidden="true"></i>${name}</button>`).join('')}</div>
      ${input('Cor personalizada', 'type="color" value="#2396aa"')}
      ${input('Cor hexadecimal', 'type="text" value="#2396aa" maxlength="7"')}${status}`, 'data-nexus-color')),
  auxiliary('G4/pin', 'seis-digitos', 'Campo segmentado de código', 'Digite ou cole seis dígitos fictícios para testar o preenchimento.',
    `<form class="nexus-extra-stack" data-nexus-pin>
      <div class="nexus-pin" role="group" aria-label="Código de seis dígitos">
        ${Array.from({ length: 6 }, (_, index) => `<input class="form-control" type="text" inputmode="numeric" pattern="[0-9]" aria-label="Dígito ${index + 1}" maxlength="1" autocomplete="off" required>`).join('')}
      </div><div><button class="btn btn-primary">Conferir código fictício</button></div>${status}</form>`),
  auxiliary('G5/copiar', 'exibir-valor-ficticio copiar-valor-ficticio gerar-substituto-ficticio', 'Campo mascarado',
    'Mostre, copie ou substitua o valor de demonstração.',
    wrap(input('Valor fictício', 'type="password" value="DEMO-EXEMPLO" readonly autocomplete="off"') +
      `<div class="nexus-extra-actions">${button('Mostrar valor', 'data-token-action="show" aria-pressed="false"')}
        ${button('Copiar valor', 'data-token-action="copy"')}${button('Gerar substituto', 'data-token-action="new"')}</div>` + status, 'data-nexus-sample-token')),
  auxiliary('G6/edicao', 'cliente contato orcamento', 'Edição no contexto', 'Altere o campo no próprio cartão ou cancele a edição.',
    wrap(inlineEntry('client','Cliente','Aurora Digital') + inlineEntry('contact','Contato','ana@example.com','email') +
      inlineEntry('budget','Orçamento','R$ 2.400,00'))),
  auxiliary('G7/assinatura', 'desenhar desfazer limpar baixar-png digitar-nome-ficticio', 'Assinatura de demonstração',
    'Desenhe com mouse ou toque, ou use o campo de nome fictício pelo teclado. O PNG é gerado no navegador.',
    wrap(`<canvas class="nexus-signature" width="640" height="200" role="img" aria-label="Prévia da assinatura fictícia"></canvas>
      ${input('Nome fictício para assinatura', 'type="text" maxlength="48" autocomplete="off"')}
      <div class="nexus-extra-actions">${button('Desfazer traço', 'data-sign-action="undo" disabled')}
        ${button('Limpar assinatura', 'data-sign-action="clear"')}${button('Baixar PNG', 'data-sign-action="download" disabled')}</div>${status}`, 'data-nexus-signature')),
];

const months = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const dateExamples = [
  date('G1/data', 'dia-unico', 'Data única', 'Escolha um dia para a entrega.',
    input('Data da entrega', 'type="date" value="2026-12-11"')),
  date('G2/intervalo', 'data-inicial-e-final', 'Intervalo de datas', 'Escolha as datas inicial e final em ordem cronológica.',
    wrap(wrap(input('Data inicial', 'type="date"') + input('Data final', 'type="date"'), '', 'grid') + status, 'data-nexus-date-range')),
  date('G3/horario', 'data-e-hora horario', 'Seleção com horário', 'Compare data e hora combinadas com uma hora isolada.',
    wrap(input('Data e hora da reunião', 'type="datetime-local"') + input('Hora de abertura', 'type="time" value="09:00"'), '', 'grid')),
  date('G4/regras', 'dia-util-permitido selecao-de-varios-dias', 'Regras de seleção', 'Confira um dia útil e monte uma lista sem datas duplicadas.',
    wrap(input('Dia útil', 'type="date" data-weekday aria-describedby="extra-date-rules"') +
      input('Dia para a lista', 'type="date" data-multi-date required') + '<div>' + button('Adicionar dia', 'data-add-date') +
      '</div><ul class="nexus-extra-stack mb-0" aria-label="Datas adicionadas"></ul><p class="mb-0" role="status" id="extra-date-rules"></p>', 'data-nexus-date-rules')),
  date('G5/inline', 'calendario-com-mes-e-ano', 'Calendário incorporado', 'Escolha mês, ano e dia diretamente na página.',
    wrap(`<div class="nexus-extra-actions">
      <label for="calendar-month">Mês do calendário</label><select id="calendar-month" class="form-select w-auto" data-calendar-month>
        ${months.map((name,index) => `<option value="${index}"${index === 11 ? ' selected' : ''}>${name}</option>`).join('')}</select>
      <label for="calendar-year">Ano do calendário</label><select id="calendar-year" class="form-select w-auto" data-calendar-year>
        ${[2024,2025,2026,2027,2028,2029,2030].map(year => `<option${year === 2026 ? ' selected' : ''}>${year}</option>`).join('')}</select>
    </div><div class="nexus-calendar-grid" aria-hidden="true">${['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(day => `<span>${day}</span>`).join('')}</div>
    <div class="nexus-calendar-grid" data-calendar-days role="group" aria-label="Dias do mês"></div>${status}`, 'data-nexus-inline-calendar')),
  date('G6/nativos', 'data hora mes semana', 'Controles nativos', 'Compare as unidades de data oferecidas pelo navegador.',
    wrap(input('Data de referência', 'type="date"') + input('Horário de referência', 'type="time"') +
      input('Mês de referência', 'type="month"') + input('Semana de referência', 'type="week"'), '', 'grid')),
];

const formRoute = '/catalogo/formularios-e-tabelas/campos/';
export const fieldExtrasFamilies = [
  { id: 'alternadores', title: 'Alternadores', description: 'Configure preferências, estados dependentes e mudanças com confirmação.', examples: switches },
  { id: 'auxiliares', title: 'Recursos auxiliares', description: 'Use controles numéricos, cores, códigos, edição local e assinatura de demonstração.', examples: auxiliaryExamples },
  { id: 'datas', title: 'Seletores de data e hora', description: 'Selecione datas, intervalos e horários com controles nativos e calendário.', examples: dateExamples },
].map(family => ({ ...family, route: formRoute + family.id, modules: ['field-extras'], layout: 'catalog-grid', wrapper: 'nexus-field-extras' }));
