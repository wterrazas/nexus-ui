import { operationalClip, operationalTranscript } from './operational-media.js';
import { columns, dataTable, distribution, example } from './chart-examples.js';
import { action, btn, buttons, metric, money, pager, progress, sections, status, table } from './dashboard-examples.js';
import { sparkPlot } from './advanced-chart-examples.js';
import { input } from './commerce-examples.js';
import { panelCommand, panelForm, panelPresets, panelText } from './panel-action-examples.js';

const advanced = (...args) => example('AV-M078', ...args);
const statistics = (...args) => example('AV-M079', ...args);
const analytics = (...args) => example('AV-M080', ...args);
const note = text => `<p class="mb-0">${text}</p>`;
const group = (...metrics) => `<div class="nexus-report-metrics">${metrics.join('')}</div>`;
const numberedList = items => `<ol class="d-grid gap-1 mb-0">${items.map(item => `<li>${item}</li>`).join('')}</ol>`;
const toggle = (label, message, inactive = '') => btn(label,
  `data-panel-toggle="${message}" data-panel-inactive="${inactive}" aria-pressed="false"`);
const trend = (title, unit, values, labels) => columns(title, [unit],
  values.map((value, index) => [labels[index], value]), { max: Math.ceil(Math.max(...values) / 4) * 4 });
const clients = ['Aurora', 'Maré', 'Horizonte', 'Alameda'];
const roster = ['Ana Lima', 'Bruno Vieira', 'Camila Moura', 'Elisa Rocha'];
const months = ['Set', 'Out', 'Nov', 'Dez'];
const revenueDays = [4, 6, 3, 8, 6, 3, 7, 6, 8, 9, 3, 6, 4, 5, 10, 5, 3, 7, 6, 8, 5, 9, 7, 8, 4, 8, 7, 9, 6, 10];
const revenueRows = revenueDays.map((value, index) => [String(index + 1).padStart(2, '0'), value]);
const revenueTotal = revenueDays.reduce((sum, value) => sum + value, 0);

