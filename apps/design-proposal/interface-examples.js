import { menu } from './navigation-examples.js';

function interfaceExample(reference, variants, title, description, markup) {
  return { id: reference.split('/').pop(), reference, variants: variants.split(' '), title, description, markup };
}

function control(label, message, { tone = 'secondary', outline = false, size = '', icon = '', iconOnly = false, end = false, extra = '' } = {}) {
  const glyph = icon ? `<span aria-hidden="true" class="nexus-control-symbol${end ? ' nexus-control-forward' : ''}">${icon}</span>` : '';
  return `<button type="button" class="btn${size ? ' btn-' + size : ''}${icon ? ' nexus-control-icon' : ''}" data-control-tone="${tone}"${outline ? ' data-control-outline' : ''}${iconOnly ? ' aria-label="' + label + '"' : ''}${message ? ' data-control-message="' + message + '"' : ''} ${extra}>
    ${iconOnly ? glyph : end ? label + glyph : glyph + label}
  </button>`;
}

function controlRow(items) {
  return '<div class="nexus-control-row">' + items.join('') + '</div>';
}

function controlDemo(content, initial = '') {
  return `<div class="nexus-interface" data-control-actions>${content}<p class="nexus-control-status" role="status">${initial}</p></div>`;
}

function controlOptions(id, legend, choices) {
  return `<fieldset><legend class="h6">${legend}</legend><div class="nexus-control-row">
    ${choices.map(([value, label], index) => `<div>
      <input class="visually-hidden nexus-control-choice" data-control-option="${label} selecionado." type="radio" name="${id}" id="${id}-${value}" value="${value}"${index === 0 ? ' checked' : ''}>
      <label class="btn" data-control-tone="secondary" data-control-outline for="${id}-${value}">${label}</label>
    </div>`).join('')}
  </div></fieldset>`;
}

const roleButtons = [
  ['primary', 'Primária'], ['secondary', 'Secundária'], ['success', 'Sucesso'], ['info', 'Informação'], ['warning', 'Aviso'], ['danger', 'Perigo'],
];

const actionToolbar = [
  ['Negrito', 'B', 'bold'], ['Itálico', 'I', 'italic'], ['Sublinhado', 'U', 'underline'],
];

const legacyActions = [
  '<button type="button" class="btn btn-primary" data-control-tone="primary" data-control-message="Alteração salva.">Salvar alteração</button>',
  '<button type="button" class="btn btn-outline-secondary" data-control-tone="secondary" data-control-outline data-control-message="Alteração disponível para revisão.">Revisar</button>',
  '<button type="button" class="btn btn-outline-danger" data-control-tone="danger" data-control-outline data-control-message="Ação cancelada.">Cancelar</button>',
  '<button type="button" class="btn btn-outline-secondary" data-control-tone="secondary" data-control-outline disabled>Indisponível</button>',
];

