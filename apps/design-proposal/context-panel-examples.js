import { operationalClip, operationalTranscript } from './operational-media.js';
import { example } from './chart-examples.js';
import { action, btn, buttons, select, status } from './dashboard-examples.js';
import { choose, grid, input } from './commerce-examples.js';
import { carousel } from './presentation-examples.js';
import { wizard } from './form-layout-examples.js';
import { avatar, avatarGroup } from './interaction-examples.js';

const dialog = (...args) => example('AV-M074', ...args);
const panel = (...args) => example('AV-M077', ...args);
const feedback = '<p class="nexus-dashboard-status mb-0" role="status" tabindex="-1" data-context-status></p>';
const submit = (label, message) => `<button class="btn btn-primary" value="${message}">${label}</button>`;
const cancel = (label = 'Cancelar') => `<button class="btn btn-outline-secondary" value="cancel" formnovalidate>${label}</button>`;
const textarea = (label, name = '') => `<label class="nexus-dashboard-field"><span>${label}</span><textarea class="form-control" rows="3" ${name}></textarea></label>`;
const checkbox = label => `<label class="d-block"><input class="form-check-input" type="checkbox"> ${label}</label>`;
const choice = (label, name, values) => select(label, values, `name="${name}"`);

function popup(id, label, title, content, actions = [], { position = '', undo = false, wizard = false } = {}) {
  const close = btn('Fechar', 'data-context-close');
  return `<div data-context-dialog>
    ${undo ? '<p data-context-undo-record>Item em revisão: Aurora</p>' : ''}
    ${btn(label, 'data-context-open')}
    <dialog class="nexus-popup" aria-labelledby="context-${id}" data-context-position="${position}">
      <header class="nexus-popup-heading"><h3 id="context-${id}">${title}</h3>${close}</header>
      ${wizard ? content : `<form method="dialog" class="nexus-context-form">
        <div class="d-grid gap-2">${content}</div>
        ${actions.length ? buttons(...actions) : ''}
        <p class="nexus-dashboard-status mb-0" role="status" data-context-inline></p>
      </form>`}
    </dialog>
    ${feedback}
    ${undo ? btn('Desfazer', 'data-context-undo hidden') : ''}
  </div>`;
}

const note = text => `<p class="mb-0">${text}</p>`;
const menu = (label, entries) => `<details class="nexus-dashboard-menu">
  <summary>${label}</summary>${entries.map(([name, message]) => action(name, message)).join('')}
</details>`;
const studio = (className = '', alt = 'Pátio do estúdio com mesas e vegetação') =>
  `<img class="img-fluid rounded ${className}" src="/assets/workspace-courtyard.webp" alt="${alt}" width="1200" height="675">`;
const choices = ['Revisar escopo', 'Ver cronograma', 'Abrir materiais'];
const slides = [
  ['Pauta', 'Confira os materiais que serão revisados.'],
  ['Participantes', 'Convide as pessoas responsáveis pela aprovação.'],
  ['Encaminhamentos', 'Registre a próxima entrega na agenda.'],
];
const gallery = `<div class="nexus-presentation" data-context-gallery>${carousel('Fotos do estúdio', {
  count: 3, caption: 'below', content: [['Pátio do estúdio', 'Enquadramento geral.'],
    ['Área de convivência', 'Recorte à esquerda.'], ['Vegetação', 'Recorte à direita.']],
  media: index => studio(['nexus-context-photo', 'nexus-context-photo nexus-context-photo-left', 'nexus-context-photo nexus-context-photo-right'][index], ''),
})}</div>`;