const advancedExamples = [
  advanced('G1/receita', 'Receita nos últimos 30 dias', 'Consulte os valores em milhares de reais de cada dia do período.',
    'serie-dos-ultimos-trinta-dias', metric(money(revenueTotal * 1000), 'Total do período') +
    sparkPlot([revenueDays]) +
    dataTable('Receita diária completa', ['Dia do período', 'R$ mil'], revenueRows), 'full'),
  advanced('G2/meta', 'Meta de receita por período', 'Alterne a meta mensal e trimestral.',
    'mes trimestre', sections([
      ['Mês', metric(money(68000), 'Receita mensal') + progress('Receita mensal em R$ mil', 68, 80)],
      ['Trimestre', metric(money(186000), 'Receita trimestral') + progress('Receita trimestral em R$ mil', 186, 220)],
    ], 'Período da meta')),
  advanced('G3/comparacao', 'Comparação de produção', 'Alterne a métrica sem misturar escalas.',
    'receita projetos horas', sections([
      ['Receita', trend('Receita mensal', 'R$ mil', [57, 62, 65, 68], months)],
      ['Projetos', trend('Projetos por mês', 'Projetos', [11, 10, 14, 15], months)],
      ['Horas', trend('Horas de produção', 'Horas', [168, 174, 180, 188], months)],
    ], 'Indicador de produção')),
  advanced('G4/periodo', 'Atividade semanal e mensal', 'Compare a produtividade em duas janelas de tempo.',
    'semana mes', sections([
      ['Semana', group(metric('4', 'Entregas na semana'), metric('42 h', 'Horas na semana'))],
      ['Mês', group(metric('15', 'Entregas no mês'), metric('188 h', 'Horas no mês'))],
    ], 'Período da atividade')),
  advanced('G5/clientes', 'Participação dos clientes na receita', 'Compare quatro clientes fictícios.',
    'distribuicao-por-clientes-ficticios', distribution('Receita por cliente', clients, [24, 20, 16, 8], 'R$ mil', true)),
  advanced('G6/capacidade', 'Faixas de capacidade da equipe', 'Consulte a carga de cada faixa.',
    'folga ate-cinco-horas seis-a-nove-horas dez-horas-ou-mais', sections([
      ['Folga', metric('2 pessoas', 'Sem carga em fila')],
      ['Até cinco horas', metric('4 pessoas', 'Com 1 a 5 horas')],
      ['Seis a nove horas', metric('3 pessoas', 'Com 6 a 9 horas')],
      ['Dez horas ou mais', metric('1 pessoa', 'Com 10 horas ou mais')],
    ], 'Faixa da equipe')),
  advanced('G7/projeto', 'Projeto com equipe e favorito', 'Abra a equipe ou marque o projeto de exemplo como favorito.',
    'favorito equipe', note('Projeto Aurora · Revisão de campanha') + toggle('Favoritar projeto Aurora', 'Projeto adicionado aos favoritos.', 'Projeto removido dos favoritos.') +
    `<details><summary class="py-1">Equipe do projeto</summary>${numberedList(roster.slice(0, 3))}</details>` + status),
  advanced('G8/revisao', 'Fila de revisão por material', 'Alterne o tipo para consultar o que está em revisão.',
    'fotografia diagramacao video licenca', sections([
      ['Fotografia', note('4 imagens aguardam seleção.')], ['Diagramação', note('2 páginas aguardam revisão.')],
      ['Vídeo', note('O corte inicial está em conferência.')], ['Licença', note('A licença da trilha está em conferência.')],
    ], 'Material em revisão')),
  advanced('G9/linha-do-tempo', 'Linha do tempo da produção', 'Acompanhe as datas e os estados das quatro etapas.',
    'pre-producao producao pos-producao entrega', numberedList([
      '<strong>Pré-produção</strong> · 10 de dezembro · concluída',
      '<strong>Produção</strong> · 12 de dezembro · concluída',
      '<strong>Pós-produção</strong> · 16 de dezembro · em andamento',
      '<strong>Entrega</strong> · 18 de dezembro · prevista',
    ])),
  advanced('G10/fatura', 'Fatura com contexto do cliente', 'Consulte a fatura e simule um lembrete.',
    'identidade-do-cliente lembrete-ficticio', metric(money(3200), 'FT-212 · Estúdio Maré', 'Vence em 18 de dezembro') +
    action('Simular lembrete', 'Lembrete fictício registrado para FT-212.') + status),
  advanced('G11/plano', 'Plano de cobrança em etapas', 'Consulte a divisão do valor contratado.',
    'entrada producao saldo', table('Etapas de cobrança', ['Etapa', 'Valor', 'Situação'], [
      ['Entrada', money(6000), 'Paga'], ['Produção', money(9000), 'Em aberto'], ['Saldo', money(5000), 'Previsto'],
    ])),
  advanced('G12/licencas', 'Vagas de licença', 'Ajuste a assinatura fictícia entre uma e dez vagas.',
    'remover-vaga adicionar-vaga', `<div data-panel-seats><p class="mb-0">Vagas contratadas: <strong data-seat-count>5</strong></p>
      ${buttons(btn('Remover vaga', 'data-seat-step="-1"'), btn('Adicionar vaga', 'data-seat-step="1"'))}${status}</div>`),
  advanced('G13/atividade', 'Atividade por categoria', 'Filtre arquivos e comentários da revisão.',
    'tudo arquivos comentarios', sections([
      ['Tudo', numberedList(['Lia enviou Capa.webp.', 'Bruno comentou a proposta.', 'Camila enviou Roteiro.txt.'])],
      ['Arquivos', numberedList(['Lia enviou Capa.webp.', 'Camila enviou Roteiro.txt.'])],
      ['Comentários', note('Bruno comentou a proposta.')],
    ], 'Categoria da atividade')),
  advanced('G14/resposta', 'Resposta à atividade', 'Use uma sugestão ou escreva uma resposta.',
    'respostas-rapidas resposta-livre enviar-ficticiamente', panelForm(
      panelPresets('reply', ['Recebi o material.', 'Vou revisar hoje.']) + panelText('Resposta à atividade', 'reply'),
      [panelCommand('Enviar resposta da atividade', 'Resposta fictícia: {reply}')])),
  advanced('G15/notificacoes', 'Notificações do estúdio', 'Leia os três avisos ou marque todos como lidos.',
    'pagamento mencao atraso marcar-lidas', `<div data-panel-notifications>
      ${sections([['Pagamento', note('Recebimento de exemplo da fatura FT-211.')], ['Menção', note('A equipe mencionou você no projeto Aurora.')],
        ['Atraso', note('A revisão do vídeo está um dia atrasada.')]], 'Notificação do estúdio')}
      <p data-panel-unread>3 notificações não lidas</p>${btn('Marcar notificações como lidas', 'data-panel-read-all')}${status}</div>`),
  advanced('G16/filme', 'Filme do estúdio com capítulos', 'Escolha uma parte da vinheta de exemplo.',
    'introducao primeiro-trecho segundo-trecho encerramento', `<div data-nexus-video class="nexus-video-wrap">
      <div data-video-shell class="nexus-video-shell">${operationalClip('report-film-note')}</div>
      <p id="report-film-note" class="mb-0">Vídeo de 16 segundos com imagens do estúdio e trilha instrumental.</p>
      ${operationalTranscript}
      ${buttons(...['Introdução', 'Primeiro trecho', 'Segundo trecho', 'Encerramento'].map((title, index) => btn(title, `data-video-time="${4 * index}"`)))}
      <p class="nexus-widget-status" role="status" data-video-status></p></div>`, 'full'),
  advanced('G17/clima', 'Previsão para a produção', 'Consulte os três dias da previsão fictícia.',
    'primeiro-dia segundo-dia terceiro-dia', pager('Dias da previsão de exemplo', 'Dia anterior', 'Dia seguinte', [
      ['16 de dezembro', metric('24 °C', 'Parcialmente nublado', 'Produção externa prevista')],
      ['17 de dezembro', metric('21 °C', 'Chuva', 'Captação prevista em estúdio')],
      ['18 de dezembro', metric('26 °C', 'Ensolarado', 'Entrega do projeto')],
    ])),
];

