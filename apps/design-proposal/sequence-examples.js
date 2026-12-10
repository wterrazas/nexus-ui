function example(reference, variants, title, description, markup) {
  return { id: reference.split('/').at(-1), reference, variants: variants.split(' '), title, description, markup };
}

function notices(group, items) {
  const prefix = 'notice-' + group;
  return `<div data-nexus-notices>
    <div class="nexus-notice-actions">${items.map(([id, label]) =>
      `<button type="button" class="btn btn-outline-secondary" data-notice-open="${prefix}-${id}">${label}</button>`).join('')}</div>
    <p class="mt-2 mb-0" role="status"></p>
    <dialog class="nexus-notice-dialog"><form>
      ${items.map(([id, label, body, options = {}]) => {
        const key = prefix + '-' + id;
        return `<fieldset id="${key}" data-notice-panel hidden disabled ${options.attributes ?? ''}>
          <legend id="${key}-title">${options.icon ? `<span aria-hidden="true" class="nexus-notice-icon text-${options.tone}-emphasis">${options.icon}</span>` : ''}${label}</legend>
          ${body}
          <div class="nexus-notice-actions mt-3">
            <button class="btn btn-${options.danger ? 'danger' : 'primary'}" type="submit" value="confirm">${options.action ?? 'Entendi'}</button>
            ${options.cancel ? '<button class="btn btn-outline-secondary" type="button" data-initial-focus data-notice-cancel>Cancelar</button>' : ''}
          </div>
        </fieldset>`;
      }).join('')}
      <button class="btn btn-outline-secondary mt-3" type="button" data-notice-close>Fechar aviso</button>
    </form></dialog>
  </div>`;
}

const noticeExamples = [
  example('AV-M109/G1/icones', 'sucesso erro aviso informacao pergunta', 'Avisos com ícones semânticos',
    'Abra avisos com mensagens de sucesso, erro, atenção, informação e pergunta.',
    notices('icons', [
      ['success', 'Sucesso', '<p>O relatório foi salvo.</p>', { icon: '✓', tone: 'success' }],
      ['error', 'Erro', '<p>A importação falhou. Confira o formato do arquivo.</p>', { icon: '×', tone: 'danger' }],
      ['warning', 'Aviso', '<p>O prazo termina amanhã.</p>', { icon: '!', tone: 'warning' }],
      ['info', 'Informação', '<p>A atualização está prevista para as 18h.</p>', { icon: 'ℹ', tone: 'info' }],
      ['question', 'Pergunta', '<p>Deseja conferir os dados agora?</p>', { icon: '?', tone: 'info', cancel: true, action: 'Confirmar' }],
    ])),
  example('AV-M109/G2/mensagens', 'mensagem-basica titulo-e-texto link-de-rodape conteudo-personalizado imagem',
    'Composição de mensagem', 'Apresente desde um comunicado curto até conteúdo com imagem e link.',
    notices('messages', [
      ['basic', 'Mensagem básica', 'Seu arquivo está pronto.'],
      ['detail', 'Revisão concluída', '<p>Os documentos revisados já estão disponíveis para a equipe.</p>'],
      ['link', 'Orientações para revisão', '<p>Consulte o checklist antes de enviar o relatório.</p><footer><a href="https://github.com/wterrazas/nexus-ui" target="_blank" rel="noopener">Documentação do Nexus UI (nova aba)</a></footer>'],
      ['custom', 'Resumo do envio', '<dl><dt>Documentos</dt><dd>3 incluídos</dd><dt>Destinatário</dt><dd>Equipe de operações</dd></dl>'],
      ['image', 'Local da visita', '<p>Encontre a equipe no pátio da central.</p><img src="/assets/workspace-courtyard.webp" alt="Pátio com plantas e entrada envidraçada">'],
    ])),
  example('AV-M109/G3/confirmacoes', 'excluir-projeto-ficticio alteracoes-pendentes fechar-e-fundo',
    'Modalidades de confirmação', 'Confirme ou cancele operações simuladas. O foco inicial fica em Cancelar nas ações com consequência.',
    notices('confirm', [
      ['delete', 'Excluir projeto fictício', '<p>Este é um projeto de demonstração. Confirme para simular a exclusão.</p>', { cancel: true, danger: true, action: 'Excluir projeto', attributes: 'data-result="Exclusão simulada."' }],
      ['discard', 'Alterações pendentes', '<p>Deseja sair e descartar as alterações deste exemplo?</p>', { cancel: true, action: 'Descartar alterações', attributes: 'data-result="Alterações descartadas na simulação."' }],
      ['backdrop', 'Fechar e fundo', '<p>Use Escape, Fechar aviso ou clique fora do diálogo.</p>', { attributes: 'data-backdrop' }],
    ])),
  example('AV-M109/G4/entrada', 'renomear compartilhar-por-e-mail-ficticio escolher-pasta adicionar-nota',
    'Avisos com campo', 'Preencha um dado para concluir a demonstração. Use dados fictícios.',
    notices('fields', [
      ['name', 'Renomear', '<label class="form-label">Novo nome <input class="form-control" required maxlength="80"></label>', { cancel: true, action: 'Salvar nome', attributes: 'data-result="Nome simulado:"' }],
      ['email', 'Compartilhar por e-mail fictício', '<label class="form-label">E-mail fictício <input class="form-control" type="email" required placeholder="equipe@example.com"></label>', { cancel: true, action: 'Simular envio', attributes: 'data-result="Destinatário simulado:"' }],
      ['folder', 'Escolher pasta', '<label class="form-label">Pasta <select class="form-select" required><option value="">Selecione</option><option>Operações</option><option>Planejamento</option></select></label>', { cancel: true, action: 'Selecionar', attributes: 'data-result="Pasta selecionada:"' }],
      ['note', 'Adicionar nota', '<label class="form-label">Nota <textarea class="form-control" required maxlength="240"></textarea></label>', { cancel: true, action: 'Adicionar', attributes: 'data-result="Nota registrada na simulação:"' }],
    ])),
  example('AV-M109/G5/fluxo', 'fechamento-automatico aviso-temporario publicacao-ficticia tres-etapas',
    'Duração, retorno e etapas', 'Experimente um diálogo temporizado, um aviso sem bloqueio e dois fluxos de confirmação.',
    notices('flow', [
      ['automatic', 'Fechamento automático', '<p>Este aviso fecha após 4,5 segundos. Você também pode fechá-lo agora.</p>', { attributes: 'data-auto' }],
      ['toast', 'Aviso temporário', '', { attributes: 'data-toast="Preferência salva na demonstração."' }],
      ['publish', 'Publicação fictícia', '<p>Simule o envio do boletim para revisão.</p>', { cancel: true, action: 'Simular publicação', attributes: 'data-result="Publicação simulada."' }],
      ['steps', 'Três etapas', '<p data-notice-step role="status">1 de 3 · Conferir dados</p>', { cancel: true, action: 'Continuar', attributes: 'data-steps data-result="Três etapas concluídas."' }],
    ])),
];