const buttonExamples = [
  interfaceExample('AV-M086/G1/solidos', 'contraste primaria secundaria sucesso informacao aviso perigo discreta link',
    'Sólidos', 'Cores semânticas e ação de contraste.',
    controlDemo(controlRow([
      ['contrast', 'Contraste'], ...roleButtons, ['quiet', 'Sutil'], ['link', 'Link'],
    ].map(([tone, label]) => control(label, label + ' selecionada.', { tone }))) +
      '<details class="nexus-button-demo-extra"><summary>Testar ações de exemplo</summary>' + controlRow(legacyActions) + '</details>')),
  interfaceExample('AV-M086/G2/contorno', 'primaria secundaria sucesso informacao aviso perigo',
    'Contorno', 'Alternativas para ações secundárias.',
    controlDemo(controlRow(roleButtons.map(([tone, label]) => control(label, label + ' selecionada.', { tone, outline: true }))))),
  interfaceExample('AV-M086/G3/tamanhos', 'contraste-pequeno contraste-padrao contraste-grande discreto-pequeno discreto-padrao discreto-grande',
    'Tamanhos', 'Pequeno, padrão e grande.',
    controlDemo(['contrast', 'quiet'].map((tone, index) => controlRow([['sm', 'Pequeno'], ['', 'Padrão'], ['lg', 'Grande']].map(
      ([size, label]) => control(label, 'Tamanho ' + label.toLowerCase() + ' selecionado.', { tone, size, extra: 'aria-label="' + (index ? 'Discreto' : 'Contraste') + ' · ' + label + '"' }),
    ))).join(''))),
  interfaceExample('AV-M086/G4/com-rotulo', 'adicao-antes-do-texto filtro-antes-do-texto exportacao-antes-do-texto continuacao-depois-do-texto',
    'Com ícones', 'Ações com texto e símbolos de apoio.',
    controlDemo(controlRow([
      control('Novo registro', 'Item adicionado.', { icon: '+', tone: 'contrast' }),
      control('Filtrar', 'Filtro selecionado.', { icon: '≡' }),
      control('Exportar', 'Exportação selecionada.', { icon: '↓' }),
      control('Continuar', 'Próxima etapa selecionada.', { icon: '→', end: true }),
    ]))),
  interfaceExample('AV-M086/G4/so-icone', 'adicao-em-contraste edicao-discreta compartilhamento-discreto remocao-em-contorno mais-opcoes-pequenas',
    'Ação apenas com ícone', 'Cada símbolo tem um nome acessível que identifica seu comando.',
    controlDemo(controlRow([
      control('Adicionar item', 'Item adicionado.', { icon: '+', iconOnly: true, tone: 'contrast' }),
      control('Editar item', 'Edição selecionada.', { icon: '✎', iconOnly: true, tone: 'quiet' }),
      control('Compartilhar item', 'Compartilhamento selecionado.', { icon: '↗', iconOnly: true, tone: 'quiet' }),
      control('Remover item', 'Item removido nesta demonstração.', { icon: '×', iconOnly: true, tone: 'danger', outline: true }),
      control('Mais opções', 'Opções adicionais selecionadas.', { icon: '⋯', iconOnly: true, size: 'sm' }),
    ]))),
  interfaceExample('AV-M086/G5/estados', 'pressionada desabilitada-em-contraste desabilitada-discreta carregamento-temporario alternancia',
    'Estados', 'Ativo, desabilitado, carregando e alternável.',
    controlDemo(controlRow([
      control('Seleção inicial', 'Realce', { tone: 'primary', extra: 'aria-pressed="true"' }),
      control('Ação bloqueada', '', { tone: 'contrast', extra: 'disabled' }),
      control('Ação discreta bloqueada', '', { tone: 'quiet', extra: 'disabled' }),
      control('Fixar registro', 'Registro fixado', { extra: 'aria-pressed="false"' }),
    ])) + `<div class="nexus-loading mt-2" data-nexus-loading>
      <div data-loading-region><button class="btn btn-outline-secondary nexus-loading-task" type="button" data-loading-trigger data-loading-start="Salvando registro." data-loading-done="Registro salvo.">
        <span class="nexus-loading-slot"><span data-loading-indicator hidden><span class="spinner-border spinner-border-sm" aria-hidden="true"></span></span></span>
        Salvar registro
      </button></div><p class="nexus-loading-status" role="status"></p>
    </div>`),
  interfaceExample('AV-M086/G6/alinhamento', 'inicio centro fim', 'Ações de alinhamento agrupadas',
    'Use as setas nas opções para mudar o alinhamento do texto.',
    controlDemo(controlOptions('control-alignment', 'Alinhamento', [['start', 'Início'], ['center', 'Centro'], ['end', 'Fim']]) +
      '<p class="nexus-control-preview" data-control-preview>Resumo das solicitações.</p>')),
  interfaceExample('AV-M086/G6/segmentos', 'semana mes ano', 'Opções de período',
    'Escolha um período para acompanhar a fila.', controlDemo(controlOptions('control-period', 'Período', [['week', 'Semana'], ['month', 'Mês'], ['year', 'Ano']]))),
  interfaceExample('AV-M086/G7/dividido', 'acao-principal disparador-separado', 'Ação dividida',
    'Envie diretamente ou abra as opções adicionais.',
    menu('control-split', 'Opções de envio', [['Salvar rascunho', 'Rascunho salvo.'], ['Pré-visualizar', 'Prévia aberta.']], { primary: 'Enviar relatório' })),
  interfaceExample('AV-M086/G7/menu', 'disparador-unico', 'Ação discreta com menu',
    'Encontre ações secundárias do relatório.',
    menu('control-menu', 'Ações secundárias', [['Duplicar relatório', 'Relatório duplicado.'], ['Arquivar relatório', 'Relatório arquivado.']], { size: 'sm', quiet: true })),
  interfaceExample('AV-M086/G8/ferramentas', 'negrito italico sublinhado link midia', 'Barra de ferramentas',
    'Aplique formatação e alterne a inclusão de link ou mídia na prévia.',
    controlDemo(controlRow([
      ...actionToolbar.map(([label, icon, format]) => control(label, label, { icon, iconOnly: true, extra: 'aria-pressed="false" data-control-format="' + format + '"' })),
      control('Inserir link', 'Link', { extra: 'aria-pressed="false" aria-controls="control-editor-link" data-control-target="control-editor-link"' }),
      control('Inserir mídia', 'Anexo', { extra: 'aria-pressed="false" aria-controls="control-editor-media" data-control-target="control-editor-media"' }),
    ]) + `<p class="nexus-control-preview" data-control-preview id="control-editor">Resumo de atendimento.</p>
      <p id="control-editor-link" hidden><a href="#control-editor">Abrir resumo de atendimento</a></p>
      <figure class="mt-2" id="control-editor-media" hidden><img src="/assets/workspace-courtyard.webp" alt="" width="160" class="img-fluid"><figcaption>Espaço de atendimento</figcaption></figure>`)),
  interfaceExample('AV-M086/G8/rodape', 'redefinir cancelar salvar', 'Rodapé de formulário',
    'Salve uma preferência, restaure o último valor salvo ou cancele a edição.',
    `<form class="nexus-interface" data-control-form>
      <label class="form-label" for="control-team">Nome da equipe</label>
      <input class="form-control mb-2" id="control-team" name="team" value="Atendimento" required>
      <footer class="nexus-control-row">
        <button class="btn" type="reset" data-control-tone="quiet">Redefinir</button>
        <button class="btn" type="button" data-control-tone="secondary" data-control-outline data-control-cancel>Cancelar edição</button>
        <button class="btn" type="submit" data-control-tone="primary">Salvar preferência</button>
      </footer><p class="nexus-control-status" role="status"></p>
    </form>`),
  interfaceExample('AV-M086/G9/largura', 'contraste discreta', 'Ações de largura total', 'Estenda a área acionável em uma coluna estreita.',
    controlDemo('<div class="d-grid gap-2">' +
      control('Confirmar solicitação', 'Solicitação confirmada.', { tone: 'contrast' }) +
      control('Voltar ao resumo', 'Resumo selecionado.', { tone: 'quiet' }) + '</div>')),
];

