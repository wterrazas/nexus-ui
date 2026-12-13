import { columns, example } from './chart-examples.js';
import { btn, metric, money, progress, table } from './dashboard-examples.js';
import { choose, grid, input } from './commerce-examples.js';

const base = '/catalogo/relatorios/comercio';
const products = [
  ['Bolsa Aurora', 'NX-014', 'Acessórios', 'Ativos', 12, 149],
  ['Mochila Horizonte', 'NX-018', 'Acessórios', 'Ativos', 3, 219],
  ['Caderno Maré', 'NX-022', 'Papelaria', 'Rascunhos', 0, 42],
  ['Camiseta Vértice', 'NX-027', 'Vestuário', 'Ativos', 18, 89],
  ['Agenda Atlântica', 'NX-031', 'Papelaria', 'Arquivados', 2, 64],
  ['Estojo Verde', 'NX-035', 'Papelaria', 'Ativos', 0, 55],
  ['Boné Farol', 'NX-042', 'Vestuário', 'Rascunhos', 6, 78],
  ['Carteira Norte', 'NX-049', 'Acessórios', 'Ativos', 4, 96],
  ['Porta-cartões Alba', 'NX-051', 'Acessórios', 'Arquivados', 0, 62],
];
const projects = [
  ['Aurora', 'Marca', 'Em andamento', 67, '16/12', 'Lia Nunes'],
  ['Horizonte', 'Digital', 'Em revisão', 82, '17/12', 'João Alves'],
  ['Maré', 'Conteúdo', 'Em andamento', 48, '19/12', 'Bia Torres'],
  ['Alameda', 'Editorial', 'Concluídos', 100, '15/12', 'Lia Nunes'],
  ['Farol', 'Embalagem', 'Em revisão', 92, '18/12', 'Rui Lima'],
  ['Estação Norte', 'Marca', 'Concluídos', 100, '12/12', 'João Alves'],
  ['Pátio Azul', 'Digital', 'Em andamento', 39, '21/12', 'Rui Lima'],
  ['Estúdio Serra', 'Conteúdo', 'Em revisão', 78, '22/12', 'Bia Torres'],
];
const inventoryStates = ['Ativos', 'Rascunhos', 'Arquivados'];
const projectStates = ['Em andamento', 'Em revisão', 'Concluídos'];
const projectTypes = ['Marca', 'Conteúdo', 'Digital', 'Editorial', 'Embalagem'];
const stockLevel = count => count === 0 ? 'Esgotados' : count <= 4 ? 'Estoque baixo' : 'Em estoque';
const stockText = count => count === 0 ? 'Esgotado' : count <= 4 ? count + ' · estoque baixo' : String(count);
const prefix = name => name.split(' ').slice(0, 2).map(word => word[0]).join('');
const states = { Ativos: 'success', Rascunhos: 'warning', Arquivados: 'secondary', 'Em andamento': 'info', 'Em revisão': 'warning', Concluídos: 'success' };
const pill = state => `<span class="nexus-prototype-state" data-state="${states[state]}">${state}</span>`;
export const open = (name, kind = 'Detalhes') => btn(kind + ' de ' + name, 'data-record-open');
function recordActions(name, kind, archived) {
  return `<details class="nexus-dashboard-menu"><summary>Ações de ${name}</summary><div class="nexus-record-actions">
    ${open(name, kind)}
    ${archived === undefined ? btn('Registrar acompanhamento', 'data-record-follow')
      : btn(archived ? 'Restaurar rascunho' : 'Arquivar produto', 'data-record-change')}
  </div></details>`;
}
function productsMarkup(listMode) {
  const rows = products.map(([name, sku, group, state, stock, price]) => {
    const attrs = `data-record-item data-name="${name}" data-find="${name} ${sku}" data-group="${group}" data-state="${state}"
      data-stock="${stockLevel(stock)}" data-quantity="${stock}" data-price="${price}" data-detail="${sku} · ${group} · ${money(price)} · ${stockText(stock)}"`;
    if (listMode) return { attrs, cells: [name, sku, group, `<span data-record-state>${pill(state)}</span>`,
      stockText(stock), money(price), recordActions(name, 'Detalhes', state === 'Arquivados')] };
    return `<article class="nexus-record-card" ${attrs}>
      <div class="nexus-record-cover" data-group="${group}" aria-hidden="true"><span>${prefix(name)}</span></div>
      <div class="nexus-record-card-body"><p class="nexus-record-meta">${sku} · ${group}</p><h3>${name}</h3>
        <p class="nexus-record-price">${money(price)}</p><p><span data-record-state>${pill(state)}</span> · ${stockText(stock)}</p>
        ${recordActions(name, 'Prévia rápida', state === 'Arquivados')}</div>
    </article>`;
  });
  const controls = grid(input('Buscar produtos', 'type="search" data-record-search'),
    choose('Situação dos produtos', ['Todos', ...inventoryStates], 'data-record-filter="state"'),
    choose('Disponibilidade', ['Todos', 'Estoque baixo', 'Esgotados'], 'data-record-filter="stock"'),
    choose('Categoria', ['Todas', 'Acessórios', 'Papelaria', 'Vestuário'], 'data-record-filter="group"'),
    choose('Ordenar produtos', ['Nome', 'Menor preço', 'Maior estoque'], 'data-record-sort'));
  const columns = listMode ? `<fieldset class="nexus-record-columns"><legend>Colunas visíveis</legend>
    ${[[1, 'SKU'], [2, 'Categoria'], [3, 'Situação'], [4, 'Estoque'], [5, 'Preço']].map(([index, label]) =>
      `<label><input type="checkbox" class="form-check-input" data-record-column="${index}" checked> ${label}</label>`).join('')}</fieldset>` : '';
  const content = listMode ? table('Produtos do catálogo', ['Produto', 'SKU', 'Categoria', 'Situação', 'Estoque', 'Preço', 'Ações'], rows)
    : `<div class="nexus-record-grid">${rows.join('')}</div>`;
  return records(controls + columns, content, listMode ? 'paged' : 'load');
}
export function records(controls, content, pagination) {
  const footer = pagination === 'load' ? btn('Carregar mais produtos', 'data-record-more')
    : `<nav aria-label="Paginação dos resultados">${btn('Página anterior', 'data-record-step="-1"')} ${btn('Página seguinte', 'data-record-step="1"')}</nav>`;
  return `<div data-nexus-records data-record-pagination="${pagination}">${controls}${content}
    <div class="nexus-record-footer"><p role="status" class="mb-0" data-record-message></p>${footer}</div>
    <dialog class="nexus-record-dialog" aria-label="Detalhes do registro"><h3 data-record-dialog-title></h3>
      <p data-record-dialog-detail></p><p data-record-dialog-state></p>
      <form method="dialog"><button type="submit" class="btn btn-primary">Fechar detalhes</button></form>
    </dialog>
  </div>`;
}