const numericMetrics = [
  ['receita', 'Receita mensal', money(68000), 'Dezembro', 'cartao-de-indicador-financeiro'],
  ['projetos', 'Projetos em carteira', '15', '4 em revisão', 'cartao-de-volume'],
  ['horas', 'Horas registradas', '188 h', 'No mês', 'cartao-de-indicador-de-horas'],
  ['valor-medio', 'Valor médio de proposta', money(8500), 'Oito propostas', 'cartao-de-valor-medio'],
  ['margem', 'Margem operacional', '31%', 'Receita menos custos diretos', 'cartao-de-indicador-percentual'],
];
const currentMetrics = numericMetrics.map(([, label, value, detail]) => metric(value, label, detail));

const statisticsExamples = [
  statistics('G1/receita-periodo', 'Receita comparada ao mês anterior', 'Consulte o valor atual e a diferença em reais.',
    'indicador-com-comparacao-temporal', metric(money(68000), 'Receita de dezembro', 'R$ 3.000 a mais que novembro')),
  ...numericMetrics.map(([id, title, value, detail, variant], index) =>
    statistics(`G${index + 2}/${id}`, title, detail + '.', variant, metric(value, title))),
  statistics('G7/mes', 'Resumo mensal de indicadores', 'Acompanhe receita, projetos, horas e valor médio juntos.',
    'quatro-indicadores-em-grupo', group(...currentMetrics.slice(0, 4)), 'full'),
  statistics('G8/financeiro', 'Indicadores financeiros lado a lado', 'Compare receita, custos diretos e resultado operacional.',
    'composicao-de-indicadores-de-valor', group(metric(money(68000), 'Receita'), metric(money(46920), 'Custos diretos'), metric(money(21080), 'Resultado'))),
  statistics('G9/status', 'Projetos por situação', 'Alterne entre as quatro situações para verificar a contagem.',
    'no-prazo em-risco bloqueado concluido', sections([
      ['No prazo', metric('7', 'Projetos no prazo')], ['Em risco', metric('3', 'Projetos em risco')],
      ['Bloqueado', metric('1', 'Projeto bloqueado')], ['Concluído', metric('4', 'Projetos concluídos')],
    ], 'Situação dos projetos')),
  statistics('G10/meta', 'Receita e objetivo mensal', 'Consulte o valor alcançado e o que falta para a meta.',
    'receita-e-objetivo', metric(money(12000), 'Valor restante para a meta') + progress('Receita e objetivo em R$ mil', 68, 80)),
  statistics('G11/horas-cliente', 'Horas por cliente', 'Compare a dedicação registrada para cada cliente.',
    'distribuicao-do-trabalho-por-cliente', distribution('Horas por cliente', clients, [64, 50, 42, 32], 'h', true)),
  statistics('G12/ranking', 'Ranking de clientes e pessoas', 'Alterne entre volume financeiro e horas registradas.',
    'clientes pessoas', sections([
      ['Clientes', table('Ranking de clientes', ['Cliente', 'Receita'], clients.map((name, i) => [name, money([24000, 20000, 16000, 8000][i])]))],
      ['Pessoas', table('Ranking de pessoas', ['Pessoa', 'Horas'], roster.map((name, i) => [name, [64, 50, 42, 32][i]]))],
    ], 'Tipo de ranking')),
  statistics('G13/referencia', 'Margem e referência do estúdio', 'Compare a margem operacional com a referência interna.',
    'margem-e-referencia-do-estudio', group(metric('31%', 'Margem operacional'), metric('28%', 'Referência do estúdio'))),
  statistics('G14/atividades', 'Horas por atividade', 'Consulte a participação de cada atividade nas horas do mês.',
    'distribuicao-de-horas', distribution('Horas por atividade', ['Criação', 'Captação', 'Pós-produção'], [72, 64, 52], 'h', true)),
  statistics('G15/funil', 'Funil de propostas', 'Acompanhe o volume das quatro etapas.',
    'etapas-e-volumes', ['Contatos', 'Qualificados', 'Propostas', 'Fechados'].map((label, i) => progress(label, [42, 23, 8, 5][i], 42)).join('')),
  statistics('G16/distribuicao', 'Faixas de valor dos projetos', 'Compare a quantidade de projetos por faixa.',
    'faixas-de-valor', trend('Projetos por faixa de valor', 'Projetos', [4, 6, 3, 2], ['Até 5 mil', '5–10 mil', '10–20 mil', '20 mil ou mais'])),
  statistics('G17/faturas', 'Faturas vencidas', 'Confira o indicador quando todas as faturas estão em dia.',
    'sem-fatura-vencida', metric('0', 'Faturas vencidas', 'Cobranças em dia')),
  statistics('G18/respostas', 'Respostas pendentes', 'Abra a fila para consultar o que precisa de ação.',
    'estado-que-pede-acao', metric('3', 'Respostas pendentes') + `<details><summary class="py-1">Consultar pendências</summary>${numberedList(['Revisar o orçamento', 'Confirmar a janela de captação', 'Responder ao pedido de materiais'])}</details>`),
  statistics('G19/carga', 'Carga de trabalho por equipe', 'Alterne a carga entre o total, fotografia e pós-produção.',
    'equipe fotografia pos-producao', sections([
      ['Equipe', progress('Carga total em horas', 188, 240)], ['Fotografia', progress('Carga de fotografia em horas', 64, 80)],
      ['Pós-produção', progress('Carga de pós-produção em horas', 52, 80)],
    ], 'Equipe de produção')),
  statistics('G20/entrega', 'Resumo operacional da entrega', 'Veja o volume entregue, em revisão e previsto para a semana.',
    'resumo-operacional-de-entrega', group(metric('8', 'Entregas concluídas'), metric('2', 'Em revisão'), metric('3', 'Previstas'))),
];

