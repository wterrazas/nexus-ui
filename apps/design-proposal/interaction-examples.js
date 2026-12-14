function interactionExample(reference, variants, title, description, markup) {
  return { id: reference.split('/').pop(), reference, variants: variants.split(' '), title, description, markup };
}

const people = [
  ['Ana Lima', 'AL', 'Operações', 'Disponível', 'online'],
  ['Bruno Vieira', 'BV', 'Suporte', 'Em pausa', 'away'],
  ['Camila Moura', 'CM', 'Finanças', 'Em reunião', 'busy'],
  ['Diego Santos', 'DS', 'Produto', 'Ausente', 'offline'],
  ['Elisa Rocha', 'ER', 'Atendimento', 'Disponível', 'online'],
  ['Fabiana Reis', 'FR', 'Qualidade', 'Em pausa', 'away'],
];

const portraitPath = '/assets/team-portraits.webp';
const avatarSizes = ['xs', 'sm', 'md', 'lg', 'xl'];

export function avatar(index, { size = 'md', shape = 'circle', tone = '', image = true, decorative = false, name = '' } = {}) {
  const [person, initials] = people[index];
  const imageAttributes = image ?
    ` data-portrait style="--avatar-image:url('${portraitPath}');--avatar-column:${index % 3 * 50}%;--avatar-row:${Math.floor(index / 3) * 100}%"` : '';
  return `<span class="nexus-avatar" data-size="${size}" data-shape="${shape}" data-tone="${tone}"${imageAttributes}
    ${decorative ? 'aria-hidden="true"' : 'role="img" aria-label="' + (name || person) + '"'}><span aria-hidden="true">${initials}</span></span>`;
}

function avatarRow(content) {
  return '<div class="nexus-avatar-row">' + content.join('') + '</div>';
}

function presence(index, photo = true) {
  const [name, , , label, state] = people[index];
  return `<div class="nexus-avatar-presence" data-presence="${state}">
    <div>${avatar(index, { image: photo, decorative: true })}</div><span>${name} <small class="d-block">${label}</small></span>
  </div>`;
}

export function avatarGroup(label, indices, options = {}, more = false) {
  return `<ul class="nexus-avatar-stack" role="list" aria-label="${label}">
    ${indices.map(index => '<li>' + avatar(index, options) + '</li>').join('')}
    ${more ? `<li data-nexus-context="tooltip"><button class="nexus-avatar nexus-avatar-count" type="button" data-context-trigger
      aria-label="+3 integrantes" aria-describedby="avatar-extra">+3</button>
      <span class="nexus-context-layer" id="avatar-extra" role="tooltip" popover="manual">Diego Santos, Elisa Rocha e Fabiana Reis.</span></li>` : ''}
  </ul>`;
}

