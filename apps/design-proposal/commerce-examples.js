import { columns, example } from './chart-examples.js';
import { btn, buttons, status, action, metric, progress, select, sections, money, table } from './dashboard-examples.js';

const indicators = (...args) => example('AV-M007', ...args);
const category = (...args) => example('AV-M009', ...args);
const product = (...args) => example('AV-M010', ...args);
const wide = 'full';
const list = entries => `<ul class="nexus-dashboard-records">${entries.map(entry => `<li>${entry}</li>`).join('')}</ul>`;
const check = (label, attrs = '') => `<label><input class="form-check-input" type="checkbox" ${attrs}> ${label}</label>`;
const field = (label, control) => `<label class="nexus-dashboard-field"><span>${label}</span>${control}</label>`;
export const input = (label, attrs = '') => field(label, `<input class="form-control" ${attrs}>`);
const textarea = (label, attrs = '') => field(label, `<textarea class="form-control" rows="3" ${attrs}></textarea>`);
export const grid = (...fields) => `<div class="nexus-commerce-fields">${fields.join('')}</div>`;
export const choose = (label, values, attrs = '') => field(label, `<select class="form-select" ${attrs}>${values.map(value => `<option>${value}</option>`).join('')}</select>`);
const result = '<p class="nexus-dashboard-status mb-0" role="status" data-commerce-status></p>';
const projectRows = [
  ['Horizonte', 'Marca', 'Briefing', '14/12'], ['Aurora', 'Digital', 'Execução', '16/12'],
  ['Maré', 'Produção', 'Revisão', '18/12'], ['Alameda', 'Digital', 'Revisão', '18/12'],
];

function filteredTable(title, controls, headings, rows) {
  return `<div data-commerce-table>${grid(...controls)}${table(title, headings, rows)}${result}</div>`;
}
const indicatorExamples = [
  indicators('G1/quantidade', 'Projetos ativos', 'Carteira atual de projetos.', 'indicador-de-volume', metric('24', 'Projetos em andamento')),
  indicators('G2/prazo', 'Entregas no prazo', 'Resultado das últimas quatro semanas.', 'indicador-percentual', metric('92%', 'Entregas no prazo')),
  indicators('G3/ocupacao', 'Utilização da equipe', 'Horas alocadas em relação à capacidade.', 'indicador-de-capacidade', metric('76%', 'Capacidade utilizada')),
  indicators('G4/revisoes', 'Revisões por projeto', 'Média de rodadas por projeto concluído.', 'indicador-de-media', metric('2,4', 'Rodadas de revisão')),
  indicators('G5/cronograma', 'Cronograma de projetos por área', 'Filtre o cronograma de entregas por área.',
    'todos marca digital producao', filteredTable('Cronograma', [choose('Área do projeto', ['Todos', 'Marca', 'Digital', 'Produção'], 'data-commerce-filter="group"')],
      ['Projeto', 'Área', 'Etapa', 'Entrega'], projectRows.map(cells => ({ cells, attrs: `data-group="${cells[1]}"` }))), wide),
  indicators('G6/etapas', 'Quadro de etapas de projeto', 'Consulte os cartões organizados pela etapa atual.',
    'colunas-por-etapa cartoes-de-projeto', `<div class="nexus-commerce-columns">${['Briefing', 'Execução', 'Revisão'].map(step =>
      `<div><h3>${step}</h3>${list(projectRows.filter(row => row[2] === step).map(([name, group, , due]) => `<strong>${name}</strong><br>${group} · ${due}`))}</div>`).join('')}</div>`, wide),
  indicators('G7/capacidade', 'Capacidade da equipe', 'Compare a carga atual com uma distribuição mais equilibrada.',
    'distribuicao-atual rebalancear', sections([['Distribuição atual', [96, 81, 51]], ['Rebalancear', [78, 76, 74]]].map(([name, values]) =>
      [name, values.map((value, index) => progress(['Marca', 'Digital', 'Produção'][index] + ' · ' + value + '%', value)).join('')]), 'Distribuição da capacidade')),
  indicators('G8/tempo', 'Acompanhamento de tempo', 'Compare horas registradas por área.',
    'semana mes', sections([['Semana', [22, 30, 18]], ['Mês', [94, 114, 79]]].map(([name, values]) =>
      [name, columns('Horas · ' + name, ['Horas'], ['Marca', 'Digital', 'Produção'].map((label, index) => [label, values[index]]), { max: name === 'Mês' ? 120 : 40 })]), 'Período de tempo')),
  indicators('G9/espera', 'Pendências com clientes', 'Registre lembretes locais por projeto.',
    'cinco-registros-com-acao-de-lembrete', list(['Horizonte', 'Aurora', 'Maré', 'Alameda', 'Farol'].map(name => `${name} · ${action('Lembrar ' + name, 'Lembrete de ' + name + ' registrado.')}`)) + status),
  indicators('G10/prazos', 'Prazos da semana', 'Marque as tarefas que deseja acompanhar.',
    'seis-tarefas-selecionaveis', `<div data-commerce-table>${list(['Briefing', 'Pesquisa', 'Protótipo', 'Revisão', 'Produção', 'Entrega'].map(name => check(name, 'data-commerce-pick')))}${result}</div>`),
  indicators('G11/margem', 'Rentabilidade por projeto', 'Compare orçamento e realizado, filtre estouros e altere a ordenação.',
    'somente-estouros menor-margem maior-estouro orcamento', filteredTable('Rentabilidade', [
      choose('Escopo da rentabilidade', ['Todos', 'Somente estouros'], 'data-commerce-filter="group"'),
      choose('Ordenar rentabilidade', ['Orçamento', 'Menor margem', 'Maior estouro'], 'data-commerce-order'),
    ], ['Projeto', 'Orçamento', 'Realizado', 'Margem'], [['Aurora', 45000, 51000], ['Horizonte', 38000, 40000], ['Maré', 32000, 27000]].map(([name, budget, actual]) => {
      const margin = Math.round((budget - actual) / budget * 100);
      return { cells: [name, money(budget), money(actual), margin + '%'], attrs: `data-group="${actual > budget ? 'Somente estouros' : 'Dentro do orçamento'}"
        data-order-0="${-budget}" data-order-1="${margin}" data-order-2="${budget - actual}"` };
    })), wide),
];