const currentPeriod = [57, 62, 65, 68];
const priorPeriod = [49, 54, 57, 60];
const revenueHistory = [52, 54, ...currentPeriod];
const movingAverage = currentPeriod.map((_, index) =>
  Math.round(revenueHistory.slice(index, index + 3).reduce((sum, value) => sum + value, 0) / 3));
const portfolio = [
  ['Aurora A', 12, 3], ['Maré A', 18, 5], ['Alameda A', 22, 6], ['Horizonte A', 27, 4],
  ['Aurora B', 31, 8], ['Maré B', 34, 11], ['Horizonte B', 39, 9], ['Alameda B', 43, 13],
  ['Aurora C', 48, 12], ['Maré C', 53, 16],
];
const scatter = `<div class="nexus-report-scatter" aria-hidden="true" dir="ltr">${portfolio.map(([, hours, value]) =>
  `<span style="--plot-x:${hours / 60 * 100}%;--plot-y:${value / 20 * 100}%"></span>`).join('')}</div>
  <p class="small mb-0">Eixo horizontal: horas, 0 a 60. Eixo vertical: R$ mil, 0 a 20.</p>
  ${dataTable('Dispersão de dez projetos', ['Projeto', 'Horas', 'Receita em R$ mil'], portfolio)}`;
const alert = (title, summary, reason, label, result) => `<div data-nexus-dismiss role="region" aria-label="${title}">
  <div class="alert alert-warning" data-message>
    ${note(summary)}<details><summary class="py-1">Ver motivo</summary>${note(reason)}</details>
    ${buttons(btn('Dispensar aviso', 'data-dismiss'), action(label, result))}
  </div>
  ${btn('Restaurar aviso', 'data-restore hidden')}
  <p class="nexus-feedback-state" role="status"></p>${status}
</div>`;
const forecast = `<form data-panel-forecast class="d-grid gap-2">
  <div class="nexus-report-metrics">
    ${input('Pessoas na equipe', 'type="number" name="people" min="1" max="20" value="5" required')}
    ${input('Mudança de preço em %', 'type="number" name="price" min="-50" max="100" value="0" required')}
    ${input('Contratos recorrentes', 'type="number" name="contracts" min="0" max="20" value="3" required')}
  </div>
  <p class="mb-0">Receita = contratos × R$ 6.000 + pessoas × R$ 9.000, com o ajuste de preço. Custos = pessoas × R$ 7.000 + R$ 1.000.</p>
  <dl class="nexus-sale-facts mb-0">
    <div><dt>Receita estimada</dt><dd data-forecast-revenue></dd></div>
    <div><dt>Custos estimados</dt><dd data-forecast-cost></dd></div>
    <div><dt>Margem estimada</dt><dd data-forecast-margin></dd></div>
  </dl>
  <p role="status" class="nexus-dashboard-status mb-0" data-forecast-status></p>
  <div>${btn('Restaurar cenário', 'data-forecast-reset')}</div>
</form>`;