const avatars = [
  interactionExample('AV-M103/G1/imagem', 'extra-pequeno pequeno padrao grande extra-grande', 'Tamanhos de avatar com imagem',
    'A escala vai de extra pequeno a extra grande.', avatarRow(avatarSizes.map((size, index) => avatar(index, { size })))),
  interactionExample('AV-M103/G1/iniciais', 'extra-pequeno pequeno padrao grande extra-grande', 'Tamanhos de avatar com iniciais',
    'Compare a mesma escala com iniciais e cantos arredondados.',
    avatarRow(avatarSizes.map((size, index) => avatar(index, { size, shape: 'rounded', image: false })))),
  ...[['circular', 'circle', 'Avatares circulares'], ['quadrado', 'rounded', 'Avatares com cantos arredondados']].map(([id, shape, title]) =>
    interactionExample('AV-M103/G2/' + id, 'iniciais-padrao ciano nevoa cinza imagem', title,
      'Compare a cor padrão, ciano, névoa, cinza e a versão com fotografia.',
      avatarRow(['', 'cyan', 'mist', 'gray', ''].map((tone, index) => avatar(index, { shape, tone, image: index === 4 }))))),
  interactionExample('AV-M103/G3/status', 'primeiro-avatar-com-indicador segundo-avatar-com-indicador terceiro-avatar-com-indicador quarto-avatar-com-indicador avatar-de-iniciais',
    'Indicadores de presença', 'O texto informa a disponibilidade de cada pessoa.', avatarRow(people.slice(0, 5).map((_, index) => presence(index, index < 4)))),
  interactionExample('AV-M103/G4/grupos', 'grupo-pequeno grupo-padrao contador-adicional-com-dica grupo-de-iniciais-arredondado',
    'Grupo de avatares', 'Consulte os nomes adicionais tocando ou focando no contador.',
    avatarRow([
      avatarGroup('Grupo pequeno', [0, 1, 2], { size: 'sm' }),
      avatarGroup('Grupo padrão', [0, 1, 2], {}, true),
      avatarGroup('Grupo com iniciais', [3, 4, 5], { shape: 'rounded', image: false, tone: 'mist' }),
    ])),
  interactionExample('AV-M103/G5/tabela', 'cinco-pessoas-com-estados-na-tabela', 'Avatares em tabela', 'Relacione pessoas, áreas e disponibilidade.',
    `<table class="table nexus-interaction-table"><caption class="visually-hidden">Equipe de operação</caption>
      <thead><tr><th scope="col">Pessoa</th><th scope="col">Área</th></tr></thead><tbody>
      ${people.slice(0, 5).map((person, index) => `<tr><th scope="row">${presence(index)}</th><td>${person[2]}</td></tr>`).join('')}
    </tbody></table>`),
  interactionExample('AV-M103/G6/comentarios', 'avatar-padrao avatar-pequeno-em-resposta', 'Avatar acompanhado de comentário',
    'Use um avatar menor para a resposta e identifique os participantes pelo nome.',
    `<article class="nexus-avatar-note">${avatar(0, { decorative: true })}<div><strong>Ana Lima</strong><p>Podemos revisar os casos pendentes amanhã?</p></div></article>
      <article class="nexus-avatar-note">${avatar(1, { size: 'sm', decorative: true })}<div><strong>Bruno Vieira</strong><p>Sim, os registros já estão na fila.</p></div></article>`),
  interactionExample('AV-M103/G7/equipe', 'seis-perfis-com-avatar-grande', 'Grade de equipe', 'Apresente funções e nomes junto a retratos maiores.',
    '<div class="nexus-avatar-team">' + people.map(([name, , area], index) =>
      `<article>${avatar(index, { size: 'lg', decorative: true })}<strong>${name}</strong><span>${area}</span></article>`).join('') + '</div>'),
];

function blockRegion(content, { mode = 'manual', start = 'Bloquear', release = 'Liberar', tone = 'btn-outline-secondary' } = {}) {
  const progress = mode === 'progress';
  const retry = mode === 'recovery';
  return `<div data-nexus-block="${mode}">
    <div class="nexus-block-frame">
      <div class="nexus-block-content" data-block-content>${content}</div>
      ${mode === 'readonly' ? '' : `<div class="nexus-block-message" data-block-message hidden><span>${progress || retry ? 'Processamento' : 'Região bloqueada'}</span></div>`}
    </div>
    <div class="nexus-interaction-actions mt-2">
      <button class="btn ${tone}" type="button" data-block-start>${start}</button>
      <button class="btn btn-outline-secondary" type="button" data-block-release hidden>${release}</button>
      ${retry ? '<button class="btn btn-primary" type="button" data-block-retry hidden>Tentar novamente</button>' : ''}
    </div>
    ${progress ? '<progress class="nexus-block-progress mt-2" aria-label="Progresso da importação" max="100" value="0"></progress>' : ''}
    <p class="nexus-block-status" role="status" data-block-status></p>
  </div>`;
}

