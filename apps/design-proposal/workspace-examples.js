import { drawer, menu } from './navigation-examples.js';

function demo(id, reference, variants, title, description, markup) {
  return { id, reference, variants: variants.split(' '), title, description, markup };
}

function destinationLinks(id, sections) {
  return sections.map(([label, , detail], index) =>
    `<a data-workspace-link href="#${id}-${index}">${label}${detail ? ' <span class="nexus-workspace-counter">(' + detail + ')</span>' : ''}</a>`).join('');
}

function destinationViews(id, sections) {
  return sections.map(([label, content], index) =>
    `<div class="nexus-workspace-view" id="${id}-${index}" data-workspace-view="${label}" tabindex="-1">${content}</div>`).join('');
}

const feedback = '<p role="status" data-workspace-status class="nexus-navigation-status"></p>';

function action(label, type, message, extra = '') {
  return `<button type="button" class="btn btn-outline-secondary" data-workspace-action="${type}" data-workspace-message="${message}" ${extra}>${label}</button>`;
}

function toolbar(id, label, sections, { extra = '', brand = '', media = false } = {}) {
  const nav = `<nav class="nexus-workspace-bar" aria-label="${label}">
    ${brand ? '<span class="nexus-workspace-brand">' + brand + '</span>' : ''}
    ${destinationLinks(id, sections)}
    ${extra}
  </nav>`;
  return `<div data-nexus-workspace>
    ${media ? '<div class="nexus-workspace-media"><img src="/assets/workspace-courtyard.webp" alt="">' + nav + '</div>' : nav}
    ${destinationViews(id, sections)}${feedback}
  </div>`;
}