function contextTip(id, trigger, text, side = 'top') {
  return `<span class="nexus-context-trigger" data-nexus-context="tooltip">
    ${trigger.replace('>', ' data-context-trigger aria-describedby="' + id + '">')}
    <span class="nexus-context-layer" role="tooltip" popover="manual" id="${id}" data-context-side="${side}">${text}</span>
  </span>`;
}

function contextButton(label, visible = label, extra = '') {
  const content = visible.length === 1 ?
    `<span class="nexus-control-symbol" aria-hidden="true">${visible}</span>` : visible;
  return `<button class="btn" type="button" data-control-tone="secondary" data-control-outline aria-label="${label}" ${extra}>${content}</button>`;
}

function contextBalloon(id, label, text, { title = '', side = 'top', hover = false } = {}) {
  return `<span class="nexus-context-trigger" data-nexus-context="${hover ? 'hover' : 'click'}">
    <button class="btn" type="button" data-control-tone="secondary" data-control-outline data-context-trigger aria-expanded="false"
      aria-controls="${id}" popovertarget="${id}">${label}</button>
    <span class="nexus-context-layer" id="${id}" role="group" aria-label="${title || label}" popover="auto" data-context-side="${side}">
      ${title ? '<strong>' + title + '</strong>' : ''}<span class="d-block">${text}</span>
    </span>
  </span>`;
}