const analyticsExamples = [
  analytics('G1/comparar', 'Comparação de receita, custos e margem', 'Escolha uma métrica para comparar os quatro meses na mesma unidade.',
    'receita custos margem', sections([
      ['Receita', trend('Receita em quatro meses', 'R$ mil', currentPeriod, months)],
      ['Custos', trend('Custos em quatro meses', 'R$ mil', [40, 43, 45, 47], months)],
      ['Margem', trend('Margem em quatro meses', '%', [30, 31, 31, 31], months)],
    ], 'Métrica para comparar')),
  analytics('G2/periodos', 'Séries atual, anterior e média móvel', 'Alterne entre períodos ou veja a média móvel de três meses.',
    'serie-atual periodo-anterior media-movel', sections([
      ['Série atual', trend('Receita atual', 'R$ mil', currentPeriod, months)],
      ['Período anterior', trend('Receita no período anterior', 'R$ mil', priorPeriod, months)],
      ['Média móvel', trend('Média móvel de três meses', 'R$ mil', movingAverage, months)],
    ], 'Série de receita')),
  analytics('G3/mudancas', 'Contribuições para a variação', 'Compare as contribuições positivas e negativas em relação a novembro.',
    'contribuicoes-para-a-variacao', columns('Variação por área', ['R$ mil'],
      [['Criação', 4], ['Foto', 2], ['Produção', -2], ['Outros', -1]], { min: -4, max: 4 })),
  analytics('G4/clientes', 'Comparação por cliente', 'Veja receita e custos diretos por cliente.',
    'comparacao-entre-clientes', columns('Receita e custo por cliente', ['Receita em R$ mil', 'Custos em R$ mil'],
      [['Aurora', 24, 16], ['Maré', 20, 13], ['Horizonte', 16, 12], ['Alameda', 8, 6]], { max: 24 })),
  analytics('G5/origem', 'Origem das propostas', 'Veja de onde vieram as propostas do estúdio.',
    'distribuicao-por-origem', distribution('Propostas por origem', ['Indicação', 'Site', 'Eventos', 'Retorno'], [14, 8, 5, 9], 'propostas', true)),
  analytics('G6/retencao', 'Retenção por coorte', 'Leia o percentual de clientes ativos em cada mês após o primeiro contrato.',
    'coortes-de-clientes', table('Retenção por mês de entrada', ['Entrada', 'Mês 1', 'Mês 2', 'Mês 3', 'Mês 4'], [
      ['Setembro', '100%', '82%', '74%', '69%'], ['Outubro', '100%', '86%', '76%', '—'],
      ['Novembro', '100%', '88%', '—', '—'], ['Dezembro', '100%', '—', '—', '—'],
    ])),
  analytics('G7/dispersao', 'Dispersão de horas e receita', 'Compare dez projetos fictícios na matriz e na tabela.',
    'dez-projetos-ficticios', scatter, 'full'),
  analytics('G8/margem', 'Alerta de margem abaixo da meta', 'Veja o motivo, ajuste a estimativa fictícia ou dispense o aviso.',
    'dispensar ver-motivo ajustar-estimativa-ficticia', alert('Margem abaixo da meta',
      'A margem de fotografia está seis pontos abaixo da meta.', 'Os custos de captação aumentaram no período.',
      'Ajustar estimativa', 'Estimativa fictícia atualizada.')),
  analytics('G9/capacidade', 'Alerta de capacidade', 'Confira o motivo da sobrecarga e simule uma reserva.',
    'dispensar ver-motivo reservar-freelancer-ficticio', alert('Capacidade limitada',
      'A equipe de pós-produção tem 10 horas acima da capacidade.', 'Duas entregas foram antecipadas para a mesma semana.',
      'Reservar freelancer', 'Reserva fictícia registrada.')),
  analytics('G10/recorrencia', 'Alerta de contratos recorrentes', 'Confira o motivo e simule o compartilhamento.',
    'dispensar ver-motivo compartilhar-ficticiamente', alert('Renovações próximas',
      'Dois contratos recorrentes vencem em dezembro.', 'Os clientes Aurora e Maré ainda não confirmaram a renovação.',
      'Compartilhar aviso', 'Compartilhamento fictício registrado.')),
  analytics('G11/previsao', 'Projeção de capacidade e margem', 'Altere equipe, preço e recorrência. Restaure os valores iniciais quando quiser.',
    'pessoas-na-equipe mudanca-de-preco contratos-recorrentes restaurar-cenario', forecast, 'full'),
];

const base = '/catalogo/componentes/paineis-de-conteudo/';
export const reportPanelFamilies = [
  { id: 'paineis-avancados', route: base + 'avancados', title: 'Painéis avançados',
    description: 'Explore métricas, operações e atividade do estúdio.', examples: advancedExamples },
  { id: 'paineis-estatisticos', route: base + 'estatisticas', title: 'Painéis estatísticos',
    description: 'Compare indicadores de receita, capacidade e entrega.', examples: statisticsExamples },
  { id: 'paineis-analiticos', route: base + 'analiticos', title: 'Painéis analíticos',
    description: 'Investigue tendências, avisos e projeções em cenários fictícios.', examples: analyticsExamples,
    wrapper: 'nexus-widgets nexus-feedback', modules: ['widgets', 'feedback'] },
].map(family => ({ layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'], ...family }));