const productMetrics = [
  ['G1/total', 'Total de produtos', 'Cadastros existentes, incluindo rascunhos e arquivados.', 'total-variacao-e-meta', '9', 'Produtos cadastrados', '+2 no mês · meta de 12'],
  ['G2/ativos', 'Produtos ativos', 'Itens ativos do catálogo demonstrativo.', 'total-variacao-e-meta', '5', 'Produtos ativos', '+1 no mês · meta de 8'],
  ['G3/estoque', 'Produtos com estoque baixo', 'Itens com uma a quatro unidades disponíveis.', 'volume-e-alerta', '3', 'Itens com estoque baixo', 'Revisar reposição'],
  ['G4/inventario', 'Valor de inventário', 'Soma do preço de catálogo multiplicado pelo estoque.', 'valor-variacao-e-limite',
    money(products.reduce((sum, [, , , , count, price]) => sum + count * price, 0)), 'Valor de catálogo em estoque', '+8% no mês · limite de R$ 8.000'],
  ['G5/margem', 'Margem média', 'Margem de referência do catálogo fictício.', 'margem-variacao-e-meta', '36%', 'Margem média', '+2 p.p. no mês · meta de 40%'],
];
function productFamily(listMode) {
  const source = listMode ? 'AV-M011' : 'AV-M012';
  const main = listMode ? ['G6/lista', 'Produtos em tabela', 'Busque por nome ou SKU, combine filtros e ajuste as colunas visíveis.',
    'busca todos ativos rascunhos arquivados estoque-baixo esgotados categoria ordenacao colunas paginacao acoes-de-linha']
    : ['G6/grade', 'Produtos em grade', 'Compare produtos por cartão, carregue mais resultados e abra a prévia.',
      'busca todos ativos rascunhos arquivados estoque-baixo esgotados categoria ordenacao carregar-mais menu-no-cartao previa-rapida'];
  return [...productMetrics.map(([key, title, description, variants, value, label, detail]) =>
    example(source, key, title, description, variants, metric(value, label, detail))),
  example(source, ...main, productsMarkup(listMode), 'full')];
}
const projectBoard = records(
  grid(input('Buscar projetos', 'type="search" data-record-search'), choose('Situação dos projetos', ['Todos', ...projectStates], 'data-record-filter="state"'),
    choose('Tipo de trabalho', ['Todos', ...projectTypes], 'data-record-filter="group"'),
    choose('Exibição dos projetos', ['Grade', 'Lista'], 'data-record-layout')),
  `<div class="nexus-record-grid">${projects.map(([name, kind, state, percent, due, owner]) =>
    `<article class="nexus-record-card" data-record-item data-name="${name}" data-find="${name} ${owner}" data-group="${kind}" data-state="${state}"
      data-detail="${kind} · ${owner} · prazo ${due} · ${percent}% concluído">
      <div class="nexus-record-card-body"><p class="nexus-record-meta">${kind} · ${due}</p><h3>${name}</h3>
        <p data-record-state>${pill(state)}</p><p>${owner}</p>${progress(percent + '% concluído', percent)}
        ${recordActions(name, 'Detalhes')}
      </div></article>`).join('')}</div>`, 'paged');
