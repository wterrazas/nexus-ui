import { fontAwesomeGroups } from './font-awesome-groups.js';
import { iconGroups } from './icon-groups.js';

function example(reference, variants, title, description, markup) {
  return { id: reference.split('/').at(-1), reference, variants, title, description, markup };
}
const pill = 'btn btn-outline-secondary';
const utility = (id, variants, title, description, markup) =>
  example('AV-M115/' + id, variants.split(' '), title, description, markup);
const utilities = [
  utility('G1/copiar', 'copiar-primeiro-campo copiar-segundo-campo acao-so-com-icone',
    'Área de transferência', 'Copie um protocolo ou um endereço fictício. A ação apenas com ícone tem nome acessível.',
    `<div class="nexus-utility-copy" data-nexus-copy>
      <div class="nexus-utility-actions"><label>Protocolo <input class="form-control" id="copy-protocol" value="NX-204" readonly></label>
        <button class="${pill} align-self-end" type="button" data-copy-field="copy-protocol">Copiar protocolo</button></div>
      <div class="nexus-utility-actions"><label>Endereço de atendimento <input class="form-control" id="copy-address" value="atendimento@example.com" readonly></label>
        <button class="${pill} align-self-end" type="button" data-copy-field="copy-address">Copiar endereço</button>
        <button class="${pill} align-self-end" type="button" aria-label="Copiar endereço com ícone" data-copy-field="copy-address"><i class="ph ph-copy" aria-hidden="true"></i></button></div>
      <p role="status" class="mb-0"></p>
    </div>`),
  utility('G2/contagem', 'iniciar-contagem', 'Valor numérico animado', 'Inicie a contagem de atendimentos concluídos. A configuração de movimento reduzido é respeitada.',
    `<div data-nexus-counter><span>Atendimentos concluídos</span><strong data-counter-value="1280" class="nexus-utility-value">0</strong>
      <button class="${pill} mt-2" type="button">Iniciar contagem</button><p class="mt-2 mb-0" role="status"></p></div>`),
  utility('G3/tempo', 'mensagens-de-tempo-relativo', 'Tempo relativo', 'Compare atividades recentes e futuras. Cada data mantém seu valor absoluto no elemento de tempo.',
    `<ul data-nexus-relative-time>
      <li>Triagem concluída <time data-relative-minutes="-5"></time></li>
      <li>Relatório enviado <time data-relative-minutes="-120"></time></li>
      <li>Revisão agendada <time data-relative-minutes="1440"></time></li>
    </ul>`),
  utility('G4/truncar', 'expandir recolher', 'Texto truncado', 'Mantenha o resumo curto e permita a leitura completa no mesmo local.',
    `<div data-nexus-excerpt>
      <div id="utility-summary"><p data-excerpt>A equipe concluiu a revisão de acessibilidade…</p>
        <p data-full-text hidden>A equipe concluiu a revisão de acessibilidade e encaminhou o relatório à coordenação. Os próximos passos incluem revisar os textos de ajuda, conferir as permissões e validar os fluxos em telas estreitas.</p></div>
      <button class="${pill}" type="button" aria-controls="utility-summary" aria-expanded="false">Expandir texto</button>
    </div>`),
  utility('G5/formato', 'alternar-formato-por-opcoes-segmentadas', 'Formatação de valores',
    'Alterne entre número, moeda e percentual para o valor 42,5 usando a convenção de pt-BR.',
    `<fieldset data-nexus-format><legend class="h6">Formato de exibição</legend><div class="nexus-utility-formats">
      ${[['decimal', 'Número'], ['currency', 'Real brasileiro'], ['percent', 'Percentual']].map(([id, title], index) =>
        `<label><input class="form-check-input" type="radio" name="utility-format" value="${id}"${index ? '' : ' checked'}> ${title}</label>`).join('')}
    </div><output class="nexus-utility-value mt-2" data-format-amount="42.5"></output></fieldset>`),
  utility('G6/teclas', 'dicas-de-teclado', 'Dicas de teclado', 'Use a marcação de teclas em instruções de navegação.',
    `<ul class="mb-0">
      <li><kbd>Tab</kbd> avança para o próximo controle.</li>
      <li><kbd>Shift</kbd> + <kbd>Tab</kbd> volta ao controle anterior.</li>
      <li><kbd>Enter</kbd> ativa um botão ou link em foco.</li>
      <li><kbd>Esc</kbd> fecha um diálogo quando disponível.</li>
    </ul>`),
];

function icon(weight, name) {
  return `<i class="${weight} ${weight.startsWith('fa-') ? 'fa' : 'ph'}-${name}" aria-hidden="true"></i>`;
}