function divider(label, attributes = '') {
  return label
    ? `<div class="nexus-divider" ${attributes}><span>${label}</span></div>`
    : `<hr class="nexus-divider">`;
}

const dividerExamples = [
  example('AV-M110/G1/alinhamento', 'centralizado no-inicio no-fim linha-sem-rotulo',
    'Alinhamento do rótulo', 'Posicione o rótulo no centro ou nos limites lógicos da linha.',
    divider('Centralizado') + divider('No início', 'data-align="start"') + divider('No fim', 'data-align="end"') + divider('')),
  example('AV-M110/G2/linhas', 'solida tracejada pontilhada gradual destaque alerta',
    'Tipos de linha e cor', 'Varie o traço e use cores semânticas para destacar uma seção.',
    ['Sólida', 'Tracejada', 'Pontilhada', 'Gradual', 'Destaque', 'Alerta'].map(label =>
      divider(label, label === 'Gradual' ? 'data-gradual' : `data-line="${label.toLowerCase()}"`)).join('')),
  example('AV-M110/G3/rotulos', 'icone-de-secao data versao nome-de-grupo contagem',
    'Conteúdo em linha', 'Inclua metadados legíveis no rótulo.',
    ['<span aria-hidden="true">◆</span> Documentos', '<time datetime="2026-12-10">10 de dezembro</time>', 'Versão 2.1', 'Equipe de operações', 'Arquivos <span class="badge text-bg-secondary">3</span>'].map(label => divider(label)).join('')),
  example('AV-M110/G4/entrada', 'provedor-ficticio entrada-por-e-mail',
    'Alternativas de entrada', 'Mostre a escolha entre dois métodos de entrada demonstrativos.',
    '<details><summary>Continuar com provedor fictício</summary><p>Provedor de demonstração selecionado.</p></details>' + divider('Ou') +
    '<details><summary>Continuar por e-mail</summary><label class="form-label">E-mail fictício <input class="form-control" type="email" placeholder="equipe@example.com"></label></details>'),
  example('AV-M110/G5/conversa', 'dia-anterior dia-atual mensagens-ainda-nao-lidas',
    'Divisores em conversa', 'Marque mudanças de data e o início das mensagens ainda não lidas.',
    divider('<time datetime="2026-12-09">Ontem</time>') + '<p><strong>Joana</strong> · Recebi o relatório.</p>' +
    divider('<time datetime="2026-12-10">Hoje</time>') + '<p><strong>Rui</strong> · Também revisei as planilhas.</p>' +
    divider('Mensagens ainda não lidas', 'data-line="destaque"') + '<p><strong>Joana</strong> · A reunião foi confirmada.</p>'),
  example('AV-M110/G6/lista', 'vencidas da-semana pagas',
    'Divisores com contagem', 'Separe cobranças por situação com uma contagem em cada grupo.',
    [['Vencidas', ['Internet']], ['Da semana', ['Energia', 'Suporte']], ['Pagas', ['Telefonia']]].map(([label, entries]) =>
      divider(`${label} <span class="badge text-bg-secondary">${entries.length}</span>`, 'data-align="start"') +
      `<ul>${entries.map(entry => `<li>${entry}</li>`).join('')}</ul>`).join('')),
  example('AV-M110/G7/secoes', 'editar-briefing adicionar-dia adicionar-entrega',
    'Cabeçalhos de seção com ações', 'Mantenha a ação junto da seção a que se refere.',
    [['Briefing', 'Editar briefing', 'Resumo'], ['Agenda', 'Adicionar dia', 'Data'], ['Entregas', 'Adicionar entrega', 'Nome da entrega']].map(([label, action, field]) =>
      divider(label, 'data-align="start"') + `<details><summary>${action}</summary><label class="form-label">${field} <input class="form-control" ${field === 'Data' ? 'type="date"' : ''}></label></details>`).join('')),
  example('AV-M110/G8/vertical', 'entre-ferramentas entre-indicadores',
    'Divisores verticais', 'Separe ferramentas ou indicadores em uma linha que pode quebrar em telas estreitas.',
    '<div class="nexus-inline-tools"><details><summary>Filtros</summary><label><input type="checkbox"> Somente ativos</label></details><span class="nexus-vertical-rule" aria-hidden="true"></span><details><summary>Colunas</summary><label><input type="checkbox" checked> Status</label></details></div><div class="nexus-inline-tools mt-3"><span>12 abertas</span><span class="nexus-vertical-rule" aria-hidden="true"></span><span>8 concluídas</span></div>'),
];