const dialogExamples = [
  dialog('G1/confirmacao', 'Confirmação com texto', 'Digite ARQUIVAR para confirmar o arquivamento de exemplo.',
    'texto-para-confirmacao cancelar confirmar-acao-ficticia',
    popup('archive', 'Abrir confirmação', 'Arquivar rascunho', input('Texto para confirmação', 'required pattern="ARQUIVAR" placeholder="ARQUIVAR"'),
      [cancel(), submit('Arquivar rascunho', 'Rascunho fictício arquivado.')])),
  dialog('G2/alteracoes', 'Alterações pendentes', 'Escolha o que fazer com o rascunho.',
    'continuar-editando descartar-alteracoes salvar',
    popup('changes', 'Revisar alterações', 'Alterações no rascunho', textarea('Observação para o rascunho'),
      [cancel('Continuar editando'), submit('Descartar alterações', 'Alterações fictícias descartadas.'), submit('Salvar', 'Rascunho fictício salvo.')])),
  dialog('G3/sessao', 'Sessão perto de expirar', 'Experimente a renovação da sessão demonstrativa.',
    'aviso-de-expiracao renovar-sessao-ficticia',
    popup('session', 'Ver aviso de sessão', 'Prazo da sessão de exemplo', note('A sessão fictícia vence em cinco minutos.'),
      [submit('Renovar sessão', 'Sessão fictícia renovada.')])),
  dialog('G4/sucesso', 'Resultado confirmado', 'Confirme a leitura de um resultado de exemplo.',
    'resultado-com-confirmacao',
    popup('success', 'Ver resultado', 'Revisão concluída', note('A equipe de exemplo concluiu a revisão de quatro peças.'),
      [submit('Confirmar leitura', 'Leitura confirmada.')])),
  dialog('G5/convite', 'Convites para a equipe', 'Adicione endereços de teste e selecione a permissão do grupo.',
    'campo-de-e-mail-com-tags remover-convite editor leitor administrador copiar cancelar convidar',
    popup('invite', 'Abrir convites', 'Convidar para a revisão',
      `<div class="d-grid gap-2" data-context-invites>
        ${input('E-mail para convite', 'type="email" placeholder="lia@example.invalid" data-context-email')}
        ${btn('Adicionar e-mail', 'data-context-add')}
        <ul class="list-unstyled d-grid gap-1 mb-0" data-context-tags aria-label="Convites adicionados"></ul>
      </div>${choice('Permissão do convite', 'role', ['Leitor', 'Editor', 'Administrador'])}${btn('Copiar endereços', 'data-context-copy')}`,
      [cancel(), submit('Convidar', 'Convites fictícios registrados.')])),
  dialog('G6/criar', 'Criação de evento', 'Escolha uma data no calendário do campo e informe o horário.',
    'nome data hora calendario cancelar criar-evento-ficticio',
    popup('event', 'Novo evento', 'Agendar revisão', grid(
      input('Nome do evento', 'required maxlength="80"'), input('Data do evento', 'type="date" required'), input('Hora do evento', 'type="time" required')),
      [cancel(), submit('Criar evento fictício', 'Evento fictício criado.')])),
  dialog('G7/edicao', 'Edição de registro', 'Revise os dados de exemplo antes de salvar.',
    'campos-preenchidos e-mail telefone estado-do-registro cancelar salvar',
    popup('edit', 'Editar registro', 'Editar contato do estúdio', grid(
      input('E-mail do registro', 'type="email" value="lia@example.invalid" required data-context-edit-field'),
      input('Telefone do registro', 'type="tel" value="(00) 00000-0000" required data-context-edit-field'),
      choice('Estado do registro', 'record-state', ['Ativo', 'Em revisão', 'Arquivado'])),
      [cancel(), submit('Salvar registro', 'Registro fictício salvo.')])),
  dialog('G8/feedback', 'Avaliação da revisão', 'Selecione uma nota e indique os pontos que deseja comentar.',
    'avaliacao-em-cinco-opcoes escolhas-multiplas comentario adiar enviar-avaliacao-ficticia',
    popup('rating', 'Avaliar revisão', 'Avaliação da revisão de exemplo',
      choice('Nota da revisão', 'rating', ['1 · Muito ruim', '2 · Ruim', '3 · Regular', '4 · Boa', '5 · Muito boa']) +
      `<fieldset><legend class="h6">Aspectos avaliados</legend>${checkbox('Prazo')}${checkbox('Clareza')}${checkbox('Qualidade')}</fieldset>` + textarea('Comentário da avaliação'),
      [cancel('Adiar'), submit('Enviar avaliação', 'Avaliação fictícia registrada.')])),
  dialog('G9/midia', 'Galeria ampliada', 'Navegue pelos enquadramentos da foto do pátio.',
    'imagem-ampliada foto-anterior proxima-foto',
    popup('gallery', 'Ampliar fotos', 'Fotos do pátio', gallery), 'full'),
  dialog('G10/arquivos', 'Seleção local de arquivos', 'Selecione arquivos para conferir os nomes no diálogo.',
    'area-de-selecao-de-arquivos',
    popup('files', 'Selecionar arquivos', 'Arquivos para revisão',
      input('Arquivos locais', 'type="file" multiple data-context-files') + '<p class="mb-0" data-context-file-list></p>')),
  dialog('G11/link', 'Permissões de um link', 'Mude a permissão e a validade do endereço de exemplo.',
    'pode-visualizar pode-comentar pode-editar expira-em-sete-dias expira-em-trinta-dias sem-expiracao copiar-link concluir',
    popup('link', 'Configurar link', 'Link de compartilhamento fictício',
      grid(choice('Permissão do link', 'permission', ['Pode visualizar', 'Pode comentar', 'Pode editar']),
        choice('Validade do link', 'expiration', ['Sete dias', 'Trinta dias', 'Sem expiração'])) +
      '<p class="text-break mb-0" data-context-link></p>' + btn('Copiar link de exemplo', 'data-context-copy'),
      [submit('Concluir', 'Permissões fictícias registradas.')])),
  dialog('G12/etapas', 'Agendamento em três etapas', 'Escolha um projeto e um horário antes de confirmar.',
    'projeto horario confirmacao avancar retornar',
    popup('steps', 'Agendar projeto', 'Agendamento do projeto', wizard([
      ['Projeto', choose('Projeto do agendamento', ['Aurora', 'Maré'], 'name="project"')],
      ['Horário', choose('Horário do agendamento', ['10h', '15h'], 'name="meeting-time"')],
      ['Confirmação', '<dl class="nexus-sale-facts"><div><dt>Projeto</dt><dd data-wizard-value="project"></dd></div><div><dt>Horário</dt><dd data-wizard-value="meeting-time"></dd></div></dl>'],
    ]), [], { wizard: true })),
  dialog('G13/comandos', 'Busca de comandos', 'Filtre a lista e execute uma ação de exemplo.',
    'busca resultados-selecionaveis',
    popup('commands', 'Abrir comandos', 'Comandos do projeto', input('Buscar comando', 'type="search" data-context-search') +
      `<div class="d-grid gap-1" data-context-commands>${choices.map(label => submit(label, label + ' selecionado.')).join('')}</div>` +
      '<p data-context-search-empty hidden>Nenhum comando encontrado.</p>')),
  dialog('G14/tour', 'Tour do fluxo de revisão', 'Veja os três passos ou encerre o tour.',
    'pular anterior proximo',
    popup('tour', 'Iniciar tour', 'Tour da revisão', `<div data-context-stages>${slides.map(([title, text], index) =>
      `<section data-context-stage${index ? ' hidden' : ''}><h4 class="h6" tabindex="-1">${title}</h4>${note(text)}</section>`).join('')}
      ${buttons(btn('Anterior', 'data-context-step="-1" disabled'), btn('Próximo', 'data-context-step="1"'), cancel('Pular'))}
    </div>`)),
  dialog('G15/lateral', 'Painel lateral de detalhes', 'Consulte o estado da entrega sem trocar de página.',
    'abertura-lateral',
    popup('side', 'Abrir detalhes laterais', 'Entrega Aurora', note('A versão de revisão tem quatro peças. A próxima janela é às 15h.'), [], { position: 'side' })),
  dialog('G16/inferior', 'Ações no painel inferior', 'Escolha o que fazer com a pauta de revisão fictícia.',
    'baixar copiar-link mover excluir',
    popup('bottom', 'Abrir painel inferior', 'Opções da pauta',
      buttons('<a class="btn btn-outline-secondary" download="pauta-aurora.txt" href="data:text/plain;charset=utf-8,Pauta%20fict%C3%ADcia%20Aurora">Baixar pauta</a>',
        btn('Copiar link da pauta', 'data-context-copy data-context-copy-text="https://example.invalid/pauta-aurora"')),
      [submit('Mover pauta', 'Pauta fictícia movida.'), submit('Excluir pauta', 'Pauta fictícia excluída.')], { position: 'bottom' })),
  dialog('G17/menu', 'Menu de ações do projeto', 'Abra as opções referentes à revisão.',
    'lista-de-acoes-em-contexto',
    menu('Opções da revisão', [['Fixar revisão', 'Revisão fictícia fixada.'], ['Arquivar revisão', 'Revisão fictícia arquivada.']]) + status),
  dialog('G18/desfazer', 'Resultado com opção de desfazer', 'Remova o item de exemplo e desfaça a alteração em até oito segundos.',
    'resultado-temporario acao-de-desfazer',
    popup('undo', 'Remover item de exemplo', 'Retirar item da lista', note('O item Aurora será retirado da lista de revisão de exemplo.'),
      [cancel(), submit('Retirar item', 'Item fictício retirado.')], { undo: true })),
];

