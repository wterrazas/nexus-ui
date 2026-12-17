// The portal serializes this function for complete, offline HTML examples.
export function storefront(root, view, only = '', files = [], decorate) {
  const $ = (s) => root.querySelector(s),
    all = (s) => [...root.querySelectorAll(s)];
  const L = (s) => s.split('|'),
    E = (s) =>
      String(s ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
  const sum = (a) => a.reduce((v, x) => v + x, 0),
    range = (n) => Array.from({ length: n }, (_, i) => i);
  const fmt = (n, d = 0) =>
    Number(n).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const usd = (n) => '$' + fmt(n, 2),
    eur = (n) => '€' + fmt(n, 2),
    k = (n) => '€' + fmt(n / 1000, 1) + ' mil';
  const routes = L(
    'categorias|novo-produto|lista-de-produtos|grade-de-produtos|grade-de-projetos|transacoes|detalhe-da-transacao|vendedores|detalhe-do-vendedor|avaliacoes',
  );
  const titles = L(
    'Categorias|Adicionar produto|Produtos|Produtos|Projetos|Transações|Transação|Vendedores|Vendedor|Avaliações',
  );
  const sub = L(
    'Gerencie as categorias de produtos|Crie um anúncio para sua loja|Todos os produtos da sua loja|Explore seu catálogo em grade|Gerencie os projetos do estúdio, da proposta à entrega|Todos os pagamentos, reembolsos e repasses|Detalhes e histórico do pagamento|Todos os vendedores do marketplace|Perfil e desempenho do vendedor|Avaliações de clientes em todo o marketplace',
  );
  const groups = L('Vestuário|Calçados|Acessórios|Casa|Beleza|Promoção');
  const brands = L('Atelier Nord|Orbit Goods|Nordwear|Lume Studio|Kiln & Co');
  const people = L('Alex Reyes|Ana Petit|Sara Ortiz|Leo Park|Jon Reyes|Olivia Lane');
  const types = L('Marca|Conteúdo|Digital|Editorial|Embalagem');
  const channels = L('Loja virtual|Ponto de venda|Marketplace');
  const methods = L('Cartão|PayPal|Klarna|Apple Pay');
  const products = L(
    'Sérum facial|Calça chino|Tênis Court Low|Bota Trail|Caneca de cerâmica|Camiseta Heavy|Casaco de lã|Bolsa de lona|Anel de sinete|Chapéu bucket|Suéter Merino|Mochila de couro|Meias caneladas|Vaso escultural|Creme facial|Cachecol de lã|Camisa de linho|Gorro de lã',
  );
  const sku = L(
    'SKI-FS-274|BOT-WC-632|SNE-CLS-985|BOO-TB-255|KIT-SM-608|TOP-HT-422|OUT-WO-188|BAG-CT-187|JEW-SR-158|HAT-BH-694|TOP-MC-137|BAG-LB-133|SNE-RK-302|TOP-LS-828|BOT-SD-567|BOO-CB-424|OUT-RS-893|DEC-LT-177',
  );
  function transactionSeed() {
    const customers = [
      ['Emma Larsen', 'emma.l@mail.com'],
      ['Sofia Rossi', 'sofia.r@posta.it'],
      ['Max Wagner', 'max.w@gmail.com'],
      ['Lena Fischer', 'lena@fischer.io'],
      ['Noah Becker', 'noah.b@web.de'],
      ['Liam Schulz', 'liam@schulz.net'],
      ['Mia Hoffmann', 'mia.h@icloud.com'],
      ['Jonas Meyer', 'jm@meyer.de'],
    ];
    return [
      [0, 188, 2, 0, 1, '18 out · 21:00'],
      [1, 329, 0, 0, 1, '18 out · 19:40'],
      [2, 89, 0, 2, 0, '18 out · 16:43'],
      [3, 329, 1, 4, 0, '18 out · 15:46'],
      [4, 89, 0, 3, 0, '18 out · 12:49'],
      [0, 329, 0, 1, 1, '18 out · 11:52'],
      [5, 89, 0, 0, 0, '17 out · 20:55'],
      [6, 329, 3, 2, 0, '17 out · 19:58'],
      [7, 89, 0, 4, 0, '17 out · 16:01'],
      [1, 329, 2, 3, 1, '17 out · 15:04'],
      [2, 89, 1, 1, 0, '17 out · 12:07'],
      [3, 329, 0, 0, 0, '17 out · 11:10'],
      [4, 89, 0, 2, 0, '16 out · 20:13'],
      [0, 329, 0, 4, 1, '16 out · 19:16'],
      [5, 89, 0, 3, 0, '16 out · 16:19'],
      [6, 329, 0, 1, 0, '16 out · 15:22'],
      [7, 89, 4, 0, 0, '16 out · 12:25'],
      [1, 329, 1, 2, 1, '16 out · 11:28'],
      [0, 59, 2, 2, 2, '15 out · 21:08'],
      [5, 49, 0, 4, 2, '15 out · 18:11'],
      [6, 59, 0, 3, 2, '15 out · 17:14'],
      [7, 49, 0, 1, 2, '15 out · 14:17'],
      [1, 59, 0, 0, 2, '15 out · 13:20'],
      [2, 49, 0, 2, 2, '15 out · 10:23'],
      [3, 59, 1, 4, 2, '14 out · 21:26'],
      [4, 49, 0, 3, 2, '14 out · 18:29'],
      [0, 59, 0, 1, 2, '14 out · 17:32'],
      [5, 49, 3, 0, 2, '14 out · 14:35'],
      [6, 59, 0, 2, 2, '14 out · 13:38'],
      [7, 49, 2, 4, 2, '14 out · 10:41'],
      [1, 59, 0, 3, 2, '13 out · 21:44'],
      [2, 49, 1, 1, 2, '13 out · 18:47'],
      [3, 59, 4, 0, 2, '13 out · 17:50'],
      [4, 49, 0, 2, 2, '13 out · 14:53'],
      [0, 59, 0, 4, 2, '13 out · 13:56'],
      [1, 188, 0, 4, 1, '13 out · 11:36'],
    ].map(([customer, amount, status, payment, channel, time], i) => ({
      id: 48210 - i,
      name: customers[customer][0],
      email: customers[customer][1],
      portrait: [2, 0, 1, 5, 3, 4, 2, 1][customer],
      amount,
      status,
      method: payment % 4,
      mastercard: payment === 4,
      channel,
      time,
      notes: [],
    }));
  }
  const stores = [
    ['Nomad Gear', 'NG', 'Ar livre', 2024, 43, 47400, 558, 5.0, 2.9, 0],
    ['Maple Audio', 'MA', 'Eletrônicos', 2023, 26, 45600, 600, 4.1, 1.6, 0],
    ['Linen Lane', 'LL', 'Moda', 2022, 189, 43800, 654, 4.6, 7.3, 0],
    ['Kiln & Clay', 'KC', 'Casa', 2021, 172, 41900, 722, 5.0, 6.0, 0],
    ['Juniper Kids', 'JK', 'Infantil', 2025, 155, 40100, 427, 4.2, 4.7, 0],
    ['Iris Beauty', 'IB', 'Beleza', 2024, 138, 38200, 449, 4.7, 3.4, 0],
    ['Harbor Shoes', 'HS', 'Moda', 2023, 121, 36400, 479, 5.0, 2.1, 1],
    ['Gilded Bee', 'GB', 'Beleza', 2022, 104, 34600, 516, 4.3, 7.8, 2],
    ['Fjord Outdoor', 'FO', 'Ar livre', 2021, 87, 32700, 564, 4.8, 6.5, 0],
    ['Ember Tea', 'ET', 'Alimentos', 2025, 70, 30900, 329, 3.9, 5.2, 0],
    ['Driftwood', 'D', 'Casa', 2024, 53, 29000, 341, 4.4, 3.9, 0],
    ['Cloudberry', 'C', 'Beleza', 2023, 36, 27200, 358, 4.9, 2.6, 0],
    ['Basalt Bags', 'BB', 'Moda', 2022, 19, 25400, 379, 4.0, 1.3, 0],
    ['Aurora Tech', 'AT', 'Eletrônicos', 2021, 182, 23500, 405, 4.5, 7.0, 1],
    ['Fernhill', 'F', 'Beleza', 2025, 165, 21700, 231, 5.0, 5.7, 0],
    ['Mono Supply', 'MS', 'Eletrônicos', 2024, 148, 19800, 233, 4.1, 4.4, 0],
    ['Saltwater Goods', 'SG', 'Beleza', 2023, 131, 18000, 237, 4.6, 3.1, 0],
    ['Pine & Co', 'PC', 'Casa', 2022, 114, 16200, 242, 5.0, 1.8, 0],
    ['Velvet Fox', 'VF', 'Moda', 2021, 97, 14300, 247, 4.2, 7.5, 2],
    ['Okra Studio', 'OS', 'Beleza', 2025, 80, 12500, 133, 4.7, 6.2, 0],
    ['Lumen Home', 'LH', 'Casa', 2024, 63, 10600, 125, 5.0, 4.9, 1],
    ['Atelier Brun', 'AB', 'Moda', 2023, 46, 8800, 116, 4.3, 3.6, 0],
    ['Kaya Ceramics', 'KC', 'Casa', 2022, 29, 7000, 104, 4.8, 2.3, 0],
    ['Nordic Thread', 'NT', 'Moda', 2021, 12, 5100, 88, 3.9, 1.0, 0],
  ];
  const nations = L('Dinamarca|Itália|Espanha|Polônia|Suécia|Países Baixos|França|Alemanha');
  const reasons = L('Fora do assunto ou spam|Suspeita de avaliação falsa|Linguagem ofensiva|Outro');
  function seedReviews() {
    const names = L(
      'Lena K.|Marco P.|Sofie D.|Jonas B.|Amira H.|Tom W.|Elif S.|Noah V.|Mia R.|Luca F.|Ines M.|Oskar L.|Hana T.|Felix G.|Clara N.|Yusuf A.|Ida J.|Paul C.',
    );
    const titles = L(
      'A malha mais macia que já usei|Chegou lascada|Lindo, mas um pouco grande|Vale cada euro|Parou de funcionar em uma semana|Entrega rápida|Razoável pelo preço|Som excelente|Enviaram a cor errada|Presente perfeito|Roupa de cama muito macia|Zíper emperrado|Iluminação agradável|Toque suave|Alça solta|Fácil de instalar|Alças frágeis|Ótimo acabamento',
    );
    const texts = L(
      'Qualidade excelente, tamanho certo e muito quente. Já pedi outra cor.|Uma das canecas chegou com a borda lascada. A embalagem era fina demais para cerâmica.|Adorei o tecido e a cor, mas da próxima vez vou pedir um tamanho menor.|Passei uma semana de chuva em Bergen sem me molhar. Os bolsos ficam no lugar certo.|O controle de luz por toque parou de funcionar após oito dias. Ainda aguardo resposta da loja.|Chegou em dois dias e bem embalada. O tecido é bom, um pouco mais fino do que esperava.|Cumpre a função, mas as alças parecem mais frágeis do que nas fotos.|Os graves surpreendem pelo tamanho da caixa. O pareamento foi imediato.|Pedi verde-sálvia e recebi cinza. A troca levou duas semanas.|O embrulho para presente ficou lindo e o bilhete foi escrito à mão. Adorei!|O linho fica ainda mais macio depois da lavagem.|O zíper emperrou na primeira semana de uso.|A luz é agradável, mas a base ocupa espaço.|A fronha é macia e ficou perfeita no travesseiro.|A costura da alça soltou no primeiro dia.|A conexão foi rápida e a bateria durou o dia todo.|Cumpre a função, mas as alças parecem mais frágeis do que nas fotos.|A cerâmica é linda e as canecas chegaram intactas.',
    );
    const replies = L(
      'Obrigada, Lena! O verde-floresta volta ao estoque na sexta-feira.|Sentimos muito pela caneca lascada. A reposição já está a caminho e agora usamos caixas com parede dupla.||Obrigado, Jonas! Que bom que resistiu ao clima de Bergen.||||Que bom que gostou! No mês que vem, uma atualização vai incluir um equalizador.|||Obrigada, Ines! Seu comentário alegrou nossa semana.|Desculpe, Oskar. Já enviamos uma nova peça.|Obrigada pela sugestão, Hana!|Obrigada, Felix! Aproveite a nova fronha.||Obrigado, Yusuf! Ficamos felizes por saber disso.||Obrigado, Paul!',
    );
    return names.map((name, i) => ({
      name,
      title: titles[i],
      text: texts[i],
      reply: replies[i],
      verified: i % 5 !== 4,
      product: L(
        'Suéter de lã merino|Conjunto de canecas de cerâmica|Roupa de cama de linho|Parka Fjord|Luminária de mesa Halo|Fronha de seda|Mochila Trail 28 L|Caixa de som sem fio',
      )[i % 8],
      store: L(
        'Nordic Thread|Kaya Ceramics|Atelier Brun|Nordic Thread|Lumen Home|Velvet Fox|Fjord Outdoor|Maple Audio',
      )[i % 8],
      img: [5, 4, 15, 6, null, null, 11, null][i % 8],
      country: L('DE|IT|DK|NO|FR|NL|SE|AT')[i % 8],
      date:
        i < 3
          ? 'há ' + (2 + i * 9) + ' h'
          : i < 6
            ? 'Ontem'
            : i > 15
              ? '12 out'
              : 'há ' + Math.floor((i + 1) / 3) + ' dias',
      rating: [5, 2, 4, 5, 1, 4, 3, 5, 2, 5][i % 10],
      status: [4, 6, 8].includes(i) ? 1 : [2, 9, 16].includes(i) ? 2 : [5, 14].includes(i) ? 3 : 0,
      reason: reasons[[2, 9, 16].indexOf(i)],
      photos: [2, 1, 0, 2, 0, 1, 2, 0, 0, 2, 0, 0, 2, 1, 0, 2, 0, 1][i],
      helpful: 3 + ((7 * i) % 40),
    }));
  }
  const topics = L('Qualidade|Caimento e tamanho|Entrega|Preço|Embalagem|Atendimento');
  const templates = L(
    'Muito obrigado pelo carinho! Ficamos felizes que tenha gostado.|Sentimos muito pelo ocorrido. Enviamos a reposição e uma etiqueta de devolução pré-paga para seu e-mail.|Agradecemos o retorno. Atualizamos o guia de medidas para indicar que este modelo é grande. Recomendamos um tamanho menor.',
  );
  const states = L('Ativo|Rascunho|Arquivado'),
    paymentStates = L('Pago|Pendente|Reembolsado|Falhou|Em disputa'),
    sellerStates = L('Ativo|Pendente|Suspenso'),
    reviewStates = L('Publicada|A responder|Sinalizada|Oculta');
  const projectStates = L('Em andamento|Em revisão|Concluído');
  const key = 'nexus.comercio.demo.v1';
  const get = () => {
    try {
      return decorate && JSON.parse(sessionStorage.getItem(key));
    } catch {
      return null;
    }
  };
  const db = get() || {
    cats: L(
      'Camisetas|Calças|Casacos|Tênis|Botas|Bolsas|Joias|Chapéus|Cozinha|Decoração|Cuidados com a pele|Promoção',
    ).map((name, i) => ({
      name,
      group: [0, 0, 0, 1, 1, 2, 2, 2, 3, 3, 4, 5][i],
      img: [5, 1, 6, 2, 3, 11, 8, 9, 4, 13, 0, 7][i],
      amount: [48.2, 31.5, 39.8, 52.6, 18.4, 27.1, 14.3, 4.6, 9.8, 7.2, 16.9, 0][i],
      count: [142, 96, 58, 74, 31, 44, 88, 22, 37, 29, 53, 0][i],
      out: [3, 0, 5, 8, 0, 0, 2, 0, 0, 1, 4, 0][i],
      change: [12, 6, -4, 18, -9, 9, 3, -2, 5, 1, 22, 0][i],
      live: ![4, 9].includes(i),
      desc: 'Conheça a seleção de ' + name.toLowerCase() + ' dos nossos criadores.',
      seo:
        i % 2
          ? ''
          : 'Compre ' +
            name +
            ' na Loja Nexus. Novidades, mais vendidos e devolução gratuita em até 30 dias.',
    })),
    products: [
      ...products.slice(0, 12),
      ...L(
        'Tênis de malha|Camisa de linho|Calça jeans com ourela|Bota Chelsea|Jaqueta impermeável|Manta de linho',
      ),
    ].map((name, i) => ({
      name,
      sku: sku[i],
      img: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 2, 5, 1, 3, 6, 15][i],
      unavailable: [0, 0, 1, 2, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 2, 5, 0, 0][i],
      brand: brands[[1, 2, 0, 2, 4, 4, 0, 4, 3, 4, 3, 0, 1, 3, 0, 0, 1, 3][i]],
      cat: [10, 1, 3, 4, 8, 0, 2, 5, 6, 7, 0, 5, 3, 0, 1, 4, 2, 9][i],
      stock: [38, 14, 14, 4, 64, 130, 4, 24, 11, 0, 50, 3, 32, 23, 3, 0, 13, 9][i],
      price: [49, 99, 129, 189, 28, 39, 329, 59, 119, 45, 89, 229, 110, 79, 149, 169, 199, 89][i],
      margin: [71, 63, 61, 56, 70, 73, 57, 72, 70, 71, 68, 56, 59, 67, 58, 56, 61, 63][i],
      sold: [194, 192, 185, 175, 168, 162, 108, 107, 78, 74, 57, 53, 42, 28, 11, 0, 0, 0][i],
      status: i < 14 ? 0 : i === 14 ? 2 : 1,
    })),
    projects: L(
      'Atelier — Direção de marca|Lume — Campanha de produto|Nova — Reformulação do site|Orbi — Identidade visual|Kiln — Sistema de embalagens|Halden — Relatório anual|Forma — Amostra tipográfica|Pique — Kit para redes sociais|Mira — Projeto editorial|Tessel — Interface do aplicativo|Orbit — Campanha|Nord — Sinalização de loja',
    ).map((name, i) => ({
      name,
      client: L(
        'Atelier Co.|Lume Studio|Nova Agency|Orbi Labs|Kiln & Co|Halden|Forma Type|Pique|Mira Mag|Tessel|Orbit Goods|Nordwear',
      )[i],
      type: [0, 1, 2, 0, 4, 3, 0, 1, 3, 2, 1, 0][i],
      progress: [87, 64, 42, 96, 31, 100, 78, 55, 100, 23, 70, 12][i],
      due: '2026-' + L('10-29|11-02|11-07|10-25|11-15|10-05|11-11|11-19|09-27|11-25|11-23|12-03')[i],
      cover: i,
      team: [
        [0, 1, 2],
        [0, 1, 2],
        [2, 1, 3],
        [0, 1, 2],
        [3, 2],
        [1, 0],
        [0],
        [2, 3],
        [5],
        [3, 4],
        [2, 4],
        [1, 0],
      ][i],
      lead: [0, 0, 2, 0, 3, 1, 0, 2, 5, 3, 2, 1][i],
      status: [0, 0, 0, 1, 0, 2, 1, 0, 2, 0, 1, 0][i],
    })),
    tx: transactionSeed(),
    latest: {
      id: 48207,
      name: 'Emma Larsen',
      amount: 330,
      status: 0,
      method: 0,
      channel: 0,
      notes: ['Pagamento autorizado.', 'Envio expresso confirmado.'],
    },
    sellers: seedSellers(),
    reviews: seedReviews(),
    templates: [...templates],
    uses: [128, 64, 31],
  };
  if (!db.reviews[0]?.title) db.reviews = seedReviews();
  function seedSellers(previous = []) {
    return stores.map(
      ([name, initials, category, since, count, amount, orders, rating, returns, status], i) => {
        const old = previous.find((x) => x.name === name);
        return {
          name,
          initials,
          category,
          since,
          count,
          amount,
          orders,
          rating,
          returns,
          status: old?.status ?? status,
          nation: i % 8,
          balance: old?.payouts.length ? old.balance : Math.round(amount * 0.42),
          notes: old?.notes || [],
          payouts: old?.payouts || [],
          inventory:
            old?.inventory ??
            [12, 10, 9, 16, 7, 1, 6, 15].map((img, j) => ({
              img: img % 16,
              name: products[img],
              price: [24, 89, 29, 119, 59, 99, 329, 69][j],
              stock: [210, 42, 120, 6, 4, 15, 8, 12][j],
              hidden: j >= 6,
            })),
        };
      },
    );
  }
  if (!db.sellers[0].initials) db.sellers = seedSellers(db.sellers);
  function save() {
    if (decorate)
      try {
        sessionStorage.setItem(key, JSON.stringify(db));
      } catch {
        return false;
      }
    return true;
  }
  const param = new URLSearchParams(location.search);
  let record = decorate ? param.get('id') : null;
  let state = view === 14 && decorate ? { find: param.get('cliente') || '' } : {},
    selected = new Set(),
    page = 0,
    limit = 10,
    actions = [],
    charts = [],
    chartJobs = [],
    entry,
    editCat,
    photo = 0,
    grid = true;
  root.className = 'studio shop';
  const act = (fn) => actions.push(fn) - 1;
  const btn = (text, fn, cls = '', aria = '') =>
    '<button type="button" class="' +
    cls +
    '" data-a="' +
    act(fn) +
    '"' +
    (aria ? ' aria-label="' + E(aria) + '"' : '') +
    '>' +
    text +
    '</button>';
  const sm = (text) => '<small>' + text + '</small>',
    big = (text) => '<strong>' + text + '</strong>',
    tag = (text, i = 0) => '<span class="tag t' + i + '">' + E(text) + '</span>';
  const line = (...cells) =>
      '<div class="line">' +
      cells.map((cell) => (String(cell).startsWith('<') ? cell : '<span>' + cell + '</span>')).join('') +
      '</div>',
    wrap = (...cells) => '<div class="wrap">' + cells.join('') + '</div>';
  const pic = (i, cls = '', url = '') =>
    '<span class="photo ' +
    cls +
    '" style="--x:' +
    ((i % 4) * 100) / 3 +
    '%;--y:' +
    (Math.floor(i / 4) * 100) / 3 +
    '%' +
    (/^data:image\/(jpeg|png|webp);base64,[a-zA-Z0-9+/=]+$/.test(url)
      ? ';background-image:url(' + url + ');background-size:cover'
      : '') +
    '"></span>';
  if (!db.tx[0]?.email) db.tx = transactionSeed();
  const svg = (path) =>
    '<svg aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="' +
    path +
    '"/></svg>';
  const avatar = (i) =>
    '<i class="face" style="background-position:' + (i % 3) * 50 + '% ' + (i % 6 > 2 ? 100 : 0) + '%"></i>';
  const bar = (pct, c = 'var(--accent)') =>
    '<div class="track"><i style="width:' +
    Math.max(0, Math.min(pct, 100)) +
    '%;background:' +
    c +
    '"></i></div>';
  const input = (key, value, placeholder = '', type = 'text', extra = '') =>
    '<input data-f="' +
    key +
    '" type="' +
    type +
    '" placeholder="' +
    E(placeholder) +
    '" aria-label="' +
    E(placeholder || key) +
    '" value="' +
    E(value) +
    '" ' +
    extra +
    '>';
  const area = (key, value, label, max = 900) =>
    '<textarea data-f="' +
    key +
    '" aria-label="' +
    E(label) +
    '" maxlength="' +
    max +
    '">' +
    E(value) +
    '</textarea>';
  const options = (key, values, index = 0, label = 'Filtro') =>
    '<select data-f="' +
    key +
    '" aria-label="' +
    E(label) +
    '">' +
    values
      .map(
        (t, i) => '<option value="' + i + '" ' + (i === +index ? 'selected' : '') + '>' + E(t) + '</option>',
      )
      .join('') +
    '</select>';
  const field = (label, control) => '<label class="field">' + label + control + '</label>';
  const check = (text, on, fn) =>
    '<label class="tick"><input type="checkbox" ' +
    (on ? 'checked' : '') +
    ' data-c="' +
    act(fn) +
    '">' +
    E(text) +
    '</label>';
  const table = (head, rows) =>
    '<div class="sheet"><table><thead><tr>' +
    L(head)
      .map((x) => '<th>' + x + '</th>')
      .join('') +
    '</tr></thead><tbody>' +
    rows.map((r) => '<tr>' + r.map((x) => '<td>' + x + '</td>').join('') + '</tr>').join('') +
    '</tbody></table>' +
    (rows.length ? '' : sm('Nenhum resultado.')) +
    '</div>';
  const menu = (label, items, aria = '') =>
    '<details class="dropdown"><summary aria-label="' +
    E(aria || label) +
    '">' +
    label +
    '</summary><div>' +
    items.map(([t, fn]) => btn(t, fn)).join('') +
    '</div></details>';
  const card = (id, title, body, span = 12, cls = '') =>
    only && only !== id
      ? ''
      : '<section id="exemplo-' +
        id +
        '" class="component-example ' +
        cls +
        '" data-key="' +
        id +
        '" style="--span:' +
        (only ? 12 : span) +
        '"><h2>' +
        title +
        '</h2>' +
        body +
        '</section>';
  const column = (span, ...items) =>
    only ? items.join('') : '<div class="stack" style="--span:' + span + '">' + items.join('') + '</div>';
  const kpis = (items) => {
    const html = items
      .map(([id, title, value, desc, pct], i) =>
        card(
          id,
          title,
          big(value) +
            sm(desc) +
            (pct != null ? bar(pct, ['#8ed3dd', '#8ed3dd', '#ffb653', '#b5a2eb', '#66dbaf'][i]) : ''),
          12,
          'kpi',
        ),
      )
      .join('');
    return only ? html : '<div class="kpis" style="--cols:' + items.length + '">' + html + '</div>';
  };
  const head = (tools) =>
    only
      ? ''
      : '<header><h1>' +
        titles[view - 9] +
        '</h1><small>' +
        sub[view - 9] +
        '</small><div class="tools">' +
        tools +
        '</div></header>';
  const set = (key, val) => {
    state[key] = val;
    page = 0;
    draw();
  };
  const tabs = (key, labels) =>
    wrap(...labels.map((t, i) => btn(E(t), () => set(key, i), (state[key] || 0) === i ? 'chosen' : '')));
  const search = (label) => input('find', state.find || '', label, 'search');
  const matches = (...args) =>
    args
      .join(' ')
      .toLocaleLowerCase()
      .includes((state.find || '').toLocaleLowerCase());
  const slice = (rows, n) => {
    page = Math.min(page, Math.max(0, Math.ceil(rows.length / n) - 1));
    return rows.slice(page * n, (page + 1) * n);
  };
  const pager = (rows, n) =>
    line(
      sm(
        rows.length
          ? page * n + 1 + '–' + Math.min((page + 1) * n, rows.length) + ' de ' + rows.length
          : '0 registros',
      ),
      wrap(
        ...range(Math.ceil(rows.length / n)).map((i) =>
          btn(
            i + 1,
            () => {
              page = i;
              draw();
            },
            page === i ? 'chosen' : '',
          ),
        ),
      ),
    );
  function jump(id) {
    if (only && only !== id) {
      only = id;
      draw();
    }
    $('#exemplo-' + id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function go(next, id = null) {
    if (decorate) {
      location.assign('/catalogo/relatorios/comercio/' + routes[next - 9] + (id == null ? '' : '?id=' + id));
      return;
    }
    root.removeAttribute('data-single');
    view = next;
    record = id == null ? null : String(id);
    only = '';
    state = {};
    entry = null;
    photo = 0;
    page = 0;
    selected.clear();
    draw();
    root.scrollIntoView();
  }
  function notice(text) {
    const out = $('output');
    if (out) {
      out.textContent = text;
      clearTimeout(root.toast);
      root.toast = setTimeout(() => (out.textContent = ''), 3600);
    }
  }
  function done(text) {
    const saved = save();
    draw();
    notice(saved ? text : 'Alteração apenas nesta tela. Armazenamento da aba indisponível.');
  }
  function modal(title, html, submit, confirm = 'Salvar') {
    const d = $('dialog');
    d.innerHTML =
      '<form><h2>' +
      E(title) +
      '</h2>' +
      html +
      wrap(
        btn('Cancelar', () => d.close()),
        submit ? '<button class="solid" type="submit">' + confirm + '</button>' : '',
      ) +
      '</form>';
    d.querySelector('form').onsubmit = (e) => {
      e.preventDefault();
      const data = Object.fromEntries(
        [...d.querySelectorAll('[data-f]')].map((el) => [el.dataset.f, el.value]),
      );
      d.close();
      submit?.(data);
    };
    if (!d.open) d.showModal();
  }
  function confirmAction(title, text, fn) {
    modal(title, '<p>' + E(text) + '</p>', fn, 'Confirmar');
  }
  function download(name, body, mime = 'text/plain') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: mime }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }
  function csv(name, rows) {
    download(
      name + '.csv',
      '\ufeff' +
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
          .join('\r\n'),
      'text/csv',
    );
  }
  function pick(row, label) {
    return check('', selected.has(row), (on) => {
      if (on) selected.add(row);
      else selected.delete(row);
      draw();
    }).replace('type="checkbox"', 'type="checkbox" aria-label="Selecionar ' + E(label) + '"');
  }
  const selectAll = (rows) =>
    check('Selecionar exibidos', rows.length && rows.every((x) => selected.has(x)), (on) => {
      rows.forEach((x) => (on ? selected.add(x) : selected.delete(x)));
      draw();
    });
  function bulk(items) {
    return selected.size
      ? wrap(
          tag(selected.size + ' selecionados'),
          ...items.map(([title, callback]) =>
            btn(title, () => {
              callback([...selected]);
              selected.clear();
              done('Seleção atualizada.');
            }),
          ),
          btn('Limpar', () => {
            selected.clear();
            draw();
          }),
        )
      : '';
  }
  function graph(series, labels, kind = 'bar', height = 260, unit = '€') {
    const id = chartJobs.length;
    chartJobs.push(() => {
      const el = $('[data-chart="' + id + '"]');
      if (!el) return;
      const dark = root.closest('[data-bs-theme]')?.dataset.bsTheme !== 'light';
      const target = view === 18 ? 4.5 : view === 16 && unit ? [150000, 600000, 1740000][state.period] : 0;
      const chart = new window.ApexCharts(el, {
        series,
        chart: {
          type: kind,
          sparkline: { enabled: view === 15 || (view === 16 && !unit) },
          redrawOnWindowResize: false,
          redrawOnParentResize: false,
          height,
          fontFamily: 'Urbanist Variable, sans-serif',
          foreColor: dark ? '#adb5c6' : '#475569',
          background: 'transparent',
          toolbar: { show: false },
          zoom: { enabled: false },
          stacked: kind === 'bar',
          animations: { enabled: false },
        },
        theme: { mode: dark ? 'dark' : 'light' },
        colors:
          view === 16
            ? ['#96dce6', dark ? '#dce4ef' : '#1b2433']
            : [15, 17, 18].includes(view)
              ? ['#96dce6']
              : view === 14
                ? ['#96dce6', dark ? '#e2e8f0' : '#1b2433', '#b6a7ff']
                : [dark ? '#96dce6' : '#167083', '#b8a6ee', '#fab965'],
        ...(view === 18 ? { markers: { size: 4, strokeWidth: 0 } } : {}),
        dataLabels: { enabled: false },
        grid: { strokeDashArray: 4, borderColor: dark ? '#ffffff15' : '#00000015' },
        stroke: {
          dashArray: view === 16 && unit ? [0, 5] : 0,
          width:
            view === 16 && unit ? [1.8, 1.5] : [14, 15, 16, 17].includes(view) ? 2 : kind === 'bar' ? 0 : 2.5,
          curve: 'smooth',
        },
        fill: {
          ...(view === 16 ? { type: 'solid' } : {}),
          opacity: view === 16 && unit ? [0.07, 1] : kind === 'area' ? 0.18 : 0.9,
        },
        plotOptions: { bar: { borderRadius: 3, columnWidth: '62%' } },
        xaxis: {
          categories: labels,
          axisBorder: { show: view !== 16 },
          axisTicks: { show: view !== 16 },
          labels: { show: view !== 16, rotate: 0, hideOverlappingLabels: true },
          tickAmount: view === 18 ? 12 : Math.min(10, labels.length),
        },
        annotations: {
          yaxis: target
            ? [
                {
                  y: target,
                  borderColor: [16, 18].includes(view) ? '#ffb754' : '#8d9daf',
                  label: {
                    text:
                      view === 16
                        ? 'Meta ' + (target > 1000000 ? '€1,74 mi' : k(target))
                        : 'Meta ' + unit + fmt(target, unit ? 0 : 2),
                    style: { color: '#17202c', background: '#dce4ec' },
                  },
                },
              ]
            : [],
        },
        yaxis: {
          ...(view === 18
            ? { tickAmount: 4 }
            : view === 17
              ? { tickAmount: state.period === 2 ? 5 : 4 }
              : view === 14
                ? { tickAmount: 5 }
                : view === 16 && unit
                  ? { tickAmount: [3, 6, 6][state.period] }
                  : {}),
          max:
            view === 17
              ? Math.ceil(Math.max(...series[0].data) / (state.period === 2 ? 10000 : 500)) *
                (state.period === 2 ? 10000 : 500)
              : view === 15
                ? 2
                : view === 14
                  ? 4000
                  : view === 18
                    ? 4.7
                    : target || undefined,
          min: [15, 16, 17].includes(view) ? 0 : view === 14 ? -1000 : view === 18 ? 4.3 : undefined,
          labels: {
            formatter: (v) =>
              [16, 17].includes(view) && unit
                ? v >= 1000000
                  ? '€' + fmt(v / 1000000, 2) + ' mi'
                  : k(v)
                : view === 14
                  ? unit + fmt(v / 1000, 1) + ' mil'
                  : unit + fmt(v, unit || view !== 18 ? 0 : 2),
          },
        },
        legend: { show: view !== 16, position: 'top', horizontalAlign: 'left' },
        tooltip: {
          shared: true,
          intersect: false,
          theme: dark ? 'dark' : 'light',
          y: { formatter: (v) => unit + fmt(v, view === 18 ? 2 : view === 15 || !unit ? 0 : 2) },
        },
      });
      // Evita redimensionar gráficos removidos durante a troca de tema ou página.
      let width = el.clientWidth;
      const resize = new ResizeObserver(() => {
        if (!el.isConnected || !el.clientWidth || width === el.clientWidth) return;
        width = el.clientWidth;
        chart.updateOptions({ chart: { width } }, false, false);
      });
      resize.observe(el);
      charts.push({
        destroy() {
          resize.disconnect();
          chart.destroy();
        },
      });
      chart.render();
    });
    return '<div dir="ltr" class="plot" data-chart="' + id + '"></div>';
  }
  const dates = (n) =>
    range(n).map((i) =>
      new Date(2026, 9, 19 - n + i).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }),
    );
  function sequence(total, n) {
    const raw = range(n).map((i) => 12 + ((i * 17) % 11) + Math.sin(i * 2.2) * 3);
    return raw.map((v) => Math.round((v * total) / sum(raw)));
  }
  const slug = (s) =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  const photoUpload = (name) =>
    '<label class="upload">' +
    name +
    '<input type="file" data-file accept="image/png,image/jpeg,image/webp" multiple></label>';

  function categories() {
    const cats = db.cats,
      visible = cats.filter((x) => !x.deleted),
      subs = visible.filter((x) => x !== cats[11]);
    const total = (rows, k) => sum(rows.map((x) => x[k])),
      revenue = total(visible, 'amount'),
      items = total(visible, 'count'),
      stock = total(visible, 'out');
    const money = (n) => '$' + fmt(n, 1) + ' mil',
      share = (n) => Math.round((100 * n) / (revenue || 1)) + '%',
      trend = (n) => '<span class="' + (n < 0 ? 'loss' : 'gain') + '">' + (n > 0 ? '+' : '') + n + '%</span>';
    const live = visible.filter((x) => x.live).length,
      top = visible.toSorted((a, b) => b.amount - a.amount)[0];
    const problems = [
      visible.filter((x) => x.out),
      visible.filter((x) => !x.count),
      visible.filter((x) => !x.seo.trim()),
    ];
    const pending = (i) => problems[i].filter((x) => !(i === 0 && x.ordered)),
      issues = sum(problems.map((_, i) => pending(i).length));
    const draft = (x) => ({ ...x, id: cats.indexOf(x), slug: x.slug || slug(x.name) });
    const choose = (x) => {
      editCat = draft(x);
      draw();
      jump('editar');
    };
    const create = (group) =>
      choose({
        name: 'Nova categoria',
        group,
        live: true,
        desc: '',
        seo: '',
        img: 7,
        amount: 0,
        count: 0,
        out: 0,
        change: 0,
      });
    if (!editCat && !visible.length)
      return (
        head(btn('Nova categoria', () => create(5), 'solid', 'Nova categoria')) +
        card('lista', 'Todas as categorias', sm('Nenhuma categoria.'))
      );
    editCat ??= draft(visible[0]);
    const c = editCat;
    const saveCat = () => {
      if (!c.name.trim() || !slug(c.slug)) return notice('Informe nome e URL.');
      c.slug = slug(c.slug);
      if (
        visible.some(
          (x) => cats.indexOf(x) !== c.id && (x.slug || slug(x.name)) === c.slug && x.group === c.group,
        )
      )
        return notice('Esta URL já está em uso.');
      if (c.id < 0) c.id = cats.length;
      if (cats[c.id]) Object.assign(cats[c.id], c);
      else cats.push({ ...c });
      done('Categoria salva.');
    };
    const checks = [
      ['Nome e URL', 15, c.name.trim() && slug(c.slug)],
      ['Capa', 25, c.url || c.img != null],
      ['Descrição 80+', 20, c.desc.length >= 80],
      ['SEO 120–160', 25, c.seo.length >= 120],
      ['Visível', 15, c.live],
    ];
    const score = sum(checks.map(([, pts, ok]) => (ok ? pts : 0))),
      next = checks.find((a) => !a[2]);
    const photo = (x) =>
      x.img == null && !x.url ? '<span class="thumb blank"></span>' : pic(x.img, 'thumb', x.url);
    const groupOptions = [...groups.slice(0, 5), 'Nível principal'];
    const path = 'nexus.shop/' + (c.group === 5 ? '' : slug(groups[c.group]) + '/');
    const original = c.id < 0 ? null : draft(cats[c.id]);
    const dirty = !original || Object.keys(c).some((k) => c[k] !== original[k]);
    const edit = card(
      'editar',
      c.id < 0 ? 'Nova categoria' : 'Editando ' + E(c.name),
      sm('Loja › ' + groupOptions[c.group]) +
        '<div class="ring9" style="--score:' +
        score +
        '%"><b>' +
        score +
        '</b></div>' +
        '<div class="checks9">' +
        (next
          ? 'Pode melhorar · ' + next[0] + ' vale mais ' + next[1] + ' pontos'
          : 'Tudo pronto para a loja') +
        wrap(
          ...checks.map(
            ([name, pts, ok]) =>
              '<span class="' + (ok ? 'ok' : '') + '">' + (ok ? '✓ ' : '') + name + ' +' + pts + '</span>',
          ),
        ) +
        '</div>' +
        wrap(
          field('Nome', input('name', c.name, 'Nome')),
          field('Grupo', options('group', groupOptions, c.group, 'Grupo')),
        ) +
        field(
          'URL',
          '<span class="url9"><span>' + path + '</span>' + input('slug', c.slug, 'URL') + '</span>',
        ) +
        line(
          photo(c),
          '<div>Imagem de capa' + sm('16:9 · usada na página da categoria') + '</div>',
          photoUpload('Substituir').replace(' multiple', ''),
        ) +
        field('Descrição', area('desc', c.desc, 'Descrição')) +
        sm(c.desc.length + ' caracteres · recomendamos 80 ou mais') +
        field('Descrição SEO', area('seo', c.seo, 'Descrição SEO', 160)) +
        sm(c.seo.length + ' / 160 · ideal entre 120 e 160') +
        '<div class="preview">' +
        sm('nexus.shop › ' + (c.group === 5 ? '' : slug(groups[c.group]) + ' › ') + E(c.slug)) +
        '<b>' +
        E(c.name) +
        ' — Loja Nexus</b><p>' +
        E(c.seo) +
        '</p></div>' +
        check('Publicada na loja', c.live, (v) => {
          c.live = v;
          draw();
        }) +
        '<footer>' +
        sm(dirty ? 'Alterações não salvas' : 'Todas as alterações salvas') +
        btn('Descartar', () => {
          editCat = cats[c.id] ? draft(cats[c.id]) : null;
          draw();
        }) +
        btn('Salvar', saveCat, 'solid') +
        '</footer>',
      5,
    );
    const update = (x, fields) => {
      const old = draft(x);
      Object.assign(x, fields);
      if (c.id === old.id) for (const k in fields) if (c[k] === old[k]) c[k] = fields[k];
    };
    const batch = () =>
      bulk([
        ['Publicar', (a) => a.forEach((x) => update(x, { live: true }))],
        ['Ocultar', (a) => a.forEach((x) => update(x, { live: false }))],
        [
          'Excluir',
          (a) => {
            a.forEach((x) => (x.deleted = true));
            if (cats[c.id]?.deleted) editCat = null;
          },
        ],
      ]);
    const closed = (state.closed ??= new Set()),
      treeRows = [],
      expanded = subs.filter((x) => !closed.has(x.group));
    const badge = (on) => tag(on ? 'Publicada' : 'Oculta', +!on);
    const byGroup = groups.map((_, i) => subs.filter((x) => x.group === i));
    groups.forEach((g, i) => {
      const children = byGroup[i],
        amount = total(children, 'amount'),
        out = total(children, 'out');
      const change = amount ? Math.round(sum(children.map((x) => x.amount * x.change)) / amount) : 0;
      treeRows.push([
        '',
        wrap(
          btn(
            closed.has(i) ? '›' : '⌄',
            () => {
              closed.has(i) ? closed.delete(i) : closed.add(i);
              draw();
            },
            'round',
            g,
          ),
          photo(children[0] || cats[11]),
          '<div><b>' +
            g +
            '</b>' +
            sm(children.length ? children.length + ' subcategorias · ' + out + ' esgotados' : 'Grupo vazio') +
            '</div>',
        ),
        amount ? money(amount) + ' ' + trend(change) : '—',
        total(children, 'count'),
        badge(i !== 5 || cats[11].live),
        btn('＋', () => create(i), 'round', 'Adicionar em ' + g),
      ]);
      if (!closed.has(i))
        for (const x of children)
          treeRows.push([
            pick(x, x.name),
            wrap(
              photo(x),
              '<div>' +
                btn(E(x.name), () => choose(x), 'plain') +
                sm(x.out ? x.out + ' esgotados' : 'Em estoque') +
                '</div>',
            ),
            money(x.amount) + ' ' + trend(x.change),
            x.count,
            badge(x.live),
            btn('✎', () => choose(x), 'round', 'Editar ' + x.name),
          ]);
    });
    const tree = card(
      'arvore',
      'Árvore de categorias',
      sm(
        '6 grupos · ' + subs.length + ' subcategorias · ' + subs.filter((x) => x.live).length + ' publicadas',
      ) +
        btn(
          closed.size ? 'Expandir tudo' : 'Recolher tudo',
          () => {
            state.closed = closed.size ? new Set() : new Set(range(6));
            draw();
          },
          'corner',
        ) +
        batch() +
        table(
          selectAll(expanded)
            .replace('Selecionar exibidos', '')
            .replace('type="checkbox"', 'type="checkbox" aria-label="Selecionar subcategorias"') +
            '|Nome|Receita · 30 d|Itens|Estado|',
          treeRows,
        ),
      7,
    );
    const rows = visible
      .filter(
        (x) =>
          matches(x.name) &&
          (!state.filter || x.live === (state.filter === 1)) &&
          (!state.groupFilter || x.group === state.groupFilter - 1),
      )
      .sort(
        (a, b) =>
          [b.amount - a.amount, b.change - a.change, b.count - a.count, a.name.localeCompare(b.name)][
            state.sort || 0
          ],
      );
    const list = card(
      'lista',
      'Todas as categorias',
      sm(
        visible.length + ' categorias · ' + live + ' publicadas · ' + money(revenue) + ' nos últimos 30 dias',
      ) +
        wrap(
          search('Buscar categorias'),
          tabs('filter', [
            'Todas ' + visible.length,
            'Publicadas ' + live,
            'Ocultas ' + (visible.length - live),
          ]),
          options('groupFilter', ['Todos os grupos', ...groupOptions], state.groupFilter, 'Filtrar grupo'),
          options(
            'sort',
            ['Receita', 'Crescimento', 'Itens', 'Nome'].map((x) => 'Ordenar por ' + x),
            state.sort,
            'Ordenar',
          ),
        ) +
        selectAll(rows).replace('Selecionar exibidos', 'Selecionar todas as exibidas') +
        batch() +
        '<div class="tiles">' +
        (rows
          .map(
            (x) =>
              '<article><div class="crop9">' +
              (x.img != null || x.url ? pic(x.img, 'cover', x.url) : '') +
              '</div>' +
              wrap(pick(x, x.name), groupOptions[x.group]) +
              '<h3>' +
              E(x.name) +
              '</h3>' +
              line('<b>' + money(x.amount) + '</b>', trend(x.change), sm(x.count + ' itens')) +
              bar(parseInt(share(x.amount)), '#97dce7') +
              sm(share(x.amount) + ' da loja') +
              wrap(
                btn('Editar', () => choose(x)),
                btn('Duplicar', () =>
                  choose({
                    ...x,
                    name: x.name + ' (cópia)',
                    slug: slug(x.name) + '-2',
                    amount: 0,
                    count: 0,
                    out: 0,
                    change: 0,
                    live: false,
                  }),
                ),
                btn(x.live ? 'Ocultar' : 'Publicar', () => {
                  update(x, { live: !x.live });
                  done('Visibilidade atualizada.');
                }),
              ) +
              '</article>',
          )
          .join('') || sm('Nenhuma categoria encontrada.')) +
        '</div>',
    );
    // Each split preserves the revenue ratio of its two branches.
    const split = (vertical, ...nodes) => {
      const amount = sum(nodes.map((n) => n.amount));
      return {
        amount,
        html: amount
          ? '<div style="flex:' +
            amount +
            ';flex-direction:' +
            (vertical ? 'column' : 'row') +
            '">' +
            nodes.map((n) => n.html).join('') +
            '</div>'
          : '',
      };
    };
    const palette = [
      '#afe3ec',
      '#bfe9ef',
      '#b5e6ee',
      '#404755',
      '#858991',
      '#bdaff3',
      '#cfc5f7',
      '#dfd7fa',
      '#f6c988',
      '#f8d099',
      '#90e1b5',
    ];
    const tiles = byGroup.map((a) =>
      a
        .filter((x) => x.amount)
        .map((x) => {
          const color = state.measure
            ? x.change < 0
              ? '#f18f78'
              : '#60ca98'
            : palette[cats.indexOf(x)] || '#98dce6';
          return {
            amount: x.amount,
            html:
              '<div style="flex:' +
              x.amount +
              '">' +
              btn(
                E(x.name) +
                  (state.measure ? ' ' + (x.change > 0 ? '+' : '') + x.change + '%' : '') +
                  '<span>' +
                  E(x.name) +
                  ' · ' +
                  money(x.amount) +
                  '</span>',
                () => choose(x),
                'block9',
              ).replace('type="button"', 'type="button" style="background:' + color + '"') +
              '</div>',
          };
        }),
    );
    const map = split(
      false,
      split(true, ...tiles[0].slice(0, 2)),
      ...tiles[0].slice(2),
      split(true, ...tiles[1]),
      split(
        true,
        split(false, ...tiles[2].slice(0, 1), split(true, ...tiles[2].slice(1))),
        split(false, ...tiles.slice(3).map((a) => split(true, ...a))),
      ),
    );
    const performance = card(
      'desempenho',
      'Desempenho das categorias',
      sm(
        tiles.flat().length +
          ' subcategorias em ' +
          tiles.filter((a) => a.length).length +
          ' grupos · tamanho por receita',
      ) +
        '<div class="corner">' +
        tabs('measure', ['Grupo', 'Crescimento']) +
        '</div><div class="map9">' +
        map.html +
        '</div>' +
        wrap(...tiles.map((a, i) => (a.length ? sm(groups[i] + ' ' + share(total(a, 'amount'))) : ''))),
      7,
    );
    const issue = state.issue || 0;
    const fix = (x) => {
      if (issue === 0) update(x, { ordered: true });
      if (issue === 1) update(x, { count: 1 });
      if (issue === 2)
        update(x, {
          seo:
            'Conheça ' +
            x.name +
            ' na Loja Nexus. Produtos selecionados de marcas independentes, novidades da estação e devolução gratuita em até 30 dias.',
        });
    };
    const attention = card(
      'atencao',
      'Precisa de atenção',
      sm(issues + ' pendências em ' + problems.filter((_, i) => pending(i).length).length + ' tipos') +
        wrap(
          ...['Sem estoque', 'Vazias', 'Sem SEO'].map((t, i) =>
            btn(
              t + ' ' + tag(pending(i).length, i ? 1 : 2),
              () => set('issue', i),
              issue === i ? 'current' : '',
            ),
          ),
        ) +
        line(
          sm(pending(issue).length + ' para corrigir'),
          pending(issue).length
            ? btn(
                'Corrigir todas · ' + pending(issue).length,
                () => {
                  pending(issue).forEach(fix);
                  done('Pendências resolvidas.');
                },
                'solid',
              )
            : '',
        ) +
        problems[issue]
          .map((x) =>
            line(
              photo(x),
              '<div>' +
                E(x.name) +
                sm(
                  groups[x.group] +
                    ' · ' +
                    [
                      x.out + (x.out === 1 ? ' produto sem estoque' : ' produtos sem estoque'),
                      'Sem produtos',
                      'Sem descrição SEO',
                    ][issue],
                ) +
                '</div>',
              !issue && x.ordered
                ? tag('Reposição solicitada')
                : btn(['Repor', 'Adicionar produtos', 'Escrever'][issue], () => {
                    if (issue === 2) return choose(x);
                    if (issue === 1) return go(10, 'cat-' + cats.indexOf(x));
                    fix(x);
                    done('Reposição solicitada.');
                  }),
            ),
          )
          .join(''),
      5,
    );
    return (
      head(
        btn(issues + ' pendências', () => jump('atencao')) +
          btn('Nova categoria', () => create(5), 'solid', 'Nova categoria'),
      ) +
      kpis([
        [
          'quantidade',
          'Categorias',
          subs.length + 6,
          '6 grupos · ' + (live + 5) + ' publicadas · ' + (visible.length - live) + ' ocultas',
        ],
        [
          'produtos',
          'Produtos ativos',
          fmt(Math.max(0, items - 60)),
          Math.round((100 * (items - stock)) / (items || 1)) +
            '% de ' +
            items +
            ' em estoque · ' +
            stock +
            ' esgotados',
        ],
        [
          'destaque',
          'Principal categoria',
          E(top?.name || '—'),
          top ? '↑ ' + money(top.amount) + ' · ' + top.change + '% · ' + share(top.amount) + ' da loja' : '—',
        ],
        [
          'vazias',
          'Vazias',
          problems[1].length,
          (problems[1].length ? problems[1].map((x) => E(x.name)).join(', ') + ' vazia · ' : '') +
            visible
              .filter((x) => x.count && x.count < 30)
              .map((x) => E(x.name))
              .join(' e ') +
            ' < 30',
        ],
      ]) +
      tree +
      edit +
      list +
      performance +
      attention
    );
  }
  const blank = () => ({
    name: '',
    slug: '',
    brand: 0,
    desc: '',
    tags: ['novidade'],
    seo: '',
    cat: record?.startsWith('cat-') ? +record.slice(4) + 1 : 0,
    price: '',
    cost: 42,
    compare: '',
    vat: true,
    sizes: ['38', '40', '42'],
    colors: ['Preto', 'Areia'],
    variants: {},
    sku: '',
    weight: 0.9,
    length: 34,
    width: 22,
    height: 13,
    alert: 5,
    status: 0,
    channels: [true, true, false],
    collections: [false, false, false, true],
    media: range(9).map((_, i) => ({ img: 2, angle: i, alt: '', role: +!!i })),
    shipping: 0,
  });
  function initProduct() {
    const orig = record && !record.startsWith('cat-') ? db.products[+record] : null;
    return orig
      ? {
          ...blank(),
          ...structuredClone(orig),
          media: structuredClone(orig.media) || [{ img: orig.img, alt: orig.name, role: 0 }],
          brand: brands.indexOf(orig.brand) + 1,
          cat: orig.cat + 1,
          status: orig.scheduled ? 2 : orig.status === 0 ? 1 : 0,
          sizes: [...(orig.sizes || [])],
          tags: [...(orig.tags || [])],
          plainStock: orig.stock,
          slug: orig.slug || slug(orig.name),
        }
      : blank();
  }
  // Only persist text, formatting tags and validated links from the rich editor.
  function safeDescription(html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    function clean(node) {
      if (node.nodeType === 3) return E(node.textContent);
      const inner = [...node.childNodes].map(clean).join('');
      const name = node.localName;
      if (name === 'br') return '<br>';
      if (name === 'a' && /^https?:\/\//i.test(node.getAttribute('href')))
        return '<a href="' + E(node.href) + '">' + inner + '</a>';
      if (['b', 'i', 'u', 'div', 'ol', 'ul', 'li', 'p'].includes(name))
        return '<' + name + '>' + inner + '</' + name + '>';
      return inner;
    }
    return clean(template.content);
  }
  function editor(product) {
    const format = (command) => {
      const box = $('.rich');
      box.focus();
      const value = command === 'createLink' ? window.prompt('Endereço do link', 'https://') : null;
      if (command === 'createLink' && !/^https?:\/\//i.test(value)) return;
      document.execCommand(command, false, value);
    };
    const tools = [
      ['<b>B</b>', 'bold', 'Negrito'],
      ['<i>I</i>', 'italic', 'Itálico'],
      ['<u>U</u>', 'underline', 'Sublinhado'],
      ['• ≡', 'insertUnorderedList', 'Lista'],
      ['1 ≡', 'insertOrderedList', 'Lista numerada'],
      [
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2"/></svg>',
        'createLink',
        'Inserir link',
      ],
      ['T×', 'removeFormat', 'Limpar formatação'],
    ];
    return (
      'Descrição<div class="format">' +
      tools.map(([label, cmd, hint]) => btn(label, () => format(cmd), '', hint)).join('') +
      '</div><div class="rich" data-f="desc" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Descrição">' +
      safeDescription(product.rich || E(product.desc)) +
      '</div><small class="length">' +
      product.desc.length +
      ' / 120 caracteres recomendados</small>'
    );
  }
  function addProduct() {
    const p = (entry ??= initProduct()),
      inp = (name, label, type = 'text', attrs = '') =>
        field(label, input(name, p[name] ?? '', label, type, attrs)),
      num = (name, label) => inp(name, label, 'number', 'min="0" step=".01"');
    const combos = p.sizes.flatMap((s) => p.colors.map((c) => [s, c]));
    const variants = combos.map(([s, c]) => {
      const code = s + '-' + c;
      const item = (p.variants[code] ??= { stock: 4, price: '' });
      return [
        E(s) + ' / ' + E(c),
        E((p.sku || 'NEW-PROD') + '-' + s + '-' + c.slice(0, 3).toUpperCase()),
        input('vprice:' + code, item.price, 'Mesmo preço do produto', 'number', 'min="0" step=".01"'),
        input('vstock:' + code, item.stock, 'Estoque ' + code, 'number', 'min="0"'),
      ];
    });
    const stock = combos.length ? sum(combos.map((v) => +p.variants[v.join('-')].stock)) : +p.plainStock || 0;
    const criteria = [p.media.length, stock, p.desc.length >= 120, +p.price > 0, p.seo.length >= 120, p.cat],
      weights = [20, 15, 15, 20, 15, 15],
      score = sum(criteria.map((v, i) => (v ? weights[i] : 0)));
    const commit = (publish) => {
      if (
        !p.name.trim() ||
        (publish && (!p.cat || !(p.price > 0) || !p.channels.some(Boolean) || (p.status === 2 && !p.date)))
      )
        return notice('Preencha nome, preço, categoria, canal e data quando agendado.');
      const item = {
        ...structuredClone(p),

        img: p.media[0]?.img ?? 2,
        url: p.media[0]?.url,
        price: +p.price,
        cat: p.cat - 1,
        brand: brands[p.brand - 1] || 'Nexus',
        status: publish && p.status !== 2 ? 0 : 1,
        stock,
        margin,
        sku: p.sku || 'NEW-PROD',
        scheduled: publish && p.status === 2,
        sold: p.sold || 0,
      };
      if (record != null && !record.startsWith('cat-') && db.products[+record]) db.products[+record] = item;
      else {
        db.products.push(item);
        record = String(db.products.length - 1);
      }
      if (!save())
        return notice('Não foi possível salvar nesta aba. Remova fotos grandes e tente novamente.');
      if (publish) go(11);
      else notice('Rascunho salvo na lista de produtos.');
    };
    const media = p.media[photo],
      price = +p.price || 0,
      tax = p.vat ? (price * 19) / 119 : 0,
      fee = price ? price * 0.029 + 0.3 : 0,
      profit = price - tax - fee - p.cost;
    const chips = (key, title) =>
      '<div class="field">' +
      title +
      '<div class="tokens">' +
      p[key]
        .map((x, i) =>
          btn(
            E(x),
            () => {
              p[key].splice(i, 1);
              draw();
            },
            '',
            'Remover ' + x,
          ),
        )
        .join('') +
      input(key, '', '', 'text', 'maxlength="36" aria-description="Pressione Enter para adicionar"').replace(
        'aria-label="' + key + '"',
        'aria-label="' + title + '"',
      ) +
      '</div>' +
      (key === 'tags' ? sm('Até 10 · pressione Enter para adicionar') : '') +
      '</div>';
    const affix = (text, control, end = false) =>
      '<span class="affix">' +
      (end ? control : '') +
      '<span>' +
      text +
      '</span>' +
      (end ? '' : control) +
      '</span>';
    const number = (key, hint) => input(key, p[key] ?? '', hint, 'number', 'min="0" step="0.01"');
    const angles = L('Frente|Lateral|Traseira|Solado|Detalhe|Nos pés|Escala|Embalagem|Em uso');
    const angle = (x) => angles[x.angle] || 'Foto do produto';
    const picture = (x) =>
      x?.angle != null
        ? '<span class="photo shoe" role="img" aria-label="' +
          E(x.alt || angle(x)) +
          '" style="--x:' +
          (x.angle % 3) * 50 +
          '%;--y:' +
          Math.floor(x.angle / 3) * 50 +
          '%"></span>'
        : x
          ? pic(x.img, '', x.url)
          : '<div class="empty-photo">Sem foto</div>';
    const roles = ['Capa', 'Galeria', ...p.colors.map((t) => 'Variante · ' + t), 'Guia de tamanhos'];
    const amounts = [tax, fee, +p.cost, profit],
      colors = ['#666f82', '#f8b55a', '#b6a8f9', '#58d796'];
    const margin = price ? Math.round((profit * 100) / (price - tax)) : 0;
    const money = (n) => (n < 0 ? '−' : '') + usd(Math.abs(n));
    const displayPrice = price ? usd(price) : '$—';
    const collectionNames = L('Mais vendidos|Verão|Presentes|Novidades');
    const adjust = (delta) => {
      if (!combos.length) p.plainStock = Math.max(0, stock + delta);
      else {
        const row = combos.map((pair) => p.variants[pair.join('-')]).find((x) => delta > 0 || +x.stock > 0);
        if (row) row.stock = +row.stock + delta;
      }
      draw();
    };
    const statusText = (score) =>
      score === 100 ? 'Tudo pronto para publicar' : 'Faltam ' + (100 - score) + ' pontos para concluir';
    const scoreCard =
      '<div class="meter" style="--score:' +
      score +
      '%">' +
      big(score) +
      '</div>' +
      sm(statusText(score)) +
      L('Fotos|Estoque|Descrição · 120 caracteres ou mais|Preço|Metadescrição|Categoria')
        .map((x, i) => line(criteria[i] ? '✓' : '○', x, sm(weights[i] + ' pts')))
        .join('');
    const subtitle = (t) => '<div class="sub">' + sm(t) + '</div>';
    const shipping = L('Padrão|Grande porte|Digital')
      .map((t, i) =>
        btn(
          t + sm(['2–4 dias · a partir de $4,90', 'Frete a partir de $19', 'Sem envio'][i]),
          () => {
            p.shipping = i;
            draw();
          },
          p.shipping === i ? 'selected' : '',
        ),
      )
      .join('');
    return (
      head(
        btn('Descartar', () =>
          confirmAction('Descartar alterações', 'Voltar à lista de produtos?', () => go(11)),
        ) +
          btn('Salvar rascunho', () => commit(false)) +
          btn(p.status === 2 ? 'Agendar' : 'Publicar', () => commit(true), 'solid'),
      ) +
      column(
        8,
        card(
          'basico',
          'Informações básicas',
          subtitle('O que os clientes veem primeiro') +
            wrap(
              field(
                'Nome do produto',
                input('name', p.name, 'Tênis Court Low', 'text', 'maxlength="70"') +
                  sm(p.name.length + ' / 70 · inclua o tipo de produto no título'),
              ),
              field('Endereço da página', affix('/p/', input('slug', p.slug, 'tenis-court-low'))),
            ) +
            editor(p) +
            wrap(
              field('Marca', options('brand', ['Escolha uma marca', ...brands], p.brand, 'Marca')),
              chips('tags', 'Etiquetas'),
            ),
        ),
        card(
          'midia',
          'Mídia',
          subtitle(
            p.media.length +
              ' imagens · ' +
              p.media.filter((x) => x.alt).length +
              ' de ' +
              p.media.length +
              ' descritas',
          ) +
            btn(
              'Preencher textos alternativos',
              () => {
                p.media.forEach(
                  (x, i) =>
                    (x.alt ||= ((p.name || 'Tênis') + ' · ' + angle(x) + ' · ' + (i + 1)).slice(0, 125)),
                );
                draw();
              },
              'corner',
            ) +
            '<div class="media"><div><div class="thumbs">' +
            p.media
              .map((x, i) =>
                btn(
                  picture(x) + '<b>' + (i ? i + 1 : 'Capa') + '</b>',
                  () => {
                    photo = i;
                    draw();
                  },
                  photo === i ? 'chosen' : '',
                  'Foto ' + (i + 1),
                ),
              )
              .join('') +
            '</div>' +
            photoUpload(
              '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 14v7h18v-7M12 16V3m-5 5 5-5 5 5"/></svg>Arraste fotos ou clique para escolher' +
                sm('Quadradas, 1.200 px ou mais · JPG, PNG ou WebP'),
            ) +
            '</div><div>' +
            (media
              ? '<div class="selected-photo">' +
                picture(media) +
                btn(
                  '×',
                  () => {
                    p.media.splice(photo, 1);
                    photo = 0;
                    if (p.media[0]) p.media[0].role = 0;
                    draw();
                  },
                  'remove',
                  'Excluir foto',
                ) +
                '</div>' +
                line(
                  sm(E(roles[media.role] || 'Galeria') + ' · ' + angle(media)),
                  sm(media.dimensions || (media.angle != null ? '418 × 418 · 1:1' : '')),
                ) +
                field(
                  'Texto alternativo',
                  input(
                    'alt',
                    media.alt,
                    'Tênis branco de cano baixo, vista frontal',
                    'text',
                    'maxlength="125"',
                  ) + sm(media.alt.length + ' / 125 · descreva a foto'),
                ) +
                field('Função', options('role', roles, media.role, 'Função da foto'))
              : '') +
            '</div></div>',
        ),
        card(
          'precos',
          'Preços',
          subtitle('Como o preço é distribuído') +
            wrap(
              ...['price', 'compare', 'cost'].map((k, i) =>
                field(
                  ['Preço', 'Preço anterior', 'Custo por item'][i],
                  affix('$', number(k, ['129,00', '149,00', '42,00'][i])),
                ),
              ),
            ) +
            check('Preço inclui 19% de IVA', p.vat, (v) => {
              p.vat = v;
              draw();
            }) +
            '<div class="allocation">' +
            amounts
              .map(
                (n, i) =>
                  '<i style="background:' +
                  colors[i] +
                  ';width:' +
                  (price ? Math.max(0, (n / price) * 100) : 0) +
                  '%"></i>',
              )
              .join('') +
            '</div>' +
            '<div class="breakdown">' +
            L('IVA|Taxas 2,9% + $0,30|Custo|Lucro|Margem|Desconto')
              .map(
                (t, i) =>
                  '<div>' +
                  sm((i < 4 ? '<i style="background:' + colors[i] + '"></i>' : '') + t) +
                  (i < 4
                    ? money(i === 3 ? profit : -amounts[i])
                    : i === 4
                      ? price
                        ? margin + '%'
                        : '—'
                      : price && p.compare > price
                        ? fmt((1 - price / p.compare) * 100) + '%'
                        : 'Nenhum') +
                  '</div>',
              )
              .join('') +
            '</div>',
        ),
        card(
          'variantes',
          'Variantes',
          subtitle(combos.length + ' variantes · estoque total de ' + stock) +
            wrap(chips('sizes', 'Tamanho'), chips('colors', 'Cor')) +
            table('Variante|SKU|Preço|Estoque', variants),
        ),
        card(
          'estoque',
          'Estoque e envio',
          subtitle('Controle de estoque, peso e modalidade de entrega') +
            wrap(
              field('SKU', input('sku', p.sku, 'SNE-CLS-985')),
              field('Código de barras', input('barcode', p.barcode || '', 'EAN ou UPC')),
              '<div class="field">Quantidade<div class="stepper">' +
                btn('−', () => adjust(-1), '', 'Diminuir quantidade') +
                input('plainStock', stock, 'Quantidade', 'number', combos.length ? 'readonly' : 'min="0"') +
                btn('+', () => adjust(1), '', 'Aumentar quantidade') +
                '</div>' +
                sm(combos.length ? 'Soma das variantes' : '') +
                '</div>',
              num('alert', 'Alertar abaixo de'),
            ) +
            wrap(
              ...['weight', 'length', 'width', 'height'].map((k, i) =>
                field(
                  ['Peso', 'Comprimento', 'Largura', 'Altura'][i],
                  affix(i ? 'cm' : 'kg', number(k, ['Peso', 'Comprimento', 'Largura', 'Altura'][i]), true),
                ),
              ),
            ) +
            'Modalidade de entrega<div class="shipping">' +
            shipping +
            '</div>',
        ),
        card(
          'metadados',
          'Busca (SEO)',
          subtitle('Como o produto aparece no Google') +
            btn(
              'Sugerir',
              () => {
                p.seo = (
                  (p.name || 'Novo produto') +
                  ' · ' +
                  p.desc +
                  ' Confira as opções disponíveis na Loja Nexus. Escolha a sua favorita e aproveite a entrega rápida e a devolução facilitada.'
                ).slice(0, 160);
                draw();
              },
              'corner',
            ) +
            field(
              'Metadescrição',
              area('seo', p.seo, 'Metadescrição', 160) +
                sm(p.seo.length + ' / 160 · ideal entre 120 e 160 caracteres'),
            ) +
            '<div class="preview">' +
            sm('nexus.shop › ' + E(p.slug || 'novo-produto')) +
            '<h3>' +
            E(p.name || 'Novo produto') +
            ' | Nexus</h3>' +
            E(p.seo || 'Adicione uma descrição para personalizar este trecho.') +
            '</div>',
        ),
      ) +
      column(
        4,
        card('prontidao', 'Prontidão', scoreCard),
        card(
          'canais',
          'Estado e canais',
          'Estado<div class="statuses">' +
            L('Rascunho|Publicado|Agendado')
              .map((x, i) =>
                btn(
                  x,
                  () => {
                    p.status = i;
                    draw();
                  },
                  p.status === i ? 'selected' : '',
                ),
              )
              .join('') +
            '</div>' +
            (p.status === 2 ? inp('date', 'Publicação', 'datetime-local') : '') +
            'Canais de venda' +
            ['Loja virtual', 'Ponto de venda', 'Mercado digital']
              .map((x, i) => check(x, p.channels[i], (v) => (p.channels[i] = v)))
              .join(''),
        ),
        card(
          'organizacao',
          'Organização',
          field(
            'Categoria',
            options('cat', ['Escolha uma categoria', ...db.cats.map((x) => x.name)], p.cat, 'Categoria'),
          ) +
            '<div class="field">Coleções<div class="tokens">' +
            collectionNames
              .map((x, i) =>
                p.collections[i]
                  ? btn(
                      x,
                      () => {
                        p.collections[i] = false;
                        draw();
                      },
                      '',
                      'Remover ' + x,
                    )
                  : '',
              )
              .join('') +
            '<select aria-label="Adicionar coleção" data-f="collection"><option value=""> </option>' +
            collectionNames
              .map((x, i) => (p.collections[i] ? '' : '<option value="' + i + '">' + x + '</option>'))
              .join('') +
            '</select></div></div>',
        ),
        card(
          'previa',
          'Prévia ao vivo',
          '<small class="corner">Loja Nexus</small>' +
            picture(p.media[0]) +
            sm(E(brands[p.brand - 1] || 'Nexus')) +
            '<h3>' +
            E(p.name || 'Novo produto') +
            '</h3>' +
            big(displayPrice) +
            (p.sizes.length ? sm('Tamanho') + tabs('size', p.sizes) : '') +
            btn(
              'Adicionar à sacola · ' + displayPrice,
              () => notice('Produto adicionado à sacola de demonstração.'),
              'solid',
            ).replace('type="button"', price && stock ? 'type="button"' : 'type="button" disabled'),
        ),
      )
    );
  }
  function catalogue() {
    const data = db.products,
      low = (x) => x.stock > 0 && x.stock <= 5,
      byStatus = (i) => data.filter((x) => x.status === i).length;
    if (record?.startsWith('cat-')) state.category ??= +record.slice(4) + 1;
    const sortIndex = state.sort || 0,
      sortKey = ['sold', 'new', 'price', 'price', 'stock', 'sold', 'stock', 'name', 'name'][sortIndex],
      descending = [0, 1, 3, 6, 8].includes(sortIndex);
    const rows = data
      .filter(
        (x) =>
          matches(x.name, x.sku, x.brand) &&
          (!state.category || x.cat === state.category - 1) &&
          (!state.filter ||
            [true, x.status === 0, x.status === 1, x.status === 2, low(x), !x.stock][state.filter]),
      )
      .sort((a, b) => {
        const diff =
          sortKey === 'name'
            ? a.name.localeCompare(b.name, 'pt-BR')
            : sortKey === 'new'
              ? data.indexOf(a) - data.indexOf(b)
              : a[sortKey] - b[sortKey];
        return descending ? -diff : diff;
      });
    const n = view === 11 ? limit : 12,
      shown = view === 11 ? slice(rows, n) : rows.slice(0, n * (page + 1));
    const change = (items, status) => items.forEach((x) => (x.status = status));
    const exportRows = (xs) =>
      csv('produtos', [
        ['Produto', 'SKU', 'Marca', 'Preço', 'Estoque', 'Estado'],
        ...xs.map((x) => [x.name, x.sku, x.brand, x.price, x.stock, states[x.status]]),
      ]);
    const quick = (x) => {
      const i = rows.indexOf(x);
      if (view === 12) return gridQuick(x, i);
      modal(
        x.name,
        pic(x.img, '', x.url) +
          sm(E(x.sku) + ' · ' + E(x.brand)) +
          big(usd(x.price)) +
          line(tag(states[x.status], x.status), x.stock + ' unidades') +
          wrap(
            btn('‹ Anterior', () => quick(rows[(i + rows.length - 1) % rows.length])),
            btn('Editar', () => go(10, data.indexOf(x))),
            btn('Próximo ›', () => quick(rows[(i + 1) % rows.length])),
          ),
      );
    };
    const duplicate = (x) => {
      data.push({
        ...structuredClone(x),
        name: x.name + ' (cópia)',
        sku: x.sku + '-' + data.length,
        sizeStock: sizesOf(x).map((v) => v.stock),
        featured: false,
        sold: 0,
        status: 1,
      });
      state.sort = 1;
      state.filter = 0;
      page = 0;
      done('Cópia criada.');
    };
    const tools = (x) =>
      menu(
        '···',
        [
          ['Prévia rápida', () => quick(x)],
          ['Editar', () => go(10, data.indexOf(x))],
          ['Duplicar', () => duplicate(x)],
          [
            x.status ? 'Publicar' : 'Arquivar',
            () => {
              x.status = x.status ? 0 : 2;
              done('Estado atualizado.');
            },
          ],
          [
            'Excluir',
            () =>
              confirmAction('Excluir produto', x.name, () => {
                data.splice(data.indexOf(x), 1);
                selected.delete(x);
                done('Produto excluído.');
              }),
          ],
        ],
        'Ações de ' + x.name,
      );

    const columns = L('Categoria|Preço|Margem|Estoque|Variantes|Vendas 30 d|Estado');
    const visible = (state.columns ??= columns.map(() => true));
    const variant = (x) =>
      x.sizes || ([3, 4].includes(x.cat) ? L('39|40|41|42|43') : x.cat < 3 ? L('P|M|G|GG') : []);
    const gridPhoto = (x) => {
      const cover = x.media?.[0];
      if (x.url) return pic(x.img, '', x.url);
      const special = [4, 7, 8, 9].indexOf(x.img);
      const tile = (name, i, cols) =>
        '<span class="photo ' +
        name +
        '" style="--x:' +
        ((i % cols) * 100) / (cols - 1) +
        '%;--y:' +
        (Math.floor(i / cols) * 100) / (cols - 1) +
        '%"></span>';
      if (cover?.angle != null || x.img === 2) return tile('shoe-grid', cover?.angle ?? 1, 3);
      if (special >= 0) return tile('accessory-grid', special, 2);
      return pic(x.img === 10 ? 5 : x.img, 'catalog-grid');
    };
    const sizesOf = (x) =>
      variant(x).map((size, i) => {
        const stock = x.sizes
          ? sum(x.colors.map((color) => Number(x.variants[size + '-' + color]?.stock) || 0))
          : ((x.sizeStock ?? sizeStocks[x.sku])?.[i] ?? 0);
        return { size, stock };
      });
    const sizeStocks = {
      'BOT-WC-632': [4, 6, 3, 1],
      'TOP-HT-422': [30, 42, 38, 20],
      'TOP-MC-137': [12, 18, 14, 6],
      'SNE-RK-302': [8, 9, 7, 5, 3],
      'TOP-LS-828': [5, 9, 7, 2],
      'BOT-SD-567': [0, 2, 1, 0],
      'OUT-RS-893': [3, 4, 4, 2],
      'SNE-CLS-985': [6, 4, 2, 2, 0],
      'BOO-TB-255': [2, 1, 0, 1, 0],
      'OUT-WO-188': [1, 2, 1, 0],
      'BOO-CB-424': [0, 0, 0, 0, 0],
    };
    const gridQuick = (x, i) => {
      const sizes = sizesOf(x);
      const issues = [];
      if (x.status) issues.push('Não publicado · ' + states[x.status].toLowerCase());
      if (!x.stock) issues.push('Sem estoque');
      else if (low(x)) issues.push('Estoque baixo · ' + x.stock + ' restantes');
      for (const v of sizes) if (!v.stock) issues.push('Tamanho ' + E(v.size) + ' esgotado');
      const dialog = $('dialog');
      const step = (offset) => quick(rows[(i + offset + rows.length) % rows.length]);
      dialog.innerHTML =
        '<div class="grid-detail">' +
        line(
          'Prévia rápida',
          wrap(
            btn('‹', () => step(-1), '', 'Anterior'),
            btn('›', () => step(1), '', 'Próximo'),
            btn('×', () => dialog.close(), '', 'Fechar'),
          ),
        ) +
        gridPhoto(x) +
        wrap(tag(states[x.status], x.status), sm(E(db.cats[x.cat]?.name || '—'))) +
        '<h2>' +
        E(x.name) +
        '</h2>' +
        sm(E(x.sku) + ' · ' + E(x.brand)) +
        '<div class="grid-values">' +
        [usd(x.price), x.margin + '%', x.stock || 'Esgotado', x.sold]
          .map(
            (v, j) => '<div>' + sm(['Preço', 'Margem', 'Em estoque', 'Vendas em 30 dias'][j]) + v + '</div>',
          )
          .join('') +
        '</div><h3>Estoque por tamanho</h3>' +
        (sizes.length
          ? wrap(...sizes.map((v) => '<span>' + E(v.size) + sm(v.stock) + '</span>'))
          : sm('Tamanho único · ' + x.stock + ' em estoque')) +
        '<h3>Pendências</h3>' +
        (issues.length ? issues.map(sm).join('') : sm('Nenhuma pendência')) +
        wrap(
          btn('Editar produto', () => go(10, data.indexOf(x)), 'solid'),
          btn('Duplicar', () => {
            dialog.close();
            duplicate(x);
          }),
        ) +
        '</div>';
      if (!dialog.open) dialog.showModal();
      dialog.scrollTop = 0;
    };
    const cards = () => {
      const star = svg('M12 2l3 6.5 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-1z');
      const eye = svg('M2 12Q12 -4 22 12Q12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0');
      if (!shown.length) return sm('Nenhum produto encontrado.');
      return (
        '<div class="tiles">' +
        shown
          .map((x) => {
            const sizes = sizesOf(x);
            const featured = btn(
              star,
              () => {
                x.featured = !x.featured;
                done(x.featured ? 'Produto em destaque.' : 'Destaque removido.');
              },
              'feature',
              'Destacar ' + x.name,
            ).replace('type="button"', 'type="button" aria-pressed="' + !!x.featured + '"');
            return (
              '<article><div class="art">' +
              gridPhoto(x) +
              pick(x, x.name) +
              featured +
              (!x.stock ? tag('Esgotado', 2) : low(x) ? tag('Estoque baixo', 1) : '') +
              btn(eye + 'Prévia rápida', () => quick(x), 'quick') +
              '</div><div class="product-info">' +
              wrap(sm(E(x.brand)), tag(states[x.status], x.status), tools(x)) +
              '<h3>' +
              E(x.name) +
              '</h3>' +
              line(big(usd(x.price)), sm(x.stock ? x.stock + ' em estoque' : 'Esgotado')) +
              (sizes.length
                ? '<div class="size-list">' +
                  sizes
                    .map(
                      (v) =>
                        '<span title="' +
                        v.stock +
                        ' em estoque" class="' +
                        (v.stock ? '' : 'empty') +
                        '">' +
                        E(v.size) +
                        '</span>',
                    )
                    .join('') +
                  '</div>'
                : '') +
              sm(x.margin + '% de margem · ' + x.sold + ' vendas em 30 dias') +
              '</div></article>'
            );
          })
          .join('') +
        '</div>' +
        (shown.length < rows.length
          ? btn(
              'Carregar mais · ' + (rows.length - shown.length) + ' restantes',
              () => {
                page++;
                draw();
              },
              'more',
            )
          : '')
      );
    };
    const val = sum(data.map((x) => x.stock * x.price));
    const active = data.filter((x) => x.status === 0);
    const average = Math.round(sum(active.map((x) => x.margin)) / (active.length || 1));
    const filters = wrap(
      search('Buscar produtos'),
      tabs('filter', [
        'Todos ' + data.length,
        'Ativos ' + byStatus(0),
        'Rascunhos ' + byStatus(1),
        'Arquivados ' + byStatus(2),
        'Estoque baixo ' + data.filter(low).length,
        'Esgotados ' + data.filter((x) => !x.stock).length,
      ]),
      options(
        'category',
        ['Todas as categorias', ...db.cats.map((x) => x.name)],
        state.category,
        'Categoria',
      ),
      options(
        'sort',
        [
          'Mais vendidos',
          'Mais recentes',
          'Menor preço',
          'Maior preço',
          'Menor estoque',
          ...((state.sort || 0) > 4 ? ['Menos vendidos', 'Maior estoque', 'Nome A–Z', 'Nome Z–A'] : []),
        ],
        state.sort,
        'Ordenar',
      ),
    );
    const batch = bulk([
      ['Publicar', (xs) => change(xs, 0)],
      ['Rascunho', (xs) => change(xs, 1)],
      ['Arquivar', (xs) => change(xs, 2)],
      ['Exportar', exportRows],
    ]);
    const toggle =
      btn('Lista', () => go(11), view === 11 ? 'chosen' : '', 'Lista') +
      btn('Grade', () => go(12), view === 12 ? 'chosen' : '', 'Grade');
    const heading = head(
      btn(svg('M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5') + 'Exportar CSV', () => exportRows(rows)) +
        btn('Adicionar produto', () => go(10), 'solid', 'Adicionar produto'),
    );
    const metrics = [
      ['total', 'Total de produtos', data.length, 'Meta 20', data.length * 5],
      ['ativos', 'Ativos', byStatus(0), 'Meta 15', byStatus(0) / 0.15],
      ['estoque', 'Estoque baixo', data.filter(low).length, 'Máximo 3', (data.filter(low).length * 100) / 3],
      ['inventario', 'Valor do estoque', '$' + fmt(val / 1000, 1) + ' mil', 'Limite $40 mil', val / 400],
      ['margem', 'Margem média', average + '%', 'Meta 60%', average],
    ];
    const deltas = [
      data.length - 17,
      byStatus(0) - 13,
      data.filter(low).length - 4,
      Math.round((val - 30100) / 100) / 10,
      average - 64,
    ];
    const summaries = metrics
      .map(([key, title, value, goal, pct], i) => {
        const d = deltas[i],
          up = d > 0,
          good = i === 2 ? !up : up;
        const delta = i === 3 ? '$' + fmt(Math.abs(d), 1) + ' mil' : Math.abs(d) + (i === 4 ? ' pt' : '');
        const trend = d
          ? '<small class="' +
            (good ? 'positive' : 'negative') +
            '">' +
            svg(up ? 'M2 18l7-7 4 4 9-10m-6 0h6v6' : 'M2 6l7 7 4-4 9 10m-6 0h6v-6') +
            delta +
            ' vs. mês anterior</small>'
          : sm('Igual ao mês anterior');
        return card(
          key,
          title + (i === 2 && pct > 100 ? tag('Atípico', 1) : ''),
          big(value) +
            trend +
            bar(pct, ['#95dcea', '#95dcea', '#fbb75b', '#b7a5ff', '#58d593'][i]) +
            sm(goal + (i === 4 && average >= 60 ? ' ✓' : '')),
          12,
          'kpi',
        );
      })
      .join('');
    const remove = () =>
      confirmAction('Excluir produtos', 'Excluir os ' + selected.size + ' produtos selecionados?', () => {
        db.products = data.filter((x) => !selected.has(x));
        selected.clear();
        done('Produtos excluídos.');
      });
    const top = heading + (only ? summaries : '<div class="kpis" style="--cols:5">' + summaries + '</div>');
    const actionsBar = batch ? '<div class="batch">' + batch + btn('Excluir', remove) + '</div>' : '';
    if (view === 12)
      return (
        top +
        card(
          'grade',
          'Produtos',
          sm((shown.length ? 1 : 0) + '–' + shown.length + ' de ' + rows.length + ' produtos') +
            '<div class="views"><div>' +
            toggle +
            '</div></div>' +
            filters +
            selectAll(shown).replace('Selecionar exibidos', 'Selecionar todos os exibidos') +
            actionsBar +
            cards(),
        )
      );
    const sortHeader = (name, key) => {
      if (!key) return name;
      const active = sortKey === key;
      return btn(
        name + '<span aria-hidden="true">' + (active ? (descending ? '↓' : '↑') : '↕') + '</span>',
        () => {
          const desc = active ? !descending : key === 'sold';
          state.sort = { sold: desc ? 0 : 5, price: desc ? 3 : 2, stock: desc ? 6 : 4, name: desc ? 8 : 7 }[
            key
          ];
          page = 0;
          draw();
        },
        'sort-head',
        name,
      );
    };
    const ranges = (shown.length ? page * n + 1 : 0) + '–' + (page * n + shown.length) + ' de ' + rows.length;
    const choice =
      '<details class="dropdown column-menu"><summary>' +
      svg('M4 4h6v16H4zM14 4h6v16h-6z') +
      'Colunas</summary><div>' +
      sm('Mostrar colunas') +
      [0, 2, 4, 5]
        .map((i) =>
          check(columns[i], visible[i], (on) => {
            visible[i] = on;
            draw();
            $('.column-menu').open = true;
          }),
        )
        .join('') +
      '</div></details>';
    const headerCheck = selectAll(shown)
      .replace('Selecionar exibidos', '')
      .replace('type="checkbox"', 'type="checkbox" aria-label="Selecionar página"');
    const headers = [
      headerCheck,
      sortHeader('Produto', 'name'),
      ...columns
        .map((name, i) => sortHeader(name, [null, 'price', null, 'stock', null, 'sold'][i]))
        .filter((_, i) => visible[i]),
      '',
    ];
    const variantInfo = (x) => {
      const variants = x.sizes
        ? x.sizes.flatMap((s) => x.colors.map((c) => x.variants[s + '-' + c]))
        : variant(x);
      const out = x.sizes ? variants.filter((v) => !Number(v?.stock)).length : x.unavailable || 0;
      return variants.length ? variants.length + '<small> · ' + out + ' esg.</small>' : '—';
    };
    const body = shown.map((x) => [
      pick(x, x.name),
      wrap(
        pic(x.img, [4, 7, 8, 10, 11, 15].includes(x.img) ? 'thumb original' : 'thumb', x.url),
        btn(E(x.name) + sm(E(x.sku) + ' · ' + E(x.brand)), () => quick(x), 'plain'),
      ),
      ...[
        E(db.cats[x.cat]?.name || '—'),
        usd(x.price),
        x.margin + '%',
        !x.stock
          ? '<span class="negative">Esgotado</span>'
          : low(x)
            ? '<span class="warning">' + x.stock + ' restantes</span>'
            : x.stock,
        variantInfo(x),
        x.sold,
        tag(states[x.status], x.status),
      ].filter((_, i) => visible[i]),
      wrap(
        btn(
          svg('M2 12Q12 -4 22 12Q12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0'),
          () => quick(x),
          'eye',
          'Prévia de ' + x.name,
        ),
        tools(x),
      ),
    ]);
    const footer = tableFooter(rows, n, ranges);
    return (
      top +
      card(
        'lista',
        'Produtos',
        sm(ranges + ' produtos') +
          '<div class="views">' +
          choice +
          '<div>' +
          toggle +
          '</div></div>' +
          filters +
          actionsBar +
          table(headers.join('|'), body) +
          footer,
      )
    );
  }
  function projectsPage() {
    const data = db.projects;
    const roles = L(
      'Designer de marca|Designer de marca|Produtora|Desenvolvedor|Líder digital|Gerente do estúdio',
    );
    const edit = (x) =>
      modal(
        x ? 'Editar projeto' : 'Novo projeto',
        (x ? '' : sm('O projeto começa em andamento com 0% e abre na primeira página.')) +
          field('Cliente', input('client', x?.client, 'Cliente', 'text', 'required')) +
          field('Projeto', input('name', x?.name, 'Projeto', 'text', 'required')) +
          field('Tipo', options('type', types, x?.type, 'Tipo')) +
          field(
            'Responsável',
            options(
              'lead',
              people.map((p, i) => p + ' · ' + roles[i]),
              x?.lead,
              'Responsável',
            ),
          ) +
          field('Prazo', input('due', x?.due, 'Prazo', 'date', 'required')) +
          (x
            ? field('Progresso', input('progress', x.progress, 'Progresso', 'number', 'min="0" max="100"')) +
              options('status', projectStates, x.status, 'Estado')
            : ''),
        (v) => {
          const obj = {
            ...v,
            lead: +v.lead,
            type: +v.type,
            progress: +v.progress || 0,
            status: +v.status || 0,
          };
          if (obj.status === 2) obj.progress = 100;
          if (x) Object.assign(x, obj);
          else data.unshift(obj);
          state = {};
          page = 0;
          done('Projeto salvo.');
        },
        x ? 'Salvar' : 'Adicionar projeto',
      );
    const rows = data.filter(
        (x) =>
          matches(x.name, x.client) &&
          (!state.type || x.type === state.type - 1) &&
          (!state.filter || x.status === state.filter - 1),
      ),
      shown = slice(rows, 9);
    const counts = projectStates.map((_, i) => data.filter((x) => x.status === i).length);
    const active = counts[0] + counts[1];
    const pad = (n) => String(n).padStart(2, '0');
    const months = L('jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez');
    const date = (x) => {
      const [year, m, d] = x.due.split('-');
      return Number(d) + ' ' + months[m - 1] + ' ' + year;
    };
    const dateTile = (x) =>
      '<span class="date-tile">' + sm(months[+x.due.slice(5, 7) - 1]) + big(+x.due.slice(8)) + '</span>';
    const colors = ['#93dce9', '#ffb757', '#55d594'];
    const photos = [1, 4, 0, 3, 2, 5];
    const face = (i) => '<span title="' + people[i] + '">' + avatar(photos[i]) + '</span>';
    const status = (x, index) => {
      if (x.status === index) return;
      if (index === 2) {
        x.previous = x.progress;
        x.progress = 100;
      } else if (x.status === 2) x.progress = x.previous ?? 0;
      x.status = index;
      done('Estado do projeto atualizado.');
    };
    const item = (x) => {
      const team = [x.lead, ...(x.team || []).filter((i) => i !== x.lead)];
      const cover = x.cover ?? x.type;
      const strip = Math.floor(cover / 2);
      const offset = [18, 254, 473, 694, 909, 1099][strip];
      const height = [209, 209, 209, 209, 186, 154][strip];
      const image =
        '<div class="portfolio" style="background-size:200% ' +
        (1254 / height) * 100 +
        '%;background-position:' +
        (cover % 2) * 100 +
        '% ' +
        (offset / (1254 - height)) * 100 +
        '%"></div>';
      return (
        '<article>' +
        image +
        '<div class="project-body">' +
        '<div class="project-title">' +
        btn(E(x.name), () => edit(x), 'plain') +
        menu(
          '···',
          ['Em andamento', 'Enviar para revisão', 'Marcar como concluído'].map((t, i) => [
            t,
            () => status(x, i),
          ]),
          'Ações de ' + x.name,
        ) +
        '</div>' +
        '<div class="client">' +
        tag(types[x.type]) +
        ' ' +
        sm('Cliente ' + E(x.client)) +
        '</div>' +
        '<div class="progress-row">' +
        bar(x.progress, colors[x.status]) +
        sm(x.progress + '%') +
        '</div>' +
        '<div class="owners"><div>' +
        team.map(face).join('') +
        '</div>' +
        sm((x.status === 2 ? 'Entregue em ' : 'Prazo ') + date(x)) +
        '</div>' +
        tag(projectStates[x.status], x.status) +
        '</div></article>'
      );
    };
    const pages = Math.ceil(rows.length / 9);
    const jumpPage = (i) => {
      if (i < 0 || i >= pages) return;
      page = i;
      draw();
    };
    const arrow = (step, title) =>
      btn(step < 0 ? '‹' : '›', () => jumpPage(page + step), 'arrow', title).replace(
        'type="button"',
        page + step < 0 || page + step >= pages ? 'type="button" disabled' : 'type="button"',
      );
    const span = (shown.length ? page * 9 + 1 : 0) + '–' + (page * 9 + shown.length) + ' de ' + rows.length;
    const viewMode = (value) => {
      grid = value;
      page = 0;
      draw();
    };
    const filters = wrap(
      tabs('filter', [
        'Todos ' + data.length,
        'Em andamento ' + counts[0],
        'Em revisão ' + counts[1],
        'Concluídos ' + counts[2],
      ]),
      options('type', ['Todos os tipos', ...types], state.type, 'Tipo de trabalho'),
      search('Buscar projetos'),
    );
    const board = card(
      'quadro',
      'Quadro de projetos',
      sm('Exibindo ' + span + ' projetos') +
        '<div class="views"><div>' +
        btn('Grade', () => viewMode(true), grid ? 'chosen' : '', 'Grade') +
        btn('Lista', () => viewMode(false), grid ? '' : 'chosen', 'Lista') +
        '</div></div>' +
        filters +
        '<div class="tiles ' +
        (grid ? '' : 'compact-projects') +
        '">' +
        (shown.map(item).join('') || sm('Nenhum projeto encontrado.')) +
        '</div>' +
        '<footer>' +
        sm('Projetos ' + span) +
        wrap(
          arrow(-1, 'Página anterior'),
          ...range(pages).map((i) => btn(i + 1, () => jumpPage(i), i === page ? 'chosen' : '')),
          arrow(1, 'Próxima página'),
        ) +
        '</footer>',
    );
    const link = (label, url) => '<a class="side-action" href="/catalogo/' + url + '">' + label + ' →</a>';
    const filterType = (i) => {
      state.type = i;
      state.filter = 0;
      state.find = '';
      page = 0;
      draw();
      if (only) jump('quadro');
    };
    const summary = card(
      'resumo',
      'Resumo dos projetos',
      '<div class="active-total">' +
        big(active) +
        ' ativos</div>' +
        wrap(
          ...counts.map(
            (n, i) => '<div>' + big(pad(n)) + sm(['Em andamento', 'Em revisão', 'Concluídos'][i]) + '</div>',
          ),
        ),
    );
    const work = card(
      'tipos',
      'Trabalho por tipo',
      btn('Ver todos →', () => filterType(0), 'side-action', 'Ver todos') +
        sm(active + ' em aberto · escolha um tipo para filtrar o quadro') +
        types
          .map((t, i) => {
            const group = data.filter((x) => x.type === i),
              delivered = group.filter((x) => x.status === 2).length;
            return btn(
              '<span>' +
                t +
                sm(group.length - delivered + ' em aberto · ' + delivered + ' entregues') +
                '</span><span>' +
                pad(group.length) +
                '</span>',
              () => filterType(i + 1),
              'type-row' + (state.type === i + 1 ? ' selected' : ''),
              t,
            );
          })
          .join(''),
    );
    const deadlines = card(
      'prazos',
      'Próximas entregas',
      link('Calendário', 'aplicacoes/agenda') +
        (data
          .filter((x) => x.status !== 2)
          .sort((a, b) => a.due.localeCompare(b.due))
          .slice(0, 3)
          .map((x) => line(dateTile(x), '<div>' + E(x.name) + sm('Cliente ' + E(x.client)) + '</div>'))
          .join('') || sm('Nenhuma entrega pendente.')),
    );
    const team = card(
      'equipe',
      'Disponibilidade da equipe',
      link('Equipe', 'paginas/usuarios/equipes') +
        people
          .map((person, i) => {
            const hours = [32, 28, 40, 26, 34, 18][i];
            return line(
              face(i),
              '<div class="grow">' +
                person +
                sm(roles[i]) +
                bar(hours * 2.5, hours === 40 ? '#f78869' : hours >= 34 ? colors[1] : colors[0]) +
                '</div>',
              sm(hours + 'h / 40h'),
            );
          })
          .join(''),
    );
    return (
      head(btn('Novo projeto', () => edit(null), 'solid', 'Novo projeto')) +
      column(8, board) +
      column(4, summary, work, deadlines, team)
    );
  }
  const method = (x) => (x.method ? methods[x.method] : x.mastercard ? 'Mastercard •• 8812' : 'Visa •• 4242');
  const fee = (x) => (x.status === 3 ? 0 : Math.round((x.amount * 0.019 + 0.25) * 100) / 100);
  const net = (x) => ([2, 3].includes(x.status) ? 0 : x.amount - fee(x) - (x.refund || 0));
  function tableFooter(rows, n, ranges) {
    const pages = Math.ceil(rows.length / n);
    const goto = (i) => {
      page = i;
      draw();
    };
    const arrow = (step, label) =>
      btn(step < 0 ? '‹' : '›', () => goto(page + step), 'arrow', label).replace(
        'type="button"',
        page + step < 0 || page + step >= pages ? 'type="button" disabled' : 'type="button"',
      );
    const footer =
      '<footer>' +
      sm('Exibindo ' + ranges) +
      (view === 16
        ? ''
        : options(
            'limit',
            [10, 25, 50].map((t) => t + ' linhas'),
            [10, 25, 50].indexOf(limit),
            'Por página',
          )) +
      wrap(
        arrow(-1, 'Página anterior'),
        ...range(pages).map((i) => btn(i + 1, () => goto(i), i === page ? 'chosen' : '')),
        arrow(1, 'Próxima página'),
      ) +
      '</footer>';
    return footer;
  }
  function transactions() {
    const data = db.tx;
    const rows = data.filter(
      (x) =>
        matches(x.name, '#TX-' + x.id, x.email) &&
        (!state.filter || x.status === state.filter - 1) &&
        (!state.method || x.method === state.method - 1) &&
        (!state.channel || x.channel === state.channel - 1),
    );
    const order = state.sort || 0;
    const value = (x) => (x.status === 2 ? -x.amount : x.amount);
    rows.sort((a, b) => [b.id - a.id, a.id - b.id, value(b) - value(a), value(a) - value(b)][order]);
    const sort = (title, key) =>
      btn(
        title + '<span>' + (order === key ? '↓' : order === key + 1 ? '↑' : '↕') + '</span>',
        () => set('sort', order === key ? key + 1 : key),
        'sort-head',
        title,
      );
    const shown = slice(rows, limit);
    const ranges =
      (shown.length ? page * limit + 1 : 0) + '–' + (page * limit + shown.length) + ' de ' + rows.length;
    const report = (xs) =>
      csv('transacoes', [
        ['ID', 'Data e hora', 'Cliente', 'E-mail', 'Método', 'Canal', 'Valor', 'Taxa', 'Líquido', 'Estado'],
        ...xs.map((x) => [
          x.id,
          x.time,
          x.name,
          x.email,
          method(x),
          channels[x.channel],
          value(x),
          fee(x),
          net(x),
          paymentStates[x.status],
        ]),
      ]);

    state.period ??= 1;
    const n = [7, 30, 90][state.period];
    const volumes = [
      [
        2080, 2276, 2699, 3013, 3597, 2540, 2037, 1783, 1923, 2302, 2588, 3163, 2123, 1665, 1481, 1705, 2176,
        2554, 3221, 2272, 1904, 1801, 2090, 2600, 2989, 3642, 2660, 2244, 2080, 2293, 2710, 2996, 3542, 2462,
        1965, 1739, 1906, 2295, 2566, 3120, 2072, 1634, 1488, 1750, 2234, 2600, 3243, 2282, 1926, 1851, 2163,
        2672, 3032, 3646, 2638, 2221, 2075, 2303, 2715, 2971, 3481, 2382, 1893, 1697, 1894, 2291, 2548, 3081,
        2028, 1611, 1506, 1802, 2298, 2648, 3267, 2294, 1949, 1902, 2234, 2738, 3068, 3642, 2609, 2193, 2066,
        2309, 2713, 2940, 3416, 2300,
      ],
      [
        -183, -173, -173, -157, -144, -224, -155, -114, -100, -92, -228, -240, -136, -87, -59, -150, -165,
        -163, -167, -91, -168, -137, -134, -135, -120, -320, -202, -144, -108, -92, -238, -228, -227, -128,
        -79, -153, -145, -147, -133, -125, -182, -124, -95, -91, -89, -229, -246, -146, -100, -74, -190, -203,
        -194, -190, -106, -195, -158, -147, -141, -119, -306, -181, -121, -88, -76, -202, -194, -197, -105,
        -64, -133, -137, -147, -138, -131, -202, -148, -122, -116, -110, -270, -277, -167, -114, -83, -203,
        -206, -188, -178, -92,
      ],
      [
        -52, -55, -63, -69, -80, -60, -51, -46, -49, -56, -61, -72, -52, -44, -40, -44, -53, -61, -73, -55,
        -48, -46, -52, -61, -69, -81, -63, -55, -52, -56, -63, -69, -79, -59, -49, -45, -48, -56, -61, -71,
        -51, -43, -40, -45, -54, -61, -74, -55, -49, -47, -53, -63, -70, -81, -62, -54, -51, -56, -64, -68,
        -78, -57, -48, -44, -48, -56, -60, -71, -51, -43, -41, -46, -56, -62, -74, -56, -49, -48, -54, -64,
        -70, -81, -62, -54, -51, -56, -64, -68, -77, -56,
      ],
    ];
    const refunds = data.filter((x) => x.status === 2).length;
    const trend = (t) => svg('M2 19l7-7 4 4 9-10m-6 0h6v6') + t + ' vs. mês anterior';
    const icons = [
      'M2 5h20v14H2zM2 10h20M13 15h5',
      'M6 18l2-15h7q9 0 5 9-2 4-9 4l-1 5H6zM10 12h4q4 0 3-5h-6z',
      'M3 4h18v14H3zM7 21h10M7 8h10v5H7z',
      'M14 6l3-4M12 8Q3 4 3 13q3 11 9 7 6 4 9-4-6-4-1-8-3-3-8 0Z',
    ];
    return (
      head(sm('Repasses às sextas') + btn('Último pagamento', () => go(15), 'solid', 'Último pagamento')) +
      kpis([
        ['receita', 'Receita · 30 dias', '€69,2 mil', trend('12%')],
        ['transacoes', 'Transações', '648', trend('8%')],
        ['valor-medio', 'Pedido médio', '€138,11', trend('3%')],
        [
          'reembolsos',
          'Reembolsos',
          refunds + ' · ' + fmt((100 * refunds) / data.length) + '%',
          trend('1 pt'),
        ],
        [
          'repasse',
          'Repasse pendente',
          '€2,9 mil',
          svg('M2 9l10-6 10 6zM5 11v7m5-7v7m4-7v7m5-7v7M2 21h20') + 'Chega sex., 23 out',
        ],
      ]) +
      card(
        'volume',
        'Volume',
        sm('Diário · últimos ' + n + ' dias') +
          '<div class="views">' +
          tabs('period', ['7D', '30D', '90D']) +
          '</div>' +
          graph(
            ['Pagos', 'Reembolsos', 'Taxas'].map((name, i) => ({ name, data: volumes[i].slice(-n) })),
            dates(n).map((d) => d.replace(' de ', ' ').replace('.', '')),
            'bar',
            305,
          ),
      ) +
      card(
        'lista',
        'Transações',
        sm(ranges + ' transações') +
          '<div class="views">' +
          btn(svg('M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5') + 'Exportar CSV', () => report(rows)) +
          '</div>' +
          wrap(
            search('Buscar ID, cliente ou e-mail'),
            tabs('filter', [
              'Todas ' + data.length,
              ...L('Pagas|Pendentes|Reembolsadas|Falhas|Em disputa').map(
                (t, i) => t + ' ' + data.filter((x) => x.status === i).length,
              ),
            ]),
            options('method', ['Todos os métodos', ...methods], state.method, 'Método'),
            options('channel', ['Todos os canais', ...channels], state.channel, 'Canal'),
          ) +
          bulk([
            ['Exportar seleção', report],
            ['Marcar para revisão', (xs) => xs.forEach((x) => (x.flag = true))],
          ]) +
          table(
            [
              selectAll(shown)
                .replace('Selecionar exibidos', '')
                .replace('type="checkbox"', 'type="checkbox" aria-label="Selecionar página"'),
              sort('ID · Hora', 0),
              'Cliente',
              'Método',
              'Canal',
              sort('Valor', 2),
              'Taxa',
              'Líquido',
              'Estado',
            ].join('|'),
            shown.map((x) => [
              pick(x, x.id),
              btn('#TX-' + x.id + (x.flag ? ' ⚑' : ''), () => go(15, data.indexOf(x)), 'plain') + sm(x.time),
              wrap(avatar(x.portrait), '<div>' + x.name + sm(x.email) + '</div>'),
              svg(icons[x.method]) + method(x),
              channels[x.channel],
              (value(x) < 0 ? '−' : '') + eur(x.amount),
              x.status === 3 ? '—' : eur(fee(x)),
              eur(net(x)),
              tag(paymentStates[x.status], x.status),
            ]),
          ) +
          tableFooter(rows, limit, ranges),
      )
    );
  }
  function transaction() {
    const x = (record != null && db.tx[+record]) || db.latest,
      vat = Math.round(((x.amount * 19) / 119) * 100) / 100;
    const id = 'TX-' + x.id,
      info = [id, x.name, method(x), eur(x.amount), paymentStates[x.status]].join(' · ');
    const refund = () =>
      modal(
        'Reembolsar ' + id,
        field(
          'Valor (€)',
          input(
            'amount',
            (x.amount - (x.refund || 0)).toFixed(2),
            'Valor',
            'number',
            'min="0.01" step=".01" required max="' + (x.amount - (x.refund || 0)).toFixed(2) + '"',
          ),
        ) +
          field(
            'Motivo',
            options('reason', ['Solicitado pelo cliente', 'Duplicidade', 'Fraude'], 0, 'Motivo'),
          ) +
          '<label><input type="checkbox" checked> Enviar aviso ao cliente (simulação)</label>',
        (v) => {
          x.refund = Math.round(((x.refund || 0) + Number(v.amount)) * 100) / 100;
          if (x.refund >= x.amount) x.status = 2;
          x.notes.unshift('Reembolso de ' + eur(+v.amount));
          done('Reembolso registrado na demonstração.');
        },
        'Reembolsar',
      );
    const latest = x === db.latest,
      failed = x.status === 3,
      pending = x.status === 1,
      captured = !failed && !pending;
    const email = x.email || 'emma.l@mail.com',
      time = x.time || 'dom., 18 out · 14:32',
      hour = time.slice(-5),
      channel = channels[x.channel];
    const returned = x.status === 2 ? x.amount : x.refund || 0;
    const charged = failed ? 0 : x.amount,
      tax = failed ? 0 : Math.round((((charged - returned) * 19) / 119) * 100) / 100;
    const payout = Math.max(0, charged - tax - fee(x) - returned);
    const orderNo = latest ? 1042 : x.id - 47165;
    const address = x.name + '\nTorstraße 112\n10119 Berlim, DE';
    const copy = (text, label) =>
      btn(
        svg('M3 8h13v13H3zM8 8V3h13v13h-5'),
        async () => {
          try {
            await navigator.clipboard.writeText(text);
            notice('Copiado.');
          } catch {
            modal(label, E(text));
          }
        },
        'tx-icon',
        label,
      );
    const mail = svg('M2 5h20v14H2zM2 5l10 8 10-8');
    const rows = latest
      ? [
          [2, 1, 'Branco · UE 42', 129],
          [10, 2, 'Aveia · M · €89 cada', 178],
          [7, 1, 'Natural', 59],
        ]
      : [[{ 89: 10, 329: 6, 49: 0, 59: 7 }[x.amount] ?? 3, 1, '', x.amount]];
    const items = latest ? '4 itens' : '1 item';
    const invoice = [
      info,
      'Pedido #' + orderNo,
      ...rows.map(([i, n, , v]) => n + ' × ' + products[i] + ' · ' + eur(v)),
      latest ? 'Desconto AUTUMN10 −€36,00' : '',
      'IVA incluído ' + eur(vat),
      'Total cobrado ' + eur(charged),
    ]
      .filter(Boolean)
      .join('\n');
    const symbol = ['✓', '◷', '↶', '×', '!'][x.status];
    const payment = card(
      'pagamento',
      'Pagamento #' + id,
      `<div class="paytop"><span class="disc">${symbol}</span><div><div class="flex"><b>Pagamento #${id}</b>${copy(id, 'Copiar ID')}${tag(paymentStates[x.status], x.status)}</div>${sm(time + ' · ' + channel)}</div>
 <div class="amount">${eur(x.amount)}${sm(svg('M2 5h20v14H2zM2 9h20M15 15h4') + method(x) + ' · ' + x.name)}</div></div>
 <div class="actions">${btn(mail + 'Reenviar recibo', () => {
   x.notes.unshift('Reenvio de recibo simulado.');
   done('Reenvio de recibo simulado.');
 })}
 ${btn(svg('M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5') + 'Baixar fatura', () => download(id + '.txt', invoice))}
 ${btn(svg('M5 2h10l4 4v16H5zM14 2v6h5M9 12h6M9 16h5') + 'Ver fatura', () => modal('Fatura #' + orderNo, invoice))}
 ${x.status === 0 ? btn(svg('M2 4v6h6M2 10a9 9 0 1 1 2 9') + 'Reembolsar', refund, 'refund') : ''}
 ${sm('Taxa ' + eur(fee(x)))}${sm('IVA ' + eur(tax))}${sm('Líquido ' + eur(payout) + (captured && payout ? ' · 23 out' : ''))}</div>
 <div class="steps">${[
   ['Criado', hour + ':02 · ' + channel],
   [failed ? 'Falhou' : 'Autorizado', pending ? 'Aguardando' : hour + ':09 · 3-D Secure'],
   ['Capturado', captured ? hour + ':10 · captura automática' : '—'],
   [
     returned ? 'Reembolso' : 'Repasse',
     returned ? eur(returned) : captured ? 'sex., 23 out · banco •• 7781' : '—',
   ],
 ]
   .map(([t, d], i) => `<div class="${i === 0 || (captured && i < 3) ? 'reached' : ''}">${t}${sm(d)}</div>`)
   .join('')}</div>`,
    );
    const order = card(
      'pedido',
      'Pedido #' + orderNo,
      sm(items + (latest ? ' · realizado às 14:31' : ' · ' + time)) +
        table(
          'Item|Qtd.|Entrega|Total',
          rows.map(([i, n, d, v]) => [
            wrap(pic(i, i === 2 ? 'thumb' : 'thumb original'), '<div>' + products[i] + sm(d) + '</div>'),
            n,
            tag(
              !captured ? 'Aguardando' : n === 2 ? 'Em preparação' : 'Enviado · DHL',
              n === 2 || !captured ? 1 : 0,
            ),
            eur(v),
          ]),
        ) +
        (captured
          ? sm(
              svg(
                'M1 6h13v11H1zM14 9h5l4 5v3h-9M7 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0m14 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
              ) + 'DHL Express · rastreio JD0146 · chegada ter., 20 out',
            )
          : '') +
        '<div class="totals">' +
        line('Subtotal · ' + items, eur(x.amount + (latest ? 36 : 0))) +
        (latest ? line('Desconto ' + tag('AUTUMN10', 4), '<span class="positive">−€36,00</span>') : '') +
        line('Frete expresso', '<span><s>€9,90</s> Grátis</span>') +
        line('IVA de 19% incluído', eur(vat)) +
        line('Total cobrado', big(eur(charged))) +
        '</div>',
      7,
    );
    const parts = [
      ['Repasse', payout, '#56d695'],
      ['IVA', tax, '#f8b757'],
      ['Taxa', Math.min(fee(x), charged - returned), '#fa896d'],
      ['Reembolso', returned, '#b4a4ef'],
    ].filter(([, v]) => v > 0);
    const distribution = card(
      'distribuicao',
      'Distribuição do pagamento',
      sm('EUR · ' + (x.status === 0 ? 'liquidado' : paymentStates[x.status])) +
        '<div class="ledger">' +
        line('Cobrado', eur(charged)) +
        line('Taxa · 1,9% + €0,25', '−' + eur(fee(x))) +
        line('IVA 19%', '−' + eur(tax)) +
        (returned ? line('Reembolsado', '−' + eur(returned)) : '') +
        (charged - returned < fee(x)
          ? line('Taxa absorvida pela loja', eur(fee(x) - charged + returned))
          : '') +
        line('Repasse', eur(payout)) +
        '</div>' +
        '<div class="portion">' +
        parts.map(([, v, c]) => `<i style="flex:${v};background:${c}"></i>`).join('') +
        '</div>' +
        wrap(
          ...parts.map(([t, v, c]) =>
            sm(`<i style="background:${c}"></i>${t} ${Math.round((100 * v) / charged)}%`),
          ),
        ) +
        `<div class="bank"><span class="disc">${svg('M2 9l10-6 10 6zM5 11v7m5-7v7m4-7v7m5-7v7M2 21h20')}</span><div>${payout ? 'Crédito no banco •• 7781' : 'Sem repasse'}${sm(payout && captured ? 'sex., 23 out · em 5 dias' : paymentStates[x.status])}</div></div>`,
      5,
    );
    const events = [
      [
        'payment_intent.created',
        'Finalização · ' + channel + ' · ' + eur(x.amount),
        '02',
        { valor: x.amount, canal: channel },
      ],
      [
        failed ? 'charge.failed' : 'charge.authorized',
        failed ? 'Pagamento recusado' : '3-D Secure aprovado · CVC ✓ · AVS ✓ · +7 s',
        '09',
        failed ? { estado: 'falhou' } : { cartao: method(x), autenticacao: 'verificada', risco: 18 },
      ],
      [
        'charge.captured',
        'Captura automática · líquido ' + eur(payout) + ' · +1 s',
        '10',
        { liquido: +payout.toFixed(2) },
      ],
      [
        returned ? 'charge.refunded' : 'payout.scheduled',
        returned ? 'Reembolso · ' + eur(returned) : 'Lote PO-2210 · sex., 23 out · +1 s',
        '11',
        returned ? { reembolso: returned } : { lote: 'PO-2210', repasse: +payout.toFixed(2) },
      ],
    ].slice(0, pending ? 1 : failed ? 2 : 4);
    const visible = events.filter(([key]) =>
      state.event === 1 ? !key.startsWith('payout') : state.event === 2 ? key.startsWith('payout') : true,
    );
    const stats = (values) =>
      '<div class="facts">' +
      values.map(([t, v, d]) => '<div>' + sm(t) + big(v) + (d ? sm(d) : '') + '</div>').join('') +
      '</div>';
    const history = card(
      'historico',
      'Atividade ' + tag('Ao vivo'),
      '<div class="switcher">' +
        tabs('log', ['Eventos · ' + events.length, 'Notas · ' + x.notes.length]) +
        '</div>' +
        (state.log
          ? btn('Adicionar nota', () =>
              modal('Nova nota', area('note', '', 'Nota'), (v) => {
                if (v.note.trim()) x.notes.unshift(v.note.trim());
                done('Nota salva.');
              }),
            ) + x.notes.map((t) => line(E(t))).join('')
          : tabs('event', ['Todos', 'Pagamento', 'Repasse', 'Webhooks']) +
            stats([
              ['Entregues', visible.length + ' / ' + visible.length],
              ['Tempo total', fmt(visible.length ? +visible.at(-1)[2] - +visible[0][2] : 0, 1) + ' s'],
              ['Webhooks', visible.length ? 'Todos 200 OK' : '—'],
            ]) +
            (visible.length
              ? '<div class="events">' +
                visible
                  .map(([t, d, sec, data]) => {
                    const json = JSON.stringify(
                      state.event === 3 ? { evento: t, transacao: id, resposta: 200, dados: data } : data,
                      null,
                      2,
                    );
                    return `<details ${sec === '09' || visible.length === 1 ? 'open' : ''}><summary><div><code>${t}</code>${sm(d)}</div>${sm(hour + ':' + sec)}</summary><div><pre>${E(json)}</pre><div class="flex">${btn(
                      '⧉  Copiar JSON',
                      async () => {
                        try {
                          await navigator.clipboard.writeText(json);
                          notice('JSON copiado.');
                        } catch {
                          modal('JSON', E(json));
                        }
                      },
                    )}${btn('↻  Reenviar webhook', () => notice('Reenvio simulado · 200 OK'))}${sm(sec === '09' ? 'Latência de 6,8 s · desafio 3DS' : 'HTTP 200 OK')}</div></div></details>`;
                  })
                  .join('') +
                '</div>'
              : sm('Nenhum evento neste filtro.'))),
      7,
    );
    const customer = card(
      'cliente',
      'Cliente',
      btn(
        'Ver pagamentos →',
        () => {
          if (decorate)
            location.assign('/catalogo/relatorios/comercio/transacoes?cliente=' + encodeURIComponent(email));
          else {
            go(14);
            set('find', email);
          }
        },
        'plain corner',
      ) +
        `<div class="tx-person">${avatar(x.portrait ?? 2)}<div>${x.name} ${tag('Ouro', 1)}${sm(email + ' · €260 para Platina')}</div>${btn(
          mail,
          () =>
            modal(
              'Mensagem para ' + x.name,
              sm(email) + area('message', '', 'Mensagem'),
              (v) => {
                if (v.message.trim()) {
                  x.notes.unshift('Mensagem simulada · ' + v.message);
                  done('Envio simulado.');
                }
              },
              'Simular envio',
            ),
          'tx-icon',
          'Enviar mensagem',
        )}</div>` +
        stats([
          ['Pedidos', '7', '+2 este ano'],
          ['Total gasto', '€1,24 mil', 'média de €177'],
          ['Desde', '2024', '2 anos'],
        ]) +
        sm('Pedidos · últimos 12 meses') +
        graph(
          [{ name: 'Pedidos', data: [0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 2] }],
          L('Nov|Dez|Jan|Fev|Mar|Abr|Mai|Jun|Jul|Ago|Set|Out'),
          'bar',
          122,
          '',
        ),
      5,
    );
    const paymentCard = card(
      'cartao',
      x.method ? 'Método de pagamento' : 'Cartão de pagamento',
      `<div class="tx-plastic"><div>◉ <b>${method(x).split(' •')[0]}</b></div><code>${x.method ? method(x) : '•••• •••• •••• ' + method(x).slice(-4)}</code><div><div>${sm('Titular')}${x.name.toUpperCase()}</div>${x.method ? '' : '<div>' + sm('Validade') + '09/28</div>'}</div></div>` +
        sm(x.method ? channel : 'Deutsche Bank · Débito · DE · usado 5 vezes') +
        (captured
          ? ['3-D Secure', 'CVC', 'Endereço']
              .map((t, i) =>
                line(
                  '<span class="check">' + t + '</span>',
                  sm(['Autenticado', 'Confere', 'Código postal confere'][i]),
                ),
              )
              .join('')
          : line('Estado', paymentStates[x.status])),
      4,
    );
    const risk = card(
      'risco',
      'Risco',
      '<div class="corner">' +
        tag('Aprovação automática') +
        '</div><div class="tx-person"><b class="score">18</b><div>Risco baixo · 18 de 100' +
        sm('Mais seguro que 92% dos pedidos') +
        '</div></div>' +
        line('IP compatível com o cartão', tag('DE')) +
        line('Idade do e-mail', tag('3+ anos')) +
        line('Pedidos em 24 h', tag('1')) +
        line('Acima do valor habitual', tag('+40%', 1)),
      4,
    );
    const addresses = card(
      'endereco',
      'Endereços',
      sm('Berlim · Mitte') +
        `<div class="address"><span class="disc">${svg('M2 7l10-5 10 5v11l-10 5-10-5zM2 7l10 5 10-5M12 12v11M7 5l10 5v5')}</span><div>${sm('Entrega')}${address.replaceAll('\n', '<br>')}</div>${copy(address, 'Copiar endereço')}</div><div class="address"><span class="disc">${svg('M2 5h20v14H2zM2 9h20M15 15h4')}</span><div>${sm('Cobrança')}Mesmo da entrega ${tag('Verificado')}</div></div>`,
      4,
    );
    return (
      head(btn('←  Todas as transações', () => go(14), '', 'Todas as transações')) +
      payment +
      order +
      distribution +
      history +
      customer +
      paymentCard +
      risk +
      addresses
    );
  }
  function sellers() {
    const data = db.sellers,
      active = data.filter((x) => !x.status),
      pending = data.filter((x) => x.status === 1).reverse();
    const code = (x) => L('DK|IT|ES|PL|SE|NL|FR|DE')[x.nation];
    const open = (x) => go(17, data.indexOf(x));
    const badge = (text, i) =>
      `<span class="store-mark" style="background:${['#e9ebf0', '#c0f2f7', '#a6abb9', '#96dce6'][i % 4]}">${text}</span>`;
    const name = (x, desc, i = data.indexOf(x)) =>
      btn(
        badge(x.initials, i) + '<span>' + E(x.name) + sm(x.category + ' · ' + desc) + '</span>',
        () => open(x),
        'store-name',
        x.name,
      );
    const change = (x, status) => {
      x.status = status;
      done('Cadastro atualizado.');
    };
    const rows = data
      .filter(
        (x) =>
          matches(x.name, x.category, nations[x.nation], code(x)) &&
          (!state.country || x.nation === state.country - 1) &&
          (!state.status || x.status === state.status - 1),
      )
      .sort(
        (a, b) =>
          [b.amount - a.amount, b.rating - a.rating, b.orders - a.orders, a.name.localeCompare(b.name)][
            state.sort || 0
          ],
      );
    const shown = slice(rows, 8),
      ranges = (shown.length ? page * 8 + 1 : 0) + '–' + (page * 8 + shown.length) + ' de ' + rows.length;
    const i = state.period,
      n = [7, 30, 90][i];
    const history = [
      [
        [15445, 35396, 56889, 76217, 91687, 110244, 124600],
        [13791, 31023, 47917, 62634, 76448, 95612, 111073],
      ],
      [
        [
          16096, 36886, 59284, 79425, 95546, 114885, 129845, 148922, 171898, 195533, 215912, 231314, 249070,
          261678, 277720, 297076, 316660, 332785, 344012, 357944, 367292, 380771, 398333, 416952, 433009,
          445122, 460903, 472977, 489871, 511300,
        ],
        [
          14371, 32329, 49934, 65270, 79666, 99637, 115748, 131657, 146448, 161237, 178597, 198306, 220995,
          232776, 239402, 246577, 260592, 281974, 302980, 319448, 320175, 318926, 327203, 349453, 377710,
          397291, 405709, 400474, 403048, 424597,
        ],
      ],
      [
        [
          15570, 35682, 57348, 76832, 92427, 111134, 125605, 144060, 166286, 189149, 208862, 223761, 240937,
          253134, 268652, 287376, 306320, 321919, 332780, 346256, 355300, 368338, 385327, 403338, 418870,
          430588, 445854, 457533, 473876, 494605, 516561, 536053, 551590, 570385, 585127, 603865, 626136,
          648667, 667753, 681982, 698685, 710669, 726088, 744595, 763084, 778080, 788442, 801756, 811014,
          824471, 841827, 860003, 875561, 887387, 903038, 915390, 932492, 953795, 975980, 995420, 1010850,
          1029689, 1044649, 1063600, 1085835, 1107958, 1126366, 1139906, 1156142, 1167931, 1183264, 1201567,
          1219622, 1234063, 1244002, 1257243, 1266800, 1280740, 1298504, 1316874, 1332491, 1344462, 1360530,
          1373564, 1391403, 1413224, 1435568, 1454892, 1470163, 1489000,
        ],
        [
          13902, 31273, 48303, 63139, 77065, 96383, 111969, 127358, 141666, 155972, 172766, 191831, 213779,
          225176, 231585, 238525, 252084, 272767, 293088, 309018, 309721, 308513, 316519, 338043, 365377,
          384319, 392462, 387397, 389888, 410733, 445613, 476986, 489226, 488631, 483805, 498109, 533826,
          573732, 595137, 591050, 582230, 584085, 611989, 652986, 681320, 681524, 663638, 658805, 676613,
          715541, 750578, 759940, 745384, 731515, 747286, 785343, 827694, 848192, 840708, 825804, 832059,
          873099, 920541, 949107, 945912, 927422, 925243, 955983, 1009153, 1042520, 1040990, 1016653, 1003259,
          1025322, 1073917, 1119025, 1123124, 1096361, 1073223, 1086611, 1136882, 1189689, 1212314, 1189582,
          1158839, 1161651, 1210815, 1276655, 1312613, 1303416,
        ],
      ],
    ][i];
    const legend = (t, c) => sm(`<i class="store-dot" style="background:${c}"></i>${t}`);
    const metric = (v, d) =>
      '<div class="store-metric">' + big(v) + '<span class="positive">' + d + '</span></div>';
    const revenue = card(
      'receita',
      'Receita dos vendedores',
      '<div class="periods">' +
        tabs('period', ['7d', '30d', '90d']) +
        '</div>' +
        '<div class="store-metric">' +
        big(['€124,6 mil', '€511,3 mil', '€1,49 mi'][i]) +
        '<span class="positive">' +
        svg('M2 19l7-7 4 4 9-10m-6 0h6v6') +
        ' 12,0%</span>' +
        sm(
          'vs. ' +
            ['€111,2 mil', '€456,5 mil', '€1,33 mi'][i] +
            ' · meta ' +
            ['€150 mil', '€600 mil', '€1,74 mi'][i],
        ) +
        '</div>' +
        graph(
          history.map((values, j) => ({
            type: j ? 'line' : 'area',
            name: j ? 'Período anterior' : 'Período atual',
            data: values,
          })),
          dates(n),
          'area',
          212,
        ) +
        '<div class="shares"></div>' +
        wrap(
          ...L('Moda 16%|Casa 18%|Beleza 23%|Eletrônicos 13%|Outros 30%').map((t, j) =>
            legend(t, ['#95dce7', '#b6a7ff', '#59d694', '#ffb852', '#858b99'][j]),
          ),
        ),
      6,
    );
    const current = card(
      'ativos',
      svg('M3 10v11h18V10M2 10l2-7h16l2 7Q19 16 15 10Q12 16 9 10Q5 16 2 10ZM2 10h20') + 'Vendedores ativos',
      metric(active.length, (active.length >= 16 ? '+' : '') + (active.length - 16)) +
        '<div class="joined">' +
        badge('ET', 1) +
        badge('JK', 0) +
        badge('GB', 3) +
        sm('Entraram este mês') +
        '</div>' +
        graph(
          [{ name: 'Vendedores ativos', data: [9, 10, 11, 11, 13, 16, active.length] }],
          dates(7),
          'bar',
          88,
          '',
        ),
      3,
    );
    const rating = card(
      'avaliacao',
      svg('M12 2l3 7h8l-6 5 2 8-7-4-7 4 2-8-6-5h8z') + 'Nota média',
      metric('4,54', '+0,06') +
        '<div class="stars">★★★★<span>★</span></div>' +
        [68, 22, 10]
          .map(
            (p, j) =>
              '<div class="rating-row">' +
              (j === 2 ? '≤3' : 5 - j) +
              bar(p, j === 2 ? '#fa896d' : '#f7b65c') +
              p +
              '%</div>',
          )
          .join('') +
        sm('18,4 mil avaliações'),
      3,
    );
    const age = (x) => ({ 20: '2 h', 13: '1 dia', 6: '3 dias' })[data.indexOf(x)] || 'Hoje';
    const queue = card(
      'pendentes',
      'Aguardando análise',
      big(pending.length) +
        wrap(
          ...pending
            .slice()
            .reverse()
            .map((x, j) => legend((j ? '' : 'Mais antiga · ') + age(x), j ? '#ffb656' : '#fa896d')),
        ) +
        btn('Analisar agora →', () => jump('inscricoes'), 'solid', 'Analisar agora'),
      6,
    );
    const ranking = card(
      'ranking',
      'Melhores vendedores',
      sm('30 dias · por receita') +
        btn(
          'Ver todos →',
          () => {
            state.find = '';
            state.status = state.country = state.sort = page = 0;
            draw();
            jump('lista');
          },
          'plain',
          'Ver todos',
        ) +
        active
          .slice(0, 5)
          .map((x, j) =>
            line(
              '#' + (j + 1),
              name(x, code(x)),
              '<div>' +
                big(k(x.amount)) +
                sm('+' + ([20, 13, 6, 28, 21][data.indexOf(x)] ?? 12) + '%') +
                '</div>',
            ),
          )
          .join(''),
      5,
    );
    const applications = card(
      'inscricoes',
      'Solicitações para análise ' + tag(pending.length, 1),
      sm('Tempo médio de análise · 1,4 dia') +
        (pending
          .map((x, j) =>
            line(
              '<div>' +
                name(x, nations[x.nation] + ' · há ' + age(x), j) +
                wrap(
                  tag('✓ IVA'),
                  tag('✓ Identidade'),
                  x.name === 'Aurora Tech' ? tag('✓ Banco') : tag('Banco pendente', 1),
                ) +
                '</div>',
              btn('Recusar', () => confirmAction('Recusar solicitação', x.name, () => change(x, 2))),
              btn('Aprovar', () => change(x, 0), 'solid'),
            ),
          )
          .join('') || sm('Nenhuma solicitação pendente.')),
      7,
    );
    const report = (xs) =>
      csv('vendedores', [['Nome', 'Pedidos', 'Receita'], ...xs.map((x) => [x.name, x.orders, x.amount])]);
    const list = card(
      'lista',
      'Todos os vendedores',
      sm(ranges + ' vendedores') +
        '<div class="seller-filters">' +
        wrap(
          search('Buscar vendedores'),
          tabs('status', [
            'Todos ' + data.length,
            'Ativos ' + active.length,
            'Pendentes ' + pending.length,
            'Suspensos ' + data.filter((x) => x.status === 2).length,
          ]),
          options('country', ['Todos os países', ...nations], state.country, 'País'),
          options(
            'sort',
            L('Ordenar por receita|Ordenar por nota|Ordenar por pedidos|Ordenar por nome'),
            state.sort,
            'Ordenação',
          ),
        ) +
        '</div>' +
        bulk([
          ['Ativar', (xs) => xs.forEach((x) => (x.status = 0))],
          ['Suspender', (xs) => xs.forEach((x) => (x.status = 2))],
          ['Exportar seleção', report],
        ]) +
        table(
          selectAll(shown)
            .replace('Selecionar exibidos', '')
            .replace('type="checkbox"', 'type="checkbox" aria-label="Selecionar página"') +
            '|Vendedor|País|Produtos|Receita · 30 dias|Pedidos|Nota|Devoluções|Repasse|Estado| ',
          shown.map((x) => [
            pick(x, x.name),
            name(x, 'desde ' + x.since),
            code(x),
            x.count,
            k(x.amount),
            x.orders,
            '<span class="star">★</span> ' + fmt(x.rating, 1),
            `<span class="${x.returns >= 7 ? 'negative' : x.returns >= 4 ? 'warning' : ''}">${fmt(x.returns, 1)}%</span>`,
            '€' + fmt(x.balance) + sm(['sex., 30 out', 'seg., 19 out', 'sex., 23 out'][data.indexOf(x) % 3]),
            tag(sellerStates[x.status], x.status),
            menu(
              '···',
              [
                ['Ver perfil', () => open(x)],
                [
                  'Mensagem',
                  () =>
                    modal(
                      'Mensagem para ' + x.name,
                      area('message', '', 'Mensagem'),
                      (v) => {
                        if (v.message.trim()) {
                          x.notes.unshift('Mensagem · ' + v.message);
                          done('Envio simulado.');
                        }
                      },
                      'Simular envio',
                    ),
                ],
                [x.status ? 'Ativar' : 'Suspender', () => change(x, x.status ? 0 : 2)],
                ['Exportar lista', () => report(rows)],
              ],
              'Ações de ' + x.name,
            ),
          ]),
        ) +
        tableFooter(rows, 8, ranges),
    );
    return (
      head(
        btn(pending.length + (pending.length === 1 ? ' solicitação' : ' solicitações'), () =>
          jump('inscricoes'),
        ) + btn('Vendedor do mês →', () => go(17), 'solid', 'Vendedor do mês'),
      ) +
      revenue +
      current +
      rating +
      queue +
      ranking +
      applications +
      list
    );
  }
  const labels = L('Agradecimento|Desculpas e solução|Ajuda com tamanho');
  function reply(x) {
    modal(
      'Responder a ' + x.name,
      wrap(
        ...labels.map((t, i) =>
          btn(t, () => {
            $('dialog textarea').value = db.templates[i];
            state.template = i;
          }),
        ),
      ) + field('Responder em nome da loja', area('reply', x.reply, 'Resposta')),
      (v) => {
        if (!v.reply.trim()) return notice('Resposta em branco');
        x.reply = v.reply;
        if (x.status === 1) x.status = 0;
        if (state.template != null) db.uses[state.template]++;
        done('Resposta salva');
      },
      'Publicar resposta',
    );
    delete state.template;
  }
  function currentSeller() {
    return db.sellers[Number(record ?? 23)] || db.sellers[23];
  }
  function seller() {
    const x = currentSeller(),
      featured = record == null,
      nordic = x.name === 'Nordic Thread';
    const { amount, orders, returns, rating, since } = featured
      ? { amount: 44600, orders: 603, returns: 1.6, rating: 4.9, since: 2022 }
      : x;
    const balance = featured && !x.payouts.length ? 18740 : x.balance;
    const money = (v) => '€' + fmt(v, Number.isInteger(v) ? 0 : 2);
    const contact = nordic ? 'jonas@nordicthread.de' : 'contato@' + slug(x.name) + '.example';
    const locationName = nordic ? 'Berlim, DE' : nations[x.nation];
    const items = x.inventory;
    const titles = L(
      'Meias caneladas · kit com 3|Suéter de lã merino|Gorro de lã|Sobrecamisa de linho|Bolsa de lona|Parka Fjord|Calça de veludo|Cachecol de alpaca',
    );
    items.forEach((item, i) => {
      if (item.sold != null) return;
      if (item.name === products[[12, 10, 9, 16, 7, 1, 6, 15][i]]) item.name = titles[i];
      if (item.price === [24, 89, 29, 119, 59, 99, 329, 69][i])
        item.price = [24, 89, 29, 119, 59, 289, 99, 79][i];
      if (i === 5 && item.stock === 15) item.stock = 18;
      if (i === 4 && item.stock === 4) item.stock = 3;
      Object.assign(item, {
        img: [12, 5, 9, 5, 7, 6, 1, 15][i],
        sold: [402, 312, 264, 188, 141, 96, 0, 0][i],
        rating: [4.8, 4.9, 4.8, 4.7, 4.6, 4.9][i],
        color: L('Sortidas|4 cores|6 cores|3 cores|Natural|2 cores|3 cores|5 cores')[i],
      });
    });
    x.events ??= [];
    function logEvent(t) {
      x.events.unshift(t);
      done(t);
    }
    const msg = () =>
      modal(
        'Mensagem para ' + x.name,
        sm(contact) + area('message', '', 'Mensagem'),
        (v) => {
          if (v.message.trim()) logEvent('Mensagem simulada · ' + v.message.trim());
        },
        'Simular envio',
      );
    const copy = (value, label) =>
      btn(
        svg('M3 8h13v13H3zM8 8V3h13v13h-5'),
        async () => {
          try {
            await navigator.clipboard.writeText(value);
            notice('Copiado.');
          } catch {
            modal(label, E(value));
          }
        },
        'plain',
        label,
      );
    const mail = svg('M2 5h20v14H2zM2 5l10 8 10-8');
    const edit = (item, create = false) =>
      modal(
        create ? 'Adicionar produto' : 'Editar produto',
        field('Nome', input('name', item.name, 'Nome', 'text', 'required maxlength="70"')) +
          field(
            'Preço (€)',
            input('price', item.price, 'Preço', 'number', 'min="0.01" step=".01" required'),
          ) +
          field('Estoque', input('stock', item.stock, 'Estoque', 'number', 'min="0" required')),
        (v) => {
          if (!v.name.trim()) return notice('Informe o nome do produto.');
          Object.assign(item, { name: v.name.trim(), price: +v.price, stock: +v.stock });
          if (create) {
            items.push(item);
            state.stock = 0;
          }
          logEvent((create ? 'Produto adicionado · ' : 'Produto atualizado · ') + item.name);
        },
      );
    const status = (y) => (y.hidden ? 3 : y.stock <= 6 ? 2 : 1);
    const rows = items
      .filter((y) => !state.stock || status(y) === state.stock)
      .sort(
        (a, b) =>
          [b.sold - a.sold, b.price - a.price, a.name.localeCompare(b.name, 'pt-BR')][state.sort || 0],
      );
    const stockValue = sum(items.filter((y) => !y.hidden).map((y) => y.stock * y.price));
    const low = items.filter((y) => status(y) === 2).length;
    const pencil = svg('M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4');
    const tiles = rows
      .map((y) => {
        const rank = items.indexOf(y),
          low = status(y) === 2;
        return `<article><div class="merch">${pic(y.img, y.url ? '' : rank === 2 ? 'caps' : rank === 4 ? 'bags' : [1, 3, 5, 6, 7].includes(rank) ? 'collection' : '', y.url)}${rank < 3 ? '<b>#' + (rank + 1) + '</b>' : ''}</div><div class="merch-body">
 ${line(E(y.name), tag(y.hidden ? 'Rascunho' : low ? 'Estoque baixo' : 'Ativo', y.hidden ? 2 : +low))}
 ${sm('<b>' + money(y.price) + '</b>　' + y.color + (y.rating ? '　<span class="gold">★</span> ' + fmt(y.rating, 1) : ''))}
 <div class="sold"><div>${sm('Vendas em 30 dias')}${y.sold}</div><div>${sm('Receita')}${money(y.sold * y.price)}</div></div>
 ${sm(y.hidden ? 'Não publicado' : '<span class="' + (low ? 'warning' : '') + '">' + y.stock + ' em estoque</span>')}
 ${
   low
     ? btn('＋ Repor 50 unidades', () => {
         y.stock = Number(y.stock) + 50;
         logEvent('Reposição de 50 unidades · ' + y.name);
       })
     : ''
 }
 ${wrap(
   btn(pencil + 'Editar', () => edit(y)),
   btn(
     svg('M2 12Q12 -4 22 12Q12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0' + (y.hidden ? '' : 'M3 3l18 18')) +
       (y.hidden ? 'Publicar' : 'Ocultar'),
     () => {
       if (y.hidden && !Number(y.price)) return edit(y);
       y.hidden = !y.hidden;
       logEvent((y.hidden ? 'Produto ocultado · ' : 'Produto publicado · ') + y.name);
     },
   ),
 )}
 </div></article>`;
      })
      .join('');
    const productsCard = card(
      'produtos',
      'Produtos',
      sm('Valor do estoque ' + money(stockValue) + ' · ' + low + ' para repor') +
        options('sort', L('Mais vendidos|Maior preço|Nome'), state.sort, 'Ordenar produtos') +
        tabs(
          'stock',
          L('Todos|Ativos|Estoque baixo|Rascunhos').map(
            (t, i) => t + ' ' + items.filter((y) => !i || status(y) === i).length,
          ),
        ) +
        '<div class="tiles">' +
        (tiles || sm('Nenhum produto neste filtro.')) +
        '</div>' +
        btn(
          '<span>⊕</span>Adicionar produto ou soltar fotos aqui',
          () => edit({ name: '', price: '', stock: 0, img: 5, hidden: true, sold: 0, color: '' }, true),
          'upload',
          'Adicionar produto',
        ),
    );
    const segment = (key, values) => '<div class="sd-switch">' + tabs(key, values) + '</div>';
    const trend = (t) => svg('M2 19l7-7 4 4 9-10m-6 0h6v6') + ' ' + t;
    const profile = card(
      'perfil',
      E(x.name),
      `<div class="sd-profile"><div class="monogram">${x.initials}</div><div><div class="sd-name">${E(x.name)} ${tag('✓ Vendedor verificado', 4)} ${tag(sellerStates[x.status], x.status)}</div>
 ${x.category} · ${locationName} · Desde ${since} · <span class="gold">★</span> ${fmt(rating, 1)} · 2.184 avaliações ${featured ? '· nº 1 neste mês' : ''}
 ${sm('Vendedor ' + (featured ? 1 : db.sellers.indexOf(x) + 1) + ' de ' + db.sellers.length + ' · última atividade há 12 minutos')}</div>
 ${wrap(
   btn(x.status ? 'Ativar' : 'Suspender', () =>
     confirmAction('Alterar estado', x.name, () => {
       x.status = x.status ? 0 : 2;
       logEvent('Estado atualizado · ' + sellerStates[x.status]);
     }),
   ),
   btn(svg('M4 17a9 9 0 1 1 4 3L2 22z') + 'Mensagem', msg, 'solid'),
 )}</div>` +
        line(
          '90% ' + (featured ? 'para manter a liderança no próximo mês' : 'da meta mensal'),
          sm(featured ? '€4,8 mil à frente de Atelier Brun, 2º lugar' : k(amount) + ' em vendas'),
        ) +
        bar(90),
    );
    const metrics = kpis([
      ['receita', 'Receita · 30 dias', k(amount), trend('28% vs. mês anterior')],
      ['pedidos', 'Pedidos', orders, trend('12% vs. mês anterior')],
      ['valor', 'Valor médio do pedido', money(Math.round(amount / orders)), trend('4% vs. mês anterior')],
      ['devolucoes', 'Taxa de devolução', fmt(returns, 1) + '%', trend('0,8 ponto a menos')],
    ]);
    const d = state.period,
      year = d === 2,
      n = [7, 30, 12][d];
    const total = amount * [10900 / 44600, 1, 342700 / 44600][d];
    const values = (
      year
        ? [21800, 33400, 19600, 20900, 24100, 26800, 28300, 27200, 29900, 31400, 34800, 44600]
        : [
            1145, 1678, 1885, 1581, 1072, 1507, 1904, 1366, 1488, 1712, 1815, 1184, 1244, 1859, 1641, 1462,
            1444, 1910, 1427, 1086, 1657, 1851, 1610, 1196, 1825, 1698, 1101, 1383, 1906, 1870,
          ].slice(-n)
    ).map((v) => Math.round((v * amount) / 44600));
    const palette = ['#96dce6', '#b6a7ff', '#59d694', '#ffb657'];
    const sales = card(
      'vendas',
      'Vendas',
      sm(
        'Últimos ' +
          n +
          (year ? ' meses' : ' dias') +
          ' · média de ' +
          k(total / n) +
          (year ? ' por mês' : ' por dia'),
      ) +
        segment('period', ['7d', '30d', '12m']) +
        '<div class="sd-total">' +
        big(k(total)) +
        sm(trend('28%')) +
        '</div>' +
        graph(
          [{ name: 'Vendas', data: values }],
          year
            ? L('Nov|Dez|Jan|Fev|Mar|Abr|Mai|Jun|Jul|Ago|Set|Out')
            : dates(n).map((t) => t.replace(' de ', ' ').replace('.', '')),
          'bar',
          272,
        ) +
        '<div class="sd-share"></div>' +
        wrap(
          ...L('Malhas|Casacos|Acessórios|Básicos').map((t, i) =>
            sm(
              '<i style="background:' +
                palette[i] +
                '"></i>' +
                t +
                ' ' +
                [38, 27, 21, 14][i] +
                '% · ' +
                k(amount * [0.38, 0.27, 0.21, 0.14][i]),
            ),
          ),
        ),
      8,
    );
    const payouts = [
      ...x.payouts.map((v, i) => ['PO-' + (2210 + x.payouts.length - i), 'Hoje', v]),
      ...[12480, 11920, 10360, 9870].map((v, i) => [
        'PO-' + [2210, 2188, 2164, 2140][i],
        ['16 out', '9 out', '2 out', '25 set'][i],
        v,
      ]),
    ];
    const payment = card(
      'repasse',
      'Repasses',
      sm('Semanalmente · sextas-feiras') +
        '<div class="sd-bank">SALDO DISPONÍVEL' +
        big(balance ? money(balance) : eur(0)) +
        sm('Próximo repasse automático · sex., 23 out') +
        sm('Conta bancária') +
        'DE89 •••• •••• 4410' +
        sm('Deutsche Bank · verificada ✓') +
        (balance
          ? btn(
              'Repassar agora',
              () =>
                confirmAction('Simular repasse', eur(balance), () => {
                  x.payouts.unshift(balance);
                  x.balance = 0;
                  logEvent('Repasse simulado · ' + money(balance));
                }),
              'solid',
            )
          : tag('Repasse realizado')) +
        '</div>' +
        table(
          'Repasse|Data|Valor|Estado',
          payouts.map(([id, t, v]) => [id, t, money(v), tag('Pago')]),
        ),
      4,
    );
    const stars = (n) => '<span class="gold">' + '★'.repeat(n) + '☆'.repeat(5 - n) + '</span>';
    x.feedback ??= [
      [
        'Lena K.',
        5,
        1,
        'há 2 dias',
        'Malha linda, supermacia e no tamanho certo. A entrega também foi rápida.',
        '',
      ],
      [
        'Marco P.',
        4,
        5,
        'há 5 dias',
        'Quente e bem feita. As mangas ficaram um pouco compridas para mim.',
        'Obrigado, Marco! Fazemos ajustes gratuitos. Basta responder ao e-mail do pedido.',
      ],
      ['Sofie D.', 5, 3, 'há uma semana', 'Exatamente como nas fotos. Vou comprar novamente.', ''],
    ].map(([name, rating, item, date, text, reply]) => ({ name, rating, item, date, text, reply }));
    const reviewsCard = card(
      'avaliacoes',
      'Avaliações',
      sm('2.184 no total · 96% positivas') +
        btn('Todas as avaliações →', () => go(18), 'plain sd-corner') +
        '<div class="sd-stars"><div>' +
        big(fmt(rating, 1)) +
        stars(Math.round(rating)) +
        '</div><div>' +
        [82, 14, 2, 1, 1]
          .map((p, i) => '<div>' + (5 - i) + '★' + bar(p, i < 3 ? '#f8b758' : '#fa8767') + p + '%</div>')
          .join('') +
        '</div></div>' +
        x.feedback
          .map(
            (r, i) =>
              '<div class="sd-review">' +
              avatar([2, 1, 5][i]) +
              '<div>' +
              r.name +
              '　' +
              stars(r.rating) +
              sm(E(items[r.item].name) + ' · ' + r.date) +
              '<p>' +
              r.text +
              '</p>' +
              (r.reply
                ? '<blockquote>' + E(x.name) + ' respondeu · ' + E(r.reply) + '</blockquote>'
                : btn('Responder a ' + r.name, () => reply(r), 'plain')) +
              '</div></div>',
          )
          .join(''),
      6,
    );
    const events = [
      ...x.events.map((t) => [t, 'Agora']),
      ['3 produtos adicionados · Parka Fjord, cachecol de alpaca e calça de veludo', 'há 2 h'],
      ['Repasse PO-2210 pago · €12.480 para DE89 •• 4410', 'sexta-feira'],
      ['Nova avaliação de 5★ para o suéter de lã merino por Lena K.', 'há 2 dias'],
      ['Alerta de estoque baixo · Sobrecamisa de linho · 6 restantes', 'há 3 dias'],
    ];
    const activity = card(
      'atividade',
      'Atividade',
      segment('feed', ['Todos', 'Eventos', 'Notas']) +
        '<div class="sd-feed">' +
        [
          ...(state.feed === 1 ? [] : x.notes.map((t) => [t, 'Nota interna'])),
          ...(state.feed === 2 ? [] : events),
        ]
          .map(
            ([t, date], i) =>
              '<div style="--dot:' + palette[[0, 2, 3, 1][i % 4]] + '">' + E(t) + sm(date) + '</div>',
          )
          .join('') +
        '</div>' +
        field(
          'Nota interna',
          area('internal', state.internal || '', 'Visível apenas para a equipe do estúdio').replace(
            '<textarea',
            '<textarea placeholder="Visível apenas para a equipe do estúdio"',
          ),
        ) +
        btn(pencil + 'Adicionar nota', () => {
          const t = state.internal?.trim();
          if (!t) return notice('Escreva uma nota.');
          x.notes.unshift(t);
          state.internal = '';
          state.feed = 2;
          done('Nota salva.');
        }),
      6,
    );
    const clock = new Date().toLocaleTimeString('pt-BR', {
        timeZone: 'Europe/Berlin',
        hour: '2-digit',
        minute: '2-digit',
        weekday: 'short',
      }),
      hour = clock.slice(-5);
    const company = card(
      'contato',
      'Empresa e contato',
      '<div class="sd-corner">' +
        sm(
          (!/sáb|dom/.test(clock) && hour >= '09:00' && hour < '18:00' ? 'Aberto' : 'Fechado') +
            ' · ' +
            hour +
            ' em Berlim',
        ) +
        '</div>' +
        '<div class="sd-owner">' +
        avatar(1) +
        '<div>Jonas Berg' +
        sm('Fundador · responde em cerca de 2 h') +
        '</div>' +
        btn(mail, msg, '', 'Enviar mensagem') +
        '</div>' +
        table('', [
          ['Endereço', nordic ? 'Torstraße 112, 10119 Berlim · Mitte' : locationName],
          ['Razão social', E(x.name) + ' GmbH'],
          ['IVA', 'DE 312 845 109 ' + copy('DE 312 845 109', 'Copiar IVA')],
          ['E-mail', contact + ' ' + copy(contact, 'Copiar e-mail')],
          ['Telefone', '+49 30 5557 1820'],
          ['Horário', 'Seg. a sex. · 09:00–18:00 CET'],
        ]),
      6,
    );
    const checks = card(
      'verificacao',
      'Verificação',
      sm('3 de 4 verificações') +
        ['Registro de IVA', 'Identidade (KYC)', 'Conta bancária', 'Política de devolução']
          .map((t, i) =>
            line(
              '<span class="sd-check">' + (i === 3 ? '⚠' : '✓') + '</span>',
              '<div>' +
                t +
                sm(
                  [
                    'Registro BZSt · verificado em 20 mar por Olivia Lane',
                    'Passaporte e autorretrato · verificados em 20 mar por Sara Ortiz',
                    'Deutsche Bank · 4410 · microdepósito em 3 abr',
                    'Revisão anual · vence em 23 out, em 5 dias',
                  ][i],
                ) +
                '</div>',
              i !== 3
                ? tag('Verificado')
                : x.reminded
                  ? tag('Lembrete registrado', 1)
                  : btn('Lembrar', () => {
                      x.reminded = true;
                      logEvent('Lembrete de revisão simulado.');
                    }),
            ),
          )
          .join(''),
      6,
    );
    const commission = card(
      'comissao',
      'Comissão',
      '<div class="sd-corner">' +
        tag('Plano Pro') +
        '</div>' +
        big('8%') +
        'por pedido + €0,30' +
        sm('Pago à plataforma · 30 dias') +
        big(money(Math.round(amount * 0.08 + orders * 0.3))),
      4,
    );
    const health = card(
      'saude',
      'Saúde da conta',
      '<div class="sd-corner">' +
        tag('Excelente') +
        '</div><div class="sd-health">' +
        [
          ['Envios no prazo', '98%', 98, 'Meta ≥ 95%'],
          ['Taxa de cancelamento', '0,4%', 20, 'Meta ≤ 2%'],
          ['Tempo de resposta', '2,1 h', 18, 'Meta ≤ 12 h'],
          ['Violações das políticas', '0', 0, 'Últimos 90 dias'],
        ]
          .map(([t, v, p, d]) => '<div>' + line(t, v) + bar(p, '#57d695') + sm(d) + '</div>')
          .join('') +
        '</div>',
      8,
    );
    return (
      head(
        btn('←　Todos os vendedores', () => go(16), '', 'Todos os vendedores') +
          menu(
            '⇩　Exportar　▾',
            [
              [
                'Perfil',
                () =>
                  csv('perfil', [
                    ['Vendedor', 'Receita', 'Pedidos'],
                    [x.name, amount, orders],
                  ]),
              ],
              [
                'Produtos',
                () =>
                  csv('produtos', [
                    ['Produto', 'Preço', 'Estoque'],
                    ...items.map((y) => [y.name, y.price, y.stock]),
                  ]),
              ],
              ['Repasses', () => csv('repasses', [['Repasse', 'Data', 'Valor'], ...payouts])],
            ],
            'Exportar',
          ),
      ) +
      profile +
      metrics +
      sales +
      payment +
      productsCard +
      reviewsCard +
      activity +
      company +
      checks +
      commission +
      health
    );
  }
  function reviews() {
    const data = db.reviews,
      queue = data.filter((x) => x.status === 2),
      missing = data.filter((x) => !x.reply && x.status !== 3).length;
    const stars = (n) =>
      `<span class="rv-stars" role="img" aria-label="${n} de 5 estrelas">${'★'.repeat(n)}${'☆'.repeat(5 - n)}</span>`;
    const mark = (x, status, reason = '') => {
      x.status = status;
      x.reason = reason;
      selected.delete(x);
    };
    const change = (x, status, reason) => {
      mark(x, status, reason);
      done(reviewStates[status]);
    };
    const photo = (x, large = false) =>
      x.product === 'Luminária de mesa Halo'
        ? '<span class="rv-box">' + svg('M6 21h12M12 21V9M5 9h14L16 3H8zM17 10v4') + '</span>'
        : x.img == null
          ? '<span class="rv-box">' +
            svg('M2 7l10-5 10 5v11l-10 5-10-5zM2 7l10 5 10-5M12 12v11M7 5l10 5v5') +
            '</span>'
          : pic(x.img, (large ? 'rv-large' : 'thumb') + ' rv-img ' + (x.img === 4 ? 'rv-cup' : ''));
    const flag = (x) =>
      x.status === 2
        ? change(x, 0)
        : modal(
            'Sinalizar avaliação',
            field('Motivo', options('reason', reasons, 0, 'Motivo')),
            (v) => change(x, 2, reasons[v.reason]),
            'Sinalizar',
          );
    const groups = [null, 1, 2, 0, 3];
    const filtered = data
      .filter(
        (x) =>
          matches(x.name, x.title, x.text, x.product, x.store) &&
          (!state.rating || x.rating === 6 - state.rating) &&
          (!state.filter || (state.filter === 5 ? x.photos : x.status === groups[state.filter])),
      )
      .sort((a, b) => [0, a.rating - b.rating, b.helpful - a.helpful][state.sort || 0]);
    const show = filtered.slice(0, (page + 1) * 6);
    const metrics = kpis([
      [
        'nota',
        'Nota média',
        '4,61 <span class="rv-star">★</span>',
        svg('M2 19l7-7 4 4 9-10m-6 0h6v6') + '+0,06 · 18,4 mil avaliações',
      ],
      ['volume', 'Avaliações · 30 dias', '2.850', svg('M2 19l7-7 4 4 9-10m-6 0h6v6') + '7% vs. mês anterior'],
      [
        'respostas',
        'Sem resposta' + (missing / data.length >= 0.1 ? tag('Acima da meta', 1) : ''),
        fmt((100 * missing) / data.length) + '%',
        'Meta abaixo de 10%',
      ],
      [
        'moderacao',
        'Em moderação' + (queue.length ? tag('Ação', 2) : ''),
        queue.length,
        'Sinalizadas por clientes ou IA',
      ],
    ]);
    const ratings = card(
      'estrelas',
      'Notas',
      sm('Clique em uma nota para filtrar as avaliações') +
        '<div class="rv-score"><div>' +
        big('4,61') +
        stars(5) +
        sm('18.412 avaliações') +
        '</div><div>Último trimestre <span class="positive">+0,06</span>Média da categoria<span>4,38 <span class="positive">+0,23</span></span>Nesta semana<span>322 avaliações</span></div></div>' +
        [71, 18, 6, 3, 2]
          .map((p, i) =>
            btn(
              '<span>' + (5 - i) + '★</span>' + bar(p, i < 3 ? '#f8b557' : '#f7876b') + p + '%',
              () => {
                set('rating', state.rating === i + 1 ? 0 : i + 1);
                jump('tabela');
              },
              'rv-rate ' + (state.rating === i + 1 ? 'chosen' : ''),
              'Filtrar por ' + (5 - i) + ' estrelas',
            ),
          )
          .join(''),
      5,
    );
    const weekly = card(
      'serie',
      'Média semanal',
      sm('7 de 12 semanas na meta de 4,50 ou acima') +
        graph(
          [
            {
              name: 'Nota média',
              data: [4.42, 4.45, 4.44, 4.48, 4.5, 4.47, 4.52, 4.55, 4.51, 4.56, 4.58, 4.61],
            },
          ],
          dates(84)
            .filter((_, i) => i % 7 === 0)
            .map((t) => t.replace(' de ', ' ').replace('.', '')),
          'line',
          282,
          '',
        ),
      7,
    );
    const sentiment = card(
      'sentimento',
      'Sentimento por assunto',
      sm('74% positivas · 12% neutras · 14% negativas em 4.218 menções classificadas') +
        '<div class="rv-switch">' +
        tabs('topic', ['Por menções', 'Mais negativas']) +
        '</div>' +
        topics
          .map((t, i) => ({
            t,
            total: [1308, 1012, 801, 464, 380, 253][i],
            neg: [12, 42, 28, 36, 30, 59][i],
            trend: ['+3', '−4', '+6', '+1', '−2', '−7'][i],
          }))
          .sort((a, b) => (state.topic ? b.neg - a.neg : b.total - a.total))
          .map(
            ({ t, total, neg, trend }) =>
              `<div class="rv-topic"><div>${t}${sm(fmt(total) + ' menções · ' + fmt((total / 4218) * 100) + '%')}</div><div class="rv-split" title="${neg}% negativas · ${100 - neg}% positivas"><i style="width:${neg / 2}%"></i><i style="width:${(100 - neg) / 2}%"></i></div><small class="${trend.startsWith('+') ? 'positive' : 'negative'}">${trend} em 30 dias</small></div>`,
          )
          .join('') +
        '<div class="rv-key">Negativas <span>Positivas</span></div>',
    );
    const review = (x) => {
      const i = data.indexOf(x);
      const pictures = x.photos
        ? wrap(
            ...range(x.img == null ? 0 : x.photos).map((_, j) =>
              btn(
                photo(x),
                () => modal(x.product, photo(x, true)),
                'plain',
                'Ampliar foto ' + (j + 1) + ' de ' + x.name,
              ),
            ),
            sm(x.photos === 1 ? '1 foto do cliente' : x.photos + ' fotos do cliente'),
          )
        : '';
      return `<article class="rv-card">
 <div class="rv-row">${pick(x, x.name)}${avatar([2, 1, 5, 4, 0, 3][i % 6])}<div>${x.name} ${x.verified ? tag('Compra verificada', 4) : ''}${sm(x.date + ' · ' + x.country)}</div><div class="rv-badges">${stars(x.rating)} ${tag(reviewStates[x.status], x.status)} ${x.featured ? tag('Destaque', 1) : ''}</div></div>
 <div class="rv-row">${photo(x)}<div>${x.product} <span>por ${x.store}</span></div></div>
 <div><b>${x.title}</b><p>${x.text}</p></div>${pictures}
 ${x.reply ? '<blockquote>' + x.store + ' respondeu · ' + E(x.reply) + '</blockquote>' : ''}
 ${x.status === 2 ? '<span class="negative">⚐ Sinalizada · ' + E(x.reason) + '</span>' : ''}
 ${wrap(
   btn(x.reply ? 'Editar resposta' : 'Responder', () => reply(x)),
   btn(x.status === 3 ? 'Publicar' : 'Ocultar', () => change(x, x.status === 3 ? 0 : 3)),
   btn(x.status === 2 ? 'Retirar sinalização' : 'Sinalizar', () => flag(x)),
   btn(svg('M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M5 5l14 14') + 'Spam', () => change(x, 3, 'Spam')),
   btn(svg('M3 21l7-7M4 10l10 10 1-5 6-5-7-7-5 6z') + (x.featured ? 'Remover destaque' : 'Destacar'), () => {
     x.featured = !x.featured;
     done('Destaque atualizado.');
   }),
   btn(
     x.helpful + ' acharam útil',
     () => {
       x.helpful += x.voted ? -1 : 1;
       x.voted = !x.voted;
       done('Voto atualizado.');
     },
     'plain rv-help',
   ),
 )}</article>`;
    };
    const feed = card(
      'tabela',
      'Avaliações',
      sm((show.length ? '1–' + show.length : '0') + ' de ' + filtered.length + ' avaliações') +
        wrap(
          search('Buscar avaliações'),
          options(
            'rating',
            L('Todas as notas|5 estrelas|4 estrelas|3 estrelas|2 estrelas|1 estrela'),
            state.rating,
            'Nota',
          ),
          options('sort', L('Mais recentes|Menor nota|Mais úteis'), state.sort, 'Ordenação'),
        ) +
        tabs(
          'filter',
          L('Todas|A responder|Sinalizadas|Publicadas|Ocultas|Com fotos').map((t, i) =>
            i === 5 ? t : t + ' ' + (i ? data.filter((x) => x.status === groups[i]).length : data.length),
          ),
        ) +
        (show.length ? selectAll(show) : sm('Nenhuma avaliação encontrada.')) +
        bulk([
          ['Publicar', (xs) => xs.forEach((x) => mark(x, 0))],
          ['Ocultar', (xs) => xs.forEach((x) => mark(x, 3))],
          ['Marcar como spam', (xs) => xs.forEach((x) => mark(x, 3, 'Spam'))],
        ]) +
        show.map(review).join('') +
        (filtered.length > show.length
          ? btn(
              'Carregar mais · ' + (filtered.length - show.length) + ' restantes',
              () => {
                page++;
                draw();
              },
              'rv-more',
            )
          : ''),
    );
    const moderation = card(
      'fila',
      'Fila de moderação　' + tag(queue.length, 2),
      queue
        .map(
          (x) =>
            `<div class="rv-queue"><div>${x.name}　${stars(x.rating)}${sm(x.date + ' · ' + E(x.reason))}<p>${x.text}</p></div><div>${btn('Manter', () => change(x, 0))}${btn('Remover', () => change(x, 3))}</div></div>`,
        )
        .join('') || sm('Nenhuma avaliação em moderação.'),
    );
    const ranked = card(
      'ranking',
      'Produtos por nota',
      [0, 7, 3, 4, 1, 6]
        .map((j, i) => {
          const x = data[j];
          return (
            (i % 3 ? '' : '<h3>' + (i ? 'Precisam de atenção' : 'Melhores notas') + '</h3>') +
            btn(
              '<b>#' +
                ((i % 3) + 1) +
                '</b>' +
                photo(x) +
                '<span>' +
                x.product +
                sm(
                  x.store +
                    ' · ' +
                    ['412 avaliações', '286 avaliações', '198 avaliações', 'Defeitos', 'Embalagem', 'Preço'][
                      i
                    ],
                ) +
                '</span><span><i class="rv-star">★</i> ' +
                fmt([4.9, 4.8, 4.8, 3.1, 3.6, 3.8][i], 1) +
                '</span>',
              () => {
                state = { find: x.product };
                page = 0;
                draw();
                jump('tabela');
              },
              'rv-ranked',
              x.product,
            )
          );
        })
        .join(''),
    );
    const models = card(
      'modelos-de-resposta',
      'Modelos de resposta',
      sm('Clique em “Responder” em uma avaliação para inserir um modelo.') +
        db.templates
          .map((v, i) =>
            btn(
              labels[i] + ' <span>· ' + db.uses[i] + ' usos</span>' + sm(E(v)),
              () =>
                modal('Editar modelo', area('text', v, 'Modelo'), (d) => {
                  if (d.text.trim()) {
                    db.templates[i] = d.text.trim();
                    done('Modelo salvo.');
                  }
                }),
              'rv-template',
              'Editar modelo ' + labels[i],
            ),
          )
          .join(''),
    );
    return (
      head(btn(queue.length + ' em moderação', () => jump('fila'))) +
      metrics +
      ratings +
      weekly +
      sentiment +
      column(8, feed) +
      column(4, moderation, ranked, models)
    );
  }
  function draw() {
    const prev = document.activeElement,
      key = prev?.dataset.f,
      pos = key ? prev.selectionStart : null;
    charts.forEach((c) => c.destroy());
    charts = [];
    chartJobs = [];
    actions = [];
    if ([14, 16, 17].includes(view)) state.period ??= 1;
    const content = [
      categories,
      addProduct,
      catalogue,
      catalogue,
      projectsPage,
      transactions,
      transaction,
      sellers,
      seller,
      reviews,
    ][view - 9]();
    root.innerHTML =
      '<div class="store-layout ' +
      (view === 9
        ? 'categories'
        : view === 10
          ? 'product-form'
          : view === 11
            ? 'product-list'
            : view === 12
              ? 'product-list product-grid'
              : view === 13
                ? 'product-list projects-board'
                : view === 14
                  ? 'product-list transaction-list'
                  : view === 15
                    ? 'product-list tx-detail'
                    : view === 16
                      ? 'product-list seller-list'
                      : view === 17
                        ? 'product-list sd'
                        : view === 18
                          ? 'product-list rv'
                          : '') +
      '">' +
      content +
      '</div><dialog aria-label="Detalhes"></dialog><output role="status"></output>';
    if ([11, 12, 14, 16].includes(view)) {
      const master = $('thead input, [data-key=grade] > .tick input');
      if (master) master.indeterminate = !master.checked && !!$('tbody input:checked,.tiles input:checked');
    }
    decorate?.();
    if (window.ApexCharts) chartJobs.forEach((fn) => fn());
    if (key) {
      const next = all('[data-f]').find((el) => el.dataset.f === key);
      next?.focus({ preventScroll: true });
      if (pos != null) next?.setSelectionRange(pos, pos);
    }
  }
  root.onclick = (e) => {
    const b = e.target.closest('[data-a]');
    all('.dropdown[open]').forEach((d) => {
      if (b || !d.contains(e.target)) d.open = false;
    });
    if (b) actions[b.dataset.a](e);
  };
  root.onmousedown = (e) => {
    if (e.target.closest('.format button')) e.preventDefault();
  };
  root.onpaste = (e) => {
    if (e.target.closest('.rich')) {
      e.preventDefault();
      document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
    }
  };
  root.onkeydown = (e) => {
    if (e.key === 'Escape') all('.dropdown[open]').forEach((d) => (d.open = false));
    const k = e.target.dataset.f;
    if (view === 10 && ['tags', 'sizes', 'colors'].includes(k) && e.key === 'Enter') {
      e.preventDefault();
      const t = e.target.value.trim();
      if (t && !entry[k].includes(t) && entry[k].length < 10) entry[k].push(t);
      draw();
    }
  };
  async function upload(files) {
    for (const file of files) {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 2000000)
        return notice('Escolha PNG, JPEG ou WebP de até 2 MB');
      const url = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
      });
      if (!url) return notice('Não foi possível ler a imagem.');
      if (view === 9) editCat.url = url;
      else {
        const image = new Image();
        image.src = url;
        try {
          await image.decode();
        } catch {
          return notice('Imagem inválida.');
        }
        if (view === 17) {
          currentSeller().inventory.push({
            name: file.name.replace(/\.[^.]+$/, ''),
            url,
            img: 0,
            price: 0,
            stock: 0,
            hidden: true,
            color: '',
            sold: 0,
          });
          state.stock = 3;
          continue;
        }
        photo =
          entry.media.push({
            url,
            img: 2,
            dimensions: image.width + ' × ' + image.height,
            alt: '',
            role: +!!entry.media.length,
          }) - 1;
      }
    }
    if (view === 17) return done('Fotos adicionadas aos rascunhos.');
    draw();
  }
  root.ondragover = (e) => {
    if (e.target.closest('.upload')) e.preventDefault();
  };
  root.ondrop = (e) => {
    if (e.target.closest('.upload')) {
      e.preventDefault();
      upload(e.dataTransfer.files);
    }
  };
  root.onchange = (e) => {
    const el = e.target;
    if (el.hasAttribute('data-c')) actions[el.dataset.c](el.checked);
    if (el.hasAttribute('data-file')) upload(el.files);
  };
  root.oninput = (e) => {
    const el = e.target,
      key = el.dataset.f;
    if (!key || (view === 10 && ['tags', 'sizes', 'colors'].includes(key)) || el.closest('dialog')) return;
    if (view === 17 && key === 'internal') {
      state.internal = el.value;
      return;
    }
    if (el.isContentEditable) {
      const ready = entry.desc.length >= 120;
      entry.rich = safeDescription(el.innerHTML);
      entry.desc = el.innerText;
      $('.length').textContent = entry.desc.length + ' / 120 caracteres recomendados';
      if (!only && ready !== entry.desc.length >= 120) {
        const box = $('#exemplo-prontidao');
        const score = parseInt(box.querySelector('strong').textContent) + (ready ? -15 : 15);
        box.querySelector('strong').textContent = score;
        box.querySelector('.meter').style.setProperty('--score', score + '%');
        box.querySelector('small').textContent =
          score === 100 ? 'Tudo pronto para publicar' : 'Faltam ' + (100 - score) + ' pontos para concluir';
        box.querySelectorAll('.line')[2].firstChild.textContent = ready ? '○' : '✓';
      }
      return;
    }
    const v = el.tagName === 'SELECT' ? +el.value : el.value;
    if (view === 9 && L('name|slug|desc|seo|group').includes(key)) {
      editCat[key] = v;
      if (key === 'name') editCat.slug = slug(v);
    } else if (view === 10) {
      if (key === 'collection') entry.collections[v] = true;
      else if (key === 'alt') entry.media[photo].alt = v;
      else if (key === 'role') {
        entry.media[photo].role = v;
        if (v && photo === 0) {
          if (entry.media.length > 1) {
            entry.media[1].role = 0;
            entry.media.unshift(...entry.media.splice(1, 1));
            photo = 1;
          } else entry.media[0].role = 0;
        } else if (!v && photo !== 0) {
          entry.media[0].role = 1;
          entry.media.unshift(...entry.media.splice(photo, 1));
          photo = 0;
        }
      } else if (key.startsWith('vstock:') || key.startsWith('vprice:'))
        entry.variants[key.slice(7)][key.slice(1, 6)] = v;
      else {
        entry[key] = v;
        if (key === 'name') entry.slug = slug(v);
      }
    } else {
      state[key] = v;
      page = 0;
      if (key === 'limit') limit = [10, 25, 50][v];
    }
    if (el.type === 'number' && el.validity.badInput) return;
    if (view === 10 && el.type === 'number' && el.validity.rangeUnderflow) {
      el.value = 0;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      return;
    }
    draw();
  };
  draw();
  const theme = root.closest('[data-bs-theme]');
  if (theme) {
    const observer = new MutationObserver(() => {
      if (!root.isConnected) observer.disconnect();
      else if (charts.length) draw();
    });
    observer.observe(theme, { attributes: true, attributeFilter: ['data-bs-theme'] });
  }
}
