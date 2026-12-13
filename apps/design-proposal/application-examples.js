import { example } from './chart-examples.js';
import { btn, buttons } from './dashboard-examples.js';
import { choose, grid, input } from './commerce-examples.js';

const status = attr => `<p role="status" class="nexus-dashboard-status mb-0" ${attr}></p>`;
const files = [
  ['Proposta Aurora.txt', 'Documentos', 'Projetos', 'Meus arquivos', 'Em revisão'],
  ['Referência de marca.webp', 'Imagens', 'Projetos', 'Compartilhados', 'Aprovado'],
  ['Revisão operacional.webm', 'Vídeos', 'Operações', 'Compartilhados', 'Rascunho'],
  ['Pacote de entrega.zip', 'Compactados', 'Operações', 'Meus arquivos', 'Aprovado'],
];
const fileLocations = ['Todos', 'Meus arquivos', 'Compartilhados', 'Recentes', 'Favoritos', 'Lixeira', 'Projetos', 'Operações'];
const fileExamples = [
  example('AV-M021', 'G1/locais', 'Locais e pastas', 'Organize a consulta por localização, favoritos e pastas de exemplo.',
    'todos meus-arquivos compartilhados recentes favoritos lixeira pastas-de-exemplo',
    `<nav class="nexus-mail-folders" aria-label="Locais dos arquivos">${fileLocations.map((location, index) =>
      btn(location, `data-file-location="${location}" aria-pressed="${index === 0}"`)).join('')}</nav>`, 'full'),
  example('AV-M021', 'G2/lista', 'Lista e grade de arquivos', 'Busque, filtre por tipo e selecione arquivos. Adições ficam nesta sessão.',
    'lista grade busca todos documentos imagens videos compactados area-de-selecao-de-arquivos favoritar',
    `<div data-file-list>${grid(input('Buscar arquivos', 'type="search" data-file-search'),
      choose('Tipo de arquivo', ['Todos', 'Documentos', 'Imagens', 'Vídeos', 'Compactados'], 'data-file-type'),
      choose('Exibição dos arquivos', ['Lista', 'Grade'], 'data-file-view'),
      input('Adicionar arquivos locais', 'type="file" multiple data-file-upload'))}
      <ul class="nexus-app-items" role="list">${files.map(([name, type, folder, area, state], index) =>
        `<li data-file-item data-name="${name}" data-type="${type}" data-folder="${folder}" data-area="${area}" data-state="${state}" data-recent="${index < 2}">
          ${btn(name, 'data-file-open aria-pressed="false"')} <span data-file-type-label>${type}</span>
          ${btn('Favoritar ' + name, 'data-file-star aria-pressed="false"')}</li>`).join('')}</ul>
      ${status('data-file-count')}</div>`, 'full'),
  example('AV-M021', 'G3/detalhes', 'Detalhes e histórico do arquivo', 'Selecione um arquivo para acessar estado, versões e comentários.',
    'baixar-ficticiamente compartilhar lixeira rascunho em-revisao aprovado copiar-link restaurar-versao historico comentarios', `<div data-file-details>
      <p data-file-empty>Selecione um arquivo na lista.</p><div data-file-content hidden>
      <h3 data-file-heading tabindex="-1"></h3>
      ${choose('Estado do arquivo', ['Rascunho', 'Em revisão', 'Aprovado'], 'data-file-state')}
      ${buttons(btn('Baixar arquivo', 'data-file-action="download"'), btn('Simular compartilhamento', 'data-file-action="share"'),
        btn('Copiar link demonstrativo', 'data-file-action="copy"'), btn('Mover arquivo para lixeira', 'data-file-action="trash"'))}
      <label class="nexus-dashboard-field" data-file-link hidden>Link demonstrativo<input class="form-control" readonly></label>
      <details><summary>Histórico de versões</summary><ul data-file-history></ul>${btn('Restaurar versão inicial', 'data-file-action="restore"')}</details>
      <h4>Comentários</h4><ul data-file-comments></ul>
      <form data-file-comment><label class="nexus-dashboard-field">Comentário<input class="form-control" name="message" required maxlength="240"></label>
        <button class="btn btn-primary mt-2">Adicionar comentário</button></form></div>${status('data-file-feedback')}</div>`, 'full'),
];

