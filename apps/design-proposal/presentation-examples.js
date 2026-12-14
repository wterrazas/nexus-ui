function presentationDemo(reference, variants, title, description, markup) {
  return { id: reference.split('/').pop(), reference, variants: variants.split(' '), title, description, markup };
}

const scenes = [
  ['Pesquisa', 'As equipes consolidaram as entrevistas e organizaram as primeiras hipóteses.'],
  ['Planejamento', 'As dependências e os responsáveis já estão definidos.'],
  ['Implementação', 'O primeiro grupo de trabalho está experimentando o fluxo.'],
  ['Acompanhamento', 'A equipe acompanha os indicadores no piloto.'],
];

function artwork(index) {
  if (index === 0) {
    return '<img class="nexus-carousel-photo" src="/assets/workspace-courtyard.webp" alt="">';
  }
  return '<span class="nexus-carousel-art" data-art="' + (index + 1) + '" aria-hidden="true"></span>';
}

export function carousel(label, { count = 4, caption = 'overlay', fade = false, thumbnails = false, campaign = false, content = scenes, autoplay = fade, media = artwork } = {}) {
  const slides = content.slice(0, count);
  return `<div class="nexus-carousel" role="region" aria-roledescription="carrossel" aria-label="${label}" data-nexus-carousel data-caption="${caption}"${fade ? ' data-transition="fade"' : ''}${autoplay ? ' data-carousel-autoplay' : ''}>
    ${fade ? `<div><button class="btn btn-outline-secondary" type="button" data-carousel-rotation>${autoplay ? 'Pausar reprodução' : 'Iniciar reprodução'}</button></div>` : ''}
    <div>
      ${slides.map(([title, text], index) => `<div role="group" aria-roledescription="slide"
        aria-label="${index + 1} de ${count}: ${title}" data-slide${index ? ' hidden' : ''}>
        <div class="nexus-carousel-media">${media(index)}</div>
        <div class="nexus-carousel-caption"><h3 class="h6">${title}</h3><p>${text}</p>
          ${campaign ? `<details class="mt-2"><summary>Ver atividade</summary><p>${['Revisar notas da pesquisa.', 'Confirmar datas com as equipes.', 'Registrar retorno do piloto.'][index]}</p></details>` : ''}
        </div>
      </div>`).join('')}
    </div>
    <div class="nexus-carousel-controls" role="group" aria-label="Controles">
      <button class="btn btn-outline-secondary" type="button" data-slide-step="-1">Anterior</button>
      ${caption === 'below' ? '' : slides.map(([title], index) => `<button class="btn btn-outline-secondary" type="button"
        aria-label="${index + 1}: ${title}" data-slide-to="${index}"${index ? '' : ' aria-current="true"'}${thumbnails ? ' data-thumbnail' : ''}>
        ${thumbnails ? media(index) : index + 1}
      </button>`).join('')}
      <button class="btn btn-outline-secondary" type="button" data-slide-step="1">Próximo</button>
    </div>
    <div class="visually-hidden" data-carousel-status aria-live="polite" aria-atomic="true"></div>
  </div>`;
}

const carouselExamples = [
  presentationDemo('AV-M087/G1/legendas', 'primeira-imagem segunda-imagem terceira-imagem quarta-imagem', 'Carrossel com legendas',
    'Use as setas do teclado ou os controles para alternar entre quatro etapas.', carousel('Etapas do projeto')),
  presentationDemo('AV-M087/G2/transicao', 'fusao-entre-imagens reproducao-manual reproducao-automatica', 'Transição e reprodução automática',
    'Controle a reprodução, que para quando o foco entra no carrossel. O movimento reduzido desativa o avanço automático inicial.',
    carousel('Visão geral do projeto', { count: 3, fade: true })),
  presentationDemo('AV-M087/G3/miniaturas', 'primeira-midia segunda-midia terceira-midia quarta-midia', 'Navegação por miniaturas',
    'Selecione uma miniatura para abrir diretamente a etapa correspondente.', carousel('Galeria do projeto', { thumbnails: true })),
  presentationDemo('AV-M087/G4/campanha', 'primeiro-quadro segundo-quadro terceiro-quadro', 'Sequência de mídia em contexto',
    'Abra a atividade associada a cada etapa do projeto.', carousel('Atividades do piloto', { count: 3, campaign: true })),
  presentationDemo('AV-M087/G5/legenda-externa', 'navegacao-anterior navegacao-seguinte', 'Legenda abaixo da mídia',
    'A legenda ocupa uma área reservada abaixo da mídia.', carousel('Resumo das entregas', { count: 3, caption: 'below' })),
];

