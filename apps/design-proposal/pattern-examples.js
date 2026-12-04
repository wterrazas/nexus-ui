function example(id, reference, variants, title, description, markup) {
  return { id, reference, variants: variants.split(' '), title, description, markup };
}

function accordion(id, panels, options = {}) {
  const { opened = [], independent = false, style = '' } = options;
  return `<div class="nexus-accordion" data-style="${style}">
    ${panels.map(([title, content], index) => `<details${independent ? '' : ' name="' + id + '"'}${opened.includes(index) ? ' open' : ''}>
      <summary>${title}</summary><div class="nexus-accordion-panel">${content}</div></details>`).join('')}
  </div>`;
}

const workflow = [
  ['Recebimento', '<p>O atendimento recebe o chamado e confirma a unidade solicitante.</p>'],
  ['Triagem', '<p>A equipe identifica o impacto, a urgência e o serviço responsável.</p>'],
  ['Encaminhamento', '<p>O chamado segue para a fila da equipe que pode resolvê-lo.</p>'],
  ['Conclusão', '<p>O analista registra o resultado e devolve o protocolo ao solicitante.</p>'],
];

const accordionFamily = {
  id: 'sanfona',
  title: 'Sanfona',
  description: 'Organize informações de uma mesma tarefa em painéis que abrem sob demanda.',
  examples: [
    example('padrao', 'AV-M083/G1/padrao', 'painel-1-aberto-inicialmente painel-2-fechado painel-3-fechado painel-4-fechado',
      'Sanfona padrão', 'Ao abrir uma etapa, as demais se fecham.', accordion('workflow-standard', workflow, { opened: [0] })),
    example('sem-contorno', 'AV-M083/G2/sem-contorno', 'painel-1 painel-2 painel-3 painel-4',
      'Sanfona sem contorno', 'Use separadores quando a lista já estiver contida em uma superfície.',
      accordion('workflow-flush', [
        ['Conta e acesso', '<p>O acesso depende de aprovação da pessoa responsável pela unidade.</p>'],
        ['Horário de atendimento', '<p>A triagem ocorre em dias úteis, das 8h às 18h.</p>'],
        ['Prorrogação', '<p>Solicite a prorrogação pelo protocolo antes do vencimento.</p>'],
        ['Histórico', '<p>O histórico registra as atualizações de responsável e prazo.</p>'],
      ], { style: 'flush' })),
    example('simultaneos', 'AV-M083/G3/simultaneos', 'painel-1-aberto-inicialmente painel-2-aberto-inicialmente painel-3-fechado',
      'Painéis simultâneos', 'Mantenha dados de comparação visíveis em mais de um painel.',
      accordion('workflow-simultaneous', [
        ['Prazo de triagem', '<p>Até quatro horas úteis após o recebimento.</p>'],
        ['Prazo de atendimento', '<p>Até dois dias úteis após o encaminhamento.</p>'],
        ['Exceções de prazo', '<p>O prazo muda quando há dependência de outra unidade.</p>'],
      ], { opened: [0, 1], independent: true })),
    example('conteudo', 'AV-M083/G4/conteudo', 'painel-com-acoes segundo-painel terceiro-painel',
      'Conteúdo rico em sanfona', 'Combine texto, ações e uma lista de conferência.',
      accordion('workflow-rich', [
        ['Conferência inicial', `<div class="nexus-pattern-stack" data-nexus-disclosures>
          <p>Confirme os documentos necessários antes de encaminhar o pedido.</p>
          <div><button class="btn btn-outline-secondary" type="button" data-nexus-disclosure aria-controls="accordion-checklist" aria-expanded="false">Ver lista de conferência</button></div>
          <ul class="nexus-pattern-panel ps-4" id="accordion-checklist" hidden><li>Protocolo da unidade</li><li>Comprovante de abertura</li></ul>
        </div>`],
        ['Registro de evidências', '<p>Anexe comprovantes e identifique o período a que se referem.</p>'],
        ['Revisão de qualidade', '<p>Registre a conclusão depois de conferir os documentos e o prazo.</p>'],
      ], { opened: [0] })),
  ],
};