const navbar = {
  id: 'barra-de-navegacao', title: 'Barra de navegação',
  description: 'Organize destinos, ferramentas e ações da aplicação conforme o contexto.',
  examples: [
    demo('app', 'AV-M093/G1/app', 'visao-geral projetos calendario clientes-com-menu busca notificacoes-com-contagem',
      'Barra de aplicação', 'Alterne destinos, abra o menu de clientes ou procure uma seção pelo nome.',
      toolbar('navbar-app', 'Barra da central de serviços', [
        ['Visão geral', '<p>12 solicitações aguardam triagem.</p>'],
        ['Projetos', '<p>Três projetos estão em andamento.</p>'],
        ['Calendário', '<p>Próxima reunião na quinta-feira, às 10h.</p>'],
        ['Notificações', '<p>Há duas atualizações sobre os prazos da fila.</p>', '2'],
      ], { brand: 'Central de serviços',
        extra: menu('navbar-clients', 'Clientes', [['Unidades regionais', 'Carteira de unidades regionais selecionada.'], ['Contas corporativas', 'Carteira corporativa selecionada.']]) +
          '<form role="search" aria-label="Buscar na central" data-workspace-search><label class="visually-hidden" for="navbar-search">Buscar destino</label><input id="navbar-search" name="query" class="form-control" type="search" placeholder="Ex.: projetos"><button type="submit" class="btn btn-outline-secondary">Buscar</button></form>' })),
    demo('midia', 'AV-M093/G2/midia', 'portfolio servicos sobre publicacoes',
      'Navegação sobre mídia', 'Use uma superfície opaca para manter a leitura sobre a fotografia.',
      toolbar('navbar-media', 'Navegação institucional', [
        ['Portfólio', '<p>Projetos de modernização das unidades de atendimento.</p>'],
        ['Serviços', '<p>Triagem, acompanhamento e suporte às unidades.</p>'],
        ['Sobre', '<p>A equipe acompanha melhorias nos serviços internos.</p>'],
        ['Publicações', '<p>Guias de atendimento e relatórios trimestrais.</p>'],
      ], { media: true })),
    demo('projeto', 'AV-M093/G3/projeto', 'resumo producao-com-contagem arquivos-com-contagem faturas compartilhar',
      'Barra contextual de projeto', 'Conserve o nome do projeto e as contagens ao trocar de seção.',
      toolbar('navbar-project', 'Navegação do projeto Atlas', [
        ['Resumo', '<p>Projeto Atlas · Modernização do atendimento.</p>'],
        ['Produção', '<p>Quatro entregas aguardam validação.</p>', '4'],
        ['Arquivos', '<p>Três documentos foram revisados.</p>', '3'],
        ['Faturas', '<p>A fatura de fevereiro foi conferida.</p>'],
      ], { brand: 'Projeto Atlas', extra: action('Compartilhar', 'share', 'Referência para compartilhar: Projeto Atlas · AT-041.') })),
    demo('edicao', 'AV-M093/G4/edicao', 'previa publicar',
      'Barra de edição', 'Confira o rascunho e simule a publicação na própria demonstração.',
      `<div data-nexus-workspace><div class="nexus-workspace-bar" role="group" aria-label="Edição do comunicado">
        <strong>Comunicado da equipe</strong>
        ${action('Prévia', 'preview', 'Prévia do comunicado aberta.', 'data-workspace-target="navbar-draft"')}
        ${action('Publicar', 'publish', 'Comunicado publicado na demonstração.', 'data-workspace-target="navbar-published"')}
      </div>
      <div class="nexus-workspace-view" id="navbar-draft" data-workspace-view tabindex="-1"><p>Rascunho · Reunião de planejamento na quinta-feira.</p></div>
      <div class="nexus-workspace-view" id="navbar-published" data-workspace-view tabindex="-1"><p>Publicado · Reunião confirmada para quinta-feira.</p></div>
      ${feedback}</div>`),
    demo('selecao', 'AV-M093/G4/selecao', 'limpar-selecao baixar mover excluir',
      'Barra de seleção', 'Baixe os protocolos selecionados ou simule a movimentação e a exclusão.',
      `<div data-nexus-workspace><div class="nexus-workspace-bar" role="group" aria-label="Ações em lote">
        <strong data-workspace-selection>2 itens selecionados</strong>
        ${action('Limpar seleção', 'clear', 'Seleção limpa.', 'data-workspace-selection-action')}
        ${action('Baixar', 'download', 'Download de protocolos iniciado.', 'data-workspace-selection-action')}
        ${action('Mover', 'clear', 'Itens movidos para triagem na demonstração.', 'data-workspace-selection-action')}
        ${action('Excluir', 'clear', 'Itens excluídos na demonstração.', 'data-workspace-selection-action')}
      </div>${feedback}</div>`),
    demo('marca', 'AV-M093/G5/marca', 'somente-marca cliente-e-contexto',
      'Barra com identidade', 'Compare a identificação da aplicação e a variante com cliente e contexto.',
      '<div class="nexus-navigation-stack"><header class="nexus-workspace-bar"><span class="nexus-workspace-brand">Central de serviços</span></header>' +
      '<header class="nexus-workspace-bar"><span class="nexus-workspace-brand">Unidade Sul</span><span>Atendimento · Triagem</span></header></div>'),
    demo('lateral', 'AV-M093/G6/lateral', 'visao-geral projetos agenda arquivos faturas',
      'Navegação em painel', 'Abra o painel e troque de destino pelo menu lateral.',
      (() => {
        const sections = [
          ['Visão geral', '<p>12 chamados estão na fila.</p>'],
          ['Projetos', '<p>Três projetos ativos.</p>'],
          ['Agenda', '<p>Duas reuniões agendadas.</p>'],
          ['Arquivos', '<p>Cinco documentos recentes.</p>'],
          ['Faturas', '<p>Uma fatura aguarda revisão.</p>'],
        ];
        return drawer('navbar-sidebar', 'Abrir navegação lateral', 'Navegação da unidade',
          `<div data-nexus-workspace><nav class="nexus-workspace-links" aria-label="Destinos da unidade">${destinationLinks('navbar-sidebar-view', sections)}</nav>
          ${destinationViews('navbar-sidebar-view', sections)}${feedback}</div>`, { edge: 'start' });
      })()),
  ],
};