function footerTable() {
  const perPage = 5;
  const rows = Array.from({ length: 46 }, (_, index) => `<tr${index >= perPage ? ' hidden' : ''}>
      <th scope="row">NX-${301 + index}</th><td>${['Em triagem', 'Em revisão', 'Concluído'][index % 3]}</td>
    </tr>`).join('');
  return `<div class="nexus-footer-panel" data-nexus-pagination data-per-page="${perPage}">
    <table class="table nexus-page-table nexus-footer-table">
      <caption class="visually-hidden">Solicitações em acompanhamento</caption>
      <thead><tr><th scope="col">Protocolo</th><th scope="col">Situação</th></tr></thead>
      <tbody data-pages-list>${rows}</tbody>
    </table>
    <footer>
      <div class="nexus-footer-layout">
        <label for="footer-page-size">Linhas por página</label>
        <select class="form-select w-auto" id="footer-page-size" data-page-size>
          <option value="5">5</option><option value="10">10</option><option value="20">20</option>
        </select>
        <p role="status" data-page-status></p>
      </div>
      <nav aria-label="Páginas de solicitações" class="nexus-page-controls"></nav>
    </footer>
  </div>`;
}

const footerExamples = [
  presentationDemo('AV-M090/G1/aplicacao', 'marca-textual-e-versao', 'Rodapé de aplicação',
    'Identifique o sistema e a versão usada pela equipe.',
    `<div class="nexus-footer-panel"><footer class="nexus-footer-layout"><strong>Nexus UI</strong><span>Versão 0.1.0</span></footer></div>`),
  presentationDemo('AV-M090/G2/sincronizacao', 'status-e-nova-tentativa', 'Estado de sincronização',
    'Faça uma nova tentativa e acompanhe o resultado na mensagem de status.',
    `<div class="nexus-footer-panel" data-nexus-loading>
      <footer class="nexus-footer-layout" data-loading-region>
        <span data-loading-result="Fila sincronizada.">A sincronização da fila foi interrompida.</span>
        <button type="button" class="btn btn-outline-secondary" data-loading-trigger data-loading-start="Sincronizando a fila." data-loading-done="Sincronização concluída.">
          <span data-loading-indicator hidden><span class="spinner-border spinner-border-sm" aria-hidden="true"></span></span>
          Tentar novamente
        </button>
      </footer><p role="status"></p>
    </div>`),
  presentationDemo('AV-M090/G3/tabela', 'cinco-linhas dez-linhas vinte-linhas paginacao-de-intervalo-longo', 'Rodapé de tabela',
    'Escolha quantas linhas deseja ver e navegue pelo intervalo de páginas.', footerTable()),
  presentationDemo('AV-M090/G4/cartao', 'cancelar salvar', 'Ações em rodapé de cartão',
    'Salve a preferência neste exemplo ou restaure o último valor salvo.',
    `<form class="nexus-footer-panel" data-nexus-footer-form data-footer-success="Preferência salva: {valor}." data-footer-reset="Preferência restaurada.">
      <label class="form-label" for="footer-team">Equipe de triagem</label>
      <input id="footer-team" name="equipe" class="form-control" value="Atendimento" required>
      <footer class="nexus-footer-actions">
        <button class="btn btn-outline-secondary" type="reset">Cancelar</button>
        <button class="btn btn-primary" type="submit">Salvar</button>
      </footer><p role="status" data-footer-status></p>
    </form>`),
  presentationDemo('AV-M090/G5/fixo', 'descartar salvar-projeto', 'Barra fixa de edição',
    'Role a área de edição para verificar que as ações permanecem visíveis.',
    `<form class="nexus-footer-panel" data-nexus-footer-form data-footer-success="Projeto salvo: {valor}." data-footer-reset="Alterações descartadas.">
      <div class="nexus-footer-scroll" role="region" aria-label="Área de edição do projeto" tabindex="0">
        <div class="p-2">
          <label class="form-label" for="footer-project">Nome do projeto</label>
          <input class="form-control" id="footer-project" name="projeto" value="Central de solicitações" required>
          <label class="form-label mt-3" for="footer-objective">Objetivo</label>
          <textarea id="footer-objective" name="objetivo" class="form-control" rows="4">Reunir as solicitações internas e acompanhar a triagem.</textarea>
          <label class="form-label mt-3" for="footer-note">Notas da revisão</label>
          <textarea id="footer-note" name="notas" class="form-control" rows="3"></textarea>
        </div>
        <footer class="nexus-footer-actions nexus-footer-sticky">
          <button class="btn btn-outline-secondary" type="reset">Descartar</button>
          <button class="btn btn-primary" type="submit">Salvar projeto</button>
        </footer>
      </div><p role="status" data-footer-status></p>
    </form>`),
  presentationDemo('AV-M090/G6/divulgacao', 'navegacao-institucional inscricao-em-novidades', 'Rodapé de divulgação',
    'Navegue pelas informações institucionais e experimente a inscrição local.',
    `<div class="nexus-footer-panel"><footer>
      <nav class="nexus-footer-layout" aria-label="Informações institucionais">
        <a href="#footer-about">Sobre o programa</a><a href="#footer-contact">Contato</a>
      </nav>
      <p id="footer-about" tabindex="-1">O programa reúne práticas de atendimento interno.</p>
      <p id="footer-contact" tabindex="-1">A equipe recebe dúvidas pelo canal interno de suporte.</p>
      <form data-nexus-footer-form data-footer-clear data-footer-success="Inscrição simulada confirmada.">
        <label class="form-label" for="footer-email">E-mail para novidades</label>
        <input class="form-control" id="footer-email" name="email" type="email" autocomplete="email" required>
        <button class="btn btn-primary mt-2" type="submit">Inscrever-se</button>
        <p role="status" data-footer-status></p>
      </form>
    </footer></div>`),
];