function disclosure(label, controls, options = {}) {
  const { link = false, expanded = '' } = options;
  const attributes = 'data-nexus-disclosure aria-controls="' + controls + '" aria-expanded="false"' +
    (expanded ? ' data-collapsed-label="' + label + '" data-expanded-label="' + expanded + '"' : '');
  return link
    ? '<a href="#' + controls + '" ' + attributes + ' role="button">' + label + '</a>'
    : '<button type="button" class="btn btn-outline-secondary" ' + attributes + '>' + label + '</button>';
}

function panel(id, content, horizontal = false) {
  return '<div class="nexus-pattern-panel" id="' + id + '"' + (horizontal ? ' data-layout="horizontal"' : '') +
    ' hidden>' + content + '</div>';
}

const disclosureFamily = {
  id: 'conteudo-expansivel',
  title: 'Conteúdo expansível',
  description: 'Revele detalhes sem mudar de página. Os controles indicam quais regiões estão abertas.',
  examples: [
    example('disparadores', 'AV-M088/G1/disparadores', 'botao link-de-termos',
      'Dois disparadores para o mesmo conteúdo', 'O botão e o link de termos mantêm o estado sincronizado.',
      `<div data-nexus-disclosures><div class="nexus-pattern-actions">
        ${disclosure('Mostrar condições', 'disclosure-terms')}
        ${disclosure('Termos do atendimento', 'disclosure-terms', { link: true })}
      </div>${panel('disclosure-terms', 'O prazo começa após o recebimento dos documentos obrigatórios.')}</div>`),
    example('horizontal', 'AV-M088/G2/horizontal', 'painel-horizontal',
      'Expansão horizontal', 'Revele um painel curto a partir do início da linha.',
      `<div data-nexus-disclosures><div class="nexus-pattern-actions">${disclosure('Alternar resumo lateral', 'disclosure-sidebar')}</div>
        ${panel('disclosure-sidebar', 'Responsável atual: atendimento regional. Prioridade: alta.', true)}</div>`),
    example('multiplos', 'AV-M088/G3/multiplos', 'primeiro-painel segundo-painel ambos',
      'Controle de múltiplos alvos', 'Abra cada detalhe isoladamente ou controle ambos pelo mesmo botão.',
      `<div data-nexus-disclosures class="nexus-pattern-stack">
        <div class="nexus-pattern-actions">
          ${disclosure('Equipe', 'disclosure-team')}
          ${disclosure('Prazo', 'disclosure-deadline')}
          ${disclosure('Ambos', 'disclosure-team disclosure-deadline')}
        </div>
        ${panel('disclosure-team', 'Equipe: atendimento regional.')}
        ${panel('disclosure-deadline', 'Prazo: dois dias úteis.')}
      </div>`),
    example('mais', 'AV-M088/G4/mais', 'exibir-mais',
      'Revelar conteúdo complementar', 'O rótulo indica a próxima ação disponível.',
      `<div data-nexus-disclosures class="nexus-pattern-stack"><div>
        ${disclosure('Exibir mais', 'disclosure-extra', { expanded: 'Exibir menos' })}
      </div>${panel('disclosure-extra', 'Houve três atualizações no chamado desde a abertura, incluindo a confirmação da unidade.')}</div>`),
    example('linha', 'AV-M088/G5/linha', 'detalhes-do-registro-na-tabela',
      'Detalhes abaixo da linha', 'Mantenha os detalhes junto ao registro no corpo da tabela.',
      `<div data-nexus-disclosures><table class="table nexus-badge-table"><caption class="visually-hidden">Solicitações em acompanhamento</caption>
        <thead><tr><th scope="col">Protocolo</th><th scope="col">Ação</th></tr></thead>
        <tbody><tr><th scope="row">NX-248</th><td>${disclosure('Detalhes do registro', 'disclosure-row')}</td></tr>
        <tr id="disclosure-row" hidden><td colspan="2">Solicitação de manutenção da unidade regional. Atendimento previsto para quarta-feira.</td></tr></tbody>
      </table></div>`),
    example('opcoes', 'AV-M088/G6/opcoes', 'painel-de-opcoes-avancadas',
      'Opções adicionais em formulário', 'Preferências digitadas continuam disponíveis ao reabrir o painel.',
      `<div data-nexus-disclosures class="nexus-pattern-stack"><div>
        ${disclosure('Opções avançadas', 'disclosure-settings')}
      </div>${panel('disclosure-settings', '<fieldset><legend class="h6">Preferências de revisão</legend><label class="form-label" for="disclosure-notes">Observação</label><input class="form-control" id="disclosure-notes" name="notes"></fieldset>')}</div>`),
  ],
};