const project = (...args) => example('AV-M013', ...args);
const projectExamples = [
  project('G1/quadro', 'Quadro de projetos', 'Alterne entre grade e lista sem perder a busca, os filtros ou a página atual.',
    'grade lista todos em-andamento em-revisao concluidos tipo-de-trabalho busca menu-por-projeto paginacao', projectBoard, 'full'),
  project('G2/resumo', 'Resumo de projetos ativos', 'Acompanhe o volume de projetos em execução, revisão e encerrados.',
    'ativos em-andamento em-revisao concluidos', grid(metric('6', 'Ativos'), metric('3', 'Em andamento'), metric('3', 'Em revisão'), metric('2', 'Concluídos'))),
  project('G3/tipos', 'Projetos por tipo de trabalho', 'Distribuição dos registros por especialidade.',
    'marca conteudo digital editorial embalagem', columns('Tipos de trabalho', ['Projetos'], projectTypes.map(kind =>
      [kind, projects.filter(project => project[1] === kind).length]), { max: 4 })),
  project('G4/prazos', 'Lista de prazos próximos', 'Consulte as entregas abertas mais próximas.',
    'resumo-do-prazo-por-projeto', table('Prazos de projeto', ['Projeto', 'Prazo', 'Responsável'],
      projects.filter(project => project[2] !== 'Concluídos').map(([name, , , , due, owner]) => [name, due, owner]))),
  project('G5/equipe', 'Disponibilidade de equipe', 'Identifique quem pode receber novas demandas.',
    'avatares-com-disponibilidade', `<ul class="nexus-record-team" role="list">${[['Lia Nunes', 'Disponível'], ['João Alves', 'Em projeto'],
      ['Bia Torres', 'Disponível'], ['Rui Lima', 'Capacidade reduzida']].map(([name, state]) =>
      `<li><span aria-hidden="true">${prefix(name)}</span><div><strong>${name}</strong><small>${state}</small></div></li>`).join('')}</ul>`),
];

export const recordFamilies = [
  { id: 'lista-de-produtos', title: 'Lista de produtos', description: 'Consulte e organize o inventário em uma tabela configurável.', examples: productFamily(true) },
  { id: 'grade-de-produtos', title: 'Grade de produtos', description: 'Explore o inventário em cartões com busca, filtros e prévia rápida.', examples: productFamily(false) },
  { id: 'grade-de-projetos', title: 'Grade de projetos', description: 'Alterne a visualização da carteira e consulte prazos, tipos e disponibilidade da equipe.', examples: projectExamples },
].map(family => ({ ...family, route: base + '/' + family.id, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] }));
