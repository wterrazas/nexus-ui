function example(id, reference, variants, title, description, markup) {
  return { id, reference, variants: variants.split(' '), title, description, markup };
}

export function menu(id, label, items, { placement = '', size = '', primary = '', profile = '', form = '', quiet = false } = {}) {
  const sizing = size ? ' btn-' + size : '';
  const choices = items.map(([name, message, shortcut = '', selected = '']) =>
    `<button type="button" role="menuitem" tabindex="-1" data-menu-result="${message}"${shortcut ? ' data-menu-shortcut="' + shortcut + '" aria-keyshortcuts="Alt+' + shortcut.toUpperCase() + '"' : ''}${selected ? ' data-menu-choice="' + selected + '"' : ''}>${name}
      ${shortcut ? '<kbd aria-hidden="true">Alt+' + shortcut.toUpperCase() + '</kbd>' : ''}</button>`).join('');
  return `<div data-nexus-menu>
    <div class="nexus-menu-anchor${primary ? ' btn-group' : ''}" data-placement="${placement}">
      ${primary ? '<button class="btn btn-outline-secondary' + sizing + '" type="button" data-menu-primary data-menu-result="Relatório enviado para a fila local.">' + primary + '</button>' : ''}
      <button type="button" class="btn btn-outline-secondary${sizing}"${quiet ? ' data-control-tone="quiet"' : ''} id="${id}-button" data-menu-toggle aria-controls="${id}" aria-expanded="false"${form ? '' : ' aria-haspopup="menu"'}>${label}</button>
      <div class="nexus-menu-panel" id="${id}"${form ? '' : ' role="menu" aria-labelledby="' + id + '-button"'} data-menu-panel hidden>
        ${profile}${form || choices}
      </div>
    </div>
    <p class="nexus-navigation-status" role="status"></p>
  </div>`;
}

const contextActions = [
  ['Renomear', 'Renomeação selecionada.', 'r'], ['Duplicar', 'Cópia adicionada à fila.', 'd'],
  ['Compartilhar', 'Compartilhamento selecionado.'], ['Arquivar', 'Registro arquivado.'],
  ['Exportar como PDF', 'Exportação PDF enfileirada.'], ['Excluir', 'Exclusão selecionada nesta demonstração.'],
];

function filters(id, names, attribute = '') {
  return `<form class="nexus-navigation-stack" ${attribute}>
    <fieldset><legend class="h6">Situação dos chamados</legend>
      ${names.map((name, index) => `<div class="form-check"><input type="checkbox" class="form-check-input" name="filter" value="${name}" id="${id}-${index}">
        <label class="form-check-label" for="${id}-${index}">${name}</label></div>`).join('')}
    </fieldset>
    <div><button type="submit" class="btn btn-outline-secondary">Aplicar filtros</button></div>
  </form>`;
}

function group(parts) {
  return '<div class="nexus-navigation-group">' + parts.join('') + '</div>';
}

