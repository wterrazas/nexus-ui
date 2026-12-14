import { example } from './chart-examples.js';
import { input } from './commerce-examples.js';
import { wizard } from './form-layout-examples.js';

const bound = key => `<span data-catalog-wizard-value="${key}"></span>`;
const select = (label, name, choices) => `<label class="nexus-dashboard-field"><span>${label}</span>
  <select class="form-select" name="${name}" required>${choices.map(([value, text]) =>
    `<option value="${value}">${text}</option>`).join('')}</select></label>`;
const facts = rows => `<dl class="nexus-sale-facts mb-0">${rows.map(([label, key]) =>
  `<div><dt>${label}</dt><dd>${bound(key)}</dd></div>`).join('')}</dl>`;
const workflow = (type, panels) => `<div data-catalog-wizard="${type}">${wizard(panels)}</div>`;

const totalRows = [['Subtotal', 'subtotal'], ['Entrega', 'freight'], ['Total', 'total']];
const checkout = [
  example('AV-M071', 'G1/compra', 'Compra fictícia em etapas', 'Monte um pedido de kits de papelaria e revise a entrega e o pagamento de exemplo.',
    'carrinho entrega pagamento revisao resultado', workflow('checkout', [
      ['Carrinho', '<p class="mb-0">Kit de papelaria Aurora · R$ 48,00 por unidade</p>' +
        input('Quantidade de kits', 'name="quantity" type="number" min="1" max="20" value="1" required')],
      ['Entrega', select('Forma de entrega', 'shipping', [['', 'Selecione uma opção'], ['delivery', 'Entrega fictícia · R$ 12,00'], ['pickup', 'Retirada no estúdio · grátis']])],
      ['Pagamento', select('Pagamento de teste', 'payment', [['', 'Selecione uma opção'], ['pix', 'Pix simulado'], ['card', 'Cartão de teste']])],
      ['Revisão', facts([['Kits', 'quantity'], ...totalRows, ['Pagamento', 'payment']])],
      ['Resultado', '<p class="mb-0">Selecione Concluir para registrar o pedido nesta demonstração.</p>'],
    ]), 'wide'),
  example('AV-M071', 'G2/resumo', 'Resumo lateral de compra', 'Confira os valores à medida que o pedido muda.',
    'resumo-do-pedido retorno-de-sucesso', facts(totalRows) + '<p class="nexus-dashboard-status mb-0" data-checkout-confirmation></p>', 'narrow'),
];

const listing = [
  example('AV-M072', 'G1/anuncio', 'Cadastro de anúncio em etapas', 'Preencha o anúncio de um imóvel fictício e revise a prévia antes de concluir.',
    'dados-basicos localizacao espaco fotos preco publicacao-ficticia', workflow('listing', [
      ['Dados básicos', input('Título do anúncio', 'name="title" maxlength="80" required')],
      ['Localização', select('Localização fictícia', 'district', [['', 'Selecione um bairro de exemplo'], ['oliveiras', 'Vila das Oliveiras'], ['estacao', 'Estação do Lago']])],
      ['Espaço', input('Área em metros quadrados', 'name="area" type="number" min="1" max="10000" required')],
      ['Fotos', select('Conjunto de fotos fictícias', 'photos', [['', 'Selecione um conjunto'], ['interior', 'Interior e planta'], ['facade', 'Fachada e varanda']])],
      ['Preço', input('Preço em reais', 'name="price" type="number" min="1" max="100000000" step="0.01" required')],
      ['Publicação fictícia', '<p class="mb-0">Selecione Concluir para simular a publicação do anúncio.</p>'],
    ]), 'full'),
  example('AV-M072', 'G2/previa', 'Prévia de conteúdo do anúncio', 'A prévia acompanha os campos do assistente.',
    'titulo-e-resumo-da-oferta', `<div>
      <h3 class="h5">${bound('title')}</h3>${facts([['Localização', 'district'], ['Área', 'area'], ['Fotos', 'photos'], ['Preço', 'price']])}
    </div>`),
  example('AV-M072', 'G3/qualidade', 'Indicador de completude', 'Acompanhe o preenchimento dos cinco campos do anúncio.',
    'progresso-de-qualidade-do-anuncio', `<label for="listing-completeness" class="d-block">Campos preenchidos</label>
      <progress id="listing-completeness" class="w-100" value="0" max="5" data-catalog-wizard-progress></progress>
      <p class="mb-0">${bound('completeness')}</p>`),
];

const dealRows = [['Cliente', 'customer'], ['Escopo', 'scope'], ['Equipe', 'team'], ['Orçamento', 'budget'], ['Prazo', 'deadline']];
const deal = [
  example('AV-M073', 'G1/negociacao', 'Negociação fictícia em etapas', 'Monte uma proposta para um cliente de exemplo.',
    'cliente escopo equipe orcamento proposta resultado-ficticio', workflow('deal', [
      ['Cliente', select('Cliente da proposta', 'customer', [['', 'Selecione um cliente'], ['mare', 'Estúdio Maré'], ['aurora', 'Coletivo Aurora']])],
      ['Escopo', '<label class="nexus-dashboard-field"><span>Escopo da proposta</span><textarea class="form-control" name="scope" maxlength="240" rows="3" required></textarea></label>'],
      ['Equipe', select('Equipe da proposta', 'team', [['', 'Selecione uma equipe'], ['design', 'Design'], ['producao', 'Produção']])],
      ['Orçamento', input('Orçamento da proposta em reais', 'name="budget" type="number" min="1" max="10000000" step="0.01" required')],
      ['Proposta', select('Prazo estimado', 'deadline', [['', 'Selecione um prazo'], ['7', '7 dias'], ['15', '15 dias'], ['30', '30 dias']])],
      ['Resultado fictício', '<p class="mb-0">Revise o resumo e selecione Concluir para registrar a proposta nesta demonstração.</p>'],
    ]), 'wide'),
  example('AV-M073', 'G2/previa', 'Resumo contextual da proposta', 'Confira os dados à medida que a negociação avança.',
    'resumo-contextual-da-proposta', facts(dealRows), 'narrow'),
];

export const checkoutListingFamilies = [
  { id: 'nova-negociacao', route: '/catalogo/paginas/fluxos/criar-negociacao', title: 'Nova negociação',
    description: 'Prepare uma proposta fictícia em seis etapas.', examples: deal },
  { id: 'finalizacao-de-pedido', route: '/catalogo/paginas/fluxos/finalizar-pedido', title: 'Finalização de pedido',
    description: 'Simule um pedido desde o carrinho até a confirmação.', examples: checkout },
  { id: 'anuncio-de-imovel', route: '/catalogo/paginas/fluxos/anunciar-imovel', title: 'Anúncio de imóvel',
    description: 'Prepare um anúncio fictício e acompanhe a prévia e o preenchimento.', examples: listing },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['form-workflows', 'widgets'] }));