function iconFamily({ id, source, title, weight, groups, iconWeights, fontAwesome = false, filled = false }) {
  const total = groups.reduce((sum, [, , items]) => sum + items.length, 0);
  const sizes = [16, 20, 24, 28, 32, 40];
  const tones = [['primario', 'Primário', 'primary'], ['sucesso', 'Sucesso', 'success'], ['informacao', 'Informação', 'info'],
    ['aviso', 'Aviso', 'warning'], ['perigo', 'Perigo', 'danger'], ['atenuado', 'Atenuado', 'secondary']];
  const actions = [['novo-projeto', 'Novo projeto', 'plus'], ['exportar', 'Exportar', fontAwesome ? 'download' : 'download-simple'],
    ['compartilhar', 'Compartilhar', fontAwesome ? 'share-nodes' : 'share-network'], ['excluir', 'Excluir', 'trash']];
  function make(key, variants, title, description, markup) {
    const galleryRole = key === 'G3/consulta' ? 'search' : key.startsWith('G3/') ? 'category' : 'demo';
    return { ...example(source + '/' + key, variants, title, description, markup), galleryRole };
  }

  return {
    id, path: 'icones', title,
    description: 'Explore ícones por categoria, busque pelo nome e copie o identificador para usar com texto ou rótulo acessível.',
    iconWeights, fontAwesome,
    modules: ['utilities'], wrapper: 'nexus-utilities', layout: 'catalog-grid',
    examples: [
      make('G3/consulta', ['busca-por-nome', 'copiar-identificador'], 'Busca e cópia de identificadores',
        'Digite um nome em inglês ou o identificador do ícone. Selecione um ícone nos resultados para copiar suas classes.',
        `<div data-icon-search class="nexus-utility-copy">
          <label>Buscar ícones <input class="form-control" type="search" placeholder="Ex.: house"></label>
          <span data-icon-count role="status">${total} ícones encontrados.</span>
          <label>Classes selecionadas <input class="form-control" data-icon-value readonly></label>
          <p data-copy-status role="status" class="mb-0"></p>
        </div>`),
      make('G1/tamanhos', sizes.map(size => size + '-px'), 'Escala de dimensões', 'Compare o mesmo ícone entre 16 e 40 pixels.',
        '<div class="nexus-icon-samples">' + sizes.map(size =>
          `<span style="--icon-size:${size}px">${icon(weight, 'star')}<small>${size} px</small></span>`).join('') + '</div>'),
      make('G1/cores', tones.map(([variant]) => variant), 'Papéis cromáticos', 'Acompanhe as cores semânticas de um rótulo ou mensagem.',
        '<div class="nexus-icon-samples">' + tones.map(([, label, tone]) =>
          `<span class="text-${tone}-emphasis">${icon(weight, fontAwesome ? 'circle-info' : 'info')}<small>${label}</small></span>`).join('') + '</div>'),
      make('G2/uso', actions.map(([variant]) => variant), 'Ícones em ações', 'Combine um ícone com texto para identificar a ação.',
        `<div data-icon-actions><div class="nexus-utility-actions">${actions.map(([, label, glyph]) =>
          `<button type="button" class="${pill}" data-icon-action="${label} · ação simulada.">${icon(weight, glyph)} ${label}</button>`).join('')}</div>
          <p class="mt-2 mb-0" role="status"></p></div>`),
      ...(filled ? [make('G2/estilos', ['contorno-inativo', 'preenchimento-ativo'], 'Alternância de marcador',
        'Ative ou desative o marcador para comparar o contorno e o preenchimento.',
        `<button class="${pill} nexus-utility-actions" type="button" data-icon-marker aria-pressed="false">${icon('ph', 'bookmark')} Marcar como favorito</button>`)] : []),
      ...(fontAwesome ? [make('G2/estilos', ['solido', 'regular', 'marca'], 'Estilos de ícones',
        'Compare opções sólidas, regulares e de identidade de marcas.',
        `<div class="nexus-icon-samples"><span>${icon('fa-solid', 'star')} Sólido</span>
          <span>${icon('fa-regular', 'star')} Regular</span><span>${icon('fa-brands', 'github')} Marca</span></div>`)] : []),
      ...groups.map(([key, label, identifiers]) => make('G3/' + key, identifiers.map(value => value.replace(' ', '-')),
        'Ícones de ' + label, 'Abra a categoria para inspecionar e copiar os identificadores.',
        `<details class="nexus-icon-group" data-icon-group="${label}">
          <summary>${identifiers.length} ícones de ${label}</summary><ul class="nexus-icon-grid" role="list">${identifiers.map(value =>
            `<li><button class="btn" type="button" data-icon-id="${value}" aria-label="Copiar ${value}">
              <i aria-hidden="true" class="${value}"></i><span>${value.split(' ')[1].slice(3)}</span>
            </button></li>`).join('')}</ul>
        </details>`)),
    ],
  };
}

function phosphorGroups(weight) {
  return iconGroups.map(([key, label, names]) => [key, label, names.map(name => weight + ' ph-' + name)]);
}

export const utilityFamilies = [
  { id: 'utilitarios', path: 'interacoes', title: 'Utilitários de interação',
    description: 'Copie valores, anime uma contagem, apresente datas relativas e alterne o formato de números.',
    examples: utilities, modules: ['utilities'], iconWeights: ['regular'], wrapper: 'nexus-utilities', layout: 'catalog-grid' },
  iconFamily({ id: 'contorno', source: 'AV-M117', title: 'Ícones de contorno', weight: 'ph', groups: phosphorGroups('ph'), iconWeights: ['regular'] }),
  iconFamily({ id: 'preenchidos', source: 'AV-M118', title: 'Ícones preenchidos', weight: 'ph-fill', groups: phosphorGroups('ph-fill'), iconWeights: ['regular', 'fill'], filled: true }),
  iconFamily({ id: 'font-awesome', source: 'AV-M119', title: 'Ícones Font Awesome', weight: 'fa-solid', groups: fontAwesomeGroups, fontAwesome: true }),
];