const menus = {
  id: 'menus', title: 'Menus suspensos',
  description: 'Reúna ações, escolhas de estado e filtros junto à tarefa que eles afetam.',
  examples: [
    example('basicos', 'AV-M089/G1/basicos', 'menu-de-contexto menu-de-exportacao mais-acoes',
      'Menus básicos', 'Abra o menu com Enter, Espaço ou seta. Use as setas para percorrer as ações.', group([
        menu('menu-context', 'Ações do protocolo', [['Ver detalhes', 'Detalhes selecionados.'], ['Consultar referência', 'Referência do chamado: NX-248.']]),
        menu('menu-export', 'Exportar', [['CSV', 'Exportação CSV enfileirada.'], ['PDF', 'Exportação PDF enfileirada.']]),
        menu('menu-more', 'Mais ações', [['Marcar para revisão', 'Registro marcado para revisão.'], ['Arquivar', 'Registro arquivado.']]),
      ])),
    example('direcao', 'AV-M089/G2/direcao', 'superior centralizado ao-fim ao-inicio alinhado-ao-fim',
      'Posições e alinhamento do menu', 'As posições de início e fim acompanham a direção de leitura e se ajustam em telas estreitas.',
      group([['above', 'Acima'], ['center', 'Centralizado'], ['end', 'À frente'], ['start', 'Atrás'], ['align-end', 'Alinhado ao fim']]
        .map(([placement, label]) => menu('menu-position-' + placement, label, [['Conferir prazo', 'Prazo conferido.']], { placement })))),
    example('divididos', 'AV-M089/G3/divididos', 'pequeno padrao grande',
      'Ação dividida por tamanho', 'A primeira parte executa a ação principal. A segunda oferece alternativas.',
      group([['sm', 'Pequeno'], ['', 'Padrão'], ['lg', 'Grande']].map(([size, label], index) =>
        menu('menu-split-' + index, 'Opções · ' + label, [['Salvar rascunho', 'Rascunho salvo.'], ['Pré-visualizar', 'Prévia selecionada.']], { size, primary: 'Enviar' })))),
    example('conteudo', 'AV-M089/G4/conteudo', 'renomear-com-atalho duplicar-com-atalho compartilhar arquivar exportar-como-pdf excluir',
      'Itens e ações de menu', 'Alt+R e Alt+D acionam Renomear e Duplicar enquanto o menu está ativo.',
      menu('menu-record', 'Ações do registro', contextActions)),
    example('perfil', 'AV-M089/G5/perfil', 'resumo-de-identidade-com-avatar',
      'Menu do perfil', 'A identificação permanece visível acima das ações da conta.',
      menu('menu-account', 'Perfil de Camila Rocha', [['Ver preferências', 'Preferências selecionadas.'], ['Consultar permissões', 'Permissões selecionadas.']],
        { profile: '<div class="nexus-menu-profile" role="presentation"><span class="nexus-menu-avatar" aria-hidden="true">CR</span><span>Camila Rocha <small class="d-block">Atendimento regional</small></span></div>' })),
    example('estado', 'AV-M089/G6/estado', 'estado-atual-exibido-no-disparador',
      'Menu de seleção de estado', 'A escolha atual passa a fazer parte do nome do disparador.',
      menu('menu-state', 'Situação: aberta', [
        ['Aberta', 'Situação atualizada para aberta.', '', 'Situação: aberta'],
        ['Em análise', 'Situação atualizada para em análise.', '', 'Situação: em análise'],
        ['Concluída', 'Situação atualizada para concluída.', '', 'Situação: concluída'],
      ])),
    example('filtros', 'AV-M089/G7/filtros', 'caixas-de-selecao-em-painel',
      'Menu de filtro múltiplo', 'Selecione as situações desejadas e aplique os filtros em uma única ação.',
      menu('menu-filter', 'Filtrar por situação', [], { form: filters('menu-filter-option', ['Aberto', 'Em análise', 'Concluído']) })),
  ],
};

export function drawer(id, label, title, content, { edge = 'end', backdrop = 'normal', lock = true, integrated = '' } = {}) {
  return `<div data-nexus-drawer>
    <button type="button" class="btn btn-outline-secondary" data-drawer-open aria-haspopup="dialog" aria-controls="${id}">${label}</button>
    <dialog id="${id}" class="nexus-drawer" data-edge="${edge}" data-backdrop="${backdrop}" ${lock ? 'data-lock-scroll' : ''} aria-labelledby="${id}-title">
      <div class="nexus-drawer-body">
        <header class="nexus-drawer-heading"><h3 id="${id}-title">${title}</h3>
          <button class="btn btn-outline-secondary" type="button" data-drawer-close>Fechar painel</button>
        </header>
        ${content}
      </div>
    </dialog>
    ${integrated ? '<aside data-drawer-inline class="nexus-drawer-pane" hidden>' + integrated + '</aside>' : ''}
    <p class="nexus-navigation-status" role="status" data-drawer-status></p>
  </div>`;
}

const drawerDetails = '<p>Chamado NX-248 · Atendimento regional</p><dl><dt>Responsável</dt><dd>Camila Rocha</dd><dt>Prazo</dt><dd>Quarta-feira</dd></dl>';