const blocks = [
  interactionExample('AV-M104/G1/cartao', 'bloquear liberar', 'Bloqueio de cartão',
    'O bloqueio impede interação com a tabela e mantém a ação de liberação disponível.',
    blockRegion(`<table class="table nexus-interaction-table mb-0"><caption class="visually-hidden">Pedidos de revisão</caption>
      <thead><tr><th scope="col">Protocolo</th><th scope="col">Ação</th></tr></thead><tbody>
      <tr><th scope="row">NX-248</th><td><a href="#block-card-detail">Ver pedido</a></td></tr>
      </tbody></table><p id="block-card-detail" tabindex="-1">Pedido de revisão de cadastro.</p>`, { start: 'Bloquear cartão', release: 'Liberar cartão' })),
  interactionExample('AV-M104/G2/miniaturas', 'bloqueio-em-regiao-de-acao-principal bloqueio-em-regiao-de-acao-discreta bloqueio-em-regiao-de-icone',
    'Bloqueio de regiões pequenas', 'Bloqueie uma área de ação por vez.',
    '<div class="nexus-move-board">' + [
      ['Principal', 'Confirmar revisão', 'btn-primary'], ['Discreta', 'Consultar protocolo', 'btn-outline-secondary'],
      ['Ícone', 'Abrir pesquisa', 'btn-outline-secondary'],
    ].map(([label, action, tone], index) => blockRegion(
      `<a class="btn ${tone}" aria-label="${action}" href="#mini-${index}">${index === 2 ? '?' : action}</a><p class="visually-hidden" id="mini-${index}" tabindex="-1">${action} nesta demonstração.</p>`,
      { start: 'Bloquear · ' + label, release: 'Liberar · ' + label },
    )).join('') + '</div>'),
  interactionExample('AV-M104/G3/linha', 'primeira-linha segunda-linha terceira-linha', 'Bloqueio por linha',
    'Bloqueie a edição de um protocolo enquanto os outros continuam disponíveis.',
    `<table class="table nexus-interaction-table"><caption class="visually-hidden">Permissões por protocolo</caption>
        <thead><tr><th scope="col">Protocolo</th><th scope="col">Permissão</th></tr></thead><tbody>
      ${['NX-301', 'NX-302', 'NX-303'].map(id => `<tr><th scope="row">${id}</th><td>${blockRegion(
        `<label><input type="checkbox"> Revisado</label>`, { start: 'Bloquear ' + id, release: 'Liberar ' + id },
      )}</td></tr>`).join('')}</tbody></table>`),
  interactionExample('AV-M104/G4/progresso', 'progresso cancelar', 'Bloqueio com progresso',
    'Acompanhe o avanço da importação simulada ou cancele a operação.',
    blockRegion('<p class="mb-0">Arquivo selecionado para importação.</p>', {
      mode: 'progress', start: 'Iniciar importação', release: 'Cancelar importação', tone: 'btn-primary',
    })),
  interactionExample('AV-M104/G5/falha', 'erro tentar-novamente', 'Bloqueio com recuperação',
    'A primeira tentativa simula uma falha. A nova tentativa conclui a operação.',
    blockRegion('<p class="mb-0">Sincronização da fila de revisão.</p>', {
      mode: 'recovery', start: 'Sincronizar fila', release: 'Cancelar sincronização',
    })),
  interactionExample('AV-M104/G6/leitura', 'bloquear-edicao acao-de-liberacao', 'Bloqueio somente leitura',
    'O texto permanece disponível para seleção e cópia durante a suspensão da edição.',
    blockRegion('<label class="form-label" for="block-readonly">Nota de revisão</label><textarea rows="2" class="form-control" id="block-readonly">Conferir os registros do trimestre.</textarea>', {
      mode: 'readonly', start: 'Bloquear edição', release: 'Liberar edição',
    })),
  interactionExample('AV-M104/G7/pagina', 'aplicar-sobreposicao-de-pagina', 'Bloqueio de página',
    'A sobreposição ocupa a janela e mantém o foco dentro do diálogo até a liberação.',
    `<div data-nexus-page-block>
      <button class="btn btn-outline-secondary" type="button" data-page-block-start aria-haspopup="dialog">Aplicar bloqueio de página</button>
      <dialog class="nexus-block-dialog" aria-labelledby="block-page-title">
        <h3 id="block-page-title">Página bloqueada</h3><p>Conclua ou interrompa a revisão para voltar ao catálogo.</p>
        <form method="dialog"><button class="btn btn-primary" type="submit" autofocus>Liberar página</button></form>
      </dialog>
    </div>`),
];

