import { graphBase, colors, format, example, dataTable, legend, choices } from './chart-examples.js';

const radar = (...args) => example('AV-M153', ...args);
const mixed = (...args) => example('AV-M154', ...args);
const mini = (...args) => example('AV-M155', ...args);

const skills = ['Pesquisa', 'Design', 'Entrega', 'Colaboração', 'Estratégia'];
const people = [
  ['Lia', [84, 92, 73, 88, 78]],
  ['João', [72, 79, 94, 83, 86]],
  ['Bia', [89, 75, 81, 93, 88]],
  ['Rui', [74, 85, 79, 77, 91]],
];

function radarPlot(labels, series) {
  const center = [165, 120];
  const point = (index, radius) => {
    const angle = index / labels.length * 2 * Math.PI - Math.PI / 2;
    return [center[0] + Math.cos(angle) * radius, center[1] + Math.sin(angle) * radius];
  };
  const vertices = values => values.map((value, index) => point(index, value * .83).join(',')).join(' ');
  return `<svg xmlns="http://www.w3.org/2000/svg" class="nexus-prototype-chart nexus-radar-plot" viewBox="0 0 330 250" aria-hidden="true" dir="ltr">
    ${[25, 50, 75, 100].map(value => `<polygon class="nexus-chart-grid" points="${vertices(labels.map(() => value))}"/>`).join('')}
    ${labels.map((label, index) => {
      const [x, y] = point(index, 83);
      const [tx, ty] = point(index, 107);
      return `<path class="nexus-chart-axis" d="M${center.join(',')}L${x},${y}"/>
        <text x="${tx}" y="${ty + 4}" text-anchor="middle">${label}</text>`;
    }).join('')}
    ${series.map(([, values], index) => `<polygon class="nexus-radar-area" points="${vertices(values)}"
      fill="${colors[index]}" fill-opacity=".16" stroke="${colors[index]}" stroke-width="2" vector-effect="non-scaling-stroke"/>`).join('')}
  </svg>`;
}
function radarContent(title, labels, series, { toggle = '', difference = false } = {}) {
  const headings = series.map(([name]) => name);
  const rows = labels.map((label, index) => {
    const values = series.map(([, scores]) => scores[index]);
    return [label, ...values, ...(difference ? [values[0] - values[1]] : [])];
  });
  return `<div class="nexus-radar-content">
    ${toggle ? choices('Preenchimento do radar', toggle, ['Preenchimento leve', 'Somente linhas']) : ''}
    ${legend(headings)}${radarPlot(labels, series)}
    ${dataTable(title, ['Critério', ...headings, ...(difference ? ['Diferença'] : [])], rows)}
  </div>`;
}
const radarExamples = [
  radar('G1/competencias', 'Radar de competências de equipe', 'Compare três perfis na mesma escala de 0 a 100.',
    'primeiro-integrante segundo-integrante terceiro-integrante preenchimento-leve somente-linhas',
    radarContent('Competências da equipe', skills, people.slice(0, 3), { toggle: 'radares-competencia' })),
  radar('G2/alvo', 'Competências contra meta', 'Veja a diferença em pontos entre a avaliação atual e a meta de cada competência.',
    'atual meta diferenca-na-tabela', radarContent('Avaliação atual e meta', skills,
      [['Atual', [78, 89, 76, 91, 80]], ['Meta', [85, 85, 85, 85, 85]]], { difference: true })),
  ...people.map((person, index) => {
    const keys = ['pessoa-a', 'pessoa-b', 'pessoa-c', 'pessoa-d'];
    const variants = ['primeiro-integrante', 'segundo-integrante', 'terceiro-integrante', 'quarto-integrante'];
    const title = 'Radar de ' + person[0];
    return radar('G' + (index + 3) + '/' + keys[index], title, 'Pontuação individual por competência.',
      variants[index], radarContent(title, skills, [person]));
  }),
  radar('G7/clientes', 'Comparação de indicadores de parceiros', 'Compare as pontuações de dois parceiros fictícios.',
    'primeiro-parceiro segundo-parceiro leitura-em-tabela',
    radarContent('Indicadores de parceiros', ['Qualidade', 'Prazo', 'Apoio', 'Custo', 'Retorno'],
      [['Aurora', [89, 80, 92, 71, 82]], ['Maré', [84, 91, 79, 85, 77]]]), 'full'),
];