const tones = [
  ['primary', 'Aberta'], ['secondary', 'Em triagem'], ['success', 'Concluída'],
  ['info', 'Em acompanhamento'], ['warning', 'Prazo próximo'], ['danger', 'Vencida'], ['light', 'Rascunho'],
];

function badge(tone, label, { style = 'soft', shape = '', icon = '' } = {}) {
  return `<span class="nexus-badge" data-tone="${tone}" data-style="${style}"${shape ? ' data-shape="' + shape + '"' : ''}>${icon ? '<span aria-hidden="true">' + icon + '</span> ' : ''}${label}</span>`;
}

function badges(indices, options) {
  return '<div class="nexus-pattern-actions">' + indices.map(index => badge(...tones[index], options)).join('') + '</div>';
}

const badgeFamily = {
  id: 'etiquetas',
  title: 'Etiquetas de status',
  description: 'Identifique estado, categoria ou quantidade em títulos, formulários e tabelas.',
  examples: [
    example('solidas', 'AV-M085/G1/solidas', 'primaria secundaria sucesso informacao aviso perigo clara',
      'Etiquetas sólidas', 'Use o peso visual da cor preenchida para estados relevantes.',
      badges([0, 1, 2, 3, 4, 5, 6], { style: 'solid' })),
    example('suaves', 'AV-M085/G2/suaves', 'primaria secundaria sucesso informacao aviso perigo',
      'Etiquetas suaves', 'Use fundos suaves quando vários estados aparecem juntos.',
      badges([0, 1, 2, 3, 4, 5])),
    example('capsulas', 'AV-M085/G3/capsulas', 'primaria sucesso aviso perigo',
      'Etiquetas em cápsula', 'A cápsula identifica estados curtos com o mesmo peso visual.',
      badges([0, 2, 4, 5], { shape: 'pill', style: 'solid' })),
    example('icones', 'AV-M085/G3/icones', 'sucesso primaria informacao perigo',
      'Etiquetas com ícone', 'O símbolo reforça o estado descrito pelo texto.',
      '<div class="nexus-pattern-actions">' + [[2, '✓'], [0, '→'], [3, 'i'], [5, '!']]
        .map(([index, icon]) => badge(...tones[index], { icon })).join('') + '</div>'),
    example('contadores', 'AV-M085/G4/contadores', 'contador-primario contador-secundario-suave escuro capsula-de-perigo capsula-primaria',
      'Contadores e indicadores', 'A quantidade aparece junto ao nome da fila correspondente.',
      `<div class="nexus-pattern-actions">
        ${badge('primary', '8 abertas', { style: 'solid' })}
        ${badge('secondary', '4 em triagem')}
        ${badge('dark', '12 arquivadas', { style: 'solid' })}
        ${badge('danger', '2 vencidas', { shape: 'pill', style: 'solid' })}
        ${badge('primary', '3 novas', { shape: 'pill', style: 'solid' })}
      </div>`),
    example('titulos', 'AV-M085/G5/titulos', 'informacao-suave sucesso-junto-a-titulo sucesso-junto-a-rotulo clara perigo-suave',
      'Etiquetas junto a títulos e rótulos', 'Associe a informação auxiliar ao elemento a que ela se refere.',
      `<div class="nexus-pattern-stack">
        <h3 class="h5">Central de solicitações ${badge('info', 'Em operação')}</h3>
        <h3 class="h5">Unidade regional ${badge('success', 'Verificada', { style: 'solid' })}</h3>
        <div><label class="form-label" for="badge-protocol">Protocolo ${badge('success', 'Validado')}</label>
          <input id="badge-protocol" class="form-control" value="NX-0248" readonly></div>
        <div>Exportação ${badge('light', 'Rascunho')} ${badge('danger', 'Pendente')}</div>
      </div>`),
    example('tags', 'AV-M085/G6/tags', 'primeira-tag-removivel segunda-tag-removivel terceira-tag-removivel',
      'Tags editáveis', 'Adicione uma classificação e remova qualquer etiqueta pelo botão correspondente.',
      `<form data-nexus-tags class="nexus-pattern-stack" novalidate>
        <ul class="nexus-tags-list" data-tag-list aria-label="Etiquetas atuais">
          ${['Infraestrutura', 'Unidade regional', 'Prioridade'].map(name =>
            '<li>' + name + '<button type="button" class="nexus-tag-remove" data-tag-remove="' + name +
            '" aria-label="Remover etiqueta ' + name + '">×</button></li>').join('')}
        </ul>
        <div><label class="form-label" for="badge-tag">Nova etiqueta</label>
          <div class="nexus-pattern-actions"><input id="badge-tag" class="form-control w-auto" data-tag-input maxlength="48">
          <button class="btn btn-outline-secondary" type="submit">Adicionar etiqueta</button></div>
        </div>
        <p class="nexus-pattern-status" role="status"></p>
      </form>`),
    example('tabela', 'AV-M085/G7/tabela', 'perigo primaria sucesso secundaria',
      'Etiquetas em linhas', 'A coluna de situação mantém texto visível em todos os estados.',
      `<table class="table nexus-badge-table"><caption class="visually-hidden">Situação dos chamados</caption>
        <thead><tr><th scope="col">Chamado</th><th scope="col">Situação</th></tr></thead><tbody>
        ${[5, 0, 2, 1].map((tone, index) => '<tr><th scope="row">NX-' + (249 + index) + '</th><td>' + badge(...tones[tone]) + '</td></tr>').join('')}
      </tbody></table>`),
  ],
};

