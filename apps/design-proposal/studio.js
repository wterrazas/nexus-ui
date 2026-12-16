// This renderer is serialized into the standalone examples. Keep dependencies local.
export function studio(root, view, only = '', attachments = [], portal) {
  const $ = (sel, parent = root) => parent.querySelector(sel);
  const all = (sel, parent = root) => [...parent.querySelectorAll(sel)];
  const list = (s) => s.split('|');
  const names = list(
    'Atelier|Lume|Nova|Halden|Forma|Orbit|Kiln|Tessel|Mira|Pique|Vale|Sable|Marlow|Ferro|Juno|Brisa|Zeno|Duna|Alba|Sol',
  );
  const team = list('Olivia Lane|Alex Reyes|Leo Park|Sara Ortiz|Jon Reyes|Ana Petit');
  const regions = list('América do Norte|Europa|Ásia-Pacífico|Oriente Médio|América Latina');
  const cards = [];
  const colors = [2, 4].includes(view)
    ? ['#98dce7', '#b7a7f6', '#f8b556', '#5ed497', '#f88969', '#ccd1de']
    : ['#90d2dd', '#c4b0fa', '#faad64', '#63d8a0', '#ff8f75', '#ccd1de'];
  const color = (i) => colors[i % 6];
  const items = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const avatar = (i) =>
    `<i class="face" style="background-position:${(i % 3) * 50}% ${i % 6 > 2 ? 100 : 0}%"></i>`;
  const button = (text, op, style = '') =>
    `<button type="button" class="${style}" data-op="${op}">${text}</button>`;
  const bar = (n, i = 0) =>
    `<div class="track"><i style="width:${Math.min(100, n)}%;background:${color(i)}"></i></div>`;
  const row = (...cells) => '<div class="line">' + cells.join('') + '</div>';
  const stat = (name, value, sub = '') =>
    `<div><small>${name}</small><strong>${value}</strong><small>${sub}</small></div>`;
  const stats = (...data) => '<div class="stats">' + data.map((x) => stat(...x)).join('') + '</div>';
  const tabs = (labels, pages, start = 0) =>
    '<div class="switch"><div class="segments">' +
    list(labels)
      .map((text, i) => button(text, 'tab', i === start ? 'chosen' : ''))
      .join('') +
    '</div>' +
    pages.map((page, i) => `<div class="pane" ${i === start ? '' : 'hidden'}>${page}</div>`).join('') +
    '</div>';
  const table = (head, rows) =>
    '<div class="sheet"><table><thead><tr>' +
    list(head)
      .map((x) => '<th>' + button(x, 'sort') + '</th>')
      .join('') +
    '</tr></thead><tbody>' +
    rows.map((cells) => '<tr>' + cells.map((x) => '<td>' + x + '</td>').join('') + '</tr>').join('') +
    '</tbody></table></div>';
  const ring = (val, name, values = [val, 100 - val], palette = colors) => {
    let sum = 0;
    return `<div class="ring" style="background:conic-gradient(${values.map((v, i) => palette[i] + ' ' + sum + '% ' + (sum += v) + '%').join(',')})"><div>${name}<strong>${val}</strong></div></div>`;
  };
  const months = 'Jan Fev Mar Abr Mai Jun Jul Ago Set Out Nov Dez'.split(' ');
  const fiscal = [...months.slice(10), ...months.slice(0, 10)];
  const quarters = ['T1', 'T2', 'T3', 'T4'];
  const plots = [];
  const plot = (spec) => {
    const index = plots.push(spec) - 1;
    return `<div dir="ltr" class="plot" data-chart="${index}" role="img" aria-label="${spec.names.map((name, i) => name + ' ' + spec.values[i]).join('. ')}"></div>`;
  };
  const revenue = (i) =>
    plot({
      names: ['Este ano', 'Ano anterior'],
      labels: [months, Array.from({ length: 12 }, (_, k) => 'S' + (40 + k)), quarters][i],
      values: [
        [
          [28, 34, 31, 42, 39, 47, 44, 52, 49, 58, 61, null],
          [24, 26, 29, 27, 33, 31, 36, 34, 37, 40, 43, 46],
        ],
        [
          [8, 9, 11, 10, 13, 12, 15, 14, 17, 16, 18, 21],
          [6, 8, 7, 9, 10, 9, 11, 12, 11, 13, 14, 15],
        ],
        [
          [93, 128, 145, 119],
          [79, 91, 107, 89],
        ],
      ][i],
      axis: [
        [20, 70, 5],
        [5, 25, 4],
        [60, 160, 5],
      ][i],
      height: 300,
    });
  const regionData = [
    [38, 42, 48, 54.4],
    [25, 28, 32, 36.3],
    [12.4, 15.8, 18.3, 21.6],
    [6, 6.6, 7.4, 8.6],
    [3, 3.4, 3.6, 4.2],
  ];
  const regionPlot = (i) =>
    plot({
      names: [regions[i]],
      labels: quarters,
      values: [regionData[i]],
      type: 'bar',
      height: 208,
      axis: [
        [0, 60, 3],
        [0, 40, 4],
        [0, 30, 3],
        [0, 10, 5],
        [0, 5, 5],
      ][i],
    });
  const activeCharts = new Map();
  function drawCharts(reset = false) {
    for (const [el, instance] of activeCharts) {
      if (reset || !root.contains(el) || !el.offsetWidth) {
        instance.destroy();
        activeCharts.delete(el);
      }
    }
    for (const el of all('[data-chart]')) {
      if (!el.offsetWidth || activeCharts.has(el)) continue;
      const dark = root.closest('[data-bs-theme]')?.dataset.bsTheme !== 'light';
      const ink = dark ? '#f2f3f7' : '#232734',
        muted = dark ? '#a4acbc' : '#586174';
      const {
        names,
        labels,
        values,
        axis,
        height = 280,
        type = 'area',
        count = false,
        spark = false,
        mixed = false,
        donut = false,
        center,
      } = plots[el.dataset.chart];
      const format = (v) =>
        v == null
          ? '—'
          : (count ? '' : '$') + v.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + (count ? '' : 'k');
      const palette = [
        dark || view <= 3 ? '#95dce7' : '#308c9f',
        view <= 3 && !dark ? '#1b2433' : ink,
        '#b5a4ee',
        '#f8b356',
      ];
      const options = {
        chart: {
          type: donut ? 'donut' : type,
          height,
          background: 'transparent',
          foreColor: muted,
          fontFamily: '"Urbanist Variable",system-ui,sans-serif',
          toolbar: { show: false },
          zoom: { enabled: false },
          sparkline: { enabled: spark || donut },
          parentHeightOffset: 0,
          animations: { enabled: !matchMedia('(prefers-reduced-motion: reduce)').matches, speed: 420 },
        },
        colors: [2, 4].includes(view) && donut ? colors : palette,
        theme: { mode: dark ? 'dark' : 'light' },
        series: donut
          ? values
          : values.map((data, i) => ({
              name: names[i],
              data,
              ...(mixed ? { type: i < 2 ? 'column' : 'line' } : {}),
            })),
        labels: donut ? names : labels,
        dataLabels: { enabled: false },
        legend: {
          markers: { radius: 12, width: 10, height: 10 },
          show: (count && !spark) || (mixed && view !== 2),
          position: 'top',
          horizontalAlign: 'left',
        },
        stroke: {
          curve: 'smooth',
          width: donut ? 0 : mixed ? [0, 0, 2.5, 2] : type === 'bar' ? 0 : 2.5,
          dashArray: mixed ? [0, 0, 0, 5] : 0,
        },
        fill:
          type === 'area' && !donut
            ? {
                type: 'gradient',
                gradient: { opacityFrom: 0.32, opacityTo: 0.03, stops: [0, 100], shadeIntensity: 0 },
              }
            : { opacity: mixed ? [0.85, 0.85, 1, 1] : donut ? 1 : 0.85 },
        grid: { borderColor: dark ? '#ffffff12' : '#151b281a', strokeDashArray: 4 },
        markers: { size: 0, hover: { size: 4 }, strokeWidth: 0 },
        xaxis: {
          categories: labels || [],
          axisBorder: { show: false },
          axisTicks: { show: false },
          labels: { hideOverlappingLabels: true, rotate: 0 },
          tooltip: { enabled: !spark },
          crosshairs: { width: count || mixed ? 1 : 'tickWidth', stroke: { color: muted, dashArray: 3 } },
        },
        yaxis: {
          ...(axis ? { min: axis[0], max: axis[1], tickAmount: axis[2] } : {}),
          labels: { formatter: format },
        },
        tooltip: {
          theme: dark ? 'dark' : 'light',
          shared: true,
          intersect: false,
          y: { formatter: donut ? (v) => v + (center.unit || '') : format },
        },
        plotOptions: {
          bar: {
            columnWidth: (view === 2 && !mixed) || view === 3 ? '46%' : '58%',
            borderRadius: 5,
            borderRadiusApplication: 'end',
          },
          pie: {
            donut: {
              size: '72%',
              labels: {
                show: true,
                name: { show: true, color: muted },
                value: { show: true, color: ink, formatter: (v) => v + (center?.unit || '') },
                total: { show: true, label: center?.label, formatter: () => center?.value },
              },
            },
          },
        },
      };
      if (view === 2 && mixed) {
        all('[data-op^="series-"]', el.closest('.pane')).forEach((b) => {
          b.classList.remove('muted-series');
          b.setAttribute('aria-pressed', 'true');
        });
      }
      const instance = new window.ApexCharts(el, options);
      activeCharts.set(el, instance);
      instance.render();
    }
  }
  function comparison(i) {
    const [income, cost, previous] = [
      [
        [32, 38, 35, 44, 41, 48, 52, 46, 55, 58, 51, 62],
        [21, 24, 22, 27, 26, 29, 31, 30, 33, 34, 32, 36],
        [28, 31, 30, 36, 35, 40, 43, 41, 46, 47, 45, 52],
      ],
      [
        [8.2, 9.6, 7.4, 11.2, 12.8, 5.1, 3.4],
        [5.1, 5.6, 4.9, 6.2, 6.8, 3.2, 2.1],
        [7.4, 8.1, 7.9, 9.6, 10.9, 4.8, 3.1],
      ],
      [
        [310, 280, 390, 470, 562],
        [220, 205, 260, 300, 345],
        [265, 310, 280, 390, 470],
      ],
    ][i];
    return plot({
      mixed: true,
      type: 'line',
      labels: [
        months,
        ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
        ['2022', '2023', '2024', '2025', '2026'],
      ][i],
      names: ['Receita', 'Despesas', 'Lucro', 'Ano anterior'],
      values: [income, cost, income.map((v, k) => +(v - cost[k]).toFixed(1)), previous],
      axis: [
        [0, 80, 4],
        [0, 15, 3],
        [0, 600, 6],
      ][i],
      height: 382,
    });
  }
  const money = (v) => '$' + v.toLocaleString('pt-BR', { maximumFractionDigits: 2 });

  function card(id, title, span, body, kind = '') {
    cards.push({ id, title, span, body, kind });
  }
  const actions = [
    [],
    [],
    ['Nova tarefa', 'Novo cliente', 'Registrar pagamento'],
    ['Novo cliente', 'Agendar chamada', 'Registrar contato'],
    ['Novo projeto', 'Registrar horas', 'Adicionar prazo'],
  ][view];
  const header = [
    '',
    'Visão geral do estúdio',
    'Vendas e desempenho',
    'Clientes e geografia',
    'Produção e equipe',
  ][view];
  const countries = list(
    'Estados Unidos|Reino Unido|Alemanha|França|Emirados Árabes|Brasil|Austrália|Japão|Canadá|Cazaquistão|México|Países Baixos|Singapura|Turquia',
  );
  const metrics = (labels, values) =>
    labels
      .map((label, i) => row(label, '<div class="grow">' + bar(values[i], i) + '</div>', values[i] + '%'))
      .join('');
  if (view === 1) {
    card(
      'lancamento',
      'Projeto atual',
      4,
      `<span class="badge-state">Em dia</span><button class="round" aria-label="Abrir projeto" data-op="launch"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M6 5h13v13"/></svg></button><div class="poster-body"><strong>Lançamento de produto</strong>Estratégia · Design · Entrega<div class="gauges">${['Entrega', 'Capacidade', 'Orçamento'].map((label, i) => `<div>${ring([87, 72, 64][i] + '%', '', [[87, 72, 64][i], 100 - [87, 72, 64][i]], ['#9adfe7', '#ffffff20'])}${label}<small>${['Em dia', 'Este mês', 'Usado'][i]}</small></div>`).join('')}</div></div>`,
      'poster',
    );
    card(
      'orcamento',
      'Orçamento da campanha',
      4,
      '<div class="budget-head"><span aria-hidden="true"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h16M3 5v14h18V8H3m13 5h1"/></svg></span>' +
        stat('Total', '$48 mil') +
        '<button aria-label="Ver faturas" data-op="budget"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M6 5h13v13"/></svg></button></div><p>Atelier · Direção de marca <b>No plano</b></p>' +
        bar(64) +
        stats(['Gasto', '$30,7 mil'], ['Disponível', '$17,3 mil']),
      'mint',
    );
    card(
      'aprovacoes',
      'Arquivos e aprovações',
      4,
      '<small data-approved>0 / 3 aprovados</small>' +
        button('Ver todos →', 'files') +
        ['Manual da marca', 'Resumo da campanha', 'Biblioteca de ativos']
          .map((name, i) =>
            row(
              '<span class="file">' + ['PDF', 'DOCX', 'ZIP'][i] + '</span>',
              `<div class="grow">${name}<small>${['12,4', '8,1', '284'][i]} MB · ${['3 nov', '1 nov', '26 out'][i]}</small></div>`,
              button('Aprovar', 'approve'),
              button('···', 'file').replace('<button', '<button aria-label="Ações de ' + name + '"'),
            ),
          )
          .join(''),
      'silver',
    );
    card(
      'responsavel',
      'Responsável pelo projeto',
      4,
      row(
        avatar(1),
        '<div>Alex Reyes<small>Diretor criativo</small></div>',
        button(
          '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16a9 9 0 1 1 5 4L3 21Z"/></svg>',
          'contact',
          'round',
        ).replace('<button', '<button aria-label="Conversar com Alex"'),
      ),
    );
    card(
      'calendario',
      'Dezembro de 2026',
      4,
      '<div data-calendar></div><small>AGENDA</small><p data-day>Revisão de direção criativa · 15:00</p>' +
        button('Agendar revisão →', 'new', 'solid'),
    );
    card(
      'relatorio',
      'Relatório do estúdio',
      12,
      '<small>Este mês · Todos os projetos</small>' +
        button(
          '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a8 8 0 0 1 14-4l2 2m0-5v5h-5m5 4a8 8 0 0 1-14 4l-2-2m0 5v-5h5"/></svg> Atualizar',
          'refresh',
        ) +
        stats(
          ['Receita', '$412.600', '↗ 18% em relação ao mês anterior'],
          ['Novos projetos', '24', '↗ 9% em relação ao mês anterior'],
          ['Horas faturáveis', '1.436h', '↘ 4% em relação ao mês anterior'],
          ['Clientes ativos', '38', '↗ 41% em relação ao mês anterior'],
        ),
    );
    card(
      'receita',
      'Relatório de receita',
      8,
      tabs(
        'Ano|Semanas|Trimestres',
        [0, 1, 2].map(
          (i) =>
            '<small>' +
            [
              'Faturamento deste ano em comparação ao anterior',
              'Últimas 12 semanas em comparação ao ano anterior',
              'Faturamento por trimestre em comparação ao ano anterior',
            ][i] +
            '</small>' +
            stats(
              ['Este ano', i === 1 ? '$164 mil' : '$485 mil'],
              ['Ano anterior', i === 1 ? '$125 mil' : '$366 mil'],
            ) +
            revenue(i),
        ),
      ),
    );
    card(
      'servicos',
      'Receita por serviço',
      4,
      plot({
        donut: true,
        names: ['Identidade visual', 'Embalagens', 'Web e digital'],
        values: [46, 31, 23],
        center: { label: 'Identidade visual', value: '46%', unit: '%' },
        height: 246,
      }) +
        list('Identidade visual|Embalagens|Web e digital')
          .map((x, i) =>
            row(
              '<span style="color:' + [color(0), 'var(--ink)', color(1)][i] + '">●</span>',
              x,
              [46, 31, 23][i] + '%',
            ),
          )
          .join(''),
    );
    card('faturas', 'Faturas recentes', 8, '<div data-bills></div>');
    card(
      'atividade',
      'Atividade da equipe',
      4,
      [
        'Alex Reyes enviou o manual da marca v3',
        'Jon Reyes marcou Nova em risco',
        'Ana Petit adicionou 12 fotos à biblioteca',
        'Olivia Lane enviou a fatura INV-1042',
      ]
        .map((s, i) =>
          row('<span>' + s + '</span><small>' + ['14:02', '12:40', '11:15', '09:30'][i] + '</small>'),
        )
        .join('') + button('Mostrar tudo →', 'detail'),
    );
    card('projetos', 'Principais projetos', 8, '<div data-top></div>');
    card(
      'notas',
      'Notas diárias',
      4,
      '<div data-note></div>' +
        button('‹', 'prev') +
        button('›', 'next') +
        button('Abrir notas', 'detail', 'solid'),
    );
  }
  const dot = (i) => `<i class="sdot" style="color:${color(i)}"></i>`;
  const badge = (text, cls = 'good') => `<span class="stag ${cls}">${text}</span>`;
  const glyph = (path) =>
    `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="${path}"/></svg>`;
  const regionTotals = [182.4, 121.3, 68.1, 28.6, 14.2],
    shares = [44, 29, 16, 7, 4],
    growth = [14, 9, 31, 6, -2],
    targets = [12, 10, 20, 8, 5];
  const trend = (v) => `<span class="${v < 0 ? 'bad' : 'good'}">${v < 0 ? '↓' : '↑'} ${Math.abs(v)}%</span>`;
  if (view === 2) {
    card(
      'lucro',
      'Lucro líquido',
      6,
      tabs(
        '12M|6M|30D',
        [0, 1, 2].map(
          (i) =>
            `<small>${i === 2 ? 'Hoje' : 'Out 2026'} · mais recente</small><strong>${i === 2 ? '$5.400 ' + badge('↓ 10%', 'bad') : '$148.200 ' + badge('↑ 27,8%')}</strong><small>${i === 2 ? '−$600 vs $6.000 no dia anterior' : '+$32.200 vs $116.000 no mês anterior · melhor no período'}</small>` +
            stats(['Receita', '$244 mil'], ['Custos', '$96 mil'], ['Margem', '60,6%']) +
            plot({
              names: [i === 2 ? 'Lucro diário' : 'Lucro líquido'],
              labels:
                i === 2
                  ? Array.from({ length: 30 }, (_, j) => (j < 15 ? 16 + j + ' Nov' : j - 14 + ' Dez'))
                  : fiscal.slice(i ? 6 : 0),
              values: [
                i === 2
                  ? [
                      3.1, 4.2, 3.8, 4.9, 5.6, 2.4, 1.9, 4.4, 5.1, 4.7, 5.8, 6.2, 2.8, 2.1, 5.3, 5.9, 4.8,
                      6.4, 6.9, 3, 2.6, 5.7, 6.1, 5.2, 6.6, 7.1, 3.4, 2.9, 6, 5.4,
                    ]
                  : [62, 71, 66, 84, 79, 92, 104, 98, 112, 121, 116, 148.2].slice(i ? 6 : 0),
              ],
              axis: [
                [60, 160, 5],
                [90, 150, 6],
                [1, 8, 7],
              ][i],
              height: 220,
            }),
        ),
      ),
    );
    const metric = (id, title, value, prev, change, n, i, caption, path) =>
      card(
        id,
        title,
        3,
        `<div class="sales-metric">${glyph(path)}<small>vs ${prev} · Set</small><span class="good">${change}</span></div><strong>${value}</strong>${bar(n, i)}<small>${n}% ${caption}</small>`,
        'mini',
      );
    metric(
      'ticket',
      'Ticket médio',
      '$8.420',
      '$7.940',
      '↑ 6,0%',
      84,
      2,
      'de $10 mil',
      'M21 7H4a2 2 0 0 1 0-4h15M2 5v14h19V7M15 12h2',
    );
    metric('conversao', 'Conversão', '7,6%', '6,4%', '↑ 1,2 pt', 76, 3, 'de 10%', 'M1 12h5l4-9 6 18 4-9h3');
    metric(
      'clientes',
      'Novos clientes',
      '94',
      '76',
      '↑ 23,7%',
      94,
      1,
      'de 100',
      'M2 21a9 9 0 0 1 16 0M16 9a6 6 0 1 1-12 0 6 6 0 1 1 12 0M18 13h6m-3-3v6',
    );
    metric(
      'despesas',
      'Despesas',
      '$96.400',
      '$99.400',
      '↓ 3,0%',
      61,
      0,
      'do orçamento',
      'M2 4h20v17l-4-2-3 2-3-2-3 2-3-2-4 2zM6 9h12M6 13h8',
    );
    card(
      'comparativo',
      'Receita e despesas',
      8,
      tabs(
        'Semana|Mês|Ano',
        [1, 0, 2].map(
          (i) =>
            '<small>' +
            [
              '2025 por mês vs 2024',
              'Esta semana vs a mesma semana do ano anterior',
              'Últimos cinco anos vs ano anterior',
            ][i] +
            '</small>' +
            stats(
              [
                'Receita',
                ['$562 mil', '$57,7 mil', '$2,01 mi'][i],
                '<span class=good>↑ ' + ['18,6', '11,4', '17,0'][i] + '%</span>',
              ],
              ['Despesas', ['$345 mil', '$33,9 mil', '$1,33 mi'][i]],
              ['Lucro', ['$217 mil', '$23,8 mil', '$682 mil'][i]],
              ['Margem', ['39%', '41%', '34%'][i]],
            ) +
            '<div class="legend">' +
            list('Receita|Despesas|Lucro|Ano anterior')
              .map((label, k) =>
                button(
                  '<i class="sdot" style="color:' +
                    ['#95dce7', 'var(--ink)', color(1), color(2)][k] +
                    '"></i>' +
                    label,
                  'series-' + k,
                ),
              )
              .join('') +
            '</div>' +
            comparison(i) +
            '<div class="sales-foot">' +
            stats(
              [
                ['Melhor mês', 'Melhor dia', 'Melhor ano'][i],
                ['Dezembro · $62 mil', 'Sexta · $12,8 mil', '2026 · $562 mil'][i],
              ],
              [
                'Margem média',
                ['39% · $18,1 mil', '41% · $3,4 mil', '34% · $136,4 mil'][i] + ' de lucro médio',
              ],
              [
                'Crescimento vs ' + (i ? 'ano anterior' : '2024'),
                ['↑ 18,6% · +$88 mil', '↑ 11,4% · +$5,9 mil', '↑ 17% · +$292 mil'][i],
              ],
            ) +
            '</div>',
        ),
        1,
      ),
    );
    card('meta', 'Meta mensal', 4, button('Editar →', 'goal', 'corner link') + '<div data-goal></div>');
    card(
      'origem',
      'Origem dos clientes',
      4,
      '<small>94 novos clientes · Outubro</small>' +
        plot({
          donut: true,
          names: ['Indicações', 'Site', 'Redes sociais', 'Anúncios'],
          values: [36, 24, 20, 14],
          center: { label: 'Novos clientes', value: 94 },
          height: 200,
        }) +
        list('Indicações|Site|Redes sociais|Anúncios pagos')
          .map((x, i) =>
            row(
              dot(i),
              '<span class=grow>' + x + '</span>',
              [36, 24, 20, 14][i],
              '<small>' + [38, 26, 21, 15][i] + '%</small>',
              i === 3 ? '<span class=bad>↓ 1</span>' : '<span class=good>↑ ' + [4, 2, 6][i] + '</span>',
            ),
          )
          .join('') +
        button('Detalhes →', 'sources', 'corner link'),
    );
    card(
      'funil',
      'Funil de vendas',
      8,
      tabs(
        '30D|90D|No ano',
        [1, 0, 2].map((i) => funnel(i)),
        1,
      ),
    );
    card('saude-clientes', 'Principais clientes', 12, '<div data-accounts></div>');
    card(
      'capacidade',
      'Carga da equipe',
      6,
      '<div class=corner>' +
        button('ϟ Distribuir automaticamente', 'assign', 'solid') +
        '<button aria-label=Redefinir data-op=reset>↶</button></div>' +
        '<div data-work></div>',
    );
    card(
      'pagamentos',
      'Pagamentos recentes',
      6,
      '<div data-payments></div><div class=sales-foot><small>1 fatura vencida · $7.200 em aberto</small>' +
        button('Enviar lembrete', 'remind') +
        button('Ver todos', 'payments-all', 'solid') +
        '</div>',
    );
    card(
      'regioes',
      'Receita por região',
      12,
      tabs(
        'Receita|Crescimento|Diferença da meta',
        [0, 1, 2].map(
          (k) =>
            `<small>Este ano · $414,6 mil em 94 clientes</small><div class=splitboard><div><div class=share>${shares.map((v, i) => `<i style="width:${v}%;background:${color(i)}"></i>`).join('')}</div><div class=legend>${shares.map((v, i) => `<small>${dot(i)}${['AN', 'EU', 'APAC', 'OM', 'AL'][i]} ${v}%</small>`).join('')}</div>
<div class=sheet><table><thead><tr><th>Região</th><th>Clientes</th><th>Receita</th><th>Anual</th><th>Meta</th></tr></thead><tbody>${regions
              .map((_, i) => i)
              .sort((a, b) => {
                const rank = (j) => [regionTotals[j], growth[j], growth[j] - targets[j]][k];
                return rank(b) - rank(a);
              })
              .map(
                (i) =>
                  `<tr data-place="${i}" class="${i === 2 ? 'pinned' : ''}"><td>${button(regions[i], 'region')}</td><td>${[41, 28, 15, 6, 4][i]}</td><td>${money(regionTotals[i])} mil</td><td>${trend(growth[i])}</td><td>${targets[i]}%</td></tr>`,
              )
              .join(
                '',
              )}</tbody></table></div><small>Clique em uma região para ver os trimestres.</small></div><div data-region>` +
            regionSummary(2) +
            regionPlot(2) +
            '</div></div>',
        ),
      ),
    );
  }
  const coordinates = [
    [31.26, 30.29],
    [49.97, 23.08],
    [53.15, 22.42],
    [50.57, 24.82],
    [64.83, 40.85],
    [37.45, 74.1],
    [89.49, 81.14],
    [86.22, 33.7],
    [30.22, 28.3],
    [69.21, 28.57],
    [23.12, 44.78],
    [51.15, 22.51],
    [78.63, 57.11],
    [57.33, 30.08],
    [18.55, 32.28],
  ];
  const codes = list('EUA|RU|DE|FR|AE|BR|AU|JP|CA|KZ|MX|NL|SG|TR');
  const industry = list('Tecnologia|Moda|Hotelaria|Alimentação e bebidas|Varejo|Cultura');
  const clients = list(
    'Nova|Lume|Orbit|Kiln|Mira|Juno|Brisa|Atelier|Forma|Neon|Tessel|Ondo|Quill|Pique|Halden|Atlas|Vale|Sable|Marlow|Ferro',
  ).map((name, i) => ({
    name,
    city: list(
      'Nova York|Londres|São Francisco|São Francisco|Londres|Nova York|Dubai|Paris|Berlim|Berlim|Singapura|Tóquio|Toronto|Sydney|Amsterdã|Almaty|Istambul|Cidade do México|Toronto|São Paulo',
    )[i],
    country: countries[[0, 1, 0, 0, 1, 0, 4, 3, 2, 2, 12, 7, 8, 6, 11, 9, 13, 10, 8, 5][i]],
    sector: industry[[0, 4, 0, 3, 5, 1, 2, 1, 5, 2, 0, 4, 5, 3, 2, 3, 2, 1, 4, 3][i]],
    manager: [4, 5, 2, 3, 0, 1, 2, 1, 1, 0, 0, 1, 5, 3, 0, 2, 4, 5, 4, 3][i],
    days: [1, 5, 9, 4, 6, 5, 3, 2, 7, 4, 2, 12, 14, 8, 3, 10, 46, 38, 33, 31][i],
    status: i >= 16 ? 'Em risco' : [10, 14, 15].includes(i) ? 'Integração' : 'Ativo',
    revenue: [188, 142, 140, 121, 117, 104, 97, 96, 88, 77, 72, 66, 63, 58, 54, 49, 39, 31, 41, 44][i],
  }));
  const riskInitial = (i) =>
    `<span class=disc style="background:${['#a7aebb', '#e7ebef', '#bff0f8', '#97dce7'][i]}">${clients.slice(-4)[i].name.slice(0, 2).toUpperCase()}</span>`;
  const npsScores = [68, 71, 59, 54, 41, 62],
    promoters = [74, 76, 66, 62, 55, 70],
    critics = [6, 5, 7, 8, 14, 8],
    deltaNps = [8, 5, -2, 6, -6, 4];
  function score(i = 5) {
    const v = npsScores[i];
    return `<div class=score-ring style="--pct:${v}%"><b>${v}</b></div><div>${regions[i] || 'Todas as regiões'} · ${v >= 60 ? 'Excelente' : v >= 50 ? 'Ótimo' : 'Bom'}<small>${[58, 64, 33, 17, 14, 186][i]} respostas · ${promoters[i]}% promotores · ${critics[i]}% detratores</small><small class=${deltaNps[i] > 0 ? 'good' : 'bad'}>${deltaNps[i] > 0 ? '↑' : '↓'} ${Math.abs(deltaNps[i])} pontos em 6 meses</small></div>`;
  }
  const compareChart = (n, prev) =>
    plot({
      type: 'bar',
      names: ['Novos', 'Recorrentes', 'Novos · ano anterior', 'Recorrentes · ano anterior'].slice(
        0,
        prev ? 4 : 2,
      ),
      values: [
        [1, 2, 1, 3, 2, 3, 2, 2, 4, 3, 3, 4],
        [6, 7, 5, 8, 7, 9, 8, 7, 10, 9, 11, 12],
        [1, 1, 1, 2, 1, 2, 2, 1, 3, 2, 2, 3],
        [4, 5, 4, 6, 5, 6, 6, 5, 7, 6, 8, 9],
      ]
        .slice(0, prev ? 4 : 2)
        .map((x) => x.slice(-n)),
      labels: fiscal.slice(-n),
      count: true,
      axis: [0, 12, 6],
      height: 288,
    });
  if (view === 3) {
    card(
      'clientes',
      'Clientes',
      3,
      stat('<span class=good>↑ 44% vs mar</span>', 59, 'Out · ao vivo · 5 novos · 54 recorrentes') +
        plot({
          names: ['Clientes'],
          values: [[41, 44, 43, 47, 50, 52, 55, 59]],
          labels: fiscal.slice(-8),
          spark: true,
          count: true,
          height: 74,
        }),
    );
    card(
      'paises',
      'Países',
      3,
      badge('+2 novos', 'info') +
        '<strong>14</strong>' +
        [1, 2, 0, 4, 3].map((i) => row(regions[i], '<span>' + [2, 5, 4, 1, 2][i] + '</span>')).join('') +
        '<small>Novos neste ano · Emirados Árabes e Cazaquistão</small>',
      'compact',
    );
    card(
      'valor-medio',
      'Média por cliente',
      3,
      stat('<span class=good>↑ 14%</span>', '$43,5 mil', 'Outubro') +
        row('Meta de $45 mil', '<span>97%</span>') +
        bar(97),
    );
    card(
      'retencao',
      'Retenção',
      3,
      stat('<span class=bad>↓ 1%</span>', '92%', '3 pontos abaixo da meta · 4 clientes em risco') +
        '<div class=risk-links>' +
        items(4, riskInitial) +
        button('Contatar todos', 'all-risk') +
        '</div>',
    );
    card(
      'mapa',
      'Clientes pelo mundo',
      12,
      '<small>Selecione um país para filtrar o diretório. Use +/− ou Ctrl/⌘ e rolagem para ampliar.</small>' +
        '<div class="geo-tools">' +
        button('— Fluxos', 'flows', 'chosen') +
        '<div class=segments>' +
        button('Receita', 'metric', 'chosen') +
        button('Clientes', 'metric') +
        button('Crescimento', 'metric') +
        '</div></div>' +
        `<div class=geo><div class=earth><svg class=routes viewBox="0 0 1468 672" preserveAspectRatio="none">${coordinates.map(([x, y]) => `<path d="M780 150 Q${390 + x * 7.34} ${Math.min(145, y * 6) - 65} ${x * 14.68} ${y * 6.72}" stroke="#429fb9" opacity=".7" stroke-dasharray="3 7" fill="none"/>`).join('')}</svg>${coordinates.map(([x, y], i) => `<button type=button aria-label="${countries[i] || 'São Francisco'}" title="${countries[i] || 'Estados Unidos'}" data-op=country style="left:${x}%;top:${y}%"></button>`).join('')}</div>
 <div class=map-info></div><div class=zoom>${button('+', 'zoom')}<small data-scale>100%</small>${button('−', 'zoom') + button('↺', 'zoom') + button('⛶', 'full')}</div><small class=credit>Natural Earth</small></div><div data-country></div>`,
    );
    card(
      'setores',
      'Clientes por setor',
      5,
      tabs(
        'Clientes|Receita',
        [false, true].map(
          (rev) =>
            '<small>' +
            (rev ? '$2,57 mi de receita · participação na receita' : '59 clientes · participação no total') +
            '</small>' +
            (rev ? [0, 1, 2, 3, 4, 5] : [2, 1, 0, 3, 4, 5])
              .map((i) => {
                const share = (rev ? [27, 24, 20, 12, 11, 8] : [19, 20, 24, 15, 14, 8])[i];
                return `<details><summary><span class=grow>${industry[i]} ⌄${bar(share, i === 0 ? 1 : 0)}</span><span>${rev ? money([688, 604, 512, 298, 271, 196][i]) + ' mil' : [11, 12, 14, 9, 8, 5][i]} · ${share}%<small class=${i === 4 ? 'bad' : 'good'}>${['+24', '+9', '+15', '+6', '−3', '+11'][i]}%</small></span></summary><small class=cap>Principais clientes</small>${clients
                  .filter((c) => c.sector === industry[i])
                  .map((c) => row(c.name, '<span>' + money(c.revenue) + ' mil</span>'))
                  .join('')}</details>`;
              })
              .join(''),
        ),
      ) + '<small>ϟ Maior crescimento anual · Tecnologia +24% · Abra um setor para ver os clientes</small>',
    );
    card(
      'comparacao',
      'Novos e recorrentes',
      7,
      button('vs ano anterior', 'compare') +
        tabs(
          '12 meses|6 meses',
          [12, 6].map(
            (n) =>
              '<small>Clientes com trabalhos iniciados em cada mês</small>' +
              stats(
                ['Novos', 30, '<span class=good>↑ 43% no ano</span>'],
                ['Recorrentes', 99, '<span class=good>↑ 39% no ano</span>'],
                ['Participação recorrente', '77%', '+0 pontos no ano'],
              ) +
              compareChart(n, false),
          ),
        ),
    );
    card(
      'satisfacao',
      'Satisfação dos clientes',
      5,
      '<small>Índice de recomendação por região · últimos 90 dias</small><div data-nps>' +
        score() +
        '</div>' +
        [0, 1, 3, 2, 4]
          .map((i) =>
            button(
              `<span>${regions[i]}</span><i style="background:linear-gradient(to right,#5cd694 ${promoters[i]}%,#8a909f ${promoters[i]}% ${100 - critics[i]}%,#fa896b ${100 - critics[i]}%)"></i>${npsScores[i]}<small class=${deltaNps[i] > 0 ? 'good' : 'bad'}>${deltaNps[i] > 0 ? '+' : ''}${deltaNps[i]}</small>`,
              'nps',
            ),
          )
          .join('') +
        '<small>' +
        dot(3) +
        'Promotores　' +
        dot(5) +
        'Neutros　' +
        dot(4) +
        'Detratores　 Selecione uma região · Média do setor 60%</small>',
    );
    card(
      'agenda',
      'Planejador de chamadas',
      7,
      '<small data-now></small><div class=segments>' +
        button('30 min', 'duration', 'chosen') +
        button('1 hora', 'duration') +
        '</div><div class="cities">' +
        list('Nova|Lume|Kiln|Ferro|Brisa|Tessel|Ondo|Pique')
          .map((name, i) =>
            button(
              name +
                '<small>' +
                list('Nova York|Londres|São Francisco|São Paulo|Dubai|Singapura|Tóquio|Sydney')[i] +
                '</small>',
              'city',
              i < 2 ? 'chosen' : '',
            ),
          )
          .join('') +
        '</div><small class=cap>Melhores horários · Berlim</small><div class=slots>' +
        ['15:00', '16:00', '17:00'].map((x, i) => button(x, 'slot', i ? '' : 'chosen')).join('') +
        ' </div><p data-zone></p>' +
        button('Agendar chamada', 'new', 'solid'),
    );
    card(
      'proximas',
      'Próximas chamadas',
      6,
      '<small>Por dia · horários locais dos participantes</small><div data-calls></div><div class=call-foot><small data-next></small>' +
        button('↻ Sincronizar calendário', 'ics') +
        '</div>',
    );
    card(
      'acompanhamento',
      'Monitoramento da retenção',
      6,
      '<small>Sem contato há 30 dias ou mais</small><div data-risk></div>',
    );
    card(
      'diretorio',
      'Diretório de clientes',
      12,
      '<small data-summary></small><div class=filters><input type="search" placeholder="Buscar clientes…" aria-label="Buscar clientes"><select aria-label="País"><option value="">Todos os países</option>' +
        countries.map((c) => '<option>' + c + '</option>').join('') +
        '</select><select aria-label="Região" data-area><option value="">Todas as regiões</option>' +
        regions.map((x) => '<option>' + x + '</option>').join('') +
        '</select></div><div class=states>' +
        list('Todos|Ativo|Integração|Em risco')
          .map((x, i) => button(x, 'status', i ? '' : 'chosen'))
          .join('') +
        '</div><div data-directory></div>' +
        button('Exportar selecionados', 'batch'),
    );
  }
  const columns = list('Escopo|Conceito|Criação|Revisão|Entregue');
  const jobsTimeline = [
    ['Direção de marca', 1, 0, 35, 'Em dia', 72, 0],
    ['Sistema de embalagens', 3, 7, 35, 'Em revisão', 54, 1],
    ['Lançamento de campanha', 2, 3, 27, 'Em risco', 38, 4],
    ['Renovação do site', 2, 14, 49, 'Início', 12, 2],
    ['Sistema tipográfico', 1, 10, 31, 'Em dia', 81, 0],
    ['Interface do aplicativo', 2, 17, 50, 'Em dia', 30, 0],
    ['Fotos do produto', 3, 21, 31, 'Agendado', 0, 2],
    ['Identidade', 1, 17, 51, 'Início', 5, 2],
  ];
  const dateLabel = (d) =>
    new Date(2026, 8, 28 + d)
      .toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })
      .replace(' de ', ' ');
  const timeline = (k) => {
    const duration = Math.max(56, ...jobsTimeline.map((x) => x[3]));
    return (
      `<div class="timeline"><div class="schedule" style="--today:${2000 / duration}%;--rows:${jobsTimeline.filter((x) => !k || x[1] === k).length}">` +
      jobsTimeline
        .map(([project, kind, start, end, status, pct, tone], i) => {
          if (k && k !== kind) return '';
          const label = (jobsTimeline[i][7] || names[i]) + ' — ' + project;
          const dates = dateLabel(start) + ' → ' + dateLabel(end);
          const info =
            ['', 'Marca', 'Digital', 'Produção'][kind] + ' · ' + status + ' · ' + pct + '% concluído';
          return `<div><span>${label}</span><div class="lane"><button type="button" data-op="detail" aria-label="${label}, ${dates}, ${info}" style="--lane:${color(tone)};background:var(--lane);width:${((end - start) * 100) / duration}%;margin-left:${(start * 100) / duration}%"><span role="tooltip"><b>${label}</b><br>${dates}<br>${info}</span></button></div></div>`;
        })
        .join('') +
      '<div><span></span><div class="ticks"><i>Hoje · 18 out.</i>' +
      [3, 10, 18, 26, 34, 41, 49, ...(duration > 56 ? [56, 63, 70].filter((d) => d < duration) : [])]
        .map((d) => `<span style="left:${(100 * d) / duration}%">${dateLabel(d)}</span>`)
        .join('') +
      '</div></div></div></div><small class="production-key">' +
      ['Em dia', 'Em revisão', 'Em risco', 'Início ou agendado']
        .map((label, i) => dot([0, 1, 4, 2][i]) + label)
        .join('　') +
      '</small>'
    );
  };
  const tasks = [...names.slice(0, 8), 'Pique', 'Mira'].map((name, i) => ({
    name,
    stage: [2, 3, 2, 1, 3, 2, 0, 0, 4, 4][i],
    project: jobsTimeline[i]?.[0] || (i === 8 ? 'Kit social' : 'Projeto editorial'),
    due: i < 8 ? dateLabel(jobsTimeline[i][3]) : 'Concluído',
  }));
  const projects = [
    ['Nova', 52, 47, 61],
    ['Mira', 26, 28, 28],
    ['Lume', 36, 29, 38],
    ['Atelier', 48, 31, 44],
    ['Halden', 40, 6, 37],
    ['Orbit', 64, 21, 58],
    ['Tessel', 30, 1, 27],
    ['Kiln', 18, 2, 16],
    ['Forma', 22, 15, 19],
    ['Pique', 14, 12, 12],
  ];
  if (view === 4) {
    const indicator = (id, title, value, change, caption, path) =>
      card(
        id,
        title,
        3,
        glyph(path) +
          `<strong>${value}</strong><small class=good>${change} vs mar</small><small>${caption}</small>`,
        'mini',
      );
    indicator(
      'quantidade',
      'Projetos ativos',
      '12',
      '↑ 5',
      '3 começam neste mês',
      'M2 20V5h8l2 3h8v3M2 20l3-9h17l-3 9z',
    );
    indicator(
      'prazo',
      'Entregas no prazo',
      '87%',
      '↑ 9 pontos',
      '13 de 15 marcos no prazo',
      'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 12l3 3 5-6',
    );
    indicator(
      'ocupacao',
      'Utilização',
      '82%',
      '↑ 12 pontos',
      'Meta de 80% · 2 pessoas acima',
      'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 5v7h6',
    );
    indicator(
      'revisoes',
      'Revisões por projeto',
      '2,4',
      '↓ 0,7',
      'Média de rodadas até a aprovação',
      'M3 3v5h6M3 8a10 10 0 0 1 17-2M21 21v-5h-6m6 0a10 10 0 0 1-17 2',
    );
    card(
      'cronograma',
      'Cronograma de projetos',
      12,
      '<small>28 set – 22 nov · hoje, 18 out</small>' +
        tabs('Todos|Marca|Digital|Produção', [0, 1, 2, 3].map(timeline)),
    );
    card(
      'etapas',
      'Etapas dos projetos',
      12,
      '<small>Arraste um cartão para mudar de etapa.</small><small data-pipeline></small><div class="board"></div>',
    );
    card(
      'capacidade',
      'Capacidade da equipe',
      12,
      '<small>Horas reservadas em uma semana de 40h</small><div data-heat></div>' +
        button('Reequilibrar', 'balance'),
    );
    card('tempo', 'Controle de tempo', 4, '<div data-hours></div>');
    card(
      'espera',
      'Aguardando clientes',
      4,
      '<small>Arquivos para aprovação · rodadas de revisão</small>' +
        badge('2 há 4 dias ou mais', 'warn') +
        list('Facas de embalagem|Amostra tipográfica|Manual da marca v3|Visual da campanha|Esboço da página')
          .map((x, i) =>
            row(
              avatar([5, 1, 1, 4, 2][i]),
              '<div class="grow">' +
                x +
                '<small>' +
                ['Lume', 'Forma', 'Atelier', 'Nova', 'Halden'][i] +
                ' · ' +
                team[[5, 1, 1, 4, 2][i]] +
                '</small></div>',
              '<span class="rounds" role="img" aria-label="Rodadas de revisão">' +
                [0, 1, 2]
                  .map((j) => '<i class="' + (j < [3, 2, 2, 1, 1][i] ? 'filled' : '') + '"></i>')
                  .join('') +
                '</span>',
              badge(['5d', '4d', '2d', '1d', 'Hoje'][i], i < 2 ? 'bad' : i === 2 ? 'warn' : 'neutral'),
              button('Lembrar', 'remind'),
            ),
          )
          .join(''),
    );
    card(
      'prazos',
      'Prazos da semana',
      4,
      '<small>12 a 16 out · marque para concluir</small><small class="stag info" data-count>0 de 6 concluídos</small>' +
        '<div data-deadlines></div>',
    );
    card(
      'margem',
      'Rentabilidade dos projetos',
      12,
      '<small>Orçamento, gastos e previsão na conclusão</small><div class=margin-controls><label><input type="checkbox" role="switch"> Acima do orçamento</label><select aria-label="Ordem"><option>Menor margem</option><option>Maior estouro</option><option>Maior orçamento</option></select></div>' +
        '<div data-totals></div>' +
        '<div data-margin></div><small class=production-key>' +
        dot(0) +
        'Gasto　' +
        dot(5) +
        'Previsão até a conclusão　' +
        dot(4) +
        'Acima do orçamento</small>',
    );
  }
  const buckets = new Map();
  for (const c of cards) {
    const key =
      (view === 2 && c.kind === 'mini') || (view >= 3 && cards.indexOf(c) < 4) ? 'Indicadores' : c.title;
    c.group = key;
    buckets.set(key, true);
  }
  const menu = (title, html) =>
    '<details><summary>' +
    ([2, 3, 4].includes(view)
      ? glyph(
          {
            Cartões: 'M3 5h18l-7 8v6l-4 2v-8z',
            Exportar: 'M12 3v12m-5-5 5 5 5-5M4 14v6h16v-6',
            Adicionar: 'M12 3v18M3 12h18',
          }[title],
        )
      : '') +
    title +
    ' ⌄</summary><div>' +
    html +
    '</div></details>';
  const exports = [[], [], ['saude-clientes', 'pagamentos'], ['diretorio', 'mapa'], ['margem', 'capacidade']][
    view
  ];
  root.className = 'studio';
  root.dataset.view = view;
  root.innerHTML =
    (only
      ? ''
      : `<header><h1>${header}</h1><small>${view === 1 ? 'Seg, 14 dez – Sáb, 19 dez 2026' : 'Visão geral ' + view + ' · Dezembro de 2026'}</small>
    <div class="tools">${
      view === 1
        ? '<button data-op="launch">10 projetos ativos</button><button data-op="goto-files" data-total>3 aprovações</button>' +
          button('Revisão às 15:00', 'new', 'solid')
        : menu(
            'Cartões',
            [...buckets.keys()]
              .map((name) => `<label><input type="checkbox" checked data-group="${name}"> ${name}</label>`)
              .join('') + button('Mostrar todos', 'show'),
          ) +
          menu(
            'Exportar',
            button('Salvar PDF', 'print') +
              exports
                .map((id) =>
                  button(
                    (id === 'mapa' ? 'Países' : cards.find((c) => c.id === id).title) + ' · CSV',
                    'csv-' + id,
                  ),
                )
                .join(''),
          ) +
          menu('Adicionar', actions.map((text) => button(text, 'new')).join(''))
    }</div></header>`) +
    '<div class="studio-grid">' +
    cards
      .filter((c) => !only || c.id === only)
      .map(
        (c) =>
          `<section class="component-example ${c.kind}" data-key="${c.id}" data-bucket="${c.group}" id="exemplo-${c.id}" style="--span:${only ? 12 : c.span}"><h2>${c.title}</h2>${c.body}<output></output></section>`,
      )
      .join('') +
    '</div><dialog aria-label="Detalhes"><form method="dialog"><button aria-label="Fechar" value="cancel" formnovalidate>×</button><div></div></form></dialog>';
  const dialog = $('dialog'),
    modal = $('dialog form div');
  const by = (id) => $('[data-key="' + id + '"]');
  const say = (s, msg) => ($('output', s).textContent = msg);
  let anchor;
  const open = (title, body) => {
    dialog.classList.remove('action-list');
    dialog.style.removeProperty('left');
    dialog.style.removeProperty('top');
    modal.innerHTML = '<h2></h2>' + body;
    $('h2', modal).textContent = title;
    dialog.returnValue = '';
    if (
      ((view === 1 && anchor?.matches('[data-op=file],[data-op^="bill-"],[data-op^="project-"]')) ||
        (view === 3 && anchor?.matches('[data-op^="risk-"]'))) &&
      body.startsWith('<button')
    ) {
      const rect = anchor.getBoundingClientRect();
      dialog.classList.add('action-list');
      dialog.showModal();
      dialog.style.left =
        Math.max(8, Math.min(innerWidth - dialog.offsetWidth - 8, rect.right - dialog.offsetWidth)) + 'px';
      dialog.style.top =
        (rect.bottom + dialog.offsetHeight + 10 < innerHeight
          ? rect.bottom + 5
          : Math.max(6, rect.top - dialog.offsetHeight - 5)) + 'px';
    } else dialog.showModal();
  };
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog && dialog.classList.contains('action-list')) dialog.close();
  });
  const download = (name, content) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  let date = new Date(2026, 11, 16),
    note = 0,
    scale = 1,
    page = 0,
    drag = null;
  let notes = [
    'Retorno do cliente|<small>Há 20 min · Alex Reyes</small>O cliente aprovou a direção B. Refine os detalhes, prepare os arquivos finais e confirme a data de entrega até sexta-feira.',
    'Impressão da Lume|<small>Há 3 h · Ana Petit</small>Enviar as facas finais até terça ao meio-dia. Usar sangria de 3 mm em todos os painéis.',
    'Retrospectiva|<small>Ontem · Olivia Lane</small>Reunir a equipe para revisar as próximas entregas.',
  ];
  function calendar() {
    const c = by('calendario');
    if (!c) return;
    const y = date.getFullYear(),
      m = date.getMonth(),
      offset = (new Date(y, m, 1).getDay() + 6) % 7;
    $('h2', c).textContent = date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    $('[data-calendar]', c).innerHTML =
      button('‹', 'back').replace('<button', '<button aria-label="Mês anterior"') +
      button('›', 'forward').replace('<button', '<button aria-label="Próximo mês"') +
      '<div class="days">' +
      [...'STQQSSD'].map((d) => '<small>' + d + '</small>').join('') +
      items(42, (i) => {
        const d = new Date(y, m, i - offset + 1);
        return button(
          d.getDate(),
          'day' + (i - offset + 1),
          d.getMonth() !== m ? 'dim' : d.getDate() === date.getDate() ? 'chosen' : '',
        );
      }) +
      '</div>';
    const today = y === 2026 && m === 11 && date.getDate() === 16;
    $('.days .chosen', c)?.setAttribute('aria-current', 'date');
    $('[data-calendar]', c).nextElementSibling.textContent =
      'AGENDA · ' + (today ? 'HOJE' : date.toLocaleDateString('pt-BR'));
    $('[data-day]', c).textContent =
      reviews.get(date.toDateString()) || (today ? 'Revisão de direção criativa' : 'Agenda disponível');
    if (today && !reviews.has(date.toDateString()))
      $('[data-day]', c).insertAdjacentHTML('beforeend', '<small>15:00 – 16:00 · Alex, Olivia, Jon</small>');
  }
  function showNote() {
    if (!by('notas')) return;
    note = (note + notes.length) % (notes.length || 1);
    $('[data-note]').innerHTML = notes.length
      ? '<small>' +
        (note + 1) +
        ' / ' +
        notes.length +
        '</small><h3>' +
        notes[note].replace('|', '</h3><p>') +
        '</p>' +
        button('×  Dispensar', 'dismiss')
      : 'Sem notas';
  }
  const escapeHTML = (value) =>
    String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  const sum = (values) => values.reduce((total, value) => total + value, 0);
  const reviews = new Map();
  const bills = list('Lume Studio|Atelier|Nova Agency|Halden & Co').map((name, i) => ({
    name,
    id: 'INV-' + (1042 - i),
    amount: [12800, 48000, 9500, 21300][i],
    date: [30, 21, 15, 6][i] + ' out 2026',
    paid: i !== 1,
  }));
  function invoices() {
    if (!$('[data-bills]')) return;
    $('[data-bills]').innerHTML =
      '<small>Em aberto · ' +
      money(sum(bills.filter((x) => !x.paid).map((x) => x.amount))) +
      '</small>' +
      table(
        'Cliente|Fatura|Valor|Data|Estado|Ações',
        bills.map((x, i) => [
          '<span class="initial tone' + i + '">' + ['LS', 'AT', 'NA', 'HC'][i] + '</span>' + x.name,
          x.id,
          money(x.amount),
          x.date,
          '<span class="state tone' + (x.paid ? 0 : 1) + '">' + (x.paid ? 'Pago' : 'Pendente') + '</span>',
          button('···', 'bill-' + i).replace('<button', '<button aria-label="Ações de ' + x.id + '"'),
        ]),
      ) +
      button('Ver todas →', 'all-bills');
  }
  const topNames = list('Atelier|Lume|Nova|Halden|Forma|Kiln|Orbit|Sable|Mira|Vale|Ondo|Pique');
  const topDescriptions = list(
    'Direção de marca|Sistema de embalagens|Lançamento da campanha|Renovação do site|Sistema tipográfico|Fotos de produto|Interface do aplicativo|Estratégia|Editorial|Site institucional|Identidade|Kit social',
  );
  const archived = new Set();
  function topProjects() {
    if (!$('[data-top]')) return;
    const progress = [87, 54, 38, 12, 71, 93, 30, 41, 100, 63, 22, 100];
    const rows = topNames
      .map((x, i) => [
        x + '<small>' + topDescriptions[i] + '</small>',
        avatar(i) + avatar(i + 1) + ([0, 2].includes(i) ? avatar(i + 2) : ''),
        '<div class="progress-cell">' +
          bar(progress[i], [0, 1, 4, 5, 0, 3][i % 6]) +
          '<small>' +
          progress[i] +
          '%</small>' +
          '</div>',
        '<span class="state tone' +
          [0, 2, 3, 4, 0, 5][i % 6] +
          '">' +
          ['Em dia', 'Em revisão', 'Em risco', 'Início', 'Em dia', 'Entregue'][i % 6] +
          '</span>',
        button('···', 'project-' + i).replace('<button', '<button aria-label="Ações de ' + x + '"'),
      ])
      .filter((_, i) => !archived.has(i));
    const heading = 'Projeto|Equipe|Progresso|Estado|Ações';
    $('[data-top]').innerHTML =
      '<small>' +
      rows.length +
      ' projetos</small>' +
      button('Todos os projetos →', 'all-projects') +
      (rows.length > 6
        ? tabs(
            '1|2',
            [0, 6].map(
              (i) =>
                table(heading, rows.slice(i, i + 6)) +
                '<small>Exibindo ' +
                (i + 1) +
                '–' +
                Math.min(rows.length, i + 6) +
                ' de ' +
                rows.length +
                '</small>',
            ),
          )
        : table(heading, rows));
    const pages = $('[data-top] .segments');
    if (pages) {
      pages.insertAdjacentHTML(
        'afterbegin',
        button('‹', 'page-back').replace('<button', '<button aria-label="Página anterior"'),
      );
      pages.insertAdjacentHTML(
        'beforeend',
        button('›', 'page-next').replace('<button', '<button aria-label="Próxima página"'),
      );
      pages.firstElementChild.disabled = true;
    }
  }
  let target = 80000;
  function goal() {
    if (!$('[data-goal]')) return;
    const pct = Math.round((48250 / target) * 100);
    const scale = Math.max(100000, target * 1.25);
    $('[data-goal]').innerHTML =
      '<small>Outubro · dia 18 de 31</small>' +
      tabs(
        'Atual|Mês anterior|Lento',
        [83350, 82050, 69050].map(
          (v) =>
            `<div class=pace><div class=line><strong>${pct}%</strong><div class=grow>$48.250<small>de ${money(target)}</small></div>${pct >= 100 ? badge('Atingida') : pct >= 58 ? badge('No ritmo', 'warn') : badge('Abaixo do ritmo', 'bad')}</div>
 <div class=track><i style="width:${Math.min(100, (v / scale) * 100)}%;background:#90bcc566"></i><i style="width:${(48250 / scale) * 100}%;background:${color(0)}"></i></div>
 <div class=line><small>$0</small><small>${money(target / 2000)} mil</small><small>Meta ${money(target / 1000)} mil</small><small>${money(scale / 1000)} mil</small></div><p class=eyebrow>Se o ritmo for</p></div>` +
            stats(
              ['Previsão de fechamento', money(v) + ' · ' + Math.round((v / target) * 100) + '%'],
              [
                'Meta atingida em',
                target <= 48250
                  ? 'Já atingida'
                  : v >= target
                    ? Math.ceil((target * 31) / v) + ' out'
                    : 'Não neste mês',
              ],
            ),
        ),
      ) +
      ['1–7', '8–14', '15–21', '22–28', '29–31']
        .map((x, i) => row(x + ' out', '<span>' + money([19.8, 19.3, 17.2, 18.8, 8][i]) + ' mil</span>'))
        .join('');
  }
  function funnel(i) {
    const values = [
      [1240, 486, 212, 94],
      [420, 171, 76, 33],
      [4980, 1890, 830, 352],
    ][i];
    const rate = (k) =>
      ((values[k] * 100) / values[0]).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%';
    return (
      `<small>Do contato à venda · ${['últimos 90 dias', 'últimos 30 dias', 'ano atual'][i]}</small>${badge(rate(3) + ' de conversão', 'info')}<div class=flow>${list(
        'Contatos|Reuniões|Propostas|Ganhos',
      )
        .map(
          (name, k) =>
            `<div><span class=disc>${k + 1}</span><span>${name}</span><div>${bar((values[k] * 100) / values[0], k === 3 ? 3 : 0)}${k ? `<small class=bad>−${(values[k - 1] - values[k]).toLocaleString('pt-BR')} perdidos · ${['', 'sem resposta', 'orçamento', 'concorrência'][k]} · ${Math.round((values[k] * 100) / values[k - 1])}% avançam${i ? '' : ' (ref. ' + (k === 1 ? 35 : 40) + '%)'}</small>` : ''}</div><span>${values[k].toLocaleString('pt-BR')} <small>${rate(k)}</small></span></div>`,
        )
        .join('')}</div>` +
      stats(
        ['Etapa 4 · ganhos', values[3] + ' clientes'],
        ['Valor ganho', '$791 mil'],
        ['Ticket médio', '$8,42 mil'],
        ['Ciclo completo', '19 dias'],
      )
    );
  }
  function regionSummary(i) {
    const gap = growth[i] - targets[i];
    return (
      '<small class=eyebrow>Região fixada</small><h3>' +
      regions[i] +
      '</h3>' +
      stats(
        ['Receita', money(regionTotals[i]) + ' mil · ' + shares[i] + '% do total'],
        ['Crescimento', trend(growth[i]) + ' · ' + (gap > 0 ? '+' : '') + gap + ' pt vs meta'],
        ['Margem', [38, 37, 44, 34, 33][i] + '%'],
        [
          'Principal cliente',
          ['Northwind Group', 'Harbor & Co.', 'Bluepeak Labs', 'Vertex Retail', 'Oakline Studio'][i],
        ],
      )
    );
  }
  const companies = list(
    'Northwind Group|Bluepeak Labs|Harbor & Co.|Vertex Retail|Lumen Health|Oakline Studio',
  );
  const sectors = list('Tecnologia|Varejo|Finanças|Saúde|Logística|Imóveis|Mídia');
  const accounts = companies.map((name, i) => ({
    name,
    sector: sectors[[4, 0, 2, 1, 3, 5][i]],
    score: [92, 88, 74, 48, 85, 66][i],
    amount: [84200, 61750, 47300, 39900, 32600, 21480][i],
    action: [
      'Renovação · sex',
      'Enviar proposta',
      'Retorno · seg',
      'Escalar hoje',
      'Início · qua',
      'Coletar arquivos',
    ][i],
    last: ['há 2 h', 'hoje', 'ontem', 'há 9 dias', 'há 3 h', 'hoje'][i],
  }));
  function health(index = 0) {
    if (!$('[data-accounts]')) return;
    const groups = [
      accounts,
      accounts.filter((c) => c.score >= 80),
      accounts.filter((c) => c.score >= 60 && c.score < 80),
      accounts.filter((c) => c.score < 60),
    ];
    $('[data-accounts]').innerHTML =
      '<small>Saúde das contas · trimestre atual</small>' +
      tabs(
        list('Todos|Saudáveis|Atenção|Em risco')
          .map((x, i) => x + ' ' + groups[i].length)
          .join('|'),
        groups.map(
          (g) =>
            stats(
              [
                'Saúde média',
                Math.round(sum(accounts.map((x) => x.score)) / (accounts.length || 1)) + ' / 100',
              ],
              ['Em risco', accounts.filter((x) => x.score < 60).length + ' cliente'],
              ['Ações pendentes', accounts.filter((x) => !x.done).length],
              ['Receita', money(Math.round(sum(accounts.map((x) => x.amount)) / 1000)) + ' mil'],
            ) +
            table(
              'Cliente|Saúde ↕|Receita ↓|Próxima ação|Responsável|Ação',
              [...g]
                .sort((a, b) => (a[sortField] - b[sortField]) * direction)
                .map((c) => {
                  const i = companies.indexOf(c.name);
                  return [
                    `<div class=identity>${initials(c.name, i)}<div>${escapeHTML(c.name)}<small>${escapeHTML(c.sector)} · último contato ${c.last}</small></div></div>`,
                    '<div class=identity>' +
                      bar(c.score, c.score >= 80 ? 3 : c.score < 60 ? 4 : 2) +
                      '<small>' +
                      c.score +
                      '</small></div>',
                    money(c.amount) + '<small>' + trend([18, 24, 9, -4, 31, 12][i] || 0) + '</small>',
                    c.score < 60 ? badge(c.action, 'bad') : c.action,
                    avatar([0, 1, 2, 3, 0, 4][i] || 0),
                    button(c.done ? 'Feita' : 'Marcar como feita', 'finish-' + accounts.indexOf(c)),
                  ];
                }),
            ),
        ),
        index,
      );
    all('th button', $('[data-accounts]')).forEach((b) => {
      const key = [null, 'score', 'amount'][b.parentNode.cellIndex];
      if (!key) b.replaceWith(b.textContent === 'Ação' ? '' : b.textContent);
      else
        b.textContent =
          b.textContent.slice(0, -1) + (key === sortField ? (direction === 1 ? '↑' : '↓') : '↕');
    });
  }
  let sortField = 'amount',
    direction = -1;
  function initials(name, i) {
    return `<span class=disc style="background:${['#98dce7', '#c1eff9', '#e8ebef', '#a7aab7', '#c1eff9'][i] || '#98dce7'};color:#141c29">${
      i < 0
        ? '$'
        : escapeHTML(
            name
              .replace('& ', '')
              .split(' ')
              .slice(0, 2)
              .map((x) => x[0])
              .join('')
              .toUpperCase(),
          )
    }</span>`;
  }
  const payments = [
    [0, 12400, '10:24 · Transferência', 0],
    [4, 4850, '08:10 · Cartão ·· 4821', 0],
    [3, 7200, 'INV-1039 · Redesenho da loja · venc. 12 out', 0, true],
    [1, 9300, '17:42 · Transferência', 1],
    [2, 3600, '11:15 · Cartão ·· 1190', 1],
    [-1, -1180, '09:00 · Débito automático', 1],
    [5, 5200, '15:30 · Transferência', 3],
    [-2, -2400, '12:00 · Ilustração freelance', 3],
    [0, 8600, '10:05 · Transferência', 3],
  ];
  function paymentList() {
    if (!$('[data-payments]')) return;
    const net = (rows) => money(sum(rows.map((r) => (r[4] ? 0 : r[1]))));
    $('[data-payments]').innerHTML = tabs(
      '48h|7 dias',
      [2, 7].map((limit) => {
        const group = payments.filter((r) => r[3] < limit);
        return (
          `<small>Últim${limit === 2 ? 'as 48 horas' : 'os 7 dias'} · ${group.length} transações</small>${badge('Líquido +' + net(group))}` +
          tabs(
            'Todos|Pagos|Em atraso|Saídas',
            [0, 1, 2, 3].map(
              (k) =>
                [...new Set(group.map((r) => r[3]))]
                  .map((day) => {
                    const rows = group.filter(
                      (r) => r[3] === day && (!k || k === (r[4] ? 2 : r[1] < 0 ? 3 : 1)),
                    );
                    return rows.length
                      ? '<small class=eyebrow>' +
                          (['Hoje', 'Ontem'][day] || 'Nesta semana') +
                          ' · Líquido ' +
                          net(rows) +
                          '</small>' +
                          rows
                            .map(([i, v, m, d, late]) =>
                              row(
                                initials(companies[i] || '', i),
                                '<div class=grow>' +
                                  escapeHTML(
                                    companies[i] ||
                                      (i === -2 ? 'Pagamento a prestador' : 'Licenças de software'),
                                  ) +
                                  (i === 0 && !d ? ' ' + badge('Novo', 'info') : '') +
                                  '<small>' +
                                  m +
                                  '</small></div>',
                                late
                                  ? badge('Em atraso', 'bad')
                                  : v < 0
                                    ? badge('Débito', 'neutral')
                                    : badge('Pago'),
                                '<span class="' +
                                  (!late && v > 0 ? 'good' : '') +
                                  '">' +
                                  (late ? '' : v < 0 ? '−' : '+') +
                                  money(Math.abs(v)) +
                                  '</span>',
                              ),
                            )
                            .join('')
                      : '';
                  })
                  .join('') || 'Sem transações',
            ),
          )
        );
      }),
    );
  }
  const jobs = [
    ['Texto da página', 6],
    ['Integração da API', 8],
    ['Oficina', 4],
    ['Ícones', 5],
  ];
  let selectedJob = -1,
    assignments = jobs.map(() => -1);
  // The reference's automatic demo has a fixed booking total independent of the task estimates.
  let autoDemo = false;
  function loads() {
    return [92.5, 77.5, 65, 47.5, 30].map(
      (v, i) => v + sum(jobs.map((job, k) => (assignments[k] === i ? job[1] * 2.5 : 0))),
    );
  }
  function work() {
    if (!$('[data-work]')) return;
    const load = loads(),
      hours = autoDemo ? 151 : 125 + sum(jobs.map((job, i) => (assignments[i] < 0 ? 0 : job[1])));
    const count = assignments.filter((v) => v < 0).length;
    $('[data-work]').innerHTML =
      `<small>${hours} de 200 h reservadas</small><p class=eyebrow>Sem responsável · ${count} · ${!count ? 'Tudo atribuído' : selectedJob < 0 ? 'Escolha uma tarefa e depois uma pessoa' : 'Escolha uma pessoa'}</p><div class=jobs>` +
      jobs
        .map(([name, h], i) =>
          assignments[i] < 0
            ? button(escapeHTML(name) + ' · ' + h + 'h', 'job-' + i, i === selectedJob ? 'chosen' : '')
            : '',
        )
        .join('') +
      '</div><div class=staff>' +
      load
        .map((v, i) => {
          const full = v >= 90,
            busy = v >= 60;
          return `<button data-op="give-${i}" class="line"><span style="--status:${color(full ? 4 : busy ? 2 : 3)}">${avatar(i)}</span><span class=grow>${team[i].split(' ')[0]} <small>· ${['Designer líder', 'Gerente de projeto', 'Desenvolvedor', 'Estrategista', 'Redator'][i]}</small>${bar(v, full ? 4 : busy ? 2 : 3)}<small>${['Atualização da marca', 'Portal Northwind', 'Aplicativo Bluepeak', 'Estratégia Harbor', 'Campanha Lumen'][i]}${jobs.map(([name], j) => (assignments[j] === i ? ' · ' + escapeHTML(name) : '')).join('')}</small></span><span>${Math.round(v)}%<br>${badge(full ? 'Lotado' : Math.round((100 - v) * 0.4) + 'h livres', full ? 'bad' : busy ? 'warn' : 'good')}</span>${selectedJob < 0 ? '' : '<span class=solid>Atribuir</span>'}</button>`;
        })
        .join('') +
      `</div><div class=sales-foot><small>${dot(3)}Disponível　${dot(2)}Ocupado　${dot(4)}Lotado</small><small>${200 - hours}h de capacidade restante</small></div>`;
  }
  const cities = list('Nova York|Londres|Berlim|Dubai|Singapura|São Paulo');
  const cityCountries = [0, 1, 2, 4, 12, 5],
    areas = [0, 1, 1, 1, 3, 4, 2, 2, 0, 2, 4, 1, 2, 3];
  const atRisk = clients.slice(-4),
    riskNames = atRisk.map((c) => c.name);
  const territory = countries.map((country, i) => ({
    country,
    clients: [15, 8, 5, 4, 3, 3, 3, 2, 4, 2, 2, 3, 3, 2][i],
    revenue: [730, 384, 211, 176, 164, 97, 118, 104, 146, 49, 58, 122, 139, 71][i],
    growth: [20, 15, 31, 6, 41, 12, 11, 3, 9, 14, -4, 22, 27, -8][i],
  }));
  function geography(index = -1) {
    if (!by('mapa')) return;
    const metric = all('[data-op=metric]').indexOf($('[data-op=metric].chosen'));
    const key = ['revenue', 'clients', 'growth'][metric];
    const value = (c) =>
      [money(c.revenue) + ' mil', String(c.clients), (c.growth > 0 ? '+' : '') + c.growth + '%'][metric];
    const entry = territory[index];
    const title = entry?.country || 'Mundo';
    const label = ['Receita', 'Clientes', 'Crescimento'][metric];
    const total = entry
      ? value(entry)
      : [
          money(+(sum(territory.map((c) => c.revenue)) / 1000).toFixed(2)) + ' mi',
          sum(territory.map((c) => c.clients)),
          '+18%',
        ][metric];
    const sorted = [...territory].sort((a, b) => b[key] - a[key] || a.country.localeCompare(b.country, 'pt')),
      max = sorted[0][key];
    $('.map-info').innerHTML = `<small class=cap>${title} · ${label}</small><strong>${total}</strong>${
      entry
        ? button('Voltar ao mundo', 'world') +
          `<small>${entry.clients} clientes · ${money(entry.revenue)} mil · ${entry.growth}%</small>` +
          clients
            .filter((c) => c.country === title)
            .map((c) => `<small>${escapeHTML(c.name)} · ${money(c.revenue)} mil</small>`)
            .join('')
        : '<small>14 países</small>' +
          sorted
            .slice(0, 5)
            .map((c) =>
              button(
                `<span>${c.country}</span><b>${value(c)}</b>${bar((c[key] / max) * 100)}`,
                'land-' + territory.indexOf(c),
              ),
            )
            .join('')
    }`;
    $('[data-country]').innerHTML =
      `${['$0', '0', '−8%'][metric]} <i></i> ${value(sorted[0])}<span>◆　Sede do estúdio · Berlim</span>`;
    all('[data-land]').forEach((path) => {
      const i = Number(path.dataset.land);
      path.style.fill = `color-mix(in srgb,var(--sea) ${Math.max(5, (territory[i][key] / max) * 100)}%,var(--shallow))`;
      path.classList.toggle('pinned', i === index);
    });
    all('[data-op=country]').forEach((pin, k) => {
      const i = k % 14;
      pin.classList.toggle('chosen', i === index);
      pin.setAttribute('aria-label', pin.title + ' · ' + value(territory[i]));
    });
  }
  if (by('mapa')) {
    geography();
    const earth = $('.earth');
    const mapTip = document.createElement('div');
    mapTip.className = 'map-tooltip';
    mapTip.role = 'tooltip';
    mapTip.hidden = true;
    earth.after(mapTip);
    const pins = all('[data-op=country]', earth);
    const showCountry = (e) => {
      const pin = e.target.closest('[data-op=country],[data-land]');
      mapTip.hidden = !pin;
      if (!pin) return;
      const i = pin.hasAttribute('data-land') ? Number(pin.dataset.land) : pins.indexOf(pin) % 14;
      const c = territory[i];
      mapTip.innerHTML =
        '<b>' +
        c.country +
        '</b>' +
        row('Receita', '<b>' + money(c.revenue) + ' mil</b>') +
        row('Clientes', '<b>' + c.clients + '</b>') +
        row('Crescimento', '<b>' + c.growth + '%</b>');
      const area = earth.parentElement.getBoundingClientRect(),
        r = pin.getBoundingClientRect();
      const x = (e.clientX || r.left) - area.left,
        y = (e.clientY || r.top) - area.top;
      mapTip.style.left =
        Math.max(3, x + mapTip.offsetWidth + 16 > area.width ? x - mapTip.offsetWidth - 12 : x + 12) + 'px';
      mapTip.style.top = Math.max(0, Math.min(y - 30, area.height - mapTip.offsetHeight)) + 'px';
    };
    earth.onpointermove = earth.onfocusin = showCountry;
    earth.onpointerleave = earth.onfocusout = earth.onclick = () => (mapTip.hidden = true);

    for (const [i, b] of all('.zoom button').entries())
      b.setAttribute('aria-label', ['Ampliar', 'Reduzir', 'Restaurar mapa', 'Tela cheia'][i]);

    // The standalone renderer embeds the same local map as a data URL.
    const url = getComputedStyle(earth).backgroundImage.slice(5, -2);
    if (url)
      fetch(url)
        .then((r) => r.text())
        .then((raw) => {
          const source = new DOMParser().parseFromString(raw, 'image/svg+xml');
          const overlay = $('.routes').cloneNode(false);
          overlay.setAttribute('class', 'countries');
          for (const land of source.querySelectorAll('[data-land]')) {
            const path = document.createElementNS(overlay.namespaceURI, 'path');
            path.setAttribute('d', land.getAttribute('d'));
            path.dataset.land = land.dataset.land;

            path.onclick = () => all('[data-op=country]')[Number(path.dataset.land)].click();
            overlay.append(path);
          }
          earth.prepend(overlay);
          geography(all('[data-op=country]').indexOf($('[data-op=country].chosen')));
        })
        .catch(() => earth.classList.add('pins-only'));
  }
  const selectedClients = new Set();
  function retention() {
    const risk = atRisk.filter((c) => !c.result);
    if ($('[data-risk]'))
      $('[data-risk]').innerHTML =
        badge(risk.length + ' sem contato', 'bad') +
        `<div class=exposure><small>Receita em risco</small><strong>${money(sum(risk.map((c) => c.revenue)))} mil</strong><small>de $155 mil</small></div>` +
        bar(sum(risk.map((c) => c.revenue)) / 1.55, 4) +
        '<small>Registre o contato para retirar a receita da zona de risco.</small>' +
        risk
          .map((c) =>
            row(
              riskInitial(atRisk.indexOf(c)),
              '<div class="grow">' +
                c.name +
                '<small>' +
                c.city +
                ' · ' +
                team[c.manager] +
                ' · ' +
                c.days +
                ' dias · último contato por ' +
                ['e-mail', 'chamada', 'revisão', 'fatura'][atRisk.indexOf(c)] +
                ' · ' +
                money(c.revenue) +
                ' mil/ano</small></div>',
              button('Contatar ⌄', 'risk-' + atRisk.indexOf(c)),
            ),
          )
          .join('') +
        (risk.length ? '' : 'Todos os contatos registrados.');
    const r = by('retencao');
    if (r) {
      $('strong', r).nextElementSibling.textContent =
        '3 pontos abaixo da meta · ' + risk.length + ' em risco';
      $('.risk-links', r).innerHTML =
        risk.map((c) => riskInitial(atRisk.indexOf(c))).join('') + button('Contatar todos', 'all-risk');
      $('[data-op=all-risk]', r).disabled = !risk.length;
    }
  }
  function checkin(c, result) {
    c.result = result;
    if (result !== 'Adiado por 7 dias') {
      c.status = 'Ativo';
      c.days = 0;
    }
    retention();
    directory();
  }
  const participants = list('Nova|Lume|Kiln|Ferro|Brisa|Tessel|Ondo|Pique');
  const zones = list(
    'America/New_York|Europe/London|America/Los_Angeles|America/Sao_Paulo|Asia/Dubai|Asia/Singapore|Asia/Tokyo|Australia/Sydney',
  );
  const local = (zone, when = new Date()) =>
    new Intl.DateTimeFormat('pt-BR', { timeZone: zone, hour: '2-digit', minute: '2-digit' }).format(when);
  function berlin(day, time) {
    const utc = new Date('2026-10-' + day + 'T' + time + ':00Z');
    return new Date(+utc - 7200000);
  }
  function localTimes(names, time, day) {
    return names
      .map((name) => {
        const index = participants.indexOf(name);
        return (
          ['NYC', 'LON', 'SFO', 'SAO', 'DXB', 'SIN', 'TYO', 'SYD'][index] +
          ' ' +
          local(zones[index], berlin(day, time))
        );
      })
      .join(' · ');
  }
  const calls = [
    [[0], 'Revisão da campanha', '15:30', 60, 18],
    [[1], 'Aprovação da impressão', '11:00', 60, 19],
    [[5], 'Início do projeto', '10:00', 30, 21],
    [[2, 0], 'Balanço da sessão', '17:00', 60, 21],
  ].map(([ids, topic, time, duration, day]) => ({
    people: ids.map((i) => participants[i]),
    topic,
    time,
    duration,
    day,
  }));
  function upcoming() {
    if (!$('[data-calls]')) return;
    calls.sort((a, b) => a.day - b.day || a.time.localeCompare(b.time));
    $('[data-next]').textContent =
      'Próxima · ' + calls[0].people.join(' + ') + ' às ' + calls[0].time + ' · Horário de Berlim';
    $('[data-calls]').innerHTML =
      badge(calls.length + ' agendadas', 'info') +
      calls
        .map(
          (c, i) =>
            (calls[i - 1]?.day === c.day
              ? ''
              : '<h3>' + ({ 18: 'Hoje', 19: 'Amanhã' }[c.day] || 'Qua, ' + c.day) + '</h3>') +
            row(
              '<span>' + c.time + '<small>' + (c.duration === 60 ? '1 h' : '30 min') + '</small></span>',
              '<div class="grow">' +
                c.people.join(' + ') +
                ' · ' +
                escapeHTML(c.topic) +
                '<small>' +
                localTimes(c.people, c.time, c.day) +
                '</small></div>',
              button(c.reminder ? 'Programado' : i ? 'Lembrar' : 'Entrar', 'call-' + i, i ? '' : 'solid'),
            ),
        )
        .join('');
  }
  function planner() {
    if (!$('[data-zone]')) return;
    const length = $('[data-op=duration].chosen').textContent === '1 hora' ? 60 : 30;
    const people = all('[data-op=city].chosen').map((b) => b.firstChild.textContent);
    const hours = Array.from({ length: 15 }, (_, i) => i + 6);
    const clock = (h) => String(h).padStart(2, '0') + ':00';
    const overlap = (h) =>
      people.reduce(
        (cost, name) => {
          const hour = Number(local(zones[participants.indexOf(name)], berlin(18, clock(h))).slice(0, 2));
          return cost + Math.max(0, 9 - hour, hour + length / 60 - 18) ** 2;
        },
        Math.max(0, 9 - h, h + length / 60 - 18) ** 2,
      );
    const costs = hours.map(overlap);
    const best = hours
      .sort((a, b) => costs[a - 6] - costs[b - 6] || a - b)
      .slice(0, 3)
      .sort((a, b) => a - b);
    all('[data-op=slot]').forEach(
      (b, i) =>
        (b.textContent =
          clock(best[i]) + '–' + (length === 60 ? clock(best[i] + 1) : clock(best[i]).replace(':00', ':30'))),
    );
    all('[data-op=city]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.classList.contains('chosen'))),
    );
    const time = $('[data-op=slot].chosen').textContent.slice(0, 5);
    $('[data-now]').textContent = 'Selecione um ou mais clientes · Berlim agora ' + local('Europe/Berlin');
    $('[data-zone]').textContent = people.length
      ? people
          .map((name) => {
            const i = participants.indexOf(name);
            return (
              all('[data-op=city]')[i].lastElementChild.textContent.split(' · ')[0] +
              ' ' +
              local(zones[i], berlin(18, time))
            );
          })
          .join(' · ')
      : 'Selecione um cliente';
    all('[data-op=city]').forEach(
      (b, i) =>
        (b.lastElementChild.textContent =
          b.lastElementChild.textContent.split(' · ')[0] + ' · ' + local(zones[i])),
    );
    $('[data-op=new]', by('agenda')).disabled = !people.length;
  }
  if (by('agenda')) {
    const timer = setInterval(() => {
      if (root.isConnected) planner();
      else clearInterval(timer);
    }, 30000);
  }
  const categories = list('Clientes|Propostas|Interno|Administração');
  const logged = [
    [162, 18, 22, 14],
    [684, 72, 96, 58],
  ];
  function hours() {
    const host = $('[data-hours]');
    if (!host) return;
    const active = $('.chosen', host)?.textContent === 'Mês' ? 1 : 0;
    host.innerHTML = tabs(
      'Esta semana|Mês',
      logged.map((values) => {
        const total = sum(values),
          pct = values.map((v) => Math.round((100 * v) / total));
        return (
          '<small>' +
          total +
          ' h registradas por 6 pessoas</small>' +
          plot({
            donut: true,
            names: categories,
            values: [...values],
            center: { label: 'Faturável', value: pct[0] + '%', unit: 'h' },
            height: 200,
          }) +
          categories
            .map((c, i) =>
              row(
                dot(i),
                '<div class=grow>' + c + '<small>' + (i ? 'Não faturável' : 'Faturável') + '</small></div>',
                values[i] + 'h',
                '<small>' + pct[i] + '%</small>',
              ),
            )
            .join('') +
          '<div class=goal-label>Meta faturável de 75%<span>' +
          pct[0] +
          '%</span></div>' +
          bar(pct[0], pct[0] >= 75 ? 3 : 2)
        );
      }),
      active,
    );
  }
  const days = list('Segunda|Terça|Quarta|Quinta|Sexta');
  const deadlines = [
    [0, 'Nova', 'Revisão do visual', 'Cliente'],
    [1, 'Lume', 'Aprovação de impressão', 'Produção'],
    [2, 'Forma', 'Amostra tipográfica', 'Marca'],
    [3, 'Orbit', 'Demonstração', 'Digital'],
    [3, 'Tessel', 'Início do projeto', 'Marca'],
    [4, 'Atelier', 'Arquivos finais', 'Marca'],
  ];
  function renderDeadlines() {
    if (!$('[data-deadlines]')) return;
    deadlines.sort((a, b) => a[0] - b[0]);
    $('[data-deadlines]').innerHTML = deadlines
      .map(([d, c, t, k, checked], i) =>
        row(
          `<span class=day-num><small>${days[d].slice(0, 3)}</small>${12 + d}</span><label class=grow><input type=checkbox ${checked ? 'checked' : ''}><span>${escapeHTML(c)} · ${escapeHTML(t)}</span></label>`,
          badge(k, ['warn', 'info', 'info', 'purple', 'neutral', 'good'][i] || 'info'),
        ),
      )
      .join('');
    countDeadlines();
  }
  function countDeadlines() {
    const boxes = all('[data-deadlines] input');
    boxes.forEach((box, i) => (deadlines[i][4] = box.checked));
    $('[data-count]').textContent =
      boxes.filter((x) => x.checked).length + ' de ' + boxes.length + ' concluídos';
  }
  let balanceTimer;
  function heat() {
    if (!$('[data-heat]')) return;
    const matrix = [
      [78, 92, 104, 96, 88, 70, 64, 50],
      [70, 74, 80, 86, 90, 84, 72, 60],
      [96, 110, 118, 102, 94, 80, 72, 66],
      [60, 72, 88, 94, 100, 92, 76, 58],
      [84, 90, 86, 98, 108, 96, 82, 70],
      [40, 52, 70, 92, 88, 64, 48, 40],
    ];
    const chip = (text, v) => badge(text, v > 100 ? 'bad' : v > 85 ? 'warn' : v >= 60 ? 'info' : 'neutral');
    const people = [1, 0, 4, 5, 2, 3];
    const roles = list(
      'Designer de marca|Gerente do estúdio|Líder digital|Designer de marca|Desenvolvedor|Produtora',
    );
    const rows = matrix.map((values, i) => [
      `<div class=identity>${avatar(people[i])}<div>${team[people[i]]}<small>${roles[i]}</small></div></div>`,
      ...values.map((v) => chip(v + '%', v)),
    ]);
    rows.push([
      'Média da equipe',
      ...matrix[0].map((_, j) => {
        const v = Math.round(sum(matrix.map((r) => r[j])) / 6);
        return chip(v + '%', v);
      }),
    ]);
    $('[data-heat]').innerHTML =
      '<div class=heat-key>' +
      chip('&lt;60', 50) +
      chip('60–85', 70) +
      chip('85–100', 95) +
      chip('Acima', 101) +
      '</div>' +
      table('Pessoa|S40|S41|S42|S43|S44|S45|S46|S47', rows) +
      '<div class=heat-note>⚠ Esta semana (S42) · Alex e Jon acima da capacidade</div>';
  }
  function margins() {
    const s = by('margem');
    if (!s) return;
    const k = $('select', s).selectedIndex;
    const margin = (x) => Math.round((100 * (x[1] - x[3])) / x[1]);
    const total = [1, 2, 3].map((i) => sum(projects.map((x) => x[i])));
    $('[data-totals]').innerHTML = stats(
      ['Orçamento total', money(total[0]) + ' mil'],
      ['Gasto até agora', money(total[1]) + ' mil'],
      ['Previsão', money(total[2]) + ' mil'],
      ['Margem média', Math.round((100 * (total[0] - total[2])) / total[0]) + '%'],
    );
    const rows = projects
      .filter((x) => !$('input', s).checked || margin(x) < 0)
      .sort((a, b) => (k === 2 ? b[1] - a[1] : k ? b[3] - b[1] - a[3] + a[1] : margin(a) - margin(b)));
    $('[data-margin]').innerHTML = table(
      'Projeto|Orçamento|Gasto · Previsão|Previsão|Margem',
      rows.map((x) => {
        const i = tasks.findIndex((t) => t.name === x[0]);
        const job = jobsTimeline[i];
        const info = x[5]
          ? x[5] + ' · Agendado'
          : job
            ? ['', 'Marca', 'Digital', 'Produção'][job[1]] + ' · ' + job[4]
            : 'Marca · Entregue';
        const scale = Math.max(x[1], x[3]);
        const pct = margin(x);
        return [
          x[0] + ' — ' + (x[4] || tasks[i]?.project || '') + '<small>' + info + '</small>',
          money(x[1]) + ' mil',
          `<div class=track><i style="width:${(100 * x[2]) / scale}%;background:${color(0)}"></i><i style="width:${(100 * (x[3] - x[2])) / scale}%;background:${pct < 0 ? color(4) : '#bfd4db'}"></i></div><small>${money(x[2])} mil gastos</small>`,
          money(x[3]) + ' mil',
          badge((pct > 0 ? '+' : '') + pct + '%', pct < 0 ? 'bad' : 'good'),
        ];
      }),
    );
  }
  function edit(title, fields, save, description = '') {
    open(
      title,
      '<small>' +
        description +
        '</small>' +
        fields
          .map(([label, type, initial]) => {
            const control = Array.isArray(type)
              ? '<select required>' +
                type
                  .map(
                    (v) => '<option ' + (v === initial ? 'selected' : '') + '>' + escapeHTML(v) + '</option>',
                  )
                  .join('') +
                '</select>'
              : '<input required maxlength="80" type="' +
                (type || 'text') +
                '" ' +
                (type === 'number' ? 'min="0.01" max="1000000000" step="0.01"' : '') +
                ' value="' +
                escapeHTML(initial ?? '') +
                '">';
            return '<label>' + label + control + '</label>';
          })
          .join('') +
        '<button value="cancel" formnovalidate>Cancelar</button> <button class="solid" value="save">Salvar</button>',
    );
    dialog.onclose = () => {
      dialog.onclose = null;
      if (dialog.returnValue !== 'save') return;
      const values = all('input,select', modal).map((x) =>
        x.type === 'number' ? x.valueAsNumber : x.value.trim(),
      );
      save(...values);
      drawCharts();
    };
  }
  function addRecord(text, source) {
    if (view === 1) {
      edit(
        'Agendar revisão',
        [
          ['Assunto', 'text', 'Direção criativa'],
          ['Data', 'date', date.toLocaleDateString('sv-SE')],
          ['Hora', 'time', '15:00'],
        ],
        (title, day, time) => {
          date = new Date(day + 'T12:00:00');
          reviews.set(date.toDateString(), ' · ' + title + ' às ' + time);
          calendar();
        },
      );
      return;
    }
    if (text === 'Nova tarefa')
      edit(
        text,
        [['Tarefa'], ['Horas', 'number', 4]],
        (name, h) => {
          autoDemo = false;
          jobs.push([name, h]);
          assignments.push(-1);
          selectedJob = jobs.length - 1;
          work();
        },
        'A tarefa entra na fila sem responsável.',
      );
    if (text === 'Novo cliente' && view === 2)
      edit(
        text,
        [['Empresa'], ['Setor', sectors], ['Receita do trimestre ($)', 'number']],
        (name, sector, amount) => {
          accounts.unshift({ name, sector, amount, score: 80, action: 'Integração', last: 'hoje' });
          companies.push(name);
          health();
        },
        'A empresa aparece nos principais clientes.',
      );
    if (text === 'Registrar pagamento')
      edit(
        text,
        [
          ['Cliente', companies],
          ['Valor ($)', 'number'],
          ['Método', ['Transferência', 'Cartão', 'Débito automático']],
        ],
        (name, value, method) => {
          payments.unshift([companies.indexOf(name), value, local('Europe/Berlin') + ' · ' + method, 0]);
          paymentList();
        },
        'O pagamento entra no saldo de hoje.',
      );
    if (text === 'Novo cliente' && view === 3)
      edit(
        text,
        [
          ['Empresa'],
          ['Setor', industry],
          ['Cidade', cities],
          ['Gerente', team],
          ['Receita anual ($ mil)', 'number'],
        ],
        (name, sector, city, manager, revenue) => {
          clients.unshift({
            name,
            sector,
            city,
            country: countries[cityCountries[cities.indexOf(city)]],
            manager: team.indexOf(manager),
            revenue,
            days: 0,
            status: 'Integração',
          });
          const t = territory[cityCountries[cities.indexOf(city)]];
          t.clients++;
          t.revenue += revenue;
          if (by('clientes')) $('strong', by('clientes')).textContent = sum(territory.map((c) => c.clients));
          geography();
          clearFilters();
          directory();
        },
        'O cliente entra no diretório em integração.',
      );
    if (text === 'Agendar chamada') {
      const group =
        source === by('agenda') ? all('[data-op=city].chosen').map((x) => x.firstChild.textContent) : [];
      const choice = group.join(' + ');
      edit(
        text,
        [
          ['Cliente', choice ? [...new Set([choice, ...participants])] : participants],
          ['Assunto'],
          ['Horário em Berlim', 'time', $('[data-op=slot].chosen')?.textContent.slice(0, 5) || '15:00'],
          ['Duração', ['30 min', '1 hora'], $('[data-op=duration].chosen')?.textContent],
        ],
        (who, topic, time, length) => {
          calls.push({
            people: who.split(' + '),
            topic,
            time,
            duration: length === '1 hora' ? 60 : 30,
            day: 18,
          });
          upcoming();
          if (source) say(source, 'Chamada agendada · ' + time);
        },
        'A chamada aparece nas próximas chamadas.',
      );
    }
    if (text === 'Registrar contato')
      edit(
        text,
        [
          ['Cliente', riskNames],
          ['Resultado', ['E-mail enviado', 'Chamada agendada', 'Adiado por 7 dias']],
        ],
        (name, result) =>
          checkin(
            atRisk.find((c) => c.name === name),
            result,
          ),
      );
    if (text === 'Novo projeto') {
      const kinds = ['Marca', 'Digital', 'Produção'],
        starts = ['19 out', '26 out', '2 nov'],
        lengths = Array.from({ length: 6 }, (_, i) => i + 1 + ' sem.');
      edit(
        text,
        [
          ['Cliente'],
          ['Projeto'],
          ['Equipe', kinds],
          ['Início', starts],
          ['Duração', lengths],
          ['Orçamento ($ mil)', 'number'],
        ],
        (client, project, kind, day, duration, budget) => {
          const start = 21 + 7 * starts.indexOf(day),
            end = start + 7 * (1 + lengths.indexOf(duration));
          const name = escapeHTML(client),
            description = escapeHTML(project);
          jobsTimeline.push([description, kinds.indexOf(kind) + 1, start, end, 'Agendado', 0, 2, name]);
          tasks.push({ name: client, stage: 0, project: description, due: dateLabel(end) });
          projects.push([name, budget, 0, budget, description, kind]);
          all('.pane', by('cronograma')).forEach((pane, i) => (pane.innerHTML = timeline(i)));
          $('[data-op=tab]', by('cronograma')).click();
          $('strong', by('quantidade')).textContent = jobsTimeline.length + 4;
          $('input', by('margem')).checked = false;
          board();
          margins();
        },
        'O projeto aparece no cronograma, na etapa de escopo e na rentabilidade.',
      );
    }
    if (text === 'Registrar horas')
      edit(
        text,
        [
          ['Categoria', categories],
          ['Horas', 'number'],
        ],
        (category, h) => {
          logged.forEach((values) => (values[categories.indexOf(category)] += h));
          hours();
        },
        'As horas entram na semana e no mês.',
      );
    if (text === 'Adicionar prazo')
      edit(
        text,
        [['Dia', days], ['Cliente', [...new Set(tasks.map((t) => t.name))]], ['Tarefa']],
        (day, client, task) => {
          deadlines.push([days.indexOf(day), client, task, 'Projeto']);
          renderDeadlines();
        },
        'O prazo será incluído na semana de 12 a 16 de outubro.',
      );
  }
  function clearFilters(country = '') {
    const host = by('diretorio');
    if (!host) return;
    $('select', host).value = country;
    $('[data-area]', host).value = '';
    $('input[type=search]', host).value = '';
    all('[data-op=status]', host).forEach((b, i) => b.classList.toggle('chosen', !i));
    page = 0;
  }
  function listDialog(title, lines) {
    open(title, lines.map((x) => '<p>' + escapeHTML(x) + '</p>').join(''));
  }
  function actionsDialog(title, options) {
    open(title, options.map(([label], i) => button(label, 'option' + i)).join(''));
    all('button', modal).forEach(
      (btn, i) =>
        (btn.onclick = () => {
          dialog.close();
          options[i][1]();
        }),
    );
  }
  const billText = (x) => [x.id, x.name, money(x.amount), x.date, x.paid ? 'Pago' : 'Pendente'].join(' · ');

  const owners = [[1, 0], [3, 0], [4, 2], [2, 0], [1], [2, 4, 1], [3], [0, 5], [3, 0], [1]];
  function board() {
    if (!$('.board')) return;
    $('[data-pipeline]').textContent =
      tasks.length + ' projetos · ' + tasks.filter((t) => t.stage !== 4).length + ' em andamento';
    $('.board').innerHTML = columns
      .map(
        (name, i) =>
          `<div data-column="${i}"><small>${name}<span>${tasks.filter((t) => t.stage === i).length}</span></small>` +
          tasks
            .map((t, j) =>
              t.stage === i
                ? `<article draggable="true" data-task="${j}"><b></b> ${t.name === 'Nova' && i !== 4 ? badge('Em risco', 'bad') : ''}<p>${t.project}</p><div>${(owners[j] || [0]).map(avatar).join('')}<small>${i === 4 ? badge('Concluído') : t.due === 'Concluído' ? 'Sem data' : t.due}</small></div><select aria-label="Etapa do projeto">${columns.map((x, k) => '<option ' + (i === k ? 'selected' : '') + '>' + x + '</option>').join('')}</select></article>`
                : '',
            )
            .join('') +
          '</div>',
      )
      .join('');
    all('[data-task]').forEach((a) => ($('b', a).textContent = tasks[a.dataset.task].name));
  }
  root.ondragstart = (e) => {
    drag = e.target.closest('[data-task]')?.dataset.task;
    if (drag) e.dataTransfer.setData('text/plain', drag);
  };
  root.ondragover = (e) => {
    if (e.target.closest('[data-column]')) e.preventDefault();
  };
  root.ondrop = (e) => {
    e.preventDefault();
    const col = e.target.closest('[data-column]');
    if (col && tasks[drag]) {
      tasks[drag].stage = +col.dataset.column;
      board();
    }
    drag = null;
  };

  let order = 'revenue',
    ascending = false;
  function directory() {
    const s = by('diretorio');
    if (!s) return;
    const states = list('Todos|Ativo|Integração|Em risco');
    const buttons = all('[data-op=status]', s);
    const state = states[buttons.indexOf($('.chosen[data-op=status]', s))];
    buttons.forEach(
      (b, i) =>
        (b.textContent = states[i] + ' ' + clients.filter((c) => !i || c.status === states[i]).length),
    );
    const area = $('[data-area]', s).value;
    $('[data-summary]', s).textContent =
      clients.length +
      ' clientes · ordenados por ' +
      { name: 'cliente', manager: 'gerente', status: 'situação', days: 'último contato', revenue: 'receita' }[
        order
      ];
    const country = $('select', s).value,
      query = $('input[type=search]', s).value.toLowerCase();
    const matches = clients.filter(
      (c) =>
        (!area || regions[areas[countries.indexOf(c.country)]] === area) &&
        (!country || c.country === country) &&
        (state === 'Todos' || c.status === state) &&
        [c.name, c.sector, c.city].join(' ').toLowerCase().includes(query),
    );
    const val = (c) => (order === 'manager' ? team[c.manager] : c[order]);
    matches.sort(
      (a, b) => String(val(a)).localeCompare(String(val(b)), 'pt', { numeric: true }) * (ascending ? 1 : -1),
    );
    page = Math.min(page, Math.max(0, Math.ceil(matches.length / 8) - 1));
    const rows = matches.slice(page * 8, page * 8 + 8);
    const keys = list('name|manager|status|days|revenue');
    $('select', s).hidden = !country;
    $('[data-op=batch]', s).hidden = !selectedClients.size;
    $('[data-directory]').innerHTML =
      `<div class=sheet><table><thead><tr><th><input type=checkbox data-every aria-label="Selecionar página" ${rows.length && rows.every((c) => selectedClients.has(c)) ? 'checked' : ''}></th>${list(
        'Cliente|Gerente|Situação|Último contato|Receita',
      )
        .map(
          (v, i) =>
            '<th>' +
            button(v + (order === keys[i] ? (ascending ? ' ↑' : ' ↓') : ' ↕'), 'dir-' + keys[i]) +
            '</th>',
        )
        .join(
          '',
        )}</tr></thead><tbody>${rows.map((c, i) => `<tr><td><input type=checkbox aria-label="Selecionar ${escapeHTML(c.name)}" data-client="${clients.indexOf(c)}" ${selectedClients.has(c) ? 'checked' : ''}></td><td><div class=identity>${initials(c.name[0], i % 4)}<div>${escapeHTML(c.name)}<small>${c.sector} · ${c.city} · ${codes[countries.indexOf(c.country)]}</small></div></div></td><td>${avatar(c.manager)} ${team[c.manager]}</td><td>${badge(c.status, c.status === 'Ativo' ? 'good' : c.status === 'Em risco' ? 'bad' : 'info')}</td><td>${c.days === 1 ? 'Ontem' : c.days ? 'Há ' + c.days + ' dias' : 'Hoje'}</td><td>${money(c.revenue)} mil</td></tr>`).join('')}</tbody></table></div><div class=pages><small>${matches.length ? 'Exibindo ' + (page * 8 + 1) + '–' + (page * 8 + rows.length) + ' de ' + matches.length : 'Nenhum cliente encontrado'}</small>${items(Math.ceil(matches.length / 8), (i) => button(i + 1, 'page' + i, page === i ? 'chosen' : ''))}</div>`;
  }
  invoices();
  topProjects();
  goal();
  health();
  paymentList();
  retention();
  upcoming();
  hours();
  renderDeadlines();
  calendar();
  showNote();
  work();
  heat();
  board();
  margins();
  directory();
  planner();
  root.oninput = (e) => {
    if (e.target.matches('input[type=search]')) {
      page = 0;
      directory();
    }
  };
  root.onchange = (e) => {
    const el = e.target,
      s = el.closest('section');
    if (el.dataset.group)
      all('section')
        .filter((c) => c.dataset.bucket === el.dataset.group)
        .forEach((c) => (c.hidden = !el.checked));
    if (!s) return;

    if (el.closest('[data-task]')) {
      tasks[el.closest('[data-task]').dataset.task].stage = el.selectedIndex;
      board();
    }
    if (s === by('margem')) margins();
    if (s === by('diretorio') && el.tagName === 'SELECT') {
      if (!el.hasAttribute('data-area')) geography(countries.indexOf(el.value));

      page = 0;
      directory();
    }
    if (el.hasAttribute('data-every')) {
      for (const box of all('[data-client]', s)) {
        const c = clients[box.dataset.client];
        if (el.checked) selectedClients.add(c);
        else selectedClients.delete(c);
      }
      directory();
    }
    if (el.hasAttribute('data-client')) {
      const client = clients[el.dataset.client];
      if (el.checked) selectedClients.add(client);
      else selectedClients.delete(client);
      $('[data-op=batch]', s).hidden = !selectedClients.size;
      $('[data-every]', s).checked = all('[data-client]', s).every((x) => x.checked);
    }
    if (s === by('prazos')) countDeadlines();
  };
  function zoom(delta) {
    scale = delta ? Math.max(1, Math.min(3, scale + delta)) : 1;
    $('[data-scale]').textContent = scale * 100 + '%';
    all('[data-op=zoom]')[0].disabled = scale === 3;
    all('[data-op=zoom]')[1].disabled = scale === 1;
    $('.earth').style.transform = 'scale(' + scale + ')';
    $('.earth').style.transformOrigin = delta ? $('.earth').style.transformOrigin : 'center';
  }
  if ($('.geo')) zoom(0);
  if ($('.geo'))
    $('.geo').onwheel = (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      zoom(e.deltaY > 0 ? -0.25 : 0.25);
    };
  drawCharts();
  const themeNode = root.closest('[data-bs-theme]');
  if (themeNode)
    new MutationObserver(() => drawCharts(true)).observe(themeNode, {
      attributes: true,
      attributeFilter: ['data-bs-theme'],
    });
  root.addEventListener('click', () => requestAnimationFrame(() => drawCharts()));
  root.addEventListener('change', () => requestAnimationFrame(() => drawCharts()));
  root.addEventListener(
    'toggle',
    (e) => {
      if (e.target.matches('.tools details[open]'))
        all('.tools details').forEach((d) => {
          if (d !== e.target) d.open = false;
        });
    },
    true,
  );
  root.onpointermove = (event) => {
    const lane = event.target.closest('.lane button');
    if (!lane) return;
    const tip = $('[role=tooltip]', lane);
    const rect = lane.getBoundingClientRect();
    const bounds = lane.closest('.schedule').getBoundingClientRect();
    const x =
      event.clientX + tip.offsetWidth + 20 < bounds.right
        ? event.clientX + 12
        : event.clientX - tip.offsetWidth - 12;
    tip.style.left = x - rect.left + 'px';
    tip.style.transform = 'translateY(-50%)';
  };
  root.onclick = (e) => {
    if (!e.target.closest('.tools')) all('.tools details').forEach((d) => (d.open = false));
    const b =
      e.target.closest('button[data-op]') || e.target.closest('[data-place]')?.querySelector('button');
    if (!b) return;
    anchor = b;
    const op = b.dataset.op,
      s = b.closest('section'),
      text = b.textContent;
    const select = () => {
      all('[data-op="' + op + '"]', s).forEach((x) => x.classList.toggle('chosen', x === b));
    };
    if (view === 1) {
      if (op === 'goto-files') by('aprovacoes')?.scrollIntoView({ behavior: 'smooth' });
      if (op === 'page-back' || op === 'page-next')
        all('[data-op=tab]', b.parentNode)[op === 'page-next' ? 1 : 0].click();
      const destination = {
        launch: 'relatorios/comercio/grade-de-projetos',
        budget: 'paginas/faturas/lista',
        new: 'aplicacoes/agenda',
        files: 'aplicacoes/arquivos',
        contact: 'aplicacoes/conversas',
        'all-bills': 'paginas/faturas/lista',
        'all-projects': 'relatorios/comercio/grade-de-projetos',
        detail: s === by('atividade') ? 'aplicacoes/conversas' : null,
      }[op];
      if (portal && destination) {
        location.assign('/catalogo/' + destination);
        return;
      }
      if (!portal && ['launch', 'budget'].includes(op))
        listDialog(op === 'launch' ? 'Projeto atual' : 'Orçamento da campanha', [
          op === 'launch' ? 'Lançamento de produto · 87%' : '$48 mil · 64% usado',
        ]);
    }
    if (op === 'tab') {
      const buttons = all('[data-op=tab]', b.parentNode),
        idx = buttons.indexOf(b);
      buttons.forEach((x) => x.classList.toggle('chosen', x === b));
      if (s === by('projetos') && view === 1) {
        b.parentNode.firstElementChild.disabled = idx === 0;
        b.parentNode.lastElementChild.disabled = idx === 1;
      }
      all(':scope > .pane', b.parentNode.parentNode).forEach((p, i) => (p.hidden = i !== idx));
    }
    if (op.startsWith('series-')) {
      const chart = activeCharts.get($('.plot', b.closest('.pane')));
      chart?.toggleSeries(b.textContent);
      b.setAttribute('aria-pressed', String(!b.classList.toggle('muted-series')));
    }
    if (op === 'payments-all')
      listDialog(
        'Todos os pagamentos',
        payments.map(
          ([i, v, m]) =>
            (companies[i] || (i === -2 ? 'Prestador' : 'Licenças')) + ' · ' + m + ' · ' + money(v),
        ),
      );
    if (op === 'sort' && view === 2) {
      const field = b.parentNode.cellIndex === 1 ? 'score' : 'amount';
      direction = field === sortField ? -direction : -1;
      sortField = field;
      health(all('[data-op=tab]', s).indexOf($('.chosen', s)));
    } else if (op === 'sort') {
      const t = b.closest('table'),
        i = b.parentNode.cellIndex;
      b.toggleAttribute('data-asc');
      const number = (x) => x.replace(/[$%.]/g, '');
      $('tbody', t).append(
        ...all('tbody tr', t).sort(
          (a, c) =>
            number(a.cells[i].innerText).localeCompare(number(c.cells[i].innerText), 'pt', {
              numeric: true,
            }) * (b.hasAttribute('data-asc') ? 1 : -1),
        ),
      );
    }
    if (op === 'show') {
      all('[data-group]').forEach((x) => (x.checked = true));
      all('section').forEach((x) => (x.hidden = false));
    }
    if (op === 'print') window.print();
    if (op.startsWith('csv-')) {
      const id = op.slice(4);
      const rows =
        id === 'mapa'
          ? [
              ['País', 'Clientes', 'Receita (mil)', 'Crescimento (%)'],
              ...territory.map((c) => Object.values(c)),
            ]
          : id === 'diretorio'
            ? [
                ['Cliente', 'Setor', 'Cidade', 'País', 'Gerente', 'Estado', 'Receita (mil)'],
                ...clients.map((c) => [
                  c.name,
                  c.sector,
                  c.city,
                  c.country,
                  team[c.manager],
                  c.status,
                  c.revenue,
                ]),
              ]
            : all('tr,.line', by(id))
                .filter((el) => el.offsetWidth)
                .map((el) => [...el.children].map((x) => x.innerText));
      download(
        id + '.csv',
        rows
          .map((r) =>
            r
              .map(
                (v) =>
                  '"' +
                  String(v)
                    .replace(/^[=+@-]/, "'$&")
                    .replaceAll('"', '""') +
                  '"',
              )
              .join(';'),
          )
          .join('\n'),
      );
    }
    const idx = Number(op.split('-').at(-1));
    if (op === 'new') addRecord(text, s);
    if (op.startsWith('bill-')) {
      const x = bills[idx];
      actionsDialog(x.id, [
        [
          'Ver fatura',
          () =>
            portal
              ? location.assign('/catalogo/paginas/faturas/visualizar')
              : listDialog(x.id, [billText(x)]),
        ],
        [
          x.paid ? 'Marcar como pendente' : 'Marcar como paga',
          () => {
            x.paid = !x.paid;
            invoices();
          },
        ],
        ...(!x.paid ? [['Enviar lembrete', () => say(s, 'Lembrete registrado · ' + x.id)]] : []),
        ['Baixar', () => download(x.id + '.txt', billText(x))],
      ]);
    }
    if (op === 'all-bills') listDialog('Faturas', bills.map(billText));
    if (op === 'files')
      listDialog(
        'Arquivos',
        all('.grow', s).map((el) => el.innerText),
      );
    if (op === 'all-projects')
      listDialog(
        'Projetos',
        topNames.map((x, i) => x + ' · ' + topDescriptions[i] + (archived.has(i) ? ' · Arquivado' : '')),
      );
    if (op.startsWith('project-'))
      actionsDialog(topNames[idx], [
        [
          'Ver projeto',
          () =>
            portal
              ? location.assign('/catalogo/relatorios/comercio/grade-de-projetos')
              : listDialog(topNames[idx], [topDescriptions[idx], b.closest('tr').innerText]),
        ],
        [
          'Arquivar',
          () => {
            archived.add(idx);
            topProjects();
            say(s, topNames[idx] + ' arquivado');
          },
        ],
      ]);
    if (op === 'goal')
      edit('Editar meta', [['Meta mensal ($)', 'number', target]], (value) => {
        target = value;
        goal();
      });
    if (op === 'sources')
      listDialog('Origem dos clientes', [
        'Indicações · 36 (38%)',
        'Site · 24 (26%)',
        'Redes sociais · 20 (21%)',
        'Anúncios · 14 (15%)',
      ]);
    if (op.startsWith('finish-')) {
      const current = accounts[idx];
      current.done = !current.done;
      health(all('[data-op=tab]', s).indexOf($('.chosen', s)));
    }
    if (op.startsWith('job-')) {
      selectedJob = selectedJob === idx ? -1 : idx;
      work();
    }
    if (op.startsWith('give-')) {
      if (selectedJob < 0) say(s, 'Selecione uma tarefa primeiro.');
      else {
        assignments[selectedJob] = idx;
        selectedJob = -1;
        work();
        say(s, 'Tarefa atribuída a ' + team[idx]);
      }
    }
    if (op === 'assign' || op === 'reset') {
      say(s, '');
      selectedJob = -1;
      autoDemo = op === 'assign' && jobs.length === 4 && (autoDemo || assignments.every((v) => v < 0));
      assignments.forEach((v, i) => {
        if (op === 'reset') assignments[i] = -1;
        else if (v < 0) {
          const load = loads();
          assignments[i] = load.indexOf(Math.min(...load));
        }
      });
      work();
    }
    if (op === 'compare') {
      const prev = b.classList.toggle('chosen');
      all('.pane', s).forEach((p, i) => ($('.plot', p).outerHTML = compareChart(i ? 6 : 12, prev)));
      drawCharts();
    }
    if (op === 'all-risk' || op.startsWith('risk-')) {
      const group = op === 'all-risk' ? atRisk.filter((c) => !c.result) : [atRisk[idx]];
      actionsDialog(
        group.map((c) => c.name).join(', '),
        ['Enviar e-mail', 'Agendar chamada', 'Adiar 7 dias'].map((label, j) => [
          label,
          () => {
            for (const c of group) checkin(c, ['E-mail enviado', 'Chamada agendada', 'Adiado por 7 dias'][j]);
            say(s, label + ' · ' + group.length + ' registro(s) na demonstração');
          },
        ]),
      );
    }
    if (op.startsWith('call-')) {
      if (!idx) listDialog('Sala de demonstração', [calls[idx].topic, calls[idx].people.join(', ')]);
      else {
        calls[idx].reminder = !calls[idx].reminder;
        upcoming();
      }
    }
    if (op === 'batch') {
      if (!selectedClients.size) say(s, 'Selecione pelo menos um cliente.');
      else download('clientes.json', JSON.stringify([...selectedClients], null, 2));
    }

    if (op === 'approve') {
      b.textContent = b.classList.toggle('chosen') ? 'Aprovado' : 'Aprovar';
      const n = all('.chosen', s).length;
      $('[data-approved]').textContent = n + ' / 3 aprovados';
      if ($('[data-total]')) $('[data-total]').textContent = 3 - n + (n === 2 ? ' aprovação' : ' aprovações');
    }
    if (op === 'file') {
      const name = $('.grow', b.parentNode).innerText;
      open(
        name,
        button('Baixar', 'save') +
          button('Copiar link', 'link') +
          (b.previousElementSibling.classList.contains('chosen') ? button('Revogar aprovação', 'undo') : ''),
      );
      const file = attachments[all('[data-op=file]', s).indexOf(b)];
      $('[data-op=save]', modal).onclick = () => {
        const link = document.createElement('a');
        link.download = file.name;
        link.href = file.url;
        link.click();
      };
      $('[data-op=link]', modal).onclick = () =>
        navigator.clipboard
          .writeText(new URL(file.url, location.href).href)
          .then(() => dialog.close())
          .catch(() => say(s, 'Não foi possível copiar o link.'));
      if ($('[data-op=undo]', modal))
        $('[data-op=undo]', modal).onclick = () => {
          if (b.previousElementSibling.classList.contains('chosen')) b.previousElementSibling.click();
          dialog.close();
        };
    }
    if (op === 'detail' && b.closest('.lane')) {
      open($('b', b).textContent, '<p></p>');
      $('p', modal).textContent = b.getAttribute('aria-label');
      return;
    }
    if (op === 'contact') {
      listDialog('Alex Reyes', ['Diretor criativo', 'alex.reyes@nexus.invalid']);
      return;
    }
    if (op === 'detail' && s === by('notas')) {
      open('Notas diárias', notes.map((x) => '<p>' + x.replace('|', ' · ') + '</p>').join(''));
      return;
    }
    if (op === 'detail') {
      open($('h2', s).textContent, '<p></p>');
      $('p', modal).textContent = (b.closest('tr') || s).innerText;
    }
    if (op === 'refresh') {
      $('strong', s).textContent = money(412600);
      say(s, 'Relatório atualizado');
      setTimeout(() => say(s, ''), 3000);
    }
    if (op === 'back' || op === 'forward') {
      date.setDate(1);
      date.setMonth(date.getMonth() + (op === 'forward' ? 1 : -1));
      calendar();
    }
    if (op.startsWith('day')) {
      date.setDate(Number(op.slice(3)));
      calendar();
    }
    if (op === 'next' || op === 'prev') {
      note += op === 'next' ? 1 : -1;
      showNote();
    }
    if (op === 'dismiss') {
      const saved = notes.splice(note, 1)[0],
        idx = note;
      showNote();
      $('output', s).innerHTML = button('Desfazer', 'restore');
      $('output button', s).onclick = () => {
        notes.splice(idx, 0, saved);
        note = idx;
        showNote();
        say(s, '');
      };
    }
    if (op === 'remind') {
      b.textContent = view === 4 ? 'Lembrado' : 'Lembrete registrado';
      b.disabled = true;
    }
    if (op === 'region') {
      const i = regions.indexOf(text);
      all('[data-place]', s).forEach((r) => r.classList.toggle('pinned', Number(r.dataset.place) === i));
      all('[data-region]', s).forEach((r) => (r.innerHTML = regionSummary(i) + regionPlot(i)));
    }
    if (op === 'nps') {
      const active = b.classList.contains('chosen');
      select();
      if (active) b.classList.remove('chosen');
      $('[data-nps]').innerHTML = score(active ? 5 : regions.indexOf($('span', b).textContent));
    }
    if (op.startsWith('dir-')) {
      const field = op.slice(4);
      ascending = order === field ? !ascending : field !== 'revenue';
      order = field;
      page = 0;
      directory();
    }
    if (op.startsWith('land-')) all('[data-op=country]')[idx].click();
    if (op === 'slot' || op === 'duration' || op === 'city') {
      if (op === 'slot' || op === 'duration') select();
      else b.classList.toggle('chosen');
      planner();
    }
    if (op === 'ics') {
      const stamp = (d) => d.toISOString().replace(/[-:]/g, '').replace('.000Z', 'Z');
      const events = calls.map((c, i) => {
        const start = berlin(c.day, c.time);
        return [
          'BEGIN:VEVENT',
          'UID:studio-' + i + '@nexus.invalid',
          'DTSTAMP:' + stamp(new Date()),
          'DTSTART:' + stamp(start),
          'DTEND:' + stamp(new Date(+start + c.duration * 60000)),
          'SUMMARY:' + c.people.join(' + ') + ' · ' + c.topic.replace(/([,;\\])/g, '\\$1'),
          'END:VEVENT',
        ];
      });
      download(
        'chamadas.ics',
        [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//Nexus UI//Agenda//PT',
          ...events.flat(),
          'END:VCALENDAR',
          '',
        ].join('\r\n'),
      );
    }
    if (op === 'status') {
      select();
      page = 0;
      directory();
    }
    if (op.startsWith('page')) {
      page = Number(op.slice(4));
      directory();
    }
    if (op === 'flows') $('.routes').toggleAttribute('hidden', !b.classList.toggle('chosen'));
    if (op === 'metric') {
      select();
      geography(all('[data-op=country]').indexOf($('[data-op=country].chosen')));
    }
    if (op === 'world') {
      geography();
      zoom(0);
      clearFilters();
      directory();
    }
    if (op === 'zoom' && text === '↺') {
      geography();
      clearFilters();
      directory();
    }
    if (op === 'zoom') zoom(text === '+' ? 0.25 : text === '−' ? -0.25 : 0);
    if (op === 'full') b.setAttribute('aria-pressed', String(s.classList.toggle('fullscreen')));
    if (op === 'country') {
      select();
      geography(all('[data-op=country]').indexOf(b) % 14);
      $('.earth').style.transformOrigin = b.style.left + ' ' + b.style.top;
      if (by('diretorio')) {
        clearFilters(b.title);
        page = 0;
        directory();
      }
    }
    if (op === 'balance') {
      const note = $('.heat-note', s);
      note.textContent = 'Sugestões de reequilíbrio enviadas para Olivia · demonstração';
      clearTimeout(balanceTimer);
      balanceTimer = setTimeout(() => {
        note.textContent = '⚠ Esta semana (S42) · Alex e Jon acima da capacidade';
      }, 3500);
    }
    if (b.closest('.tools details')) b.closest('details').open = false;
  };
  root.onkeydown = (e) => {
    if (e.key === 'Escape') {
      all('.fullscreen').forEach((x) => x.classList.remove('fullscreen'));
      all('details').forEach((x) => (x.open = false));
    }
  };
  all('.tools details').forEach(
    (d) =>
      (d.ontoggle = () => {
        if (d.open)
          all('.tools details').forEach((x) => {
            if (x !== d) x.open = false;
          });
      }),
  );
}
