// Self-contained so the documentation can export the demo without portal controls.
export function applications(root, view, only = '', files = [], decorate) {
  root.className = 'studio apps';
  const L = (s) => s.split('|'),
    E = (s) =>
      String(s ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;'),
    range = (n) => Array.from({ length: n }, (_, i) => i),
    $ = (s) => root.querySelector(s);
  const titles = L('E-mail|Gerenciador de arquivos|Ponto de venda|Chat|Publicações|Calendário'),
    subs = L(
      'Caixa compartilhada e conversas com clientes|Arquivos, recursos e pastas compartilhadas|Caixa 1 · Loja de Berlim · aberto desde 09:02|Conversas em tempo real com a equipe e clientes|Planeje, escreva e agende conteúdo|Sessões, prazos e reuniões do estúdio',
    );
  let actions = [],
    state = {},
    query = '',
    toast;
  const act = (f) => actions.push(f) - 1,
    b = (t, f, c = '', aria = '') =>
      '<button type="button" class="' +
      c +
      '" data-act="' +
      act(f) +
      '" ' +
      (aria ? 'aria-label="' + E(aria) + '"' : '') +
      '>' +
      t +
      '</button>',
    sm = (t) => '<small>' + t + '</small>',
    row = (...a) => '<div class="arow">' + a.join('') + '</div>',
    grow = (t) => '<div class="grow">' + t + '</div>',
    strong = (t) => '<b>' + t + '</b>',
    face = (i) =>
      '<i class="face" style="background-position:' + (i % 3) * 50 + '% ' + (i % 6 > 2 ? 100 : 0) + '%"></i>',
    pic = (i) =>
      '<span class="apic" style="background-position:' +
      ((i % 4) * 100) / 3 +
      '% ' +
      (Math.floor(i / 4) * 100) / 3 +
      '%"></span>';
  const field = (k, t, v = '', type = 'text', attrs = '') =>
      '<label>' +
      t +
      '<input name="' +
      k +
      '" type="' +
      type +
      '" value="' +
      E(v) +
      '" ' +
      attrs +
      '></label>',
    area = (k, v = '', hint = 'Mensagem') =>
      '<textarea name="' +
      k +
      '" placeholder="' +
      hint +
      '" aria-label="' +
      hint +
      '">' +
      E(v) +
      '</textarea>',
    select = (k, opts, i = 0, attr = '') =>
      '<select name="' +
      k +
      '" aria-label="' +
      E(opts[0]) +
      '" ' +
      attr +
      '>' +
      opts
        .map((t, j) => '<option value="' + j + '" ' + (j === i ? 'selected' : '') + '>' + E(t) + '</option>')
        .join('') +
      '</select>';
  const search = (t) =>
      '<input type="search" placeholder="' + t + '" aria-label="' + t + '" value="' + E(query) + '">',
    matches = (t) => t.toLowerCase().includes(query.toLowerCase()),
    tabs = (k, opts, fn) =>
      row(
        ...opts.map((t, i) =>
          b(
            t,
            () => {
              state[k] = i;
              fn?.(i);
              draw();
            },
            (state[k] || 0) === i ? 'active' : '',
          ),
        ),
      );
  const head = (tools) =>
      only
        ? ''
        : '<header><h1>' +
          titles[view - 20] +
          '</h1>' +
          sm(subs[view - 20]) +
          '<div class="tools">' +
          tools +
          '</div></header>',
    card = (id, t, body, n = 12, c = '') =>
      only && only !== id
        ? ''
        : '<section id="exemplo-' +
          id +
          '" data-key="' +
          id +
          '" class="component-example ' +
          c +
          '" style="--span:' +
          (only ? 12 : n) +
          '"><h2>' +
          t +
          '</h2>' +
          body +
          '</section>';
  function show(id) {
    if (only) {
      only = id;
      draw();
    }
    $('#exemplo-' + id)?.scrollIntoView({ block: 'nearest' });
  }
  function done(msg) {
    draw();
    if (msg) {
      $('output').textContent = msg;
      clearTimeout(toast);
      toast = setTimeout(() => ($('output').textContent = ''), 3000);
    }
  }
  function modal(title, html, submit, label = 'Salvar', extra = '') {
    const d = $('dialog');
    d.innerHTML =
      '<form><h2>' +
      E(title) +
      '</h2>' +
      html +
      row(
        b('Fechar', () => d.close()),
        extra,
        submit ? '<button class="active">' + label + '</button>' : '',
      ) +
      '</form>';
    d.querySelector('form').onsubmit = (e) => {
      e.preventDefault();
      const v = Object.fromEntries(new FormData(e.target));
      d.close();
      submit?.(v);
    };
    if (!d.open) d.showModal();
  }
  const download = (name, data) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data]));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  };
  const storage =
    '<h3>Armazenamento</h3>' +
    sm('11,2 de 15 GB usados') +
    '<div class="track"><i style="width:75%;background:var(--accent)"></i></div>';
  const labels = L('Clientes|Faturas|Projetos|Interno'),
    folders = L('Entrada|Favoritos|Adiados|Enviados|Rascunhos|Arquivo|Spam|Lixeira');
  const mail = L(
    'Lena Krüger|Ana Petit|Amira Haddad|Erik Lund|Leo Park|Marco Bellini|Pagamentos|Sofie Dahl|Jon Reyes|Alex Reyes|Sara Ortiz|Ofertas|Boletim',
  ).map((name, i) => ({
    name,
    subject: L(
      'Campanha de primavera — artes finais|INV-1042 paga · Fjord Outdoor|Lançamento de óculos — embalagem|Lookbook — datas das fotos|Resumo semanal do estúdio|Site — segunda rodada|Repasse de €8.920 a caminho|Fotos de cama — objetos|Novo orçamento|Planejamento|Notas de produção|Oferta especial|Inscrição',
    )[i],
    text:
      L(
        'Perfeito. O texto chega na quinta. Podemos ter também um corte 9:16 para os stories?|A Fjord Outdoor pagou a INV-1042 (€12.400) hoje cedo.|Precisamos de novas embalagens para os estojos. Podemos conversar na próxima semana?|Vamos incluir mais meio dia no estúdio em 13 de novembro.|As entregas da Nordic Thread estão em dia.|Vamos testar duas fontes com serifa.|Seu repasse chega em até dois dias úteis.|A Kaya pode emprestar os acessórios.|Segue o orçamento revisado.',
      )[i] || '',
    folder: i < 9 ? 0 : i < 11 ? 4 : 6,
    label: [0, 1, 0, 2, 3, 0, 1, 2, 0][i] || 0,
    time: L('09:42|09:10|08:31|17:55|15:20|11:04|Sex|Sex|Qui')[i] || 'Ontem',
    star: i === 3 || i === 6,
    unread: [1, 2].includes(i),
    attachments: !i
      ? ['Guia da marca v3.pdf', 'Lista de fotos.xls']
      : [1, 3, 5].includes(i)
        ? ['Resumo.pdf']
        : [],
    replies: [],
  }));
  let current = mail[0],
    folder = 0;
  function compose(m = {}) {
    const save = (v, f) => {
      const item = {
        ...m,
        name: v.to,
        to: v.to,
        subject: v.subject,
        text: v.body,
        label: +v.label,
        folder: f,
        time: 'Agora',
        replies: [],
        attachments: v.file?.name ? [v.file] : [],
      };
      if (mail.includes(m)) mail.splice(mail.indexOf(m), 1);
      mail.unshift(item);
      current = item;
      folder = f;
      query = '';
      state.filter = 0;
      done(f === 4 ? 'Rascunho salvo' : 'Envio simulado');
    };
    modal(
      'Nova mensagem',
      field('to', 'Para', m.to || '', 'email', 'required') +
        field('subject', 'Assunto', m.subject, 'text', 'required') +
        select('label', labels, m.label) +
        area('body', m.text) +
        field('file', 'Anexos', '', 'file'),
      (v) => save(v, 3),
      'Enviar',
      b('Salvar rascunho', () =>
        save(
          { ...Object.fromEntries(new FormData($('form'))), to: $('[name=to]').value || 'Sem destinatário' },
          4,
        ),
      ),
    );
  }
  function inbox() {
    const inFolder = (x, i) =>
      i >= 8 ? x.folder === 0 && x.label === i - 8 : i === 1 ? x.star && x.folder !== 7 : x.folder === i;
    const filtered = () =>
      mail.filter(
        (x) =>
          inFolder(x, folder) &&
          matches(x.name + x.subject + x.text) &&
          (!state.filter || (state.filter === 1 ? x.unread : x.attachments.length)),
      );
    const rows = filtered();
    if (!rows.includes(current)) current = rows[0];
    const m = current,
      open = (x) => {
        current = x;
        x.unread = false;
        if (state.filter === 1) state.filter = 0;
        draw();
        show('leitura');
      };
    const nav = [...folders, ...labels]
      .map(
        (t, i) =>
          (i === 8 ? '<h3>Marcadores</h3>' : '') +
          b(
            row(
              grow((i >= 8 ? '● ' : '◇ ') + t),
              sm(mail.filter((x) => inFolder(x, i) && (i !== 0 || x.unread)).length || ''),
            ),
            () => {
              folder = i;
              query = '';
              state.filter = 0;
              draw();
              show('entrada');
            },
            'tile ' + (folder === i ? 'active' : ''),
          ),
      )
      .join('');
    const move = (i) => {
      m.folder = i;
      done('Movida para ' + folders[i]);
    };
    return (
      head(b('✎ Escrever', () => compose(), 'active')) +
      card('pastas', 'Pastas', nav + storage, 2) +
      card(
        'entrada',
        [...folders, ...labels][folder],
        sm(
          rows.length +
            ' conversas · ' +
            (rows.filter((x) => x.unread).length +
              (!folder && !query && !state.filter && current === mail[0] ? 1 : 0)) +
            ' não lidas',
        ) +
          search('Buscar e-mails') +
          tabs('filter', L('Todos|Não lidos|Anexos')) +
          '<div class="scroll">' +
          rows
            .map((x) =>
              b(
                row(
                  face(mail.indexOf(x)),
                  grow(
                    strong(E(x.name)) +
                      sm(E(x.subject)) +
                      sm(E(x.text.slice(0, 90))) +
                      sm('● ' + labels[x.label]),
                  ),
                  sm(x.time + (x.star ? ' ★' : '')),
                ),
                () => open(x),
                'tile ' + (x === m ? 'picked ' : '') + (x.unread ? 'unread' : ''),
              ),
            )
            .join('') +
          '</div>',
        4,
      ) +
      card(
        'leitura',
        m ? E(m.subject) : 'Sem mensagens',
        m
          ? row(
              ...[5, 2, 6, 7].map((i, j) => b(['▣', '◷', '⚠', '×'][j], () => move(i), '', folders[i])),
              b(
                m.star ? '★' : '☆',
                () => {
                  m.star = !m.star;
                  draw();
                },
                '',
                'Favorito',
              ),
              b(
                '✉',
                () => {
                  m.unread = !m.unread;
                  draw();
                },
                '',
                m.unread ? 'Marcar como lida' : 'Marcar como não lida',
              ),
              b(
                '↩',
                () => {
                  m.all = !m.all;
                  draw();
                },
                '',
                m.all ? 'Responder só ao remetente' : 'Responder a todos',
              ),
              b('↪', () => compose({ subject: 'Enc. ' + m.subject, text: m.text }), '', 'Encaminhar'),
              b('‹', () => open(rows.at(rows.indexOf(m) - 1))),
              b('›', () => open(rows[(rows.indexOf(m) + 1) % rows.length])),
            ) +
              (m === mail.find((x) => x.name === 'Lena Krüger')
                ? row(face(0), 'Lena Krüger · Sex') +
                  '<p>Adoramos a direção B. Podemos aquecer a foto principal? O lançamento mudou para 8 de março. Conseguimos fechar até 24 de fevereiro?</p>' +
                  row(face(1), 'Alex Reyes · Sáb') +
                  '<p>Sim! Enviaremos duas opções amanhã. O dia 24 funciona se o texto estiver pronto até sexta.</p>'
                : '') +
              row(face(0), E(m.name), sm(m.time)) +
              '<p>' +
              E(m.text) +
              '</p>' +
              row(...m.attachments.map((f) => b(E(f.name || f), () => download(f.name || f, f)))) +
              m.replies.map((t) => '<p>Você · ' + E(t) + '</p>').join('') +
              (folder === 4
                ? b('Editar rascunho', () => compose({ ...m, to: m.name }))
                : row(
                    ...L('Recebido, obrigado!|Vou conferir e retorno hoje.|Podemos conversar?').map((t) =>
                      b(t, () => {
                        $('[name=reply]').value = m.draft = t;
                      }),
                    ),
                  ) +
                  area('reply', m.draft, m.all ? 'Responder a todos' : 'Responder a ' + E(m.name)) +
                  row(
                    '<label class="clip">Anexar<input name="attachment" type="file"></label>',
                    b(
                      'Enviar',
                      () => {
                        const t = $('[name=reply]').value;
                        if (t.trim()) {
                          m.replies.push((m.all ? 'Para todos · ' : '') + t);
                          m.draft = '';
                          const file = $('[name=attachment]').files[0];
                          if (file) m.attachments.push(file);
                          done('Resposta simulada');
                        }
                      },
                      'active',
                    ),
                  ))
          : '',
        6,
      )
    );
  }
  const projects = L('Nordic Thread|Fjord Outdoor|Kaya Ceramics|Mira Optics|Interno'),
    places = L('Todos os arquivos|Meus arquivos|Compartilhados|Recentes|Favoritos|Lixeira'),
    types = L('Todos|Documentos|Imagens|Vídeos|Compactados');
  const docs = L(
    'Campanha de primavera — artes|Guia da marca v3|Stories 9:16|Projeção do trimestre|Kaya — páginas de produto|Seleção do lookbook|Plano de Bergen|Comentários da rodada 2|Portfólio 2026|Painel de referências|Embalagem dos óculos|Contrato Fjord|Fotos de cerâmica|Acordo Mira|Tabela de preços|Arquivo antigo',
  ).map((name, i) => ({
    name,
    project: [0, 0, 0, 4, 2, 1, 1, 2, 4, 1, 3, 1, 2, 3, 4, 4][i],
    ext: L('FIG|PDF|PNG|XLS|FIG|ZIP|PDF|DOC|MP4|JPG|PDF|DOC|JPG|PDF|PDF|ZIP')[i],
    size: L(
      '48 MB|4,2 MB|13 MB|120 KB|36 MB|1,84 GB|640 KB|50 KB|620 MB|2,1 MB|1,3 MB|210 KB|2 MB|180 KB|900 KB|1 MB',
    )[i],
    modified: [
      '25 min',
      '2 h',
      '5 h',
      '10 h',
      '23 h',
      'Ontem',
      'Ontem',
      'Ontem',
      'Ontem',
      '2 dias',
      '2 dias',
      '3 dias',
      '4 dias',
      '5 dias',
      '7 dias',
    ][i],
    star: i % 4 === 0,
    trash: i === 15,
    mine: i % 2 === 1,
    status: [2, 6, 11, 14, 1].includes(i) ? 2 : i % 4 === 0 ? 1 : 0,
    version: 3,
    users: ['Alex Reyes', 'Olivia Lane', 'Lena Krüger'],
  }));
  let doc = docs[0],
    place = 0;
  function upload(list) {
    for (const file of list) {
      doc = {
        file,
        name: file.name,
        ext: file.name.split('.').pop().toUpperCase(),
        size: Math.ceil(file.size / 1024) + ' KB',
        project: place >= 6 ? place - 6 : 4,
        status: 0,
        mine: true,
        users: ['Olivia Lane'],
        version: 1,
      };
      docs.unshift(doc);
    }
    query = '';
    state.kind = 0;
    if (place < 6) place = 0;
    done('Arquivo adicionado');
  }
  function manager() {
    const accepts = (x, i) =>
      i === 5
        ? x.trash
        : !x.trash &&
          (i >= 6 ? x.project === i - 6 : [true, x.mine, !x.mine, docs.indexOf(x) < 9, x.star][i]);
    const status = L('Rascunho|Em revisão|Aprovado'),
      rows = docs.filter(
        (x) =>
          accepts(x, place) &&
          matches(x.name + projects[x.project]) &&
          (!state.kind ||
            state.kind ===
              (/^(PNG|FIG|JPG|WEBP)$/.test(x.ext) ? 2 : x.ext === 'MP4' ? 3 : x.ext === 'ZIP' ? 4 : 1)),
      );
    if (!rows.includes(doc)) doc = rows[0];
    const x = doc,
      nav = [...places, ...projects],
      share = () =>
        modal(
          'Compartilhar',
          field('email', 'E-mail', '', 'email', 'required') + select('role', ['Pode editar', 'Pode ver']),
          (v) => {
            x.users.push(v.email + ' · ' + (+v.role ? 'Pode ver' : 'Pode editar'));
            done('Convite simulado');
          },
          'Convidar',
        );
    return (
      head(
        b('Nova pasta', () =>
          modal(
            'Nova pasta',
            field('name', 'Nome da pasta', '', 'text', 'required'),
            (v) => {
              projects.push(v.name);
              place = projects.length + 5;
              draw();
            },
            'Criar pasta',
          ),
        ) + b('↑ Enviar', () => $('[name=upload]').click(), 'active'),
      ) +
      card(
        'locais',
        'Arquivos',
        nav
          .map(
            (t, i) =>
              (i === 6 ? '<h3>Projetos</h3>' : '') +
              b(
                row(grow('▱ ' + E(t)), sm(docs.filter((x) => accepts(x, i)).length)),
                () => {
                  place = i;
                  query = '';
                  state.kind = 0;
                  draw();
                  show('lista');
                },
                'tile ' + (i === place ? 'active' : ''),
              ),
          )
          .join('') +
          storage +
          L('Imagens · 4,8 GB|Vídeos · 3,9 GB|Documentos · 1,6 GB|Compactados · 0,9 GB').map(sm).join(''),
        3,
      ) +
      card(
        'lista',
        E(nav[place]),
        row(grow(sm(rows.length + ' arquivos')), tabs('mode', ['Lista', 'Grade'])) +
          search('Buscar arquivos') +
          tabs('kind', types) +
          '<label class="drop">☁ Arraste arquivos ou clique aqui<input type="file" multiple name="upload"></label><div class="scroll ' +
          (state.mode ? 'agrid' : '') +
          '">' +
          rows
            .map(
              (y) =>
                '<div class="arow file ' +
                (y === x ? 'picked' : '') +
                '">' +
                grow(
                  b(
                    row(
                      strong(E(y.ext)),
                      grow(E(y.name) + sm(E(projects[y.project]))),
                      sm(y.modified || 'Agora'),
                      sm(y.size),
                      sm(status[y.status]),
                    ),
                    () => {
                      doc = y;
                      draw();
                      show('detalhes');
                    },
                    'tile',
                  ),
                ) +
                b(
                  y.star ? '★' : '☆',
                  () => {
                    y.star = !y.star;
                    draw();
                  },
                  '',
                  'Favorito',
                ) +
                '</div>',
            )
            .join('') +
          '</div>',
        6,
      ) +
      card(
        'detalhes',
        x ? E(x.name) : 'Detalhes',
        x
          ? '<div class="preview">' +
              E(x.ext) +
              '</div>' +
              sm(E(projects[x.project])) +
              row(
                b('Baixar', () => download(x.name, x.file || x.name), 'active'),
                b('Compartilhar', share),
                b(x.trash ? 'Restaurar' : 'Excluir', () => {
                  x.trash = !x.trash;
                  draw();
                }),
              ) +
              '<h3>Aprovação</h3>' +
              status
                .map((s, i) =>
                  b(
                    s,
                    () => {
                      x.status = i;
                      draw();
                    },
                    x.status === i ? 'active' : '',
                  ),
                )
                .join('') +
              sm('Tamanho · ' + x.size) +
              sm('Local · ' + (x.mine ? 'Meus arquivos' : 'Compartilhados')) +
              '<h3>Acesso</h3>' +
              x.users.map((u, i) => row(face(i), E(u))).join('') +
              b('Copiar link', async () => {
                await navigator.clipboard.writeText(
                  location.href.split('?')[0] + '?arquivo=' + encodeURIComponent(x.name),
                );
                done('Link copiado');
              }) +
              '<h3>Versões</h3>' +
              [3, 2, 1]
                .filter((n) => !x.file || n === 1)
                .map((n) =>
                  row(
                    'v' + n,
                    x.version === n
                      ? 'Atual'
                      : b('Restaurar v' + n, () => {
                          x.version = n;
                          done('Versão restaurada');
                        }),
                  ),
                )
                .join('') +
              '<h3>Atividade</h3>' +
              sm(E(x.users[0]) + ' enviou a versão ' + x.version)
          : 'Escolha um arquivo',
        3,
      )
    );
  }
  const names = L(
      'Camiseta de algodão|Caneca areia|Bolsa de lona|Suéter de merino|Creme para mãos|Tênis branco|Tênis de lona|Óleo facial|Camisa de linho|Guardanapos de linho|Casaco de lã|Carteira de couro|Tigela Ø28|Bota Chelsea|Luminária Halo|Gorro de lã',
    ),
    categories = L('Todos|Roupas|Calçados|Acessórios|Casa|Beleza|Promoção'),
    clients = L('Cliente avulso|Lena Krüger · 10%|Jonas Berg · 5%|Sofie Dahl · 5%');
  const goods = names.map((name, i) => ({
    name,
    sku:
      'AV-' +
      [1054, 1103, 1082, 1040, 1138, 1061, 1075, 1131, 1047, 1124, 1145, 1089, 1110, 1068, 1117, 1096][i],
    img: [5, 4, 7, 10, 0, 2, 2, 0, 6, 12, 15, 11, 4, 3, 13, 9][i],
    stock: [42, 36, 22, 14, 18, 9, 12, 11, 3, 21, 9, 2, 6, 0, 5, 0][i],
    price: [35, 24, 39, 89, 22, 139, 79, 42, 119, 38, 76, 49, 68, 189, 179, 29][i],
    cat: [1, 4, 3, 1, 5, 2, 2, 5, 1, 4, 6, 3, 4, 2, 4, 3][i],
  }));
  let cart = {},
    held = [{ items: { 0: 2, 2: 1 }, client: 3 }],
    sales = [366, 394.15, 35, 192.6],
    client = 0,
    promo = false;
  const euro = (v) => '€' + v.toFixed(2).replace('.', ','),
    sum = (a) => a.reduce((x, y) => x + y, 0),
    subtotal = (c) => sum(Object.keys(c).map((i) => goods[i].price * c[i]));
  let closed = false;
  const refunds = new Set([2]),
    payments = ['Cartão', 'Cartão', 'Dinheiro', 'Cartão'],
    receipts = [];
  const net = () => sum(sales.filter((_, i) => !refunds.has(i)));
  function shift() {
    const drawer =
      280 + sum(sales.map((v, i) => (i >= 4 && !refunds.has(i) && payments[i] === 'Dinheiro' ? v : 0)));
    const close = () =>
      modal(
        'Conferir e fechar turno',
        sm('Esperado em caixa · ' + euro(drawer)) +
          field('amount', 'Dinheiro contado', drawer, 'number', 'required min="0" step=".01"'),
        (v) => {
          closed = true;
          done('Turno encerrado · diferença ' + euro(v.amount - drawer));
        },
        'Fechar turno',
      );
    modal(
      'Registro do turno',
      row(grow('Vendas líquidas'), euro(net())) +
        row(grow('Reembolsos'), euro(sum([...refunds].map((i) => sales[i])))) +
        row(grow('Esperado em caixa'), euro(drawer)) +
        row(grow('Maior venda'), euro(Math.max(...sales))) +
        (closed
          ? b('Abrir turno', () => {
              closed = false;
              draw();
            })
          : b('Conferir e fechar turno', close, 'active')) +
        range(sales.length)
          .reverse()
          .map((i) =>
            row(
              grow('#' + (1044 + i) + sm(payments[i])),
              euro(sales[i]),
              refunds.has(i)
                ? sm('Reembolsado')
                : closed
                  ? ''
                  : b('Reembolsar', () =>
                      modal(
                        'Reembolsar venda',
                        field('reason', 'Motivo', '', 'text', 'required'),
                        () => {
                          refunds.add(i);
                          const items = receipts[i];
                          if (items) Object.keys(items).forEach((j) => (goods[j].stock += items[j]));
                          done('Reembolso simulado');
                        },
                        'Confirmar',
                      ),
                    ),
            ),
          )
          .join(''),
    );
  }
  function posPage() {
    const rows = goods.filter((x) => matches(x.name + x.sku) && (!state.cat || state.cat === x.cat));
    if (state.sort) rows.sort((a, b) => a.name.localeCompare(b.name));
    const change = (i, n) => {
      const q = (cart[i] || 0) + n;
      if (q > goods[i].stock) return done('Estoque insuficiente');
      if (q) cart[i] = q;
      else delete cart[i];
      draw();
    };
    const total = subtotal(cart),
      pay = +(total * (1 - [0, 0.1, 0.05, 0.05][client]) * (promo ? 0.9 : 1)).toFixed(2),
      reset = () => {
        cart = {};
        client = 0;
        promo = false;
        state.payment = 0;
      };
    const receipt = () =>
      modal(
        'Recibo nº ' + (1043 + sales.length),
        strong(euro(sales.at(-1))) +
          sm('IVA incluído · 19%') +
          b('Imprimir', () => window.print()) +
          b('Nova venda', draw),
      );
    function charge() {
      if (closed) return done('Turno encerrado');
      if (Object.keys(cart).some((i) => goods[i].stock < cart[i])) return done('Quantidade indisponível');
      if (!pay) return done('Adicione produtos');
      const finish = () => {
        Object.keys(cart).forEach((i) => (goods[i].stock -= cart[i]));
        receipts[sales.length] = { ...cart };
        payments.push(['Cartão', 'Dinheiro', 'Dividido'][state.payment || 0]);
        sales.push(pay);
        reset();
        draw();
        receipt();
      };
      modal(
        'Pagamento · ' + euro(pay),
        state.payment
          ? field(
              'cash',
              state.payment === 1 ? 'Dinheiro recebido' : 'Parte em dinheiro',
              pay,
              'number',
              'required step=".01" min="' +
                (state.payment === 1 ? pay : 0) +
                '" ' +
                (state.payment === 2 ? 'max="' + pay + '"' : ''),
            ) + '<p id="difference"></p>'
          : 'Cartão · pagamento simulado',
        finish,
        'Confirmar',
      );
      if (state.payment)
        $('[name=cash]').oninput = (e) =>
          ($('#difference').textContent =
            (state.payment === 1 ? 'Troco ' : 'Cartão ') + euro(Math.abs(+e.target.value - pay)));
    }
    const scan = () => {
      const i = goods.findIndex(
        (x) =>
          x.sku ===
          $('[name=sku]')
            .value.toUpperCase()
            .replace(/^(\d+)$/, 'AV-$1'),
      );
      if (i < 0) return done('SKU não encontrado');
      change(i, 1);
    };
    return (
      head(
        sm(euro(net()) + ' · ' + sales.length + ' pedidos') +
          b('Último recibo', receipt) +
          b('Registro do turno', shift),
      ) +
      card(
        'catalogo',
        'Catálogo',
        sm('Estoque de Berlim · 16 produtos') +
          row(
            grow(search('Buscar produtos')),
            b('⌗ Ler SKU', () => $('[name=sku]').focus()),
          ) +
          row(field('sku', 'SKU'), b('Adicionar', scan), tabs('sort', ['Popular', 'A–Z'])) +
          tabs('cat', categories) +
          '<div class="agrid products">' +
          rows
            .map((x) =>
              b(
                pic(x.img) +
                  sm(categories[x.cat]) +
                  strong(x.name) +
                  sm(x.sku) +
                  row(
                    euro(x.price),
                    sm(x.stock ? (x.stock <= 5 ? 'Restam ' + x.stock : x.stock + ' em loja') : 'Esgotado'),
                  ),
                () => change(goods.indexOf(x), 1),
                'tile',
              ),
            )
            .join('') +
          '</div>',
        7,
      ) +
      card(
        'venda',
        'Venda nº ' + (1044 + sales.length),
        row(
          sm(sum(Object.values(cart)) + ' itens'),
          b('Suspender', () => {
            if (total) {
              held.push({ items: cart, client, promo });
              reset();
              draw();
            }
          }),
          b('Limpar', () => {
            reset();
            draw();
          }),
        ) +
          select('client', clients, client) +
          '<h3>Suspensas · ' +
          held.length +
          '</h3>' +
          held
            .map((h, i) =>
              row(
                grow(
                  clients[h.client] +
                    sm(euro(subtotal(h.items) * (1 - [0, 0.1, 0.05, 0.05][h.client]) * (h.promo ? 0.9 : 1))),
                ),
                b('Retomar', () => {
                  if (total) held.push({ items: cart, client, promo });
                  cart = h.items;
                  client = h.client;
                  promo = h.promo;
                  held.splice(i, 1);
                  draw();
                }),
                b(
                  '×',
                  () => {
                    held.splice(i, 1);
                    draw();
                  },
                  '',
                  'Descartar',
                ),
              ),
            )
            .join('') +
          (total
            ? Object.keys(cart)
                .map((i) =>
                  row(
                    grow(names[i]),
                    b('−', () => change(i, -1)),
                    String(cart[i]),
                    b('+', () => change(i, 1)),
                    euro(goods[i].price * cart[i]),
                    b('Remover', () => change(i, -cart[i])),
                  ),
                )
                .join('')
            : '<div class="empty">Carrinho vazio<br>Escolha um produto para começar</div>') +
          row(
            field('promo', 'Cupom', promo ? 'STUDIO10' : '', 'text', 'placeholder="STUDIO10"'),
            b('Aplicar', () => {
              promo = $('[name=promo]').value.toUpperCase() === 'STUDIO10';
              done(promo ? 'Cupom aplicado' : 'Cupom inválido');
            }),
          ) +
          row(grow('Subtotal'), euro(total)) +
          row(grow('Desconto'), euro(total - pay)) +
          row(grow(strong('Total')), strong(euro(pay))) +
          sm('IVA de 19% incluído · ' + euro((pay * 19) / 119)) +
          tabs('payment', L('Cartão|Dinheiro|Dividir')) +
          b('Cobrar ' + euro(pay), charge, 'active tile'),
        5,
      )
    );
  }
  const rooms = L(
    '#nordic-thread|#studio|#kaya-launch|#fotos|Alex Reyes|Sara Ortiz|Jon Reyes|Fjord Outdoor|Kaya Ceramics',
  ).map((name, i) => ({
    name,
    count: [0, 3, 0, 5, 1, 0, 0, 1, 0][i],
    messages: (i
      ? [
          L(
            '|Estou voltando. Vou pegar dois.|A nova fonte já está em teste.|Plano de fotos v2 anexado.|A Lena perguntou sobre o dia 24.|Sem problemas, melhoras!|Obrigado, pago esta semana.|Dá para incluir uma foto interna do casaco?|Vamos corrigir hoje.',
          )[i],
        ]
      : [
          'Podemos preparar os cortes 9:16 em paralelo?',
          'Já estou cuidando disso.',
          '@Lena, aqui está a v3 com cores mais quentes. Os stories estão no mesmo arquivo.',
          'Adorei! Podemos diminuir um pouco o logo na versão 9:16?',
          '@Olivia, fechamos até 24 de fevereiro? O lançamento mudou para 8 de março.',
        ]
    ).map((text, j) => ({
      text,
      author: i ? name : ['Olivia Lane', 'Sara Ortiz', 'Alex Reyes', 'Lena Krüger', 'Lena Krüger'][j],
    })),
  }));
  let room = rooms[0],
    pin = room.messages[2],
    approval = 'Pendente';
  function chat() {
    const send = () => {
      const t = $('[name=message]').value,
        f = $('[name=chatfile]').files[0];
      if (t.trim() || f) {
        room.messages.push({ text: t, author: 'Você', file: f });
        room.draft = '';
        draw();
        $('[name=message]').focus();
      }
    };
    const choose = (x) => {
      room = x;
      x.count = 0;
      draw();
      show('mensagens');
    };
    return (
      head(sm(sum(rooms.map((x) => x.count)) + ' não lidas')) +
      card(
        'conversas',
        'Conversas',
        row(
          grow(search('Buscar conversas')),
          b(
            '+',
            () =>
              modal('Nova conversa', field('name', 'Nome', '', 'text', 'required'), (v) => {
                const x = { name: v.name, count: 0, messages: [] };
                rooms.push(x);
                query = '';
                choose(x);
              }),
            'active',
            'Nova conversa',
          ),
        ) +
          rooms
            .map(
              (x, i) =>
                ([0, 2, 4, 7].includes(i)
                  ? '<h3>' + { 0: 'Fixadas', 2: 'Canais', 4: 'Diretas', 7: 'Clientes' }[i] + '</h3>'
                  : '') +
                (matches(x.name + ' ' + x.messages.map((m) => m.text).join(' '))
                  ? b(
                      row(
                        face(i),
                        grow(strong(E(x.name)) + sm(E(x.messages.at(-1)?.text.slice(0, 42)))),
                        x.count ? sm(x.count) : '',
                      ),
                      () => choose(x),
                      'tile ' + (x === room ? 'picked' : ''),
                    )
                  : ''),
            )
            .join(''),
        4,
      ) +
      card(
        'mensagens',
        E(room.name),
        row(
          grow(sm('4 membros · online')),
          b(
            '▣',
            () => modal('Videochamada simulada', E(room.name) + b('Encerrar', draw)),
            '',
            'Videochamada',
          ),
          b('☎', () => modal('Chamada simulada', E(room.name) + b('Encerrar', draw)), '', 'Ligar'),
          b(
            '⌕',
            () => {
              state.find = !state.find;
              draw();
            },
            '',
            'Pesquisar mensagens',
          ),
        ) +
          (state.find ? field('find', 'Pesquisar mensagens') : '') +
          (pin && room.messages.includes(pin)
            ? row(
                grow('⌖ ' + E(pin.text)),
                b('Desafixar', () => {
                  pin = null;
                  draw();
                }),
              )
            : '') +
          '<div class="stream">' +
          room.messages
            .map(
              (m, j) =>
                '<article>' +
                row(
                  face(j),
                  grow(strong(E(m.author))),
                  b(
                    '↩',
                    () => {
                      const box = $('[name=message]');
                      box.value = room.draft = '› ' + m.text + '\n';
                      box.focus();
                    },
                    '',
                    'Responder à mensagem',
                  ),
                  b(
                    '⌖',
                    () => {
                      pin = m;
                      draw();
                    },
                    '',
                    'Fixar mensagem',
                  ),
                ) +
                '<p>' +
                E(m.text) +
                '</p>' +
                (m.file ? b(E(m.file.name), () => download(m.file.name, m.file)) : '') +
                (room === rooms[0] && j === 2
                  ? b('FIG · Campanha de primavera v3 · 48 MB', () =>
                      decorate
                        ? location.assign('/catalogo/aplicacoes/arquivos')
                        : modal('Campanha de primavera', 'FIG · 48 MB'),
                    ) +
                    '<h3>Aprovar artes v3?</h3>' +
                    sm(approval) +
                    (approval === 'Pendente'
                      ? row(
                          ...['Aprovar', 'Pedir ajustes'].map((t, k) =>
                            b(t, () => {
                              approval = k ? 'Ajustes solicitados' : 'Aprovado';
                              draw();
                            }),
                          ),
                        )
                      : '')
                  : '') +
                '</article>',
            )
            .join('') +
          '</div>' +
          row(
            ...['Estou cuidando', 'Combinado!', 'Podemos conversar?'].map((t) =>
              b(t, () => {
                $('[name=message]').value = room.draft = t;
              }),
            ),
          ) +
          row(
            '<label class="clip">＋<input type="file" aria-label="Anexar" name="chatfile"></label>',
            grow(area('message', room.draft, 'Mensagem')),
            b('➤', send, 'active', 'Enviar'),
          ) +
          sm('Enter envia · Shift + Enter quebra a linha'),
        8,
      )
    );
  }
  const dateKey = (d) =>
      [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join(
        '-',
      ),
    offset = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n),
    today = new Date(),
    date = (n) => dateKey(offset(today, n)),
    week = (d) => offset(d, -((d.getDay() + 6) % 7)),
    pretty = (s) => new Date(s + 'T12:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }),
    channels = L('Instagram|LinkedIn|Blog');
  const posts = L(
    'Novembro em Bergen — lookbook da Fjord|Nordic Thread — bastidores da campanha|Fjord — prévia do cenário interno|Novo site da Kaya Ceramics|Nos bastidores de Bergen|Cores para lojas virtuais em 5 passos|Terceiro trimestre em números|Por que adotamos ciclos de quatro dias|Nova coleção de primavera|Guia de estilo|Bastidores do estúdio',
  ).map((title, i) => ({
    title,
    text: '',
    channel: [0, 1, 0, 2, 0, 2, 1, 2, 1, 0, 2][i],
    date: i === 5 || i === 6 ? '' : date([1, 2, 4, 7, 9, 0, 0, -3, -5, -7, -10][i]),
    time: ['09:00', '10:00', '12:00', '11:00', '17:00'][i] || '09:00',
    review: i === 1 || i === 2,
    live: i > 6,
  }));
  let cursor = today,
    drag;
  function postEdit(x) {
    const save = (v, draft) => {
      if (!v.title.trim()) return done('Informe o título');
      const data = { ...v, channel: +v.channel, date: draft ? '' : v.date, live: false };
      if (x) Object.assign(x, data);
      else posts.push(data);
      state = {};
      done(draft ? 'Rascunho salvo' : 'Publicação agendada');
    };
    modal(
      'Publicação',
      field('title', 'Título', x?.title, 'text', 'required') +
        area('text', x?.text, 'Texto').replace('<textarea', '<textarea maxlength="2200"') +
        sm((x?.text.length || 0) + ' / 2200') +
        select('channel', channels, x?.channel) +
        field('date', 'Data', x?.date || date(1), 'date', 'required') +
        field('time', 'Hora', x?.time || '09:00', 'time', 'required'),
      (v) => save(v, false),
      'Agendar',
      b('Salvar rascunho', () => save(Object.fromEntries(new FormData($('form'))), true)),
    );
  }
  function publish() {
    const upcoming = posts.filter((x) => !x.live && x.date),
      drafts = posts.filter((x) => !x.date && !x.live),
      reviews = posts.filter((x) => x.review);
    const controls = (x) =>
      row(
        b('Abrir', () => postEdit(x)),
        x.live
          ? ''
          : b('Publicar agora', () => {
              x.live = true;
              x.review = false;
              x.date = date(0);
              done('Publicação simulada');
            }),
        b('Reagendar', () => postEdit(x)),
        b('Excluir', () =>
          modal(
            'Excluir publicação',
            E(x.title),
            () => {
              posts.splice(posts.indexOf(x), 1);
              draw();
            },
            'Excluir',
          ),
        ),
      );
    const rows = (state.timeline ? posts.filter((x) => x.live) : upcoming)
      .filter(
        (x) => (!state.channel || x.channel === state.channel - 1) && (!state.day || x.date === state.day),
      )
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time) * (state.timeline ? -1 : 1));
    const x = rows[0],
      move = (n) => {
        cursor = offset(cursor, n);
        state.day = null;
        draw();
      };
    const stats = [
      ['publicadas', 'Publicadas', posts.filter((x) => x.live).length, 'Este mês'],
      ['agendadas', 'Agendadas', upcoming.length, 'Próximas publicações'],
      ['rascunhos', 'Rascunhos', drafts.length, 'Sem data'],
      ['alcance', 'Alcance médio', '8,1 mil', '32,5 mil no total'],
    ];
    return (
      head(b('+ Nova publicação', () => postEdit(), 'active')) +
      stats.map(([id, t, n, d]) => card(id, t, '<strong>' + n + '</strong>' + sm(d), 3)).join('') +
      card(
        'cronograma',
        'Cronograma',
        tabs('timeline', ['Próximas', 'Publicadas']) +
          row(
            b('‹', () => move(-7)),
            grow(pretty(dateKey(week(cursor))) + ' – ' + pretty(dateKey(offset(week(cursor), 6)))),
            b('›', () => move(7)),
          ) +
          '<div class="seven">' +
          range(7)
            .map((i) => {
              const d = offset(week(cursor), i),
                key = dateKey(d);
              return b(
                L('Seg|Ter|Qua|Qui|Sex|Sáb|Dom')[i] +
                  sm(d.getDate()) +
                  sm(posts.filter((y) => y.date === key).length || '–'),
                () => {
                  state.day = state.day === key ? null : key;
                  draw();
                },
                (state.day || date(0)) === key ? 'picked' : '',
              );
            })
            .join('') +
          '</div>' +
          tabs('channel', ['Todos os canais', ...channels]) +
          (x
            ? '<div class="hero">' +
              sm(
                pretty(x.date) +
                  ' · ' +
                  x.time +
                  ' · ' +
                  channels[x.channel] +
                  (x.live
                    ? ' · Alcance ' + (['6,4', '11,2', '9,8', '5,1'][posts.indexOf(x) - 7] || '0') + ' mil'
                    : ''),
              ) +
              '<h3>' +
              E(x.title) +
              '</h3>' +
              controls(x) +
              '</div>'
            : 'Sem publicações') +
          rows
            .slice(1)
            .map((y) =>
              row(
                face(posts.indexOf(y)),
                grow(
                  sm(pretty(y.date) + ' · ' + y.time) +
                    E(y.title) +
                    sm(channels[y.channel] + (y.review ? ' · Em revisão' : '')),
                ),
                b('•••', () => modal(y.title, controls(y))),
              ),
            )
            .join('') +
          '<h3>Rascunhos</h3>' +
          drafts
            .map(
              (y) =>
                '<div draggable="true" data-drag="' +
                posts.indexOf(y) +
                '">' +
                row(
                  '⠿',
                  grow(E(y.title)),
                  b('Escolher data', () => postEdit(y)),
                ) +
                '</div>',
            )
            .join(''),
        8,
      ) +
      '<div class="astack">' +
      card(
        'aprovacao',
        'Aguardando aprovação · ' + reviews.length,
        reviews
          .map(
            (y) =>
              '<article>' +
              E(y.title) +
              row(
                b(
                  'Aprovar',
                  () => {
                    y.review = false;
                    draw();
                  },
                  'active',
                ),
                b('Pedir ajustes', () => {
                  y.review = false;
                  y.date = '';
                  draw();
                }),
              ) +
              '</article>',
          )
          .join(''),
      ) +
      card(
        'canais',
        'Alcance por canal',
        sm('Últimos 30 dias · 32,5 mil') +
          channels
            .map(
              (t, i) =>
                row(grow(t), ['18,2', '9,1', '5,2'][i] + ' mil') +
                '<div class="track"><i style="background:var(--accent);width:' +
                [56, 28, 16][i] +
                '%"></i></div>',
            )
            .join(''),
      ) +
      '</div>'
    );
  }
  const groups = L('Clientes|Sessões|Prazos|Equipe|Publicações'),
    hidden = new Set();
  const events = L(
    'Fechamento do trimestre|Halden — apresentação|Início da semana|Kaya — estúdio|Nordic Thread — revisão|Nordic — arquivos finais|Reunião rápida|Fjord — cenário|Revisão do portfólio|Kaya — aprovação do site|Planejamento|Fjord — estúdio|Reunião semanal|Fjord — Bergen|Mira — embalagens|Entrega de materiais|Planejamento externo|Lançamento Kaya|Lume — prova de impressão',
  )
    .map((title, i) => ({
      title,
      date: date([-14, -10, -7, -6, -1, 0, 0, 0, 0, 0, 0, 1, 3, 6, 8, 10, 13, 16, 20][i]),
      time:
        ['09:00', '10:00', '11:00', '09:00', '14:00', '08:00', '09:00', '10:00', '13:30', '16:00', '17:00'][
          i
        ] || '10:00',
      end: '18:00',
      type: [2, 0, 3, 1, 0, 2, 3, 1, 0, 0, 3, 1, 3, 1, 0, 2, 3, 2, 0][i],
      where: 'Sala de reuniões',
    }))
    .concat(posts.filter((x) => !x.live && x.date).map((x) => ({ ...x, type: 4, end: '18:00' })));
  function eventEdit(x, key = dateKey(cursor)) {
    modal(
      x ? 'Editar evento' : 'Novo evento',
      field('title', 'Título', x?.title, 'text', 'required') +
        select('type', groups, x?.type) +
        field('date', 'Data', x?.date || key, 'date', 'required') +
        '<label><input type="checkbox" name="allday" ' +
        (x?.allday ? 'checked' : '') +
        '> Dia inteiro</label>' +
        row(
          field('time', 'Início', x?.time || '09:00', 'time'),
          field('end', 'Fim', x?.end || '10:00', 'time'),
        ) +
        field('where', 'Local', x?.where),
      (v) => {
        v.allday = !!v.allday;
        v.type = +v.type;
        if (x) Object.assign(x, v);
        else events.push(v);
        cursor = new Date(v.date + 'T12:00');
        hidden.delete(v.type);
        draw();
      },
      x ? 'Salvar' : 'Adicionar evento',
      x
        ? b('Excluir', () => {
            events.splice(events.indexOf(x), 1);
            draw();
          })
        : '',
    );
    const allDay = $('[name=allday]'),
      start = $('[name=time]'),
      end = $('[name=end]');
    function validate() {
      start.closest('.arow').hidden = allDay.checked;
      start.required = end.required = !allDay.checked;
      end.setCustomValidity(
        !allDay.checked && end.value <= start.value ? 'O fim deve ser posterior ao início.' : '',
      );
    }
    allDay.onchange = start.oninput = end.oninput = validate;
    validate();
  }
  function calendar() {
    const mode = state.mode || 0,
      month = new Date(cursor.getFullYear(), cursor.getMonth(), 1),
      start = [week(month), week(cursor), cursor, month][mode],
      count = [42, 7, 1, new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate()][mode];
    const visible = events
        .filter((x) => !hidden.has(x.type))
        .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)),
      label = (x) => (x.allday ? 'Dia inteiro' : x.time) + ' · ' + E(x.title);
    const move = (n) => {
      cursor =
        mode === 0 || mode === 3
          ? new Date(month.getFullYear(), month.getMonth() + n, 1)
          : offset(cursor, n * (mode === 1 ? 7 : 1));
      draw();
    };
    const exportFile = () =>
      download(
        'agenda.ics',
        [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//Nexus//PT',
          ...visible.flatMap((x) => {
            const d = x.date.replaceAll('-', '');
            return [
              'BEGIN:VEVENT',
              'UID:' + events.indexOf(x) + '@nexus.example',
              'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z',
              x.allday ? 'DTSTART;VALUE=DATE:' + d : 'DTSTART:' + d + 'T' + x.time.replace(':', '') + '00',
              ...(x.allday ? [] : ['DTEND:' + d + 'T' + x.end.replace(':', '') + '00']),
              'SUMMARY:' + x.title.replace(/[,;]/g, (m) => '\\' + m),
              'END:VEVENT',
            ];
          }),
          'END:VCALENDAR',
        ].join('\r\n'),
      );
    const hours = () => {
      const dates = range(mode === 1 ? 7 : 1).map((i) => dateKey(offset(start, i)));
      return (
        '<div class="hours" style="--days:' +
        dates.length +
        '">' +
        sm('Hora') +
        dates.map((key) => b(pretty(key), () => eventEdit(null, key), 'plain')).join('') +
        ['Dia inteiro', ...range(24).map((i) => String(i).padStart(2, '0'))]
          .map(
            (hour) =>
              sm(hour.length === 2 ? hour + ':00' : hour) +
              dates
                .map(
                  (key) =>
                    '<div data-day="' +
                    key +
                    '">' +
                    visible
                      .filter(
                        (x) =>
                          x.date === key && (x.allday ? hour === 'Dia inteiro' : x.time.slice(0, 2) === hour),
                      )
                      .map(
                        (x) =>
                          '<div draggable="true" data-event="' +
                          events.indexOf(x) +
                          '">' +
                          b(label(x), () => eventEdit(x), 'event tone' + x.type) +
                          '</div>',
                      )
                      .join('') +
                    '</div>',
                )
                .join(''),
          )
          .join('') +
        '</div>'
      );
    };
    const days = range(count)
      .map((i) => {
        const d = offset(start, i),
          key = dateKey(d),
          list = visible.filter((x) => x.date === key);
        if (mode === 3 && !list.length) return '';
        return (
          '<div class="day ' +
          (key === date(0) ? 'picked' : '') +
          '" data-day="' +
          key +
          '">' +
          b(mode ? pretty(key) : d.getDate(), () => eventEdit(null, key), 'plain', 'Criar em ' + key) +
          list
            .slice(0, mode ? 100 : 3)
            .map(
              (x) =>
                '<div draggable="true" data-event="' +
                events.indexOf(x) +
                '">' +
                b(label(x), () => eventEdit(x), 'event tone' + x.type) +
                '</div>',
            )
            .join('') +
          (!mode && list.length > 3
            ? b('+' + (list.length - 3) + ' mais', () => {
                cursor = d;
                state.mode = 2;
                draw();
              })
            : '') +
          '</div>'
        );
      })
      .join('');
    return (
      head(b('Exportar .ics', exportFile) + b('+ Novo evento', () => eventEdit(), 'active')) +
      card(
        'filtros',
        'Calendários',
        groups
          .map(
            (t, i) =>
              '<label class="arow"><input type="checkbox" data-act="' +
              act(() => {
                hidden.has(i) ? hidden.delete(i) : hidden.add(i);
                draw();
              }) +
              '" ' +
              (hidden.has(i) ? '' : 'checked') +
              '>' +
              grow(t) +
              events.filter((x) => x.type === i).length +
              '</label>',
          )
          .join('') +
          '<h3>A seguir</h3>' +
          visible
            .filter((x) => x.date >= date(0))
            .slice(0, 4)
            .map((x) => b(E(x.title) + sm(pretty(x.date) + ' · ' + x.time), () => eventEdit(x), 'tile'))
            .join('') +
          '<h3>Disponibilidade</h3>' +
          L('Olivia|Alex|Jon|Sara')
            .map((t, i) => row(face(i), t, sm('Disponível')))
            .join(''),
        3,
      ) +
      card(
        'calendario',
        cursor.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }),
        row(
          b('‹', () => move(-1)),
          b('›', () => move(1)),
          b('Hoje', () => {
            cursor = today;
            draw();
          }),
          tabs('mode', L('Mês|Semana|Dia|Lista')),
        ) +
          '<div class="cal">' +
          (mode === 1 || mode === 2
            ? hours()
            : '<div class="' +
              (mode < 2 ? 'seven' : '') +
              '">' +
              (mode < 2 ? L('Seg|Ter|Qua|Qui|Sex|Sáb|Dom').map(sm).join('') : '') +
              days +
              '</div>') +
          '</div>',
        9,
      )
    );
  }
  function draw() {
    const focused = $('input[type=search]') === document.activeElement,
      pos = focused ? document.activeElement.selectionStart : 0;
    actions = [];
    const body = [inbox, manager, posPage, chat, publish, calendar][view - 20]();
    root.innerHTML =
      '<div class="appgrid">' +
      body +
      '</div><dialog aria-label="Ações"></dialog><output role="status"></output>';
    decorate?.();
    if (focused) {
      const el = $('input[type=search]');
      el?.focus({ preventScroll: true });
      el?.setSelectionRange(pos, pos);
    }
    if ($('.hours')) $('.cal').scrollTop = 7 * 53;
    const stream = $('.stream');
    if (stream) stream.scrollTop = stream.scrollHeight;
  }
  root.onclick = (e) => {
    const a = e.target.closest('button[data-act]');
    if (a) actions[a.dataset.act]();
  };
  root.oninput = (e) => {
    const el = e.target;
    if (el.type === 'search') {
      query = el.value;
      draw();
    }
    if (el.name === 'message') room.draft = el.value;
    if (el.name === 'reply') current.draft = el.value;
    if (el.name === 'text') $('dialog small').textContent = el.value.length + ' / 2200';
    if (el.name === 'find')
      root
        .querySelectorAll('.stream article')
        .forEach((a) => (a.hidden = !a.textContent.toLowerCase().includes(el.value.toLowerCase())));
  };
  root.onchange = (e) => {
    const el = e.target;
    if (el.dataset.act) actions[el.dataset.act]();
    if (el.name === 'client') {
      client = +el.value;
      draw();
    }
    if (el.name === 'upload') upload(el.files);
  };
  root.onkeydown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      if (e.target.name === 'message') {
        e.preventDefault();
        $('[aria-label=Enviar]').click();
      }
      if (e.target.name === 'sku') e.target.closest('.arow').querySelector('button').click();
    }
  };
  root.ondragstart = (e) => (drag = e.target.closest('[draggable=true]')?.dataset);
  root.ondragover = (e) => e.preventDefault();
  root.ondrop = (e) => {
    e.preventDefault();
    if (view === 21 && e.dataTransfer.files.length) return upload(e.dataTransfer.files);
    const key = e.target.closest('[data-day]')?.dataset.day,
      i = e.target.closest('[data-drag]')?.dataset.drag;
    if (key && drag?.event) events[drag.event].date = key;
    if (i && drag?.drag) [posts[i], posts[drag.drag]] = [posts[drag.drag], posts[i]];
    drag = null;
    draw();
  };
  if (view === 21)
    doc = docs.find((x) => x.name === new URLSearchParams(location.search).get('arquivo')) || doc;
  draw();
}