const categories = [
  ['Acessórios', 'Vestuário', 'Publicadas', 48000, 12, 24],
  ['Camisetas', 'Vestuário', 'Publicadas', 35500, 8, 18],
  ['Papelaria', 'Escritório', 'Publicadas', 28300, 17, 12],
  ['Organizadores', 'Escritório', 'Ocultas', 8500, -4, 3],
  ['Kits sazonais', 'Coleções', 'Ocultas', 0, 0, 0],
];
const groups = ['Vestuário', 'Escritório', 'Coleções'];
const categoryExamples = [
  category('G1/quantidade', 'Quantidade de categorias', 'Resumo da estrutura de publicação.',
    'agrupadas publicadas ocultas', grid(metric('3', 'Grupos'), metric('3', 'Publicadas'), metric('2', 'Ocultas'))),
  category('G2/produtos', 'Produtos ativos e estoque', 'Disponibilidade da carteira de produtos.',
    'em-estoque esgotados', grid(metric('51', 'Em estoque'), metric('6', 'Esgotados'))),
  category('G3/destaque', 'Categoria com maior receita', 'Acessórios lidera a receita da demonstração.',
    'receita-participacao-e-crescimento', grid(metric(money(48000), 'Receita de acessórios'), metric('40%', 'Participação'), metric('+12%', 'Crescimento'))),
  category('G4/vazias', 'Categorias sem itens', 'Identifique lacunas antes de publicar.',
    'vazia baixa-disponibilidade', list(['Kits sazonais · sem itens', 'Organizadores · baixa disponibilidade'])),
  category('G5/arvore', 'Taxonomia de produtos', 'Expanda grupos, selecione subcategorias e edite a taxonomia local.',
    'expandir recolher selecao-coletiva adicionar-subcategoria editar-subcategoria', `<div data-commerce-tree>
      ${buttons(btn('Expandir grupos', 'data-tree-open'), btn('Recolher grupos', 'data-tree-close'), check('Selecionar todas as subcategorias', 'data-tree-all'))}
      ${groups.map(group => `<details data-tree-group><summary>${group}</summary><ul>${categories.filter(row => row[1] === group).map(([name]) =>
        `<li><label><input type="checkbox" class="form-check-input" data-tree-pick> <span>${name}</span></label> ${btn('Editar', 'data-tree-edit aria-label="Editar ' + name + '"')}</li>`).join('')}</ul></details>`).join('')}
      <form data-tree-form>${grid(choose('Grupo da subcategoria', groups, 'name="group"'), input('Nome da subcategoria', 'name="name" required maxlength="70"'))}
        <button class="btn btn-primary" type="submit">Adicionar subcategoria</button> ${btn('Cancelar edição', 'data-tree-cancel hidden')}
      </form>${result}</div>`, wide),
  category('G6/editar', 'Configuração de categoria', 'Preencha os dados e salve uma configuração nesta demonstração.',
    'nome grupo slug imagem descricao descricao-para-busca', `<form data-category-form>${grid(
      input('Nome da categoria', 'name="name" required value="Acessórios"'), choose('Grupo da categoria', groups, 'name="group"'),
      input('Slug da categoria', 'name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" value="acessorios"'),
      input('Imagem da categoria', 'name="image" type="file" accept="image/png,image/jpeg,image/webp"'),
      textarea('Descrição da categoria', 'name="description"'), textarea('Descrição para busca', 'name="search" maxlength="160"'))}
      <button class="btn btn-primary" type="submit">Salvar categoria</button>${result}</form>`, wide),
  category('G7/lista', 'Diretório de categorias', 'Pesquise, filtre, ordene e selecione linhas da lista.',
    'busca todas publicadas ocultas filtrar-por-grupo ordenar-por-receita ordenar-por-crescimento ordenar-por-itens ordenar-por-nome selecionar',
    filteredTable('Categorias cadastradas', [
      input('Buscar categoria', 'type="search" data-commerce-search'),
      choose('Publicação das categorias', ['Todas', 'Publicadas', 'Ocultas'], 'data-commerce-filter="state"'),
      choose('Grupo das categorias', ['Todos', ...groups], 'data-commerce-filter="group"'),
      choose('Ordenar categorias', ['Nome', 'Receita', 'Crescimento', 'Itens'], 'data-commerce-order'),
    ], ['Categoria', 'Grupo', 'Publicação', 'Receita', 'Crescimento', 'Itens', 'Seleção'], categories.map(([name, group, state, revenue, growth, count]) =>
      ({ attrs: `data-group="${group}" data-state="${state}" data-order-0="${name}" data-order-1="${-revenue}" data-order-2="${-growth}" data-order-3="${-count}"`,
        cells: [name, group, state, money(revenue), growth + '%', count, check('Selecionar ' + name, 'data-commerce-pick')] }))), wide),
  category('G8/desempenho', 'Desempenho por categoria', 'Compare o crescimento por grupo.',
    'grupo crescimento', sections(groups.map(group => [group, table('Desempenho · ' + group, ['Categoria', 'Crescimento'],
      categories.filter(row => row[1] === group).map(([name, , , , growth]) => [name, growth + '%']))]), 'Grupo de desempenho')),
  category('G9/atencao', 'Pendências de categoria', 'Registre o encaminhamento de uma pendência ou de uma seleção.',
    'sem-estoque vazias sem-metadados-de-busca acao-por-registro acao-em-lote',
    `<div data-commerce-table>${table('Pendências de categorias', ['Categoria', 'Pendência', 'Seleção', 'Ação'],
      [['Organizadores', 'Sem estoque'], ['Kits sazonais', 'Vazia'], ['Papelaria', 'Sem metadados de busca']].map(([name, issue]) =>
        [name, issue, check('Selecionar ' + name, 'data-commerce-pick'), btn('Encaminhar ' + name, `data-commerce-forward="${name}"`)]))}
      ${buttons(btn('Encaminhar selecionadas', 'data-commerce-forward'))}${result}</div>`, wide),
];