const contextDirections = [['top', 'Topo'], ['right', 'Direita'], ['bottom', 'Base'], ['left', 'Esquerda']];
const contextPeople = [['AL', 'Ana Lima'], ['BV', 'Bruno Vieira'], ['CM', 'Camila Moura'], ['DS', 'Diego Santos'], ['+3', 'Mais três pessoas']];
const hintExamples = [
  interfaceExample('AV-M100/G1/direcao', 'topo direita base esquerda link-com-dica', 'Dicas por direção',
    'Aponte ou dê foco ao elemento. A dica procura espaço disponível junto à origem.',
    controlRow([...contextDirections.map(([side, label]) => contextTip('tip-' + side, contextButton('Dica · ' + label, label), 'Dica posicionada. Use Escape para dispensar.', side)),
      contextTip('tip-link', '<a href="#tip-link-target">Conferir referência</a>', 'Vai para o protocolo dentro deste exemplo.')]) +
      '<p class="mt-2" tabindex="-1" id="tip-link-target">Protocolo NX-248 em revisão.</p>'),
  interfaceExample('AV-M100/G2/ferramentas', 'negrito italico sublinhado link comentario', 'Dicas em barra de ferramentas',
    'Os nomes e dicas permanecem disponíveis ao navegar por teclado.',
    controlDemo(controlRow([...actionToolbar.map(([label, icon, format]) =>
      contextTip('tip-format-' + format, contextButton(label, icon, 'aria-pressed="false" data-control-message="' + label + '" data-control-format="' + format + '"'), 'Alterna o formato ' + label.toLowerCase() + '.')),
      contextTip('tip-toolbar-link', contextButton('Consultar link', '↗', 'data-control-message="Referência NX-248 selecionada."'), 'Mostra a referência relacionada.'),
      contextTip('tip-toolbar-comment', contextButton('Ver comentário', '…', 'data-control-message="Comentário: revisar os dados da fila."'), 'Mostra o comentário da equipe.'),
    ]) + '<p class="nexus-control-preview" data-control-preview>Registro em revisão.</p>')),
  interfaceExample('AV-M100/G3/avatares', 'primeiro-integrante segundo-integrante terceiro-integrante quarto-integrante grupo-adicional',
    'Dicas de identidade', 'Consulte o nome e a função das pessoas envolvidas na revisão.',
    controlRow(contextPeople.map(([initials, name], index) => contextTip(
      'tip-person-' + index,
      '<span class="btn nexus-context-avatar" data-control-tone="quiet" tabindex="0" role="img" aria-label="' + name + '">' + initials + '</span>',
      index === 4 ? 'Equipe adicional: Elisa, Fabiana e Gustavo.' : name + ' · ' + ['Operações', 'Suporte', 'Finanças', 'Produto'][index],
    )))),
  interfaceExample('AV-M100/G4/truncamento', 'nome-longo-de-imagem nome-longo-de-documento', 'Dicas para textos truncados',
    'O texto completo permanece disponível por foco ou ponteiro.',
    controlRow(['Imagem da reunião de planejamento regional de dezembro.webp', 'Relatório de auditoria de solicitações operacionais do trimestre.pdf']
      .map((text, index) => contextTip('tip-file-' + index, '<span class="nexus-context-label" tabindex="0">' + text + '</span>', text)))),
  interfaceExample('AV-M100/G5/desabilitado', 'involucro-acessivel-da-acao', 'Dica sobre ação desabilitada',
    'O invólucro recebe foco e informa por que a ação está indisponível.',
    contextTip('tip-disabled', '<span class="nexus-context-disabled" tabindex="0" role="group" aria-label="Motivo da indisponibilidade"><button class="btn" data-control-tone="secondary" type="button" disabled>Publicar</button></span>',
      'Conclua a revisão antes de publicar.')),
  interfaceExample('AV-M100/G5/campo', 'informacao-complementar-junto-ao-rotulo', 'Dica sobre campo de formulário',
    'O botão de ajuda complementa as instruções visíveis junto ao campo.',
    controlRow(['<label for="tip-protocol">Protocolo interno</label>',
      contextTip('tip-label', contextButton('Ajuda sobre protocolo', 'i'), 'Encontre o código no cabeçalho da solicitação.')]) +
      '<input class="form-control mt-2" id="tip-protocol" aria-describedby="tip-protocol-format"><p class="mt-1" id="tip-protocol-format">Use o formato NX-248.</p>'),
  interfaceExample('AV-M100/G6/baloes', 'topo direita base esquerda', 'Balões por direção',
    'Abra explicações mais longas e feche com Escape, outro clique no disparador ou um clique fora.',
    controlRow(contextDirections.map(([side, label]) => contextBalloon('balloon-' + side, 'Balão · ' + label,
      'Os indicadores usam dados locais da fila de atendimento.', { side, title: 'Origem dos indicadores' })))),
  interfaceExample('AV-M100/G7/gatilhos', 'dispensar-no-proximo-clique abrir-ao-apontar apenas-corpo', 'Gatilhos de balão',
    'Compare abertura por clique, por foco ou ponteiro, e uma apresentação sem título.',
    controlRow([
      contextBalloon('balloon-dismiss', 'Abrir observação', 'Clique novamente ou fora para fechar.', { title: 'Observação da fila' }),
      contextBalloon('balloon-hover', 'Consultar atualização', 'O painel conserva o estado enquanto o foco ou o ponteiro está na origem.', { hover: true, title: 'Atualização' }),
      contextBalloon('balloon-body', 'Consultar cálculo', 'O total exclui solicitações arquivadas.'),
    ])),
  interfaceExample('AV-M100/G8/tabela', 'dica-de-alerta balao-do-primeiro-valor dica-de-informacao balao-do-segundo-valor',
    'Dicas e balões em tabela', 'Consulte a explicação de cada medida sem perder o contexto da linha.',
    `<table class="table nexus-context-table"><caption class="visually-hidden">Indicadores da fila</caption>
      <thead><tr><th scope="col">Indicador</th><th scope="col">Medida</th></tr></thead><tbody>
        <tr><th scope="row">Prazo ${contextTip('tip-table-alert', contextButton('Alerta de prazo', '!'), 'Há solicitações próximas do vencimento.')}</th>
          <td>${contextBalloon('balloon-table-alert', '4 pendentes', 'Quatro solicitações vencem nos próximos dois dias.', { title: 'Prazo de atendimento' })}</td></tr>
        <tr><th scope="row">Concluídos ${contextTip('tip-table-info', contextButton('Informação de fechamento', 'i'), 'A contagem usa o dia corrente.')}</th>
          <td>${contextBalloon('balloon-table-info', '12 concluídos', 'Doze solicitações foram encerradas hoje.', { title: 'Fechamentos de hoje' })}</td></tr>
      </tbody></table>`),
];