const items = [
  ['Camiseta Vértice', 'NX-027', 'Vestuário', 8900, false], ['Tênis Horizon', 'NX-110', 'Calçados', 21900, true],
  ['Bolsa Aurora', 'NX-014', 'Acessórios', 14900, false], ['Vaso Maré', 'NX-204', 'Casa', 5200, false],
  ['Sabonete Brisa', 'NX-310', 'Beleza', 2400, true], ['Boné Farol', 'NX-042', 'Acessórios', 7800, false],
];
const salesExamples = [
  example('AV-M022', 'G1/catalogo', 'Catálogo do ponto de venda', 'Use a busca ou digite um SKU para adicionar um item à venda.',
    'busca leitura-simulada-de-sku adicionar mais-populares ordem-alfabetica todos vestuario calcados acessorios casa beleza promocao',
    `<div data-pos-catalog>${grid(input('Buscar no catálogo', 'type="search" data-pos-search'),
      choose('Categoria do ponto de venda', ['Todos', 'Vestuário', 'Calçados', 'Acessórios', 'Casa', 'Beleza', 'Promoção'], 'data-pos-filter'),
      choose('Ordenar catálogo', ['Mais populares', 'Ordem alfabética'], 'data-pos-sort'))}
      <form data-pos-scan>${grid(input('Leitura simulada de SKU', 'name="sku" required'), '<div><button class="btn btn-primary">Ler SKU</button></div>')}</form>
      <div class="nexus-record-grid">${items.map(([label, sku, group, cents, promo]) =>
        `<article class="nexus-record-card nexus-record-card-body" data-pos-item data-name="${label}" data-sku="${sku}" data-group="${group}" data-price="${cents}" data-promo="${promo}">
          <h3>${label}</h3><p class="nexus-record-meta">${sku} · ${group}${promo ? ' · Promoção' : ''}</p><p>R$ ${(cents / 100).toFixed(2).replace('.', ',')}</p>
          ${btn('Adicionar ' + label, 'data-pos-add')}</article>`).join('')}</div>${status('data-pos-catalog-status')}</div>`, 'full'),
  example('AV-M022', 'G2/venda', 'Venda em andamento', 'Gerencie itens, aplique o código NEXUS10 e simule a finalização.',
    'cliente segurar-venda limpar retomar descartar codigo-promocional meios-de-pagamento finalizacao-ficticia',
    `<div data-pos-sale>${grid(input('Cliente da venda', 'data-pos-client maxlength="80"'),
      choose('Meio de pagamento da venda', ['Pix', 'Cartão', 'Dinheiro'], 'data-pos-payment'))}
      <ul class="nexus-app-items" role="list" data-pos-cart></ul>
      ${grid(input('Código promocional', 'data-pos-code maxlength="20"'), buttons(btn('Aplicar código', 'data-pos-action="code"')))}
      <p>Total · <strong data-pos-total>R$ 0,00</strong></p>
      ${buttons(btn('Segurar venda', 'data-pos-action="hold"'), btn('Limpar venda', 'data-pos-action="clear"'), btn('Finalizar venda fictícia', 'data-pos-action="finish"'))}
      <div data-pos-held hidden><p>Venda em espera.</p>${buttons(btn('Retomar venda', 'data-pos-action="resume"'), btn('Descartar venda em espera', 'data-pos-action="discard"'))}</div>
      ${status('data-pos-feedback')}</div>`, 'full'),
];

const conversations = [
  ['Operações', 'Canais', true, 2, 'Lia', 'Precisamos revisar a fila de hoje.'],
  ['Projeto Aurora', 'Canais', false, 1, 'Bia', 'A revisão começa às 14h.'],
  ['João Alves', 'Mensagens individuais', true, 0, 'João', 'Enviei o resumo para a equipe.'],
  ['Rui Lima', 'Mensagens individuais', false, 1, 'Rui', 'Você pode conferir o cronograma?'],
];
const chatExamples = [
  example('AV-M023', 'G1/conversas', 'Canais e conversas individuais', 'Busque, filtre e crie conversas locais.',
    'busca novo-chat fixados canais mensagens-individuais contagem-nao-lida',
    `<div data-chat-list>${grid(input('Buscar conversas do chat', 'type="search" data-chat-search'),
      choose('Tipo de conversa', ['Todas', 'Fixados', 'Canais', 'Mensagens individuais'], 'data-chat-filter'))}
      <form data-chat-new>${grid(input('Nome da nova conversa', 'name="title" required maxlength="60"'), '<div><button class="btn btn-primary">Novo chat</button></div>')}</form>
      <ul class="nexus-app-items" role="list" data-chat-items>${conversations.map(([title, type, pinned, unread, sender, body]) =>
        `<li data-chat-item data-title="${title}" data-type="${type}" data-pinned="${pinned}" data-unread="${unread}" data-sender="${sender}" data-body="${body}">
          ${btn(title, 'data-chat-open aria-pressed="false"')} <span data-chat-meta></span></li>`).join('')}</ul>
      ${status('data-chat-count')}</div>`, 'full'),
  example('AV-M023', 'G2/mensagens', 'Mensagens e ações da conversa', 'Simule ligações, respostas, criação de tarefas e anexos locais.',
    'busca-na-conversa chamada-simulada video-simulado fixar desafixar responder criar-tarefa-ficticia anexar-arquivo composicao-da-mensagem',
    `<div data-chat-thread><p data-chat-empty>Selecione uma conversa.</p><div data-chat-content hidden>
      <h3 data-chat-title tabindex="-1"></h3>
      ${buttons(btn('Simular chamada', 'data-chat-action="call"'), btn('Simular vídeo', 'data-chat-action="video"'), btn('Fixar conversa', 'data-chat-action="pin"'))}
      ${input('Buscar na conversa', 'type="search" data-chat-message-search')}
      <ul class="nexus-app-items" role="list" data-chat-messages></ul>
      <form data-chat-compose><p data-chat-reply hidden></p>${btn('Cancelar resposta', 'data-chat-action="cancel" hidden')}
        <label class="nexus-dashboard-field">Mensagem do chat<textarea class="form-control" name="message" maxlength="400"></textarea></label>
        ${input('Anexar arquivo à mensagem', 'type="file" name="attachment"')}
        <button class="btn btn-primary mt-2">Adicionar mensagem local</button>
      </form></div>${status('data-chat-feedback')}</div>`, 'full'),
];
export const applicationFamilies = [
  { id: 'arquivos', title: 'Gerenciador de arquivos', description: 'Consulte arquivos, versões e comentários em uma sessão demonstrativa.', examples: fileExamples },
  { id: 'vendas', title: 'Ponto de venda', description: 'Monte um carrinho e simule atendimento, descontos e pagamento.', examples: salesExamples },
  { id: 'conversas', title: 'Conversas', description: 'Consulte canais, mensagens individuais e anexos em um chat fictício.', examples: chatExamples },
].map(family => ({ ...family, route: '/catalogo/aplicacoes/' + family.id, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] }));