function notice({ label, title, text, tone = '', position = '', action = '', duration = 0, record = '' }) {
  const positionAttribute = position ? ' data-position="' + position + '"' : '';
  const result = title || label;
  return `<div data-nexus-notice>
    ${record ? '<p class="nexus-pattern-status" data-notice-record>' + record + '</p>' : ''}
    <button class="btn btn-outline-secondary" type="button" data-notice-open>${label}</button>
    <article class="nexus-notice-card" aria-label="${result}" data-notice-card data-tone="${tone}" data-duration="${duration}"${positionAttribute} hidden>
      <div class="nexus-notice-header">${title || '<span data-notice-message>' + text + '</span>'}
        <button class="nexus-notice-close" type="button" data-notice-result="Aviso fechado." aria-label="Fechar aviso de ${result}">×</button>
      </div>
      ${title ? '<p data-notice-message>' + text + '</p>' : ''}
      ${action}
    </article>
    <span class="visually-hidden" data-notice-announcer aria-live="polite" aria-atomic="true"></span>
    <p class="nexus-pattern-status" role="status"></p>
  </div>`;
}

const noticeFamily = {
  id: 'avisos-temporarios',
  title: 'Avisos temporários',
  description: 'Comunique mudanças pontuais e preserve o tempo de interação quando houver ações no aviso.',
  examples: [
    example('basicos', 'AV-M099/G1/basicos', 'cabecalho-com-status-e-corpo mensagem-compacta',
      'Avisos básicos', 'Compare uma atualização com título e corpo a uma confirmação compacta.',
      '<div class="nexus-pattern-stack">' + notice({ label: 'Ver aviso com título', title: 'Registro atualizado', text: 'A atualização entrou no histórico do chamado.', tone: 'success' })
      + notice({ label: 'Ver aviso compacto', text: 'Rascunho salvo.', duration: 6000 }) + '</div>'),
    example('cores', 'AV-M099/G2/cores', 'sucesso aviso perigo',
      'Avisos semânticos', 'As mensagens indicam sucesso, atenção e falha também pelo texto.',
      '<div class="nexus-pattern-stack">' + [
        ['success', 'Mostrar sucesso', 'Importação concluída', 'Os registros foram adicionados à fila.'],
        ['warning', 'Mostrar atenção', 'Revisão necessária', 'Dois registros precisam de conferência.'],
        ['danger', 'Mostrar falha', 'Importação interrompida', 'O arquivo está vazio. Selecione outro arquivo.'],
      ].map(([tone, label, title, text]) => notice({ tone, label, title, text })).join('') + '</div>'),
    example('acoes', 'AV-M099/G3/acoes', 'comentario-com-resposta-e-adiar arquivo-com-desfazer',
      'Avisos com identidade e ação', 'O aviso permanece aberto enquanto a pessoa escreve uma resposta ou desfaz uma ação.',
      '<div class="nexus-pattern-stack">' + notice({ label: 'Receber comentário', title: 'Camila Rocha comentou', text: 'O protocolo precisa do comprovante de abertura.',
        action: '<form class="nexus-pattern-stack"><label class="form-label">Resposta<input class="form-control" name="reply" required maxlength="140"></label>' +
          '<div class="nexus-pattern-actions"><button class="btn btn-outline-secondary" type="submit">Responder</button>' +
          '<button class="btn btn-outline-secondary" type="button" data-notice-result="Comentário adiado.">Adiar</button></div></form>' })
      + notice({ label: 'Arquivar minuta', title: 'Minuta arquivada', text: 'A minuta foi movida para o arquivo.', record: 'Minuta NX-048 na fila ativa',
        action: '<div><button class="btn btn-outline-secondary" type="button" data-notice-undo data-notice-result="Arquivamento desfeito.">Desfazer</button></div>' }) + '</div>'),
    example('disparos', 'AV-M099/G4/disparos', 'envio-ficticio envio-de-arquivos arquivamento-ficticio comentario',
      'Avisos acionados na demonstração', 'Cada ação simulada produz um resultado próprio.',
      '<div class="nexus-pattern-stack">' + [
        ['Simular envio', 'Solicitação enviada', 'Foi gerado o protocolo NX-248.'],
        ['Simular envio de arquivos', 'Dois arquivos recebidos', 'Os anexos estão disponíveis para conferência.'],
        ['Simular arquivamento', 'Item arquivado', 'O item permanece acessível pelo histórico.'],
        ['Simular comentário', 'Novo comentário', 'A equipe de triagem atualizou o chamado.'],
      ].map(([label, title, text]) => notice({ label, title, text })).join('') + '</div>'),
    example('posicao', 'AV-M099/G4/posicao', 'topo-no-inicio topo-ao-centro topo-no-fim base-no-inicio base-no-fim',
      'Posicionamento da região de avisos', 'Teste a posição na janela. Início e fim acompanham a direção do documento.',
      '<div class="nexus-pattern-actions">' + [
        ['top-start', 'Topo no início'], ['top-center', 'Topo ao centro'], ['top-end', 'Topo no fim'],
        ['bottom-start', 'Base no início'], ['bottom-end', 'Base no fim'],
      ].map(([position, label]) => notice({ position, label, title: 'Aviso · ' + label, text: 'Posição de demonstração.' })).join('') + '</div>'),
  ],
};

export const patternFamilies = [accordionFamily, disclosureFamily, badgeFamily, noticeFamily].map(family => ({
  ...family, module: 'patterns', wrapper: 'nexus-patterns',
}));