function timeline(items, horizontal = false) {
  return `<ol class="nexus-sequence${horizontal ? ' nexus-sequence-horizontal' : ''}" role="list">${items.map(([date, title, text, current]) =>
    `<li${current ? ' aria-current="step"' : ''}><time datetime="2026-12-${date}">${date} de dezembro</time><strong>${title}</strong><small>${text}</small></li>`).join('')}</ol>`;
}

const timelineExamples = [
  example('AV-M111/G1/basica', 'eventos-com-data', 'Eventos com data', 'Organize eventos em ordem cronológica.',
    timeline([['07', 'Solicitação recebida', 'O chamado entrou na fila.'], ['08', 'Triagem concluída', 'A equipe iniciou a análise.'], ['10', 'Retorno enviado', 'A resposta foi registrada.']])),
  example('AV-M111/G2/icones', 'arquivo comentario pagamento', 'Tipos de atividade', 'Combine ícones e rótulos para identificar cada evento.',
    timeline([['07', '<span aria-hidden="true">▤</span> Arquivo anexado', 'Relatório de conferência'], ['08', '<span aria-hidden="true">◉</span> Comentário recebido', 'Revisão solicitada'], ['10', '<span aria-hidden="true">◆</span> Pagamento confirmado', 'Conciliação concluída']])),
  example('AV-M111/G3/avatares', 'avatar-e-metadados', 'Atividade por pessoa', 'Inclua avatar, identificação e descrição da atividade.',
    timeline([['09', '<span class="nexus-initials" aria-hidden="true">CL</span> Clara Lima', 'Operações · Revisou o briefing'], ['10', '<span class="nexus-initials" aria-hidden="true">RF</span> Raul Freitas', 'Qualidade · Validou os anexos']])),
  example('AV-M111/G4/progresso', 'aprovada producao-concluida em-revisao entrega-pendente', 'Etapas de entrega',
    'Identifique a etapa atual com texto e semântica de progresso.',
    timeline([['07', 'Aprovada', 'Concluída'], ['08', 'Produção concluída', 'Concluída'], ['10', 'Em revisão', 'Etapa atual', true], ['11', 'Entrega pendente', 'Previsão']])),
  example('AV-M111/G5/rastreamento', 'pedido preparacao coleta etapa-de-entrega', 'Rastreamento de remessa',
    'Informe os marcos concluídos da remessa e a última etapa prevista.',
    timeline([['07', 'Pedido registrado', 'Central de distribuição'], ['08', 'Preparação concluída', 'Volumes conferidos'], ['09', 'Coleta confirmada', 'Em trânsito', true], ['11', 'Etapa de entrega', 'Previsão de chegada']])),
  example('AV-M111/G6/horizontal', 'etapas-em-sequencia-horizontal', 'Linha do tempo horizontal',
    'Distribua as etapas lado a lado quando houver espaço. Em telas estreitas, mantenha a ordem em uma coluna.',
    timeline([['08', 'Planejamento', 'Escopo registrado'], ['09', 'Execução', 'Entrega preparada'], ['10', 'Validação', 'Etapa atual', true]], true)),
];

export const sequenceFamilies = [
  { id: 'confirmacoes', title: 'Confirmações e avisos', description: 'Apresente avisos, confirme ações e simule fluxos com diálogos acessíveis.', examples: noticeExamples },
  { id: 'separadores', title: 'Separadores com texto', description: 'Organize seções, listas, conversas e controles com linhas e rótulos.', examples: dividerExamples },
  { id: 'linha-do-tempo', title: 'Linha do tempo', description: 'Apresente eventos, atividades e etapas em ordem cronológica.', examples: timelineExamples },
].map(family => ({ ...family, modules: ['sequences'], wrapper: 'nexus-sequences', path: 'interacoes', layout: 'catalog-grid' }));
