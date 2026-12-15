// This renderer is serialized into the standalone examples. Keep dependencies local.
export function studio(root, view, only = '') {
  const $ = (sel, parent = root) => parent.querySelector(sel);
  const all = (sel, parent = root) => [...parent.querySelectorAll(sel)];
  const list = (s) => s.split('|');
  const names = list(
    'Atelier|Lume|Nova|Halden|Forma|Orbit|Kiln|Tessel|Mira|Pique|Vale|Sable|Marlow|Ferro|Juno|Brisa|Zeno|Duna|Alba|Sol',
  );
  const team = list('Olivia Lane|Alex Reyes|Leo Park|Sara Ortiz|Jon Reyes|Ana Pati');
  const regions = list('América do Norte|Europa|Ásia-Pacífico|Oriente Médio|América Latina');
  const cards = [];
  const colors = ['#90d2dd', '#c4b0fa', '#faad64', '#63d8a0', '#ff8f75', '#ccd1de'];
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
      const palette = [dark ? '#96dce6' : '#308c9f', ink, '#b5a4ee', '#f8b356'];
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
        colors: palette,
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
          show: (count && !spark) || mixed,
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
          bar: { columnWidth: '58%', borderRadius: 5, borderRadiusApplication: 'end' },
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
      height: 380,
    });
  }
  const scaled = (arr, i) => arr.map((v) => Math.round(v * (1 - i * 0.13)));
  function card(id, title, span, body, kind = '') {
    cards.push({ id, title, span, body, kind });
  }
  const kpi = (id, title, value, info, n, i) =>
    card(id, title, 3, `<strong>${value}</strong><small>${info}</small>${bar(n, i)}`, 'mini');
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
    'Estados Unidos|Reino Unido|Alemanha|França|Emirados Árabes|Brasil|Austrália|Japão|Canadá|Índia|México|Portugal|Singapura|Coreia do Sul',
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
      `<div class="poster-body"><strong>Lançamento de produto</strong>Estratégia · Design · Entrega<div class="gauges">${['Entrega', 'Capacidade', 'Orçamento'].map((label, i) => `<div>${ring([87, 72, 64][i] + '%', '', [[87, 72, 64][i], 100 - [87, 72, 64][i]], ['#9adfe7', '#ffffff20'])}${label}</div>`).join('')}</div></div>`,
      'poster',
    );
    card(
      'orcamento',
      'Orçamento da campanha',
      4,
      stat('Total', '$48 mil', 'Atelier · Direção de marca') +
        bar(64) +
        stats(['Gasto', '$30,7 mil'], ['Disponível', '$17,3 mil']),
      'mint',
    );
    card(
      'aprovacoes',
      'Arquivos e aprovações',
      4,
      '<small data-approved>0 / 3 aprovados</small>' +
        ['Manual da marca', 'Resumo da campanha', 'Biblioteca de ativos']
          .map((name, i) =>
            row(
              '<span class="file">' + ['PDF', 'DOC', 'ZIP'][i] + '</span>',
              `<div class="grow">${name}<small>${['12,4', '8,1', '284'][i]} MB</small></div>`,
              button('Aprovar', 'approve'),
              button('···', 'file'),
            ),
          )
          .join(''),
      'silver',
    );
    card(
      'responsavel',
      'Responsável pelo projeto',
      4,
      row(avatar(1), '<div>Alex Reyes<small>Diretor criativo</small></div>', button('◯', 'contact')),
    );
    card(
      'calendario',
      'Dezembro de 2026',
      4,
      '<div data-calendar></div><small>AGENDA</small><p data-day>Revisão de direção criativa · 15:00</p>' +
        button('Agendar revisão', 'new', 'solid'),
    );
    card(
      'relatorio',
      'Relatório do estúdio',
      12,
      button('Atualizar', 'refresh') +
        stats(
          ['Receita', '$412.600', '↗ 18%'],
          ['Novos projetos', '24', '↗ 9%'],
          ['Horas faturáveis', '1.436h', '↘ 4%'],
          ['Clientes ativos', '38', '↗ 41%'],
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
      }) + metrics(['Identidade', 'Embalagens', 'Digital'], [46, 31, 23]),
    );
    card(
      'faturas',
      'Faturas recentes',
      8,
      table(
        'Cliente|Fatura|Valor|Data|Estado|Ações',
        names
          .slice(0, 4)
          .map((x, i) => [
            x,
            'INV-' + (1042 - i),
            ['$12.800', '$48.000', '$9.500', '$21.300'][i],
            [30, 21, 15, 6][i] + ' out',
            i === 1 ? 'Pendente' : 'Pago',
            button('···', 'detail'),
          ]),
      ) + button('Ver todas', 'detail'),
    );
    card(
      'atividade',
      'Atividade da equipe',
      4,
      [
        'Alex enviou o manual da marca',
        'Jon marcou Nova em risco',
        'Ana enviou duas fotos',
        'Olivia enviou a fatura INV-1042',
      ]
        .map((s, i) => row('• ' + s, '<small>' + [14, 12, 11, 9][i] + ':20</small>'))
        .join('') + button('Mostrar tudo', 'detail'),
    );
    card(
      'projetos',
      'Principais projetos',
      8,
      tabs(
        '1|2',
        [0, 6].map((offset) =>
          table(
            'Projeto|Equipe|Progresso|Estado|Ações',
            names
              .slice(offset, offset + 6)
              .map((x, i) => [
                x,
                avatar(i) + avatar(i + 1),
                bar([87, 54, 38, 12, 77, 93][i], i),
                ['Em dia', 'Em revisão', 'Em risco', 'Início', 'Em dia', 'Entregue'][i],
                button('···', 'detail'),
              ]),
          ),
        ),
      ),
    );
    card(
      'notas',
      'Notas diárias',
      4,
      '<div data-note></div>' + button('‹', 'prev') + button('›', 'next') + button('Abrir notas', 'detail'),
    );
  }
  if (view === 2) {
    card(
      'lucro',
      'Lucro líquido',
      6,
      tabs(
        '12M|6M|30D',
        [0, 1, 2].map(
          (i) =>
            stat(
              i === 2 ? 'Hoje' : 'Outubro de 2026',
              i === 2 ? '$5.400' : '$148.200',
              i === 2
                ? '↘ 10% · −$600 em relação ao dia anterior'
                : '↗ 27,8% · +$32.200 em relação ao mês anterior',
            ) +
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
              height: 235,
            }),
        ),
      ),
    );
    kpi('ticket', 'Valor médio', '$8.420', '↗ 6% · meta de $10 mil', 84, 2);
    kpi('conversao', 'Conversão', '7,6%', '↗ 1,2 ponto', 76, 3);
    kpi('clientes', 'Novos clientes', '94', '↗ 23,7% · meta de 100', 94, 1);
    kpi('despesas', 'Despesas', '$96.400', '↘ 3% · 60% do orçamento', 60, 0);
    card(
      'comparativo',
      'Receita e despesas',
      8,
      tabs(
        'Semana|Mês|Ano',
        [1, 0, 2].map(
          (i) =>
            stats(
              ['Receita', ['$562 mil', '$57,7 mil', '$2,01 mi'][i]],
              ['Despesas', ['$345 mil', '$33,9 mil', '$1,33 mi'][i]],
              ['Lucro', ['$217 mil', '$23,8 mil', '$682 mil'][i]],
              ['Margem', ['39%', '41%', '34%'][i]],
            ) + comparison(i),
        ),
        1,
      ),
    );
    card(
      'meta',
      'Meta mensal',
      4,
      stat('18 de outubro', '60%', '$48.250 de $80.000') +
        bar(60) +
        tabs(
          'Atual|Anterior|Lento',
          ['$83.350', '$78.600', '$66.200'].map((x) => stat('Previsão de fechamento', x)),
        ) +
        metrics(['1–7 out', '8–14 out', '15–21 out', '22–28 out'], [24, 23, 21, 20]),
    );
    card(
      'origem',
      'Origem dos clientes',
      4,
      plot({
        donut: true,
        names: ['Indicações', 'Site', 'Redes sociais', 'Anúncios'],
        values: [36, 24, 20, 14],
        center: { label: 'Novos clientes', value: 94 },
        height: 250,
      }) + metrics(['Indicações', 'Site', 'Redes sociais', 'Anúncios'], [38, 26, 21, 15]),
    );
    card(
      'funil',
      'Funil de vendas',
      8,
      tabs(
        '30D|90D|Ano',
        [1, 0, 2].map(
          (i) =>
            metrics(['Contatos', 'Reuniões', 'Propostas', 'Vendas'], scaled([100, 39, 17, 8], i)) +
            stats(['Vendas', [94, 31, 276][i]], ['Taxa', '7,6%'], ['Ciclo', '19 dias']),
        ),
        1,
      ),
    );
    card(
      'saude-clientes',
      'Principais clientes',
      12,
      tabs(
        'Todos|Saudáveis|Atenção|Em risco',
        [0, 1, 2, 3].map((k) =>
          table(
            'Cliente|Saúde|Receita|Próxima ação|Responsável|Estado',
            list('Northwind|Bluepeak|Harbor|Vertex|Lumen|Oakline')
              .map((x, i) => [
                x,
                bar([92, 88, 74, 48, 85, 66][i], i),
                ['$84.200', '$61.750', '$47.300', '$39.900', '$32.600', '$21.480'][i],
                ['Renovação', 'Proposta', 'Retorno', 'Escalar', 'Início', 'Arquivos'][i],
                avatar(i),
                button('Concluir', 'done'),
              ])
              .filter((_, i) => !k || [1, 1, 2, 3, 1, 2][i] === k),
          ),
        ),
      ),
    );
    card(
      'capacidade',
      'Carga da equipe',
      6,
      button('Atribuir automaticamente', 'assign') + button('Redefinir', 'reset') + '<div data-work></div>',
    );
    card(
      'pagamentos',
      'Pagamentos recentes',
      6,
      tabs(
        '48 horas|7 dias',
        [6, 9].map((n) =>
          tabs(
            'Todos|Pagos|Vencidos|Saídas',
            [0, 1, 2, 3].map((k) =>
              names
                .slice(0, n)
                .map((x, i) =>
                  !k || k === [1, 1, 2, 1, 1, 3][i % 6]
                    ? row(
                        avatar(i),
                        x,
                        ['Pago', 'Pago', 'Vencido', 'Pago', 'Pago', 'Saída'][i % 6],
                        '$' + (12400 - 900 * i),
                      )
                    : '',
                )
                .join(''),
            ),
          ),
        ),
      ) + button('Enviar lembrete', 'remind'),
    );
    card(
      'regioes',
      'Receita por região',
      12,
      tabs(
        'Receita|Crescimento|Diferença da meta',
        [0, 1, 2].map(
          (k) =>
            '<div class="splitboard"><div>' +
            regions
              .map((x, i) =>
                row(
                  button(x, 'region'),
                  [
                    '$' + [182.4, 121.3, 68.1, 28.6, 14.2][i] + ' mil',
                    [14, 9, 31, 6, -2][i] + '%',
                    [2, -1, 11, -2, -7][i] + '%',
                  ][k],
                ),
              )
              .join('') +
            '</div><div data-region>Ásia-Pacífico' +
            regionPlot(2) +
            '</div></div>',
        ),
      ),
    );
  }
  const coordinates = [
    [22, 28],
    [49, 19],
    [53, 21],
    [51, 24],
    [65, 36],
    [37, 56],
    [87, 64],
    [89, 30],
    [20, 18],
    [72, 39],
    [22, 37],
    [47, 28],
    [79, 49],
    [85, 29],
  ];
  const clients = Array.from({ length: 20 }, (_, i) => ({
    name: [
      'Nova',
      'Lume',
      'Orbit',
      'Kiln',
      'Mira',
      'Juno',
      'Brisa',
      'Atelier',
      ...names.filter(
        (x) => !['Nova', 'Lume', 'Orbit', 'Kiln', 'Mira', 'Juno', 'Brisa', 'Atelier'].includes(x),
      ),
    ][i],
    country: countries[[0, 1, 0, 0, 1, 0, 4, 3, 2, 5, 6, 7, 8, 9, 10, 11, 12, 13, 1, 0][i]],
    manager: [4, 5, 2, 3, 0, 1, 2, 1][i] ?? i % 6,
    days: [1, 5, 9, 4, 6, 5, 3, 2][i] ?? i + 2,
    status: i < 13 ? 'Ativo' : i < 16 ? 'Integração' : 'Em risco',
    revenue: [188, 142, 140, 121, 117, 104, 97, 96][i] ?? 118 - i * 4,
  }));
  if (view === 3) {
    card(
      'clientes',
      'Clientes',
      3,
      stat('↗ 44% desde março', 59, '5 novos · 54 recorrentes') +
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
      '<strong>14</strong>' + regions.map((x, i) => row(x, [2, 5, 4, 1, 2][i])).join(''),
      'compact',
    );
    card(
      'valor-medio',
      'Média por cliente',
      3,
      stat('↗ 14%', '$43,5 mil', '97% da meta de $45 mil') + bar(97),
    );
    card(
      'retencao',
      'Retenção',
      3,
      stat('↘ 1 ponto', '92%', '4 clientes em risco') +
        items(4, avatar) +
        button('Contatar todos', 'remind'),
    );
    card(
      'mapa',
      'Clientes pelo mundo',
      12,
      button('Fluxos', 'flows', 'chosen') +
        button('Receita', 'metric', 'chosen') +
        button('Clientes', 'metric') +
        button('Crescimento', 'metric') +
        `<div class="geo"><div class="earth"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${coordinates.map(([x, y]) => `<path d="M53 21 Q${(53 + x) / 2} ${y / 3} ${x} ${y}" stroke="#96dfe9" fill="none" stroke-width=".22" stroke-dasharray=".6 .6"/>`).join('')}</svg>${coordinates.map(([x, y], i) => `<button type="button" title="${countries[i]}" aria-label="${countries[i]}" data-op="country" style="left:${x}%;top:${y}%"></button>`).join('')}</div>
      <div class="map-info"><small>Receita mundial</small><strong>$2,57 mi</strong><small>59 clientes · 14 países</small></div><div class="zoom">${button('+', 'zoom') + button('−', 'zoom') + button('↺', 'zoom') + button('⛶', 'full')}</div></div><div data-country>Receita mundial · $2,57 milhões · 14 países</div>`,
    );
    card(
      'setores',
      'Clientes por setor',
      5,
      tabs(
        'Clientes|Receita',
        [0, 1].map((k) =>
          list('Hotelaria|Moda|Tecnologia|Alimentação|Varejo|Cultura')
            .map(
              (label, i) =>
                `<details><summary>${label} · ${k ? '$' + [612, 520, 420, 385, 340, 293][i] + ' mil' : [14, 12, 11, 9, 8, 5][i]}</summary>${names.slice(i, i + 3).join(' · ')}</details>${bar([94, 80, 74, 60, 52, 33][i], i)}`,
            )
            .join(''),
        ),
      ),
    );
    card(
      'comparacao',
      'Novos e recorrentes',
      7,
      tabs(
        '12 meses|6 meses',
        [12, 6].map(
          (n) =>
            stats(
              ['Novos', n === 12 ? 30 : 17],
              ['Recorrentes', n === 12 ? 99 : 54],
              ['Participação', '77%'],
            ) +
            plot({
              type: 'bar',
              names: ['Novos', 'Recorrentes'],
              values: [
                [1, 2, 1, 3, 2, 3, 2, 2, 4, 3, 3, 4].slice(-n),
                [6, 7, 5, 8, 7, 9, 8, 7, 10, 9, 11, 12].slice(-n),
              ],
              labels: fiscal.slice(-n),
              count: true,
              axis: [0, 12, 6],
            }),
        ),
      ),
    );
    card(
      'satisfacao',
      'Satisfação dos clientes',
      5,
      stat('NPS · últimos 90 dias', '62', '86 respostas') +
        regions
          .map((r, i) =>
            row(
              button(r, 'nps'),
              '<div class="grow">' + bar([68, 71, 54, 59, 41][i], 3) + '</div>',
              [68, 71, 54, 59, 41][i],
            ),
          )
          .join(''),
    );
    card(
      'agenda',
      'Planejador de chamadas',
      7,
      button('30 min', 'duration', 'chosen') +
        button('1 hora', 'duration') +
        '<div class="cities">' +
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
        '</div><p data-zone></p>' +
        button('Agendar chamada', 'new', 'solid'),
    );
    card(
      'proximas',
      'Próximas chamadas',
      6,
      ['Nova · Revisão', 'Lume · Impressão', 'Tessel · Início', 'Kiln + Nova · Preparação']
        .map((x, i) =>
          row(
            ['15:30', '11:00', '10:00', '17:00'][i],
            x,
            button(i ? 'Lembrar' : 'Entrar', i ? 'remind' : 'detail'),
          ),
        )
        .join('') + button('Sincronizar calendário', 'ics'),
    );
    card(
      'acompanhamento',
      'Monitoramento da retenção',
      6,
      stat('Receita em risco', '$155 mil') +
        bar(100, 4) +
        names
          .slice(10, 14)
          .map((x, i) => row(avatar(i), x, 'Há ' + (32 + i) + ' dias', button('Contatar', 'checkin')))
          .join(''),
    );
    card(
      'diretorio',
      'Diretório de clientes',
      12,
      '<input type="search" placeholder="Buscar clientes…" aria-label="Buscar clientes"><select aria-label="País"><option value="">Todos os países</option>' +
        countries.map((c) => '<option>' + c + '</option>').join('') +
        '</select><div>' +
        list('Todos|Ativo|Integração|Em risco')
          .map((x, i) => button(x, 'status', i ? '' : 'chosen'))
          .join('') +
        '</div><div data-directory></div>',
    );
  }
  const columns = list('Resumo|Conceito|Design|Revisão|Entregue');
  const jobsTimeline = [
    ['Direção de marca', 1, 0, 35, 'Em dia', 72, 0],
    ['Sistema de embalagens', 3, 7, 35, 'Em revisão', 54, 1],
    ['Lançamento de campanha', 2, 3, 27, 'Em risco', 38, 4],
    ['Redesign do site', 2, 14, 49, 'Início', 12, 2],
    ['Sistema tipográfico', 1, 10, 31, 'Em dia', 81, 0],
    ['Interface do app', 2, 17, 50, 'Em dia', 30, 0],
    ['Fotos do produto', 3, 21, 31, 'Agendado', 0, 2],
    ['Identidade', 1, 17, 51, 'Início', 5, 2],
  ];
  const dateLabel = (d) =>
    new Date(2026, 8, 28 + d)
      .toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })
      .replace(' de ', ' ');
  const timeline = (k) =>
    '<div class="timeline"><div class="schedule">' +
    jobsTimeline
      .map(([project, kind, start, end, status, pct, tone], i) => {
        if (k && k !== kind) return '';
        const label = names[i] + ' — ' + project;
        const dates = dateLabel(start) + ' → ' + dateLabel(end);
        const info =
          ['', 'Marca', 'Digital', 'Produção'][kind] + ' · ' + status + ' · ' + pct + '% concluído';
        return `<div><span>${label}</span><div class="lane"><button type="button" data-op="detail" aria-label="${label}, ${dates}, ${info}" style="background:${color(tone)};width:${((end - start) * 100) / 56}%;margin-left:${(start * 100) / 56}%"><span role="tooltip"><b>${label}</b><br>${dates}<br>${info}</span></button></div></div>`;
      })
      .join('') +
    '<div><span></span><div class="ticks"><i>Hoje · 18 out.</i>' +
    [3, 10, 18, 26, 34, 41, 49].map((d) => '<span>' + dateLabel(d) + '</span>').join('') +
    '</div></div></div></div><small>Em dia · Em revisão · Em risco · Início ou agendado</small>';
  const tasks = [...names.slice(0, 8), 'Pique', 'Mira'].map((name, i) => ({
    name,
    stage: [2, 3, 2, 1, 3, 2, 0, 0, 4, 4][i],
    project: jobsTimeline[i]?.[0] || (i === 8 ? 'Kit social' : 'Projeto editorial'),
    due: i < 8 ? dateLabel(jobsTimeline[i][3]) : 'Concluído',
  }));
  const projects = names
    .slice(0, 10)
    .map((x, i) => [
      x,
      [52, 22, 40, 48, 32, 64, 18, 28, 24, 22][i],
      [72, 41, 93, 84, 66, 9, 5, 30, 65, 80][i],
      [-7, -8, -6, 8, 7, 9, 10, 11, 14, 15][i],
    ]);
  if (view === 4) {
    kpi('quantidade', 'Projetos ativos', '12', '↗ 5 desde março', 80, 0);
    kpi('prazo', 'Entregas no prazo', '87%', '13 de 15 marcos em dia', 87, 3);
    kpi('ocupacao', 'Utilização', '82%', 'Meta de 80% · 2 acima', 82, 2);
    kpi('revisoes', 'Revisões por projeto', '2,4', 'Média antes da aprovação', 60, 1);
    card(
      'cronograma',
      'Cronograma de projetos',
      12,
      tabs('Todos|Marca|Digital|Produção', [0, 1, 2, 3].map(timeline)),
    );
    card(
      'etapas',
      'Etapas dos projetos',
      12,
      '<small>Arraste um cartão para mudar de etapa ou use o seletor.</small><div class="board"></div>',
    );
    card(
      'capacidade',
      'Capacidade da equipe',
      12,
      '<small>Horas reservadas em uma semana de 40h</small><div data-heat></div>' +
        button('Reequilibrar', 'balance'),
    );
    card(
      'tempo',
      'Controle de tempo',
      4,
      tabs(
        'Semana|Mês',
        [75, 81].map(
          (n) =>
            plot({
              donut: true,
              names: ['Clientes', 'Propostas', 'Interno', 'Administração'],
              values: n === 75 ? [162, 18, 22, 14] : [648, 58, 55, 39],
              center: { label: 'Faturável', value: n + '%', unit: 'h' },
              height: 245,
            }) + metrics(['Clientes', 'Propostas', 'Interno', 'Administração'], n === 75 ? [75, 8, 10, 6] : [81, 7, 7, 5]),
        ),
      ),
    );
    card(
      'espera',
      'Aguardando clientes',
      4,
      names
        .slice(0, 5)
        .map((x, i) => row(avatar(i), x + ' · ' + (5 - i) + 'd', button('Lembrar', 'remind')))
        .join(''),
    );
    card(
      'prazos',
      'Prazos da semana',
      4,
      '<small data-count>0 de 6 concluídos</small>' +
        names
          .slice(0, 6)
          .map((x, i) =>
            row(
              `<label><input type="checkbox"> ${12 + i} dez · ${x}</label>`,
              ['Design', 'Impressão', 'Revisão'][i % 3],
            ),
          )
          .join(''),
    );
    card(
      'margem',
      'Rentabilidade dos projetos',
      12,
      '<label><input type="checkbox"> Apenas estouros</label><select aria-label="Ordem"><option>Menor margem</option><option>Maior margem</option><option>Maior orçamento</option></select>' +
        stats(['Orçamento', '$350 mil'], ['Gasto', '$192 mil'], ['Previsão', '$340 mil'], ['Margem', '3%']) +
        '<div data-margin></div>',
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
    '<details><summary>' + title + ' ⌄</summary><div>' + html + '</div></details>';
  const exports = [[], [], ['saude-clientes', 'pagamentos'], ['diretorio', 'mapa'], ['margem', 'capacidade']][
    view
  ];
  root.className = 'studio';
  root.dataset.view = view;
  root.innerHTML =
    (only
      ? ''
      : `<header><h1>${header}</h1><small>${view === 1 ? '14 a 19 de dezembro de 2026' : 'Visão geral ' + view + ' · Dezembro de 2026'}</small>
    <div class="tools">${
      view === 1
        ? '<small>● 10 projetos ativos</small><small data-total>● 3 aprovações</small>' +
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
  const open = (title, body) => {
    modal.innerHTML = '<h2></h2>' + body;
    $('h2', modal).textContent = title;
    dialog.returnValue = '';
    dialog.showModal();
  };
  const download = (name, content) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  let date = new Date(2026, 11, 15),
    note = 0,
    scale = 1,
    page = 0,
    balanced = false,
    drag = null;
  let notes = [
    'Retorno do cliente|A direção B foi aprovada. Finalizar os arquivos e enviar até sexta-feira.',
    'Impressão da Lume|Confirmar a prova de cor antes de liberar a tiragem.',
    'Retrospectiva|Reunir a equipe para revisar as próximas entregas.',
  ];
  function calendar() {
    const c = by('calendario');
    if (!c) return;
    const y = date.getFullYear(),
      m = date.getMonth(),
      offset = (new Date(y, m, 1).getDay() + 6) % 7;
    $('h2', c).textContent = date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    $('[data-calendar]', c).innerHTML =
      button('‹', 'back') +
      button('›', 'forward') +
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
    $('[data-day]', c).textContent =
      date.toLocaleDateString('pt-BR') +
      (date.getDate() === 15 ? ' · Revisão de direção criativa às 15:00' : ' · Agenda disponível');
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
        button('Dispensar', 'dismiss')
      : 'Sem notas';
  }
  let assignments = [-1, -1, -1, -1];
  const jobs = ['Texto · 6h', 'API · 8h', 'Oficina · 4h', 'Ícones · 5h'];
  function work() {
    if (!$('[data-work]')) return;
    $('[data-work]').innerHTML =
      jobs
        .map((x, i) =>
          row(
            x,
            '<select aria-label="' +
              x +
              '"><option>Sem responsável</option>' +
              team
                .slice(0, 5)
                .map((t, j) => '<option ' + (j === assignments[i] ? 'selected' : '') + '>' + t + '</option>')
                .join('') +
              '</select>',
          ),
        )
        .join('') +
      team
        .slice(0, 5)
        .map((x, i) => {
          const n =
            [93, 78, 65, 48, 30][i] +
            assignments.reduce((sum, j, k) => sum + (i === j ? [15, 20, 10, 12][k] : 0), 0);
          return row(avatar(i), x, '<div class="grow">' + bar(n, n > 90 ? 4 : 3) + '</div>', n + '%');
        })
        .join('');
  }
  function heat() {
    if (!$('[data-heat]')) return;
    $('[data-heat]').innerHTML = table(
      'Pessoa|S40|S41|S42|S43|S44|S45|S46|S47',
      team.map((x, i) => [
        avatar(i) + x,
        ...Array.from({ length: 8 }, (_, j) => {
          const v =
            balanced && j === 2
              ? [84, 86, 89, 87, 80, 86][i]
              : j === 2
                ? [104, 84, 108, 88, 68, 60][i]
                : 48 + ((i * 19 + j * 11 + 30) % 64);
          return (
            '<span class="heat" style="--tone:' +
            color(v > 100 ? 4 : v > 85 ? 2 : v > 60 ? 3 : 0) +
            '">' +
            v +
            '%</span>'
          );
        }),
      ]),
    );
  }
  function board() {
    if (!$('.board')) return;
    $('.board').innerHTML = columns
      .map(
        (name, i) =>
          `<div data-column="${i}"><small>${name} · ${tasks.filter((t) => t.stage === i).length}</small>` +
          tasks
            .map((t, j) =>
              t.stage === i
                ? `<article draggable="true" data-task="${j}"><b></b><p>${t.project || ''}</p><p>${avatar(j)} ${t.due || ''}</p><select aria-label="Etapa do projeto">${columns.map((x, k) => '<option ' + (i === k ? 'selected' : '') + '>' + x + '</option>').join('')}</select></article>`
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
  function margins() {
    const s = by('margem');
    if (!s) return;
    const k = $('select', s).selectedIndex;
    const rows = projects
      .filter((x) => !$('input', s).checked || x[3] < 0)
      .sort((a, b) => (k === 2 ? b[1] - a[1] : (a[3] - b[3]) * (k ? -1 : 1)));
    $('[data-margin]').innerHTML = table(
      'Projeto|Orçamento|Gasto até agora|Previsão|Margem',
      rows.map(([x, b, v, m]) => [
        x,
        '$' + b + ' mil',
        bar(v, m < 0 ? 4 : 0),
        '$' + (b * (1 - m / 100)).toFixed(1) + ' mil',
        m + '%',
      ]),
    );
  }
  function directory() {
    const s = by('diretorio');
    if (!s) return;
    const state = $('.chosen[data-op=status]', s).textContent;
    const country = $('select', s).value,
      query = $('input[type=search]', s).value.toLowerCase();
    const matches = clients.filter(
      (c) =>
        (!country || c.country === country) &&
        (state === 'Todos' || c.status === state) &&
        c.name.toLowerCase().includes(query),
    );
    $('[data-directory]').innerHTML =
      table(
        'Cliente|Gerente|Estado|Último contato|Receita',
        matches
          .slice(page * 8, page * 8 + 8)
          .map((c, i) => [
            '<label><input type="checkbox"> <b></b></label>',
            avatar(c.manager ?? 0) + team[c.manager ?? 0],
            c.status,
            c.days === 1 ? 'Ontem' : c.days ? 'Há ' + c.days + ' dias' : 'Hoje',
            '$' + c.revenue + ' mil',
          ]),
      ) +
      items(Math.ceil(matches.length / 8), (i) => button(i + 1, 'page' + i, page === i ? 'chosen' : '')) +
      '<small>' +
      matches.length +
      ' clientes</small>';
    all('tbody b', s).forEach((el, i) => (el.textContent = matches[page * 8 + i].name));
  }
  function planner() {
    if (!$('[data-zone]')) return;
    const participants = all('[data-op=city].chosen');
    const duration = $('[data-op=duration].chosen').textContent === '1 hora' ? '16:00' : '15:30';
    $('[data-zone]').textContent =
      'Berlim 15:00–' +
      duration +
      ' · ' +
      participants
        .map(
          (b) =>
            b.lastChild.textContent +
            ' ' +
            [9, 14, 6, 11, 18, 22, 23, 1][all('[data-op=city]').indexOf(b)] +
            ':00',
        )
        .join(' · ');
  }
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
    if (el.closest('[data-work]')) {
      assignments[all('select', s).indexOf(el)] = el.selectedIndex - 1;
      work();
    }
    if (el.closest('[data-task]')) {
      tasks[el.closest('[data-task]').dataset.task].stage = el.selectedIndex;
      board();
    }
    if (s === by('margem')) margins();
    if (s === by('diretorio') && el.tagName === 'SELECT') {
      page = 0;
      directory();
    }
    if (s === by('prazos'))
      $('[data-count]').textContent = all('input:checked', s).length + ' de 6 concluídos';
  };
  function zoom(delta) {
    scale = delta ? Math.max(1, Math.min(3, scale + delta)) : 1;
    $('.earth').style.transform = 'scale(' + scale + ')';
    $('.earth').style.transformOrigin = delta ? $('.earth').style.transformOrigin : 'center';
  }
  if ($('.geo'))
    $('.geo').onwheel = (e) => {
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
    const b = e.target.closest('button[data-op]');
    if (!b) return;
    const op = b.dataset.op,
      s = b.closest('section'),
      text = b.textContent;
    const select = () => {
      all('[data-op="' + op + '"]', s).forEach((x) => x.classList.toggle('chosen', x === b));
    };
    if (op === 'tab') {
      const buttons = [...b.parentNode.children],
        idx = buttons.indexOf(b);
      buttons.forEach((x) => x.classList.toggle('chosen', x === b));
      all(':scope > .pane', b.parentNode.parentNode).forEach((p, i) => (p.hidden = i !== idx));
    }
    if (op === 'sort') {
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
          ? countries.map((c) => [c, clients.filter((x) => x.country === c).length])
          : id === 'diretorio'
            ? clients.map((c) => Object.values(c))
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
    if (op === 'new') {
      const destinations = {
        'Novo cliente': 'saude-clientes',
        'Registrar pagamento': 'pagamentos',
        'Agendar chamada': 'agenda',
        'Registrar contato': 'diretorio',
        'Registrar horas': 'tempo',
        'Nova tarefa': 'capacidade',
      };
      const target = by(destinations[text]) || s || by('calendario');
      const extra = {
        'Novo cliente':
          '<label>País<select>' +
          countries.map((c) => '<option>' + c + '</option>').join('') +
          '</select></label>',
        'Registrar pagamento':
          '<label>Valor ($)<input type="number" min="0.01" step="0.01" required></label>',
        'Registrar horas':
          '<label>Horas<input type="number" min="0.25" step="0.25" max="24" required></label>',
        'Agendar chamada': '<label>Horário<input type="time" required value="15:00"></label>',
        'Novo projeto':
          '<label>Etapa<select>' +
          columns.map((c) => '<option>' + c + '</option>').join('') +
          '</select></label>',
      };
      open(
        text,
        '<label>Nome ou descrição<input required maxlength="70"></label>' +
          (extra[text] || '') +
          '<label>Data<input type="date" required value="2026-12-15"></label><button value="save">Salvar</button>',
      );
      dialog.onclose = () => {
        dialog.onclose = null;
        if (dialog.returnValue !== 'save') return;
        const value = $('input', modal).value;
        if (text === 'Novo projeto') {
          tasks.push({
            name: value,
            due: $('input[type=date]', modal).value,
            stage: $('select', modal).selectedIndex,
          });
          board();
        } else if (text === 'Novo cliente' && by('diretorio')) {
          clients.unshift({
            name: value,
            country: $('select', modal).value,
            status: 'Integração',
            revenue: 0,
          });
          const directoryCard = by('diretorio');
          $('select', directoryCard).selectedIndex = 0;
          $('input[type=search]', directoryCard).value = '';
          $('[data-op=status]', directoryCard).click();
          page = 0;
          directory();
        } else if (text === 'Adicionar prazo' && by('prazos')) {
          const el = document.createElement('p');
          el.textContent = value + ' · ' + $('input[type=date]', modal).value;
          by('prazos').append(el);
        } else {
          const el = document.createElement('p');
          const fields = all('input,select', modal).map((field) => field.value);
          el.textContent = [text, ...fields].join(' · ');
          target.append(el);
        }
      };
    }
    if (op === 'approve') {
      b.textContent = b.classList.toggle('chosen') ? 'Aprovado' : 'Aprovar';
      const n = all('.chosen', s).length;
      $('[data-approved]').textContent = n + ' / 3 aprovados';
      if ($('[data-total]')) $('[data-total]').textContent = '● ' + (3 - n) + ' aprovações';
    }
    if (op === 'file') {
      const name = $('.grow', b.parentNode).innerText;
      open(
        name,
        button('Baixar', 'save') + button('Copiar link', 'link') + button('Revogar aprovação', 'undo'),
      );
      $('[data-op=save]', modal).onclick = () => download('arquivo.txt', name);
      $('[data-op=link]', modal).onclick = () =>
        navigator.clipboard.writeText(location.href.split('#')[0] + '#' + s.id);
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
    if (op === 'contact' || op === 'detail') {
      open($('h2', s).textContent, '<p></p>');
      $('p', modal).textContent = (b.closest('tr') || s).innerText;
    }
    if (op === 'refresh') {
      $('strong', s).textContent = '$' + (412600 + Math.floor(Math.random() * 1000)).toLocaleString('pt-BR');
      say(s, 'Atualizado agora');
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
    if (op === 'assign' || op === 'reset') {
      assignments = op === 'assign' ? [3, 4, 2, 4] : [-1, -1, -1, -1];
      work();
    }
    if (op === 'done' || op === 'remind' || op === 'checkin') {
      b.textContent = op === 'done' ? 'Concluído' : 'Registrado';
      b.disabled = true;
      if (op === 'checkin') b.parentNode.remove();
    }
    if (op === 'region')
      $('[data-region]', b.closest('.pane')).innerHTML = text + regionPlot(regions.indexOf(text));
    if (op === 'nps') $('strong', s).textContent = b.parentNode.lastChild.textContent;
    if (op === 'duration' || op === 'city') {
      if (op === 'duration') select();
      else b.classList.toggle('chosen');
      planner();
    }
    if (op === 'ics')
      download(
        'chamadas.ics',
        'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nUID:nova@nexus.invalid\r\nDTSTART:20261215T143000Z\r\nSUMMARY:Revisão Nova\r\nEND:VEVENT\r\nEND:VCALENDAR',
      );
    if (op === 'status') {
      select();
      page = 0;
      directory();
    }
    if (op.startsWith('page')) {
      page = Number(op.slice(4));
      directory();
    }
    if (op === 'flows') $('.earth svg').toggleAttribute('hidden', !b.classList.toggle('chosen'));
    if (op === 'metric') {
      select();
      const k = all('[data-op=metric]').indexOf(b);
      $('.map-info small').textContent = text;
      $('.map-info strong').textContent = ['$2,57 mi', '59', '44%'][k];
      all('[data-op=country]').forEach((pin, i) => {
        const value = [14 - i, clients.filter((c) => c.country === pin.title).length * 4, (i * 7) % 13][k];
        pin.style.width = pin.style.height = 8 + value * 0.65 + 'px';
      });
      $('[data-country]').textContent = [
        'Receita mundial · $2,57 milhões',
        '59 clientes · 14 países',
        'Crescimento · 44%',
      ][all('[data-op=metric]').indexOf(b)];
    }
    if (op === 'zoom') zoom(text === '+' ? 0.25 : text === '−' ? -0.25 : 0);
    if (op === 'full') s.classList.toggle('fullscreen');
    if (op === 'country') {
      select();
      $('[data-country]').textContent =
        b.title + ' · ' + clients.filter((c) => c.country === b.title).length + ' clientes';
      $('.earth').style.transformOrigin = b.style.left + ' ' + b.style.top;
      if (by('diretorio')) {
        $('select', by('diretorio')).value = b.title;
        page = 0;
        directory();
      }
    }
    if (op === 'balance') {
      balanced = !balanced;
      b.textContent = balanced ? 'Restaurar' : 'Reequilibrar';
      heat();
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
