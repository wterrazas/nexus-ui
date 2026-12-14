import { operationalClip, operationalTranscript } from './operational-media.js';
function widgetExample(reference, variants, title, description, markup) {
  return { id: reference.split('/').pop(), reference, variants: variants.split(' '), title, description, markup };
}

function widgetButton(label, attributes = '', tone = 'outline-secondary') {
  return `<button class="btn btn-${tone}" type="button" ${attributes}>${label}</button>`;
}

function widgetActions(items) {
  return '<div class="nexus-widget-actions">' + items.join('') + '</div>';
}

const chapters = [
  [0, 'Introdução', 'A vinheta apresenta a central de atendimento.'],
  [4, 'Primeiro trecho', 'A imagem aproxima a entrada da equipe.'],
  [8, 'Segundo trecho', 'O enquadramento avança em direção à área de revisão.'],
  [12, 'Final', 'O texto sinaliza que a equipe está pronta para a próxima etapa.'],
];

function mediaStatus() {
  return '<p class="nexus-widget-status" role="status" data-video-status></p>';
}

function mediaTimeline() {
  return `<div data-video-controls class="nexus-video-controls" hidden>
    <div class="nexus-video-timeline">
      <input type="range" min="0" max="0" step="0.1" value="0" dir="ltr" aria-label="Posição do vídeo" data-video-seek>
      <span class="nexus-video-clock" dir="ltr" data-video-clock>0:00 / 0:00</span>
    </div>
    ${widgetActions([
      widgetButton('Reproduzir', 'data-video-play', 'primary'),
      widgetButton('Silenciar', 'data-video-mute aria-pressed="false"'),
      '<label class="nexus-video-volume">Volume <input type="range" min="0" max="1" step="0.05" value="1" data-video-volume></label>',
    ])}
    ${widgetActions([
      widgetButton('<span data-video-float-label>Janela flutuante</span>', 'data-video-float aria-pressed="false"'),
      widgetButton('Tela inteira', 'data-video-fullscreen'),
    ])}
    <details><summary>Configurações</summary>
      <label for="media-rate">Velocidade</label><select id="media-rate" class="form-select w-auto mt-1" data-video-rate>
        <option value="0.75">0,75×</option><option value="1" selected>1×</option><option value="1.5">1,5×</option><option value="2">2×</option>
      </select>
    </details>
  </div>`;
}

const mediaExamples = [
  widgetExample('AV-M106/G1/player', 'reproduzir buscar-trecho silenciar volume configuracoes janela-flutuante tela-inteira',
    'Reprodutor completo', 'Controle o tempo, o áudio, a velocidade e a exibição da vinheta de atendimento.',
    `<div class="nexus-video-wrap" data-nexus-video>
      <div class="nexus-widget-body nexus-video-shell" data-video-shell>
        ${operationalClip('media-player-description')}${mediaTimeline()}
      </div>
      <p id="media-player-description" class="mt-2">Vinheta de 16 segundos com uma aproximação do pátio da central, quatro títulos na imagem e trilha instrumental sem falas.</p>
      ${operationalTranscript}
      ${mediaStatus()}
    </div>`),
  widgetExample('AV-M106/G2/comentarios', 'primeiro-trecho segundo-trecho terceiro-trecho solicitar-alteracoes aprovar',
    'Comentários vinculados ao tempo', 'Abra o instante citado na revisão e registre uma decisão local.',
    `<div class="nexus-video-wrap" data-nexus-video>
      <div class="nexus-widget-body nexus-video-shell" data-video-shell>${operationalClip('media-review-description')}</div>
      <p id="media-review-description" class="mt-2">Vinheta da central de atendimento. Os comentários indicam o que conferir em cada trecho.</p>
      <ol class="nexus-video-notes">${chapters.slice(1).map(([second, , note]) =>
        '<li>' + widgetButton('0:' + String(second).padStart(2, '0'), 'aria-label="Ir para 0:' + String(second).padStart(2, '0') + '" data-video-time="' + second + '"') + note + '</li>',
      ).join('')}</ol>
      ${widgetActions([
        widgetButton('Solicitar alterações', 'data-video-review="Alterações solicitadas para a vinheta." aria-pressed="false"'),
        widgetButton('Aprovar vinheta', 'data-video-review="Vinheta aprovada." aria-pressed="false"', 'primary'),
      ])}
      ${operationalTranscript}
      ${mediaStatus()}
    </div>`),
  widgetExample('AV-M106/G3/capitulos', 'introducao primeiro-trecho segundo-trecho final tela-inteira',
    'Reprodutor mínimo com capítulos', 'Use os controles do navegador e salte diretamente para um capítulo.',
    `<div class="nexus-video-wrap" data-nexus-video>
      <div class="nexus-widget-body nexus-video-shell" data-video-shell>
        ${operationalClip('media-chapter-description')}
        <div class="mt-2">${widgetButton('Tela inteira', 'data-video-fullscreen')}</div>
      </div>
      <p id="media-chapter-description" class="mt-2">Vinheta instrumental da central de atendimento em quatro capítulos.</p>
      <ol class="nexus-video-notes">${chapters.map(([second, title, description]) =>
        '<li>' + widgetButton(title, 'data-video-time="' + second + '"') + description + '</li>',
      ).join('')}</ol>
      ${operationalTranscript}
      ${mediaStatus()}
    </div>`),
  widgetExample('AV-M106/G4/dialogo', 'primeiro-clipe segundo-clipe terceiro-clipe quarto-clipe',
    'Mídia em diálogo', 'Abra um trecho de quatro segundos. Feche o diálogo para retomar do botão acionado.',
    `<div data-nexus-clips>
      ${widgetActions(chapters.map(([second, title]) => widgetButton(title, 'data-video-clip="' + second + '" aria-haspopup="dialog"')))}
      <dialog class="nexus-video-dialog" aria-labelledby="media-clip-title">
        <h3 id="media-clip-title">Trecho da central de atendimento</h3>
        ${operationalClip('media-clip-description', { label: 'Trecho da vinheta da central de atendimento' })}
        <p id="media-clip-description" class="my-2">Trecho da vinheta com trilha instrumental sem falas.</p>
        ${operationalTranscript}
        <form method="dialog"><button class="btn btn-outline-secondary" type="submit" autofocus>Fechar clipe</button></form>
      </dialog>
    </div>`),
];