function typeExample(reference, variants, title, description, markup) {
  return interfaceExample(reference, variants, title, description, '<div class="nexus-type">' + markup + '</div>');
}

const typographyExamples = [
  typeExample('AV-M101/G1/niveis', 'nivel-1 nivel-2 nivel-3 nivel-4 nivel-5 nivel-6', 'Hierarquia de títulos',
    'Compare seis escalas. Na aplicação, escolha o elemento de título pela posição na estrutura do conteúdo.',
    ['Visão de operações', 'Solicitações internas', 'Triagem regional', 'Equipe responsável', 'Distribuição semanal', 'Observação da fila']
      .map((text, index) => `<p class="nexus-type-level mb-2" data-level="${index + 1}">${index + 1} · ${text}</p>`).join('')),
  typeExample('AV-M101/G2/destaque', 'titulo-de-apresentacao valor-de-apresentacao primeiro-paragrafo-destacado texto-corrido',
    'Tipografia de destaque', 'Reserve a escala de apresentação para informações prioritárias e use texto corrido nas explicações.',
    `<p class="nexus-type-display mb-2">Panorama de atendimento</p>
      <p class="nexus-type-display nexus-type-tabular mb-2">1.248 chamados</p>
      <p class="nexus-type-lead mb-2">A equipe concluiu a revisão do volume mensal.</p>
      <p>Os indicadores foram consolidados a partir dos registros do período.</p>`),
  typeExample('AV-M101/G3/inline', 'realce texto-removido texto-sem-pertinencia texto-incluido sublinhado texto-pequeno negrito italico abreviacao',
    'Formatação dentro da linha', 'Use elementos HTML que expressem a intenção de cada tratamento.',
    `<ul class="mb-0">
      <li><mark>Trecho em destaque</mark></li><li><del>Prazo removido</del></li><li><s>Horário anterior</s></li>
      <li><ins>Prazo incluído</ins></li><li><u>Grafia em revisão</u></li><li><small>Nota de atualização</small></li>
      <li><strong>Envio obrigatório</strong></li><li><em>Confirme hoje</em></li>
      <li><abbr title="Acordo de Nível de Serviço">ANS</abbr> (Acordo de Nível de Serviço)</li>
    </ul>`),
  typeExample('AV-M101/G4/citacoes', 'primeira-citacao segunda-citacao', 'Citações com atribuição',
    'Apresente falas destacadas acompanhadas da fonte.',
    `<figure><blockquote class="blockquote"><p>A conferência começou pelas solicitações mais antigas.</p></blockquote>
      <figcaption class="blockquote-footer">Ana Lima, Operações</figcaption></figure>
      <figure><blockquote class="blockquote"><p>Os registros com prazo próximo terão prioridade.</p></blockquote>
      <figcaption class="blockquote-footer">Bruno Vieira, Suporte</figcaption></figure>`),
  typeExample('AV-M101/G5/listas', 'com-marcadores ordenada sem-estilo em-linha', 'Listas tipográficas',
    'Compare marcadores, ordem explícita, apresentação sem marcador e itens em linha.',
    `<div class="nexus-type-list-grid">
      <div><h3 class="h6">Com marcadores</h3><ul><li>Triagem</li><li>Operações</li></ul></div>
      <div><h3 class="h6">Ordenada</h3><ol><li>Revisar registros</li><li>Enviar resumo</li></ol></div>
      <div><h3 class="h6">Sem marcadores</h3><ul class="list-unstyled" role="list"><li>Ana Lima</li><li>Bruno Vieira</li></ul></div>
      <div><h3 class="h6">Em linha</h3><ul class="list-inline" role="list"><li class="list-inline-item">Aberto</li><li class="list-inline-item">Concluído</li></ul></div>
    </div>`),
  typeExample('AV-M101/G6/termos', 'cliente projeto responsavel orcamento data', 'Lista descritiva em grid',
    'Relacione cada termo ao valor correspondente em uma estrutura semântica.',
    `<dl class="nexus-type-terms"><dt>Cliente</dt><dd>Operações regionais</dd><dt>Projeto</dt><dd>Central de solicitações</dd>
      <dt>Responsável</dt><dd>Ana Lima</dd><dt>Orçamento</dt><dd>R$ 24.000,00</dd><dt>Data</dt><dd><time datetime="2026-12-03">3 de dezembro de 2026</time></dd></dl>`),
  typeExample('AV-M101/G7/codigo', 'codigo-na-linha teclas bloco-de-codigo-rolavel', 'Texto técnico',
    'Use marcação semântica para um identificador, teclas e um bloco que pode ser rolado por teclado.',
    `<p class="mb-2">Consulte a variável <code>statusCadastro</code> e use <kbd>Tab</kbd> ou <kbd>Shift</kbd> + <kbd>Tab</kbd> para percorrer os controles.</p>
      <pre tabindex="0" role="region" aria-label="Exemplo de registro em JSON" dir="ltr"><code>{
  "protocolo": "NX-248",
  "equipe": "atendimento-operacional-regional",
  "estado": "aguardando-revisao-de-documentos",
  "referencia": "planejamento-trimestral-solicitacoes-operacionais"
}</code></pre>`),
  typeExample('AV-M101/G8/cores', 'enfase secundaria primaria sucesso aviso perigo', 'Utilitários de cor de texto',
    'Combine os papéis de cor com rótulos que identifiquem a mensagem.',
    [['emphasis', 'Ênfase'], ['secondary', 'Secundária'], ['primary', 'Primária'], ['success', 'Sucesso'], ['warning', 'Aviso'], ['danger', 'Perigo']]
      .map(([tone, label]) => `<p class="mb-1" data-type-color="${tone}">${label}</p>`).join('')),
  typeExample('AV-M101/G8/pesos', 'leve normal medio seminegrito negrito', 'Utilitários de peso',
    'Compare cinco valores da família variável.',
    [['Leve', 300], ['Normal', 400], ['Médio', 500], ['Seminegrito', 600], ['Negrito', 700]]
      .map(([label, weight]) => `<p class="mb-1" style="font-weight: ${weight}">${label} · ${weight}</p>`).join('')),
  typeExample('AV-M101/G8/tamanhos', 'nivel-utilitario-6 nivel-utilitario-5 nivel-utilitario-4 nivel-utilitario-3', 'Utilitários de tamanho',
    'Ajuste a escala usada em um trecho mantendo a marcação do parágrafo.',
    [6, 5, 4, 3].map(level => `<p class="mb-1 fs-${level}">Tamanho ${level}</p>`).join('')),
  typeExample('AV-M101/G8/caso', 'maiusculas minusculas capitalizacao', 'Transformação de texto',
    'Aplique o tratamento tipográfico ao texto conforme o contexto de leitura.',
    `<p class="mb-1 text-uppercase">Relatório mensal</p><p class="mb-1 text-lowercase">Relatório Mensal</p>
      <p class="mb-0 text-capitalize">relatório mensal</p>`),
  typeExample('AV-M101/G8/utilitarios', 'sobretitulo rotulo-de-valor numeros-tabulares truncamento', 'Outros tratamentos de texto',
    'Combine sobretítulo, rótulo, algarismos tabulares e abreviação visual de um texto longo.',
    `<p class="nexus-type-overline">Monitoramento</p><p class="text-body-secondary">Tempo médio de atendimento</p>
      <p class="nexus-type-tabular mb-2">08:15<br>14:40</p><p class="nexus-type-truncate" tabindex="0" title="Relatório operacional de solicitações por equipe e região">Relatório operacional de solicitações por equipe e região</p>`),
  typeExample('AV-M101/G9/composicao', 'rotulo-contextual titulo abertura texto-corrido subtitulo itens-de-agenda metadado-de-atualizacao',
    'Tipografia em página editorial', 'Veja as escalas e os espaçamentos trabalhando juntos em um texto de comunicação interna.',
    `<article class="nexus-type-editorial">
      <p class="nexus-type-overline mb-1">Operações</p><h3 class="nexus-type-level mb-2" data-level="1">Preparação da revisão mensal</h3>
      <p class="nexus-type-lead mb-2">As equipes vão reunir os indicadores e conferir os prazos da fila.</p>
      <p class="mb-3">A reunião começa pelos registros pendentes e segue para os resultados de cada área.</p>
      <h4 class="nexus-type-level mb-1" data-level="3">Agenda</h4><ul><li>Revisar os registros pendentes</li><li>Confirmar os responsáveis</li></ul>
      <p class="text-body-secondary">Atualizado em <time datetime="2026-12-03">3 de dezembro de 2026</time>.</p>
    </article>`),
];

export const interfaceFamilies = [
  { id: 'botoes', title: 'Botões', description: 'Escolha a ênfase de cada ação e confira seus estados de interação.',
    examples: buttonExamples, modules: ['interface', 'navigation', 'loading'], wrapper: 'nexus-interface nexus-navigation',
    groups: [['solidos'], ['contorno'], ['tamanhos'], ['com-rotulo', 'so-icone'], ['estados'],
      ['alinhamento', 'segmentos'], ['dividido', 'menu'], ['ferramentas'], ['rodape'], ['largura']] },
  { id: 'dicas-contextuais', title: 'Dicas e balões contextuais', description: 'Ofereça explicações junto a ações, campos e dados.',
    examples: hintExamples, modules: ['interface'], wrapper: 'nexus-interface' },
  { id: 'tipografia', title: 'Tipografia', description: 'Organize e destaque texto com a escala visual do Nexus UI.',
    examples: typographyExamples, modules: ['interface'], wrapper: 'nexus-interface', embedUrbanist: true },
];
