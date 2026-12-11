import { tableExamples } from './table-examples.js';
import { inputExamples } from './form-examples.js';

const units = ['Aurora Digital', 'Verde Norte', 'Horizonte Tech', 'Vértice Serviços', 'Sol Nascente', 'Estação Criativa',
  'Nuvem Labs', 'Polo Sistemas', 'Rio Claro', 'Norte Connect', 'Alameda', 'Ponto Azul', 'Aurora Digital 2', 'Verde Norte 2'];
const tableStates = [['Concluído', 'success'], ['Em análise', 'info'], ['Vencido', 'danger'], ['Rascunho', 'warning']];
const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function prototypeTable(title, start, length, variant = '') {
  return `<div class="nexus-prototype-overflow" role="region" aria-label="${title}" tabindex="0">
    <table class="table nexus-prototype-table ${variant}"><caption class="visually-hidden">${title}</caption>
      <thead><tr><th scope="col">Registro</th><th scope="col">Unidade</th><th scope="col">Status</th><th scope="col">Valor</th></tr></thead>
      <tbody>${units.slice(start, start + length).map((unit, index) => {
        const number = start + index;
        const [state, tone] = tableStates[(number === 3 ? 0 : number === 4 ? 3 : number % 4)];
        const initials = unit.split(' ').slice(0, 2).map(word => word[0]).join('');
        return `<tr><th scope="row">REQ-${1041 + number}</th><td><span class="nexus-prototype-unit"><span data-avatar="${number % 3}" aria-hidden="true">${initials}</span>${unit}</span></td>
          <td><span class="nexus-prototype-state" data-state="${tone}">${state}</span></td><td>${brl.format(2150 + number * 1650)}</td></tr>`;
      }).join('')}</tbody>
    </table>
  </div>`;
}

function prototype(id, title, description, markup, span = '') {
  return { id, title, description, markup, span };
}

const tables = [
  prototype('padrao', 'Tabela padrão', 'Separadores sutis e identificação visual.', prototypeTable('Registros por unidade', 0, 5), 'full'),
  prototype('zebrada', 'Zebrada', 'Leitura em grandes conjuntos de dados.', prototypeTable('Unidades com linhas alternadas', 0, 4, 'nexus-table-striped')),
  prototype('bordas', 'Com bordas', 'Separação explícita de células.', prototypeTable('Unidades com bordas', 4, 4, 'nexus-table-bordered')),
  prototype('compacta', 'Densidade compacta', 'Maior aproveitamento da área de trabalho.', prototypeTable('Unidades em densidade compacta', 8, 6, 'nexus-table-compact'), 'full'),
];

const forms = [
  prototype('campos-entrada', 'Campos de entrada', 'Formulário demonstrativo com validação nativa.', `
    <form data-nexus-prototype-form>
      <div class="nexus-prototype-fields">
        <div><label class="form-label" for="prototype-name">Nome completo</label><input class="form-control" id="prototype-name" name="name" placeholder="Digite o nome" required minlength="3"></div>
        <div><label class="form-label" for="prototype-email">E-mail</label><input class="form-control" id="prototype-email" name="email" type="email" placeholder="nome@exemplo.com" required></div>
        <div><label class="form-label" for="prototype-team">Unidade</label><select class="form-select" id="prototype-team" name="team"><option>Operações</option><option>Atendimento</option><option>Plataforma</option></select></div>
        <div><label class="form-label" for="prototype-date">Data</label><input class="form-control" id="prototype-date" name="date" type="date"></div>
        <div class="nexus-prototype-wide"><label class="form-label" for="prototype-notes">Observações</label><textarea class="form-control" id="prototype-notes" name="notes" rows="3"></textarea></div>
      </div>
      <div class="nexus-prototype-form-actions"><button class="btn btn-outline-secondary" type="reset">Limpar</button><button class="btn btn-primary" type="submit">Salvar registro</button></div>
      <p class="mt-2" role="status"></p>
    </form>`, 'wide'),
  prototype('selecao', 'Seleção', 'Caixas de seleção, rádios e opções.', `
    <div class="d-grid gap-2">
      <label><input type="checkbox" checked> Notificações</label><label><input type="checkbox"> Enviar resumo</label>
      <fieldset class="d-grid gap-2"><legend class="visually-hidden">Prioridade</legend>
        <label><input type="radio" name="prototype-priority" checked> Prioridade normal</label>
        <label><input type="radio" name="prototype-priority"> Prioridade alta</label>
      </fieldset>
      <label for="prototype-volume">Volume</label><input id="prototype-volume" type="range" min="0" max="100" value="50">
    </div>`, 'narrow'),
];