function scrollViewport(label, content, { style = '', axis = 'block', extra = '' } = {}) {
  return `<div class="nexus-widget-body nexus-scroll-viewport" tabindex="0" role="region" aria-label="${label}"
    data-scroll-viewport data-scroll-style="${style}" data-scroll-axis="${axis}" ${extra}>${content}</div>`;
}

const requests = ['Cadastro recebido', 'Protocolo conferido', 'Responsável definido', 'Documentos anexados',
  'Análise iniciada', 'Pendência encaminhada', 'Prazo validado', 'Parecer em revisão', 'Devolução registrada',
  'Notificação enviada', 'Fila atualizada', 'Atendimento concluído'];

function scrollList(values) {
  return '<ol class="nexus-scroll-list" data-scroll-items>' + values.map(text => '<li>' + text + '</li>').join('') + '</ol>';
}

const scrollExamples = [
  widgetExample('AV-M107/G1/vertical', 'ir-ao-inicio ir-ao-fim', 'Lista com rolagem vertical',
    'Use o teclado dentro da região ou os atalhos para o início e o fim.',
    `<div data-nexus-scroll>
      ${scrollViewport('Lista de eventos', scrollList(requests))}
      <div class="mt-2">${widgetActions([widgetButton('Ir ao início', 'data-scroll-to="start"'), widgetButton('Ir ao fim', 'data-scroll-to="end"')])}</div>
    </div>`),
  widgetExample('AV-M107/G2/dois-eixos', 'horizontal vertical', 'Área com rolagem nos dois eixos',
    'Percorra a tabela na vertical e na horizontal. A área recebe foco sem deslocar a página inteira.',
    `<div data-nexus-scroll>${scrollViewport('Tabela rolável de protocolos',
      `<table class="table nexus-scroll-table"><caption class="visually-hidden">Histórico regional de protocolos</caption>
        <thead><tr><th scope="col">Protocolo</th><th scope="col">Registro</th><th scope="col">Equipe</th><th scope="col">Revisão</th><th scope="col">Prazo</th></tr></thead>
        <tbody>${requests.map((title, index) => '<tr><th scope="row">NX-' + (300 + index) + '</th><td>' + title + '</td><td>Operações regionais</td><td>Camila Moura</td><td>12/12/2026</td></tr>').join('')}</tbody>
      </table>`, { extra: 'style="max-inline-size: 32rem"' },
    )}</div>`),
  widgetExample('AV-M107/G3/faixa', 'deslocamento-horizontal', 'Faixa de itens em rolagem horizontal',
    'Role para ver todas as equipes. O início da faixa segue a direção de leitura.',
    `<div data-nexus-scroll>${scrollViewport('Faixa de equipes',
      '<ul class="nexus-scroll-list" data-layout="strip" role="list">' +
      ['Atendimento', 'Operações', 'Finanças', 'Suporte', 'Controle', 'Produto', 'Auditoria'].map(
        (team, index) => '<li><strong>' + team + '</strong><span class="d-block">' + (index + 2) + ' registros</span></li>',
      ).join('') + '</ul>', { axis: 'inline' },
    )}</div>`),
  widgetExample('AV-M107/G4/conversa', 'historico campo-de-composicao', 'Histórico de conversa rolável',
    'A mensagem digitada entra no histórico local e a visualização acompanha o último item.',
    `<div data-nexus-scroll>
      ${scrollViewport('Histórico da equipe', scrollList(requests.map((item, index) =>
        (index % 2 ? 'Bruno: ' : 'Ana: ') + item + '.',
      )))}
      <form class="mt-2">
        <label for="scroll-message" class="form-label">Mensagem para a equipe</label>
        <div class="nexus-widget-actions">
          <input class="form-control w-auto flex-grow-1" id="scroll-message" maxlength="220" required>
          <button class="btn btn-primary" type="submit">Enviar mensagem</button>
        </div>
      </form>
      <p class="nexus-widget-status" role="status" data-scroll-status></p>
    </div>`),
  widgetExample('AV-M107/G5/opcoes', 'trilho-sempre-visivel trilho-largo', 'Configurações de rolagem',
    'Compare o indicador persistente de posição e uma barra com largura padrão do sistema.',
    `<div class="d-grid gap-3">
      <div data-nexus-scroll>
        <h3 class="h6">Trilho sempre visível</h3>
        ${scrollViewport('Lista com indicador persistente', scrollList(requests), { style: 'always' })}
        <progress class="nexus-scroll-track" data-scroll-indicator max="100" value="0" aria-hidden="true"></progress>
      </div>
      <div data-nexus-scroll>
        <h3 class="h6">Trilho largo</h3>
        ${scrollViewport('Lista com trilho largo', scrollList(requests), { style: 'wide' })}
      </div>
    </div>`),
];