const drawers = {
  id: 'painel-lateral', title: 'Painel lateral',
  description: 'Consulte detalhes ou ajuste filtros mantendo a tarefa principal como referência.',
  examples: [
    example('posicao', 'AV-M094/G1/posicao', 'inicio fim topo inferior',
      'Posições do painel', 'Abra o mesmo contexto nas quatro bordas da janela.', group([
        ['start', 'Início'], ['end', 'Fim'], ['top', 'Topo'], ['bottom', 'Base'],
      ].map(([edge, label]) => drawer('drawer-edge-' + edge, 'Abrir no ' + (edge === 'bottom' ? 'rodapé' : label.toLowerCase()),
        'Painel no ' + (edge === 'bottom' ? 'rodapé' : label.toLowerCase()), drawerDetails, { edge })))),
    example('rolagem', 'AV-M094/G2/rolagem', 'rolagem-permitida-sem-fundo rolagem-permitida-com-fundo fundo-estatico',
      'Fundo e rolagem', 'Compare a rolagem do documento com e sem fundo. No modo estático, feche pelo botão do painel.',
      group([
        drawer('drawer-nobackdrop', 'Abrir sem fundo', 'Painel sem fundo', '<p>O restante da página continua disponível.</p>', { backdrop: 'none', lock: false }),
        drawer('drawer-background', 'Abrir com fundo', 'Painel com fundo', '<p>O foco fica no painel enquanto a página mantém a rolagem habilitada.</p>', { lock: false }),
        drawer('drawer-static', 'Abrir com fundo estático', 'Painel com fundo estático', '<p>Use Fechar painel para retornar à tarefa.</p>', { backdrop: 'static' }),
      ])),
    example('registro', 'AV-M094/G3/registro', 'painel-com-identidade-e-detalhes',
      'Detalhes do registro', 'Consulte quem atende o chamado e qual é o prazo.',
      drawer('drawer-record', 'Consultar chamado NX-248', 'Detalhes do chamado', drawerDetails)),
    example('filtros', 'AV-M094/G4/filtros', 'controles-de-filtragem',
      'Filtros em painel', 'Aplique duas ou mais situações e volte à área de trabalho.',
      drawer('drawer-filters', 'Abrir filtros da fila', 'Filtros da fila', filters('drawer-filter-option', ['Aberto', 'Em triagem', 'Concluído'], 'data-drawer-filter'))),
    example('comentarios', 'AV-M094/G5/comentarios', 'lista-e-contagem-de-comentarios',
      'Comentários em painel', 'Inclua uma observação para atualizar a lista e a contagem local.',
      drawer('drawer-comments', 'Abrir comentários', 'Comentários do chamado',
        '<p role="status" data-drawer-count>2 comentários</p><ul data-drawer-list><li>Chamado recebido.</li><li>Responsável definido.</li></ul>' +
        '<form class="nexus-navigation-stack" data-drawer-comments><label for="drawer-comment">Novo comentário</label><input id="drawer-comment" class="form-control" name="comment" required maxlength="120"><div><button class="btn btn-outline-secondary" type="submit">Adicionar comentário</button></div></form>')),
    example('responsivo', 'AV-M094/G6/responsivo', 'sobreposto-na-largura-menor integrado-na-largura-maior',
      'Painel conforme a largura', 'Em janelas estreitas, abra os dados em uma sobreposição. Em janelas largas, consulte o painel integrado.',
      drawer('drawer-responsive', 'Abrir resumo da fila', 'Resumo da fila', drawerDetails,
        { integrated: '<h3 tabindex="-1">Resumo da fila</h3>' + drawerDetails })),
  ],
};

const records = Array.from({ length: 20 }, (_, i) => [241 + i, ['Aguardando triagem', 'Em atendimento', 'Concluído'][i % 3]]);

function pagination(label, count, perPage, { size = '', align = '', adjacent = false, table = false, progressive = false } = {}) {
  const items = records.slice(0, count).map(([id, situation], i) => {
    const hidden = i >= perPage ? ' hidden' : '';
    return table ? '<tr' + hidden + '><th scope="row">NX-' + id + '</th><td>' + situation + '</td></tr>'
      : '<li' + hidden + '>NX-' + id + ' · ' + situation + '</li>';
  }).join('');
  const list = table ? '<table class="table nexus-page-table"><caption class="visually-hidden">Protocolos em acompanhamento</caption>' +
    '<thead><tr><th scope="col">Protocolo</th><th scope="col">Situação</th></tr></thead><tbody data-pages-list>' + items + '</tbody></table>'
    : '<ol class="nexus-page-list" data-pages-list>' + items + '</ol>';
  return `<div ${progressive ? 'data-nexus-load-more' : 'data-nexus-pagination'} data-per-page="${perPage}" data-pagination="${adjacent ? 'adjacent' : 'numbered'}">
    ${list}
    <p data-page-status role="status" class="nexus-navigation-status"></p>
    ${progressive ? '<progress class="d-block my-2" aria-label="Resultados exibidos" max="' + count + '" value="' + perPage + '"></progress><button type="button" class="btn btn-outline-secondary">Exibir mais</button>'
      : '<nav class="nexus-page-controls ' + align + '" aria-label="' + label + '" data-size="' + size + '"></nav>'}
  </div>`;
}