function moveItem(name, alternative) {
  return `<li class="nexus-move-item" data-move-item="${name}">
    ${alternative ? `<strong>${name}</strong>
      <button class="btn btn-outline-secondary btn-sm" type="button" data-move-step="-1" aria-label="Mover ${name} para cima">↑</button>
      <button class="btn btn-outline-secondary btn-sm" type="button" data-move-step="1" aria-label="Mover ${name} para baixo">↓</button>` :
      `<button class="btn btn-outline-secondary" type="button" aria-label="Mover ${name}" aria-pressed="false" draggable="true" data-move-pick>${name}</button>`}
  </li>`;
}

function moveZone(label, names, { grid = false, alternative = false } = {}) {
  return `<div class="nexus-move-zone" data-move-zone>
    <h3 class="h6">${label}</h3><ul class="nexus-move-list" role="list" aria-label="${label}" data-layout="${grid ? 'grid' : 'list'}"
      data-move-list="${label}">${names.map(name => moveItem(name, alternative)).join('')}</ul>
    ${alternative ? '' : `<button class="btn btn-outline-secondary btn-sm" type="button" data-move-end>Soltar em ${label}</button>`}
  </div>`;
}

function moveBoard(zones, reset = false) {
  return `<div data-nexus-move><div class="nexus-move-board">${zones.join('')}</div>
    ${reset ? '<button class="btn btn-outline-secondary mt-2" type="button" data-move-reset>Restaurar ordem</button>' : ''}
    <p class="nexus-block-status" role="status" data-move-status></p>
  </div>`;
}

const drag = [
  interactionExample('AV-M105/G1/lista', 'arrastar-item restaurar-ordem', 'Ordenação de lista',
    'Arraste um item antes de outro ou selecione a origem e o destino por teclado ou toque. Também é possível restaurar a ordem.',
    moveBoard([moveZone('Fila de revisão', ['Conferir cadastro', 'Validar prazo', 'Enviar parecer'])], true)),
  interactionExample('AV-M105/G2/listas', 'origem-em-lista destino-em-outra-lista', 'Redistribuição de itens',
    'Mova tarefas entre as colunas. Use o botão Soltar da coluna para inserir no final.',
    moveBoard([moveZone('Em triagem', ['Revisar cadastro', 'Verificar acesso']), moveZone('Concluído', ['Confirmar endereço'])])),
  interactionExample('AV-M105/G3/grade', 'mover-item-na-grade', 'Ordenação de grade',
    'Reorganize a sequência dos cartões em uma grade responsiva.',
    moveBoard([moveZone('Painéis', ['Solicitações', 'Equipe', 'Prazo', 'Auditoria'], { grid: true })])),
  interactionExample('AV-M105/G4/pastas', 'arquivo-de-origem pasta-de-destino', 'Mover arquivo para pasta',
    'Arraste o arquivo para uma pasta ou selecione o arquivo e use o botão da pasta.',
    moveBoard([moveZone('Entrada', ['relatorio-de-revisao.pdf']), moveZone('Documentos', []), moveZone('Arquivo', [])])),
  interactionExample('AV-M105/G5/alternativa', 'mover-para-cima mover-para-baixo', 'Ordenação por botões',
    'Use as setas para ajustar a posição de cada documento.',
    moveBoard([moveZone('Documentos da revisão', ['Pauta', 'Relatório', 'Parecer'], { alternative: true })])),
];

export const interactionFamilies = [
  { id: 'avatares', title: 'Avatares', description: 'Identifique pessoas, grupos e estados de presença em diferentes espaços.',
    examples: avatars, modules: ['interactions', 'interface'], wrapper: 'nexus-interactions nexus-interface', path: 'interacoes' },
  { id: 'bloqueio-contextual', title: 'Bloqueio contextual', description: 'Suspenda ações durante processamento, revisão ou indisponibilidade.',
    examples: blocks, modules: ['interactions'], wrapper: 'nexus-interactions', path: 'interacoes' },
  { id: 'arrastar-e-soltar', title: 'Arrastar e soltar', description: 'Reordene e transfira itens com ponteiro, teclado ou toque.',
    examples: drag, modules: ['interactions'], wrapper: 'nexus-interactions', path: 'interacoes' },
];
