export const graphBase = '/catalogo/visualizacao/graficos';
export const colors = ['var(--bar-a)', 'var(--bar-b)', '#bd874a', '#b76680', '#478f73', '#7189b9'];
const number = new Intl.NumberFormat('pt-BR');
export const format = value => number.format(value);
export const example = (source, key, title, description, variants, markup, span = '') => ({
  id: key.split('/').at(-1), reference: source + '/' + key, title, description, variants: variants.split(' '), markup, span,
});
const bars = (...args) => example('AV-M151', ...args);
const sectors = (...args) => example('AV-M152', ...args);

export function dataTable(title, headers, rows) {
  return `<details class="nexus-chart-data"><summary aria-label="Ver dados do gráfico: ${title}">Ver dados do gráfico</summary>
    <div class="nexus-prototype-overflow" role="region" aria-label="Dados de ${title}" tabindex="0">
      <table class="table nexus-prototype-table">
        <caption class="visually-hidden">${title}</caption>
        <thead><tr>${headers.map(header => `<th scope="col">${header}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(([label, ...values]) => `<tr><th scope="row">${label}</th>${values.map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>
  </details>`;
}

export function legend(labels) {
  return `<ul class="nexus-chart-legend" role="list">${labels.map((label, index) =>
    `<li style="--series-color:${colors[index]}">${label}</li>`).join('')}</ul>`;
}

function columnPlot(rows, { min = 0, max = 100, stacked = false, target = null } = {}) {
  const left = 36;
  const right = 400;
  const bottom = 162;
  const step = (right - left) / rows.length;
  const scale = value => 12 + (max - value) * (bottom - 12) / (max - min);
  const baseline = scale(0);
  return `<svg xmlns="http://www.w3.org/2000/svg" class="nexus-prototype-chart nexus-column-plot" viewBox="0 0 414 186" aria-hidden="true" dir="ltr">
    ${Array.from({ length: 5 }, (_, index) => {
      const value = max - index * (max - min) / 4;
      const y = scale(value);
      return `<path class="nexus-chart-grid" d="M${left},${y}H${right}"/><text x="${left - 6}" y="${y + 4}" text-anchor="end">${format(value)}</text>`;
    }).join('')}
    ${min < 0 ? `<path class="nexus-chart-baseline" d="M${left},${baseline}H${right}"/>` : ''}
    ${rows.map(([label, ...values], group) => {
      const center = left + step * (group + .5);
      const width = stacked ? step * .48 : Math.min(34, step * .64 / values.length);
      let total = 0;
      return values.map((value, index) => {
        const x = stacked ? center - width / 2 : center + (index - values.length / 2) * width;
        const from = stacked ? total : 0;
        total += value;
        const first = scale(from);
        const last = scale(from + value);
        return `<rect x="${x}" y="${Math.min(first, last)}" width="${width - (stacked ? 0 : 2)}"
          height="${Math.abs(last - first)}" fill="${value < 0 ? colors[3] : colors[index]}"/>`;
      }).join('') + `<text x="${center}" y="181" text-anchor="middle">${label}</text>`;
    }).join('')}
    ${target === null ? '' : `<path class="nexus-chart-target" d="M${left},${scale(target)}H${right}"/>`}
  </svg>`;
}

export function columns(title, labels, rows, options = {}) {
  return legend(labels) + columnPlot(rows, options) +
    dataTable(title, ['Categoria', ...labels], rows.map(([label, ...values]) => [label, ...values.map(format)]));
}

function horizontal(title, rows, unit) {
  const max = Math.max(...rows.map(([, value]) => value));
  return `<ul class="nexus-horizontal-bars" role="list">${rows.map(([label, value], index) =>
    `<li><span>${label}</span><strong>${format(value)} ${unit}</strong>
      <span aria-hidden="true" class="nexus-chart-track"><span style="--bar-size:${value / max * 100}%;--series-color:${colors[index % colors.length]}"></span></span>
    </li>`).join('')}</ul>` + dataTable(title, ['Categoria', unit], rows.map(([label, value]) => [label, format(value)]));
}

const quarterNames = ['1º trimestre', '2º trimestre', '3º trimestre', '4º trimestre'];
const chartModes = ['Agrupadas', 'Empilhadas'];
const quarterData = [
  [['Web', 24, 36], ['Marca', 18, 28], ['Foto', 12, 16]],
  [['Web', 32, 41], ['Marca', 21, 35], ['Foto', 18, 23]],
  [['Web', 35, 45], ['Marca', 24, 37], ['Foto', 20, 25]],
  [['Web', 39, 49], ['Marca', 26, 41], ['Foto', 22, 27]],
];
export function choices(label, name, options) {
  return `<fieldset class="nexus-chart-toggle nexus-chart-choice">
    <legend>${label}</legend>${options.map((option, index) =>
      `<label><input type="radio" name="${name}" value="${index}"${index === 0 ? ' checked' : ''}> ${option}</label>`).join('')}
  </fieldset>`;
}
const quarterly = `<div class="nexus-column-controls">
  ${choices('Exibição', 'column-mode', chartModes)}
  ${choices('Período', 'column-quarter', quarterNames)}
  ${legend(['Propostas', 'Entregas'])}
  ${quarterData.map((rows, quarter) => `<div data-chart-quarter="${quarter}">
    <div data-chart-mode="0">${columnPlot(rows)}</div>
    <div data-chart-mode="1">${columnPlot(rows, { stacked: true })}</div>
    ${dataTable('Colunas por serviço — ' + quarterNames[quarter], ['Serviço', 'Propostas', 'Entregas'], rows)}
  </div>`).join('')}
</div>`;

const barExamples = [
  bars('G1/modos', 'Colunas por serviço', 'Compare propostas e entregas em colunas agrupadas ou empilhadas por trimestre.',
    'agrupadas empilhadas primeiro-trimestre segundo-trimestre terceiro-trimestre quarto-trimestre', quarterly, 'full'),
  bars('G2/ranking', 'Barras horizontais de ranking', 'Receita por cliente fictício em milhares de reais.',
    'receita-por-cliente-ficticio', horizontal('Receita por cliente fictício', [['Aurora', 88], ['Horizonte', 74], ['Maré', 63], ['Alameda', 47]], 'R$ mil')),
  bars('G3/equipe', 'Horas por pessoa', 'Carga registrada por integrante no mês.',
    'primeiro-integrante segundo-integrante terceiro-integrante quarto-integrante quinto-integrante',
    horizontal('Horas por pessoa', [['Lia', 126], ['João', 118], ['Bia', 104], ['Rui', 92], ['Iara', 84]], 'h')),
  bars('G4/status', 'Barras por situação', 'Quantidade de faturas em cada situação.',
    'pago enviado vencido rascunho', horizontal('Faturas por situação', [['Pago', 38], ['Enviado', 21], ['Vencido', 9], ['Rascunho', 12]], 'faturas')),
  bars('G5/variacao', 'Variação mensal', 'Variação percentual, com valores positivos e negativos em relação a zero.',
    'variacao-mensal-em-colunas', columns('Variação mensal', ['Variação (%)'], [['Jan', 6], ['Fev', -4], ['Mar', 9], ['Abr', 3], ['Mai', -6], ['Jun', 12]], { min: -8, max: 16 })),
  bars('G6/meta', 'Comparação com planejamento', 'Compare as entregas planejadas e realizadas por mês.',
    'acima-do-plano abaixo-do-plano planejado realizado', columns('Comparação com planejamento', ['Planejado', 'Realizado'],
      [['Jan', 24, 29], ['Fev', 32, 25], ['Mar', 40, 43], ['Abr', 45, 37]], { max: 60 })),
];

const services = ['Web', 'Marca', 'Embalagem', 'Fotografia', 'Movimento', 'Impressão'];
const serviceVariants = 'web marca embalagem fotografia movimento impressao';
export function distribution(title, labels, values, unit, ring = false) {
  const total = values.reduce((sum, value) => sum + value, 0);
  let end = 0;
  const segments = values.map((value, index) => {
    const start = end;
    end += value / total * 100;
    return `${colors[index]} ${start}% ${end}%`;
  });
  return `<div class="nexus-distribution">
    <div aria-hidden="true" class="nexus-sector-plot${ring ? ' nexus-sector-ring' : ''}" style="--sectors:conic-gradient(${segments.join(',')})">
      ${ring ? `<span>${format(total)}<small>${unit}</small></span>` : ''}
    </div>
    <ul role="list" class="nexus-sector-legend">${labels.map((label, index) =>
      `<li style="--series-color:${colors[index]}"><span>${label}</span><strong>${format(values[index])} ${unit}</strong></li>`).join('')}</ul>
  </div>` + dataTable(title, ['Categoria', unit, 'Parcela (%)'], labels.map((label, index) =>
    [label, format(values[index]), format(Math.round(values[index] / total * 1000) / 10)]));
}

function indicators(items) {
  return `<ul class="nexus-circular-indicators" role="list">${items.map(([label, value], index) =>
    `<li><div class="nexus-sector-plot nexus-sector-ring" style="--sectors:conic-gradient(${colors[index]} ${value}%, var(--subtle) 0)">
      <strong>${value}%</strong></div><span>${label}</span></li>`).join('')}</ul>`;
}

const sectorExamples = [
  sectors('G1/receita', 'Distribuição de receita', 'Receita total por serviço em milhares de reais.', serviceVariants,
    distribution('Receita por serviço', services, [96, 72, 45, 36, 25, 16], 'R$ mil', true)),
  sectors('G2/setores', 'Distribuição de clientes por setor', 'Composição da carteira por setor de atuação.',
    'varejo hospitalidade tecnologia saude', distribution('Clientes por setor', ['Varejo', 'Hospitalidade', 'Tecnologia', 'Saúde'], [18, 10, 14, 8], 'clientes')),
  sectors('G3/status', 'Distribuição por situação', 'Composição da carteira de projetos por situação.',
    'concluido ativo em-revisao pausado', distribution('Projetos por situação', ['Concluído', 'Ativo', 'Em revisão', 'Pausado'], [23, 18, 7, 4], 'projetos', true)),
  sectors('G4/orcamento', 'Indicador circular de orçamento', 'Percentual usado do orçamento aprovado.',
    'orcamento-usado', indicators([['Orçamento usado', 64]])),
  sectors('G5/indicadores', 'Indicadores circulares em conjunto', 'Compare os percentuais no mesmo período.',
    'pago-no-prazo utilizacao margem', indicators([['Pago no prazo', 88], ['Utilização', 76], ['Margem', 32]])),
  sectors('G6/horas', 'Horas por serviço', 'Horas registradas no mês e a parcela de cada serviço.',
    serviceVariants, distribution('Horas por serviço', services, [72, 60, 45, 32, 24, 17], 'h', true)),
];

export const chartFamilies = [
  { id: 'barras-e-colunas', route: graphBase + '/barras', title: 'Barras e colunas', description: 'Compare categorias, períodos e valores acima ou abaixo de zero.', examples: barExamples },
  { id: 'pizza-e-donut', route: graphBase + '/setores', title: 'Pizza e donut', description: 'Explore distribuições por categoria e indicadores percentuais.', examples: sectorExamples },
].map(family => ({ ...family, modules: ['widgets'], layout: 'prototype-grid', wrapper: 'nexus-widgets' }));