function progressBar(label, value, { tone = 'primary', size = 'standard', striped = false, stacked = false, dynamic = false } = {}) {
  const indicator = `<div class="progress nexus-progress-track" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100"
    aria-valuenow="${value}" data-size="${size}" style="--nexus-progress-value: ${value}%">
    <div class="progress-bar${striped ? ' progress-bar-striped' : ''}" data-tone="${tone}"></div>
  </div>`;
  if (stacked) return indicator;
  return `<div><p class="mb-1">${label} <strong${dynamic ? ' data-progress-value' : ''}>${value}%</strong></p>${indicator}</div>`;
}

function progressList(rows) {
  return '<ul class="nexus-progress-list">' + rows.map(args => '<li>' + progressBar(...args) + '</li>').join('') + '</ul>';
}

const composition = [
  ['Pago', 40, 'success'], ['Enviado', 30, 'primary'], ['Visualizado', 20, 'info'], ['Vencido', 10, 'danger'],
];

const progressExamples = [
  presentationDemo('AV-M096/G1/cores', 'primario sucesso informacao aviso perigo', 'Papéis de progresso',
    'O rótulo e a porcentagem complementam a cor.',
    progressList([['Primário', 58], ['Sucesso', 100, { tone: 'success' }], ['Informação', 45, { tone: 'info' }],
      ['Aviso', 72, { tone: 'warning' }], ['Perigo', 90, { tone: 'danger' }]])),
  presentationDemo('AV-M096/G2/alturas', 'fino padrao alto-com-legenda-de-edicao alto-com-legenda-de-envio', 'Altura e rótulo do progresso',
    'Compare a espessura das barras e a leitura das legendas de edição e envio.',
    progressList([['Fino', 30, { size: 'thin' }], ['Padrão', 48], ['Edição', 64, { size: 'tall' }], ['Envio', 82, { size: 'tall', tone: 'info' }]])),
  presentationDemo('AV-M096/G3/listras', 'listrado listrado-de-sucesso exportacao-animada', 'Listras e animação',
    'Inicie a exportação para acompanhar seu avanço. A preferência por movimento reduzido mantém as listras estáticas.',
    `<div class="nexus-progress-panel">
      ${progressList([['Validação', 55, { striped: true }], ['Revisão', 100, { striped: true, tone: 'success' }]])}
      <div class="mt-3" data-nexus-progress="export">
        ${progressBar('Exportação', 0, { striped: true, dynamic: true })}
        <button type="button" class="btn btn-outline-secondary mt-2">Exportar relatório</button>
        <p role="status"></p>
      </div>
    </div>`),
  presentationDemo('AV-M096/G4/composicao', 'pago enviado visualizado vencido', 'Barra com segmentos',
    'Leia a participação de cada situação no total de faturas.',
    `<div class="progress-stacked nexus-progress-stack" role="group" aria-label="Distribuição das faturas">
      ${composition.map(([label, value, tone]) => progressBar(label, value, { tone, stacked: true })).join('')}
    </div><ul class="mt-2 mb-0">${composition.map(([label, value]) => `<li>${label}: ${value}%</li>`).join('')}</ul>`),
  presentationDemo('AV-M096/G5/tarefa', 'tarefa-com-responsavel', 'Progresso de tarefa',
    'O responsável aparece junto ao andamento da atividade.',
    `<div class="nexus-progress-panel"><p><strong>Ana Lima</strong> · Equipe de Operações</p>${progressBar('Revisão de acessos', 58)}</div>`),
  presentationDemo('AV-M096/G6/uso', 'capacidade-usada-e-acao-contextual', 'Progresso de armazenamento',
    'Remova arquivos temporários no exemplo para reduzir o uso do espaço.',
    `<div class="nexus-progress-panel" data-nexus-progress="storage">
      ${progressBar('Capacidade utilizada', 82, { tone: 'warning', dynamic: true })}
      <button class="btn btn-outline-secondary mt-2" type="button">Limpar temporários</button><p role="status"></p>
    </div>`),
  presentationDemo('AV-M096/G7/meta', 'valor-atual-da-meta', 'Progresso de meta',
    'A legenda apresenta a quantidade atual em relação à meta do período.',
    `<div class="nexus-progress-panel">${progressBar('37 de 50 revisões mensais', 74)}</div>`),
  presentationDemo('AV-M096/G8/aneis', 'receita projetos horas', 'Indicadores em anel', 'Compare as três métricas com seus rótulos e valores.',
    `<div class="nexus-progress-rings">
      ${[['Receita', 68], ['Projetos', 50], ['Horas', 81]].map(([label, value]) => `<div>
        <p class="mb-1">${label}</p><div class="nexus-progress-ring" role="progressbar" aria-label="${label}"
          aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}" style="--nexus-progress-value: ${value}%"><span>${value}%</span></div>
      </div>`).join('')}
    </div>`),
  presentationDemo('AV-M096/G9/lista', 'primeiro-registro segundo-registro terceiro-registro quarto-registro', 'Progresso em lista',
    'Acompanhe o estado de quatro registros em uma lista rotulada.',
    progressList([['Inventário', 100, { tone: 'success' }], ['Conferência', 76], ['Auditoria', 41], ['Entrega', 0]])),
];

export const presentationFamilies = [
  { id: 'carrossel', title: 'Carrossel', description: 'Apresente etapas e mídias com controles, legendas e reprodução opcional.',
    examples: carouselExamples, modules: ['presentation'], wrapper: 'nexus-presentation' },
  { id: 'rodape', title: 'Rodapé', description: 'Organize status, paginação, links e ações ao fim de uma região.',
    examples: footerExamples, modules: ['presentation', 'navigation', 'loading'], wrapper: 'nexus-presentation nexus-navigation nexus-loading' },
  { id: 'progresso', title: 'Barras de progresso', description: 'Comunique quanto foi concluído em tarefas, metas e conjuntos de dados.',
    examples: progressExamples, modules: ['presentation'], wrapper: 'nexus-presentation' },
];