const starVariants = 'uma-estrela duas-estrelas tres-estrelas quatro-estrelas cinco-estrelas';
const ratingNumbers = Array.from({ length: 5 }, (_, index) => index + 1);

function stars(id, label, { selected = 0, disabled = false, required = false } = {}) {
  return `<fieldset data-rating-stars${disabled ? ' disabled' : ''}>
    <legend class="h6">${label}</legend>
    <div class="nexus-rating-stars">${ratingNumbers.map(value =>
      `<label data-rating-value="${value}"${value <= selected ? ' data-filled' : ''}>
        <input type="radio" class="visually-hidden" name="${id}" value="${value}" aria-label="${value} ${value === 1 ? 'estrela' : 'estrelas'}"
          ${value === selected ? 'checked' : ''} ${required ? 'required' : ''}>
        <span class="nexus-rating-glyph" aria-hidden="true">★</span>
      </label>`,
    ).join('')}</div>
  </fieldset>`;
}

function ratingStatus() {
  return '<p class="nexus-widget-status" role="status" data-rating-status></p>';
}

function ratingMeter(value, { size = '', glyph = '★', empty = '☆' } = {}) {
  const label = value.toLocaleString('pt-BR') + ' de 5';
  return `<span class="nexus-rating-meter" role="img" aria-label="${label}" data-size="${size}">
    ${ratingNumbers.map(step => `<span aria-hidden="true" data-full="${glyph}" style="--rating-fill:${Math.min(1, Math.max(0, value - step + 1)) * 100}%">${empty}</span>`).join('')}
  </span>`;
}