function listItems(tag, items, styles = '') {
  return '<' + tag + ' class="list-group nexus-list-group ' + styles + '">' +
    items.map(item => '<li class="list-group-item">' + item + '</li>').join('') + '</' + tag + '>';
}

function choices(id, type, options) {
  return `<fieldset data-nexus-selection><legend class="h6">Selecione ${type === 'radio' ? 'uma fila' : 'as filas'}</legend>
    <div class="list-group nexus-list-group">${options.map((label, index) =>
      `<label class="list-group-item d-flex align-items-center gap-2"><input class="form-check-input mt-0" name="${id}" type="${type}" value="${label}"${index === 0 && type === 'radio' ? ' checked' : ''}>${label}</label>`).join('')}</div>
    <p role="status" class="nexus-navigation-status"></p></fieldset>`;
}

const groups = {
  id: 'listas', title: 'Grupos de itens',
  description: 'Apresente arquivos, etapas, pessoas, tarefas e seleções em conjuntos relacionados.',
  examples: [
    demo('basica', 'AV-M091/G1/basica', 'lista-simples', 'Lista de arquivos', 'Agrupe os documentos da mesma solicitação.',
      listItems('ul', ['Relatório de atendimento.pdf', 'Anexos do protocolo.zip', 'Checklist de conferência.csv'])),
    demo('sem-borda', 'AV-M091/G2/sem-borda', 'apresentacao-sem-borda-externa', 'Lista de etapas', 'Integre os separadores internos à superfície.',
      listItems('ul', ['Receber solicitação', 'Verificar dados', 'Encaminhar para a equipe'], 'list-group-flush')),
    demo('numerada', 'AV-M091/G3/numerada', 'marcadores-numericos', 'Lista de tarefas ordenadas', 'A numeração indica a ordem de trabalho.',
      listItems('ol', ['Confirmar o solicitante', 'Consultar o histórico', 'Registrar a decisão'], 'list-group-numbered')),
    demo('acoes', 'AV-M091/G4/acoes', 'itens-de-link itens-de-botao', 'Lista com navegação e ação', 'O link abre os detalhes. O botão executa uma ação no registro.',
      `<div data-nexus-workspace><div class="list-group nexus-list-group">
        <a class="list-group-item list-group-item-action" href="#list-record-details" data-workspace-link>Detalhes do protocolo</a>
        <button type="button" class="list-group-item list-group-item-action" data-workspace-action="review" data-workspace-message="Protocolo marcado para revisão.">Marcar para revisão</button>
      </div><div class="nexus-workspace-view" id="list-record-details" data-workspace-view tabindex="-1" hidden><p>NX-248 · Atendimento regional.</p></div>${feedback}</div>`),
    demo('pessoas', 'AV-M091/G5/pessoas', 'pessoa-com-avatar-e-informacao-de-estado', 'Lista de pessoas', 'Identifique a pessoa e descreva a disponibilidade em texto.',
      listItems('ul', [['CR','Camila Rocha','Disponível'],['MT','Marcos Torres','Em atendimento'],['RS','Renata Silva','Fora do turno']].map(([initials,name,state]) =>
        `<div class="nexus-list-person"><span class="nexus-menu-avatar" data-size="list" aria-hidden="true">${initials}</span><div><strong>${name}</strong><small class="d-block">${state}</small></div></div>`))),
    demo('multipla', 'AV-M091/G6/multipla', 'opcoes-por-caixa-de-selecao', 'Lista de seleção múltipla', 'Escolha quantas filas forem pertinentes.',
      choices('lists-multiple', 'checkbox', ['Triagem', 'Infraestrutura', 'Financeiro'])),
    demo('unica', 'AV-M091/G6/unica', 'opcoes-por-botao-de-opcao', 'Lista de seleção única', 'A lista conserva uma única fila selecionada.',
      choices('lists-single', 'radio', ['Abertos', 'Em análise', 'Concluídos'])),
    demo('contagens', 'AV-M091/G7/contagens', 'estados-com-contagens', 'Lista com cor e contagem', 'Os rótulos identificam os estados e a quantidade correspondente.',
      listItems('ul', ['Abertos <span class="badge text-bg-primary">8</span>', 'Em triagem <span class="badge text-bg-warning">3</span>', 'Resolvidos <span class="badge text-bg-success">12</span>'])),
    demo('horizontal', 'AV-M091/G8/horizontal', 'organizacao-longitudinal organizacao-horizontal', 'Lista horizontal responsiva', 'Os itens passam de coluna para linha a partir de 576 px.',
      listItems('ul', ['Atendimento', 'Infraestrutura', 'Financeiro'], 'list-group-horizontal-sm')),
    demo('abas', 'AV-M091/G9/abas', 'resumo equipe orcamento', 'Lista de navegação por abas', 'Use setas para alternar entre as áreas do projeto.',
      `<div class="nexus-feedback"><div class="nexus-tab-layout"><div class="nexus-tablist" role="tablist" aria-label="Áreas do projeto" aria-orientation="vertical" data-nexus-tabs>
        ${['Resumo','Equipe','Orçamento'].map((label,index)=>`<button id="lists-tab-${index}" type="button" role="tab" aria-controls="lists-panel-${index}" aria-selected="${index===0}" tabindex="${index===0?0:-1}">${label}</button>`).join('')}
      </div><div>${['O projeto está em validação.','Três pessoas estão alocadas.','O orçamento foi aprovado.'].map((value,index)=>
        `<div id="lists-panel-${index}" role="tabpanel" aria-labelledby="lists-tab-${index}" tabindex="0"${index===0?'':' hidden'}><p>${value}</p></div>`).join('')}</div></div></div>`),
  ],
};