function breadcrumbs(id, entries, { arrow = false, icon = false, size = '' } = {}) {
  return `<div class="nexus-navigation-stack"><nav aria-label="${entries.join(' › ')}"><ol class="nexus-crumbs" data-size="${size}">
    ${entries.map((label, i) => {
      const separator = i ? '<span aria-hidden="true"' + (arrow ? ' data-separator="arrow"' : '') + '>' + (arrow ? '›' : '/') + '</span>' : '';
      const symbol = i === 0 && icon ? '<span aria-hidden="true">⌂</span> ' : '';
      return i === entries.length - 1 ? '<li>' + separator + '<span aria-current="page">' + symbol + label + '</span></li>'
        : '<li>' + separator + '<a href="#crumb-' + id + '-' + i + '">' + symbol + label + '</a></li>';
    }).join('')}
  </ol></nav>
  ${entries.length > 1 ? '<div class="nexus-crumb-targets">' + entries.slice(0, -1).map((label, i) =>
    '<p id="crumb-' + id + '-' + i + '" tabindex="-1">' + label + ' · Seção anterior no caminho</p>').join('') + '</div>' : ''}
  </div>`;
}

const paginationFamily = {
  id: 'paginacao-e-caminho', title: 'Paginação e caminho de navegação',
  description: 'Mantenha a posição na lista e mostre como retornar às seções anteriores.',
  examples: [
    example('curta', 'AV-M095/G1/curta', 'quatro-paginas-numeradas', 'Paginação curta',
      'Alterne entre quatro páginas de solicitações.', pagination('Quatro páginas de solicitações', 8, 2)),
    example('longa', 'AV-M095/G1/longa', 'anterior paginas-iniciais reticencias ultima-pagina proxima', 'Paginação de intervalo longo',
      'A primeira e a última página continuam disponíveis à medida que o intervalo muda.', pagination('Intervalo longo de solicitações', 20, 2)),
    example('variacoes', 'AV-M095/G2/variacoes', 'pequena grande-centralizada padrao-ao-fim', 'Tamanho e alinhamento',
      'Compare controles pequenos, grandes e alinhados ao fim.',
      '<div class="nexus-navigation-stack">' + [
        ['Pequena', 'sm', ''], ['Grande centralizada', 'lg', 'justify-content-center'], ['Padrão ao fim', '', 'justify-content-end'],
      ].map(([label, size, align]) => '<div><h3 class="h6">' + label + '</h3>' + pagination(label, 6, 2, { size, align }) + '</div>').join('') + '</div>'),
    example('tabela', 'AV-M095/G3/tabela', 'anterior primeira-pagina segunda-pagina terceira-pagina proxima', 'Paginação de tabela',
      'A tabela atualiza as linhas e conserva seus cabeçalhos.', pagination('Paginação da tabela', 9, 3, { table: true })),
    example('adjacentes', 'AV-M095/G4/adjacentes', 'anterior proxima', 'Controles compactos de navegação',
      'Use apenas Anterior e Próxima em uma fila curta.', pagination('Navegação entre resultados', 8, 2, { adjacent: true })),
    example('progressivo', 'AV-M095/G4/progressivo', 'botao-de-carregamento-com-indicador-de-progresso', 'Exibir mais resultados',
      'Carregue mais itens e acompanhe a quantidade exibida.', pagination('Resultados por lote', 8, 2, { progressive: true })),
    example('profundidade', 'AV-M095/G5/profundidade', 'um-nivel dois-niveis tres-niveis', 'Caminho de navegação por profundidade',
      'Compare caminhos de um, dois e três níveis.',
      '<div class="nexus-navigation-stack">' + [
        ['Início'], ['Início', 'Atendimento'], ['Início', 'Atendimento', 'Solicitações'],
      ].map((items, i) => breadcrumbs('depth-' + i, items)).join('') + '</div>'),
    example('separadores', 'AV-M095/G6/separadores', 'icone-na-origem separador-de-seta separador-de-barra-com-fonte-menor',
      'Caminhos com ícones e separadores', 'A página atual tem indicação textual. Os separadores visuais não são anunciados.',
      '<div class="nexus-navigation-stack">' + [
        ['origem', ['Início', 'Painéis'], { icon: true }],
        ['seta', ['Início', 'Central de serviços', 'Relatórios'], { arrow: true }],
        ['barra', ['Início', 'Solicitações', 'NX-248'], { size: 'small' }],
      ].map(([id, items, options]) => breadcrumbs(id, items, options)).join('') + '</div>'),
  ],
};

export const navigationFamilies = [menus, drawers, paginationFamily].map(family => ({
  ...family, module: 'navigation', wrapper: 'nexus-navigation',
}));