const ratingExamples = [
  ...[['entrada-a', 'Avaliar primeiro registro', 'Avaliação do protocolo NX-301', 0, false],
    ['entrada-b', 'Avaliar segundo registro', 'Avaliação do protocolo NX-302', 3, false],
    ['entrada-c', 'Avaliação bloqueada após entrega', 'Avaliação entregue para NX-303', 4, true],
  ].map(([id, title, label, selected, disabled]) => widgetExample('AV-M108/G1/' + id, starVariants, title,
    disabled ? 'O valor enviado permanece visível, com a edição encerrada.' : 'Escolha a nota com clique ou com as setas do teclado.',
    `<div data-nexus-rating>${stars(id, label, { selected, disabled })}${ratingStatus()}</div>`,
  )),
  widgetExample('AV-M108/G2/leitura', 'nota-integral meia-estrela preenchimento-parcial tamanhos-e-icones-alternativos',
    'Avaliações em leitura', 'O preenchimento parcial representa frações. O valor numérico também está disponível.',
    `<ul class="mb-0">
      <li>Nota integral · ${ratingMeter(4)} <span aria-hidden="true">4,0</span></li>
      <li>Meia estrela · ${ratingMeter(3.5)} <span aria-hidden="true">3,5</span></li>
      <li>Preenchimento parcial · ${ratingMeter(4.2, { size: 'small' })} <span aria-hidden="true">4,2</span></li>
      <li>Ícones alternativos · ${ratingMeter(4.5, { size: 'large', glyph: '♥', empty: '♡' })} <span aria-hidden="true">4,5</span></li>
    </ul>`),
  widgetExample('AV-M108/G3/resumo', starVariants, 'Resumo de avaliações',
    'Confira a distribuição das notas e a quantidade em cada faixa.',
    `<dl class="nexus-rating-summary mb-0">
      ${[4, 6, 9, 28, 53].map((count, index) => `<dt>${index + 1} ${index ? 'estrelas' : 'estrela'}</dt>
        <dd><meter aria-label="Proporção da nota ${index + 1}" min="0" max="100" value="${count}"></meter></dd><dd>${count}%</dd>`).join('')}
    </dl>`),
  widgetExample('AV-M108/G4/recentes', 'primeira-avaliacao segunda-avaliacao terceira-avaliacao avaliacao-com-midia',
    'Avaliações recentes', 'Leia comentários de registros fictícios, incluindo um com imagem.',
    `<div class="nexus-rating-reviews">
      ${[['Ana Lima', 5, 'A equipe respondeu no mesmo dia.'], ['Bruno Vieira', 4, 'O retorno incluiu orientações claras.'],
        ['Camila Moura', 4.5, 'A revisão foi concluída no prazo.'], ['Diego Santos', 5, 'O espaço de atendimento ficou pronto para a visita.'],
      ].map(([name, value, note], index) => `<article class="nexus-widget-body"><strong>${name}</strong> ${ratingMeter(value)}
        <p>${note}</p>${index === 3 ? '<img src="/assets/workspace-courtyard.webp" alt="Pátio com plantas e entrada envidraçada da central de atendimento">' : ''}</article>`).join('')}
    </div>`),
  widgetExample('AV-M108/G5/criterios', 'qualidade prazo comunicacao orcamento',
    'Avaliação com múltiplos critérios', 'Avalie quatro aspectos e veja a média ao registrar as notas.',
    `<form data-nexus-rating>
      <div class="row g-3">${['Qualidade', 'Prazo', 'Comunicação', 'Orçamento'].map((label, index) =>
        '<div class="col-12 col-sm-6">' + stars('rating-criteria-' + index, label, { required: true }) + '</div>',
      ).join('')}</div>
      <button class="btn btn-primary mt-2" type="submit">Registrar avaliação</button>${ratingStatus()}
    </form>`),
  widgetExample('AV-M108/G6/recomendacao', '0 1 2 3 4 5 6 7 8 9 10', 'Escala de recomendação de zero a dez',
    'Escolha a probabilidade de recomendar o serviço a outra equipe.',
    `<div data-nexus-rating><fieldset>
      <legend class="h6">Probabilidade de recomendar</legend>
      <div class="nexus-rating-scale">${Array.from({ length: 11 }, (_, value) => `<label class="btn btn-outline-secondary">
        <input class="visually-hidden" type="radio" name="recommendation" value="${value}">${value}</label>`).join('')}</div>
      <p class="mt-2">0 · Muito improvável. 10 · Muito provável.</p>
    </fieldset>${ratingStatus()}</div>`),
];

export const widgetFamilies = [
  { id: 'reproducao-de-midia', title: 'Reprodução de mídia', description: 'Apresente vídeos locais com controles, capítulos, comentários e clipes.',
    examples: mediaExamples, modules: ['widgets'], wrapper: 'nexus-widgets', path: 'interacoes' },
  { id: 'rolagem', title: 'Rolagem personalizada', description: 'Mantenha listas, tabelas, faixas e conversas navegáveis em espaços pequenos.',
    examples: scrollExamples, modules: ['widgets'], wrapper: 'nexus-widgets', path: 'interacoes' },
  { id: 'avaliacao-por-estrelas', title: 'Avaliação por estrelas', description: 'Colete notas e apresente avaliações, distribuições e comentários.',
    examples: ratingExamples, modules: ['widgets'], wrapper: 'nexus-widgets', path: 'interacoes' },
];