const panelStatus = name => `<p class="nexus-dashboard-status mb-0" role="status" data-panel-state="${name}"></p>`;
const tile = (title, content) => `<div class="nexus-panel-tile"><h3 class="h6">${title}</h3>${content}</div>`;
const panelMenu = menu('Opções do painel', [['Fixar painel', 'Painel fictício fixado.'], ['Editar preferências', 'Preferências do painel selecionadas.']]);
const tasks = ['Reunir referências', 'Revisar rascunho', 'Conferir acessibilidade', 'Registrar decisões', 'Agendar entrega'];
const editorial = (group, variant, title, text, position = '') => panel(group, title, text, variant, studio('nexus-context-photo ' + position, '') + tile(title, note(text)));
const panelExamples = [
  panel('G1/acoes', 'Cabeçalho com ações', 'Consulte a contagem de entregas do estúdio.', 'cabecalho-e-contagem menu acao-secundaria',
    tile('Entregas · 4', panelMenu + action('Atualizar painel', 'Contagem de exemplo atualizada: quatro entregas.') + status)),
  panel('G2/anatomia', 'Estrutura de um painel', 'Organize título, descrição e rodapé.', 'cabecalho corpo rodape',
    '<article class="nexus-panel-tile"><header><h3 class="h6">Cronograma do estúdio</h3></header><p>Três revisões previstas para esta semana.</p><footer>Atualizado em 14 de dezembro</footer></article>'),
  panel('G3/resumo', 'Resumo de atividade', 'Mostre a atividade principal de um período.', 'titulo-e-resumo-de-atividade',
    tile('Produção de dezembro', note('Oito entregas concluídas e duas em revisão.'))),
  panel('G4/materiais', 'Materiais da revisão', 'Reúna as opções de uma coleção de arquivos.', 'titulo-e-menu-contextual',
    tile('Materiais do projeto Aurora', panelMenu + status)),
  panel('G5/aprovacao', 'Aprovação de rascunho', 'Adie ou aprove o rascunho da capa de exemplo.', 'adiar aprovar-ficticiamente',
    tile('Capa Aurora', buttons(action('Adiar revisão', 'Revisão adiada.'), action('Aprovar rascunho', 'Rascunho fictício aprovado.')) + status)),
  panel('G6/projeto', 'Navegação do projeto', 'Abra as áreas relacionadas ao projeto Aurora.', 'projeto-com-navegacao-contextual',
    tile('Projeto Aurora', '<ul><li><a class="d-inline-block py-1" href="/catalogo/paginas/usuarios/projetos" data-example-file="projetos-do-perfil">Projetos do estúdio</a></li><li><a class="d-inline-block py-1" href="/catalogo/aplicacoes/agenda" data-example-file="agenda">Agenda do estúdio</a></li></ul>')),
  panel('G7/agenda', 'Próxima reunião', 'Registre a participação ou adie a resposta.', 'participar-ficticiamente adiar',
    tile('Revisão de quinta-feira · 15h', buttons(action('Participar', 'Participação fictícia registrada.'), action('Responder depois', 'Resposta adiada.')) + status)),
  editorial('G8/imagem-a', 'primeiro-contexto-editorial', 'Espaços de trabalho', 'Uma visita ao pátio do estúdio.'),
  editorial('G9/imagem-b', 'segundo-contexto-editorial', 'Encontro da equipe', 'A área de convivência no intervalo da revisão.', 'nexus-context-photo-left'),
  editorial('G10/imagem-c', 'terceiro-contexto-editorial', 'Luz no pátio', 'Um detalhe da vegetação ao longo da tarde.', 'nexus-context-photo-right'),
  panel('G11/bastidores', 'Bastidores em vídeo', 'Reproduza uma gravação curta de exemplo.', 'midia-em-contexto',
    `${operationalClip('panel-video-description', { className: 'w-100 rounded' })}<p id="panel-video-description" class="mb-0">Vinheta do estúdio com cenas do pátio e trilha instrumental.</p>${operationalTranscript}`),
  panel('G12/perfil', 'Perfil da equipe', 'Ative ou desative o acompanhamento do perfil.', 'avatar-identificacao-e-acao-de-seguir',
    tile('Ana Lima', avatar(0, { decorative: true }) + note('Operações') + btn('Seguir Ana', 'data-panel-follow aria-pressed="false"') + panelStatus('follow'))),
  panel('G13/participantes', 'Participantes da revisão', 'Mostre as pessoas inscritas na sessão.', 'grupo-de-avatares',
    tile('Três pessoas inscritas', avatarGroup('Equipe inscrita', [0, 1, 2]))),
  panel('G14/cliente', 'Identificação do cliente', 'Use iniciais quando o cliente não tiver foto.', 'identificacao-por-iniciais',
    tile('Cliente Maré', avatar(2, { image: false, name: 'Cliente Maré' }) + note('Aguardando a próxima revisão.'))),
  panel('G15/lista', 'Checklist da produção', 'Marque as tarefas concluídas.', 'cinco-tarefas-selecionaveis',
    `<fieldset data-panel-tasks><legend class="h6">Tarefas da produção</legend>${tasks.map(checkbox).join('')}${panelStatus('tasks')}</fieldset>`),
  panel('G16/hoje', 'Informação do dia', 'Destaque o compromisso mais próximo.', 'informacao-do-dia',
    tile('Hoje', note('A primeira revisão começa às 14h.'))),
  panel('G17/indicador', 'Indicador por período', 'Alterne a janela de contagem das entregas.', 'dia semana mes',
    `<div data-panel-period>${choice('Período das entregas', 'period', ['Dia', 'Semana', 'Mês'])}${panelStatus('period')}</div>`),
  panel('G18/hover', 'Elevação do painel', 'Passe o cursor ou mova o foco para destacar o painel.', 'repouso elevacao',
    '<div class="nexus-panel-tile nexus-panel-hover"><h3 class="h6">Revisão de materiais</h3><a href="/catalogo/paginas/dialogos-em-contexto" data-example-file="dialogos-em-contexto">Ver opções da revisão</a></div>'),
  panel('G19/plano', 'Plano do estúdio', 'Resuma o limite do plano demonstrativo.', 'resumo-de-plano-ficticio',
    tile('Plano Estúdio', note('Oito de dez vagas ocupadas.') + '<progress value="8" max="10" aria-label="Vagas ocupadas"></progress>')),
  panel('G20/carregamento', 'Carregamento de conteúdo', 'Substitua a espera pelo conteúdo de exemplo.', 'aguardando exibir-conteudo-carregado',
    tile('Projetos em revisão', panelStatus('loading') + btn('Exibir conteúdo carregado', 'data-panel-resolve="Três projetos carregados." data-panel-group="loading"'))),
  panel('G21/vazio', 'Lista vazia', 'Explique por que o painel ainda está vazio.', 'sem-projetos',
    tile('Projetos arquivados', note('Nenhum projeto foi arquivado neste período.'))),
  panel('G22/erro', 'Falha ao atualizar', 'Repita a tentativa de carregar os materiais.', 'erro tentar-novamente',
    tile('Materiais de revisão', panelStatus('error') + btn('Tentar novamente', 'data-panel-resolve="Materiais de exemplo carregados." data-panel-group="error"'))),
  panel('G23/indisponivel', 'Portal inativo', 'Ative o acesso ao portal de exemplo.', 'portal-inativo acao-de-ativar-ficticiamente',
    tile('Portal da equipe', panelStatus('portal') + btn('Ativar portal', 'data-panel-resolve="Portal fictício ativado." data-panel-group="portal"'))),
];

export const contextPanelFamilies = [
  { id: 'dialogos-em-contexto', route: '/catalogo/paginas/dialogos-em-contexto', title: 'Diálogos em contexto',
    description: 'Experimente confirmações, edição, mídia e ações rápidas em diálogos.', examples: dialogExamples,
    wrapper: 'nexus-feedback nexus-widgets', modules: ['feedback', 'widgets', 'presentation', 'form-workflows'] },
  { id: 'paineis-basicos', route: '/catalogo/componentes/paineis-de-conteudo/basicos', title: 'Painéis básicos',
    description: 'Explore painéis de conteúdo, ações, indicadores e estados.', examples: panelExamples,
    wrapper: 'nexus-widgets', modules: ['widgets', 'interactions'] },
].map(family => ({ ...family, layout: 'prototype-grid' }));