const months = ['Nov', 'Dez', 'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out'];
const revenue = [38, 42, 40, 45, 47, 51, 49, 54, 55, 62, 61, 64];
const expense = [30, 32, 31, 34, 35, 36, 37, 38, 40, 42, 43, 44];
const previous = [29, 32, 31, 34, 35, 37, 36, 40, 41, 44, 43, 46];
const balance = [6, 4, -5, -3, 7, 9, 3, 8, -4, 12, 10, 14];
const chartColors = ['var(--accent)', 'var(--contrast-fill)', 'var(--bar-b)'];

function plotSeries(points, shape) {
  return points.map(([x, y], index) => {
    if (!index) return 'M' + x + ',' + y;
    const [previousX, previousY] = points[index - 1];
    if (shape === 'step') return 'H' + x + 'V' + y;
    if (shape === 'straight') return 'L' + x + ',' + y;
    const middle = (x + previousX) / 2;
    return 'C' + middle + ',' + previousY + ' ' + middle + ',' + y + ' ' + x + ',' + y;
  }).join(' ');
}

function prototypeGraph(id, series, { min = 0, max = 80, shape = 'smooth', area = false, target = 0, annotations = [] } = {}) {
  const width = 660;
  const height = 238;
  const paddingStart = 45;
  const paddingEnd = 21;
  const bottom = 207;
  const scale = value => 16 + (max - value) * (bottom - 16) / (max - min);
  const points = values => values.map((value, index) => [paddingStart + index * (width - paddingStart - paddingEnd) / 11, scale(value)]);
  const ticks = Array.from({ length: 5 }, (_, index) => max - index * (max - min) / 4);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" aria-hidden="true" class="nexus-prototype-chart" dir="ltr">
    ${ticks.map(value => '<path class="nexus-chart-grid" d="M' + paddingStart + ',' + scale(value) + 'H' + (width - paddingEnd) + '"/>' +
      '<text x="' + (paddingStart - 7) + '" y="' + (scale(value) + 4) + '" text-anchor="end">' + value + '</text>').join('')}
    ${months.map((month, index) => '<text x="' + points(months)[index][0] + '" y="228" text-anchor="middle">' + month + '</text>').join('')}
    ${target ? '<path class="nexus-chart-target" d="M' + paddingStart + ',' + scale(target) + 'H' + (width - paddingEnd) + '"/>' +
      '<text x="' + (width - paddingEnd) + '" y="' + (scale(target) - 7) + '" text-anchor="end">Meta ' + target + '</text>' : ''}
    ${annotations.map(([index, label], position) => {
      const x = points(months)[index][0];
      const y = 29 + position * 19;
      return `<path class="nexus-chart-grid" d="M${x},16V${bottom}"/>
        <text x="${x + 5}" y="${y}">${label}</text>`;
    }).join('')}
    ${series.map(([, values, explicitColor], index) => {
      const coordinates = points(values);
      const stroke = explicitColor || chartColors[index];
      const path = plotSeries(coordinates, shape);
      const gradient = id + '-fill-' + index;
      const ground = scale(Math.max(min, 0));
      return (area && (!Array.isArray(area) || area.includes(index)) ? `<defs><linearGradient id="${gradient}" x2="0%" y2="100%"><stop offset="0%" stop-color="${stroke}" stop-opacity=".34"/><stop offset="100%" stop-color="${stroke}" stop-opacity=".03"/></linearGradient></defs>
        <path d="${path} V${ground} H${paddingStart} Z" fill="url(#${gradient})"/>` : '') +
        `<path d="${path}" fill="none" stroke="${stroke}" stroke-width="2.1" vector-effect="non-scaling-stroke"/>` +
        coordinates.map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="2" fill="' + stroke + '"/>').join('');
    }).join('')}
  </svg>`;
}

function graphContent(id, title, series, options = {}) {
  const { alternate = false, metrics = '' } = options;
  return `<div class="nexus-chart-content">
    ${alternate ? `<fieldset class="nexus-chart-toggle"><legend class="visually-hidden">Tipo da linha</legend>
      <label><input type="radio" name="${id}-curve" value="smooth" checked> Suave</label>
      <label><input type="radio" name="${id}-curve" value="straight"> Reta</label>
    </fieldset>` : ''}
    ${metrics}
    ${options.annotations ? `<p class="nexus-chart-events mb-2">Eventos · ${options.annotations.map(([index, label]) => months[index] + ' — ' + label).join(' · ')}</p>` : ''}
    <ul class="nexus-chart-legend" role="list">${series.map(([label, , color], index) =>
      `<li style="--series-color:${color || chartColors[index]}">${label}</li>`,
    ).join('')}</ul>
    <div class="nexus-chart-default">${prototypeGraph(id, series, options)}</div>
    ${alternate ? `<div class="nexus-chart-straight">${prototypeGraph(id + '-straight', series, { ...options, shape: 'straight' })}</div>` : ''}
    <details class="nexus-chart-data"><summary>Ver dados do gráfico</summary>
      <div class="nexus-prototype-overflow" role="region" aria-label="Dados de ${title}" tabindex="0">
        <table class="table nexus-prototype-table"><caption class="visually-hidden">${title}</caption><thead><tr><th scope="col">Mês</th>${series.map(([label]) => '<th scope="col">' + label + '</th>').join('')}</tr></thead>
          <tbody>${months.map((month, index) => '<tr><th scope="row">' + month + '</th>' + series.map(([, values]) => '<td>' + values[index] + '</td>').join('') + '</tr>').join('')}</tbody>
        </table>
      </div>
    </details>
  </div>`;
}

const graphs = [
  ['receitas', 'Receita, despesas e resultado', 'Últimos 12 meses · valores em milhares.', [['Receita', revenue], ['Despesas', expense], ['Resultado', revenue.map((value, index) => value - expense[index])]], { alternate: true }, 'wide'],
  ['compara', 'Este ano × ano anterior', 'Receita anual em milhares.', [['Este ano', revenue], ['Ano anterior', previous]], { area: true, metrics: '<p class="nexus-chart-metrics">R$ 608 mil <span>R$ 505 mil</span></p>' }, 'narrow'],
  ['servicos', 'Volume por serviço', 'Séries de área sobrepostas.', [['Operações', [26, 28, 29, 34, 36, 38, 39, 42, 40, 44, 47, 48]],
    ['Atendimento', [17, 18, 17, 20, 22, 23, 25, 26, 27, 29, 31, 32]], ['Tecnologia', [8, 10, 9, 12, 13, 15, 16, 17, 16, 18, 20, 21]]], { max: 60, area: true }],
  ['meta', 'Meta e evolução', 'Valores realizados, linha de referência e eventos do período.', [['Realizado', [38, 42, 40, 45, 47, 51, 49, 54, 55, 62, 61, 64]]], { min: 30, max: 70, target: 55, annotations: [[2, 'Revisão'], [7, 'Nova campanha']] }],
  ['fluxo', 'Fluxo de caixa', 'Receitas, saídas e saldo mensal em milhares.', [['Receitas', revenue], ['Saídas', revenue.map((value, index) => value - balance[index])], ['Saldo', balance, 'var(--done-ink)']], { min: -20, max: 80, area: [2], shape: 'straight' }],
  ['projetos', 'Projetos ativos', 'Linha em degraus.', [['Projetos', [7, 7, 6, 8, 9, 9, 11, 12, 10, 9, 11, 10], 'var(--bar-b)']], { max: 16, shape: 'step' }],
  ['visitas', 'Acessos ao portal', 'Volume mensal de acessos em milhares.', [['Acessos', [14, 16, 12, 18, 19, 18, 23, 25, 27, 29, 28, 34]]], { max: 40, area: true }],
  ['visitas-b', 'Visitas à central de ajuda', 'Sessões mensais em milhares.', [['Visitas', [8, 10, 9, 13, 12, 15, 17, 19, 20, 18, 23, 25]]], { max: 40, area: true }],
].map(([id, title, description, series, options, span], index) => {
  const [reference, ...variants] = [
    'G1/curva curva-suave segmentos-retos', 'G2/anos ano-atual-e-anterior', 'G3/areas series-por-servico',
    'G4/metas meta-e-anotacoes', 'G5/fluxo receitas-e-saidas', 'G6/projetos evolucao-de-volume',
    'G7/visitas-a primeiro-grafico-de-visitas', 'G7/visitas-b segundo-grafico-de-visitas',
  ][index].split(' ');
  return { ...prototype(id, title, description, graphContent(id, title, series, options), span), reference: 'AV-M150/' + reference, variants };
});

export const prototypeFamilies = [
  { id: 'tabelas', route: '/catalogo/formularios-e-tabelas/tabelas', title: 'Tabelas', description: 'Estilos, densidade e estrutura.',
    examples: [...tables, ...tableExamples], layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] },
  { id: 'entradas', route: '/catalogo/formularios-e-tabelas/campos/entradas', title: 'Formulários', description: 'Campos, seleções e validação.',
    examples: [...forms, ...inputExamples], layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets', 'forms', 'utilities'] },
  { id: 'linhas-e-areas', route: '/catalogo/visualizacao/graficos/linhas-e-areas', title: 'Linhas e áreas', description: 'Tendências ao longo do tempo.',
    examples: graphs, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] },
];