function spinner(kind, size = '', tone = '') {
  return `<span aria-hidden="true" class="spinner-${kind}${size === 'small' ? ' spinner-' + kind + '-sm' : ''}" data-size="${size}" data-tone="${tone}"></span>`;
}

function samples(kind) {
  return '<div class="nexus-spinner-gallery">' + [
    ['', 'Padrão'],['primary','Primário'],['success','Sucesso'],['info','Informação'],['warning','Aviso'],['danger','Perigo'],['secondary','Texto secundário'],
  ].map(([tone,label]) => '<div class="nexus-spinner-sample">' + spinner(kind, 'small', tone) + '<span>' + label + '</span></div>').join('') + '</div>';
}

function job(label, kind, message, { field = '', result = '', resultNext = '' } = {}) {
  const buttonIcon = field ? '' : `<span class="nexus-loading-slot"><span data-loading-indicator hidden>${spinner(kind,'small','primary')}</span></span>`;
  return `<div data-nexus-loading>
    <div class="nexus-loading-work" data-loading-region>
      ${field ? '<div><label class="form-label" for="loading-protocol">Protocolo</label><div class="nexus-loading-field"><input id="loading-protocol" class="form-control" data-loading-field value="NX-248"><span data-loading-indicator hidden>' + spinner(kind,'small','primary') + '</span></div></div>' : ''}
      <div><button class="btn btn-outline-secondary nexus-loading-task" type="button" data-loading-trigger data-loading-done="${message}">${buttonIcon}${label}</button></div>
      ${result ? '<div class="nexus-loading-preview" data-loading-result="' + resultNext + '">' + result + '</div>' : ''}
    </div>
    <p class="nexus-loading-status" role="status"></p>
  </div>`;
}