const productField = (label, name, attrs = '') => input(label, `name="${name}" form="nexus-product" ${attrs}`);
const productChoice = (label, name, values, attrs = '') => choose(label, values, `name="${name}" form="nexus-product" ${attrs}`);
const productText = (label, name, attrs = '') => textarea(label, `name="${name}" form="nexus-product" ${attrs}`);
const price = (label, name, attrs = '') => productField(label, name, `type="number" min="0" max="999999" step=".01" ${attrs}`);
const views = ['Principal', 'Lateral', 'Verso'];
const mediaTile = label => `<div class="nexus-commerce-media"><div data-product-image><span aria-hidden="true">◇</span></div>
  <strong>${label}</strong>${input('Texto alternativo · ' + label, 'data-product-alt maxlength="140"')}
  ${input('Imagem · ' + label, 'type="file" accept="image/png,image/jpeg,image/webp" data-product-file')}</div>`;
const productExamples = [
  product('G1/basico', 'Dados de cadastro de produto', 'Defina a identidade do produto e a descrição.',
    'nome slug marca formatacao-da-descricao', grid(
      productField('Nome do produto', 'name', 'required maxlength="90"'), productField('Slug do produto', 'slug', 'required pattern="[a-z0-9]+(-[a-z0-9]+)*"'),
      productField('Marca', 'brand'), productText('Descrição do produto', 'description', 'data-product-description')) +
      buttons(btn('Formatar seleção em negrito', 'data-product-bold')), wide),
  product('G2/midia', 'Mídia do produto', 'Adicione imagens locais e descreva seu conteúdo.',
    'imagem-principal imagem-lateral imagem-de-verso adicionar-midia texto-alternativo', `<div data-product-media>
      <div class="nexus-commerce-columns" data-product-gallery>${views.map(mediaTile).join('')}</div>
      ${buttons(btn('Adicionar mídia', 'data-product-add'))}<template>${mediaTile('Imagem adicional')}</template>${result}</div>`, wide),
  product('G3/precos', 'Preço e custos', 'Informe valores monetários em reais.',
    'preco preco-de-comparacao custo-unitario', grid(price('Preço de venda (R$)', 'price', 'required'), price('Preço de comparação (R$)', 'comparison'), price('Custo unitário (R$)', 'cost'))),
  product('G4/variantes', 'Grade de tamanhos e cores', 'Gere combinações para informar preço e estoque por variante.',
    'valores-de-tamanho valores-de-cor preco-por-combinacao estoque-por-combinacao', `<div data-product-variants>
      ${grid(input('Tamanhos, separados por vírgula', 'data-product-sizes value="P, M" maxlength="80"'),
        input('Cores, separadas por vírgula', 'data-product-colors value="Azul, Verde" maxlength="80"'))}
      ${buttons(btn('Gerar combinações', 'data-product-generate'))}
      ${table('Combinações de tamanho e cor', ['Combinação', 'Preço (R$)', 'Estoque'], [])}${result}</div>`, wide),
  product('G5/estoque', 'Estoque e expedição', 'Identifique a mercadoria, ajuste o estoque e defina o envio.',
    'sku codigo-de-barras incrementar decrementar dimensoes opcao-de-envio', grid(
      productField('SKU', 'sku', 'required maxlength="40"'), productField('Código de barras', 'barcode', 'inputmode="numeric" pattern="[0-9]*"'),
      productField('Quantidade em estoque', 'stock', 'data-product-stock type="number" min="0" step="1" value="0"'),
      ...['Altura', 'Largura', 'Profundidade'].map((label, index) => productField(label + ' (cm)', 'dimension' + index, 'type="number" min="0" step=".1"')),
      check('Exige envio', 'name="shipping" form="nexus-product"')) +
      buttons(btn('Diminuir estoque', 'data-product-step="-1"'), btn('Aumentar estoque', 'data-product-step="1"')), wide),
  product('G6/metadados', 'Configuração para busca', 'Escreva uma descrição para resultados de pesquisa.',
    'descricao sugestao', productText('Descrição para busca do produto', 'meta', 'maxlength="160" data-product-meta') +
      buttons(btn('Sugerir descrição para busca', 'data-product-suggest'))),
  product('G7/prontidao', 'Resumo de prontidão de publicação', 'Acompanhe os requisitos enquanto preenche o formulário.',
    'lista-de-condicoes-do-produto', `<ul class="nexus-dashboard-records" aria-live="polite"><li data-product-ready="name">Nome e slug pendentes</li><li data-product-ready="price">Preço pendente</li><li data-product-ready="sku">SKU pendente</li><li data-product-ready="media">Imagem principal com texto alternativo pendente</li></ul>`),
  product('G8/canais', 'Estado e canais', 'Escolha a situação do cadastro e onde o item será exibido.',
    'estado-do-produto canais-selecionaveis', grid(productChoice('Estado do produto', 'state', ['Rascunho', 'Ativo', 'Arquivado']),
      check('Loja virtual', 'name="channels" value="Loja virtual" form="nexus-product"'), check('Catálogo interno', 'name="channels" value="Catálogo interno" form="nexus-product"'))),
  product('G9/organizacao', 'Organização de catálogo', 'Classifique o produto e atribua etiquetas.',
    'categoria colecoes etiquetas', grid(productChoice('Categoria do produto', 'category', ['Acessórios', 'Camisetas', 'Papelaria']),
      productChoice('Coleção', 'collection', ['Essenciais', 'Verão', 'Edição limitada']), productField('Etiquetas', 'tags', 'placeholder="Ex.: algodão, lançamento"'))),
  product('G10/previa', 'Prévia do produto', 'Confira os dados e simule a publicação.',
    'resumo-visual-do-produto-e-acao-simulada', `<div class="nexus-commerce-preview">
      <div data-product-preview-image hidden></div>
      <div><strong data-product-preview-name>Produto sem nome</strong><p data-product-preview-info>Rascunho · Acessórios</p>
      <p data-product-preview-description></p>
      <form id="nexus-product"><button type="submit" class="btn btn-primary">Simular publicação</button>${result}</form></div></div>`, wide),
];
export const commerceFamilies = [
  { id: 'painel-de-indicadores', route: '/catalogo/relatorios/paineis/painel-de-indicadores', title: 'Painel de indicadores',
    description: 'Acompanhe capacidade, prazos e rentabilidade dos projetos.', examples: indicatorExamples },
  { id: 'categorias', route: '/catalogo/relatorios/comercio/categorias', title: 'Categorias',
    description: 'Organize a taxonomia do catálogo e consulte publicação, desempenho e pendências.', examples: categoryExamples },
  { id: 'novo-produto', route: '/catalogo/relatorios/comercio/novo-produto', title: 'Novo produto',
    description: 'Preencha o cadastro, organize mídia e variantes e confira a prévia.', examples: productExamples },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] }));