function mixedPlot(title, rows, series, axes) {
  const left = 49, right = 422, top = 28, bottom = 173;
  const scale = (value, axis) => bottom - value / axes[axis].max * (bottom - top);
  const step = (right - left) / rows.length;
  const x = index => left + (index + .5) * step;
  return legend(series.map(({ label }) => label)) +
    `<svg xmlns="http://www.w3.org/2000/svg" class="nexus-prototype-chart nexus-mixed-plot" viewBox="0 0 470 200" aria-hidden="true" dir="ltr">
      ${axes.map(({ unit }, index) => `<text x="${index ? right : left}" y="14" text-anchor="${index ? 'end' : 'start'}">${unit}</text>`).join('')}
      ${Array.from({ length: 5 }, (_, index) => {
        const part = 1 - index / 4;
        const y = scale(part * axes[0].max, 0);
        return `<path class="nexus-chart-grid" d="M${left},${y}H${right}"/>` + axes.map(({ max }, axis) =>
          `<text x="${axis ? right + 6 : left - 6}" y="${y + 4}" text-anchor="${axis ? 'start' : 'end'}">${format(max * part)}</text>`).join('');
      }).join('')}
      ${series.map(({ kind, axis = 0 }, index) => {
        const points = rows.flatMap(([, ...values], row) => values[index] === null ? [] : [[x(row), scale(values[index], axis)]]);
        if (kind === 'bar') return points.map(([cx, y]) =>
          `<rect x="${cx - 13}" y="${y}" width="26" height="${bottom - y}" rx="2" fill="${colors[index]}"/>`).join('');
        return `<polyline points="${points.map(point => point.join(',')).join(' ')}" fill="none" stroke="${colors[index]}"
          stroke-width="2.5" vector-effect="non-scaling-stroke"${kind === 'forecast' ? ' stroke-dasharray="5 4"' : ''}/>` +
          points.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="3" fill="${colors[index]}"/>`).join('');
      }).join('')}
      ${rows.map(([label], index) => `<text x="${x(index)}" y="193" text-anchor="middle">${label}</text>`).join('')}
    </svg>` + dataTable(title, ['Período ou categoria', ...series.map(({ label, axis = 0 }) => label + ' (' + axes[axis].unit + ')')],
    rows.map(([label, ...values]) => [label, ...values.map(value => value === null ? '—' : format(value))]));
}
const bar = label => ({ label, kind: 'bar' });
const line = (label, axis = 0) => ({ label, kind: 'line', axis });
const axis = (unit, max) => ({ unit, max });
function accumulated(rows, transform = total => total) {
  let total = 0;
  return rows.map(([label, value]) => [label, value, transform(total += value)]);
}
const paretoRevenue = [['Web', 72], ['Marca', 54], ['Foto', 27], ['Vídeo', 18], ['Outros', 9]];
const paretoTotal = paretoRevenue.reduce((total, [, value]) => total + value, 0);
const mixedExamples = [
  mixed('G1/receita', 'Comparação de receita e margem', 'Colunas para a receita em reais e linha para a margem percentual. As séries usam eixos próprios.',
    'receita margem', mixedPlot('Receita e margem', [['Jan', 68, 21], ['Fev', 72, 25], ['Mar', 81, 23], ['Abr', 86, 31], ['Mai', 94, 29]],
      [bar('Receita'), line('Margem', 1)], [axis('R$ mil', 120), axis('%', 40)])),
  mixed('G2/pareto', 'Diagrama de Pareto', 'As categorias estão em ordem decrescente de receita. A linha vai até 100% da receita acumulada.',
    'receita percentual-acumulado', mixedPlot('Pareto de receita',
      accumulated(paretoRevenue, total => Math.round(total / paretoTotal * 1000) / 10),
      [bar('Receita'), line('Acumulado', 1)], [axis('R$ mil', 80), axis('%', 100)])),
  mixed('G3/horas', 'Comparação de horas e tarifa', 'Compare horas trabalhadas e tarifa média por hora.',
    'horas tarifa', mixedPlot('Horas e tarifa', [['Jan', 125, 94], ['Fev', 140, 100], ['Mar', 132, 108], ['Abr', 161, 112]],
      [bar('Horas'), line('Tarifa', 1)], [axis('h', 200), axis('R$/h', 160)])),
  mixed('G4/orcamento', 'Orçamento em escala temporal', 'O total acumulado soma os gastos mensais até o mês indicado.',
    'gasto-mensal total-acumulado', mixedPlot('Orçamento mensal e acumulado', accumulated([['Jan', 18], ['Fev', 21], ['Mar', 19], ['Abr', 25], ['Mai', 29]]),
      [bar('Gasto mensal'), line('Total acumulado', 1)], [axis('R$ mil por mês', 40), axis('R$ mil acumulados', 120)])),
  mixed('G5/projecao', 'Projeção de receita', 'A linha tracejada indica a projeção. A tabela distingue dados realizados de estimativas.',
    'realizado projecao tendencia', mixedPlot('Projeção de receita', [['Jan', 55, null, 54], ['Fev', 61, null, 59], ['Mar', 63, null, 64],
      ['Abr', 70, 70, 69], ['Mai', null, 77, 74], ['Jun', null, 83, 79], ['Jul', null, 90, 84]],
    [bar('Realizado'), { label: 'Projeção', kind: 'forecast' }, line('Tendência')], [axis('R$ mil', 100)]), 'full'),
];

export function sparkPlot(series) {
  const values = series.flat();
  const min = Math.min(...values), max = Math.max(...values);
  return `<svg xmlns="http://www.w3.org/2000/svg" class="nexus-spark-plot" viewBox="0 0 140 40" aria-hidden="true" dir="ltr">
    ${series.map((line, index) => `<polyline points="${line.map((value, step) => [3 + step * 134 / (line.length - 1),
      max === min ? 20 : 36 - (value - min) / (max - min) * 32].join(',')).join(' ')}"
      stroke="${colors[index]}" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`).join('')}
  </svg>`;
}
const last = values => values.at(-1);
const metrics = [
  ['Receita semanal', 'R$ mil', [31, 39, 34, 42, 44, 51]],
  ['Projetos ativos', 'projetos', [12, 13, 15, 15, 16, 18]],
  ['Horas faturadas', 'h', [68, 65, 73, 77, 76, 84]],
  ['Solicitações abertas', 'solicitações', [22, 23, 18, 19, 16, 13]],
];
const monthly = [
  ['Web', [12, 16, 14, 19, 21, 28]], ['Marca', [21, 21, 20, 22, 20, 24]], ['Fotografia', [8, 11, 10, 14, 13, 16]],
  ['Embalagem', [9, 11, 12, 16, 15, 15]], ['Movimento', [6, 8, 7, 12, 11, 13]], ['Impressão', [12, 12, 11, 10, 11, 7]],
];
const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
const weeks = ['Sem. 1', 'Sem. 2', 'Sem. 3', 'Sem. 4', 'Sem. 5', 'Sem. 6'];
function sparkTable(title, headings, rows, periods) {
  const twoYears = rows[0].length > 2;
  return `<div class="nexus-prototype-overflow" role="region" tabindex="0" aria-label="Dados de ${title}">
    <table class="table nexus-prototype-table nexus-spark-table">
      <caption class="visually-hidden">${title}</caption>
      <thead><tr>${headings.map(label => `<th scope="col">${label}</th>`).join('')}<th scope="col">Tendência</th></tr></thead>
      <tbody>${rows.map(([label, ...series]) => `<tr><th scope="row">${label}</th>${series.map(values => `<td>${format(last(values))}</td>`).join('')}
        <td>${sparkPlot(series)}<span class="visually-hidden">${series.map((values, index) =>
          (twoYears ? headings[index + 1] + ' · ' : '') + values.map((value, position) => periods[position] + ' ' + format(value)).join(', ')).join('. ')}</span></td></tr>`).join('')}</tbody>
    </table>
  </div>` + dataTable(title + ' por período', ['Período', ...rows.flatMap(([name, ...series]) =>
    series.map((_, index) => twoYears ? name + ' · ' + headings[index + 1] : name))], periods.map((period, index) =>
    [period, ...rows.flatMap(([, ...series]) => series.map(values => format(values[index])))]));
}
const sparkExamples = [
  ...metrics.map(([title, unit, values], index) => mini('G' + (index + 1) + '/painel-' + (index + 1), title,
    'Valor da última semana e evolução nas seis semanas.', ['primeiro-indicador', 'segundo-indicador', 'terceiro-indicador', 'quarto-indicador'][index],
    `<div class="nexus-spark-metric"><strong>${format(last(values))}</strong><span>${unit}</span>${sparkPlot([values])}</div>` +
      dataTable(title + ' por semana', ['Semana', unit], weeks.map((week, index) => [week, format(values[index])])))),
  mini('G5/receita', 'Tendência em linhas de tabela', 'Receita mensal em milhares de reais. Cada linha traz o valor mais recente e sua série.',
    'primeira-linha segunda-linha terceira-linha quarta-linha quinta-linha sexta-linha',
    sparkTable('Receita por serviço', ['Serviço', 'Junho (R$ mil)'], monthly, months), 'full'),
  mini('G6/planejamento', 'Resultado mensal em minigráficos', 'Volumes de demanda no semestre por equipe.',
    'primeira-serie segunda-serie terceira-serie', sparkTable('Resultado mensal', ['Equipe', 'Junho'],
      [['Design', [14, 16, 17, 16, 20, 23]], ['Pesquisa', [7, 8, 8, 11, 9, 12]], ['Operações', [18, 18, 18, 18, 18, 18]]], months)),
  mini('G7/horas', 'Horas semanais em minigráficos', 'Horas registradas por atividade nas últimas seis semanas.',
    'primeira-serie segunda-serie terceira-serie quarta-serie', sparkTable('Horas por atividade', ['Atividade', 'Última semana (h)'],
      [['Revisão', [8, 9, 7, 10, 12, 11]], ['Criação', [27, 25, 28, 30, 29, 33]], ['Pesquisa', [17, 16, 18, 15, 20, 24]], ['Atendimento', [12, 14, 15, 13, 15, 16]]], weeks)),
  mini('G8/anos', 'Comparações anuais em minigráficos', 'Compare janeiro a junho do ano atual com o mesmo período do ano anterior.',
    'primeiro-grafico-com-dois-anos segundo-grafico-com-dois-anos terceiro-grafico-com-dois-anos',
    legend(['2026', '2025']) + sparkTable('Comparações anuais', ['Indicador', '2026', '2025'],
      [['Demandas', [20, 22, 25, 24, 27, 31], [18, 19, 21, 22, 20, 24]],
        ['Projetos', [8, 10, 12, 10, 13, 14], [7, 8, 9, 8, 10, 11]],
        ['Renovações', [4, 5, 5, 7, 6, 8], [3, 4, 4, 5, 5, 7]]], months), 'full'),
];

export const advancedChartFamilies = [
  { id: 'radar', route: graphBase + '/radar', title: 'Radar', description: 'Compare competências e indicadores em uma escala comum.', examples: radarExamples },
  { id: 'graficos-combinados', route: graphBase + '/combinados', title: 'Gráficos combinados', description: 'Leia séries com unidades distintas, totais acumulados e projeções.', examples: mixedExamples },
  { id: 'minigraficos', route: graphBase + '/minigraficos', title: 'Minigráficos', description: 'Acompanhe tendências compactas em indicadores e tabelas.', examples: sparkExamples },
].map(family => ({ ...family, modules: ['widgets'], layout: 'prototype-grid', wrapper: 'nexus-widgets' }));