const loading = {
  id: 'carregamento', title: 'Indicadores de carregamento',
  description: 'Sinalize o processamento em botões, campos e regiões sem depender apenas da animação.',
  examples: [
    demo('borda', 'AV-M097/G1/borda', 'padrao primario sucesso informacao aviso perigo texto-secundario', 'Indicador de borda',
      'Compare as cores com rótulos de texto.', samples('border')),
    demo('crescer', 'AV-M097/G2/crescer', 'padrao primario sucesso informacao aviso perigo texto-secundario', 'Indicador pulsante',
      'A pulsação é reduzida conforme a preferência do sistema.', samples('grow')),
    demo('tamanhos', 'AV-M097/G3/tamanhos', 'borda-pequena borda-padrao borda-grande pulsante-pequeno pulsante-padrao pulsante-grande',
      'Tamanhos dos indicadores', 'Escolha o tamanho de acordo com o espaço disponível.',
      '<div class="nexus-spinner-gallery">' + [['border','Borda'],['grow','Pulsante']].flatMap(([kind, name]) =>
        [['small','pequeno'],['','padrão'],['large','grande']].map(([size,label]) => '<div class="nexus-spinner-sample">' + spinner(kind,size,'primary') + name + ' · ' + label + '</div>')).join('') + '</div>'),
    demo('alinhamento', 'AV-M097/G4/alinhamento', 'compacto-alinhado-ao-fim padrao-centralizado', 'Indicador em composição de layout',
      'Alinhe o indicador à ação ou ao centro da região.',
      `<div class="nexus-loading-work"><div class="nexus-loading-preview justify-content-between"><span>Sincronizando fila</span>${spinner('border','small','primary')}</div>
      <div class="nexus-loading-preview justify-content-center">${spinner('border','','primary')}<span>Preparando relatório</span></div></div>`),
    demo('botoes', 'AV-M097/G5/botoes', 'salvar-com-borda enviar-arquivo-com-pulsante processamento-iniciado-por-acao', 'Carregamento em botão',
      'As ações mostram início e conclusão. Acionamentos repetidos são ignorados durante o processamento.',
      '<div class="nexus-loading-work">' + job('Salvar alterações','border','Alterações salvas.') + job('Enviar arquivo','grow','Envio simulado concluído.') + job('Processar fila','border','Processamento concluído.') + '</div>'),
    demo('campo', 'AV-M097/G6/campo', 'indicador-em-espera-no-campo', 'Carregamento em campo',
      'Consulte um protocolo com o botão ou com Enter no campo.',
      job('Consultar protocolo','border','Consulta concluída. Protocolo em triagem.', {field:true})),
    demo('atualizacao', 'AV-M097/G7/atualizacao', 'indicador-durante-atualizacao', 'Atualização de painel',
      'O painel mantém os dados anteriores durante a atualização simulada.',
      job('Atualizar painel','border','Painel atualizado.', { result:'12 protocolos em triagem.', resultNext:'14 protocolos em triagem.' })),
    demo('linhas', 'AV-M097/G8/linhas', 'primeira-linha segunda-linha terceira-linha', 'Sincronização em linhas de tabela',
      'Cada linha tem indicador e conclusão próprios.',
      '<table class="table nexus-loading-table"><caption class="visually-hidden">Protocolos para sincronização</caption><thead><tr><th scope="col">Protocolo</th><th scope="col">Operação</th></tr></thead><tbody>' +
      ['NX-248','NX-251','NX-253'].map(id=>'<tr><th scope="row">'+id+'</th><td>'+job('Sincronizar '+id,'border',id+' sincronizado.')+'</td></tr>').join('')+'</tbody></table>'),
  ],
};

export const workspaceFamilies = [
  { ...navbar, modules: ['navigation'], wrapper: 'nexus-navigation' },
  { ...groups, modules: ['navigation', 'feedback'], wrapper: 'nexus-navigation' },
  { ...loading, modules: ['loading'], wrapper: 'nexus-loading' },
];
