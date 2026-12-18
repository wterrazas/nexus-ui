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
  const titles = L('E-mail|Gerenciador de arquivos|Ponto de venda|Conversas|Publicações|Calendário'),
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
    to: i === 9 ? 'alex@avava.studio' : i === 10 ? 'sara@avava.studio' : '',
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
        name: v.to || 'Sem destinatário',
        avatar: 4,
        group: 'Hoje',
        files: [],
        to: v.to,
        subject: v.subject,
        text: v.body,
        label: +v.label,
        folder: f,
        time: 'Agora',
        replies: [],
        attachments: v.file?.name ? [v.file] : m.attachments || [],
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
      b('Salvar rascunho', () => save({ ...Object.fromEntries(new FormData($('form'))) }, 4)),
    );
  }
  const folderIcons = L('inbox|star|clock|send|pen|archive|alert|trash');
  const mailPaths = {
    help: 'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.2c-1.5 1-2 1.3-2 3M12 17h.01',
    bookmark: 'M6 3h12v18l-6-4-6 4z',
    plug: 'M14 8l3-3m-1 5 5-5M8 14l-5 5m3-7 6 6 5-5-6-6zM8 4l2 2M4 8l2 2m10 7 2 2',
    fix: 'M14 5a6 6 0 0 0-2 7L4 19a2 2 0 0 0 3 3l8-8a6 6 0 0 0 7-8l-4 4-4-1-1-4 4-3z',
    sync: 'M4 10a8 8 0 0 1 14-4l2 2m0-5v5h-5M20 14a8 8 0 0 1-14 4l-2-2m0 5v-5h5',
    bolt: 'M14 2 4 14h7l-1 8 10-12h-7z',
    copy: 'M3 7h13v14H3zM8 7V3h13v13h-5',
    google: 'M20 6A10 10 0 1 0 22 12H12',
    apple: 'M12 6C4 2-1 11 6 20Q8 23 12 21Q18 24 21 16Q15 12 20 7Q17 4 12 6M12 4Q13 1 16 1',
    microsoft: 'M2 4L10 3V11H2ZM13 3L22 2V11H13ZM2 14H10V21L2 20ZM13 14H22V23L13 22Z',
    dropbox: 'M1 7l5-4 6 4-6 4zM12 7l6-4 5 4-5 4zM1 15l5-4 6 4-6 4zM12 15l6-4 5 4-5 4zM8 20l4 3 4-3',
    slack:
      'M10 10H4a2 2 0 1 1 0-4h6zM10 6V4a2 2 0 1 0-2 2zM14 10V4a2 2 0 1 1 4 0v6zM18 10h2a2 2 0 1 0-2-2zM14 14h6a2 2 0 1 1 0 4h-6zM14 18v2a2 2 0 1 0 2-2zM10 14v6a2 2 0 1 1-4 0v-6zM6 14H4a2 2 0 1 0 2 2z',
    drive: 'M1 16L8 3h8l7 13-4 5H5ZM8 3l11 18M16 3L5 21M1 16h22',
    notion: 'M2 3h6l10 15V3h4M2 21h7M5 21V3l12 18h3M15 3h7',
    teams:
      'M2 7h13v13H2zM5 10h7M8.5 10v7M15 9h6v5q0 5-6 4M11 7a3 3 0 1 1 4 0M18 5a2 2 0 1 1 4 0 2 2 0 1 1-4 0',
    pinterest: 'M8 22l4-15M5 14C-1 2 20-4 20 9q-2 11-9 5',
    behance: 'M2 5v14h5a3.5 3.5 0 1 0 0-7H2h5a3.5 3.5 0 1 0 0-7zM14 14h8a4 4 0 1 0-8 0q0 8 8 3M15 6h6',
    film: 'M22 22H12a10 10 0 1 1 10-10q0 5-4 9M10 7h3v3h-3zM6 12h3v3H6zM15 12h3v3h-3zM11 16h3v3h-3z',
    mobile: 'M6 2h12v20H6ZM6 5h12M6 19h12',
    shield: 'M12 2l9 4v5q0 7-9 11Q3 18 3 11V6Z M8 11l3 3 5-5',
    key: 'M9 12a7 7 0 1 1 3 3l-7 7H2v-4Z',
    screen: 'M4 4h16v13H4zM2 20h20',
    bell: 'M4 18h16l-2-4V9a6 6 0 0 0-12 0v5zM10 21h4',
    folder: 'M2 6h8l2 2h10v12H2zM4 6V4h7l2 2h6v2',
    person: 'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21a9 8 0 0 1 18 0',
    people: 'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M1 21a8 8 0 0 1 16 0M16 4a4 4 0 0 1 0 8q6 1 7 9',
    newFolder: 'M2 5h8l2 3h10v12H2zM12 11v6m-3-3h6',
    upload: 'M3 15v6h18v-6M12 16V3m-5 5 5-5 5 5',
    cloud: 'M7 19H6a5 5 0 0 1 0-10 8 8 0 0 1 15 2q5 7-4 8M12 21V11m-4 4 4-4 4 4',
    download: 'M3 15v6h18v-6M12 3v13m-5-5 5 5 5-5',
    share:
      'M8 11l8-5M8 13l8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    list: 'M4 7h16M4 12h16M4 17h16',
    grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    fig: 'M12 2v17a3.4 3.4 0 1 1-3.4-3.4h3.4H8.6a3.4 3.4 0 0 1 0-6.8h6.8a3.4 3.4 0 1 0 0-6.8H8.6a3.4 3.4 0 1 0 0 6.8M12 12.2a3.4 3.4 0 1 0 6.8 0 3.4 3.4 0 1 0-6.8 0',
    doc: 'M4 2h10l6 6v14H4zM14 2v6h6M8 13h8M8 17h6',
    scan: 'M3 8V4h5m8 0h5v4M3 16v4h5m8 0h5v-4M7 8v8m3-8v8m4-8v8m3-8v8',
    print: 'M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6zM17 11h1',
    pause: 'M5 4h4v16H5zM15 4h4v16h-4z',
    cross: 'M5 5l14 14M5 19L19 5',
    bag: 'M3 4h18v16H3zM3 7h18M9 11a3 3 0 1 0 6 0',
    card: 'M2 5h20v14H2zM2 10h20M6 15h4',
    cash: 'M2 5h20v14H2zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M5 9h1m12 6h1',
    split: 'M12 3v5l-7 7v5m7-12 7 7v5M2 17l3 3 3-3m8 0 3 3 3-3',
    plus: 'M12 3v18M3 12h18',
    phone: 'M4 3h5l2 5-3 3q1 4 5 5l3-3 5 2v5Q5 24 3 5Z',
    video: 'M2 6h13v12H2zM15 10l7-4v12l-7-4',
    pin: 'M15 3l6 6-5 3-2 7-9-9 7-2zM9 15l-6 6',
    instagram: 'M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 7h1',
    linkedin: 'M3 3h18v18H3zM8 10v7M8 7v1M12 17v-7m0 3q5-6 5 0v4',
    blog: 'M3 4h18v16H3zM7 9h10M7 12h10M7 15h10',
    calendar: 'M3 5h18v16H3zM3 9h18M7 3v4M17 3v4M8 14l3 3 5-5',
    eye: 'M1 12q11-16 22 0-11 16-22 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
    comment: 'M4 17a9 9 0 1 1 4 3l-6 2z',
    image: 'M2 3h20v18H2zM2 20l12-11 8 7M10 8a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
    check: 'M3 12l6 6L21 6',
    inbox: 'M3 4h18v16H3z M3 14h5l2 3h4l2-3h5',
    star: 'M12 2l3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5 1.2-7-5-5 7-1z',
    clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6h6',
    send: 'M2 9L22 2l-7 20-4-9z M11 13L22 2',
    pen: 'M14 4H3v17h17V10 M9 12L19 2l3 3-10 10-4 1z',
    archive: 'M2 5h20v4H2z M4 9v10h16V9 M10 13h4',
    alert: 'M8 2h8l6 6v8l-6 6H8l-6-6V8z M12 7v6m0 3v1',
    trash: 'M2 6h20M9 6V3h6v3M5 6v15h14V6M10 10v7m4-7v7',
    search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',
    envelope: 'M2 5h20v14H2z M2 5l10 9L22 5',
    reply: 'M8 5l-6 6 6 6M14 5l-6 6 6 6M8 11q12-1 14 9',
    forward: 'M16 5l6 6-6 6M22 11Q4 10 3 20',
    prev: 'M15 4l-8 8 8 8',
    next: 'M9 4l8 8-8 8',
    clip: 'M20 11L10 21C4 26-2 18 3 13L14 2c5-4 10 2 6 6L9 19c-3 2-5-1-3-3L16 6',
  };
  const icon = (k) =>
    '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    mailPaths[k] +
    '"/></svg>';
  const tool = (k, t, f, c = '') => b(icon(k), f, 'round ' + c, t);
  const badge = (x) => '<span class="tag tone' + x.label + '">' + labels[x.label] + '</span>';
  const campaign = mail[0];
  mail.forEach((x, i) => {
    x.avatar = [0, 2, 4, 1][i] ?? i % 6;
    x.group = i < 3 ? 'Hoje' : i < 6 ? 'Ontem' : 'Esta semana';
    x.files = [];
  });
  campaign.text += '\n\nAnexei a atualização do guia da marca e a lista de fotos dos produtos.';
  function inbox() {
    const inFolder = (x, i) =>
      i >= 8 ? x.folder === 0 && x.label === i - 8 : i === 1 ? x.star && x.folder !== 7 : x.folder === i;
    const rows = mail.filter(
      (x) =>
        inFolder(x, folder) &&
        matches([x.name, x.subject, x.text, ...x.replies.map((r) => r.text)].join(' ')) &&
        (!state.filter ||
          (state.filter === 1 ? x.unread : x.attachments.length || x.replies.some((r) => r.files.length))),
    );
    if (!rows.includes(current)) current = rows[0];
    const m = current,
      index = rows.indexOf(m);
    const open = (x) => {
      current = x;
      x.unread = false;
      if (state.filter === 1) state.filter = 0;
      draw();
      show('leitura');
    };
    const move = (x, i) => {
      x.folder = i;
      done('Movida para ' + folders[i]);
    };
    const nav = [...folders, ...labels]
      .map((t, i) => {
        const n = mail.filter((x) => inFolder(x, i) && (i !== 0 || x.unread)).length;
        return (
          (i === 8 ? '<h3>Marcadores</h3>' : '') +
          b(
            (i < 8 ? icon(folderIcons[i]) : '<i class="dot tone' + (i - 8) + '"></i>') + t + (n ? sm(n) : ''),
            () => {
              folder = i;
              query = '';
              state.filter = 0;
              draw();
              show('entrada');
            },
            'tile ' + (folder === i ? 'active' : ''),
          )
        );
      })
      .join('');
    const list = rows
      .map(
        (x, i) =>
          (rows[i - 1]?.group !== x.group ? '<h3>' + x.group + '</h3>' : '') +
          '<div class="thread">' +
          b(
            face(x.avatar) +
              '<span class="mailpreview">' +
              '<span class="sender">' +
              E(x.name) +
              sm(x.time) +
              '</span><span class="subject">' +
              E(x.subject) +
              '</span>' +
              sm(E(x.text.split('\n')[0])) +
              badge(x) +
              (x.attachments.length ? icon('clip') : '') +
              '</span>',
            () => open(x),
            'tile ' + (x === m ? 'picked ' : '') + (x.unread ? 'unread' : ''),
          ) +
          tool(
            'star',
            x.star ? 'Remover dos favoritos' : 'Adicionar aos favoritos',
            () => {
              x.star = !x.star;
              draw();
            },
            x.star ? 'marked' : '',
          ) +
          '<div class="hoverTools">' +
          [5, 2, 7].map((i) => tool(folderIcons[i], folders[i], () => move(x, i))).join('') +
          '</div></div>',
      )
      .join('');
    const unread = rows.filter((x) => x.unread).length;
    const panels =
      head(b(icon('pen') + 'Escrever', () => compose(), 'active', 'Escrever')) +
      card('pastas', 'Pastas', nav + storage, 2) +
      card(
        'entrada',
        [...folders, ...labels][folder],
        sm(
          rows.length +
            (rows.length === 1 ? ' conversa' : ' conversas') +
            ' · ' +
            unread +
            (unread === 1 ? ' não lida' : ' não lidas'),
        ) +
          '<div class="lookup">' +
          icon('search') +
          search('Buscar e-mails') +
          '</div>' +
          tabs('filter', L('Todos|Não lidos|Anexos')) +
          '<div class="scroll">' +
          (list || 'Nenhuma conversa encontrada.') +
          '</div>',
        4,
      );
    if (!m) return panels + card('leitura', 'Sem mensagens', '', 6);
    const toolbar =
      '<div class="mailbar">' +
      (m.folder
        ? tool('inbox', 'Mover para a entrada', () => move(m, 0))
        : tool('archive', 'Arquivar', () => move(m, 5))) +
      tool('clock', 'Adiar', () => move(m, 2)) +
      tool('envelope', m.unread ? 'Marcar como lida' : 'Marcar como não lida', () => {
        m.unread = !m.unread;
        draw();
      }) +
      tool('trash', 'Mover para a lixeira', () => move(m, 7)) +
      '<i></i>' +
      tool(
        'reply',
        m.all ? 'Responder só ao remetente' : 'Responder a todos',
        () => {
          m.all = !m.all;
          draw();
          $('[name=reply]')?.focus();
        },
        m.all ? 'active' : '',
      ) +
      tool('forward', 'Encaminhar', () =>
        compose({ subject: 'Enc. ' + m.subject, text: m.text, attachments: m.attachments }),
      ) +
      sm(index + 1 + ' de ' + rows.length) +
      tool('prev', 'Anterior', () => open(rows.at(index - 1))) +
      tool('next', 'Próxima', () => open(rows[(index + 1) % rows.length])) +
      '</div>';
    const message = (avatar, name, email, to, time, text, files = []) =>
      '<div class="letter">' +
      row(
        face(avatar),
        grow(E(name) + (email ? ' <span>&lt;' + E(email) + '&gt;</span>' : '') + sm('para ' + E(to))),
        sm(time),
      ) +
      '<p>' +
      E(text) +
      '</p>' +
      files.map((f) => b(icon('clip') + E(f.name || f), () => download(f.name || f, f))).join('') +
      '</div>';
    const team = 'team@avava.studio',
      lena = 'lena@nordicthread.de';
    const history =
      '<div class="history"><div class="headline">' +
      E(m.subject) +
      badge(m) +
      '</div>' +
      (m === campaign
        ? message(
            0,
            m.name,
            lena,
            team,
            'Sex',
            'Olá, equipe! Segue a última rodada de ajustes. Adoramos a direção B. Podemos deixar os tons da foto principal um pouco mais quentes?\n\nO lançamento passou para 8 de março. Precisamos das artes finais até 24 de fevereiro. É viável para vocês?',
          ) +
          message(
            3,
            'Alex Reyes',
            'alex@avava.studio',
            m.name,
            'Sáb',
            'Obrigado, Lena! Amanhã enviamos duas opções com tons mais quentes. O dia 24 funciona se o texto estiver fechado até sexta.',
          )
        : '') +
      message(
        m.avatar,
        m.to ? 'Você' : m.name,
        m === campaign ? lena : '',
        m.to || team,
        m.time,
        m.text,
        m.attachments,
      ) +
      m.replies.map((r) => message(4, 'Você', team, r.to, 'Agora', r.text, r.files)).join('') +
      '</div>';
    const target = m.all ? 'todos' : m.name;
    const footer =
      '<div class="answer">' +
      (m.folder === 4
        ? b('Editar rascunho', () => compose(m))
        : row(
            ...L('Recebido, obrigado!|Vou conferir e retorno hoje.|Podemos fazer uma chamada rápida?').map(
              (t) =>
                b(t, () => {
                  const el = $('[name=reply]');
                  el.value = m.draft = t;
                  el.focus();
                }),
            ),
          ) +
          area('reply', m.draft, 'Responder a ' + E(target) + '…') +
          m.files
            .map((f, i) =>
              b(E(f.name) + ' ×', () => {
                m.files.splice(i, 1);
                draw();
              }),
            )
            .join('') +
          row(
            '<label class="clip">' +
              icon('clip') +
              '<input type="file" multiple name="attachment" aria-label="Anexar arquivos"></label>',
            grow(sm('Rascunho salvo automaticamente')),
            b(
              icon('send') + 'Enviar',
              () => {
                if (!m.draft?.trim() && !m.files.length) return $('[name=reply]').focus();
                m.replies.push({ text: m.draft || '', files: m.files, to: target });
                m.files = [];
                m.draft = '';
                done('Resposta simulada');
                $('.history').scrollTop = $('.history').scrollHeight;
              },
              'active',
            ),
          )) +
      '</div>';
    return panels + card('leitura', E(m.subject), toolbar + history + footer, 6, 'reader');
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
    star: [0, 1, 4, 8].includes(i),
    trash: i === 15,
    mine: [0, 4, 6, 8, 10, 12, 14].includes(i),
    status: [6, 11, 14, 1].includes(i) ? 2 : [0, 4, 5, 8].includes(i) ? 1 : 0,
    version: 3,
    users: [
      ...new Set([
        L('Alex Reyes|Lena Krüger|Sara Ortiz|Olivia Lane|Alex Reyes|Jon Reyes|Alex Reyes|Marco Bellini')[i] ||
          'Alex Reyes',
        'Olivia Lane',
        'Lena Krüger',
      ]),
    ],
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
    const kind = (x) =>
      /^(PNG|FIG|JPG|JPEG|SVG|GIF|WEBP)$/.test(x.ext)
        ? 2
        : /^(MP4|MOV|WEBM)$/.test(x.ext)
          ? 3
          : /^(ZIP|RAR|7Z|GZ)$/.test(x.ext)
            ? 4
            : 1;
    const symbol = (x) =>
      '<span class="symbol">' + icon(x.ext === 'FIG' ? 'fig' : 'doc') + E(x.ext.slice(0, 6)) + '</span>';
    const modified = (x) => (!x.modified ? 'Agora' : x.modified === 'Ontem' ? 'Ontem' : 'Há ' + x.modified);
    const meter =
      '<h3>Armazenamento</h3><div><strong>11,2 GB</strong> de 15 GB usados</div><div class="quota"></div>' +
      L('Imagens|Vídeos|Documentos|Compactados')
        .map((t, i) =>
          row('<i class="dot tone' + i + '"></i>', grow(t), ['4,8', '3,9', '1,6', '0,9'][i] + ' GB'),
        )
        .join('');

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
          (!state.kind || state.kind === kind(x)),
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
        b(icon('newFolder') + 'Nova pasta', () =>
          modal(
            'Nova pasta',
            field('name', 'Nome da pasta', '', 'text', 'required'),
            (v) => {
              projects.push(v.name);
              place = projects.length + 5;
              query = '';
              state.kind = 0;
              draw();
            },
            'Criar pasta',
          ),
        ) + b(icon('upload') + 'Enviar', () => $('[name=upload]').click(), 'active'),
      ) +
      card(
        'locais',
        'Arquivos',
        nav
          .map(
            (t, i) =>
              (i === 6 ? '<h3>Projetos</h3>' : '') +
              b(
                icon(['folder', 'person', 'people', 'clock', 'star', 'trash'][i] || 'folder') +
                  grow(E(t)) +
                  sm(docs.filter((x) => accepts(x, i)).length),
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
          .join('') + meter,
        3,
      ) +
      card(
        'lista',
        E(nav[place]),
        sm(rows.length + (rows.length === 1 ? ' arquivo' : ' arquivos')) +
          '<div class="modes">' +
          ['Lista', 'Grade']
            .map((t, i) =>
              b(
                icon(i ? 'grid' : 'list'),
                () => {
                  state.mode = i;
                  draw();
                },
                (state.mode || 0) === i ? 'active' : '',
                t,
              ),
            )
            .join('') +
          '</div>' +
          '<div class="filters"><div class="lookup">' +
          icon('search') +
          search('Buscar arquivos') +
          '</div>' +
          tabs('kind', types) +
          '</div>' +
          '<div class="scroll"><label class="drop">' +
          icon('cloud') +
          'Arraste arquivos ou clique para enviar<input type="file" multiple name="upload"></label>' +
          (state.mode
            ? '<div class="agrid">'
            : '<div class="columns"><span>Nome</span><span>Modificado</span><span>Tamanho</span><span>Status</span></div><div>') +
          (!rows.length ? 'Nenhum arquivo encontrado.' : '') +
          rows
            .map(
              (y) =>
                '<div class="arow file ' +
                (y === x ? 'picked' : '') +
                '">' +
                grow(
                  b(
                    row(
                      '<span class="filename">' +
                        symbol(y) +
                        grow(E(y.name) + sm(E(projects[y.project]) + ' · ' + E(y.users[0]))) +
                        '</span>',
                      sm(modified(y)),
                      sm(y.size),
                      '<span class="approval level' + y.status + '">' + status[y.status] + '</span>',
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
                  icon('star'),
                  () => {
                    y.star = !y.star;
                    draw();
                  },
                  y.star ? 'fav marked' : 'fav',
                  'Favorito',
                ) +
                '</div>',
            )
            .join('') +
          '</div></div>',
        6,
      ) +
      card(
        'detalhes',
        x ? E(x.name) : 'Detalhes',
        x
          ? symbol(x) +
              sm(E(projects[x.project])) +
              row(
                b(icon('download') + 'Baixar', () => download(x.name, x.file || x.name), 'active'),
                b(icon('share') + 'Compartilhar', share),
                b(
                  icon(x.trash ? 'inbox' : 'trash'),
                  () => {
                    x.trash = !x.trash;
                    draw();
                  },
                  'fileDelete',
                  x.trash ? 'Restaurar' : 'Excluir',
                ),
              ) +
              '<h3>Aprovação</h3><div class="approvalTabs">' +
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
              '</div>' +
              ['Tipo', 'Tamanho', 'Proprietário', 'Modificado', 'Local']
                .map((t, i) =>
                  row(
                    grow(t),
                    E(
                      [
                        x.ext + ' · ' + types[kind(x)],
                        x.size,
                        x.users[0],
                        modified(x),
                        x.trash ? 'Lixeira' : x.mine ? 'Meus arquivos' : 'Compartilhados',
                      ][i],
                    ),
                  ),
                )
                .join('') +
              '<h3>Acesso</h3>' +
              x.users
                .map(
                  (u, i) =>
                    '<div class="member">' +
                    face([3, 4, 0][i] ?? i) +
                    grow(
                      E(u) +
                        sm(
                          i === 0
                            ? 'Proprietário'
                            : u === 'Olivia Lane'
                              ? 'Gerente do estúdio'
                              : 'Colaborador',
                        ),
                    ) +
                    (i && i < 3 && !u.includes('@') ? sm(i === 1 ? 'Pode editar' : 'Pode ver') : '') +
                    '</div>',
                )
                .join('') +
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
    img: [5, 4, 11, 5, 0, 2, 2, 0, 6, 15, 10, 11, 4, 3, 13, 9][i],
    brand: L(
      'Nordic Thread|Kaya Ceramics|Kaya Ceramics|Nordic Thread|Atelier Brun|Fjord Outdoor|Fjord Outdoor|Atelier Brun|Nordic Thread|Lumen Home|Fjord Outdoor|Maple Audio|Kaya Ceramics|Fjord Outdoor|Lumen Home|Nordic Thread',
    )[i],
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
    receipts = [],
    cashParts = [];
  const net = () => sum(sales.filter((_, i) => !refunds.has(i)));
  function shift() {
    const drawer = 280 + sum(sales.map((v, i) => (!refunds.has(i) ? cashParts[i] || 0 : 0)));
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
    const hold = () => ({
      items: cart,
      client,
      promo,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    });
    const count = (c) => {
      const n = sum(Object.values(c));
      return n + (n === 1 ? ' item' : ' itens');
    };
    const rows = goods.filter(
      (x) => matches(x.name + x.sku + x.brand) && (!state.cat || state.cat === x.cat),
    );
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
      const finish = (v) => {
        cashParts[sales.length] = state.payment === 1 ? pay : state.payment === 2 ? +v.cash : 0;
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
        '<span class="shiftTotal">' +
          euro(net()) +
          '　·　' +
          sales.length +
          ' pedidos</span>' +
          b(icon('print') + 'Reimprimir último recibo', receipt) +
          b(icon('doc') + 'Registro do turno', shift),
      ) +
      card(
        'catalogo',
        'Catálogo',
        sm('Estoque de Berlim · ' + rows.length + (rows.length === 1 ? ' produto' : ' produtos')) +
          '<div class="findProduct"><div>' +
          icon('search') +
          search('Buscar produtos') +
          '</div>' +
          b(icon('scan') + 'Ler SKU', () => $('[name=sku]').focus()) +
          '</div>' +
          '<div class="sortbar">' +
          row(
            icon('scan'),
            '<input name="sku" aria-label="SKU" placeholder="Leia ou digite o SKU, ex. AV-1047">',
            b('Adicionar', scan),
          ) +
          tabs('sort', ['Popular', 'A–Z']) +
          '</div>' +
          tabs('cat', categories) +
          '<div class="agrid products">' +
          (!rows.length ? 'Nenhum produto encontrado.' : '') +
          rows
            .map((x) =>
              b(
                pic(x.img) +
                  sm(categories[x.cat]) +
                  strong(x.name) +
                  sm(x.brand + ' · ' + x.sku) +
                  row(euro(x.price), sm(x.stock ? x.stock + ' em loja' : 'Esgotado')),
                () => change(goods.indexOf(x), 1),
                'tile' +
                  ([1, 6, 11, 12, 14].includes(goods.indexOf(x)) ? ' original' : '') +
                  (x.stock ? '' : ' unavailable'),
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
          grow(sm(count(cart))),
          b(icon('pause') + 'Suspender', () => {
            if (total) {
              held.push(hold());
              reset();
              draw();
            }
          }),
          b(icon('cross') + 'Limpar', () => {
            reset();
            draw();
          }),
        ) +
          select('client', clients, client) +
          '<div class="basket"><h3>Suspensas <span>' +
          held.length +
          '</span></h3>' +
          held
            .map((h, i) =>
              row(
                icon('pause'),
                grow(
                  clients[h.client].split(' · ')[0] +
                    ' · ' +
                    euro(subtotal(h.items) * (1 - [0, 0.1, 0.05, 0.05][h.client]) * (h.promo ? 0.9 : 1)) +
                    sm(count(h.items) + ' · às ' + (h.time || '11:50')),
                ),
                b('Retomar', () => {
                  if (total) held.push(hold());
                  cart = h.items;
                  client = h.client;
                  promo = h.promo;
                  held.splice(i, 1);
                  draw();
                }),
                b(
                  icon('trash'),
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
            : '<div class="empty">' +
              icon('bag') +
              'Carrinho vazio' +
              sm('Escolha um produto para começar') +
              '</div>') +
          '</div><div class="checkout">' +
          row(
            '<input name="promo" aria-label="Cupom" placeholder="Cupom (experimente STUDIO10)" value="' +
              (promo ? 'STUDIO10' : '') +
              '">',
            b('Aplicar', () => {
              promo = $('[name=promo]').value.toUpperCase() === 'STUDIO10';
              done(promo ? 'Cupom aplicado' : 'Cupom inválido');
            }),
          ) +
          row(grow('Subtotal'), euro(total)) +
          row(grow('Desconto'), '−' + euro(total - pay)) +
          row(grow(strong('Total')), strong(euro(pay))) +
          row(grow('IVA de 19% incluído'), euro((pay * 19) / 119)) +
          tabs('payment', [icon('card') + 'Cartão', icon('cash') + 'Dinheiro', icon('split') + 'Dividir']) +
          b('Cobrar ' + euro(pay), charge, 'active tile') +
          '</div>',
        5,
      )
    );
  }
  const rooms = L(
    '#nordic-thread|#studio|#kaya-launch|#fotos|Alex Reyes|Sara Ortiz|Jon Reyes|Fjord Outdoor|Kaya Ceramics',
  ).map((name, i) => ({
    name,
    group: i < 2 ? 0 : i < 4 ? 1 : i < 7 ? 2 : 3,
    count: [0, 3, 0, 5, 1, 0, 0, 1, 0][i],
    messages: i
      ? [
          {
            author: L('|Jon Reyes|Alex Reyes|Jon Reyes|Alex Reyes|Você|Você|Erik Lund|Você')[i],
            time: L('|11:22|09:02|11:12|11:58|18:10|12:31|09:20|11:30')[i],
            text: L(
              '|Estou voltando. Vou pegar dois.|A nova fonte já está em teste.|Plano de fotos v2 anexado.|A Lena perguntou sobre o dia 24.|Sem problemas, melhoras!|Obrigado, pago esta semana.|Dá para incluir uma foto interna do casaco?|Vamos corrigir hoje.',
            )[i],
          },
        ]
      : [
          ['Olivia Lane', '08:42', 'Podemos preparar os cortes 9:16 em paralelo?'],
          ['Sara Ortiz', '08:51', 'Já estou cuidando disso.'],
          [
            'Alex Reyes',
            '09:12',
            '@Lena, aqui está a v3 com tons mais quentes. Os cortes para stories estão no mesmo arquivo.',
            'design',
          ],
          ['Alex Reyes', '09:13', 'Podemos aprovar as artes da versão 3?', 'approval'],
          ['Lena Krüger', '10:02', 'Adorei! Podemos diminuir um pouco o logo na versão 9:16?'],
          [
            'Lena Krüger',
            '10:03',
            '@Olivia, fechamos até 24 de fevereiro? O lançamento mudou para 8 de março.',
          ],
        ].map(([author, time, text, kind]) => ({ author, time, text, kind })),
  }));
  let room = rooms[0],
    approval = 'Pendente';
  room.pin = room.messages[2];
  function chat() {
    const portrait = (name) =>
      face({ 'Alex Reyes': 3, 'Sara Ortiz': 2, 'Jon Reyes': 1, 'Olivia Lane': 4, Você: 4 }[name] ?? 0);
    const avatar = (x) =>
      x.group === 2
        ? '<span class="presence">' + portrait(x.name) + '</span>'
        : '<span class="roomIcon ' +
          (x.group === 3 ? 'company' : '') +
          '">' +
          (x.group === 3
            ? E(
                x.name
                  .split(' ')
                  .map((w) => w[0])
                  .join('')
                  .slice(0, 2),
              )
            : '#') +
          '</span>';
    const choose = (x) => {
      room = x;
      x.count = 0;
      state.find = false;
      draw();
      show('mensagens');
    };
    const send = () => {
      const text = $('[name=message]').value;
      if (!text.trim() && !room.file) return;
      room.messages.push({
        text,
        author: 'Você',
        file: room.file,
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      });
      room.file = null;
      room.draft = '';
      state.find = false;
      draw();
      $('[name=message]').focus({ preventScroll: true });
    };
    const insert = (t) => {
      const el = $('[name=message]');
      el.value = room.draft = t;
      el.focus();
    };
    const groups = L('Fixadas|Canais|Diretas|Clientes')
      .map((title, i) => {
        const visible = rooms.filter(
          (x) => x.group === i && matches([x.name, ...x.messages.map((m) => m.text)].join(' ')),
        );
        return visible.length
          ? '<h3>' +
              title +
              '</h3>' +
              visible
                .map((x) => {
                  const last = x.messages.at(-1);
                  return b(
                    avatar(x) +
                      grow(
                        '<span class="roomName">' +
                          E(x.name) +
                          sm(last?.time || '') +
                          '</span>' +
                          sm(
                            last
                              ? E(last.author.split(' ')[0] + ': ' + (last.text || last.file?.name))
                              : 'Nova conversa',
                          ),
                      ) +
                      (x.count ? '<span class="counter">' + x.count + '</span>' : ''),
                    () => choose(x),
                    'tile ' + (x === room ? 'picked' : ''),
                  );
                })
                .join('')
          : '';
      })
      .join('');
    const request =
      '<div class="request">' +
      sm('Solicitação para Lena Krüger · até 24 fev. <span>' + approval + '</span>') +
      (approval === 'Pendente'
        ? row(
            ...['Aprovar', 'Pedir ajustes'].map((t, i) =>
              b(
                t,
                () => {
                  approval = i ? 'Ajustes solicitados' : 'Aprovado';
                  draw();
                },
                i ? '' : 'active',
              ),
            ),
          )
        : '') +
      '</div>';
    const design = b(
      '<span>' +
        icon('fig') +
        'FIG</span>' +
        grow(
          'Campanha de primavera — artes v3' + sm('48,2 MB · 1920×1080 · Abrir no gerenciador de arquivos'),
        ),
      () =>
        decorate
          ? location.assign('/catalogo/aplicacoes/arquivos')
          : modal('Campanha de primavera', 'FIG · 48,2 MB'),
      'design',
    );
    const history = room.messages
      .map((m, j) => {
        const mine = m.author === 'Você';
        return (
          (room === rooms[0] && j === 4 ? '<div class="separator">Novas mensagens</div>' : '') +
          '<article class="' +
          (mine ? 'mine' : '') +
          '">' +
          portrait(m.author) +
          '<div class="bubble ' +
          (m === room.pin ? 'highlight' : '') +
          '">' +
          '<div class="actionsChat">' +
          tool('reply', 'Responder à mensagem', () => insert('› ' + m.text + '\n' + (room.draft || ''))) +
          tool('pin', 'Fixar mensagem', () => {
            room.pin = m;
            draw();
          }) +
          '</div>' +
          '<strong>' +
          E(m.author) +
          '</strong> ' +
          sm(m.time) +
          '<p>' +
          E(m.text).replace(/@[\p{L}\d_]+/gu, '<em>$&</em>') +
          '</p>' +
          (m.kind === 'design'
            ? design
            : m.kind === 'approval'
              ? request
              : m.file
                ? b(icon('clip') + E(m.file.name), () => download(m.file.name, m.file))
                : '') +
          '</div></article>'
        );
      })
      .join('');
    const call = (video) =>
      modal(video ? 'Videochamada simulada' : 'Chamada simulada', E(room.name) + b('Encerrar', draw));
    const unread = sum(rooms.map((x) => x.count));
    return (
      head(sm(unread + (unread === 1 ? ' não lida' : ' não lidas'))) +
      card(
        'conversas',
        'Conversas',
        row(
          grow(icon('search') + search('Buscar conversas')),
          b(
            icon('plus'),
            () =>
              modal('Nova conversa', field('name', 'Nome', '', 'text', 'required'), (v) => {
                const name = v.name.trim();
                if (!name) return;
                let x = rooms.find((r) => r.name.toLowerCase() === name.toLowerCase());
                if (!x) {
                  x = { name, group: name.startsWith('#') ? 1 : 2, count: 0, messages: [] };
                  rooms.push(x);
                }
                query = '';
                choose(x);
              }),
            'active',
            'Nova conversa',
          ),
        ) +
          '<div class="scroll">' +
          (groups || sm('Nenhuma conversa encontrada.')) +
          '</div>',
        4,
      ) +
      card(
        'mensagens',
        E(room.name),
        '<div class="channel">' +
          avatar(room) +
          grow(
            '<div class="channelName">' +
              E(room.name) +
              '</div>' +
              sm(
                room === rooms[0]
                  ? 'Compartilhado com Lena Krüger · 4 membros'
                  : room.group < 2
                    ? '4 membros'
                    : room.group === 2
                      ? 'Mensagem direta'
                      : 'Cliente',
              ),
          ) +
          (room.group < 2 ? '<div class="members">' + [4, 3, 2, 0].map(face).join('') + '</div>' : '') +
          tool('search', 'Pesquisar mensagens', () => {
            state.find = !state.find;
            draw();
            $('[name=find]')?.focus();
          }) +
          tool('phone', 'Ligar', () => call(false)) +
          tool('video', 'Videochamada', () => call(true)) +
          '</div>' +
          (state.find ? field('find', 'Pesquisar mensagens') : '') +
          (room.pin
            ? '<div class="pinned">' +
              icon('pin') +
              grow('Fixada · ' + E(room.pin.text || room.pin.file?.name)) +
              b(
                'Desafixar',
                () => {
                  room.pin = null;
                  draw();
                },
                'plain',
              ) +
              '</div>'
            : '') +
          '<div class="stream">' +
          (history || sm('Envie a primeira mensagem.')) +
          '</div><div class="composer">' +
          row(
            ...['Vou cuidar disso', 'Combinado!', 'Podemos fazer uma chamada?'].map((t) =>
              b(t, () => insert(t)),
            ),
          ) +
          (room.file
            ? b(E(room.file.name) + ' ×', () => {
                room.file = null;
                draw();
              })
            : '') +
          row(
            '<label class="clip">' +
              icon('clip') +
              '<input type="file" name="chatfile" aria-label="Anexar"></label>',
            grow(area('message', room.draft, 'Mensagem para ' + E(room.name))),
            b(icon('send'), send, 'active', 'Enviar'),
          ) +
          sm('Enter para enviar · Shift + Enter para pular uma linha') +
          '</div>',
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
    channel: [0, 1, 0, 2, 0, 2, 1, 2, 1, 0, 0][i],
    date: i === 5 || i === 6 ? '' : date([1, 2, 4, 7, 9, 0, 0, -3, -5, -7, -10][i]),
    time: ['09:00', '10:00', '12:00', '11:00', '17:00'][i] || '09:00',
    review: i === 1 || i === 2,
    live: i > 6,
    cover: i,
    reviewer: i === 1 ? 'Lena Krüger' : 'Erik Lund',
    author: ['Jon Reyes', 'Alex Reyes', 'Jon Reyes', 'Alex Reyes', 'Jon Reyes', 'Sara Ortiz', 'Olivia Lane'][
      i
    ],
    avatar: [1, 3, 1, 3, 1, 2, 4][i],
    reach: [5.2, 9.1, 11.2, 7][i - 7],
  }));
  let cursor = today,
    drag;
  function postEdit(x) {
    const save = (v, draft) => {
      if (!v.title.trim()) return done('Informe o título');
      const data = {
        ...v,
        channel: +v.channel,
        date: draft ? '' : v.date,
        review: !draft && !!x?.review,
        live: false,
      };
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
    const sorted = (a, b) => (a.date + a.time).localeCompare(b.date + b.time);
    const upcoming = posts.filter((x) => !x.live && x.date).sort(sorted),
      live = posts
        .filter((x) => x.live)
        .sort(sorted)
        .reverse(),
      drafts = posts.filter((x) => !x.date && !x.live),
      reviews = posts.filter((x) => x.review);
    const channelIcon = (i) => icon(['instagram', 'linkedin', 'blog'][i]);
    const matchesChannel = (x) => !state.channel || [2, 0, 1][state.channel - 1] === x.channel;
    const rows = (state.timeline ? live : upcoming).filter(
      (x) => matchesChannel(x) && (!state.day || x.date === state.day),
    );
    const author = (x) => x.author || 'Olivia Lane';
    const when = (x) =>
      (x.date === date(1) ? 'Amanhã' : x.date === date(0) ? 'Hoje' : pretty(x.date)) + ' · ' + x.time;
    const number = (n) => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mil';
    const reach = channels.map((_, i) => sum(live.filter((x) => x.channel === i).map((x) => x.reach || 0))),
      total = sum(reach);
    const published = live.filter((x) => x.date.slice(0, 7) === date(0).slice(0, 7)).length;
    const stats = [
      [
        'publicadas',
        'Publicadas neste mês',
        published,
        (published >= 2 ? '+' : '') + (published - 2) + ' vs. mês anterior',
        'send',
      ],
      [
        'agendadas',
        'Agendadas',
        upcoming.length,
        upcoming.length ? 'Próxima: ' + when(upcoming[0]) : 'Sem agendamentos',
        'calendar',
      ],
      ['rascunhos', 'Rascunhos', drafts.length, 'Sem data', 'pen'],
      ['alcance', 'Alcance médio', number(total / (live.length || 1)), number(total) + ' no total', 'eye'],
    ];
    const move = (n) => {
      cursor = offset(cursor, n);
      state.day = null;
      draw();
    };
    const now = (x) => {
      x.live = true;
      x.review = false;
      x.date = date(0);
      x.time = new Date().toTimeString().slice(0, 5);
      state.day = null;
      done('Publicação simulada');
    };
    const remove = (x) =>
      modal(
        'Excluir publicação',
        E(x.title),
        () => {
          posts.splice(posts.indexOf(x), 1);
          draw();
        },
        'Excluir',
      );
    const menu = (x) =>
      modal(
        x.title,
        sm(when(x) + ' · ' + author(x) + ' · ' + channels[x.channel]) +
          '<p>' +
          E(x.text) +
          '</p>' +
          row(
            b('Editar', () => postEdit(x)),
            x.live ? '' : b('Publicar agora', () => now(x)),
            b('Excluir', () => remove(x)),
          ),
      );
    const cover = (x) => 'cover' + (x.cover ?? 6);
    const line = (x) => {
      const draft = !x.date;
      return (
        '<div class="postLine" ' +
        (draft ? 'draggable="true" data-drag="' + posts.indexOf(x) + '"' : '') +
        '>' +
        (draft ? '⠿' : '') +
        '<div class="thumb ' +
        cover(x) +
        '">' +
        (x.cover === 6 || x.cover == null ? channelIcon(x.channel) : '') +
        '</div>' +
        grow(
          sm(draft ? 'Sem data' : when(x)) +
            b(E(x.title), () => (draft ? postEdit(x) : menu(x)), 'plain') +
            row(
              '<span class="chip c' + x.channel + '">' + channels[x.channel] + '</span>',
              face(x.avatar ?? 4),
              sm(author(x) + (x.review ? ' · Aguardando ' + x.reviewer.split(' ')[0] : '')),
            ),
        ) +
        (draft
          ? b('Escolher data', () => postEdit(x))
          : '<span class="chip ' +
            (x.review ? 'pending' : 'c0') +
            '">' +
            (x.review ? 'Em revisão' : x.live ? 'Publicada' : 'Agendada') +
            '</span>' +
            b('···', () => menu(x), 'more', 'Opções de ' + x.title)) +
        '</div>'
      );
    };
    const x = rows[0],
      start = week(cursor),
      remaining = x ? Math.max(0, Math.ceil((new Date(x.date + 'T' + x.time) - Date.now()) / 60000)) : 0;
    const feature = x
      ? '<div class="hero ' +
        cover(x) +
        '"><div class="stamp">' +
        (x.live ? 'Publicada' : 'Próxima') +
        ' <span>' +
        (x.live
          ? 'Alcance ' + number(x.reach || 0)
          : remaining
            ? 'em ' + Math.floor(remaining / 60) + ' h ' + (remaining % 60) + ' min'
            : 'Agora') +
        '</span></div>' +
        '<h3>' +
        E(x.title) +
        '</h3>' +
        sm(when(x) + ' · ' + author(x) + ' · ' + channels[x.channel]) +
        row(
          b('Abrir publicação', () => menu(x), 'active'),
          x.live ? '' : b('Publicar agora', () => now(x)),
          b('Reagendar', () => postEdit(x)),
        ) +
        '</div>'
      : sm('Sem publicações para este filtro.');
    return (
      head(b(icon('plus') + 'Nova publicação', () => postEdit(), 'active', '+ Nova publicação')) +
      stats
        .map(([id, t, n, d, k]) =>
          card(
            id,
            t,
            '<span class="disc">' + icon(k) + '</span><strong>' + n + '</strong>' + sm(d),
            3,
            'postStat',
          ),
        )
        .join('') +
      card(
        'cronograma',
        'Linha do tempo',
        tabs('timeline', ['Próximas', 'Publicadas'], () => (state.day = null)) +
          row(
            grow(
              pretty(dateKey(start)) +
                ' – ' +
                pretty(dateKey(offset(start, 6))) +
                (dateKey(start) === dateKey(week(today)) ? ' · esta semana' : ''),
            ),
            tool('prev', 'Semana anterior', () => move(-7)),
            tool('next', 'Próxima semana', () => move(7)),
          ) +
          '<div class="seven">' +
          range(7)
            .map((i) => {
              const d = offset(start, i),
                key = dateKey(d),
                n = posts.filter((y) => y.date === key && matchesChannel(y)).length;
              return b(
                (key === date(0) ? 'Hoje' : L('Seg|Ter|Qua|Qui|Sex|Sáb|Dom')[i]) +
                  '<strong>' +
                  d.getDate() +
                  '</strong>' +
                  sm(n ? n + (n === 1 ? ' post' : ' posts') : '–'),
                () => {
                  state.day = state.day === key ? null : key;
                  draw();
                },
                state.day === key ? 'active' : key === date(0) ? 'today' : '',
              );
            })
            .join('') +
          '</div>' +
          tabs('channel', ['Todos os canais', ...[2, 0, 1].map((i) => channelIcon(i) + channels[i])]) +
          feature +
          (rows.length > 1
            ? '<h3>' +
              (state.timeline ? 'Publicadas' : 'Agendadas') +
              '</h3>' +
              rows.slice(1).map(line).join('')
            : '') +
          (state.timeline
            ? ''
            : '<h3>Rascunhos <span>Arraste para definir a ordem de agendamento</span></h3>' +
              drafts.filter(matchesChannel).map(line).join('')),
        8,
      ) +
      '<div class="astack">' +
      card(
        'aprovacao',
        'Aguardando aprovação <span>' + reviews.length + '</span>',
        reviews
          .map(
            (y) =>
              '<article>' +
              row(
                face(y.cover === 1 ? 0 : 3),
                grow(
                  E(y.title) +
                    sm('Enviada para ' + y.reviewer + ' · ' + (y.cover === 1 ? 'há 2 dias' : 'ontem')),
                ),
              ) +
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
                tool('comment', 'Comentar em ' + y.title, () =>
                  modal('Comentário', E(y.title) + area('note', y.note, 'Comentário'), (v) => {
                    y.note = v.note;
                    done('Comentário salvo');
                  }),
                ),
              ) +
              '</article>',
          )
          .join('') || sm('Nenhuma aprovação pendente.'),
      ) +
      card(
        'canais',
        'Alcance por canal',
        sm('Últimos 30 dias · ' + number(total)) +
          channels
            .map((t, i) =>
              row(
                '<span class="disc">' + channelIcon(i) + '</span>',
                grow(
                  t +
                    '<div class="track"><i style="background:' +
                    ['#90dbe8', '#54d991', '#b7a5ff'][i] +
                    ';width:' +
                    (100 * reach[i]) / (total || 1) +
                    '%"></i></div>',
                ),
                number(reach[i]),
              ),
            )
            .join(''),
      ) +
      '</div>'
    );
  }
  const groups = L('Reuniões com clientes|Sessões|Prazos|Equipe|Publicações'),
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
      days: i === 13 ? 3 : 1,
      type: [2, 0, 3, 1, 0, 2, 3, 1, 3, 0, 0, 1, 3, 1, 0, 2, 3, 2, 0][i],
      where: [3, 7, 11, 13].includes(i) ? 'Estúdio A' : 'Sala de reuniões',
    }))
    .concat(
      [posts[7], ...posts.slice(0, 4)].map((x) => ({
        ...x,
        title: 'Post · ' + x.title,
        type: 4,
        end: '18:00',
        days: 1,
      })),
    );
  const dayAfter = (key, n) => dateKey(offset(new Date(key + 'T12:00'), n));
  const occurs = (x, key) => x.date <= key && key < dayAfter(x.date, x.days);

  function eventEdit(x, key = dateKey(cursor)) {
    modal(
      x ? 'Editar evento' : 'Novo evento',
      field('title', 'Título', x?.title, 'text', 'required') +
        select('type', groups, x?.type) +
        field('date', 'Data', x?.date || key, 'date', 'required') +
        field('days', 'Duração em dias', x?.days || 1, 'number', 'required min=1 max=366') +
        '<label><input type="checkbox" name="allday" ' +
        (x?.allday ? 'checked' : '') +
        '> Dia inteiro</label>' +
        row(
          field('time', 'Início', x?.time || '09:00', 'time'),
          field('end', 'Fim', x?.end || '10:00', 'time'),
        ) +
        field('where', 'Local', x?.where),
      (v) => {
        v.days = +v.days;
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
              x.allday
                ? 'DTEND;VALUE=DATE:' + dayAfter(x.date, x.days).replaceAll('-', '')
                : 'DTEND:' +
                  dayAfter(x.date, x.days - 1).replaceAll('-', '') +
                  'T' +
                  x.end.replace(':', '') +
                  '00',
              'LOCATION:' + (x.where || '').replace(/[,;]/g, (m) => '\\' + m),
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
                          occurs(x, key) && (x.allday ? hour === 'Dia inteiro' : x.time.slice(0, 2) === hour),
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
          key = dateKey(d);
        const list = visible
          .filter((x) => occurs(x, key))
          .sort((a, b) => Number(b.days > 1) - Number(a.days > 1));
        if (mode === 3 && !list.length) return '';
        const items = list
          .slice(0, mode ? list.length : 3)
          .map((x) => {
            if (!mode && x.date < key && i % 7) return '<div class="reserved"></div>';
            const span = mode
              ? 1
              : Math.min(7 - (i % 7), range(7).filter((n) => occurs(x, dayAfter(key, n))).length);
            return (
              '<div draggable="true" data-event="' +
              events.indexOf(x) +
              '" style="--spanDays:' +
              span +
              '">' +
              b(
                mode ? label(x) : E(x.title),
                () => eventEdit(x),
                'event tone' + x.type,
                x.title + ' · ' + (x.allday ? 'Dia inteiro' : x.time),
              ) +
              '</div>'
            );
          })
          .join('');
        return (
          '<div class="day ' +
          (key === date(0) ? 'today' : d.getMonth() !== month.getMonth() ? 'outside' : '') +
          '" data-day="' +
          key +
          '">' +
          b(mode ? pretty(key) : d.getDate(), () => eventEdit(null, key), 'plain', 'Criar em ' + key) +
          items +
          (!mode && list.length > 3
            ? b(
                '+' + (list.length - 3) + ' mais',
                () => {
                  cursor = d;
                  state.mode = 2;
                  draw();
                },
                'plain moreDays',
              )
            : '') +
          '</div>'
        );
      })
      .join('');
    const currentTime = new Date().toTimeString().slice(0, 5);
    const next = visible
      .filter((x) => x.date > date(0) || (x.date === date(0) && (x.allday || x.time >= currentTime)))
      .slice(0, 4);
    const heading =
      mode === 1
        ? pretty(dateKey(start)) + ' – ' + pretty(dateKey(offset(start, 6)))
        : cursor.toLocaleDateString('pt-BR', {
            month: 'long',
            year: 'numeric',
            ...(mode === 2 ? { day: 'numeric' } : {}),
          });
    const dot = (i) => '<i class="calendarDot tone' + i + '"></i>';
    return (
      head(
        b(icon('download') + 'Exportar .ics', exportFile) +
          b(icon('plus') + 'Novo evento', () => eventEdit(), 'active', '+ Novo evento'),
      ) +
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
              dot(i) +
              grow(t) +
              sm(events.filter((x) => x.type === i).length) +
              '</label>',
          )
          .join('') +
          '<h3>A seguir</h3>' +
          (next
            .map((x) =>
              b(
                dot(x.type) +
                  grow(
                    E(x.title) +
                      sm(
                        (x.date === date(0) ? 'Hoje' : pretty(x.date)) +
                          ' · ' +
                          (x.allday ? 'Dia inteiro' : x.time) +
                          (x.where ? ' · ' + E(x.where) : ''),
                      ),
                  ),
                () => eventEdit(x),
                'tile',
              ),
            )
            .join('') || sm('Sem próximos eventos')) +
          '<h3>Equipe ' +
          sm('3 de 4 disponíveis') +
          '</h3>' +
          L('Olivia|Alex|Jon|Sara')
            .map((t, i) => row(face([4, 3, 1, 2][i]), grow(t + sm(i === 2 ? 'Em reunião' : 'Disponível'))))
            .join(''),
        3,
      ) +
      card(
        'calendario',
        E(heading),
        '<div class="dateNav">' +
          b(icon('prev'), () => move(-1), 'arrowKey', 'Anterior') +
          b(icon('next'), () => move(1), 'arrowKey', 'Próximo') +
          b('Hoje', () => {
            cursor = today;
            draw();
          }) +
          '</div>' +
          tabs('mode', L('Mês|Semana|Dia|Lista')) +
          '<div class="cal">' +
          (mode === 1 || mode === 2
            ? hours()
            : '<div class="' +
              (mode ? 'agendaList' : 'seven') +
              '">' +
              (mode ? '' : L('Seg|Ter|Qua|Qui|Sex|Sáb|Dom').map(sm).join('')) +
              (days || sm('Nenhum evento neste mês.')) +
              '</div>') +
          '</div>',
        9,
      )
    );
  }
  function registration() {
    const keys = L('cadastro|equipe|comercial|contatos|notas|salvar|previa|completude|historico'),
      labels = L(
        'Dados básicos|Responsável|Comercial|Contatos|Notas|Salvar|Prévia ao vivo|Preenchimento|Histórico',
      ),
      descriptions = L(
        'Nome, site e status|Quem cuida deste cliente|Receita e condições de pagamento|Pessoas com quem você trabalha|Informações para a equipe',
      ),
      owners = L('Olivia Lane|Alex Reyes|Jon Reyes|Sara Ortiz'),
      portraits = [4, 3, 1, 2],
      sectors = L('Moda|Tecnologia|Beleza|Hotelaria|Design|Alimentação|Ar livre'),
      statuses = L('Ativo|Lead|Pausado|Perdido'),
      currencies = L('EUR|USD|GBP'),
      terms = L('À vista|15 dias|30 dias|60 dias|90 dias'),
      history = [
        ['Status alterado para Ativo', 1, 'há 2 dias'],
        ['Lena Krüger adicionada', 0, '2 de out.'],
        ['Registro criado', 0, '7 de mar.'],
      ];
    let saved = {
        name: 'Nordic Thread',
        site: 'nordicthread.com',
        industry: 0,
        status: 0,
        owner: 1,
        tags: ['Contrato mensal', 'Escandinávia'],
        revenue: '86400',
        currency: 0,
        terms: 2,
        primary: 0,
        contacts: [
          ['Lena Krüger', 'lena@nordicthread.com', 'Gerente de marca'],
          ['Emil Haas', 'emil@nordicthread.com', 'Diretor de e-commerce'],
        ],
        notes: 'Campanha de primavera em revisão. Prefere ligações às terças-feiras.',
      },
      data = structuredClone(saved),
      draft,
      feedback = 'Todas as alterações salvas';
    const dirty = () => {
      feedback = 'Alterações não salvas';
    };
    const update = (fn) => () => {
      fn();
      dirty();
      draw();
    };
    const parts = (i, body) =>
      card(
        keys[i],
        (i < 5 ? '<span class="step">' + (i + 1) + '</span>' : '') +
          labels[i] +
          (i < 5 ? sm(descriptions[i] + (i === 3 ? ' · ' + data.contacts.length : '')) : ''),
        body,
      );
    const choices = (key, items) =>
      '<div class="choices">' +
      items
        .map((v, i) =>
          b(
            v,
            update(() => (data[key] = i)),
            data[key] === i ? 'chosen' : '',
          ),
        )
        .join('') +
      '</div>';
    const prefixed = (key, title, prefix, attrs) =>
      '<label>' +
      title +
      '<span class="prefix"><span>' +
      prefix +
      '</span><input name="' +
      key +
      '" value="' +
      E(data[key]) +
      '" ' +
      attrs +
      '></span></label>';
    const initials = () =>
      E(
        data.name
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((t) => t[0])
          .join('')
          .toUpperCase() || '—',
      );
    const logo = () => (data.logo ? '<img src="' + E(data.logo) + '" alt="Logotipo">' : initials());
    const preview = () =>
      row(
        '<span class="monogram">' + logo() + '</span>',
        grow('<strong>' + E(data.name) + '</strong>' + sm(E(data.site) + ' · ' + sectors[data.industry])),
      ) +
      row('<span class="badge">' + statuses[data.status] + '</span>', 'Responsável · ' + owners[data.owner]) +
      '<div class="figures">' +
      [
        '3',
        new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: currencies[data.currency],
          notation: 'compact',
          maximumFractionDigits: 1,
          minimumFractionDigits: 0,
        }).format(+data.revenue),
        data.contacts.length,
      ]
        .map(
          (val, i) =>
            '<div><strong>' +
            val +
            '</strong>' +
            sm(['projetos', 'receita no ano', 'contatos'][i]) +
            '</div>',
        )
        .join('') +
      '</div>' +
      data.tags.map((t) => '<span class="badge">' + E(t) + '</span>').join('');
    const progress = () => {
      const complete = [
        !!data.name.trim() && /^[^\s/]+\.[^\s/]+/.test(data.site),
        data.owner >= 0,
        data.revenue !== '' && +data.revenue >= 0,
        data.contacts.length > 0 &&
          data.contacts.every((c) => c.every((v) => v.trim()) && /^[^@\s]+@[^@\s]+$/.test(c[1])),
        !!data.notes.trim(),
      ];
      const n = complete.filter(Boolean).length;
      return (
        sm(n + ' de 5 seções') +
        '<div class="track"><i style="width:' +
        20 * n +
        '%"></i></div>' +
        complete
          .map((ok, i) =>
            row(
              grow(labels[i]),
              '<span class="' +
                (ok ? 'complete' : 'pending') +
                '">' +
                (ok ? 'Concluída' : 'Pendente') +
                '</span>',
            ),
          )
          .join('')
      );
    };
    function refresh() {
      for (const [selector, content] of [
        ['.liveCard', preview()],
        ['.progressCard', progress()],
        ['.saveState', feedback],
      ]) {
        if ($(selector)) $(selector).innerHTML = content;
      }
      if ($('h1')) $('h1').textContent = data.name || 'Cliente';
    }
    function loadLogo(file) {
      if (!file) return;
      if (!['image/png', 'image/svg+xml'].includes(file.type)) return done('Escolha uma imagem PNG ou SVG.');
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = update(() => (data.logo = reader.result));
        img.onerror = () => done('Imagem inválida');
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    }
    function save() {
      const invalid = $('input:invalid');
      if (invalid) {
        invalid.reportValidity();
        return;
      }
      saved = structuredClone(data);
      draft = null;
      feedback = 'Todas as alterações salvas';
      history.unshift(['Registro atualizado', 0, 'agora']);
      draw();
    }
    root.oninput = (e) => {
      const el = e.target;
      if (el.name === 'logo' || el.name === 'tag') return;
      if (el.dataset.person != null) data.contacts[el.dataset.person][el.dataset.col] = el.value;
      else if (el.name)
        data[el.name] =
          el.type === 'radio' || el.tagName === 'SELECT'
            ? +el.value
            : el.name === 'site'
              ? el.value.replace(/^https?:\/\//i, '')
              : el.value;
      if (el.name === 'site') el.value = data.site;
      dirty();
      refresh();
    };
    root.onchange = (e) => {
      if (e.target.name === 'logo') loadLogo(e.target.files[0]);
    };
    root.ondrop = (e) => {
      e.preventDefault();
      if (e.target.closest('.logoDrop')) loadLogo(e.dataTransfer.files[0]);
    };
    root.onkeydown = (e) => {
      if (e.key === 'Enter' && e.target.name === 'tag') {
        e.preventDefault();
        const t = e.target.value.trim();
        if (t && !data.tags.includes(t)) {
          data.tags.push(t);
          dirty();
          draw();
          $('[name=tag]').focus();
        }
      }
    };
    return () => {
      const basics =
        '<label class="logoDrop">' +
        (data.logo ? logo() : icon('image')) +
        'Enviar logotipo' +
        sm('Arraste um logotipo quadrado em PNG ou SVG. Sem imagem, usamos as iniciais.') +
        '<input name="logo" type="file" accept="image/png,image/svg+xml"></label>' +
        (data.logo
          ? b(
              'Remover logotipo',
              update(() => delete data.logo),
            )
          : '') +
        '<div class="basicFields">' +
        field(
          'name',
          'Nome do cliente <em>*</em>',
          data.name,
          'text',
          'required maxlength="80" pattern=".*\\S.*"',
        ) +
        prefixed('site', 'Site <em>*</em>', 'https://', 'required pattern="[^\\s\\/]+\\.[^\\s\\/]+.*"') +
        '<label>Setor' +
        select('industry', sectors, data.industry) +
        '</label><div>Status' +
        choices('status', statuses) +
        '</div></div>';
      const team =
        'Responsável<div class="ownerChoices">' +
        owners
          .map(
            (t, i) =>
              '<label><input type="radio" name="owner" value="' +
              i +
              '" ' +
              (i === data.owner ? 'checked' : '') +
              '>' +
              face(portraits[i]) +
              t +
              '</label>',
          )
          .join('') +
        '</div>Etiquetas · ' +
        data.tags.length +
        row(
          ...data.tags.map((t, i) =>
            b(
              E(t) + ' ×',
              update(() => data.tags.splice(i, 1)),
              '',
              'Remover ' + t,
            ),
          ),
        ) +
        '<input name="tag" aria-label="Nova etiqueta" maxlength="40" placeholder="Adicione uma etiqueta e pressione Enter">';
      const finance =
        '<div class="finance">' +
        prefixed(
          'revenue',
          'Receita no ano',
          ['€', '$', '£'][data.currency],
          'type="number" min="0" step="0.01"',
        ) +
        '<div>Moeda' +
        choices('currency', currencies) +
        '</div><label>Condições de pagamento' +
        select('terms', terms, data.terms) +
        '</label></div>';
      const contacts =
        b(
          icon('plus') + 'Adicionar contato',
          update(() => data.contacts.push(['', '', ''])),
          'addPerson',
        ) +
        data.contacts
          .map(
            (c, i) =>
              '<div class="person"><input type="radio" aria-label="Contato principal ' +
              (i + 1) +
              '" name="primary" value="' +
              i +
              '" ' +
              (data.primary === i ? 'checked' : '') +
              '>' +
              c
                .map((value, j) => {
                  const t = ['Nome', 'E-mail', 'Cargo'][j];
                  return (
                    '<input type="' +
                    (j === 1 ? 'email' : 'text') +
                    '" required data-person="' +
                    i +
                    '" data-col="' +
                    j +
                    '" placeholder="' +
                    t +
                    '" aria-label="' +
                    t +
                    ' do contato ' +
                    (i + 1) +
                    '" value="' +
                    E(value) +
                    '">'
                  );
                })
                .join('') +
              b(
                icon('cross'),
                update(() => {
                  data.contacts.splice(i, 1);
                  if (data.primary > i) data.primary--;
                  else if (data.primary === i) data.primary = 0;
                }),
                '',
                'Remover contato ' + (i + 1),
              ) +
              '</div>',
          )
          .join('') +
        sm('O círculo preenchido indica o contato principal.');
      const controls = row(
        grow('<span class="saveState">' + feedback + '</span>'),
        b('Cancelar', () => {
          data = structuredClone(saved);
          feedback = 'Alterações canceladas';
          draw();
        }),
        draft
          ? b('Restaurar rascunho', () => {
              data = structuredClone(draft);
              feedback = 'Rascunho restaurado';
              draw();
            })
          : '',
        b('Salvar rascunho', () => {
          draft = structuredClone(data);
          feedback = 'Rascunho salvo';
          draw();
        }),
        b(icon('check') + 'Salvar', save, 'active'),
      );
      const log =
        history
          .map(([text, i, time]) => row(face(portraits[i]), grow(text + sm(owners[i] + ' · ' + time))))
          .join('') +
        b(
          icon('trash') + 'Excluir cliente',
          () =>
            modal(
              'Excluir cliente?',
              E(data.name) + ' será removido desta demonstração.',
              () => {
                root.innerHTML =
                  '<div class="clientForm"><p>Cliente excluído.</p>' + b('Desfazer', draw) + '</div>';
              },
              'Excluir',
            ),
          'removeClient',
        );
      return (
        (only
          ? ''
          : '<header><h1>' +
            E(data.name) +
            '</h1>' +
            sm('Clientes · editar registro') +
            '<div class="tools"><a href="/catalogo/paginas/cadastros/lista">←　Lista de dados</a></div></header>') +
        '<div class="fieldsStack">' +
        [
          basics,
          team,
          finance,
          contacts,
          '<label>Nota' + area('notes', data.notes, 'Notas') + '</label>',
          controls,
        ]
          .map((html, i) => parts(i, html))
          .join('') +
        '</div>' +
        '<div class="summaryStack">' +
        parts(6, '<div class="liveCard">' + preview() + '</div>') +
        parts(7, '<div class="progressCard">' + progress() + '</div>') +
        parts(8, log) +
        '</div>'
      );
    };
  }
  function recordCSV(filename, header, rows) {
    const cell = (v) =>
      '"' +
      String(v)
        .replace(/^[\s]*[=+@-]/, "'$&")
        .replaceAll('"', '""') +
      '"';
    download(filename, '\ufeff' + [header, ...rows].map((r) => r.map(cell).join(';')).join('\r\n'));
  }
  function recordPage(list, page, size) {
    if (state.locate != null) {
      page = Math.floor(list.findIndex((x) => x.id === state.locate) / size);
      delete state.locate;
    }
    return Math.max(0, Math.min(page, Math.ceil(list.length / size) - 1));
  }
  function recordTable(
    list,
    columns,
    selected,
    page,
    size,
    sort,
    dir,
    jump,
    order,
    renderRow,
    compact = false,
    title = 'Usuários',
  ) {
    const check = (title, on, fn) =>
      '<input type="checkbox" aria-label="' +
      E(title) +
      '" ' +
      (on ? 'checked' : '') +
      ' data-act="' +
      act(fn) +
      '">';
    const toggle = (x) => (selected.has(x.id) ? selected.delete(x.id) : selected.add(x.id));
    const pages = Math.ceil(list.length / size);
    const first = page * size,
      shown = list.slice(first, first + size),
      all = shown.length > 0 && shown.every((x) => selected.has(x.id));
    return (
      '<div class="recordScroll"><table class="' +
      (compact ? 'dense' : '') +
      '" aria-label="' +
      title +
      '"><thead><tr><th>' +
      check('Selecionar página', all, () => {
        shown.forEach((x) => (all ? selected.delete(x.id) : selected.add(x.id)));
        draw();
      }) +
      '</th>' +
      columns
        .map(
          (t, i) =>
            '<th ' +
            (sort === i ? 'aria-sort="' + (dir === 1 ? 'ascending' : 'descending') + '"' : '') +
            '>' +
            b(
              t + (sort === i ? (dir === 1 ? ' ↑' : ' ↓') : ' ↕'),
              () => {
                order(i, sort === i ? -dir : 1);
                jump(0);
              },
              'plain',
              t,
            ) +
            '</th>',
        )
        .join('') +
      '<th></th></tr></thead><tbody>' +
      (shown.map((x) => renderRow(x, check, toggle)).join('') ||
        '<tr><td colspan="' + (columns.length + 2) + '">Nenhum resultado encontrado.</td></tr>') +
      '</tbody></table></div>' +
      '<div class="pager">' +
      sm((list.length ? first + 1 : 0) + '–' + (first + shown.length) + ' de ' + list.length) +
      '<label>Linhas por página' +
      select('pageSize', ['10', '20', '50'], [10, 20, 50].indexOf(size)) +
      '</label><div>' +
      tool('prev', 'Página anterior', () => jump(page - 1)) +
      range(pages)
        .map((i) => b(i + 1, () => jump(i), i === page ? 'active' : ''))
        .join('') +
      tool('next', 'Próxima página', () => jump(page + 1)) +
      '</div></div>'
    );
  }
  const personalHeader = (active, title, name, email) =>
    only
      ? ''
      : '<header><h1>' +
        title +
        '</h1>' +
        sm('Sessão de ' + E(name) + ' · ' + E(email)) +
        '</header><nav>' +
        ['conta', 'seguranca', 'planos', 'notificacoes', 'conexoes']
          .map(
            (slug, i) =>
              '<a ' +
              (i !== active ? '' : 'aria-current="page"') +
              ' href="/catalogo/paginas/area-pessoal/' +
              slug +
              '">' +
              icon(['person', 'shield', 'card', 'bell', 'clip'][i]) +
              ['Conta', 'Segurança', 'Cobrança e planos', 'Notificações', 'Conexões'][i] +
              '</a>',
          )
          .join('') +
        '</nav>';
  function personalNotifications() {
    const channels = L('Aplicativo|E-mail|Push|Desktop');
    const events = L(
      'Adição a um projeto|Mudanças de status|Prazo em 24 horas|Convites para reuniões|10 minutos antes|Mensagens diretas|Menções|Mensagens de clientes|Falha no pagamento|Poucas vagas disponíveis|Novo acesso',
    );
    const groups = { 0: 'Projetos', 3: 'Calendário', 5: 'Conversas', 8: 'Cobrança', 10: 'Segurança' };
    const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0') + ':00');
    const durations = L('1 dia|1 semana|Até reativar');
    const presets = L('Tudo|Recomendado|Menções e mensagens|Mínimo');
    const recommended = [15, 1, 7, 3, 13, 15, 7, 7, 3, 3, 15];
    const sources = [
      'Fjord — Lookbook de parkas',
      '#random',
      'Equipe de retoque',
      'Nordic Thread',
      '#kaya-website',
      'Revisão de portfólio',
      'Ana',
      'Studio',
    ];
    let p = {
      channels: [true, true, true, false],
      rules: [...recommended],
      preset: 1,
      start: 19,
      end: 8,
      weekend: true,
      clients: true,
      digest: 1,
      sendAt: 8,
      sound: 0,
      badge: true,
      text: false,
      muted: sources
        .slice(0, 3)
        .map((name, i) => ({ name, until: i === 1 ? 0 : Date.now() + [36, 0, 24][i] * 3600000 })),
    };
    let saved = structuredClone(p),
      until = 0,
      timeout,
      audio;
    const fmt = (time) =>
      new Date(time).toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      });
    function pause(i) {
      const now = new Date(),
        end = new Date();
      if (i === 0) end.setTime(+now + 3600000);
      else {
        end.setHours(i === 1 ? 17 : 8, 0, 0, 0);
        if (i === 2 || end <= now) end.setDate(end.getDate() + 1);
      }
      until = +end;
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        until = 0;
        if (root.isConnected) draw();
      }, until - Date.now());
      draw();
    }
    function play(i) {
      if (i === 3) return;
      audio ??= new AudioContext();
      audio.resume();
      const osc = audio.createOscillator(),
        gain = audio.createGain(),
        t = audio.currentTime;
      osc.frequency.value = [880, 510, 180][i];
      osc.frequency.exponentialRampToValueAtTime([1320, 220, 95][i], t + 0.1);
      gain.gain.setValueAtTime(0.09, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + [0.6, 0.16, 0.22][i]);
      osc.connect(gain).connect(audio.destination);
      osc.start();
      osc.stop(t + 0.65);
    }
    const options = (items, active, fn) =>
      row(
        ...items.map((item, i) =>
          b(
            item,
            () => {
              fn(i);
              draw();
            },
            active === i ? 'active' : '',
          ),
        ),
      );
    const choose = (i) => {
      p.preset = i;
      p.rules = recommended.map((v, j) =>
        j === 10 || i === 0 ? 15 : i === 1 ? v : i === 2 ? (j >= 5 && j <= 7 ? v : 0) : j === 8 ? 3 : 0,
      );
    };
    const switcher = (name, label, hint = '', value = p[name], disabled = false) =>
      '<label class="personalToggle"><input type="checkbox" role="switch" name="' +
      name +
      '" aria-label="' +
      label +
      '" ' +
      (disabled ? 'disabled ' : '') +
      (value ? 'checked' : '') +
      '><span>' +
      (hint ? label + sm(hint) : '') +
      '</span></label>';
    const dropdown = (name, label, opts = hours, value = p[name]) =>
      '<label>' +
      label +
      select(name, opts, value).replace('aria-label="' + opts[0] + '"', 'aria-label="' + label + '"') +
      '</label>';
    const muted = () => p.muted.filter((m) => !m.until || m.until > Date.now());
    const addMute = () => {
      const name = $('[name=muteName]').value.trim(),
        duration = +$('[name=duration]').value;
      if (!name || muted().some((m) => m.name.toLowerCase() === name.toLowerCase()))
        return done('Escolha outro projeto, conversa ou equipe');
      p.muted = [...muted(), { name, until: duration === 2 ? 0 : Date.now() + [1, 7][duration] * 86400000 }];
      done('Silenciado');
    };
    root.onkeydown = (e) => {
      if (e.target.name === 'muteName' && e.key === 'Enter') {
        e.preventDefault();
        addMute();
      }
    };
    root.onchange = ({ target: t }) => {
      const k = t.name;
      if (k.startsWith('channel')) p.channels[+k.slice(7)] = t.checked;
      else if (k.startsWith('rule')) {
        const [i, j] = k.slice(4).split('-').map(Number);
        p.rules[i] ^= 1 << j;
        p.preset = -1;
      } else if (Object.hasOwn(p, k)) p[k] = t.type === 'checkbox' ? t.checked : +t.value;
      else return;
      draw();
      root
        .querySelector('[name="' + k + '"]' + (k === 'sound' ? ':checked' : ''))
        ?.focus({ preventScroll: true });
    };
    const panel = (id, title, body, c = '') => card(id, title, body, 12, 'securityCard ' + c);
    const line = (pic, title, hint, action = '') =>
      '<div class="accountLine">' + pic + grow(title + sm(hint)) + action + '</div>';
    const disc = (k) => '<span class="disc">' + icon(k) + '</span>';
    return () => {
      const paused = until > Date.now();
      const quiet = (h) => (p.start > p.end ? h >= p.start || h < p.end : h >= p.start && h < p.end);
      const focus = panel(
        'foco',
        'Agora',
        '<div class="focusTop">' +
          disc('bell') +
          grow(
            '<h3>Agora</h3><div>' +
              (paused ? 'Foco até ' + fmt(until) : 'Notificações ativadas') +
              '</div>' +
              sm('Cerca de 57 por dia · maior volume às 09:00 e às 15:00'),
          ) +
          (paused
            ? b('Retomar notificações', () => {
                clearTimeout(timeout);
                until = 0;
                draw();
              })
            : row(...L('Foco por 1 hora|Até 17:00|Até amanhã').map((s, i) => b(s, () => pause(i))))) +
          '</div><div class="hourChart">' +
          [0, 0, 0, 0, 0, 0, 1, 2, 5, 9, 7, 6, 4, 5, 8, 9, 7, 6, 4, 2, 1, 1, 0, 0]
            .map(
              (v, i) =>
                '<div><i title="' +
                hours[i] +
                '" class="' +
                (quiet(i) ? 'quiet' : '') +
                '" style="height:' +
                v * 9 +
                'px"></i>' +
                (i % 3 === 0 ? sm(hours[i].slice(0, 2)) : '') +
                '</div>',
            )
            .join('') +
          '</div>' +
          sm('Picos às 09:00 e às 15:00 · as barras violetas indicam o horário de silêncio.'),
        'focusNow',
      );
      const channelCard = panel(
        'canais',
        'Canais' + sm('Onde você recebe notificações'),
        channels
          .map((name, i) =>
            line(
              disc(['bell', 'envelope', 'mobile', 'screen'][i]),
              name,
              [
                'Sino na barra superior · sempre disponível',
                'olivia@avava.studio',
                'iPhone 15 · aplicativo Avava',
                p.channels[3] ? 'Navegador · permissão simulada' : 'Navegador · requer permissão',
              ][i],
              b(
                'Enviar teste',
                () => {
                  if (p.channels[i]) play(p.sound);
                  done(p.channels[i] ? 'Teste simulado · ' + name : 'Ative o canal ' + name);
                },
                '',
                'Enviar teste · ' + name,
              ) + switcher('channel' + i, name, '', p.channels[i], !i),
            ),
          )
          .join(''),
      );
      const rules = panel(
        'regras',
        'O que receber e onde' + sm('Escolha um perfil e ajuste cada evento.'),
        '<div class="activityTabs">' +
          options(presets, p.preset, choose) +
          '</div><div class="noticeScroll"><table><thead><tr><th>Evento</th>' +
          channels.map((c) => '<th>' + c + '</th>').join('') +
          '</tr></thead><tbody>' +
          events
            .map(
              (event, i) =>
                (groups[i]
                  ? '<tr class="groupTitle"><th colspan="5">' +
                    groups[i] +
                    (i === 10 ? ' · sempre ativo' : '') +
                    '</th></tr>'
                  : '') +
                '<tr><td>' +
                event +
                '</td>' +
                channels
                  .map(
                    (c, j) =>
                      '<td><input type="checkbox" aria-label="' +
                      event +
                      ' · ' +
                      c +
                      '" name="rule' +
                      i +
                      '-' +
                      j +
                      '" ' +
                      (p.rules[i] & (1 << j) ? 'checked ' : '') +
                      (!p.channels[j] || i === 10 ? 'disabled' : '') +
                      '></td>',
                  )
                  .join('') +
                '</tr>',
            )
            .join('') +
          '</tbody></table></div>',
      );
      const mute = panel(
        'silenciar',
        'Silenciados' + sm(muted().length + ' itens · efeito imediato'),
        muted()
          .map((m) =>
            line(
              '<span class="disc">' +
                E(
                  m.name.startsWith('#')
                    ? '#'
                    : m.name
                        .split(' ')
                        .filter((x) => x !== '—')
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')
                        .toUpperCase(),
                ) +
                '</span>',
              E(m.name),
              m.until ? 'Até ' + fmt(m.until) : 'Até reativar',
              b(
                'Reativar',
                () => {
                  p.muted = p.muted.filter((x) => x !== m);
                  draw();
                },
                '',
                'Reativar ' + m.name,
              ),
            ),
          )
          .join('') +
          '<div class="muteRow">' +
          field(
            'muteName',
            'Silenciar projeto, conversa ou equipe',
            '',
            'text',
            'placeholder="Comece a digitar…" list="muteChoices" maxlength="80"',
          ) +
          '<datalist id="muteChoices">' +
          sources.map((s) => '<option value="' + s + '"></option>').join('') +
          '</datalist>' +
          dropdown('duration', 'Por', durations, 0) +
          b('Silenciar', addMute) +
          '</div>',
      );
      const schedule = panel(
        'agenda',
        'Horário de foco' +
          sm(
            'Dias úteis · ' +
              hours[p.start] +
              '–' +
              hours[p.end] +
              (p.weekend ? ' · fim de semana em silêncio' : ''),
          ),
        '<div class="personalGrid">' +
          dropdown('start', 'Dias úteis, das') +
          dropdown('end', 'Até') +
          '</div>' +
          switcher('weekend', 'Silenciar no fim de semana', 'Sábado e domingo, o dia inteiro.') +
          switcher('clients', 'Permitir menções de clientes', 'Mensagens de clientes chegam durante o foco.'),
      );
      const digest = panel(
        'resumo',
        'Resumo por e-mail' + sm('Um resumo no lugar de vários e-mails.'),
        '<div class="digestBar">' +
          options(['Desligado', 'Diário', 'Semanal'], p.digest, (i) => (p.digest = i)) +
          '</div>' +
          (p.digest
            ? dropdown('sendAt', 'Enviar às') +
              '<div class="digestSample">' +
              (!p.channels[1]
                ? 'E-mail desativado'
                : p.digest === 1
                  ? 'Seu dia na Avava · 12 atualizações'
                  : 'Sua semana na Avava · 12 atualizações') +
              sm('olivia@avava.studio · ' + hours[p.sendAt]) +
              '<p>5 mensagens · 3 atualizações de projetos · 4 reuniões · lançamento da Kaya em 21 out.</p></div>'
            : sm('Resumo desativado')),
      );
      const sound = panel(
        'som',
        'Sons e indicadores' + sm('Como você percebe uma notificação.'),
        L('Toque|Estalo|Batida suave|Sem som')
          .map(
            (s, i) =>
              '<div class="accountLine"><label class="grow"><input type="radio" name="sound" value="' +
              i +
              '" ' +
              (p.sound === i ? 'checked' : '') +
              '> ' +
              s +
              '</label>' +
              (i < 3 ? b('▷', () => play(i), 'round', 'Ouvir ' + s) : '') +
              '</div>',
          )
          .join('') +
          switcher('badge', 'Indicador no ícone do aplicativo', 'Mostra a quantidade de itens não lidos.') +
          switcher(
            'text',
            'Exibir o texto no push',
            p.text ? 'Lena · Podemos ver as fotos?' : 'Nova mensagem de Lena · texto oculto.',
          ),
      );
      const preview = panel(
        'previa',
        'Prévia da caixa de entrada' + sm('O que chegaria com estas configurações.'),
        [
          [
            7,
            face(5),
            'Lena (Nordic Thread) · Podemos ver as quatro fotos extras hoje?',
            'Há 2 min',
            'Nordic Thread',
          ],
          [6, face(3), 'Alex mencionou você em #kaya-website', 'Há 18 min', '#kaya-website'],
          [1, disc('grid'), 'Fjord — Lookbook de parkas em revisão', 'Há 1 h', sources[0]],
          [4, disc('calendar'), 'Revisão de portfólio começa em 10 minutos', 'Há 2 h', sources[5]],
          [5, face(4), 'Ana · A segunda versão está pronta', 'Há 3 h', 'Ana'],
          [9, disc('card'), 'Restam 2 vagas no plano Studio', 'Ontem', 'Studio'],
        ]
          .map(([i, img, title, time, source]) => {
            const off =
              muted().some((m) => m.name.toLowerCase() === source.toLowerCase()) ||
              (paused && !(i === 7 && p.clients));
            const enabled = channels.filter((c, j) => p.channels[j] && p.rules[i] & (1 << j));
            return line(
              img,
              title,
              time + ' · ' + (off || !enabled.length ? 'Silenciado' : enabled.join(', ')),
            );
          })
          .join(''),
      );
      const footer = panel(
        'rodape',
        'Alterações',
        row(
          '<span class="saveStatus">' +
            (JSON.stringify(p) === JSON.stringify(saved)
              ? 'Todas as alterações salvas'
              : 'Alterações não salvas') +
            ' · foco e silêncio têm efeito imediato</span>',
          b('Descartar', () => {
            p = structuredClone(saved);
            done('Alterações descartadas');
          }),
          b(
            'Salvar alterações',
            () => {
              saved = structuredClone(p);
              done('Preferências salvas');
            },
            'active',
          ),
        ),
        'wide personalFooter',
      );
      return (
        personalHeader(3, 'Notificações', 'Olivia Lane', 'olivia@avava.studio') +
        (only
          ? focus + channelCard + rules + mute + schedule + digest + sound + preview
          : '<div class="fieldsStack">' +
            focus +
            channelCard +
            rules +
            mute +
            '</div><div class="summaryStack">' +
            schedule +
            digest +
            sound +
            preview +
            '</div>') +
        footer
      );
    };
  }
  function launchPage() {
    const deadline = new Date('2027-01-05T13:00:00-03:00').getTime();
    const roadmap = [
      ['Design', 'Pesquisa com 12 estúdios, protótipos e testes', 'Ago. 2026'],
      ['Beta privado', '40 estúdios por semana e avaliações às sextas', 'Dez. 2026'],
      ['Beta público', 'Acesso para os planos Studio e Agência', '28 dez.'],
      ['Lançamento', 'Portal do cliente em todos os planos', '5 jan. 2027'],
    ];
    const choices = [
      ['Planejamento de ensaios', 'Organize equipe, equipamentos e horários.'],
      ['Faturas por projeto', 'Fature as horas trabalhadas e as entregas.'],
      ['Aplicativo móvel', 'Aprove e comente pelo celular.'],
      ['Seleção com IA', 'Faça uma pré-seleção automática de fotos.'],
      ['Painéis de inspiração', 'Reúna referências com seus clientes.'],
    ];
    const comments = ['Revisar o enquadramento antes da entrega.'];
    const features = [
      [
        'projetos',
        'grid',
        'Projetos em um só lugar',
        'Cada cliente vê seus projetos, as etapas e o que precisa fazer.',
        () => modal('Projetos', '3 em preparação · 2 em aprovação · 1 pronto para entrega'),
      ],
      [
        'aprovacao',
        'check',
        'Aprovação de fotos',
        'Aprove ou peça ajustes em cada foto sem trocar dezenas de e-mails.',
        () =>
          modal(
            'Prévia da capa',
            '<div class="portalSample" role="img" aria-label="Porta iluminada"></div>',
            () => decision('Prévia aprovada'),
            'Aprovar prévia',
            b('Pedir ajustes', () => decision('Ajustes solicitados')),
          ),
      ],
      [
        'comentarios',
        'comment',
        'Comentários no trabalho',
        'Comente diretamente na imagem e mantenha as respostas junto à foto.',
        () =>
          modal(
            'Comentários',
            comments.map((c) => '<p>' + E(c) + '</p>').join('') +
              '<label>Seu comentário<textarea name="note" maxlength="300" required></textarea></label>',
            ({ note }) => {
              if (note.trim()) {
                comments.push(note.trim());
                $('#exemplo-comentarios small').textContent =
                  comments.length + ' comentários · ' + note.trim();
              }
            },
            'Comentar',
          ),
      ],
      [
        'entrega',
        'download',
        'Arquivos finais',
        'Um link por entrega, sem marca d’água, com validade e confirmação de download.',
        () => download('materiais.txt', 'Capa de apresentação\nGuia de aplicação\nChecklist de entrega'),
      ],
    ];
    function decision(text) {
      $('dialog').close();
      $('#exemplo-aprovacao small').textContent = text;
    }
    function tick() {
      const timer = $('.portalClock');
      if (!root.isConnected) return;
      if (Date.now() >= deadline && $('.portalBeta')) {
        $('.portalAccess > div').textContent = 'A fase beta terminou. O portal está disponível para todos.';
        $('.portalBeta').remove();
      }
      if (!timer) return;
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      if (!seconds) {
        timer.textContent = 'Portal lançado';
        $('.launch header').textContent = 'Avava · Portal do cliente';
        $('.launch figcaption').textContent = 'Portal do cliente';
        $('.windowEnd').textContent = 'Disponível em todos os planos.';
        $('.notifyForm').hidden = true;
        $('.portalCrowd').hidden = true;
        return;
      }
      [
        Math.floor(seconds / 86400),
        Math.floor(seconds / 3600) % 24,
        Math.floor(seconds / 60) % 60,
        seconds % 60,
      ].forEach((v, i) => (timer.querySelectorAll('b')[i].textContent = String(v).padStart(2, '0')));
      setTimeout(tick, 1000);
    }
    queueMicrotask(tick);
    root.onsubmit = (e) => {
      if (!e.target.matches('.notifyForm,.portalBeta')) return;
      e.preventDefault();
      if (e.target.matches('.notifyForm')) {
        e.target.innerHTML = '<span role="status">Inscrição simulada. Nenhum e-mail foi enviado.</span>';
        $('.portalCrowd small').textContent = '1.285 estúdios na lista';
      } else {
        const ok = e.target.querySelector('input[name=invitee]:checked');
        e.target.querySelector('[role=status]').textContent = ok
          ? 'Pedido de acesso registrado na simulação.'
          : 'Escolha pelo menos um cliente.';
      }
    };
    function vote(i) {
      root
        .querySelectorAll('.portalVote')
        .forEach((el, j) =>
          el.setAttribute('aria-pressed', String(j === i && el.getAttribute('aria-pressed') !== 'true')),
        );
      const active = $('.portalVote[aria-pressed=true]');
      $('.voteHint').textContent = active
        ? 'Seu voto · ' + choices[i][0] + ' · clique novamente para retirar'
        : 'Escolha uma opção. Você pode mudar seu voto a qualquer momento.';
    }
    const options = (name, list) =>
      list
        .map(
          (label, i) =>
            `<label><input type="${name === 'invitee' ? 'checkbox' : 'radio'}" name="${name}" value="${i}" ${name === 'size' && !i ? 'checked' : ''}><span>${label}</span></label>`,
        )
        .join('');
    const current =
      Date.now() >= deadline ? 3 : Date.now() >= Date.parse('2026-12-28T00:00:00-03:00') ? 2 : 1;
    return () =>
      [
        card(
          'aviso',
          'Em breve',
          `<header>Avava · Em breve<span>Nº 08</span></header><div class="lostGrid"><div><h3 class="windowLead">Apresentamos</h3><h1>Portal do cliente</h1>
      <p>Seus clientes poderão acompanhar projetos, aprovar fotos e baixar os arquivos finais sem procurar pelo “final_v3.zip” no e-mail.</p>
      <div class="windowClock portalClock" role="timer">${['Dias', 'Horas', 'Min', 'Seg'].map((unit) => '<div><b>00</b>' + unit + '</div>').join('')}</div>
      <small class="windowEnd">Lançamento em 5 jan. 2027 · beta ${current === 1 ? 'privado' : 'público'} aberto</small>
      <form class="notifyForm"><input type="email" required aria-label="E-mail para a lista de espera" placeholder="voce@estudio.com"><button type="submit">Entrar na lista</button></form>
      <div class="portalCrowd">${L('NT|KC|FO|LC|MO')
        .map((t) => '<span>' + t + '</span>')
        .join('')}<small>1.284 estúdios na lista</small></div></div>
      <figure><div role="img" aria-label="Porta entreaberta com luz dourada"></div><figcaption>Prévia<span>Beta</span></figcaption></figure></div>`,
          12,
          'lostHero',
        ),
        only ? '' : '<h3 class="portalInside">O que vem por aí</h3>',
        ...features.map(([id, symbol, title, detail, open]) =>
          card(
            id,
            title,
            b('<span>' + icon(symbol) + '</span>' + title + sm(detail), open, 'portalFeature', title),
            3,
            'portalTile',
          ),
        ),
        card(
          'roadmap',
          'Cronograma',
          sm('Em que etapa estamos') +
            roadmap
              .map(
                ([title, desc, date], i) =>
                  `<div class="serviceRow"><span class="stepMark ${i < current ? 'complete' : i === current ? 'active' : ''}">${i < current ? '✓' : i + 1}</span><div>${title}${sm(desc)}</div><small>${date} · ${i < current ? 'concluído' : i === current ? 'agora' : 'a seguir'}</small></div>`,
              )
              .join(''),
          6,
          'portalPlan',
        ),
        card(
          'votacao',
          'Qual deve ser o próximo recurso?',
          '<small class="voteHint" role="status">Escolha uma opção. Você pode mudar seu voto a qualquer momento.</small>' +
            choices
              .map(([name, detail], i) =>
                b('<span>' + name + sm(detail) + '</span>', () => vote(i), 'portalVote').replace(
                  '<button ',
                  '<button aria-pressed="false" ',
                ),
              )
              .join(''),
          6,
          'portalPlan',
        ),
        card(
          'acesso',
          'Beta privado',
          `<div><h3>Beta privado</h3><strong>Quer acesso antecipado?</strong>Recebemos 40 estúdios por semana. Conte um pouco sobre o seu.</div>
      <form class="portalBeta"><fieldset><legend>Tamanho do estúdio</legend>${options('size', L('Só eu|2–5|6–20|21+'))}</fieldset>
      <fieldset><legend>Quais clientes você convidaria primeiro?</legend>${options('invitee', L('Nordic Thread|Kaya Ceramics|Fjord Outdoor|Lumen Coffee'))}</fieldset>
      <div class="portalActions"><button type="submit">Solicitar acesso ao beta</button>${b('Diário de desenvolvimento', () => modal('Diário de desenvolvimento', roadmap.map(([title, text, date]) => '<p>' + date + ' · ' + title + '<br>' + text + '</p>').join('')))}${b('Dúvidas frequentes', () => modal('Dúvidas frequentes', '<b>Quem pode participar?</b><p>O beta privado recebe 40 estúdios por semana.</p><b>Os clientes veem todos os projetos?</b><p>Cada cliente vê apenas os projetos compartilhados com ele.</p>'))}</div><div role="status"></div></form>`,
          12,
          'portalAccess',
        ),
      ].join('');
  }
  function maintenancePage() {
    const steps = [
      [
        6,
        'Cópia de segurança',
        'Arquivos, projetos e conversas',
        'Backup concluído. Iniciamos a atualização do banco de dados.',
      ],
      [
        18,
        'Atualização do banco de dados',
        'Consultas mais rápidas em projetos e na agenda',
        'Banco atualizado antes do previsto. Começamos a transferir os arquivos.',
      ],
      [
        47,
        'Migração de arquivos',
        'Transferência de 1,2 TB para o novo armazenamento',
        'Transferência concluída. Estamos revisando a agenda.',
      ],
      [
        55,
        'Correções na agenda',
        'Remoção de eventos duplicados após a sincronização',
        'Agenda corrigida. Iniciamos os testes finais.',
      ],
      [60, 'Verificações finais', 'Testes antes da reabertura', 'Tudo pronto. O estúdio voltou a funcionar.'],
    ];
    const events = [
      [0, 'Manutenção iniciada. Seus dados estão seguros. O acesso está em modo de leitura.'],
      [31, 'Metade dos arquivos já foi transferida. As prévias podem demorar alguns minutos.'],
      ...steps.map(([at, , , message]) => [at, message]),
    ].sort((a, b) => b[0] - a[0]);
    const groups = [
      [
        'Disponível · acesso normal',
        ['Projetos e arquivos', 'Abra, consulte e baixe arquivos'],
        ['Central de ajuda', 'Guias e respostas'],
        ['Perfis', 'Consulte os perfis da equipe'],
      ],
      [
        'Somente leitura · sem edições',
        ['Agenda', 'Consulte os eventos'],
        ['Conversas', 'As mensagens serão enviadas na volta'],
        ['Lista de dados', 'Consulte os registros'],
      ],
      [
        'Pausado · retorna após a manutenção',
        ['Envio de arquivos', 'Deixe os arquivos na fila'],
        ['Publicações', 'As agendadas sairão após a manutenção'],
        ['Pagamentos', 'Sem cobranças durante a janela'],
      ],
    ];
    const metrics = [
      ['3×', 'Sincronização mais rápida', 'Ensaios grandes em minutos, em vez de horas.'],
      ['0', 'Eventos duplicados', 'Eventos do Google aparecem uma única vez.'],
      ['Novo', 'Atividade no perfil', 'Veja envios, publicações e comentários.'],
      ['−40%', 'Tempo de carregamento', 'Projetos e listas de dados abrem mais rápido.'],
    ];
    const history = [
      ['Sincronização de arquivos', '3 set. 2026 · 21:00–21:40', '40 min'],
      ['Migração da agenda', '18 jul. 2026 · 22:00–23:15', '1h 15min'],
      ['Expansão do armazenamento', '6 maio 2026 · 21:30–21:55', '25 min'],
    ];
    let start = Date.now() - 2226000,
      previous = -1;
    const time = (minute) =>
      new Date(start + 60000 * minute).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const set = (selector, value) =>
      root.querySelectorAll(selector).forEach((node) => (node.textContent = value));
    function tick() {
      const elapsed = Math.min(3600, Math.floor((Date.now() - start) / 1000)),
        left = 3600 - elapsed;
      const percent = left ? Math.min(99, Math.round(elapsed / 36)) : 100,
        done = steps.filter(([at]) => elapsed >= at * 60).length;
      [Math.floor(left / 3600), Math.floor(left / 60) % 60, left % 60].forEach((v, i) =>
        set('.unit' + i, String(v).padStart(2, '0')),
      );
      if (percent + done !== previous) {
        previous = percent + done;
        set('.windowPercent', percent + '%');
        set('.windowState', left ? 'Em andamento' : 'Concluída');
        set('.windowNow', left ? 'Agora · ' + steps[done][1] : 'Todos os serviços disponíveis');
        set('.windowEnd', (left ? 'Retorno às ' : 'Concluída às ') + time(60) + ' · janela de uma hora');
        const meter = $('.windowBar');
        if (meter) meter.value = percent;
        set('.stepCount', done + ' de 5 etapas concluídas');
        const list = $('.windowSteps');
        if (list)
          list.innerHTML = steps
            .map(
              ([at, title, detail], i) =>
                `<div class="serviceRow"><span class="stepMark ${i < done ? 'complete' : i === done ? 'active' : ''}">${i < done ? '✓' : i + 1}</span><div>${title}${sm(detail)}</div><small>${i < done ? time(at) + ' · concluída' : i === done ? percent + '% · em curso' : '~' + time(at) + ' · próxima'}</small></div>`,
            )
            .join('');
        const feed = $('.windowFeed');
        if (feed)
          feed.innerHTML = events
            .filter(([at]) => at * 60 <= elapsed)
            .map(
              ([at, text]) =>
                `<div>${sm(time(at) + ' · ' + (at ? 'Alex Reyes' : 'Olivia Lane'))}${text}</div>`,
            )
            .join('');
        if (!left) {
          set('.windowLead', 'Manutenção concluída');
          set('.windowTitle', 'Estamos de volta');
          set('.windowDescription', 'Você já pode editar seus projetos e usar todos os serviços do estúdio.');
          set('.windowLive', 'Encerrada');
          set('.serviceGroup', 'Disponível · acesso normal');
          root
            .querySelectorAll('.restricted small')
            .forEach((el) => (el.textContent = 'Acesso restabelecido'));
          root.querySelectorAll('.restricted').forEach((el) => el.classList.remove('restricted'));
          root.querySelectorAll('.notifyForm,.advanceWindow').forEach((el) => (el.hidden = true));
        }
      }
      return left;
    }
    root.onsubmit = (e) => {
      e.preventDefault();
      e.target.innerHTML = '<span role="status">Pedido de aviso simulado. Nenhum e-mail será enviado.</span>';
    };
    const advance = () => {
      const next = steps.find(([at]) => start + at * 60000 > Date.now());
      if (next) {
        start = Date.now() - next[0] * 60000;
        tick();
      }
    };
    const render = () =>
      [
        card(
          'aviso',
          'Manutenção programada',
          `<header>Avava · Manutenção programada <span class="windowState"></span></header><div class="lostGrid"><div>
      <h3 class="windowLead">Voltamos em breve</h3><h1 class="windowTitle">Estamos trocando as lentes</h1>
      <p class="windowDescription">Vamos acelerar a sincronização de arquivos e corrigir a agenda. Seus dados estão seguros. Até lá, o estúdio fica em modo de leitura.</p>
      <div class="windowClock" role="timer">${['Horas', 'Minutos', 'Segundos'].map((unit, i) => `<div><b class="unit${i}"></b>${unit}</div>`).join('')}</div>
      <small class="windowEnd"></small><div class="windowCaption"><span class="windowNow"></span><span class="windowPercent"></span></div>
      <progress class="windowBar" max="100" aria-label="Progresso da manutenção"></progress>
      <form class="notifyForm"><input type="email" required aria-label="E-mail para aviso simulado" placeholder="voce@estudio.com"><button type="submit">Avise-me</button></form></div>
      <figure><div role="img" aria-label="Fotógrafo trocando a lente da câmera"></div><figcaption>Troca de lentes<span class="windowPercent"></span></figcaption></figure></div>`,
          12,
          'lostHero',
        ),
        card(
          'progresso',
          'Progresso',
          '<small class="stepCount"></small><div class="windowSteps"></div>' +
            b('Simular próxima etapa', advance, 'advanceWindow'),
          6,
        ),
        card(
          'atualizacoes',
          'Atualizações',
          '<span class="windowLive">Ao vivo</span><div class="windowFeed"></div>' + face(1) + face(0),
          6,
        ),
        card(
          'disponibilidade',
          'O que funciona agora',
          `<div class="serviceGroups">${groups.map(([label, ...items], i) => `<div class="${i ? 'restricted' : ''}"><div class="serviceGroup">${label}</div>${items.map(([name, hint]) => `<div class="serviceRow"><div>${name}${sm(hint)}</div></div>`).join('')}</div>`).join('')}</div>`,
        ),
        card(
          'mudancas',
          'O que muda após a manutenção',
          '<div class="serviceMetrics">' +
            metrics.map(([number, name, hint]) => `<div><b>${number}</b>${name}${sm(hint)}</div>`).join('') +
            '</div>',
        ),
        card(
          'suporte',
          'Precisa de ajuda urgente?',
          `<div id="apoio-manutencao">Nossa equipe está de plantão</div>${[
            ['envelope', 'E-mail', 'suporte@example.invalid', 'Escrever'],
            ['phone', 'Telefone', '+49 30 5550 1000', 'Ligar'],
          ]
            .map(
              ([symbol, type, value, label]) =>
                `<div class="serviceRow"><span>${icon(symbol)}</span><div>${sm(type)}${value}</div>${b(
                  label,
                  () => {
                    $('output').textContent = 'Contato simulado · ' + value;
                    clearTimeout(toast);
                    toast = setTimeout(() => ($('output').textContent = ''), 3000);
                  },
                )}</div>`,
            )
            .join('')}`,
          5,
          'windowHelp',
        ),
        card(
          'historico',
          'Manutenções anteriores',
          `<div class="windowHistory"><table><thead><tr><th>Serviço</th><th>Quando</th><th>Duração</th></tr></thead><tbody>${history.map((line) => '<tr>' + line.map((cell) => '<td>' + cell + '</td>').join('') + '</tr>').join('')}</tbody></table></div>`,
          7,
        ),
      ].join('');
    queueMicrotask(function update() {
      if ($('.maintenance') && tick() && root.isConnected) setTimeout(update, 1000);
    });
    return render;
  }
  function restrictedPage() {
    const roles = L('Leitor|Editor|Administrador|Proprietário');
    const people = [
      ['Sara Ortiz', 'sara', 'Retoque', 1, 3],
      ['Leo Park', 'leo', 'Design', 0, 4],
    ];
    const permissions = [
      ['Ver projetos de que participa', 0],
      ['Comentar e aprovar', 0],
      ['Enviar e editar arquivos', 1],
      ['Ver todos os projetos', 2],
      ['Gerenciar pessoas e funções', 2],
      ['Cobrança e planos', 2],
      ['Excluir o espaço de trabalho', 3],
    ];
    const url = (route) =>
      location.protocol === 'file:' || location.pathname.endsWith('.html')
        ? './' +
          (location.pathname.split('/').pop().startsWith('nexus-') ? 'nexus-' : '') +
          route.split('/').pop() +
          '.html'
        : '/catalogo/' + route;
    const projects = url('relatorios/comercio/grade-de-projetos');
    const help = url('paginas/area-pessoal/perguntas-frequentes');
    const recent = url('paginas/usuarios/projetos');
    const stamp = new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC';
    const id = crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8, '0');
    let person = 0;
    const requests = new Map();
    function switchAccount() {
      modal(
        'Trocar conta',
        sm('Escolha uma conta de demonstração.') +
          people
            .map(([name, , team, role], i) =>
              row(
                b(name + ' · ' + roles[role], () => {
                  person = i;
                  done('Conta de demonstração selecionada.');
                }),
                sm(team),
              ),
            )
            .join(''),
      );
    }
    async function copy() {
      const text = $('.lostFooter code').textContent;
      try {
        await navigator.clipboard.writeText(text);
        $('.copyResult').textContent = 'Copiado';
      } catch {
        modal('Copiar diagnóstico', field('diagnostic', 'Selecione e copie', text, 'text', 'readonly'));
        $('[name=diagnostic]').select();
      }
    }
    function chooseAccess() {
      show('solicitar');
      $('.crewRequest input:checked, .crewReceipt')?.focus({ preventScroll: true });
      $('.crewRequest')?.scrollIntoView({ block: 'center' });
    }
    const options = (name, title, items, selected = 0) =>
      `<fieldset class="${name}"><legend>${title}</legend>${items.map(([label, detail, avatar], i) => `<label><input type="radio" name="${name}" value="${label}" ${i === selected ? 'checked' : ''}>${avatar || ''}<span>${label}${detail ? sm(detail) : ''}</span></label>`).join('')}</fieldset>`;
    root.onsubmit = (e) => {
      if (!e.target.matches('.crewRequest')) return;
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.target));
      requests.set(person, data);
      draw();
      $('.crewReceipt')?.focus();
    };
    const shortcuts = [
      ['folder', 'Seus projetos', '7 projetos em que você participa', projects],
      ['clock', 'Vistos recentemente', 'Kaya — Site v2 · há 2 h', recent],
      ['shield', 'Funções e permissões', 'Como funciona o acesso no Avava', help],
    ];
    return () => {
      const [name, login, team, role, avatar] = people[person];
      const email = login + '@avava.studio';
      const sent = requests.get(person);
      const hero = card(
        'restricao',
        'Acesso restrito',
        `<header>Avava · Só para a equipe<span>ERR 403 · Sem vínculo</span></header>
      <div class="lostGrid"><div><div class="big404">403</div><h1>Só para a equipe</h1>
      <p>Este projeto é restrito à equipe. Você faz parte do estúdio, mas ainda não integra a equipe da Nordic Thread.</p>
      <div class="crewAccount">${face(avatar)}<div>Conta de ${name} · ${roles[role]}${sm(email + ' · Equipe de ' + team)}</div>${b('Trocar conta', switchAccount)}</div>
      <div class="crewActions">${b(sent ? 'Ver solicitação' : 'Solicitar acesso', chooseAccess)}<a href="${projects}">Voltar aos projetos</a></div></div>
      <div class="crewCover"><span>${icon('shield')} Você tentou abrir</span><strong>Nordic Thread — Campanha de primavera</strong>
      <dl><dt>Tipo</dt><dd>Projeto</dd><dt>Responsável</dt><dd>Jon Reyes</dd><dt>Equipe</dt><dd>4 pessoas</dd></dl></div></div>`,
        12,
        'lostHero',
      );
      const form = card(
        'solicitar',
        'Solicitar acesso',
        sent
          ? `<div class="crewReceipt" tabindex="-1" role="status"><strong>Solicitação simulada</strong><p>${name} · ${sent.level} · ${sent.duration}</p>Para ${sent.approver}${sm(E(sent.note))}${sm('Nenhuma mensagem foi enviada. O acesso permanece restrito.')}${b(
              'Retirar solicitação',
              () => {
                requests.delete(person);
                draw();
                chooseAccess();
              },
            )}</div>`
          : sm('Leva poucos segundos') +
              '<form class="crewRequest">' +
              options('level', 'Do que você precisa?', [
                ['Visualizar', 'Ver arquivos e andamento'],
                ['Comentar', 'Ver, comentar e aprovar'],
                ['Editar', 'Enviar e alterar arquivos'],
              ]) +
              options('approver', 'A quem solicitar?', [
                ['Jon Reyes', 'Responsável pelo projeto · geralmente em até 2 h', face(2)],
                ['Administradores', 'Olivia ou Alex · geralmente em até 1 h', face(0) + face(1)],
              ]) +
              options('duration', 'Por quanto tempo?', [['1 dia'], ['1 semana'], ['Permanente']], 1) +
              '<label>Mensagem para quem aprova<textarea name="note" maxlength="500" placeholder="Opcional — preciso revisar as fotos até sexta-feira."></textarea></label><button type="submit">Enviar solicitação</button></form>',
        5,
        'crewPanel',
      );
      const mark = (i) => (i === role ? ' class="crewMine"' : '');
      const matrix = card(
        'papeis',
        'Quem pode fazer o quê?',
        sm('Sua função está destacada.') +
          `<div class="crewTable" tabindex="0"><table aria-label="Permissões por função"><thead><tr><th>Permissão</th>${roles.map((r, i) => `<th${mark(i)}>${r}${i === role ? ' · Você' : ''}</th>`).join('')}</tr></thead><tbody>${permissions.map(([label, min]) => `<tr><td>${label}</td>${roles.map((_, i) => `<td${mark(i)}>${i >= min ? '<span aria-label="Sim">✓</span>' : '<span aria-label="Não">—</span>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div><a href="${help}">Funções e permissões na ajuda →</a>`,
        7,
        'crewPanel',
      );
      const links = card(
        'alternativas',
        'Enquanto você espera',
        '<div class="crewLinks">' +
          shortcuts
            .map(
              ([symbol, title, hint, href]) =>
                `<a href="${href}"><span>${icon(symbol)}</span><div>${title}${sm(hint)}</div></a>`,
            )
            .join('') +
          '</div>',
      );
      const footer = `<div class="lostFooter"><code>ERR 403 · membro · req_${id} · ${email} · ${stamp}</code><span class="copyResult" role="status"></span>${b('Copiar', copy)}</div>`;
      return hero + form + matrix + links + (!only || only === 'restricao' ? footer : '');
    };
  }
  function missingPage(destinations) {
    const icons = L('grid|folder|calendar|comment|people|help');
    const descriptions = L(
      'Visão geral e relatórios|Grade de projetos|Ensaios e reuniões|Equipe e clientes|Pessoas e funções|Respostas e guias',
    );
    const offline = location.protocol === 'file:' || location.pathname.endsWith('.html');
    const prefix = location.pathname.split('/').pop().startsWith('nexus-') ? 'nexus-' : '';
    const href = ([, , route, file]) =>
      offline
        ? './' + prefix + file + '.html' + (route.includes('#') ? route.slice(route.indexOf('#')) : '')
        : route;
    const dashboard = href(destinations[0]);
    const request =
      'ERR 404 · req_' +
      crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8, '0') +
      ' · ' +
      new Date().toISOString().slice(0, 19).replace('T', ' ') +
      ' UTC';
    const normal = (t) =>
      t
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
    function filter(submitted = false) {
      const term = normal($('.lostSearch input').value);
      const results = [];
      destinations.forEach((place, i) => {
        const [key, name, , , , keywords] = place;
        const match = normal([name, place[4], keywords, descriptions[i]].join(' ')).includes(term);
        const node = $('#exemplo-' + key);
        if (node) node.hidden = !match;
        if (match) results.push(place);
      });
      const message = results.length
        ? results.length + (results.length === 1 ? ' atalho encontrado.' : ' atalhos encontrados.')
        : 'Nenhum atalho encontrado. Tente outro termo.';
      $('.lostResults').innerHTML =
        !submitted && !term
          ? ''
          : message +
            (only ? results.map((p) => ' <a href="' + href(p) + '">' + p[1] + '</a>').join('') : '');
    }
    root.oninput = (e) => {
      if (e.target.closest('.lostSearch')) filter();
    };
    root.onsubmit = (e) => {
      if (e.target.matches('.lostSearch')) {
        e.preventDefault();
        filter(true);
      }
    };
    function back() {
      const prev = document.referrer && new URL(document.referrer);
      if (
        prev &&
        prev.origin === location.origin &&
        prev.pathname.startsWith('/catalogo/') &&
        prev.href !== location.href &&
        history.length > 1
      )
        history.back();
      else location.assign(dashboard);
    }
    async function copy() {
      try {
        await navigator.clipboard.writeText(request);
        $('.copyResult').textContent = 'Copiado';
      } catch {
        modal('Copiar diagnóstico', field('diagnostic', 'Selecione e copie', request, 'text', 'readonly'));
        $('[name=diagnostic]').select();
      }
    }
    const report = () =>
      modal(
        'Relatar link quebrado',
        sm(request) +
          field('broken', 'Link com problema', location.pathname, 'text', 'required maxlength="400"') +
          '<label>O que aconteceu?' +
          area('reason', '', 'Descreva o problema') +
          '</label>' +
          sm('Demonstração local. Nenhum dado será enviado.'),
        () => done('Relato simulado. Nenhum dado foi enviado.'),
        'Simular envio',
      );
    return () => {
      const hero = card(
        'erro',
        'Página não encontrada',
        '<header><span>Avava · Página perdida</span><span>ERR 404</span></header><div class="lostGrid"><div><div class="big404">404</div><h1>Esta página saiu de cena</h1><p>O link pode estar desatualizado ou a página mudou de lugar. Busque um destino ou use um dos atalhos abaixo.</p>' +
          '<form class="lostSearch"><label>' +
          icon('search') +
          '<input type="search" aria-label="Buscar atalhos" placeholder="Buscar páginas, projetos ou pessoas"></label><button type="submit">Buscar</button></form><div class="lostResults" role="status"></div>' +
          '<div class="lostActions"><a href="' +
          dashboard +
          '">Ir para o painel</a>' +
          b('Voltar', back) +
          '</div></div>' +
          '<figure><div role="img" aria-label="Cadeira vazia sob a luz de um estúdio fotográfico"></div><figcaption><span>Fora do roteiro</span><span>ERR 404</span></figcaption></figure></div>',
        12,
        'lostHero',
      );
      const links = destinations
        .map((place, i) =>
          card(
            place[0],
            place[1],
            '<a href="' +
              href(place) +
              '"><span>' +
              icon(icons[i]) +
              '</span>' +
              place[1] +
              sm(descriptions[i]) +
              '</a>',
            2,
            'lostLink',
          ),
        )
        .join('');
      const footer =
        '<div class="lostFooter"><code>' +
        request +
        '</code><span class="copyResult" role="status"></span>' +
        b('Copiar', copy) +
        b('Relatar link quebrado', report, 'plain') +
        '</div>';
      return (
        hero + (only ? '' : '<h3>Destinos populares</h3>') + links + (!only || only === 'erro' ? footer : '')
      );
    };
  }
  function storyEditor({ contributors, stories, topics }) {
    const source = stories.find((s) => s.id === new URLSearchParams(location.search).get('artigo'));
    const projects = ['Nenhum', ...new Set(stories.map((s) => s.project))];
    const empty = () => ({
      title: '',
      intro: '',
      body: '',
      text: '',
      heading: false,
      category: 0,
      cover: '',
      alt: '',
      author: 0,
      co: [],
      tags: [],
      project: 0,
      slug: '',
      custom: false,
      mode: 0,
      schedule: '',
      seo: '',
      description: '',
    });
    let d = empty(),
      saved,
      notice = 'Rascunho',
      selection;
    if (source) {
      Object.assign(d, {
        title: source.title,
        intro: source.summary,
        body: source.body.map((p) => '<p>' + E(p) + '</p>').join(''),
        text: source.body.join(' '),
        category: source.topic,
        author: source.author,
        project: projects.indexOf(source.project),
        tags: [...source.tags],
        slug: source.id,
        custom: true,
        mode: source.status === 2 ? 1 : 0,
      });
      saved = structuredClone(d);
    }
    const slug = (t) =>
      t
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .slice(0, 90)
        .replace(/^-|-$/g, '');
    const words = () => {
      const n = d.text.trim().split(/\s+/).filter(Boolean).length;
      return (
        n + (n === 1 ? ' palavra' : ' palavras') + ' · ' + Math.max(1, Math.ceil(n / 200)) + ' min de leitura'
      );
    };
    const seo = () =>
      sm('avava.studio') +
      '<strong>' +
      E(d.seo || d.title || 'Título do artigo') +
      '</strong>' +
      sm(
        E(
          d.description ||
            d.intro ||
            d.text.slice(0, 160) ||
            'Uma breve descrição acompanha o link compartilhado.',
        ),
      );
    const checks = () => [
      ['Categoria escolhida', d.category],
      ['Título escrito', d.title.trim()],
      ['Resumo escrito', d.intro.trim()],
      ['Pelo menos um subtítulo', d.heading],
      ['Imagem de capa · opcional', d.cover],
      ...(d.cover ? [['Texto alternativo da capa', d.alt.trim()]] : []),
    ];
    const checklist = () =>
      checks()
        .map(
          ([label, ok]) =>
            '<div><b class="' + (ok ? 'checked' : '') + '">' + (ok ? '✓' : '') + '</b>' + label + '</div>',
        )
        .join('');
    function refresh() {
      notice = 'Rascunho';
      for (const [sel, value] of [
        ['.storyWords', words()],
        ['.seoSample', seo()],
        ['.steps', checklist()],
        ['.storyState', notice],
      ]) {
        const node = $(sel);
        if (node) node.innerHTML = value;
      }
      for (const name of ['title', 'seo', 'description'])
        if ($('#count-' + name)) $('#count-' + name).textContent = d[name].length;
    }
    function change(fn) {
      fn();
      notice = 'Rascunho';
      draw();
    }
    function capture() {
      const el = $('.storyBody');
      const copy = el.cloneNode(true);
      for (const node of copy.querySelectorAll('*')) {
        if (!/^(P|BR|DIV|H2|H3|UL|OL|LI|B|STRONG|EM|I|BLOCKQUOTE|A|IMG|SPAN)$/.test(node.tagName)) {
          node.replaceWith(node.textContent);
          continue;
        }
        const link = node.getAttribute('href'),
          src = node.getAttribute('src');
        for (const attr of [...node.attributes]) node.removeAttribute(attr.name);
        if (node.tagName === 'A' && /^https?:\/\//i.test(link)) node.setAttribute('href', link);
        if (node.tagName === 'IMG' && /^data:image\/(png|webp|jpeg);base64,/.test(src))
          node.setAttribute('src', src);
      }
      d.body = copy.innerHTML;
      d.text = el.innerText;
      d.heading = [...copy.querySelectorAll('h2,h3')].some((h) => h.textContent.trim());
      refresh();
    }
    function remember() {
      const sel = getSelection();
      if (sel.rangeCount && $('.storyBody')?.contains(sel.getRangeAt(0).commonAncestorContainer))
        selection = sel.getRangeAt(0).cloneRange();
    }
    function format(command, value) {
      const el = $('.storyBody');
      el.focus();
      if (selection && el.contains(selection.commonAncestorContainer)) {
        const sel = getSelection();
        sel.removeAllRanges();
        sel.addRange(selection);
      }
      document.execCommand(command, false, value);
      capture();
      remember();
    }
    async function uploadStory(file, inline = false) {
      if (!file) return;
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 2097152)
        return done('Escolha uma imagem PNG, JPEG ou WebP de até 2 MB.');
      const draft = d;
      try {
        const bitmap = await createImageBitmap(file);
        bitmap.close();
        const reader = new FileReader();
        reader.onload = () => {
          if (draft !== d) return;
          if (inline) format('insertImage', reader.result);
          else
            change(() => {
              d.cover = reader.result;
              d.alt = '';
            });
        };
        reader.readAsDataURL(file);
      } catch {
        done('Arquivo de imagem inválido.');
      }
    }
    root.onpaste = (e) => {
      if (e.target.closest('.storyBody')) {
        e.preventDefault();
        document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
      }
    };
    root.ondrop = (e) => {
      e.preventDefault();
      if (e.target.closest('.storyDrop')) uploadStory(e.dataTransfer.files[0]);
    };
    root.onmousedown = (e) => {
      if (e.target.closest('.storyBar')) {
        remember();
        if (e.target.closest('button')) e.preventDefault();
      }
    };
    root.oninput = ({ target: t }) => {
      if (t.closest('.storyBody')) return capture();
      if (!['title', 'intro', 'slug', 'seo', 'description', 'alt', 'schedule'].includes(t.name)) return;
      d[t.name] = t.value;
      if (t.name === 'slug') d.custom = !!d.slug;
      if (t.name === 'title' && !d.custom) {
        d.slug = slug(d.title);
        if ($('[name=slug]')) $('[name=slug]').value = d.slug;
      }
      refresh();
    };
    root.onchange = ({ target: t }) => {
      if (t.type === 'file') uploadStory(t.files[0], t.name === 'inlinePhoto');
      if (t.name === 'block') format('formatBlock', ['p', 'h2', 'h3'][+t.value]);
      if (['mode', 'author', 'project'].includes(t.name))
        change(() => {
          d[t.name] = +t.value;
          d.co = d.co.filter((i) => i !== d.author);
        });
    };
    function addTag(t) {
      const value = t.trim().replace(/^#+/, '').toLowerCase();
      if (value && !d.tags.includes(value)) change(() => d.tags.push(value));
      $('[name=tag]')?.focus();
    }
    root.onkeydown = (e) => {
      if (e.target.name === 'tag' && e.key === 'Enter') {
        e.preventDefault();
        addTag(e.target.value);
      }
    };
    const save = () => {
      saved = structuredClone(d);
      notice = 'Rascunho salvo';
      done('Rascunho salvo nesta página.');
    };
    function preview() {
      modal(
        d.title || 'Sem título',
        '<div class="storySample">' +
          (d.cover ? '<img src="' + d.cover + '" alt="' + E(d.alt) + '">' : '') +
          sm([d.author, ...d.co].map((i) => contributors[i][0]).join(', ') + ' · ' + words()) +
          '<p>' +
          E(d.intro) +
          '</p>' +
          d.body +
          sm(d.tags.map((t) => '#' + E(t)).join(' ')) +
          '</div>',
      );
    }
    function publish(schedule) {
      if (schedule && (!d.schedule || !(Date.parse(d.schedule) > Date.now()))) {
        d.mode = 1;
        done('Escolha uma data e hora futuras.');
        $('[name=schedule]')?.focus();
        return;
      }
      const missing = checks()
        .filter(([, ok], i) => !ok && i !== 4)
        .map(([name]) => name);
      if (!d.text.trim()) missing.push('Texto do artigo');
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(d.slug)) missing.push('URL válida');
      if (missing.length)
        return modal(
          'Antes de publicar',
          '<ul>' + missing.map((t) => '<li>' + t + '</li>').join('') + '</ul>',
        );
      modal(
        schedule ? 'Agendar publicação?' : 'Publicar agora?',
        E(d.title) +
          (schedule ? sm(new Date(d.schedule).toLocaleString('pt-BR')) : '') +
          sm('Simulação local. Nada será enviado ao Diário.'),
        () => {
          d.mode = schedule ? 1 : 2;
          notice = schedule ? 'Agendado · simulação' : 'Publicado · simulação';
          done(notice);
        },
        'Confirmar',
      );
    }
    const counter = (k, max) =>
      '<span class="storyCount"><span id="count-' + k + '">' + d[k].length + '</span> / ' + max + '</span>';
    const multiline = (k, title, hint, max) =>
      '<label>' +
      (max ? counter(k, max) : '') +
      title +
      '<textarea name="' +
      k +
      '" placeholder="' +
      hint +
      '" maxlength="' +
      (max || 300) +
      '">' +
      E(d[k]) +
      '</textarea></label>';
    const picker = (k) =>
      '<input hidden type="file" name="' + k + '" accept="image/png,image/jpeg,image/webp">';
    function toolbar() {
      return (
        '<div class="storyBar">' +
        select('block', L('Normal|Subtítulo|Título menor')) +
        b('<b>B</b>', () => format('bold'), '', 'Negrito') +
        b('<i>I</i>', () => format('italic'), '', 'Itálico') +
        b(
          icon('clip'),
          () =>
            modal(
              'Inserir link',
              field('address', 'Endereço', '', 'url', 'required pattern="https?://.+"'),
              (v) => {
                if (selection && !selection.collapsed) format('createLink', v.address);
                else format('insertHTML', '<a href="' + E(v.address) + '">' + E(v.address) + '</a>');
              },
              'Inserir',
            ),
          '',
          'Inserir link',
        ) +
        b('❞', () => format('formatBlock', 'blockquote'), '', 'Citação') +
        b('1☰', () => format('insertOrderedList'), '', 'Lista numerada') +
        b('•☰', () => format('insertUnorderedList'), '', 'Lista com marcadores') +
        picker('inlinePhoto') +
        b(icon('image'), () => $('[name=inlinePhoto]').click(), '', 'Inserir imagem') +
        b(
          'Tₓ',
          () => {
            format('removeFormat');
            format('formatBlock', 'p');
          },
          '',
          'Limpar formatação',
        ) +
        '</div>'
      );
    }
    return () => {
      selection = null;
      const header = only
        ? ''
        : '<header><h1>Escrever publicação</h1><div><span class="storyState">' +
          notice +
          '</span> <span class="storyWords">' +
          words() +
          '</span></div><div class="tools"><a href="/catalogo/paginas/area-pessoal/lista-de-artigos">← Diário</a>' +
          b('Prévia', preview) +
          b(icon('calendar') + ' Agendar…', () => {
            change(() => (d.mode = 1));
            $('[name=schedule]').focus();
          }) +
          b(d.mode === 1 ? 'Agendar' : 'Publicar', () => publish(d.mode === 1), 'active') +
          '</div></header>';
      const editor = card(
        'editor',
        'Escrever publicação',
        picker('cover') +
          b(
            d.cover
              ? '<img src="' + d.cover + '" alt="' + E(d.alt) + '">'
              : icon('image') +
                  'Arraste uma foto de capa ou clique para escolher' +
                  sm('2176 × 518 · JPG, PNG ou WebP até 2 MB'),
            () => $('[name=cover]').click(),
            'storyDrop',
            'Escolher capa',
          ) +
          (d.cover
            ? field('alt', 'Texto alternativo da capa', d.alt) +
              b('Remover capa', () => change(() => (d.cover = '')))
            : '') +
          '<div>' +
          sm('Categoria') +
          '<div class="storyChips">' +
          topics
            .slice(1)
            .map((t, i) =>
              b(t, () => change(() => (d.category = i + 1)), d.category === i + 1 ? 'active' : ''),
            )
            .join('') +
          '</div></div>' +
          field(
            'title',
            counter('title', 90) + 'Título',
            d.title,
            'text',
            'maxlength="90" placeholder="Dê um título ao artigo"',
          ) +
          multiline('intro', 'Resumo', 'Apresente o artigo em uma frase') +
          '<div>' +
          sm('Texto') +
          toolbar() +
          '<div class="storyBody" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Texto do artigo">' +
          d.body +
          '</div></div>' +
          '<div class="storyFoot">' +
          b(
            'Descartar rascunho',
            () =>
              modal(
                'Descartar rascunho?',
                'O conteúdo atual e a cópia salva serão removidos desta página.',
                () => {
                  saved = null;
                  change(() => (d = empty()));
                },
                'Descartar',
              ),
            'warn',
          ) +
          (saved ? b('Restaurar rascunho', () => change(() => (d = structuredClone(saved)))) : '') +
          b('Salvar rascunho', save) +
          '</div>',
        12,
        'storyMain',
      );
      const publishing = card(
        'publicar',
        'Publicação',
        '<div class="personalChoices">' +
          ['Rascunho', 'Agendar', 'Publicar agora']
            .map(
              (t, i) =>
                '<label><input type="radio" name="mode" value="' +
                i +
                '" ' +
                (i === d.mode ? 'checked' : '') +
                '><span>' +
                t +
                sm(
                  [
                    'Somente a equipe pode ver',
                    'Disponível no horário escolhido',
                    'Visível no Diário imediatamente',
                  ][i],
                ) +
                '</span></label>',
            )
            .join('') +
          '</div>' +
          (d.mode === 1 ? field('schedule', 'Data e hora', d.schedule, 'datetime-local') : '') +
          '<label>URL<span class="slugField"><span>/diario/</span><input name="slug" maxlength="90" placeholder="sem-titulo" value="' +
          E(d.slug) +
          '"></span></label>',
      );
      const authors = card(
        'autoria',
        'Autoria',
        '<label>Autor' +
          select(
            'author',
            contributors.map((c) => c[0]),
            d.author,
          ) +
          '</label>' +
          sm('Coautores · ' + (d.co.length || 'nenhum')) +
          '<div class="storyChips">' +
          contributors
            .map(([name, , img], i) =>
              i === d.author
                ? ''
                : b(
                    face(img) + name.split(' ')[0],
                    () =>
                      change(() => (d.co = d.co.includes(i) ? d.co.filter((k) => k !== i) : [...d.co, i])),
                    d.co.includes(i) ? 'active' : '',
                  ),
            )
            .join('') +
          '</div>',
      );
      const tags = card(
        'etiquetas',
        'Etiquetas',
        '<input name="tag" maxlength="40" aria-label="Nova etiqueta" placeholder="Digite e pressione Enter"><div class="storyChips">' +
          d.tags
            .map((t) => b(E(t) + ' ×', () => change(() => (d.tags = d.tags.filter((x) => x !== t)))))
            .join('') +
          '</div>' +
          sm('Sugestões') +
          '<div class="storyChips">' +
          L('ensaio|processo|clientes|fluxo|estudio')
            .filter((t) => !d.tags.includes(t))
            .map((t) => b('＋ ' + t, () => addTag(t)))
            .join('') +
          '</div>',
      );
      const project = card('projeto', 'Projeto relacionado', select('project', projects, d.project));
      const searchPanel = card(
        'busca',
        'SEO e compartilhamento',
        field(
          'seo',
          counter('seo', 60) + 'Título da busca',
          d.seo,
          'text',
          'maxlength="60" placeholder="Título da busca"',
        ) +
          multiline('description', 'Descrição da busca', 'Descrição da busca', 160) +
          '<div class="seoSample">' +
          seo() +
          '</div>',
      );
      const ready = card(
        'prontidao',
        'Tudo pronto para publicar?',
        '<div class="steps">' + checklist() + '</div>',
      );
      const side = publishing + authors + tags + project + searchPanel + ready;
      return only ? editor + side : header + editor + '<div class="summaryStack">' + side + '</div>';
    };
  }
  function journal({ contributors, stories, topics }) {
    const base = '/catalogo/paginas/area-pessoal/',
      storage = 'nexus-ui-article-bookmarks';
    let saved = new Set(),
      status = 0,
      topic = 0,
      author = -1,
      tag = '',
      sort = 0,
      limit = 7,
      sent = false;
    try {
      saved = new Set(JSON.parse(sessionStorage.getItem(storage) || '[]'));
    } catch {}
    const published = stories.filter((s) => !s.status);
    const views = (s) =>
      (s.views >= 1000 ? (s.views / 1000).toLocaleString('pt-BR') + ' mil' : s.views) + ' visualizações';
    const url = (s) => base + (s.status ? 'editar-artigo' : 'artigo') + '?artigo=' + s.id;
    const link = (s, t = s.title) => '<a href="' + url(s) + '">' + t + '</a>';
    const art = (s) =>
      '<div class="storyArt art' + s.index + '"><i></i><span>' + topics[s.topic] + '</span></div>';
    const byline = (s) =>
      face(contributors[s.author][2]) +
      grow(contributors[s.author][0] + ' · ' + s.date + ' · ' + s.minutes + ' min');
    function bookmark(s) {
      const on = saved.has(s.id);
      return b(
        icon(on ? 'check' : 'bookmark'),
        () => {
          if (on) saved.delete(s.id);
          else saved.add(s.id);
          try {
            sessionStorage.setItem(storage, JSON.stringify([...saved]));
          } catch {}
          draw();
        },
        'round ' + (on ? 'active' : ''),
        (on ? 'Remover dos salvos: ' : 'Salvar: ') + s.title,
      );
    }
    function article(s) {
      const key = 'artigo-' + s.index;
      const html =
        '<a class="storyLink" href="' +
        url(s) +
        '">' +
        art(s) +
        '<div>' +
        s.title +
        '</div></a>' +
        (s.index === 1 ? '<p>' + s.summary + '</p>' : '') +
        '<div class="storyMeta">' +
        byline(s) +
        (s.status ? link(s, 'Editar') : views(s) + bookmark(s)) +
        '</div>';
      return s.index <= 7
        ? card(key, s.title, html, 12, 'storyTile ' + (s.index === 1 ? 'leadStory' : ''))
        : '<div class="storyTile">' + html + '</div>';
    }
    function reset() {
      query = '';
      tag = '';
      topic = 0;
      author = -1;
      limit = 7;
    }
    function apply(fn, scroll = false) {
      fn();
      limit = 7;
      draw();
      if (scroll) $('.storyTools')?.scrollIntoView({ block: 'start' });
    }
    root.onchange = (e) => {
      if (e.target.name === 'sortStory') apply(() => (sort = +e.target.value));
    };
    root.oninput = (e) => {
      if (e.target.type === 'search') apply(() => (query = e.target.value));
    };
    const chip = (t, on, fn) => b(t, () => apply(fn), on ? 'active' : '');
    return () => {
      const cover = stories[0],
        header =
          '<header><h1>Diário</h1>' +
          sm('Nº 07 · Histórias do estúdio') +
          '<div class="tools">' +
          b(
            '9 publicados',
            () =>
              apply(() => {
                reset();
                status = 0;
              }),
            'pubCount',
          ) +
          b(
            '2 rascunhos',
            () =>
              apply(() => {
                reset();
                status = 1;
              }, true),
            'draftCount',
          ) +
          '<a class="newPost" href="' +
          base +
          'editar-artigo">＋ Escrever artigo</a></div></header>';
      const hero = card(
        'destaque',
        cover.title,
        '<div class="heroCopy"><strong>Matéria de capa · Estudos de caso</strong>' +
          link(cover) +
          '<p>' +
          cover.summary +
          '</p><div class="storyMeta">' +
          face(2) +
          '<div>Jon Reyes' +
          sm('15 out. · 8 min · ' + views(cover)) +
          '</div>' +
          link(cover, 'Ler matéria　→') +
          '</div></div>',
        12,
        'storyHero',
      );
      const pool = stories.filter(
        (s) =>
          s.status === status && (!status && s.index === 0 ? !!(query || topic || tag || author >= 0) : true),
      );
      const list = pool.filter(
        (s) =>
          (!topic || topic === s.topic) &&
          (!tag || s.tags.includes(tag)) &&
          (author < 0 || s.author === author) &&
          matches([s.title, s.summary, contributors[s.author][0], ...s.tags].join(' ')),
      );
      if (sort === 1) list.sort((a, b) => b.views - a.views);
      if (sort === 2) list.sort((a, b) => a.minutes - b.minutes);
      if (sort === 3) list.sort((a, b) => a.title.localeCompare(b.title, 'pt'));
      const controls =
        '<div class="storyTools"><div>' +
        topics
          .map((t, i) =>
            chip(t + ' ' + pool.filter((s) => !i || s.topic === i).length, i === topic, () => (topic = i)),
          )
          .join('') +
        '</div><div><div class="storyTabs">' +
        L('Publicados 9|Rascunhos 2|Agendados 1')
          .map((t, i) =>
            chip(t, i === status, () => {
              reset();
              status = i;
            }),
          )
          .join('') +
        '</div><label>Ordenar por ' +
        select('sortStory', L('Recentes|Mais lidos|Menor tempo|Título'), sort) +
        '</label></div><div><div class="storySearch">' +
        icon('search') +
        search('Buscar artigos') +
        '</div><small role="status">' +
        list.length +
        (list.length === 1 ? ' artigo' : ' artigos') +
        '</small></div>' +
        (author >= 0 || tag || query || topic
          ? '<div>' +
            (author >= 0 ? contributors[author][0] : '') +
            (tag ? ' #' + tag : '') +
            b('Limpar filtros', () => apply(reset)) +
            '</div>'
          : '') +
        '</div>';
      const popular = card(
        'populares',
        'Mais lidos do mês',
        published
          .slice()
          .sort((a, b) => b.views - a.views)
          .slice(0, 5)
          .map(
            (s, i) =>
              '<div class="accountLine"><em>' + (i + 1) + '</em>' + grow(link(s) + sm(views(s))) + '</div>',
          )
          .join(''),
      );
      const people = card(
        'autores',
        'Autores ' + sm('Selecione para ver os artigos'),
        contributors
          .map(([name, job, img], i) =>
            b(
              face(img) + grow(name + sm(job)) + sm(published.filter((s) => s.author === i).length + ' art.'),
              () =>
                apply(() => {
                  const clear = author === i;
                  reset();
                  status = 0;
                  author = clear ? -1 : i;
                }, true),
              'accountLine ' + (author === i ? 'chosen' : ''),
              name,
            ),
          )
          .join(''),
      );
      const newsletter = card(
        'edicao',
        '<small>Newsletter · Notas do estúdio</small>' + (sent ? 'Envio simulado' : 'Edição nº 19 pronta'),
        sm('1.284 assinantes · 48% de abertura na última edição') +
          published
            .slice(0, 3)
            .map((s) => '<div class="accountLine">' + link(s) + '</div>')
            .join('') +
          (sent
            ? sm('Nenhum e-mail foi enviado.')
            : b(
                'Enviar próxima edição',
                () =>
                  modal(
                    'Enviar edição nº 19?',
                    'Simulação local, sem envio de e-mails.',
                    () => {
                      sent = true;
                      draw();
                    },
                    'Simular envio',
                  ),
                'active',
              )),
      );
      const tags = card(
        'etiquetas',
        'Etiquetas',
        '<div class="storyTags">' +
          [...new Set(published.flatMap((s) => s.tags))]
            .map((t) =>
              b(
                '#' + t,
                () =>
                  apply(() => {
                    const clear = t === tag;
                    reset();
                    status = 0;
                    tag = clear ? '' : t;
                  }, true),
                t === tag ? 'active' : '',
              ),
            )
            .join('') +
          '</div>',
      );
      const side = popular + people + newsletter + tags;
      if (only) return hero + published.slice(1, 8).map(article).join('') + side;
      return (
        header +
        hero +
        '<div class="storyColumn">' +
        controls +
        '<div class="storyGrid">' +
        (list.slice(0, limit).map(article).join('') || '<p>Nenhum artigo encontrado.</p>') +
        '</div>' +
        (list.length > limit
          ? b(
              'Carregar mais · ' + (list.length - limit),
              () => {
                limit += 7;
                draw();
              },
              'moreStories',
            )
          : '') +
        '</div><div class="summaryStack">' +
        side +
        '</div>'
      );
    };
  }
  function personalSecurity() {
    let changed = false,
      two = false,
      backup = false,
      phone = '',
      email = 'o.lane@example.com';
    const keys = ['MacBook Pro · Touch ID'],
      alerts = [true, true, false];
    const devices = ['Chrome · macOS', 'Safari · iPhone 15', 'Firefox · Windows'];
    let sessions = [0, 1, 2];
    const checks = L(
      '12 ou mais caracteres|Maiúsculas e minúsculas|Um número ou símbolo|Diferente do nome e do e-mail|Evite senhas comuns',
    );
    const criteria = (v) => [
      v.length >= 12,
      /\p{Ll}/u.test(v) && /\p{Lu}/u.test(v),
      /[\p{N}\p{P}\p{S}]/u.test(v),
      !!v && !/olivia|lane|avava/i.test(v),
      !!v && !/password|senha|123456|qwerty|abc123/i.test(v),
    ];
    const steps = (labels, flags) =>
      '<div class="steps">' +
      labels
        .map(
          (t, i) =>
            '<div><b class="' +
            (flags[i] ? 'checked' : '') +
            '">' +
            (flags[i] ? '✓' : '') +
            '</b>' +
            t +
            '</div>',
        )
        .join('') +
      '</div>';
    const meter = (v) => {
      const flags = criteria(v),
        n = flags.filter(Boolean).length;
      return (
        '<div class="track"><i style="width:' +
        n * 20 +
        '%;background:' +
        (n === 5 ? '#52cf95' : '#f5b45c') +
        '"></i></div>' +
        sm(!v ? 'Digite uma senha' : n === 5 ? 'Forte' : n + ' de 5 requisitos') +
        steps(checks, flags)
      );
    };
    root.oninput = ({ target }) => {
      if (target.name === 'fresh') $('.pwMeter').innerHTML = meter(target.value);
      if ($('.pwError')) $('.pwError').textContent = '';
    };
    root.onchange = ({ target }) => {
      if (target.name === 'notice') alerts[+target.value] = target.checked;
    };
    let receipt = '';
    const update = () => {
      const val = (k) => $('[name=' + k + ']').value;
      const v = val('fresh');
      const error =
        val('current') !== 'demo-atual'
          ? 'Use a senha atual de demonstração.'
          : !criteria(v).every(Boolean)
            ? 'Confira os requisitos da nova senha.'
            : v !== val('repeat')
              ? 'As senhas não coincidem.'
              : '';
      if (error) {
        $('.pwError').textContent = error;
        return;
      }
      if (view === 48) {
        receipt =
          ($('[name=logout]').checked ? 'Outras sessões encerradas. ' : 'Outras sessões mantidas. ') +
          ($('[name=emailNotice]').checked
            ? 'Confirmação por e-mail simulada.'
            : 'Sem confirmação por e-mail.');
      }
      changed = true;
      done('Senha atualizada na demonstração');
    };
    root.onkeydown = (e) => {
      if (e.key === 'Enter' && e.target.closest('.pwGrid')) {
        e.preventDefault();
        update();
      }
    };
    if (view === 48) {
      const security = '/catalogo/paginas/area-pessoal/seguranca';

      const reveal = (name, label) =>
        b(
          icon('eye'),
          () => {
            const input = $('[name=' + name + ']');
            input.type = input.type === 'password' ? 'text' : 'password';
            input
              .closest('.pwEntry')
              .querySelector('button')
              .setAttribute('aria-label', (input.type === 'text' ? 'Ocultar ' : 'Mostrar ') + label);
          },
          '',
          'Mostrar ' + label,
        );
      const generate = () => {
        const input = $('[name=fresh]');
        const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*';
        do {
          input.value = Array.from(
            crypto.getRandomValues(new Uint8Array(18)),
            (n) => alphabet[n % alphabet.length],
          ).join('');
        } while (!criteria(input.value).every(Boolean));
        $('[name=repeat]').value = '';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.focus();
      };
      const heading = (n, t) => '<h3><span>' + n + '</span>' + t + '</h3>';
      const option = (name, title, detail) =>
        '<label class="securitySwitch"><input type="checkbox" role="switch" name="' +
        name +
        '" checked><span>' +
        title +
        sm(detail) +
        '</span></label>';
      root.onsubmit = (e) => {
        if (!e.target.matches('.changeForm')) return;
        e.preventDefault();
        update();
      };
      root.onkeydown = null;
      return () => {
        const header = only
          ? ''
          : '<header><h1>Alterar senha</h1>' +
            sm('Sessão de Olivia Lane · olivia@avava.studio') +
            '<div class="tools"><a href="' +
            security +
            '">' +
            icon('shield') +
            ' Configurações de segurança</a></div></header>';
        const days = changed ? 90 : 3;
        const expiration = card(
          'vencimento',
          'Validade da senha',
          '<div class="expiryTop"><span>' +
            icon('clock') +
            '</span><b>Restam ' +
            days +
            ' dias</b></div><div class="expires">Expira em ' +
            days +
            ' dias</div>Alterada ' +
            (changed ? 'agora' : 'há 87 dias') +
            ' · o estúdio exige a troca a cada 90 dias.<div class="track"><i style="width:' +
            ((90 - days) / 90) * 100 +
            '%"></i></div>',
          12,
          'expiry',
        );
        const tips = card(
          'boas-praticas',
          'Como escolher uma boa senha',
          L(
            'Use uma frase de quatro ou mais palavras. É mais fácil de lembrar e difícil de adivinhar.|Não reutilize a senha em outros sites.|Guarde a senha em um gerenciador de senhas.',
          )
            .map((t, i) => '<div class="accountLine"><span>' + (i + 1) + '</span>' + grow(t) + '</div>')
            .join('') +
            '<a class="keyShortcut" href="' +
            security +
            '#exemplo-chaves">' +
            icon('key') +
            ' Usar uma chave de acesso</a>',
          12,
          'pwTips',
        );
        const form = card(
          'atualizar',
          '<span class="pwLabel">Segurança</span>Altere sua senha',
          '<form class="changeForm" autocomplete="off">' +
            (changed
              ? '<p class="pwSuccess" role="status">Senha atualizada na demonstração. ' + receipt + '</p>'
              : '') +
            heading(1, 'Confirme sua identidade') +
            '<div class="pwEntry">' +
            field(
              'current',
              'Senha atual · demonstração',
              '',
              'password',
              'autocomplete="off" placeholder="Use demo-atual"',
            ) +
            reveal('current', 'senha atual') +
            '</div>' +
            sm(
              'Esqueceu? ' +
                b(
                  'Receber link de redefinição',
                  () =>
                    modal(
                      'Redefinir senha',
                      'Simular o envio de um link para olivia@avava.studio?',
                      () => {
                        $('.resetResult').textContent = 'Envio simulado. Nenhum e-mail foi enviado.';
                      },
                      'Simular envio',
                    ),
                  'plain',
                ) +
                ' <span class="resetResult" role="status"></span>',
            ) +
            heading(2, 'Escolha uma nova senha') +
            '<div class="pwEntry">' +
            field(
              'fresh',
              'Nova senha',
              '',
              'password',
              'autocomplete="off" placeholder="Use apenas dados fictícios"',
            ) +
            reveal('fresh', 'nova senha') +
            b(icon('star') + ' Gerar', generate) +
            '</div><div class="pwMeter" aria-live="polite">' +
            meter('') +
            '</div>' +
            heading(3, 'Digite a senha novamente') +
            field('repeat', 'Repita a nova senha', '', 'password', 'autocomplete="off"') +
            '<div class="pwOptions">' +
            option(
              'logout',
              'Encerrar sessões em outros dispositivos',
              'Safari no iPhone 15 e Firefox no Windows.',
            ) +
            option(
              'emailNotice',
              'Receber confirmação por e-mail',
              'Envio simulado para olivia@avava.studio.',
            ) +
            '</div><div class="pwError" role="alert"></div><div class="pwSubmit">' +
            b('Cancelar', () => done('Alterações descartadas')) +
            '<button type="submit" class="active">Atualizar senha</button></div></form>',
          12,
          'pwEditor',
        );
        return (
          header +
          (only
            ? expiration + tips + form
            : '<div class="fieldsStack">' + expiration + tips + '</div>' + form)
        );
      };
    }
    const ask = (title, action) =>
      modal(
        title,
        'Ação local de demonstração.',
        () => {
          action();
          done('Demonstração atualizada');
        },
        'Confirmar',
      );
    const line = (k, title, desc, button) =>
      '<div class="accountLine"><span class="disc">' +
      icon(k) +
      '</span>' +
      grow(title + sm(desc)) +
      button +
      '</div>';
    const pill = (t, c = '') => '<span class="securityPill ' + c + '">' + t + '</span>';
    const setup = () =>
      ask(two ? 'Desativar 2FA?' : 'Ativar 2FA com o aplicativo de demonstração?', () => {
        two = !two;
        backup = false;
      });
    const recovery = (mobile) =>
      modal(
        mobile ? 'Telefone de recuperação' : 'E-mail de recuperação',
        select(
          'choice',
          mobile ? ['+49 •••• 1201', '+49 •••• 1840'] : ['o.lane@example.com', 'olivia@example.org'],
        ) + sm('Escolha um contato fictício para confirmar.'),
        (v) => {
          if (mobile) phone = ['+49 •••• 1201', '+49 •••• 1840'][v.choice];
          else email = ['o.lane@example.com', 'olivia@example.org'][v.choice];
          done('Contato confirmado na demonstração');
        },
        'Confirmar',
      );
    const history = [
      [0, 'Berlim · senha e chave', 'Hoje 09:12'],
      [1, 'Berlim · Face ID', 'Hoje 07:58'],
      [2, 'Lisboa · senha', '16 out. 22:41'],
      [2, 'Lisboa · senha incorreta', '16 out. 22:39', true],
      [2, 'Lisboa · senha incorreta', '16 out. 22:38', true],
      [0, 'Berlim · senha e chave', '15 out. 08:50'],
    ];
    return () => {
      const risk = sessions.includes(2);
      const flags = [two, backup, keys.length > 0, !!phone, !risk],
        score = flags.filter(Boolean).length;
      const password = card(
        'senha',
        '<a class="end" href="/catalogo/paginas/area-pessoal/alterar-senha">Página completa →</a>Senha' +
          sm(changed ? 'Alterada agora · demonstração' : 'Alterada há 87 dias · 23 jul.'),
        '<div class="pwGrid">' +
          field(
            'current',
            'Senha atual · use demo-atual',
            '',
            'password',
            'autocomplete="off" placeholder="Use apenas dados fictícios"',
          ) +
          '<div><div class="pwEntry">' +
          field('fresh', 'Nova senha', '', 'password', 'autocomplete="new-password"') +
          b(
            icon('eye'),
            () => {
              const input = $('[name=fresh]');
              input.type = input.type === 'password' ? 'text' : 'password';
              $('.pwEntry button').setAttribute(
                'aria-label',
                input.type === 'text' ? 'Ocultar senha' : 'Mostrar senha',
              );
            },
            '',
            'Mostrar senha',
          ) +
          '</div><div class="pwMeter">' +
          meter('') +
          '</div></div>' +
          field('repeat', 'Repetir nova senha', '', 'password', 'autocomplete="new-password"') +
          '</div><div class="pwSubmit"><span class="pwError" role="alert"></span>' +
          b('Atualizar senha', update, 'active') +
          '</div>',
      );
      const second = card(
        'segundo-fator',
        '<span class="end">' +
          pill(two ? 'Ativada' : 'Desativada', two ? 'ok' : 'error') +
          '</span>Autenticação em dois fatores' +
          sm('Um código do celular após a senha'),
        two
          ? row(
              backup
                ? 'Códigos de reserva salvos'
                : b(
                    'Salvar códigos de reserva',
                    () => {
                      backup = true;
                      download(
                        'codigos-demo.txt',
                        'Apenas demonstração · sem validade real\nDEMO-0001\nDEMO-0002',
                      );
                      done('Códigos fictícios salvos');
                    },
                    'active',
                  ),
              b('Desativar 2FA', setup),
            )
          : '<div class="pwWarning">⚠　Só a senha protege os arquivos dos clientes. Ativar a 2FA leva cerca de um minuto.</div>' +
              b(icon('mobile') + 'Configurar 2FA', setup, 'active'),
      );
      const passkeys = card(
        'chaves',
        'Chaves de acesso' + sm('Touch ID, Face ID ou chave de segurança, sem senha'),
        keys
          .map((k, i) =>
            line(
              'key',
              E(k),
              k === 'MacBook Pro · Touch ID' ? 'Adicionada em mar. 2026 · usada hoje' : 'Adicionada agora',
              b(
                '···',
                () =>
                  modal(
                    'Gerenciar chave',
                    field('keyLabel', 'Nome', k, 'text', 'required maxlength="50"'),
                    (v) => {
                      keys[i] = v.keyLabel.trim() || k;
                      done('Chave renomeada');
                    },
                    'Salvar',
                    b('Remover', () => ask('Remover chave?', () => keys.splice(i, 1))),
                  ),
                '',
                'Gerenciar ' + k,
              ),
            ),
          )
          .join('') +
          b('＋ Adicionar chave', () =>
            modal(
              'Adicionar chave de demonstração',
              field('keyLabel', 'Nome', 'iPhone · Face ID', 'text', 'required maxlength="50"'),
              (v) => {
                keys.push(v.keyLabel.trim() || 'Chave de teste');
                done('Chave de demonstração adicionada');
              },
              'Adicionar',
            ),
          ),
      );
      const contacts = card(
        'recuperacao',
        'Recuperação' + sm('Como recuperar o acesso se perder o celular'),
        line(
          'envelope',
          email,
          'E-mail de recuperação · verificado',
          b('Alterar', () => recovery(false)),
        ) +
          line(
            'phone',
            phone || 'Não cadastrado',
            'Telefone de recuperação · ' + (phone ? 'confirmado' : 'pendente'),
            b(
              phone ? 'Alterar' : 'Adicionar',
              () => recovery(true),
              phone ? '' : 'active',
              'Configurar telefone',
            ),
          ),
      );
      const sessionCard = card(
        'sessoes',
        (sessions.length > 1
          ? '<span class="end">' +
            b('Encerrar outras sessões', () => ask('Encerrar as outras sessões?', () => (sessions = [0]))) +
            '</span>'
          : '') +
          'Sessões ativas' +
          sm(
            sessions.length +
              (sessions.length === 1 ? ' dispositivo' : ' dispositivos') +
              (risk ? ' · 1 novo local' : ''),
          ),
        sessions
          .map((i) =>
            line(
              i === 1 ? 'mobile' : 'screen',
              devices[i] +
                (i === 0 ? pill('Este dispositivo', 'ok') : i === 2 ? pill('Novo local', 'warning') : ''),
              ['Berlim · ativo agora', 'Berlim · há 2 h', 'Lisboa · há 2 dias'][i] +
                (i === 2
                  ? b(
                      'Não fui eu · proteger conta',
                      () =>
                        ask(
                          'Sinalizar e encerrar esta sessão?',
                          () => (sessions = sessions.filter((x) => x !== 2)),
                        ),
                      'plain error',
                    )
                  : ''),
              i
                ? b(
                    'Encerrar',
                    () => ask('Encerrar sessão?', () => (sessions = sessions.filter((x) => x !== i))),
                    i === 2 ? 'error' : '',
                    'Encerrar ' + devices[i],
                  )
                : '',
            ),
          )
          .join(''),
      );
      const check = card(
        'alerta',
        '<div class="strengthRing" style="--score:' +
          score * 20 +
          '%"><b>' +
          score +
          '/5</b></div><span class="checkLabel">Verificação de segurança</span>' +
          (score < 3 ? 'Em risco' : score < 5 ? 'Atenção' : 'Tudo certo') +
          sm(
            score === 5
              ? 'Verificação completa'
              : 5 - score + (score === 4 ? ' etapa restante' : ' etapas restantes'),
          ),
        steps(
          L(
            'Ativar a autenticação em dois fatores|Salvar códigos de reserva|Adicionar uma chave de acesso|Confirmar telefone de recuperação|Revisar sessões desconhecidas',
          ),
          flags,
        ),
      );
      const recent = card(
        'entradas',
        '<span class="end">' + pill('2 falhas', 'error') + '</span>Acessos recentes',
        '<div class="loginLog"><table><thead><tr><th>Dispositivo</th><th>Quando</th></tr></thead><tbody>' +
          history
            .map(
              ([i, t, date, fail]) =>
                '<tr><td>' +
                devices[i] +
                sm(fail ? '<span class="error">' + t + '</span>' : t) +
                '</td><td>' +
                date +
                '</td></tr>',
            )
            .join('') +
          '</tbody></table></div>',
      );
      const notices = card(
        'avisos',
        'Enviar e-mail quando…',
        L('Houver acesso em novo dispositivo|A senha ou a 2FA mudar|Uma chave de acesso for adicionada')
          .map(
            (t, i) =>
              '<label class="personalToggle"><input type="checkbox" role="switch" name="notice" value="' +
              i +
              '" ' +
              (alerts[i] ? 'checked' : '') +
              '>' +
              t +
              '</label>',
          )
          .join(''),
      );
      return (
        personalHeader(1, 'Segurança', 'Olivia Lane', 'olivia@avava.studio') +
        (only
          ? password + second + passkeys + contacts + sessionCard + check + recent + notices
          : '<div class="fieldsStack">' +
            password +
            second +
            '<div class="keyPair">' +
            passkeys +
            contacts +
            '</div>' +
            sessionCard +
            '</div><div class="summaryStack">' +
            check +
            recent +
            notices +
            '</div>')
      );
    };
  }
  function updateProfile(d, image) {
    const steps = L('Foto e capa|Sobre você|Competências|Destaque|Disponibilidade|Concluir'),
      skills = [...d.skills, ...L('Elenco|Locações|Contratos|Agendamento')],
      days = L('Seg|Ter|Qua|Qui|Sex|Sáb|Dom'),
      works = [
        ['Campanha de primavera', 'Nordic Thread', 0],
        ['Site v2', 'Kaya Ceramics', 1],
        ['Lookbook de parkas', 'Fjord Outdoor', 2],
        ['Renovação da marca', 'Lumen Coffee', 5],
      ];
    Object.assign(d, {
      city: 'Berlim',
      open: true,
      work: 0,
      days: days.slice(0, 5),
      from: '09:00',
      to: '18:00',
    });
    let step = 0,
      published = false;
    const schedule = () =>
      days.filter((day) => d.days.includes(day)).join(' ') + ' · ' + d.from + '–' + d.to + ' · ' + E(d.city);
    const details = (full = false) =>
      '<div class="wizLabel">Avava · Pessoas</div><div class="personalName">' +
      E(d.fullName) +
      '</div>' +
      sm(E(d.job + ' · ' + d.city).toUpperCase()) +
      '<p>' +
      E(d.bio) +
      '</p><span class="secBadge ' +
      (d.open ? 'complete' : '') +
      '">' +
      (d.open ? '● Disponível para novos projetos' : 'Indisponível para novos projetos') +
      '</span><div class="personalTags">' +
      d.skills
        .slice(0, full ? 5 : 2)
        .map((t) => '<span>' + t + '</span>')
        .join('') +
      '</div>' +
      sm(icon('star') + ' Destaque · ' + works[d.work][0]) +
      sm(icon('clock') + ' ' + schedule());
    function refresh() {
      published = false;
      const preview = $('.personalPreview');
      if (preview) preview.innerHTML = details();
      if ($('.bioCount')) $('.bioCount').textContent = d.bio.length + ' / 160';
    }
    root.oninput = ({ target: t }) => {
      if (['fullName', 'job', 'city', 'bio', 'from', 'to', 'open', 'work'].includes(t.name)) {
        d[t.name] = t.name === 'open' ? t.checked : t.name === 'work' ? +t.value : t.value;
        refresh();
      }
    };
    async function load(k, file) {
      if (!file) return;
      if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 2097152)
        return done('Use PNG, JPEG ou WebP de até 2 MB');
      try {
        const bitmap = await createImageBitmap(file);
        bitmap.close();
        const reader = new FileReader();
        reader.onload = () => {
          d[k] = reader.result;
          published = false;
          draw();
        };
        reader.onerror = () => done('Não foi possível ler a imagem');
        reader.readAsDataURL(file);
      } catch {
        done('Imagem inválida');
      }
    }
    root.onchange = ({ target: t }) => {
      if (t.type === 'file') load(t.name, t.files[0]);
    };
    root.ondrop = (e) => {
      e.preventDefault();
      if (e.target.closest('.dropCover')) load('cover', e.dataTransfer.files[0]);
    };
    function go(next) {
      step = next;
      draw();
      $('.wizSteps .active')?.focus({ preventScroll: true });
    }
    function publish() {
      if (!d.fullName.trim() || !d.job.trim() || !d.city.trim()) {
        go(1);
        return done('Preencha nome, cargo e cidade.');
      }
      if (!d.days.length || !d.from || !d.to || d.to <= d.from) {
        go(4);
        return done('Escolha um dia e informe um horário final posterior ao inicial.');
      }
      published = true;
      done('Perfil publicado nesta demonstração');
    }
    const chips = (values, key, limit) =>
      '<div class="wizChips">' +
      values
        .map((t) => {
          const on = d[key].includes(t);
          return b(t, () => {
            d[key] = on ? d[key].filter((x) => x !== t) : [...d[key], t];
            published = false;
            draw();
          }).replace(
            '<button',
            '<button aria-pressed="' + on + '" ' + (!on && d[key].length >= limit ? 'disabled' : ''),
          );
        })
        .join('') +
      '</div>';
    const pick = (k, label) =>
      '<input type="file" hidden name="' +
      k +
      '" aria-label="' +
      label +
      '" accept="image/jpeg,image/png,image/webp">';
    function content() {
      switch (step) {
        case 0:
          return (
            '<h3>Mostre quem você é</h3>Uma foto e uma capa ajudam os clientes a reconhecer você.<div class="wizMedia"><div>' +
            image('photo') +
            pick('photo', 'Foto do perfil') +
            b(icon('image') + ' Trocar foto', () => $('[name=photo]').click()) +
            sm('Quadrada · 800 × 800 px') +
            '</div>' +
            pick('cover', 'Capa do perfil') +
            b(
              image('cover') + '<span>' + icon('image') + ' Arraste uma capa ou clique para escolher</span>',
              () => $('[name=cover]').click(),
              'dropCover',
            ) +
            '</div>' +
            L(
              'Centralize o rosto e use luz frontal|Escolha um fundo simples e uma foto individual|Use um trabalho seu como capa, em vez de um logotipo',
            )
              .map((t) => '<div class="wizTip">' + icon('check') + t + '</div>')
              .join('')
          );
        case 1:
          return (
            '<h3>Seu papel no estúdio</h3><div class="personalGrid">' +
            field('fullName', 'Nome', d.fullName, 'text', 'maxlength="80"') +
            field('job', 'Cargo', d.job, 'text', 'maxlength="80"') +
            field('city', 'Cidade', d.city, 'text', 'maxlength="60"') +
            '<label class="securitySwitch"><input type="checkbox" role="switch" name="open" ' +
            (d.open ? 'checked' : '') +
            '>Disponível para novos projetos</label><label class="wide"><span class="bioCount">' +
            d.bio.length +
            ' / 160</span>Sobre você<textarea name="bio" maxlength="160">' +
            E(d.bio) +
            '</textarea></label></div>'
          );
        case 2:
          return (
            '<h3>Suas competências</h3>Escolha até cinco. As duas primeiras aparecem no cartão.' +
            chips(skills, 'skills', 5) +
            sm(d.skills.length + ' de 5 selecionadas')
          );
        case 3:
          return (
            '<h3>Qual projeto deve aparecer primeiro?</h3>Escolha o trabalho que mais representa você.<div class="personalGrid">' +
            works
              .map(
                ([name, client, index], i) =>
                  '<label class="wizWork"><input type="radio" name="work" value="' +
                  i +
                  '" ' +
                  (d.work === i ? 'checked' : '') +
                  '><span class="projectCover cover' +
                  index +
                  '"></span>' +
                  grow(name + sm(client)) +
                  '</label>',
              )
              .join('') +
            '</div>'
          );
        case 4:
          return (
            '<h3>Quando podem falar com você?</h3>' +
            sm('Dias de trabalho') +
            chips(days, 'days', 7) +
            '<div class="personalGrid">' +
            field('from', 'Das', d.from, 'time') +
            field('to', 'Até', d.to, 'time') +
            '</div>'
          );
        default:
          return (
            '<div class="wizReady"><span>' +
            icon('check') +
            '</span><h3>' +
            (published ? 'Perfil publicado nesta demonstração' : 'Seu perfil está pronto') +
            '</h3>Confira a prévia. Você pode alterar tudo depois nas configurações da conta.</div>'
          );
      }
    }
    return () => {
      const header = only
        ? ''
        : '<header><h1>Atualizar perfil</h1>' +
          sm('Etapa ' + (step + 1) + ' de 6 · alterações salvas nesta sessão') +
          '<span class="wizScore">Perfil completo em ' +
          (69 + step * 2) +
          '%</span></header>';
      const form = card(
        'perfil',
        'Atualizar perfil',
        '<progress max="6" value="' +
          (step + 1) +
          '" aria-label="Progresso"></progress><div class="wizSteps">' +
          steps
            .map((t, i) =>
              b('<span>' + (i + 1) + '</span>' + t, () => go(i), step === i ? 'active' : 'plain'),
            )
            .join('') +
          '</div>' +
          (step < 5 ? '<div class="wizLabel">Etapa ' + (step + 1) + ' · ' + steps[step] + '</div>' : '') +
          content() +
          '<div class="wizFooter">' +
          (step ? b('← Voltar', () => go(step - 1)) : '<button disabled>← Voltar</button>') +
          (step < 5
            ? b('Pular por enquanto', () => go(step + 1), 'plain') +
              b('Continuar →', () => go(step + 1), 'active nextStep')
            : published
              ? '<button disabled>Publicado</button>'
              : b('Publicar perfil', publish, 'active')) +
          '</div>',
        12,
        'wizForm',
      );
      const preview = card(
        'previa',
        'Prévia ao vivo',
        image('cover') +
          image('photo') +
          '<div class="personalPreview">' +
          details() +
          '</div>' +
          b('Abrir perfil completo →', () =>
            modal(
              'Perfil completo',
              '<div class="publicSample personal">' +
                image('cover') +
                image('photo') +
                details(true) +
                '</div>',
            ),
          ),
        12,
        'personalCard',
      );
      return (
        header +
        form +
        (preview
          ? '<div class="wizPreview"><div class="wizLabel">Prévia ao vivo</div>' + preview + '</div>'
          : '')
      );
    };
  }
  function personalAccount() {
    const pronouns = L('Ela/dela|Ele/dele|Elu/delu|Não informar'),
      languages = L('Inglês|Português|Alemão|Espanhol'),
      zones = L('Berlim · CET|São Paulo · BRT|Londres · GMT|Nova York · ET');
    const email = 'olivia@avava.studio';
    let saved = {
      fullName: 'Olivia Lane',
      display: 'Olivia',
      job: 'Diretora do estúdio',
      pronoun: 0,
      phone: '+49 30 5550 1201',
      bio: 'Cuido do estúdio, dos clientes, da equipe e da agenda. Adoro quando um ensaio começa na hora certa.',
      email,
      language: 0,
      zone: 0,
      format: 0,
      week: 0,
      theme: 2,
      visibility: 0,
      showPhone: false,
      showTime: true,
      skills: L('Produção|Atendimento|Orçamentos|Planejamento'),
      top: [],
      photo: '',
      cover: '',
    };
    let d = structuredClone(saved),
      status = 'Todas as alterações salvas';
    const clock = () =>
      new Date().toLocaleString(['en-US', 'pt-BR', 'de-DE', 'es-ES'][d.language], {
        timeZone: ['Europe/Berlin', 'America/Sao_Paulo', 'Europe/London', 'America/New_York'][d.zone],
        hour: '2-digit',
        minute: '2-digit',
        hour12: !!d.format,
      });
    const preview = () =>
      '<h3>Avava · Pessoas · Estúdio</h3><div class="personalName">' +
      E(d.display || d.fullName) +
      '</div>' +
      sm(E(d.job) + (d.pronoun === 3 ? '' : ' · ' + pronouns[d.pronoun])) +
      '<p>' +
      E(d.bio) +
      '</p><div class="personalTags">' +
      [...d.top, ...d.skills.filter((s) => !d.top.includes(s))]
        .map((s) => '<span>' + E(s) + '</span>')
        .join('') +
      '</div>' +
      (d.showPhone ? sm(E(d.phone)) : '') +
      (d.showTime ? sm(zones[d.zone].split(' ·')[0] + ' · ' + clock() + ' local') : '');
    function strength() {
      const steps = [
        ['Adicionar foto', true],
        ['Adicionar capa', true],
        ['Escrever pelo menos 40 caracteres sobre você', d.bio.trim().length >= 40],
        ['Adicionar telefone', !!d.phone.trim()],
        ['Informar pronomes', d.pronoun !== 3],
        ['Adicionar 5 competências', d.skills.length >= 5],
        ['Destacar 3 competências', d.top.length === 3],
      ];
      const left = steps.filter((x) => !x[1]).length,
        score = steps.reduce((n, [, ok], i) => n + (ok ? (i < 5 ? 12 : 20) : 0), 0);
      return (
        '<div class="strengthRing" style="--score:' +
        score +
        '%"><b>' +
        score +
        '%</b></div>' +
        sm(left ? left + (left === 1 ? ' etapa restante' : ' etapas restantes') : 'Perfil completo') +
        '<div class="steps">' +
        steps
          .map(
            ([label, ok], i) =>
              '<div><b class="' +
              (ok ? 'checked' : '') +
              '">' +
              (ok ? '✓' : '') +
              '</b>' +
              label +
              (!ok ? '<span class="end">+' + (i < 5 ? 12 : 20) + '%</span>' : '') +
              '</div>',
          )
          .join('') +
        '</div>'
      );
    }
    const image = (k) =>
      d[k]
        ? '<img alt="" class="personal' + k + '" src="' + d[k] + '">'
        : k === 'photo'
          ? face(4)
          : '<div class="personalcover"></div>';
    if (view === 47) return updateProfile(d, image);
    const dirty = () => {
      status = 'Alterações não salvas';
      draw();
    };
    const refresh = () => {
      status = 'Alterações não salvas';
      for (const [selector, value] of [
        ['.personalPreview', preview()],
        ['.strengthBody', strength()],
        ['.bioLength', d.bio.length + ' / 160'],
        ['.saveStatus', status],
        ['.emailCheck', d.email === email ? '✓ Verificado' : 'Confirmação pendente'],
      ]) {
        const el = $(selector);
        if (el) el.innerHTML = value;
      }
    };
    function addSkill(value) {
      const skill = value.trim();
      if (!skill || d.skills.some((s) => s.toLowerCase() === skill.toLowerCase()))
        return done('Informe uma competência nova');
      d.skills.push(skill);
      dirty();
      $('[name=newSkill]')?.focus({ preventScroll: true });
    }
    root.onkeydown = (e) => {
      if (e.key === 'Enter' && e.target.name === 'newSkill') {
        e.preventDefault();
        addSkill(e.target.value);
      }
    };
    root.oninput = ({ target: t }) => {
      if (['fullName', 'display', 'job', 'phone', 'bio', 'email'].includes(t.name)) {
        d[t.name] = t.value;
        refresh();
      }
    };
    root.onchange = async ({ target: t }) => {
      const k = t.name;
      if (!Object.hasOwn(d, k)) return;
      if (t.type === 'file') {
        const file = t.files[0];
        if (!file) return;
        if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 2097152)
          return done('Use PNG, JPEG ou WebP de até 2 MB');
        const draft = d;
        try {
          const bitmap = await createImageBitmap(file);
          bitmap.close();
          const reader = new FileReader();
          reader.onload = () => {
            if (d === draft) {
              d[k] = reader.result;
              dirty();
            }
          };
          reader.readAsDataURL(file);
        } catch {
          done('Imagem inválida');
        }
      } else if (['checkbox', 'radio', 'select-one'].includes(t.type)) {
        d[k] = t.type === 'checkbox' ? t.checked : +t.value;
        dirty();
        root
          .querySelector('[name="' + k + '"]:checked,[name="' + k + '"]:not([type=radio])')
          ?.focus({ preventScroll: true });
      }
    };
    const save = () => {
      for (const field of root.querySelectorAll('.personal input')) if (!field.reportValidity()) return;
      saved = structuredClone(d);
      status = 'Todas as alterações salvas';
      draw();
    };
    const dropdown = (k, title, opts) =>
      '<label>' +
      title +
      select(k, opts, d[k]).replace('aria-label="' + opts[0] + '"', 'aria-label="' + title + '"') +
      '</label>';
    const choices = (k, items) =>
      '<div class="personalChoices">' +
      items
        .map(
          ([title, hint], i) =>
            '<label><input type="radio" name="' +
            k +
            '" value="' +
            i +
            '" ' +
            (d[k] === i ? 'checked' : '') +
            '><span>' +
            title +
            (hint ? sm(hint) : '') +
            '</span></label>',
        )
        .join('') +
      '</div>';
    const toggle = (k, label, hint) =>
      '<label class="personalToggle"><input type="checkbox" role="switch" name="' +
      k +
      '" ' +
      (d[k] ? 'checked' : '') +
      '><span>' +
      label +
      sm(hint) +
      '</span></label>';
    const upload = (k, t) =>
      '<input hidden type="file" name="' +
      k +
      '" accept="image/png,image/jpeg,image/webp">' +
      b(icon('image') + t, () => $('[name=' + k + ']').click());
    return () => {
      const header = personalHeader(0, 'Configurações da conta', saved.fullName, saved.email);
      const profile = card(
        'perfil',
        'Perfil',
        image('cover') +
          image('photo') +
          '<div class="personalPreview">' +
          preview() +
          '</div>' +
          b(
            'Ver perfil público →',
            () =>
              modal(
                'Perfil público',
                '<div class="publicSample personal">' +
                  image('cover') +
                  image('photo') +
                  preview() +
                  '</div>',
              ),
            'plain',
          ),
        12,
        'personalCard personalTheme' + d.theme,
      );
      const progress = card(
        'completude',
        'Progresso do perfil',
        '<div class="strengthBody">' + strength() + '</div>',
        12,
        'strengthCard',
      );
      const media = card(
        'midia',
        'Foto e capa' + sm('Visíveis no perfil, nas conversas e nas tarefas'),
        '<div class="personalMedia">' +
          row(image('photo'), grow(upload('photo', 'Alterar foto') + sm('Quadrada · 400 px ou mais'))) +
          '<div>' +
          image('cover') +
          row(upload('cover', 'Substituir capa'), sm('Horizontal · 1600 × 600 px')) +
          '</div></div>',
      );
      const info = card(
        'dados',
        'Informações pessoais' + sm('Como o estúdio e os clientes veem você'),
        '<div class="personalGrid">' +
          field('fullName', 'Nome completo', d.fullName, 'text', 'required') +
          field('display', 'Nome de exibição · usado no chat', d.display) +
          field('job', 'Cargo', d.job) +
          dropdown('pronoun', 'Pronomes', pronouns) +
          field('phone', 'Telefone', d.phone, 'tel') +
          '<label class="wide"><span class="end bioLength">' +
          d.bio.length +
          ' / 160</span>Sobre' +
          area('bio', d.bio, 'Sobre').replace('<textarea', '<textarea maxlength="160"') +
          '</label></div>',
      );
      const mail = card(
        'email',
        '<span class="end emailCheck">' +
          (d.email === email ? '✓ Verificado' : 'Confirmação pendente') +
          '</span>E-mail' +
          sm('Usado para entrar e receber notificações'),
        field('email', 'E-mail principal', d.email, 'email', 'required') +
          sm('A confirmação do novo endereço é simulada.'),
      );
      const prefs = card(
        'preferencias',
        'Preferências' + sm('Idioma, horário e aparência do estúdio'),
        '<div class="personalGrid">' +
          dropdown('language', 'Idioma', languages) +
          dropdown('zone', 'Fuso horário', zones) +
          '<div>Formato da hora' +
          choices('format', [['24 horas'], ['12 horas']]) +
          '</div><div>Início da semana' +
          choices('week', [['Segunda-feira'], ['Domingo']]) +
          '</div><div class="wide">Prévia · ' +
          clock() +
          ' · semana começa ' +
          (d.week ? 'no domingo' : 'na segunda-feira') +
          '</div><div class="wide">Tema · prévia no cartão de perfil' +
          choices('theme', [
            ['Escuro', 'Padrão do estúdio'],
            ['Claro', 'Ambientes iluminados'],
            ['Sistema', 'Segue o dispositivo'],
          ]) +
          '</div></div>',
      );
      const visibility = card(
        'visibilidade',
        'Visibilidade do perfil' + sm('Quem pode abrir seu perfil público'),
        choices('visibility', [
          ['Todo o estúdio', 'Todos os membros'],
          ['Minhas equipes', 'Só quem trabalha com você'],
          ['Estúdio e clientes', 'Inclui clientes dos projetos'],
        ]) +
          toggle(
            'showPhone',
            'Mostrar meu telefone',
            d.showPhone ? 'Visível no perfil' : 'Oculto · você ainda recebe mensagens',
          ) +
          toggle(
            'showTime',
            'Mostrar meu horário local',
            'Ajuda a escolher a melhor hora para entrar em contato.',
          ),
      );
      const skills = card(
        'competencias',
        'Competências' + sm('Marque até três estrelas para destacar as competências no início do perfil.'),
        '<div class="personalTags">' +
          d.skills
            .map((s) => {
              const top = d.top.includes(s);
              return (
                '<span>' +
                b(
                  (top ? '★ ' : '☆ ') + E(s),
                  () => {
                    if (!top && d.top.length === 3) return done('Escolha até três destaques');
                    d.top = top ? d.top.filter((x) => x !== s) : [...d.top, s];
                    dirty();
                  },
                  '',
                  (top ? 'Desmarcar ' : 'Destacar ') + s,
                ) +
                b(
                  '×',
                  () => {
                    d.skills = d.skills.filter((x) => x !== s);
                    d.top = d.top.filter((x) => x !== s);
                    dirty();
                  },
                  '',
                  'Remover ' + s,
                ) +
                '</span>'
              );
            })
            .join('') +
          '</div><div class="skillEntry">' +
          field(
            'newSkill',
            'Nova competência',
            '',
            'text',
            'placeholder="Digite e pressione Enter" maxlength="60"',
          ) +
          b('Adicionar', () => addSkill($('[name=newSkill]').value)) +
          '</div>' +
          row(
            'Sugestões',
            ...L('Elenco|Locações|Contratos|Agendamento')
              .filter((s) => !d.skills.includes(s))
              .map((s) => b(s, () => addSkill(s))),
          ),
      );
      const accountData = card(
        'dados-e-conta',
        'Seus dados e sua conta',
        '<div class="accountLine"><span class="disc">' +
          icon('download') +
          '</span>' +
          grow('Baixar meus dados' + sm('Perfil, preferências e competências em JSON, sem imagens.')) +
          b('Solicitar exportação', () => {
            const { photo, cover, ...text } = d;
            download(
              'minha-conta.json',
              new Blob([JSON.stringify(text, null, 2)], { type: 'application/json' }),
            );
          }) +
          '</div><div class="accountLine"><span class="disc">' +
          icon('trash') +
          '</span>' +
          grow(
            'Excluir minha conta' +
              sm('Transfira a propriedade do espaço para outro administrador antes de excluir a conta.'),
          ) +
          '<button disabled>Excluir conta</button></div>',
        12,
        'personalDanger',
      );
      const footer = card(
        'rodape',
        'Alterações',
        row(
          '<span role="status" class="saveStatus">' + status + '</span>',
          b('Descartar', () => {
            d = structuredClone(saved);
            status = 'Alterações descartadas';
            draw();
          }),
          b('Salvar alterações', save, 'active'),
        ),
        12,
        'personalFooter',
      );
      return (
        header +
        (only ? profile + progress : '<div class="summaryStack">' + profile + progress + '</div>') +
        '<div class="fieldsStack">' +
        media +
        info +
        mail +
        prefs +
        visibility +
        skills +
        accountData +
        footer +
        '</div>'
      );
    };
  }
  function account() {
    const roles = L('Admin|Editor|Leitor|Cliente'),
      teams = L('Design|Operações|Foto'),
      zones = L('Berlim · CET|São Paulo · BRT|Londres · GMT|Nova York · ET'),
      languages = L('Inglês|Português|Alemão|Espanhol');
    const events = [
      ['Editou Kaya — Site v2', 'Projetos · Status alterado para revisão', 'Há 2 h'],
      ['Entrou em Berlim', 'Chrome no macOS · 2FA', 'Há 2 h', true],
      ['Enviou 24 arquivos para Nordic Thread / Spring KV', 'Gerenciador de arquivos', 'Ontem'],
      ['Agendou “O novo site da Kaya está no ar”', 'Publicação · 10 nov., 11:00', '31 out.'],
      ['Entrou em Berlim', 'Safari no iPhone', '31 out.', true],
    ];
    const clients = L('Nordic Thread|Kaya Ceramics|Fjord Outdoor');
    let saved = {
        name: 'Alex Reyes',
        job: 'Líder de design',
        email: 'alex@avava.studio',
        phone: '+49 30 5550 1840',
        zone: 0,
        language: 0,
        bio: 'Lidero o design da Nordic Thread e da Kaya. Fale comigo sobre tratamento de cor e tipografia.',
        role: 0,
        team: 0,
        limited: false,
        clients: [0, 1],
      },
      data = structuredClone(saved),
      suspended = false,
      deleted = false;
    const link = (slug, t) =>
      '<a ' +
      (slug === L('conta|seguranca|planos|notificacoes|conexoes')[view - 32] ? 'aria-current="page" ' : '') +
      'href="/catalogo/paginas/usuarios/' +
      slug +
      '">' +
      t +
      '</a>';
    const back = link('lista', '← Todos os usuários');
    const line = (main, detail, action = '') =>
      '<div class="accountLine">' + grow(main + sm(detail)) + action + '</div>';
    const heading = (n, t, detail) => '<span class="step">' + n + '</span>' + t + sm(detail);
    const dropdown = (key, label, items) => '<label>' + label + select(key, items, data[key]) + '</label>';
    const dirty = () => JSON.stringify(data) !== JSON.stringify(saved);
    function update() {
      const count = $('.bioCount'),
        status = $('.saveStatus');
      if (count) count.textContent = data.bio.length + ' / 160';
      if (status) status.textContent = dirty() ? 'Alterações não salvas' : 'Todas as alterações salvas';
    }
    root.oninput = (e) => {
      const el = e.target;
      if (el.closest('dialog') || !Object.hasOwn(data, el.name)) return;
      if (el.name === 'clients')
        data.clients = range(clients.length).filter((i) => $('[name=clients][value="' + i + '"]').checked);
      else data[el.name] = el.matches('select,[type=radio]') ? +el.value : el.value;
      if (el.name === 'role' && data.role === 3) {
        data.limited = true;
        draw();
      }
      update();
    };
    root.onchange = null;
    function save() {
      const invalid = $('.account input:invalid');
      if (invalid) return invalid.reportValidity();
      if (data.limited && !data.clients.length) return done('Selecione pelo menos um cliente');
      saved = structuredClone(data);
      done('Conta salva nesta demonstração');
    }
    const message = () =>
      modal(
        'Mensagem para ' + saved.name,
        area('note').replace('<textarea', '<textarea required') + sm('Simulação local, sem envio externo.'),
        () => done('Envio simulado'),
        'Simular envio',
      );
    const confirm = (title, fn) =>
      modal(
        title + '?',
        'Esta ação afeta apenas a demonstração.',
        () => {
          fn();
          draw();
        },
        'Confirmar',
      );
    if (view === 46) return connectionsPanel();
    if (view === 44) return billingPanel();
    function profile() {
      let following = false;
      const isNetwork = view === 40;
      const studio = 'Avava Studio';
      const links = [
        'Campanha de primavera',
        'Site v2',
        'Renovação da marca',
        'Lançamento de óculos',
        'Lookbook de parkas',
        'Série de esmaltes',
        'Cardápio de outono',
      ];
      const directory = [
        [
          'Olivia Lane',
          'Diretora do estúdio',
          studio,
          'Berlim',
          4,
          12,
          202403,
          [0, 1, 2],
          340,
          'Aprovação da Kaya · hoje',
        ],
        ['Leo Park', 'Designer', studio, 'Berlim', 1, 9, 202403, [1, 3, 2], 260, 'Enviou fotos · há 1 h'],
        ['Sara Ortiz', 'Retocadora', studio, 'Lisboa', 0, 7, 202404, [0, 4], 190, 'Ajustou as cores · ontem'],
        ['Jon Reyes', 'Fotógrafo', studio, 'Berlim', 2, 6, 202405, [0, 4, 5], 150, 'Ensaio Fjord · 15 out.'],
        [
          'Lena Holm',
          'Diretora de marketing',
          'Nordic Thread',
          'Oslo',
          5,
          4,
          202601,
          [0],
          88,
          'Comentou na versão 3 · há 20 min',
        ],
        [
          'Marco Ruiz',
          'Fundador',
          'Kaya Ceramics',
          'Valência',
          3,
          3,
          202506,
          [1, 5],
          64,
          'Aprovou as fotos · ontem',
        ],
        ['Zoe Dahl', 'Retocadora', studio, 'Remoto', 0, 3, 202509, [3]],
        ['Ana Petit', 'Produtora', studio, 'Berlim', 4, 3, 202502, [4]],
        ['Erik Lund', 'Diretor', 'Fjord Outdoor', 'Bergen', 1, 2, 202610, [4]],
        ['Ida Svensson', 'Estagiária', studio, 'Berlim', 5, 2, 202610, []],
        ['Amira Haddad', 'Gerente de marca', 'Mira Optics', 'Paris', 0, 1, 202610, []],
        ['Sofia Haas', 'Proprietária', 'Lumen Coffee', 'Viena', 4, 1, 202609, []],
        ['Noah Fischer', 'Fotógrafo', studio, 'Berlim', 3, 0, 202610, [], 0, 'Trabalha com Jon e Sara'],
        ['Liam Novak', 'Retocador', studio, 'Berlim', 2, 0, 202610, [], 0, 'Equipe de Sara'],
        ['Jakob Moreau', 'Designer', studio, 'Paris', 1, 0, 202610, [], 0, 'Trabalha com Leo'],
      ].map(([name, job, company, city, image, shared, date, projects, hours, note], i) => ({
        name,
        job,
        company,
        city,
        image,
        shared,
        date,
        projects,
        hours,
        note,
        i,
        online: [0, 1, 2, 4, 7].includes(i),
        following: [0, 1, 3, 6].includes(i),
        connected: i < 12,
      }));
      const connected = () => directory.filter((p) => p.connected);
      if (isNetwork)
        root.onchange = ({ target }) => {
          if (target.name !== 'networkSort') return;
          state.networkSort = +target.value;
          draw();
          $('[name=networkSort]').focus({ preventScroll: true });
        };
      function networkPage() {
        const contacts = connected();
        const portrait = (p) =>
          '<span class="presence ' +
          (p.online ? 'online' : '') +
          '" aria-label="' +
          (p.online ? 'Online' : 'Offline') +
          '">' +
          face(p.image) +
          '</span>';
        const internal = contacts.filter((p) => p.company === studio).length;
        const circle = card(
          'proximos',
          'Círculo próximo' +
            sm(
              'Quem mais trabalha com Alex · seguindo ' +
                contacts.filter((p) => p.following).length +
                ' · ' +
                contacts.filter((p) => p.date === 202610).length +
                ' novas conexões neste mês',
            ),
          '<div class="netCounts"><span>Estúdio ' +
            internal +
            '</span><span>Clientes ' +
            (contacts.length - internal) +
            '</span></div><div class="netCircle">' +
            contacts
              .slice(0, 6)
              .map(
                (p) =>
                  '<div>' +
                  portrait(p) +
                  p.name +
                  sm(p.job + ' · ' + (p.online ? 'online' : 'offline')) +
                  '<div>' +
                  strong(p.shared) +
                  ' projetos · ' +
                  strong(p.hours + 'h') +
                  '</div>' +
                  sm(p.note) +
                  '</div>',
              )
              .join('') +
            '</div>',
          12,
          'wide networkIntro',
        );
        const fold = (s) =>
          s
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();
        const shown = contacts
          .filter(
            (p) =>
              (!state.group || state.group === (p.company === studio ? 1 : 2)) &&
              fold([p.name, p.job, p.company, p.city, ...p.projects.map((j) => links[j])].join(' ')).includes(
                fold(query.trim()),
              ),
          )
          .sort((a, b) => (state.networkSort ? b.date - a.date : b.shared - a.shared));
        const filters = card(
          'filtros',
          'Filtrar conexões',
          '<div class="activityTabs">' +
            tabs('group', ['Todas ' + contacts.length, 'Estúdio', 'Clientes']) +
            '</div>' +
            search('Buscar pessoas, funções ou empresas') +
            '<label>Ordenar' +
            select('networkSort', ['Mais projetos em comum', 'Mais recentes'], state.networkSort) +
            '</label>' +
            (!shown.length ? sm('Nenhuma conexão encontrada.') : ''),
          12,
          'netFilters',
        );
        const cards = shown
          .filter((p) => p.i < 9)
          .map((p) => {
            const since = new Date(Math.floor(p.date / 100), (p.date % 100) - 1, 1).toLocaleDateString(
              'pt-BR',
              { month: 'short', year: 'numeric' },
            );
            const messagePerson = () =>
              modal(
                'Mensagem para ' + p.name,
                area('networkMessage', '', 'Mensagem').replace('<textarea', '<textarea required'),
                () => done('Mensagem simulada para ' + p.name),
                'Enviar',
              );
            return card(
              'pessoa-' + (p.i + 1),
              portrait(p) + grow(p.name + sm(p.job) + sm(p.company + ' · ' + p.city)),
              '<div class="sharedLinks">' +
                p.projects.map((j) => '<span><b>' + 'NKLMFKP'[j] + '</b>' + links[j] + '</span>').join('') +
                '</div>' +
                sm('Desde ' + since + ' · ' + p.shared + ' projetos em comum') +
                row(
                  b(icon('comment') + ' Mensagem', messagePerson, '', 'Mensagem para ' + p.name),
                  b(
                    p.following ? 'Seguindo' : 'Seguir',
                    () => {
                      p.following = !p.following;
                      draw();
                    },
                    p.following ? '' : 'active',
                    (p.following ? 'Deixar de seguir ' : 'Seguir ') + p.name,
                  ),
                ),
              6,
              'contactTile',
            );
          })
          .join('');
        const rest = shown.filter((p) => p.i >= 9);
        const network = card(
          'rede',
          'Rede' + sm('Trabalhos em comum com cada pessoa'),
          rest
            .map(
              (p) =>
                '<div class="accountLine">' +
                face(p.image) +
                grow(p.name + sm(p.company + ' · ' + p.job)) +
                sm(p.shared + ' em comum') +
                '</div>',
            )
            .join('') +
            sm(
              shown.length -
                rest.length +
                ' no diretório e ' +
                rest.length +
                ' na rede · ' +
                shown.length +
                ' no total',
            ),
        );
        const suggestions = card(
          'sugestoes',
          'Pessoas que talvez conheça',
          directory
            .filter((p) => !p.connected)
            .map(
              (p) =>
                '<div class="accountLine">' +
                face(p.image) +
                grow(p.name + sm(p.job + ' · ' + p.note)) +
                b(
                  'Conectar',
                  () => {
                    p.connected = true;
                    query = '';
                    state.group = 0;
                    done('Conexão simulada com ' + p.name);
                  },
                  'active',
                  'Conectar com ' + p.name,
                ) +
                '</div>',
            )
            .join('') || sm('Nenhuma sugestão restante.'),
        );
        return only
          ? circle + filters + cards + network + suggestions
          : circle +
              '<div class="profileColumn">' +
              filters +
              '<div class="netGrid">' +
              cards +
              '</div></div><div class="profileColumn">' +
              network +
              suggestions +
              '</div>';
      }
      const isProjects = view === 39;
      if (isProjects)
        root.onchange = ({ target }) => {
          if (!['projectRole', 'projectSort'].includes(target.name)) return;
          state[target.name] = +target.value;
          draw();
          $('[name=' + target.name + ']').focus({ preventScroll: true });
        };
      function projectPage() {
        const clients = [
          'Todos os clientes',
          'Kaya Ceramics',
          'Nordic Thread',
          'Fjord Outdoor',
          'Mira Optics',
          'Lumen Coffee',
          'Pine & Pebble',
        ];
        const statuses = ['Todos', 'Em andamento', 'Em revisão', 'Publicados', 'Pausados'];
        const roles = ['Qualquer função', 'Líder', 'Colaborador'];
        const list = [
          ['Campanha de primavera', 2, 2, 1, 'Direção de arte', 64, 72, '27 out.', [5, 4, 0, 2], '4,9'],
          ['Site v2', 1, 1, 1, 'Design', 52, 88, 'Em 6 dias', [3, 1, 4]],
          ['Lookbook de parkas', 3, 1, 2, 'Cor', 28, 45, '11 nov.', [4, 1, 0]],
          ['Lançamento de óculos', 4, 1, 1, 'Campanha', 34, 40, '8 dez.', [5, 1, 2]],
          ['Cardápio de outono', 6, 4, 2, 'Diagramação', 12, 30, 'Pausado', [4, 5]],
          ['Renovação da marca', 5, 3, 1, 'Identidade', 96, 100, 'Concluído em 2 set.', [4, 1, 0], '5,0'],
          ['Série de esmaltes', 1, 3, 2, 'Fotografia', 40, 100, 'Concluído em 15 jul.', [3, 2], '4,8'],
        ].map(([name, client, status, role, job, hours, progress, date, team, rating], i) => ({
          name,
          client,
          status,
          role,
          job,
          hours,
          progress,
          date,
          team,
          rating,
          i,
        }));
        const visible = list.filter(
          (p) =>
            ['client', 'status'].every((k) => !state[k] || state[k] === p[k]) &&
            (!state.projectRole || state.projectRole === p.role),
        );
        if (state.projectSort === 1) visible.reverse();
        if (state.projectSort === 2) visible.sort((a, b) => a.name.localeCompare(b.name, 'pt'));
        const counts = (items, key) =>
          items.map((t, i) => t + ' ' + list.filter((p) => !i || p[key] === i).length);
        const initials = (i) =>
          '<span class="projectInitial">' +
          clients[i]
            .split(' ')
            .filter((w) => w !== '&')
            .map((w) => w[0])
            .join('') +
          '</span>';
        const summary = card(
          'filtros',
          '7 projetos em 2026' + sm('Alex lidera 4 deles · 6 clientes neste ano'),
          '<div class="crewTotals">' +
            [
              ['Horas em 2026', '326h'],
              ['No prazo', '89%'],
              ['Avaliação', '4,9'],
            ]
              .map(([k, v]) => '<div>' + sm(k) + v + '</div>')
              .join('') +
            '</div><div class="crewFilters"><div class="activityTabs">' +
            tabs('status', counts(statuses, 'status')) +
            '</div><label>Função' +
            select('projectRole', roles, state.projectRole) +
            '</label><label>Ordenar' +
            select('projectSort', ['Mais recentes', 'Mais antigos', 'Nome'], state.projectSort) +
            '</label></div><div class="clientChoices">' +
            tabs('client', counts(clients, 'client')) +
            '</div>' +
            (!visible.length
              ? sm('Nenhum projeto com esses filtros.') +
                b('Limpar filtros', () => {
                  state.status = state.client = state.projectRole = 0;
                  draw();
                })
              : ''),
          12,
          'crewSummary',
        );
        const cards = visible
          .map((p) => {
            const detail = roles[p.role] + ' · ' + p.job + ' · ' + p.hours + 'h';
            const status = badge(
              ['', 'Em andamento', 'Em revisão', 'Publicado', 'Pausado'][p.status],
              ['', 'purple', 'warn', 'complete', ''][p.status],
            );
            const picture =
              '<div class="projectCover cover' +
              p.i +
              '">' +
              (p.i < 2 ? '<span>☆ Destaque</span>' : '') +
              '</div>';
            return card(
              'projeto-' + 'abcdefg'[p.i],
              p.name,
              picture +
                '<div class="projectBrand">' +
                initials(p.client) +
                grow(sm(clients[p.client])) +
                status +
                '</div>' +
                sm(detail) +
                '<div class="crewLoad">' +
                sm('<span class="end">' + p.date + '</span>' + p.progress + '%') +
                '<div><i style="width:' +
                p.progress +
                '%"></i></div></div>' +
                '<div class="crewPeople">' +
                p.team.map(face).join('') +
                sm(p.team.length + ' pessoas') +
                (p.rating ? '<span class="end">☆ ' + p.rating + '</span>' : '') +
                '</div>' +
                b('Abrir projeto →', () =>
                  modal(
                    p.name,
                    picture +
                      clients[p.client] +
                      ' · ' +
                      status +
                      sm(detail) +
                      sm(p.progress + '% · ' + p.date) +
                      sm(
                        'Equipe · ' +
                          p.team.map((i) => people.find((person) => person[3] === i)[0]).join(', '),
                      ),
                  ),
                ),
              4,
              'projectTile',
            );
          })
          .join('');
        const upcoming = card(
          'proximos',
          'Próximos compromissos' + sm('Próximos 14 dias'),
          [
            [20, 0, 'Revisão com cliente'],
            [24, 1, 'Lançamento'],
            [27, 0, 'Entrega final'],
            [30, 4, 'Retomada'],
            [1, 2, 'Seleção de fotos'],
          ]
            .map(
              ([day, i, t]) =>
                '<div class="accountLine"><div class="projectDay">' +
                sm(day === 1 ? 'NOV' : 'OUT') +
                day +
                '</div>' +
                grow(
                  list[i].name +
                    ' — ' +
                    t +
                    sm('Em ' + (day === 1 ? 14 : day - 18) + ' dias · ' + clients[list[i].client]),
                ) +
                '</div>',
            )
            .join(''),
        );
        const hours = card(
          'clientes',
          'Clientes' + sm('Horas registradas neste ano'),
          clients
            .slice(1)
            .map((name, i) => {
              const rows = list.filter((p) => p.client === i + 1);
              return { name, id: i + 1, n: rows.length, h: rows.reduce((a, p) => a + p.hours, 0) };
            })
            .sort((a, b) => b.h - a.h)
            .map(
              (c) =>
                '<div class="accountLine">' +
                initials(c.id) +
                grow(c.name + sm(c.n + (c.n === 1 ? ' projeto' : ' projetos'))) +
                c.h +
                'h</div>',
            )
            .join(''),
        );
        return only
          ? summary + cards + upcoming + hours
          : '<div class="profileColumn">' +
              summary +
              '<div class="profileMetrics">' +
              cards +
              '</div></div><div class="profileColumn">' +
              upcoming +
              hours +
              '</div>';
      }
      const isTeams = view === 38;
      if (isTeams || isNetwork) {
        root.oninput = ({ target }) => {
          if (target.type !== 'search') return;
          query = target.value;
          draw();
        };
      }
      const crews = [
        [
          'interna',
          'Equipe de design',
          false,
          'mar. 2024',
          [0, 2, 4, 5, 6],
          78,
          ['Kaya — Site v2', 'Mira — Lançamento de óculos'],
          'Leo enviou 12 arquivos para Kaya · há 1 h',
        ],
        [
          'cliente-a',
          'Nordic Thread',
          true,
          'jan. 2026',
          [1, 0, 5],
          64,
          ['Campanha de primavera'],
          'Lena comentou na versão 3 · há 20 min',
        ],
        [
          'cliente-b',
          'Kaya Ceramics',
          true,
          'jun. 2025',
          [3, 2],
          41,
          ['Site v2', 'Série de esmaltes'],
          'Marco aprovou 6 fotos · ontem',
        ],
        [
          'fjord',
          'Fjord Outdoor',
          true,
          'hoje',
          [0, 5],
          42,
          ['Lookbook de parkas'],
          'Olivia e Jon trabalham aqui',
        ],
        [
          'motion',
          'Coletivo de animação',
          false,
          'hoje',
          [2, 5, 6, 0],
          52,
          ['Animação de marca'],
          'Leo e mais 3 · revisão semanal',
        ],
        [
          'retoque',
          'Retoque',
          false,
          'hoje',
          [4, 0, 2, 6],
          36,
          ['Edição de catálogo'],
          'Sara lidera · 4 pessoas',
        ],
      ].map(([id, name, client, since, members, load, projects, note], i) => ({
        id,
        name,
        client,
        since,
        members,
        load,
        projects,
        note,
        joined: i < 3,
      }));
      const currentTeams = () => crews.filter((t) => t.joined);
      function teamPage() {
        const active = currentTeams(),
          available = crews.filter((t) => !t.joined);
        const names = [...people.map((p) => p[0]), 'Ana Petit'];
        const members = (t) => ['Alex Reyes', ...t.members.map((i) => names[i])].join(', ');
        const change = (t) => {
          t.joined = !t.joined;
          state.kind = 0;
          query = '';
          done(t.joined ? 'Você entrou em ' + t.name : 'Você saiu de ' + t.name);
        };
        const join = () =>
          modal(
            'Entrar em equipe',
            select(
              'crew',
              available.map((t) => t.name),
            ),
            (v) => change(available[v.crew]),
            'Entrar',
          );
        const open = (t) =>
          modal(
            t.name,
            sm('Participantes') + members(t) + sm('Projetos') + t.projects.join(' · '),
            t === crews[0] ? null : () => change(t),
            'Sair da equipe',
          );
        const normalize = (s) =>
          s
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();
        const visible = active.filter(
          (t) =>
            (!state.kind || state.kind === (t.client ? 2 : 1)) &&
            normalize(t.name + ' ' + members(t)).includes(normalize(query.trim())),
        );
        const total = new Set(active.flatMap((t) => t.members)).size + 1;
        const count = active.reduce((n, t) => n + t.projects.length - Number(t.id === 'cliente-b'), 0);
        const summary = card(
          'lista',
          'Alex participa de ' +
            active.length +
            (active.length === 1 ? ' equipe' : ' equipes') +
            ' · lidera 1' +
            sm('Trabalha com ' + total + ' pessoas no estúdio e nas equipes de clientes'),
          '<div class="crewTotals">' +
            [
              ['Equipes', active.length],
              ['Pessoas', total],
              ['Projetos ativos', count],
            ]
              .map(([k, v]) => '<div>' + sm(k) + v + '</div>')
              .join('') +
            (available.length ? b('＋ Entrar em equipe', join, 'active') : '') +
            '</div><div class="crewFilters"><div class="activityTabs">' +
            tabs('kind', ['Todas', 'Estúdio', 'Clientes']) +
            '</div>' +
            search('Buscar equipes ou pessoas') +
            '</div>' +
            (!visible.length ? sm('Nenhuma equipe encontrada.') : ''),
          12,
          'crewSummary',
        );
        const cards = visible
          .map((t) =>
            card(
              t.id,
              t.name,
              sm((t === crews[0] ? 'Líder' : 'Membro') + ' · desde ' + t.since) +
                '<div class="crewPeople">' +
                t.members
                  .slice(0, 4)
                  .map((i) => face(people[i]?.[3] ?? 0))
                  .join('') +
                (t.members.length >= 4 ? '<b>+' + (t.members.length - 3) + '</b>' : face(3)) +
                sm(t.members.length + 1 + ' pessoas' + (t.client ? ' · inclui cliente' : '')) +
                '</div><h3>Projetos</h3>' +
                t.projects
                  .map(
                    (p) =>
                      '<div class="accountLine">' +
                      grow(p) +
                      (p.includes('Site')
                        ? badge('Publicado', 'complete')
                        : p === 'Série de esmaltes'
                          ? badge('Concluído')
                          : p === 'Campanha de primavera'
                            ? badge('Em revisão', 'warn')
                            : badge('Em andamento', 'purple')) +
                      '</div>',
                  )
                  .join('') +
                '<div class="crewLoad">' +
                sm('<span class="end">' + t.load + '% ocupado</span>Carga semanal') +
                '<div><i style="width:' +
                t.load +
                '%"></i></div>' +
                sm(t.note) +
                '</div><div class="crewButtons">' +
                b('Abrir equipe', () => open(t), 'active') +
                b(icon('comment') + ' Chat', () =>
                  modal(
                    'Chat · ' + t.name,
                    area('crewText', '', 'Mensagem').replace('<textarea', '<textarea required'),
                    () => done('Mensagem simulada'),
                  ),
                ) +
                '</div>',
              4,
              'crewTile ' + (t.client ? 'external' : 'internal'),
            ),
          )
          .join('');
        const agenda = card(
          'agenda',
          '<span class="end"><a href="/catalogo/aplicacoes/agenda">Agenda →</a></span>Agenda das equipes' +
            sm('Hoje'),
          [
            ['09:00', 'Reunião diária', 0, 6],
            ['13:30', 'Revisão de portfólio', 0, 4],
            ['16:00', 'Kaya — Aprovação do site v2', 2, 3],
            ['17:30', 'Reunião semanal Nordic', 1, 4],
          ]
            .filter(([, , i]) => crews[i].joined)
            .map(
              ([time, title, i, n]) =>
                '<div class="accountLine">' +
                grow(sm(time) + title + sm(crews[i].name + ' · ' + n + ' pessoas')) +
                '</div>',
            )
            .join(''),
          12,
          'accountActivity',
        );
        const suggestions = card(
          'sugestoes',
          'Equipes sugeridas',
          available
            .map(
              (t) =>
                '<div class="accountLine"><span class="crewLetter">' +
                t.name[0] +
                '</span>' +
                grow(t.name + sm(t.note)) +
                b('Entrar', () => change(t), 'active', 'Entrar em ' + t.name) +
                '</div>',
            )
            .join('') || sm('Você participa de todas as equipes.'),
        );
        return only
          ? summary + cards + agenda + suggestions
          : '<div class="profileColumn">' +
              summary +
              '<div class="profileMetrics">' +
              cards +
              '</div></div><div class="profileColumn">' +
              agenda +
              suggestions +
              '</div>';
      }

      const route = (slug, title) => '<a href="/catalogo/paginas/usuarios/' + slug + '">' + title + '</a>';
      const more = (slug, label) => '<span class="end">' + route(slug, label + ' →') + '</span>';
      const copy = async (value) => {
        try {
          await navigator.clipboard.writeText(value);
          done('Copiado');
        } catch {
          modal('Copiar', field('copy', 'Texto', value, 'text', 'readonly'));
          $('dialog input').select();
        }
      };
      const contact = (k, value, desc, action) =>
        '<div class="accountLine"><span class="disc">' +
        icon(k) +
        '</span>' +
        grow(value + sm(desc)) +
        action +
        '</div>';
      const people = [
        ['Olivia Lane', 'Diretora do estúdio', 12, 4],
        ['Lena Holm', 'Nordic Thread · cliente', 4, 5],
        ['Leo Park', 'Designer', 9, 1],
        ['Marco Ruiz', 'Kaya Ceramics · cliente', 3, 3],
        ['Sara Ortiz', 'Retocadora', 7, 0],
        ['Jon Reyes', 'Fotógrafo', 6, 2],
      ];
      const work = [
        ['Site v2', 'Kaya Ceramics · out. 2026', 'Publicado'],
        ['Lookbook de parkas', 'Fjord Outdoor · set. 2026', 'Em andamento'],
        ['Renovação da marca', 'Lumen Coffee · ago. 2026', 'Publicado'],
        ['Série de esmaltes', 'Kaya Ceramics · jul. 2026', 'Concluído'],
        ['Lançamento de óculos', 'Mira Optics · jun. 2026', 'Em andamento'],
      ];
      const teams = [
        ['Equipe de design', 'Líder · 6 pessoas', [4, 1, 0]],
        ['Nordic Thread', 'Membro · 4 pessoas', [5, 4, 2]],
        ['Kaya Ceramics', 'Membro · 3 pessoas', [3, 1, 4]],
      ];
      const badge = (t, c = '') => '<span class="secBadge ' + c + '">' + t + '</span>';
      const thumb = (i) => '<span class="workPhoto work' + i + '"></span>';
      const openCase = () =>
        modal(
          'Campanha de primavera',
          '<div class="casePhoto"></div>' +
            sm('Nordic Thread · out. 2026 · Em revisão') +
            'Identidade visual, catálogo e 12 versões para redes sociais · 248 fotos.',
        );
      const stats = (key, title, aside, body) =>
        card(key, '<span class="end">' + aside + '</span>' + title, body, 4, 'profileMetric');
      const activity = () => [
        [
          1,
          'Hoje · há 2 h',
          'Enviou 24 arquivos para ' +
            b('Nordic Thread / Spring KV', openCase, 'plain inlineCase') +
            row(thumb(5), thumb(6), thumb(7), b('+21', openCase, 'morePhotos')),
        ],
        [
          2,
          'Ontem',
          'Publicou “O novo site da Kaya está no ar” no Instagram e LinkedIn' +
            sm('Instagram · 1,2 mil curtidas · LinkedIn · 86 repostagens'),
        ],
        [
          3,
          '15 out.',
          'Comentou em ' +
            route('projetos', 'Fjord — Lookbook de parkas') +
            '<blockquote>“Tons mais quentes nas fotos 14 a 18. Vamos testar o fundo bege na capa.”</blockquote>',
        ],
        [1, '13 out.', 'Alterou Kaya — Site v2 para ' + badge('Publicado', 'complete')],
      ];
      return () => {
        const now = new Date().toLocaleTimeString('pt-BR', {
          timeZone: 'Europe/Berlin',
          hour: '2-digit',
          minute: '2-digit',
        });
        const header = only
          ? ''
          : '<header><h1>' +
            (isNetwork ? 'Conexões' : isProjects ? 'Projetos' : isTeams ? 'Equipes' : 'Perfil') +
            '</h1>' +
            sm('Pessoas · Alex Reyes') +
            '<div class="tools">' +
            route('lista', '← Todas as pessoas') +
            (isTeams || isProjects || isNetwork
              ? ''
              : '<a href="/catalogo/paginas/area-pessoal/editar-perfil">⚙ Editar meu perfil</a>') +
            '</div></header>';
        const hero = card(
          'perfil',
          'Alex Reyes',
          '<div class="studioBanner"></div><div class="profileLine"><div class="accountAvatar">' +
            face(3) +
            '</div>' +
            grow(
              '<h3>Líder de design · Equipe de design</h3><div class="profileName">Alex Reyes</div>' +
                sm('“Tons quentes de filme, tipografia autêntica, layouts serenos.”'),
            ) +
            '<div class="tools"><span class="localTime">' +
            icon('clock') +
            ' Berlim · ' +
            now +
            '</span>' +
            b(icon('person') + (following ? 'Seguindo' : 'Seguir'), () => {
              following = !following;
              draw();
            }) +
            b(icon('comment') + 'Mensagem', message, 'active') +
            '</div></div><div class="profileFacts">' +
            [
              ['Projetos', 7],
              ['Avaliação dos clientes', '4,9 <span class="stars">☆</span>'],
              ['Seguidores', following ? 127 : 126],
              ['No estúdio desde', 2024],
            ]
              .map(([k, v]) => '<div>' + sm(k) + v + '</div>')
              .join('') +
            '</div><nav aria-label="Perfil de Alex"><a aria-current="page" href="/catalogo/paginas/usuarios/perfil">' +
            icon('person') +
            ' Perfil</a>' +
            route('equipes', icon('people') + ' Equipes ' + badge(currentTeams().length)) +
            route('projetos', icon('grid') + ' Projetos ' + badge(7)) +
            route(
              'conexoes-do-perfil',
              icon('clip') + ' Conexões ' + badge(isNetwork ? connected().length : 12),
            ) +
            '</nav>',
          12,
          'wide profileHero',
        );
        if (isTeams || isProjects || isNetwork) {
          const href =
            'href="/catalogo/paginas/usuarios/' +
            (isNetwork ? 'conexoes-do-perfil' : isTeams ? 'equipes' : 'projetos') +
            '"';
          return (
            header +
            hero.replace('aria-current="page"', '').replace(href, 'aria-current="page" ' + href) +
            (isNetwork ? networkPage() : isTeams ? teamPage() : projectPage())
          );
        }
        const about = card(
          'sobre',
          'Sobre　' + badge('Admin · nível 3', 'primary'),
          '<p>Lidera o design da Nordic Thread e da Kaya. Gosta de tons quentes de filme, tipografia autêntica e layouts serenos.</p><dl>' +
            [
              ['Idiomas', 'Inglês, alemão'],
              ['Fuso horário', 'Berlim · CET'],
              ['Expediente', '9h–18h · seg. a sex.'],
              ['No estúdio desde', 'Março de 2024'],
              ['Crachá', 'AV-0230'],
            ]
              .map(([k, v]) => '<dt>' + k + '</dt><dd>' + v + '</dd>')
              .join('') +
            '</dl>' +
            contact(
              'envelope',
              saved.email,
              'E-mail',
              tool('copy', 'Copiar e-mail', () => copy(saved.email)),
            ) +
            contact(
              'phone',
              saved.phone,
              'Telefone · horário comercial',
              '<a class="round" aria-label="Ligar para Alex" href="tel:+493055501840">' +
                icon('phone') +
                '</a>',
            ) +
            contact('comment', '@alex', 'Chat do estúdio', b('↗', message, 'round', 'Conversar com Alex')) +
            contact(
              'clip',
              'avava.studio/team/alex',
              'Link do perfil',
              tool('copy', 'Copiar link do perfil', () =>
                copy(location.origin + '/catalogo/paginas/usuarios/perfil'),
              ),
            ),
        );
        const skills = card(
          'competencias',
          'Competências' + sm('Projetos por competência'),
          L('Direção de arte|Tratamento de cor|Tipografia')
            .map(
              (t, i) =>
                '<div class="skillCount"><span class="end">' +
                [24, 18, 12][i] +
                '</span>' +
                t +
                '<div class="projectTrack"><div style="width:' +
                (100 - 25 * i) +
                '%"></div></div></div>',
            )
            .join('') +
            '<div class="skills">' +
            L('Figma|Sistemas de marca|Lookbooks|Animação')
              .map((t) => '<span>' + t + '</span>')
              .join('') +
            '</div>',
        );
        const groups = card(
          'equipes',
          more('equipes', 'Ver todas') + 'Equipes',
          teams
            .map(
              ([name, sub, ids]) =>
                '<div class="accountLine"><span class="projectLetter">' +
                name[0] +
                '</span>' +
                grow(name + sm(sub)) +
                '<div class="teamFaces">' +
                ids.map(face).join('') +
                '</div></div>',
            )
            .join(''),
        );
        const projects = stats(
          'projetos',
          'Projetos · 4º tri.',
          badge('+2', 'complete'),
          '<div class="projectNumbers"><div class="scoreRing" style="--score:78%"><b>78%</b></div><div>7' +
            sm('de 9 planejados') +
            '</div></div>' +
            sm('3 publicados, 4 em andamento'),
        );
        const tasks = stats(
          'tarefas',
          'Tarefas · outubro',
          '↗ 12%',
          '46<div class="weeklyBars">' +
            [8, 9, 8, 9, 7]
              .map((n, i) => {
                const late = [1, 0, 2, 1, 1][i];
                return (
                  '<div title="' +
                  n +
                  ' no prazo · ' +
                  late +
                  ' em atraso"><i style="height:' +
                  7 * late +
                  'px"></i><div style="height:' +
                  7 * n +
                  'px"></div></div>'
                );
              })
              .join('') +
            '</div>' +
            sm('41 no prazo · 5 em atraso · por semana'),
        );
        const rating = stats(
          'avaliacao',
          'Avaliação',
          '38 avaliações',
          '4,9 <span class="stars">★★★★★</span>' +
            [34, 3, 1]
              .map(
                (n, i) =>
                  '<div class="ratingLine">' +
                  (5 - i) +
                  '<div class="projectTrack"><div style="width:' +
                  (n / 38) * 100 +
                  '%"></div></div>' +
                  n +
                  '</div>',
              )
              .join(''),
        );
        const portfolio = card(
          'portfolio',
          more('projetos', 'Todos os projetos') +
            'Trabalhos em destaque' +
            sm('Selecionados por Alex para o perfil'),
          '<div class="featuredGrid"><article class="casePhoto"><div>' +
            badge('Nordic Thread') +
            ' ' +
            badge('Em revisão', 'attention') +
            '</div><div><h3>Destaque · out. 2026</h3>Campanha de primavera' +
            sm('Identidade visual, catálogo e 12 versões para redes sociais · 248 fotos') +
            b('Ver projeto →', openCase, 'active') +
            '</div></article><div>' +
            work
              .map(
                ([name, sub, status], i) =>
                  '<div class="accountLine">' +
                  thumb(i) +
                  grow(name + sm(sub)) +
                  badge(
                    status,
                    status === 'Publicado' ? 'complete' : status === 'Concluído' ? '' : 'progressing',
                  ) +
                  '</div>',
              )
              .join('') +
            '</div></div>',
        );
        const feed = card(
          'atividade',
          'Atividade' + sm('23 nesta semana'),
          '<div class="activityTabs">' +
            tabs('feed', L('Tudo|Projetos|Publicações|Comentários')) +
            '</div>' +
            activity()
              .filter(([type]) => !state.feed || state.feed === type)
              .map(([, when, body]) => '<div class="accountLine">' + grow(sm(when) + body) + '</div>')
              .join(''),
          12,
          'accountActivity',
        );
        const collaborators = card(
          'colaboradores',
          more('conexoes-do-perfil', 'Todos') + 'Colaboradores',
          people
            .map(
              ([name, job, n, i]) =>
                '<div class="accountLine">' + face(i) + grow(name + sm(job)) + sm(n + ' em comum') + '</div>',
            )
            .join(''),
        );
        if (only)
          return (
            hero + about + skills + groups + projects + tasks + rating + portfolio + feed + collaborators
          );
        return (
          header +
          hero +
          '<div class="profileColumn">' +
          about +
          skills +
          groups +
          '</div><div class="profileColumn"><div class="profileMetrics">' +
          projects +
          tasks +
          rating +
          '</div>' +
          portfolio +
          '<div class="profileBottom">' +
          feed +
          collaborators +
          '</div></div>'
        );
      };
    }
    const renderProfile = view >= 37 ? profile() : null;
    function connectionsPanel() {
      const categories = L('Todos|Agenda|Arquivos|Chat|Social|CRM');
      const accounts = ['Google', 'Apple', 'Microsoft'];
      const signed = new Set(['Google']);
      const apps = [
        [
          'Google Calendar',
          'google',
          1,
          'Conectado por Alex · Trabalho e ensaios · sincronizado há 2 min',
          'Ler calendários|Criar eventos',
        ],
        ['Slack', 'slack', 3, 'avava.slack.com · 14 mensagens hoje', 'Enviar mensagens|Definir status'],
        ['Figma', 'fig', 2, '23 arquivos vinculados a projetos', 'Ler arquivos'],
        [
          'Dropbox',
          'dropbox',
          2,
          '/Clients · última sincronização em 15 out.',
          'Ler arquivos|Enviar arquivos',
        ],
        [
          'Instagram',
          'instagram',
          4,
          '@avava.studio · 3 publicações agendadas',
          'Publicar posts|Ler métricas',
        ],
        ['LinkedIn', 'linkedin', 4, 'Página Avava Studio', 'Publicar posts'],
        ['Zoom', 'video', 1, '9 reuniões nesta semana', 'Criar reuniões'],
        ['Notion', 'notion', 2, 'Vincular páginas a projetos', 'Ler páginas'],
        ['Google Drive', 'drive', 2, 'Anexar arquivos do Drive', 'Ler arquivos'],
        ['HubSpot', 'people', 5, 'Sincronizar clientes e negócios', 'Ler contatos|Editar negócios'],
        ['Microsoft Teams', 'teams', 3, 'Notificações no Teams', 'Enviar mensagens'],
        ['Outlook Calendar', 'calendar', 1, 'Sincronização bidirecional', 'Ler calendários|Criar eventos'],
        ['Pinterest', 'pinterest', 4, 'Publicar pins', 'Publicar pins'],
        ['Behance', 'behance', 4, 'Compartilhar projetos finalizados', 'Publicar projetos'],
        ['Pipedrive', 'cash', 5, 'Negócios por cliente', 'Ler negócios'],
        ['Frame.io', 'film', 2, 'Revisar vídeos com clientes', 'Ler vídeos|Comentar'],
      ].map(([name, key, category, detail, permissions], id) => ({
        name,
        key,
        category,
        detail,
        permissions: L(permissions),
        id,
        connected: id < 7,
        expired: id === 3,
        paused: id === 5,
      }));
      const activity = [
        ['slack', 'Slack enviou 3 notificações para Alex', 'Há 10 min'],
        ['google', 'Google Calendar sincronizou 4 eventos', 'Há 2 min'],
        ['instagram', 'Instagram publicou “O novo site da Kaya está no ar”', 'Ontem'],
        ['dropbox', 'Falha ao sincronizar o Dropbox · acesso expirado', '15 out.'],
        ['fig', 'Figma vinculou 2 arquivos à Nordic Thread', '14 out.'],
        ['video', 'Zoom adicionou links a 3 reuniões', '13 out.'],
      ];
      const tokens = [
        ['Plugin do Figma', '9f2a', 0, 'Usado há 2 h · expira em 15 jan. 2027'],
        ['Script de relatórios', 'c41d', 1, 'Usado há 34 dias · expira em 5 nov. 2026'],
      ];
      const personal = view === 46;
      const grants = [
        ['Zapier', 'Ler projetos e criar tarefas · usado há 3 dias'],
        ['Make', 'Ler calendário · usado há 2 semanas'],
      ];
      if (personal) {
        const config = {
          google: ['olivia@avava.studio', '2 min', 'Sincronizar calendários', 'Trabalho|Ensaios|Pessoal', 3],
          slack: [
            'avava.slack.com · @olivia',
            '10 min',
            'Enviar ao Slack',
            'Menções|Mensagens de clientes|Prazos|Status da agenda',
            11,
          ],
          fig: [
            'Equipe Avava · 23 arquivos vinculados',
            '1 h',
            'Mostrar nos projetos',
            'Prévia de arquivos|Comentários',
            1,
          ],
          video: [
            'olivia@avava.studio',
            '5 h',
            'Novas reuniões',
            'Adicionar link do Zoom|Salvar gravações em Arquivos',
            1,
          ],
          notion: [
            'Espaço Avava',
            '3 dias',
            'Vincular aos projetos',
            'Briefings|Notas de reuniões',
            1,
            0,
            'Acesso expirado em 15 out. Os briefings dos projetos deixaram de ser atualizados.',
          ],
          dropbox: [
            'Conectado por Olivia · mar. 2024',
            '3 dias',
            'Sincronizar pastas',
            '/Clientes|/Arquivo|/Ensaios',
            5,
            14,
            'Token expirado em 15 out. Os arquivos dos clientes deixaram de sincronizar para todos.',
          ],
          instagram: [
            '@avava.studio · 3 publicações agendadas',
            '30 min',
            'Usar para',
            'Publicar posts|Métricas',
            3,
            4,
          ],
          linkedin: ['Página Avava Studio', '2 h', 'Usar para', 'Publicar posts|Métricas', 1, 4],
          people: ['avava-studio.hubspot.com', '45 min', 'Sincronizar', 'Clientes|Negócios|Contatos', 3, 6],
        };
        Object.assign(
          apps.find((a) => a.key === 'behance'),
          {
            name: 'Linear',
            key: 'grid',
            category: 5,
            detail: 'Tarefas vinculadas aos projetos',
            permissions: ['Ler tarefas'],
          },
        );
        for (const app of apps) {
          const [detail, when, group, options, mask, users, warning] = config[app.key] || [
            app.detail,
            '',
            'Sincronizar',
            app.permissions.join('|'),
            1,
          ];
          Object.assign(app, {
            detail,
            when: when ? 'há ' + when : 'agora',
            group,
            options: L(options),
            mask,
            users,
            warning,
            connected: !!when,
            expired: !!warning,
            paused: false,
          });
        }
        activity[0][1] = 'Slack enviou 3 notificações para você';
        activity.splice(
          4,
          2,
          ['notion', 'Acesso ao Notion expirado', '15 out.'],
          ['people', 'HubSpot importou 2 novos clientes', '14 out.'],
          ['fig', 'Figma vinculou 2 arquivos à Nordic Thread', '13 out.'],
        );
        tokens.splice(
          0,
          2,
          ['Relatório do estúdio', '7b1e', 0, 'Usado ontem · expira em jan. 2027'],
          ['Plugin do Figma', '9f2a', 1, 'Usado há 34 dias · expira em 5 nov. 2026'],
        );
      }
      let seq = 0,
        dirty = false;
      const log = (key, text) => {
        dirty = true;
        activity.unshift([key, text, 'Agora']);
      };
      const disc = (k) => '<span class="disc">' + icon(k) + '</span>';
      const tag = (t, c = '') => '<span class="secBadge ' + c + '">' + t + '</span>';
      const panel = (id, t, html, cls = '') => card(id, t, html, 12, 'securityCard ' + cls);
      const item = (k, t, d, tools = '') =>
        '<div class="accountLine">' + disc(k) + grow(t + sm(d)) + tools + '</div>';
      const permissionTags = (app) =>
        '<div class="scopes">' + app.permissions.map((t) => tag(t)).join('') + '</div>';
      const reconnect = (app) =>
        confirm('Reconectar ' + app.name, () => {
          app.expired = app.paused = false;
          app.detail = '/Clients · sincronizado agora';
          log(app.key, app.name + ' reconectado');
        });
      const toggle = (app) => {
        app.paused = !app.paused;
        log(app.key, app.name + (app.paused ? ' pausado' : ' retomado'));
        draw();
      };
      root.oninput = (e) => {
        if (e.target.type === 'search') {
          query = e.target.value;
          draw();
        }
      };
      root.onchange = (e) => {
        const el = e.target;
        if (el.dataset.service != null) {
          const app = apps[+el.dataset.service];
          app.mask ^= 1 << Number(el.value);
          log(app.key, app.name + ' · ' + app.options[+el.value] + (el.checked ? ' ativado' : ' desativado'));
          draw();
          $('[data-service="' + el.dataset.service + '"][value="' + el.value + '"]')?.focus({
            preventScroll: true,
          });
          return;
        }
        if (el.dataset.app == null) return;
        toggle(apps[+el.dataset.app]);
        $('[data-app="' + el.dataset.app + '"]')?.focus({ preventScroll: true });
      };
      const manage = (app) =>
        modal(
          app.name,
          sm('Permissões de demonstração') + permissionTags(app),
          null,
          '',
          b(app.paused ? 'Retomar' : 'Pausar', () => toggle(app)) +
            b(
              'Desconectar',
              () =>
                confirm('Desconectar ' + app.name, () => {
                  app.connected = false;
                  log(app.key, app.name + ' desconectado');
                }),
              'warn',
            ),
        );
      function appRow(app) {
        const status = app.expired
          ? tag('Requer atenção', 'attention')
          : app.paused
            ? tag('Pausado')
            : tag('Conectado', 'complete');
        const warning = app.expired
          ? '<div class="expired">' +
            icon('alert') +
            grow('O acesso expirou em 15 out. A sincronização de /Clients foi interrompida.') +
            b('Reconectar', () => reconnect(app), 'active') +
            '</div>'
          : '';
        return (
          '<div class="accountLine">' +
          disc(app.key) +
          grow(app.name + ' ' + status + sm(app.detail) + permissionTags(app) + warning) +
          '<label class="securitySwitch"><input type="checkbox" role="switch" aria-label="Ativar ' +
          app.name +
          '" data-app="' +
          app.id +
          '" ' +
          (app.paused ? '' : 'checked') +
          '></label>' +
          b('···', () => manage(app), 'appOptions', 'Opções de ' + app.name) +
          '</div>'
        );
      }
      const connect = (app) =>
        modal(
          'Conectar ' + app.name + '?',
          sm('Simulação local com estas permissões') + permissionTags(app),
          () => {
            app.connected = true;
            app.paused = app.expired = false;
            if (personal) app.when = 'agora';
            else app.detail = 'Conectado por Alex · agora';
            log(app.key, app.name + ' conectado');
            done('Conexão simulada com ' + app.name);
          },
          'Confirmar',
        );
      const rights = ['Leitura', 'Leitura e escrita'];
      const newToken = () =>
        modal(
          'Novo token de demonstração',
          field('tokenName', 'Nome do token', '', 'text', 'required maxlength="60" pattern=".*\\S.*"') +
            '<label>Permissão' +
            select('scope', rights) +
            '</label>' +
            sm('O identificador é fictício e não permite acesso à API.'),
          (v) => {
            tokens.push([
              v.tokenName.trim(),
              String(++seq).padStart(4, '0'),
              +v.scope,
              'Nunca usado · expira em 90 dias',
            ]);
            log('key', 'Token de demonstração criado');
            done('Token fictício criado');
          },
          'Criar token',
        );
      function personalPage(linked, available, filtered, login, tokenPanel) {
        const pending = linked.filter((a) => a.expired);
        function restore(a) {
          a.expired = a.paused = false;
          a.when = 'agora';
          log(a.key, a.name + ' reconectado');
        }
        const summary = panel(
          'estado',
          'Resumo de conexões',
          '<div class="accountLine" role="status">' +
            disc('plug') +
            grow(
              '<span class="eyebrow">Conectados</span><div>' +
                linked.length +
                (linked.length === 1 ? ' aplicativo conectado' : ' aplicativos conectados') +
                '</div>' +
                sm(
                  pending.length
                    ? pending.length + ' com pendências · ' + pending.map((a) => a.name).join(', ')
                    : 'Nenhuma pendência',
                ),
            ) +
            (pending.length
              ? b(
                  icon('fix') + 'Corrigir tudo',
                  () =>
                    confirm('Reconectar ' + pending.map((a) => a.name).join(' e '), () =>
                      pending.forEach(restore),
                    ),
                  'active',
                )
              : '') +
            '</div>',
        );
        function integration(a) {
          const sync = () => {
            if (a.expired) return confirm('Reconectar ' + a.name, () => restore(a));
            a.when = 'agora';
            log(a.key, a.name + ' sincronizado');
            done(a.name + ' sincronizado agora');
          };
          return (
            '<div class="integrationRow"><div class="accountLine">' +
            disc(a.key) +
            grow(
              a.name +
                ' ' +
                (a.expired
                  ? tag('Requer atenção', 'attention')
                  : a.paused
                    ? tag('Pausado')
                    : tag('Conectado', 'complete')) +
                (a.users ? ' ' + tag(a.users + ' pessoas') : '') +
                sm(a.detail + ' · sincronizado ' + a.when),
            ) +
            b(
              icon('sync') + (a.paused ? 'Retomar' : 'Sincronizar agora'),
              () => (a.paused ? toggle(a) : sync()),
              '',
              'Sincronizar ' + a.name,
            ) +
            b('···', () => manage(a), 'appOptions', 'Opções de ' + a.name) +
            '</div>' +
            (a.expired
              ? '<div class="expired">' +
                icon('alert') +
                grow(a.warning) +
                b('Reconectar', sync, 'active', 'Reconectar ' + a.name) +
                '</div>'
              : '') +
            '<div class="appPrefs"><div class="eyebrow">' +
            a.group +
            '</div><div class="syncOptions">' +
            a.options
              .map(
                (opt, i) =>
                  '<label class="securitySwitch"><input type="checkbox" role="switch" data-service="' +
                  a.id +
                  '" value="' +
                  i +
                  '" ' +
                  (a.mask & (1 << i) ? 'checked' : '') +
                  '>' +
                  opt +
                  '</label>',
              )
              .join('') +
            '</div><div class="scopeList">Permissões ' +
            a.permissions.map((p) => tag(p)).join('') +
            '</div></div></div>'
          );
        }
        const ordered = (list, keys) =>
          list.slice().sort((a, b) => keys.indexOf(a.key) - keys.indexOf(b.key));
        const group = (studio, title, subtitle) =>
          panel(
            studio ? 'integracoes' : 'aplicativos',
            title + sm(subtitle),
            ordered(
              linked.filter((a) => !!a.users === studio),
              L('google|slack|fig|video|notion|dropbox|instagram|linkedin|people'),
            )
              .map(integration)
              .join('') || 'Nenhum aplicativo conectado.',
          );
        const catalog = panel(
          'catalogo',
          'Explorar' + sm(available.length + ' aplicativos disponíveis para o Avava'),
          '<div class="browseTools"><div class="browseTabs">' +
            tabs('category', categories) +
            '</div><div class="appSearch">' +
            icon('search') +
            search('Buscar aplicativos') +
            '</div></div><div class="basicFields">' +
            (ordered(filtered, L('drive|teams|calendar|pinterest|film|cash|grid'))
              .map((a) =>
                item(
                  a.key,
                  a.name,
                  categories[a.category] + ' · ' + a.detail,
                  b('Conectar', () => connect(a), 'active', 'Conectar ' + a.name),
                ),
              )
              .join('') || 'Nenhum aplicativo encontrado.') +
            '</div>',
        );
        const third = panel(
          'terceiros',
          'Acesso de terceiros' + sm('Aplicativos que usam sua conta via OAuth'),
          grants
            .map(([name, detail], i) =>
              item(
                name === 'Zapier' ? 'bolt' : 'share',
                name,
                detail,
                b(
                  'Revogar',
                  () =>
                    confirm('Revogar acesso de ' + name, () => {
                      grants.splice(i, 1);
                      log('key', 'Acesso de ' + name + ' revogado');
                    }),
                  'warn',
                  'Revogar ' + name,
                ),
              ),
            )
            .join('') || 'Nenhum acesso ativo.',
        );
        const recent = panel(
          'atividade',
          'Atividade' + sm('Últimos 7 dias'),
          activity
            .map(
              ([, text, time]) =>
                '<div class="syncEvent ' +
                (time === '15 out.' ? 'issue' : '') +
                '">' +
                sm(time) +
                E(text) +
                '</div>',
            )
            .join(''),
        );
        return (
          personalHeader(4, 'Conexões', 'Olivia Lane', 'olivia@avava.studio') +
          '<div class="fieldsStack">' +
          summary +
          group(false, 'Meus aplicativos', 'Integrações pessoais que afetam apenas você') +
          group(
            true,
            'Integrações do estúdio',
            'Somente a proprietária pode alterar · compartilhadas com toda a equipe',
          ) +
          catalog +
          '</div><div class="summaryStack">' +
          login +
          third +
          tokenPanel +
          recent +
          '</div>'
        );
      }
      return () => {
        const linked = apps.filter((a) => a.connected),
          available = apps.filter((a) => !a.connected);
        const filtered = available.filter(
          (a) =>
            (!state.category || state.category === a.category) &&
            matches(a.name + ' ' + a.detail + ' ' + categories[a.category]),
        );
        const login = panel(
          'entrada',
          personal
            ? 'Entrar com' + sm('Você também tem uma senha')
            : 'Contas de acesso' + sm('Como Alex entra no estúdio · também há uma senha definida'),
          accounts
            .map((name) => {
              const on = signed.has(name),
                action = on ? 'Desconectar' : 'Conectar',
                k = name.toLowerCase();
              return item(
                k,
                name + (name === [...signed][0] ? ' ' + tag('Principal', 'primary') : ''),
                on ? (personal ? 'olivia@avava.studio' : E(saved.email)) : 'Sem conexão',
                b(
                  action,
                  () =>
                    confirm(action + ' ' + name, () => {
                      if (on) signed.delete(name);
                      else signed.add(name);
                      log(k, 'Conta ' + name + (on ? ' desconectada' : ' conectada'));
                    }),
                  personal && !on ? 'active' : '',
                  action + ' ' + name,
                ),
              );
            })
            .join(''),
        );
        const connected = panel(
          'integracoes',
          'Aplicativos conectados' + sm('O que cada aplicativo pode fazer em nome de Alex'),
          linked.map(appRow).join('') || 'Nenhum aplicativo conectado.',
        );
        const catalog = panel(
          'disponiveis',
          'Disponíveis' + sm(available.length + ' aplicativos disponíveis para o Avava'),
          '<div class="appSearch">' +
            icon('search') +
            search('Buscar aplicativos') +
            '</div><div class="appFilters">' +
            tabs('category', categories) +
            '</div><div class="basicFields">' +
            (filtered
              .map((a) =>
                item(
                  a.key,
                  a.name,
                  categories[a.category] + ' · ' + a.detail,
                  b('Conectar', () => connect(a), '', 'Conectar ' + a.name),
                ),
              )
              .join('') || 'Nenhum aplicativo encontrado.') +
            '</div>',
        );
        const tokenPanel = panel(
          personal ? 'chaves' : 'tokens',
          '<span class="secAction">' +
            b(icon('plus') + 'Novo token', newToken) +
            '</span>Tokens de API' +
            sm(
              personal
                ? 'Tokens pessoais para scripts e plugins'
                : 'Tokens pessoais para scripts e plugins · somente administradores',
            ),
          tokens
            .map(([name, id, scope, detail], i) =>
              item(
                'key',
                E(name) + ' <code>avk_••••' + id + '</code> ' + tag(rights[scope], scope ? 'attention' : ''),
                detail,
                b(
                  'Revogar',
                  () =>
                    confirm('Revogar token de ' + name, () => {
                      tokens.splice(i, 1);
                      log('key', 'Token de demonstração revogado');
                    }),
                  'warn',
                  'Revogar ' + name,
                ),
              ),
            )
            .join('') || 'Nenhum token ativo.',
        );
        if (personal) return personalPage(linked, available, filtered, login, tokenPanel);
        const summary = panel(
          'resumo',
          sm('Aplicativos conectados') +
            linked.length +
            (linked.length === 1 ? ' aplicativo conectado' : ' aplicativos conectados') +
            sm(
              linked.some((a) => a.expired)
                ? '1 requer atenção · acesso ao Dropbox expirado'
                : 'Nenhuma pendência',
            ),
          '<div class="serviceIcons">' +
            linked.map((a) => b(icon(a.key), () => manage(a), 'active', 'Gerenciar ' + a.name)).join('') +
            '</div>',
          'securityScore',
        );
        const recent = panel(
          'atividade',
          'Atividade' + sm('Últimos 7 dias'),
          activity
            .slice(0, 6)
            .map(([k, t, d]) => item(k, t, d))
            .join(''),
        );
        const footer = card(
          'rodape',
          'Salvar conexões',
          '<div class="saveStatus" role="status">' +
            (dirty ? 'Alterações não salvas' : 'Todas as alterações salvas') +
            '</div><div class="tools">' +
            back +
            b(
              icon('check') + 'Salvar alterações',
              () => {
                dirty = false;
                done('Conexões salvas nesta demonstração');
              },
              'active',
            ) +
            '</div>',
          12,
          'wide accountSave',
        );
        return (
          '<div class="fieldsStack">' +
          login +
          connected +
          catalog +
          tokenPanel +
          '</div><div class="summaryStack">' +
          summary +
          recent +
          '</div>' +
          footer
        );
      };
    }
    const connections = view === 36 ? connectionsPanel() : null;
    function notificationsPanel() {
      const channels = L('No app|E-mail|Push'),
        presets = L('Tudo|Recomendado|Focado|Mínimo'),
        frequencies = L('Desligado|Diário|Semanal');
      const hours = range(24).map((i) => String(i).padStart(2, '0') + ':00');
      // Channel order is app, email, push. Each event has a suggested selection and estimated weekly frequency.
      const groups = [
        [
          'Projetos',
          [
            ['Adição a um projeto', 'Alguém adiciona Alex a um projeto', '110', false, 4],
            ['Mudanças de status', 'Projetos que Alex gerencia ou acompanha', '101', false, 13],
            ['Prazo em 24 horas', 'Tarefas e projetos de Alex', '111', true, 6],
          ],
        ],
        [
          'Agenda',
          [
            ['Convites para reuniões', 'Novos eventos e alterações', '110', false, 12],
            ['10 minutos antes', 'Lembrete antes de cada evento', '101', true, 30],
            ['Conflito de horários', 'Dois eventos se sobrepõem', '111', true, 3],
          ],
        ],
        [
          'Conversas',
          [
            ['Mensagens diretas', 'Conversas individuais', '101', false, 57],
            ['Menções', '@nome em qualquer canal', '111', true, 18],
            ['Mensagens de clientes', 'Mensagens enviadas por convidados', '111', true, 14],
          ],
        ],
        [
          'Publicações',
          [
            ['Publicação realizada', 'Conteúdo agendado publicado', '100', false, 17],
            ['Falha na publicação', 'Um canal rejeitou uma publicação', '111', true, 2],
          ],
        ],
        [
          'Cobrança',
          [
            ['Nova fatura', 'Uma fatura está disponível', '110', false, 1],
            ['Falha no pagamento', 'A cobrança não foi concluída', '111', true, 1],
            ['Poucas licenças disponíveis', 'Restam duas licenças ou menos', '110', false, 1],
          ],
        ],
        [
          'Segurança',
          [
            ['Acesso em novo dispositivo', 'Sempre enviado para proteger a conta', '111', true, 2],
            ['Redefinição de senha ou 2FA', 'Sempre enviado', '111', true, 1],
          ],
          true,
        ],
      ];
      const devices = [
        ['mobile', 'iPhone 15 · App Avava', 'Último push há 12 min'],
        ['screen', 'Chrome · MacBook Pro', 'Navegador · último envio há 2 h'],
        ['mobile', 'iPad Air · App Avava', 'Sem uso há 34 dias'],
      ];
      const mask = (event, preset) =>
        ['111', event[2], event[3] ? '111' : '100', event[3] ? '100' : '000'][preset];
      const defaults = (i) =>
        groups.map(([, rows, locked]) => rows.map((e) => (locked ? '111' : mask(e, i))));
      const p = {
        matrix: defaults(1),
        digest: 1,
        hour: 8,
        start: 20,
        end: 8,
        weekend: true,
        important: true,
      };
      let baseline = JSON.stringify(p),
        pauseUntil = 0;
      const status = () =>
        JSON.stringify(p) === baseline ? 'Todas as alterações salvas' : 'Alterações não salvas';
      const panel = (id, t, body, cls = '') => card(id, t, body, 12, 'securityCard ' + cls);
      const time = (key, label) =>
        '<label>' +
        label +
        select(key, hours, p[key]).replace('aria-label="00:00"', 'aria-label="' + label + '"') +
        '</label>';
      const toggle = (key, t, d) =>
        '<label class="securitySwitch"><input name="' +
        key +
        '" type="checkbox" role="switch" ' +
        (p[key] ? 'checked' : '') +
        '>' +
        grow(t + sm(d)) +
        '</label>';
      const count = (bits) => bits.join('').split('1').length - 1;
      function group([name, events, locked], g) {
        const values = p.matrix[g],
          n = count(values);
        const modes = [
          events.map(() => '111'),
          events.map((e) => (e[3] ? '111' : '000')),
          events.map(() => '000'),
        ];
        const mode = modes.findIndex((m) => m.join() === values.join()) + 1;
        const menu = locked
          ? ''
          : select(
              'group' + g,
              ['Personalizado', 'Tudo', 'Só importantes', 'Desligado'],
              mode,
              'data-group="' + g + '"',
            )
              .replace('aria-label="Personalizado"', 'aria-label="' + name + '"')
              .replace('value="0"', 'value="0" disabled');
        return (
          '<tbody><tr class="groupTitle"><th colspan="4"><div>' +
          strong(name) +
          sm(locked ? 'Sempre ativo · não pode ser desativado' : n + ' de ' + events.length * 3 + ' ativos') +
          menu +
          '</div></th></tr>' +
          events
            .map(
              ([title, detail, , important], i) =>
                '<tr><td>' +
                title +
                (important && !locked ? ' <span class="secBadge attention">Importante</span>' : '') +
                sm(detail) +
                '</td>' +
                channels
                  .map(
                    (channel, j) =>
                      '<td data-channel="' +
                      channel +
                      '"><input type="checkbox" name="event-' +
                      g +
                      '-' +
                      i +
                      '-' +
                      j +
                      '" aria-label="' +
                      title +
                      ' · ' +
                      channel +
                      '" ' +
                      (values[i][j] === '1' ? 'checked ' : '') +
                      (locked ? 'disabled' : '') +
                      '></td>',
                  )
                  .join('') +
                '</tr>',
            )
            .join('') +
          '</tbody>'
        );
      }
      root.oninput = null;
      root.onchange = ({ target: el }) => {
        const key = el.name;
        if (key.startsWith('event-')) {
          const [, g, i, j] = key.split('-').map(Number);
          if (groups[g][2]) return;
          const bits = p.matrix[g][i].split('');
          bits[j] = el.checked ? '1' : '0';
          p.matrix[g][i] = bits.join('');
        } else if (el.dataset.group != null) {
          const g = +el.dataset.group;
          if (groups[g][2] || !+el.value) return;
          p.matrix[g] = groups[g][1].map((e) =>
            +el.value === 1 || (+el.value === 2 && e[3]) ? '111' : '000',
          );
        } else if (Object.hasOwn(p, key)) p[key] = el.type === 'checkbox' ? el.checked : +el.value;
        else return;
        draw();
        $('[name="' + key + '"]')?.focus({ preventScroll: true });
      };
      function pause(i) {
        const now = new Date();
        pauseUntil =
          i === 1
            ? new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime()
            : Date.now() + (i === 0 ? 1 : 168) * 3600000;
        const until = pauseUntil;
        setTimeout(
          () => {
            if (root.isConnected && pauseUntil === until && $('.notices')) draw();
          },
          until - Date.now() + 100,
        );
        draw();
      }
      return () => {
        const preset = presets.findIndex((_, i) => JSON.stringify(defaults(i)) === JSON.stringify(p.matrix));
        const matrix = panel(
          'preferencias',
          'Eventos e canais' + sm('Escolha onde receber cada tipo de atualização'),
          '<div class="activityTabs">' +
            row(
              ...presets.map((t, i) =>
                b(
                  t,
                  () => {
                    p.matrix = defaults(i);
                    draw();
                  },
                  preset === i ? 'active' : '',
                ),
              ),
            ) +
            '</div><div class="noticeScroll"><table aria-label="Preferências de notificações"><thead><tr><th>Evento</th>' +
            channels.map((t) => '<th>' + t + '</th>').join('') +
            '</tr></thead>' +
            groups.map(group).join('') +
            '</table></div>',
        );
        const digest = panel(
          'resumo',
          'Resumo por e-mail' + sm('Um resumo em vez de vários e-mails'),
          '<div class="choices digestOptions">' +
            frequencies
              .map((t, i) =>
                b(
                  t,
                  () => {
                    p.digest = i;
                    draw();
                  },
                  p.digest === i ? 'chosen' : '',
                ),
              )
              .join('') +
            '</div>' +
            (p.digest
              ? '<div class="digestBody"><div>' +
                time('hour', 'Enviar às') +
                sm('E-mails sem prioridade são agrupados no resumo.') +
                '</div><div class="digestSample">' +
                row(
                  '<span class="projectLetter">A</span>',
                  grow(
                    (p.digest === 1 ? 'Seu dia' : 'Sua semana') +
                      ' no Avava · 9 atualizações' +
                      sm(
                        'Para ' +
                          E(saved.email) +
                          ' · ' +
                          (p.digest === 1 ? 'diariamente' : 'às segundas') +
                          ' às ' +
                          hours[p.hour],
                      ),
                  ),
                ) +
                '<ul><li>3 novas mensagens em Nordic Thread e Kaya</li><li>2 projetos mudaram de status · Fjord em revisão</li><li>4 reuniões · primeira às 09:00</li></ul></div></div>'
              : 'Os e-mails serão enviados individualmente.'),
        );
        const quiet = panel(
          'silencio',
          'Horário de silêncio' +
            sm(
              (p.start === p.end
                ? 'Sem pausa diária'
                : 'Push e e-mail aguardam das ' + hours[p.start] + ' às ' + hours[p.end]) +
                (p.weekend ? ' · pausa no fim de semana' : ''),
            ),
          '<div class="timeTrack" dir="ltr">' +
            range(24)
              .map(
                (h) =>
                  '<i class="' +
                  ((p.start > p.end ? h >= p.start || h < p.end : h >= p.start && h < p.end) ? 'quiet' : '') +
                  '"></i>',
              )
              .join('') +
            '</div><div class="timeAxis" dir="ltr">' +
            L('00|06|12|18|24').map(sm).join('') +
            '</div><div class="basicFields">' +
            time('start', 'Das') +
            time('end', 'Até') +
            '</div>' +
            toggle('weekend', 'Silenciar no fim de semana', 'Sábado e domingo, o dia todo') +
            toggle(
              'important',
              'Permitir avisos importantes',
              'Itens marcados como importantes chegam mesmo durante o silêncio.',
            ),
        );
        const paused = pauseUntil > Date.now();
        const totals = channels.map((_, j) =>
          groups.reduce(
            (sum, [, rows, locked], g) =>
              sum +
              rows.reduce((s, e, i) => s + ((!paused || locked) && p.matrix[g][i][j] === '1' ? e[4] : 0), 0),
            0,
          ),
        );
        const volume = panel(
          'volume',
          sm('Visão geral') +
            '≈ ' +
            Math.round(totals.reduce((a, v) => a + v, 0) / 7) +
            ' notificações por dia' +
            sm(paused ? 'Somente alertas de segurança' : 'Estimativa por canal para a semana'),
          channels
            .map(
              (t, j) =>
                '<div class="accountLine">' +
                icon(['screen', 'envelope', 'mobile'][j]) +
                grow(t) +
                sm(
                  totals[j] +
                    (j === 1 && p.digest ? ' · resumo ' + frequencies[p.digest].toLowerCase() : ' na semana'),
                ) +
                '</div>',
            )
            .join('') +
            '<div class="pauseBox">' +
            (paused
              ? sm(
                  'Pausa até ' +
                    new Date(pauseUntil).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }),
                ) +
                b(
                  'Retomar',
                  () => {
                    pauseUntil = 0;
                    draw();
                  },
                  'active',
                )
              : sm('Pausar notificações') +
                row(...L('1 hora|Até amanhã|1 semana').map((t, i) => b(t, () => pause(i), 'active')))) +
            '</div>',
          'securityScore',
        );
        const push = panel(
          'dispositivos',
          '<small class="end">' + devices.length + ' dispositivos</small>Dispositivos para push',
          devices
            .map(
              (d, i) =>
                '<div class="accountLine"><span class="disc">' +
                icon(d[0]) +
                '</span>' +
                grow(d[1] + sm(d[2])) +
                tool('send', 'Testar ' + d[1], () => {
                  d[2] = 'Teste simulado agora';
                  done('Teste local · nenhum push enviado');
                }) +
                tool('cross', 'Remover ' + d[1], () =>
                  confirm('Remover ' + d[1], () => devices.splice(i, 1)),
                ) +
                '</div>',
            )
            .join('') || 'Nenhum dispositivo cadastrado.',
        );
        const examples = [
          [2, 2, face(0), 'Lena (Nordic Thread) · Podemos ver as 4 fotos extras hoje?', 'Há 4 min'],
          [1, 1, 'calendar', 'A revisão do portfólio começa em 10 minutos', 'Há 1 h'],
          [2, 1, face(4), 'Olivia mencionou Alex em #kaya-website', 'Há 2 h'],
          [0, 1, 'grid', 'Fjord — Lookbook em revisão', 'Há 3 h'],
          [3, 0, 'send', '“O novo site da Kaya está no ar” foi publicado', 'Ontem'],
        ];
        let unread = 0;
        const samples = examples
          .map(([g, i, k, t, d], idx) => {
            const targets = channels.filter((_, j) => p.matrix[g][i][j] === '1');
            if (!targets.length || paused) return '';
            if (idx < 3) unread++;
            return (
              '<div class="accountLine">' +
              (k.startsWith('<') ? k : '<span class="disc">' + icon(k) + '</span>') +
              grow(t + sm(d + ' · ' + targets.join(', '))) +
              (idx < 3 ? '<i class="unreadDot"></i>' : '') +
              '</div>'
            );
          })
          .join('');
        const preview = panel(
          'previa',
          '<span class="end secBadge primary">' + unread + ' não lidas</span>O que Alex recebe',
          samples || 'Nenhum aviso nesta prévia.',
        );
        const footer = card(
          'rodape',
          'Salvar preferências',
          '<div class="saveStatus" role="status">' +
            status() +
            '</div><div class="tools">' +
            back +
            b(
              icon('check') + 'Salvar alterações',
              () => {
                baseline = JSON.stringify(p);
                done('Preferências salvas nesta demonstração');
              },
              'active',
            ) +
            '</div>',
          12,
          'wide accountSave',
        );
        return (
          '<div class="fieldsStack">' +
          matrix +
          digest +
          quiet +
          '</div><div class="summaryStack">' +
          volume +
          push +
          preview +
          '</div>' +
          footer
        );
      };
    }
    const notices = view === 35 ? notificationsPanel() : null;
    function billingPanel() {
      const plans = ['Solo', 'Studio', 'Agency'],
        prices = [12, 18, 28],
        limits = [3, 50, Infinity];
      const months = L('Jun|Jul|Ago|Set|Out|Nov|Dez');
      const invoices = [216, 234, 234, 252, 270, 270].map((amount, i) => ({
        amount,
        id: 'INV-2026-' + String(i + 6).padStart(3, '0'),
        month: months[i],
        days: [30, 31, 31, 30, 31, 30][i],
        paid: i !== 5,
      }));
      const pending = invoices[5];
      const cards = [
        ['Visa', '4242', '11/26'],
        ['Mastercard', '8812', '03/28'],
      ];
      const details = {
        company: 'Avava Studio GmbH',
        vat: 'DE 318 445 210',
        address: 'Torstraße 109, 10119 Berlim',
        billingEmail: 'billing@avava.studio',
      };
      let plan = 1,
        seats = 15,
        annual = false,
        canceled = false,
        member = 'paid',
        serial = 5120;
      const snapshot = () => JSON.stringify([details, seats, annual, plan, member, canceled, cards]);
      let baseline = snapshot();
      const status = () => (baseline === snapshot() ? 'Todas as alterações salvas' : 'Alterações não salvas');
      root.oninput = (e) => {
        const el = e.target;
        if (!Object.hasOwn(details, el.name)) return;
        details[el.name] = el.value;
        const label = $('.saveStatus');
        if (label) label.textContent = status();
      };
      const money = (n, full = false) =>
        '€' +
        n.toLocaleString('pt-BR', {
          minimumFractionDigits: full || !Number.isInteger(n) ? 2 : 0,
          maximumFractionDigits: 2,
        });
      const rate = (i, y) => prices[i] * (y ? 0.8 : 1);
      const panel = (id, t, html, cls = '') => card(id, t, html, 12, 'securityCard ' + cls);
      const tag = (t, c) => '<span class="secBadge ' + c + '">' + t + '</span>';
      const disabled = (t) => '<button disabled>' + t + '</button>';
      const cardName = (c) => c[0] + ' ···· ' + c[1];
      const editCard = (index = -1) =>
        modal(
          index < 0 ? 'Adicionar cartão' : 'Substituir cartão',
          'Escolha um cartão de demonstração.' + select('brand', ['Visa', 'Mastercard']),
          (v) => {
            const next = [+v.brand ? 'Mastercard' : 'Visa', String(serial++), '06/30'];
            if (index < 0) cards.push(next);
            else cards[index] = next;
            done('Cartão de demonstração atualizado');
          },
        );
      function pdf(rows) {
        // ASCII content keeps the PDF stream length and xref offsets byte-accurate.
        const stream =
          'BT /F1 18 Tf 48 775 Td (Avava Studio GmbH - Faturas de demonstracao) Tj /F1 12 Tf 0 -34 Td (Sem valor fiscal) Tj ' +
          rows
            .map(
              (x) =>
                '0 -32 Td (' +
                x.id +
                '     ' +
                x.month +
                ' ' +
                (x.year || 2026) +
                '     EUR ' +
                x.amount.toFixed(2) +
                '     ' +
                (x.paid ? 'Paga' : 'Pendente') +
                ') Tj',
            )
            .join(' ') +
          ' ET';
        const objects = [
          '<</Type /Catalog /Pages 2 0 R>>',
          '<</Type /Pages /Kids [3 0 R] /Count 1>>',
          '<</Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources <</Font <</F1 4 0 R>>>> /Contents 5 0 R>>',
          '<</Type /Font /Subtype /Type1 /BaseFont /Helvetica>>',
          '<</Length ' + stream.length + '>>\nstream\n' + stream + '\nendstream',
        ];
        let content = '%PDF-1.4\n',
          xref = 'xref\n0 6\n0000000000 65535 f \n';
        objects.forEach((obj, i) => {
          xref += String(content.length).padStart(10, '0') + ' 00000 n \n';
          content += i + 1 + ' 0 obj\n' + obj + '\nendobj\n';
        });
        content += xref + 'trailer\n<</Size 6 /Root 1 0 R>>\nstartxref\n' + content.length + '\n%%EOF';
        download(
          (rows.length === 1 ? rows[0].id : 'faturas') + '.pdf',
          new Blob([content], { type: 'application/pdf' }),
        );
      }
      if (view === 44) {
        const bills = [198, 198, 198, 198, 216, 216, 216, 234, 234, 252, 270, 270].map((amount, i) => {
          const month = L('Nov|Dez|Jan|Fev|Mar|Abr|Mai|Jun|Jul|Ago|Set|Out')[i],
            year = i < 2 ? 2025 : 2026;
          return {
            amount,
            month,
            year,
            id: 'INV-' + year + '-' + String(((i + 10) % 12) + 1).padStart(3, '0'),
            paid: i !== 11,
          };
        });
        const due = bills[11],
          total = bills.reduce((n, x) => n + x.amount, 0);
        let budget = 300;
        details.copyEmail = '';
        details.vat = 'DE318445210';
        baseline = JSON.stringify(details);
        const cost = () => (canceled ? 0 : rate(plan, annual) * seats);
        const budgetText = () =>
          !Number.isFinite(budget) || budget < 0
            ? 'Informe um limite válido.'
            : 'Custo mensal de ' +
              money(cost()) +
              (cost() > budget ? ' acima de ' : cost() === budget ? ' igual a ' : ' abaixo de ') +
              money(budget) +
              '.';
        const changeSeats = (n) => {
          seats = Math.max(13, Math.min(limits[plan], Math.trunc(n)));
          draw();
        };
        root.onchange = ({ target: t }) => {
          if (t.name === 'seats') changeSeats(+t.value);
        };
        root.oninput = ({ target: t }) => {
          if (t.name === 'budget') {
            budget = t.valueAsNumber;
            $('.budgetText').textContent = budgetText();
          }
          if (Object.hasOwn(details, t.name)) {
            details[t.name] = t.value;
            $('.saveStatus').textContent = 'Alterações não salvas';
            if (t.name === 'vat')
              $('.vatCheck').textContent =
                t.value === 'DE318445210' ? 'IVA verificado' : 'IVA não verificado';
          }
        };
        const changePlan = (i, y) =>
          confirm(
            'Alterar para ' +
              plans[i] +
              (y ? ' anual' : ' mensal') +
              ' · ' +
              money(rate(i, y) * seats * (y ? 12 : 1)),
            () => {
              plan = i;
              annual = y;
              state.period = +y;
              canceled = false;
            },
          );
        const cycle = () =>
          '<div class="activityTabs">' + tabs('period', ['Mensal', 'Anual −20%']) + '</div>';
        const cardRows = () =>
          cards
            .map(
              (c, i) =>
                '<div class="accountLine"><span class="cardBrand">' +
                (c[0] === 'Visa' ? 'VISA' : 'MC') +
                '</span>' +
                grow(cardName(c) + (i ? '' : ' ' + tag('Principal', 'primary')) + sm('Validade ' + c[2])) +
                (i
                  ? b('Tornar principal', () => {
                      cards.unshift(...cards.splice(i, 1));
                      draw();
                    })
                  : b('Trocar', () => editCard(0))) +
                tool('trash', 'Remover ' + cardName(c), () =>
                  cards.length === 1
                    ? done('Mantenha um cartão de pagamento')
                    : confirm('Remover ' + cardName(c), () => cards.splice(i, 1)),
                ) +
                '</div>',
            )
            .join('');
        return () => {
          const unit = rate(plan, annual),
            next = cost() * (annual ? 12 : 1),
            yearly = !!state.period;
          const summary = panel(
            'plano',
            'Seu plano',
            '<span class="end">' +
              tag(canceled ? 'Cancelado' : due.paid ? 'Em dia' : 'Pagamento pendente', '') +
              '</span><h3>Seu plano</h3><div class="planName">' +
              plans[plan] +
              '</div>' +
              money(unit) +
              ' por vaga · ' +
              seats +
              ' vagas · cobrança ' +
              (annual ? 'anual' : 'mensal') +
              '<div class="planFacts">' +
              [
                ['Próxima cobrança · 1 nov.', money(next), cardName(cards[0])],
                ['Vagas', '13 / ' + seats, 'Convidados não contam'],
                [
                  'Armazenamento',
                  '412 GB',
                  '<div class="projectTrack"><i style="width:' + (plan === 1 ? 41.2 : 8.24) + '%"></i></div>',
                ],
                ['Convidados', '4', 'Ilimitados no ' + plans[plan]],
              ]
                .map(([label, n, hint]) => '<div>' + sm(label) + '<b>' + n + '</b>' + sm(hint) + '</div>')
                .join('') +
              '</div>' +
              row(
                b(
                  'Alterar plano',
                  () => {
                    if (only) show('comparar');
                    else $('#exemplo-comparar').scrollIntoView({ block: 'start' });
                  },
                  'active',
                ),
                b(
                  annual
                    ? 'Mudar para mensal'
                    : 'Mudar para anual · economize ' + money(prices[plan] * seats * 2.4) + '/ano',
                  () => changePlan(plan, !annual),
                ),
              ),
            'seatCard',
          );
          const compare = panel(
            'comparar',
            cycle() + 'Alterar plano' + sm('Preços por vaga, por mês'),
            '<div class="planGrid">' +
              plans
                .map((name, i) => {
                  const n = Math.min(seats, limits[i]),
                    price = rate(i, yearly),
                    active = i === plan && !canceled;
                  return (
                    '<div class="billBox ' +
                    (active ? 'currentPlan' : '') +
                    '"><div>' +
                    (active ? '<span class="end">' + tag('Atual', 'primary') + '</span>' : '') +
                    name +
                    '</div><div class="planPrice">' +
                    money(price) +
                    '<span> / vaga / mês</span></div>' +
                    sm(money(price * n) + '/mês para ' + n + ' vagas') +
                    '<ul>' +
                    [
                      [['Até 3 vagas', 'Até 50 vagas', 'Vagas ilimitadas'][i], true],
                      [['100 GB', '1 TB', '5 TB'][i] + ' de espaço', true],
                      [i ? 'Convidados ilimitados' : '3 convidados', true],
                      ['Funções e regras de 2FA', i > 0],
                      ['SSO e auditoria', i === 2],
                    ]
                      .map(
                        ([t, on]) =>
                          '<li><b>' + (on ? '✓' : '') + '</b>' + (on ? t : '<s>' + t + '</s>') + '</li>',
                      )
                      .join('') +
                    '</ul>' +
                    (seats > limits[i]
                      ? disabled('Máximo de ' + limits[i] + ' vagas')
                      : active && annual === yearly
                        ? disabled('Plano atual')
                        : b(
                            active ? 'Alterar ciclo' : 'Escolher ' + name,
                            () => changePlan(i, yearly),
                            'active',
                          )) +
                    '</div>'
                  );
                })
                .join('') +
              '</div>',
          );
          const licenses = panel(
            'vagas',
            '<a class="end" href="/catalogo/paginas/usuarios/lista">Gerenciar pessoas →</a>Vagas' +
              sm('13 ocupadas · ' + (seats - 13) + ' livres · convidados gratuitos'),
            '<div class="seatCount">' +
              b('−', () => changeSeats(seats - 1), '', 'Reduzir vagas') +
              '<input type="number" aria-label="Vagas" min="13" name="seats" value="' +
              seats +
              '">' +
              b('+', () => changeSeats(seats + 1), '', 'Aumentar vagas') +
              '<div>' +
              money(cost()) +
              ' / mês' +
              sm(money(unit) + ' por vaga') +
              '</div></div><div class="billFaces">' +
              Array.from({ length: 13 }, (_, i) => face([4, 3, 2, 0, 1, 5][i % 6])).join('') +
              (seats > 13 ? '<span>+' + (seats - 13) + '</span>' : '') +
              '</div>',
          );
          const payment = panel(
            'pagamento',
            'Pagamento' + sm('Como o estúdio é cobrado'),
            (cards[0][2] === '11/26'
              ? '<div class="expiry">Visa ···· 4242 vence em 11/26. Troque antes de 1 nov. para evitar falhas.</div>'
              : '') +
              cardRows() +
              b('＋ Adicionar cartão', () => editCard()),
          );
          const form = panel(
            'dados',
            '<span class="end vatCheck">' +
              (details.vat === 'DE318445210' ? 'IVA verificado' : 'IVA não verificado') +
              '</span>Dados de cobrança' +
              sm('Impressos em cada fatura'),
            '<div class="personalGrid">' +
              field('company', 'Empresa', details.company, 'text', 'required') +
              field('vat', 'Identificação fiscal', details.vat) +
              field('address', 'Endereço', details.address) +
              field('billingEmail', 'E-mail de cobrança', details.billingEmail, 'email', 'required') +
              field(
                'copyEmail',
                'Enviar cópia para · opcional',
                details.copyEmail,
                'email',
                'multiple placeholder="contabilidade@..."',
              ) +
              '</div>' +
              row(
                '<span class="saveStatus">' +
                  (baseline === JSON.stringify(details) ? 'Dados salvos' : 'Alterações não salvas') +
                  '</span>',
                b(
                  'Salvar dados',
                  () => {
                    for (const el of root.querySelectorAll('#exemplo-dados input'))
                      if (!el.reportValidity()) return;
                    baseline = JSON.stringify(details);
                    done('Dados salvos na demonstração');
                  },
                  'active',
                ),
              ),
          );
          const visible = bills
            .filter((x) => !state.invoiceFilter || x.paid === (state.invoiceFilter === 1))
            .reverse();
          const invoicesPanel = panel(
            'faturas',
            '<div class="billFilters"><div class="activityTabs">' +
              tabs('invoiceFilter', ['Todas', 'Pagas', 'Pendentes']) +
              '</div>' +
              b(icon('download') + 'CSV', () =>
                recordCSV(
                  'faturas.csv',
                  ['Fatura', 'Mês', 'EUR', 'Situação'],
                  visible.map((x) => [x.id, x.month, x.amount, x.paid ? 'Paga' : 'Pendente']),
                ),
              ) +
              '</div>Faturas' +
              sm(due.paid ? 'Todas pagas' : '1 pendente · €270'),
            '<div class="accessLog"><table><thead><tr><th>Fatura</th><th>Descrição</th><th>Valor</th><th>Status</th><th>Ação</th></tr></thead><tbody>' +
              (visible
                .map(
                  (x) =>
                    '<tr><td>' +
                    x.id +
                    sm('1 ' + x.month + ' ' + x.year) +
                    '</td><td>Studio · ' +
                    x.amount / 18 +
                    ' vagas · ' +
                    x.month +
                    '</td><td>' +
                    money(x.amount) +
                    '</td><td>' +
                    tag(x.paid ? 'Paga' : 'Pendente', x.paid ? 'complete' : 'attention') +
                    '</td><td>' +
                    (x.paid
                      ? b('PDF', () => pdf([x]))
                      : b(
                          'Pagar agora',
                          () =>
                            confirm(
                              'Simular pagamento de ' + money(x.amount) + ' com ' + cardName(cards[0]),
                              () => (x.paid = true),
                            ),
                          'active',
                        )) +
                    '</td></tr>',
                )
                .join('') || '<tr><td colspan="5">Nenhuma fatura pendente.</td></tr>') +
              '</tbody></table></div>',
          );
          const spend = panel(
            'gasto',
            '<h3>Gastos · últimos 12 meses</h3><div class="planName">' +
              money(total) +
              '</div>' +
              sm('Média de ' + money(total / 12) + '/mês · próxima cobrança ' + money(next)),
            '<div class="billChart">' +
              [0, 50, 100, 150, 200, 250, 300]
                .map((v) => '<span style="bottom:' + v / 3 + '%">' + money(v) + '</span>')
                .join('') +
              bills
                .map(
                  (x) =>
                    '<div title="' +
                    x.month +
                    ' · ' +
                    money(x.amount) +
                    '" style="height:' +
                    x.amount / 3 +
                    '%"><small>' +
                    x.month +
                    '</small></div>',
                )
                .join('') +
              '</div>',
          );
          const limit = panel(
            'limite',
            'Alerta de orçamento',
            field(
              'budget',
              'Avisar acima de (€ por mês)',
              Number.isFinite(budget) ? budget : '',
              'number',
              'min="0"',
            ) +
              '<div class="budgetText" role="status">' +
              budgetText() +
              '</div>' +
              sm('Pago nos últimos 12 meses · ' + money(total - (due.paid ? 0 : due.amount))),
          );
          const support = panel(
            'cancelamento',
            'Suporte',
            row(
              '<span class="disc">' + icon('comment') + '</span>',
              'Dúvidas sobre cobrança?',
              b(
                'Fale conosco',
                () =>
                  modal(
                    'Suporte de cobrança',
                    'Simule uma conversa com a equipe de cobrança.' + area('question', '', 'Pergunta'),
                    () => done('Mensagem simulada'),
                    'Simular envio',
                  ),
                'plain',
              ),
            ) +
              b(
                canceled ? 'Reativar assinatura' : 'Cancelar assinatura',
                () =>
                  confirm(
                    canceled ? 'Reativar assinatura' : 'Cancelar assinatura ao fim do período',
                    () => (canceled = !canceled),
                  ),
                'cancelBill',
              ),
          );
          return (
            personalHeader(2, 'Cobrança e planos', 'Olivia Lane', 'olivia@avava.studio') +
            (only
              ? summary + compare + licenses + payment + form + invoicesPanel + spend + limit + support
              : '<div class="fieldsStack">' +
                summary +
                compare +
                '<div class="billingPair">' +
                licenses +
                payment +
                '</div>' +
                form +
                invoicesPanel +
                '</div><div class="summaryStack">' +
                spend +
                limit +
                support +
                '</div>')
          );
        };
      }
      return () => {
        const paid = member === 'paid',
          used = paid ? 13 : 12,
          free = seats - used,
          unit = rate(plan, annual),
          credit = paid ? 0 : 8.4;
        const next = canceled ? 0 : unit * seats * (annual ? 12 : 1) - credit;
        const primary = cards[0],
          expiring = cards.findIndex((c) => c[2] === '11/26');
        const box = (t, v) => '<div class="billBox"><h3>' + t + '</h3>' + v + '</div>';
        const adjust = (n) => {
          seats = n;
          draw();
        };
        const current = panel(
          'plano',
          '<span class="secAction">' +
            (pending.paid ? '' : tag('Falha no pagamento', 'failed') + ' ') +
            b(canceled ? 'Reativar plano' : 'Cancelar plano', () =>
              confirm(
                canceled ? 'Reativar plano' : 'Cancelar plano no fim do período',
                () => (canceled = !canceled),
              ),
            ) +
            '</span>Plano atual' +
            sm(E(details.company) + ' · Cobrança do espaço de trabalho'),
          '<div class="planHeader">' +
            grow(
              '<div class="planName">' +
                plans[plan] +
                '</div>' +
                sm(
                  money(unit) +
                    ' por licença/mês · Cobrança ' +
                    (annual ? 'anual' : 'mensal') +
                    ' · ' +
                    seats +
                    ' licenças',
                ),
            ) +
            '<div><h3>' +
            (canceled ? 'Cancelamento agendado' : 'Próxima cobrança · 1 dez.') +
            '</h3>' +
            money(next, true) +
            sm(cardName(primary)) +
            '</div></div><div class="basicFields">' +
            box(
              'Licenças',
              used +
                ' de ' +
                seats +
                ' em uso<div class="seatCount">' +
                (free ? b('−', () => adjust(seats - 1), '', 'Reduzir licenças') : disabled('−')) +
                strong(seats) +
                (seats < limits[plan]
                  ? b('+', () => adjust(seats + 1), '', 'Aumentar licenças')
                  : disabled('+')) +
                sm(free + ' livres · convidados grátis') +
                '</div>' +
                (free
                  ? b(
                      'Remover ' + free + ' sem uso · economize ' + money(free * unit) + '/mês',
                      () => adjust(used),
                      'plain savings',
                    )
                  : sm('Todas as licenças estão em uso')),
            ) +
            box(
              'Armazenamento',
              '412 GB de ' +
                (plan === 1 ? '1' : '5') +
                ' TB<div class="projectTrack"><div style="width:' +
                (plan === 1 ? 41.2 : 8.24) +
                '%"></div></div>',
            ) +
            box(
              'Clientes convidados',
              (member === 'guest' ? 5 : 4) + ' convidados · grátis no ' + plans[plan],
            ) +
            box('Projetos ativos', '28 projetos · sem limite') +
            '</div>',
        );
        const compare = panel(
          'comparacao',
          'Comparar planos' + sm('Preço mensal por licença'),
          '<div class="activityTabs">' +
            tabs('yearly', ['Mensal', 'Anual −20%']) +
            '</div><div class="planGrid">' +
            plans
              .map((t, i) => {
                const y = !!state.yearly,
                  price = rate(i, y),
                  same = plan === i && annual === y && !canceled;
                const features = [
                  ['Até 3 licenças', '100 GB de espaço', '3 convidados', 'Projetos, posts e agenda'],
                  ['Até 50 licenças', '1 TB de espaço', 'Convidados ilimitados', 'Funções, 2FA e portal'],
                  ['Licenças ilimitadas', '5 TB de espaço', 'SSO e auditoria', 'Suporte prioritário'],
                ][i];
                return (
                  '<div class="billBox ' +
                  (plan === i ? 'currentPlan' : '') +
                  '"><div>' +
                  t +
                  (plan === i ? ' ' + tag('Atual', 'primary') : '') +
                  '</div><div class="planPrice">' +
                  money(price) +
                  ' <span>/ licença / mês</span></div>' +
                  sm(money(price * seats) + '/mês para ' + seats + ' licenças') +
                  '<ul>' +
                  features.map((f) => '<li>' + icon('check') + f + '</li>').join('') +
                  '</ul>' +
                  (seats > limits[i]
                    ? disabled('Máximo de ' + limits[i] + ' licenças')
                    : same
                      ? disabled('Plano atual')
                      : b(
                          plan === i ? 'Mudar para ' + (y ? 'anual' : 'mensal') : 'Mudar para ' + t,
                          () =>
                            confirm(
                              'Aplicar ' +
                                t +
                                ' por ' +
                                money(price * seats * (y ? 12 : 1)) +
                                (y ? '/ano' : '/mês'),
                              () => {
                                plan = i;
                                annual = y;
                                canceled = false;
                              },
                            ),
                          'active',
                        )) +
                  '</div>'
                );
              })
              .join('') +
            '</div>',
        );
        const methods = panel(
          'pagamento',
          '<span class="secAction">' +
            b(icon('plus') + 'Adicionar cartão', () => editCard()) +
            '</span>Forma de pagamento' +
            sm('Cobrança no primeiro dia de cada período'),
          (expiring < 0
            ? ''
            : '<div class="expiry">' +
              icon('alert') +
              grow(cardName(cards[expiring]) + ' vence em 11/26. Substitua antes de 1 dez.') +
              b('Trocar cartão', () => editCard(expiring), 'active') +
              '</div>') +
            cards
              .map(
                (c, i) =>
                  '<div class="accountLine"><span class="cardBrand">' +
                  (c[0] === 'Visa' ? 'VISA' : 'MC') +
                  '</span>' +
                  grow(
                    cardName(c) +
                      (i ? '' : ' ' + tag('Principal', 'primary')) +
                      sm('Validade ' + c[2] + (i ? ' · reserva' : '')),
                  ) +
                  (i
                    ? b('Tornar principal', () => {
                        cards.unshift(...cards.splice(i, 1));
                        draw();
                      })
                    : '') +
                  tool('trash', 'Remover ' + cardName(c), () =>
                    cards.length === 1
                      ? done('Adicione outro cartão antes de remover este')
                      : confirm('Remover ' + cardName(c), () => cards.splice(i, 1)),
                  ) +
                  '</div>',
              )
              .join(''),
        );
        const form = panel(
          'faturamento',
          'Dados de cobrança' + sm('Impressos em cada fatura'),
          '<div class="basicFields">' +
            field('company', 'Empresa <em>*</em>', details.company, 'text', 'required pattern=".*\\S.*"') +
            field('vat', 'Identificação fiscal', details.vat) +
            field('address', 'Endereço', details.address) +
            field(
              'billingEmail',
              'E-mail de cobrança <em>*</em>',
              details.billingEmail,
              'email',
              'required',
            ) +
            '</div>',
        );
        const table = panel(
          'faturas',
          'Faturas' + sm(pending.paid ? 'Todas pagas' : '1 pendente · ' + money(270, true)),
          '<div class="activityTabs">' +
            tabs('unpaid', ['Todas', 'Não pagas']) +
            '</div><div class="accessLog"><table aria-label="Faturas"><thead><tr>' +
            L('Fatura|Data|Período|Valor|Status|')
              .map((t) => '<th>' + t + '</th>')
              .join('') +
            '</tr></thead><tbody>' +
            (invoices
              .slice()
              .reverse()
              .filter((x) => !state.unpaid || !x.paid)
              .map(
                (x) =>
                  '<tr><td>' +
                  [
                    x.id,
                    '1 ' + x.month + ' 2026',
                    '1–' + x.days + ' ' + x.month,
                    money(x.amount, true),
                    x.paid ? tag('Paga', 'complete') : tag('Falha', 'failed'),
                    x.paid
                      ? b('PDF', () => pdf([x]))
                      : b(
                          'Pagar agora',
                          () =>
                            confirm(
                              'Simular pagamento de ' + money(x.amount, true) + ' com ' + cardName(primary),
                              () => (x.paid = true),
                            ),
                          'active',
                        ),
                  ].join('</td><td>') +
                  '</td></tr>',
              )
              .join('') || '<tr><td colspan="6">Nenhuma fatura pendente.</td></tr>') +
            '</tbody></table></div>',
        );
        const release = (type) =>
          confirm(
            type === 'guest' ? 'Tornar Alex convidado' : 'Remover Alex do espaço de trabalho',
            () => (member = type),
          );
        const seat = panel(
          'vaga',
          'Licença de Alex',
          '<div class="seatTitle">' +
            face(3) +
            grow(
              '<h3>Licença de Alex</h3>' +
                (paid
                  ? '1 licença paga · ' + money(unit) + '/mês'
                  : member === 'guest'
                    ? 'Convidado gratuito'
                    : 'Acesso removido'),
            ) +
            '</div><p>No plano ' +
            plans[plan] +
            ' · Cobrança ' +
            (annual ? 'anual' : 'mensal') +
            '</p><div class="basicFields"><div>' +
            money(paid ? unit : 0) +
            sm('neste mês') +
            '</div><div>€360' +
            sm('desde mar. 2024') +
            '</div></div><p>' +
            (paid
              ? 'Tornar Alex convidado ou removê-lo libera a licença e gera crédito de €8,40 na próxima fatura.'
              : 'Licença liberada · crédito de €8,40.') +
            '</p><div class="seatButtons">' +
            (paid
              ? b('Tornar convidado', () => release('guest'), 'active') +
                b('Remover…', () => release('removed'))
              : b('Restaurar acesso', () => {
                  member = 'paid';
                  seats = Math.max(13, seats);
                  draw();
                })) +
            '</div>',
          'seatCard',
        );
        const max = Math.max(300, Math.ceil(next / 100) * 100),
          values = invoices.map((x) => x.amount).concat(next);
        const spend = panel(
          'gastos',
          'Gastos' + sm('Por mês · dezembro é uma previsão'),
          '<div class="billChart">' +
            range(4)
              .map(
                (i) =>
                  '<span style="bottom:' +
                  (i / 3) * 100 +
                  '%">' +
                  money(Math.round((max * i) / 3)) +
                  '</span>',
              )
              .join('') +
            values
              .map(
                (v, i) =>
                  '<div title="' +
                  months[i] +
                  ' · ' +
                  money(v, true) +
                  '" style="height:' +
                  (v / max) * 100 +
                  '%"><small>' +
                  months[i] +
                  '</small></div>',
              )
              .join('') +
            '</div>' +
            [
              ['Próxima fatura', money(next, true)],
              ['Licenças pagas', used + ' de ' + seats],
              ['Por licença', money(unit) + '/mês'],
              ['Em aberto', money(pending.paid ? 0 : 270, true)],
            ]
              .map(([k, v]) => '<div class="accountLine">' + grow(k) + v + '</div>')
              .join('') +
            b(icon('download') + 'Baixar todas as faturas', () => pdf(invoices), 'allInvoices'),
        );
        const footer = card(
          'rodape',
          'Salvar cobrança',
          '<div class="saveStatus" role="status">' +
            status() +
            '</div><div class="tools">' +
            back +
            b(
              icon('check') + 'Salvar alterações',
              () => {
                const invalid = $('.billing input:invalid');
                if (invalid) return invalid.reportValidity();
                baseline = snapshot();
                done('Dados salvos nesta demonstração');
              },
              'active',
            ) +
            '</div>',
          12,
          'wide accountSave',
        );
        return (
          '<div class="fieldsStack">' +
          current +
          compare +
          methods +
          form +
          table +
          '</div><div class="summaryStack">' +
          seat +
          spend +
          '</div>' +
          footer
        );
      };
    }
    const billing = view === 34 ? billingPanel() : null;
    function securityPanel() {
      const devices = L('Chrome · macOS|Safari · iPhone 15|Firefox · Windows');
      const places = L('Berlim, DE|Berlim, DE|Lisboa, PT');
      const log = L(
        'Hoje 09:12|Hoje 07:58|1 nov. 22:41|1 nov. 22:39|1 nov. 22:38|31 out. 08:31|29 out. 14:20|27 out. 10:43',
      ).map((time, i) => ({
        time,
        device: [0, 1, 2, 2, 2, 1, 0, 1][i],
        error: i === 3 ? 'Código 2FA incorreto' : i === 4 ? 'Senha incorreta' : '',
      }));
      const policy = { force: false, require2fa: true, network: false, timeout: 1 };
      let baseline = JSON.stringify(policy),
        sessions = [0, 1, 2],
        enabled = true,
        codes = 8,
        requested = false,
        sent = false;
      const status = () =>
        baseline === JSON.stringify(policy) ? 'Todas as alterações salvas' : 'Alterações não salvas';
      root.oninput = (e) => {
        const el = e.target;
        if (!Object.hasOwn(policy, el.name)) return;
        policy[el.name] = el.checked;
        const output = $('.saveStatus');
        if (output) output.textContent = status();
      };
      const toggle = (key, title, detail) =>
        '<label class="securitySwitch"><input type="checkbox" role="switch" name="' +
        key +
        '" ' +
        (policy[key] ? 'checked' : '') +
        '>' +
        grow(title + sm(detail)) +
        '</label>';
      const tag = (text, c = '') => '<span class="secBadge ' + c + '">' + text + '</span>';
      const item = (k, t, d, a) =>
        '<div class="accountLine"><span class="disc">' + icon(k) + '</span>' + grow(t + sm(d)) + a + '</div>';
      const title = (t, d, a = '') => '<span class="secAction">' + a + '</span>' + t + sm(d);
      const panel = (id, t, html) => card(id, t, html, 12, 'securityCard');
      return () => {
        const unusual = sessions.includes(2),
          score = 1 + Number(!unusual) + Number(enabled) + Number(codes > 0);
        const password = panel(
          'senha',
          title(
            'Senha',
            'Como esta pessoa entra · <a href="/catalogo/paginas/area-pessoal/alterar-senha">Alterar minha senha →</a>',
            sent
              ? tag('Envio simulado', 'complete')
              : b(icon('send') + 'Enviar link de redefinição', () =>
                  confirm('Simular envio do link de redefinição', () => (sent = true)),
                ),
          ),
          '<div class="passwordInfo">' +
            [
              ['Última alteração', 'Há 15 dias', '19 out. 2026 · por Alex'],
              ['Validade', 'Mais 75 dias', 'A cada 90 dias'],
              ['Força', 'Forte', '16 caracteres'],
            ]
              .map(([k, v, d]) => '<div>' + sm(k) + v + sm(d) + '</div>')
              .join('') +
            '</div><h3>Política do estúdio</h3><div class="policyList">' +
            L(
              '12 caracteres ou mais|Troca a cada 90 dias|Sem repetir as últimas 5 senhas|Fora das listas de vazamentos',
            )
              .map((t) => '<div>' + icon('check') + t + '</div>')
              .join('') +
            '</div>' +
            toggle(
              'force',
              'Exigir troca de senha no próximo acesso',
              'Caso contrário, a senha atual permanece válida até expirar.',
            ),
        );
        const two = panel(
          'dois-fatores',
          title(
            'Autenticação de dois fatores',
            'Uma segunda etapa após a senha',
            tag(enabled ? 'Ativa' : 'Inativa', enabled ? 'complete' : 'attention'),
          ),
          item(
            'mobile',
            'Aplicativo autenticador',
            enabled ? 'Adicionado em mar. 2024 · 1Password' : 'Configuração pendente',
            enabled
              ? tag('Principal', 'primary')
              : b('Simular configuração', () => {
                  enabled = true;
                  codes = 10;
                  draw();
                }),
          ) +
            item(
              'comment',
              'Mensagem de texto',
              enabled ? '+49 ··· ··18 40' : 'Não configurada',
              enabled ? tag('Reserva') : '',
            ) +
            item(
              'key',
              'Chave de segurança',
              requested ? 'Solicitação simulada' : 'Não adicionada',
              requested
                ? tag('Solicitada')
                : b('Solicitar', () => confirm('Simular solicitação da chave', () => (requested = true))),
            ) +
            '<div class="secActions">' +
            grow('Códigos de recuperação · ' + strong(codes + ' de 10 disponíveis')) +
            (enabled
              ? b('↻ Gerar novos', () =>
                  confirm('Substituir os códigos de recuperação', () => (codes = 10)),
                ) +
                b(
                  'Redefinir 2FA',
                  () =>
                    confirm('Redefinir 2FA', () => {
                      enabled = false;
                      codes = 0;
                      requested = false;
                    }),
                  'warn',
                )
              : '') +
            '</div>' +
            toggle(
              'require2fa',
              'Exigir 2FA para este usuário',
              'O acesso fica bloqueado até a configuração do 2FA.',
            ),
        );
        const active = panel(
          'sessoes',
          title(
            'Sessões ativas',
            sessions.length +
              (sessions.length === 1 ? ' dispositivo conectado' : ' dispositivos conectados') +
              (unusual ? ' · 1 requer atenção' : ''),
            sessions.length
              ? b('Encerrar todas', () => confirm('Encerrar todas as sessões', () => (sessions = [])), 'warn')
              : '',
          ),
          sessions
            .map((i) =>
              item(
                ['screen', 'mobile', 'alert'][i],
                devices[i] + (i === 2 ? ' ' + tag('Local incomum', 'attention') : ''),
                places[i] + ' · ' + L('192.0.2.10 · Agora|192.0.2.44 · Há 3 h|198.51.100.7 · Há 2 dias')[i],
                i === 0
                  ? tag('Este dispositivo', 'complete')
                  : b(
                      'Encerrar',
                      () =>
                        confirm(
                          'Encerrar sessão em ' + devices[i],
                          () => (sessions = sessions.filter((n) => n !== i)),
                        ),
                      '',
                      'Encerrar ' + devices[i],
                    ),
              ),
            )
            .join('') || 'Nenhuma sessão ativa.',
        );
        const history = panel(
          'historico',
          'Histórico de acessos' + sm('Últimos 30 dias'),
          '<div class="activityTabs">' +
            tabs('failed', ['Todos', 'Falhas · 2']) +
            '</div><div class="accessLog"><table aria-label="Histórico de acessos"><thead><tr>' +
            L('Quando|Dispositivo|Local|Método|Resultado')
              .map((t) => '<th>' + t + '</th>')
              .join('') +
            '</tr></thead><tbody>' +
            log
              .filter((e) => !state.failed || e.error)
              .map(
                (e) =>
                  '<tr><td>' +
                  [
                    e.time,
                    devices[e.device],
                    places[e.device],
                    e.error === 'Senha incorreta' ? 'Senha' : 'Senha + 2FA',
                    e.error ? tag('Falha', 'failed') + ' ' + e.error : tag('Sucesso', 'complete'),
                  ].join('</td><td>') +
                  '</td></tr>',
              )
              .join('') +
            '</tbody></table></div>',
        );
        const rules = panel(
          'regras',
          'Regras de acesso' + sm('Onde e por quanto tempo a sessão pode permanecer ativa'),
          toggle(
            'network',
            'Apenas redes do estúdio',
            'Bloquear acessos fora do escritório e da VPN do estúdio.',
          ) +
            sm('Encerrar por inatividade · todos os dispositivos') +
            '<div class="choices">' +
            L('8 horas|24 horas|7 dias|30 dias')
              .map((t, i) =>
                b(
                  t,
                  () => {
                    policy.timeout = i;
                    draw();
                  },
                  policy.timeout === i ? 'chosen' : '',
                ),
              )
              .join('') +
            '</div>',
        );
        const meter = card(
          'pontuacao',
          '<span class="scoreRing" style="--score:' +
            score * 25 +
            '%"><b>' +
            score +
            '/4</b></span>' +
            sm('Pontuação de segurança') +
            ['', 'Baixa', 'Regular', 'Boa', 'Excelente'][score] +
            sm(
              score === 4
                ? 'Sem pendências'
                : score === 3
                  ? '1 ajuste necessário'
                  : 4 - score + ' ajustes necessários',
            ),
          [
            ['Dois fatores', enabled ? 'Aplicativo autenticador' : 'Configuração pendente', enabled],
            ['Senha atualizada', 'Alterada há 15 dias', true],
            ['Dispositivos conhecidos', unusual ? '1 sessão incomum' : 'Nenhuma sessão incomum', !unusual],
            ['Códigos de recuperação', codes + ' de 10 disponíveis', codes > 0],
          ]
            .map(
              ([t, d, ok]) =>
                '<div class="accountLine">' + icon(ok ? 'check' : 'alert') + grow(t + sm(d)) + '</div>',
            )
            .join(''),
          12,
          'securityScore',
        );
        const overview = panel(
          'visao-geral',
          'Visão geral',
          [
            ['Último acesso', 'Hoje 09:12'],
            ['Dois fatores', enabled ? 'Ativos' : 'Inativos'],
            ['Sessões ativas', sessions.length],
            ['Idade da senha', '15 dias'],
            ['Falhas · 30 dias', 2],
          ]
            .map(([t, v]) => '<div class="accountLine">' + grow(t) + v + '</div>')
            .join('') +
            '<div class="tools">' +
            link('conta', 'Abrir conta') +
            b('Mensagem', message) +
            '</div>',
        );
        const footer = card(
          'rodape',
          'Salvar segurança',
          '<div class="saveStatus" role="status">' +
            status() +
            '</div><div class="tools">' +
            back +
            b(
              icon('check') + 'Salvar alterações',
              () => {
                baseline = JSON.stringify(policy);
                done('Regras salvas nesta demonstração');
              },
              'active',
            ) +
            '</div>',
          12,
          'wide accountSave',
        );
        return (
          '<div class="fieldsStack">' +
          password +
          two +
          active +
          history +
          rules +
          '</div><div class="summaryStack">' +
          meter +
          overview +
          '</div>' +
          footer
        );
      };
    }
    const security = view === 33 ? securityPanel() : null;

    function summary() {
      const contact = (k, t, d) =>
        '<div class="accountLine"><span class="disc">' + icon(k) + '</span>' + grow(t + sm(d)) + '</div>';
      return card(
        'resumo',
        'Sobre',
        '<blockquote>“' +
          E(saved.bio) +
          '”</blockquote><h3>Contato</h3>' +
          contact('envelope', E(saved.email), 'E-mail') +
          contact('phone', E(saved.phone) || '—', 'Telefone') +
          contact(
            'pin',
            zones[saved.zone].split(' · ')[0],
            zones[saved.zone].split(' · ')[1] + ' · 9:00–18:00',
          ) +
          '<h3>Projetos atuais · 7 no total</h3>' +
          L('Nordic — Campanha de primavera|Kaya — Site v2|Fjord — Lookbook de parkas')
            .map((t, i) => {
              const n = [72, 88, 45][i];
              return (
                '<div class="accountLine"><span class="projectLetter">' +
                t[0] +
                '</span>' +
                grow(
                  '<span class="end">' +
                    n +
                    '%</span>' +
                    t +
                    '<div class="projectTrack"><div style="width:' +
                    n +
                    '%"></div></div>',
                ) +
                '</div>'
              );
            })
            .join('') +
          '<h3>Competências</h3><div class="skills">' +
          L('Direção de arte|Tratamento de cor|Tipografia|Figma|Sistemas de marca|Lookbooks')
            .map((t) => '<span>' + t + '</span>')
            .join('') +
          '</div><h3>Segurança</h3>' +
          [
            ['shield', '2FA ativo', 'Aplicativo autenticador'],
            ['screen', 'Chrome · macOS', 'Há 2 h · Berlim'],
            ['key', 'Senha', 'Alterada em 19 out.'],
          ]
            .map(([k, t, d]) => '<div class="accountLine">' + icon(k) + grow(t) + sm(d) + '</div>')
            .join('') +
          '<div class="tools">' +
          b(icon('key') + 'Redefinir senha', () =>
            confirm('Simular redefinição de senha', () =>
              events.unshift(['Redefinição de senha solicitada', 'Simulação local', 'Agora']),
            ),
          ) +
          link('seguranca', icon('shield') + 'Segurança') +
          '</div>',
        4,
        'accountSide',
      );
    }
    return () => {
      if (deleted)
        return card(
          only || 'acoes',
          'Conta excluída',
          b('Desfazer', () => {
            deleted = false;
            draw();
          }) + back,
          12,
          'wide',
        );
      const name = E(saved.name),
        city = zones[saved.zone].split(' · ')[0];
      const time = new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: ['Europe/Berlin', 'America/Sao_Paulo', 'Europe/London', 'America/New_York'][saved.zone],
      });
      const top = only
        ? ''
        : '<header><div class="accountAvatar' +
          (suspended ? ' offline' : '') +
          '">' +
          face(3) +
          '</div>' +
          grow('<h1>' + name + '</h1>' + sm(E(saved.job) + ' · ' + E(saved.email))) +
          '<div class="tools">' +
          back +
          b(icon('comment') + 'Mensagem para ' + name.split(' ')[0], message, 'active') +
          '</div></header>';
      const identity = card(
        'identidade',
        'Resumo da conta',
        '<div class="badges"><span class="complete">' +
          (suspended ? 'Suspenso' : 'Ativo') +
          '</span><span>' +
          roles[saved.role] +
          '</span><span>Equipe de ' +
          teams[saved.team] +
          '</span></div>' +
          [
            ['Projetos', '7'],
            ['Tarefas · nov.', '46 <span>↗ 12%</span>'],
            ['Ingresso', 'Mar. 2024'],
            [
              city + ' · local',
              time +
                ' <span>' +
                (+time.slice(0, 2) >= 9 && +time.slice(0, 2) < 18 ? 'Em expediente' : 'Fora do expediente') +
                '</span>',
            ],
          ]
            .map(([t, v]) => '<div>' + sm(t) + v + '</div>')
            .join(''),
        12,
        'wide accountStats',
      );
      const nav = only
        ? ''
        : '<nav aria-label="Seções do usuário">' +
          L('Conta|Segurança|Cobrança e planos|Notificações|Conexões')
            .map((t, i) =>
              link(
                L('conta|seguranca|planos|notificacoes|conexoes')[i],
                icon(L('person|shield|card|bell|clip')[i]) + t,
              ),
            )
            .join('') +
          '</nav>';
      if (renderProfile) return renderProfile();
      if (connections) return top + identity + nav + connections();
      if (notices) return top + identity + nav + notices();
      if (billing) return top + identity + nav + billing();
      if (security) return top + identity + nav + security();
      const profile = card(
        'perfil',
        heading(1, 'Perfil', 'Como esta pessoa aparece no estúdio'),
        '<div class="basicFields">' +
          field(
            'name',
            'Nome completo <em>*</em>',
            data.name,
            'text',
            'required maxlength="70" pattern=".*\\S.*"',
          ) +
          field('job', 'Cargo', data.job) +
          field('email', 'E-mail <em>*</em>', data.email, 'email', 'required') +
          field('phone', 'Telefone', data.phone, 'tel') +
          dropdown('zone', 'Fuso horário', zones) +
          dropdown('language', 'Idioma', languages) +
          '<label class="wide"><span class="end bioCount">' +
          data.bio.length +
          ' / 160</span>Sobre<textarea name="bio" maxlength="160">' +
          E(data.bio) +
          '</textarea></label></div>',
      );
      const access = card(
        'acesso',
        heading(2, 'Função e acesso', 'O que esta pessoa pode ver e alterar'),
        '<div class="ownerChoices">' +
          roles
            .map(
              (r, i) =>
                '<label><input type="radio" name="role" value="' +
                i +
                '" ' +
                (data.role === i ? 'checked' : '') +
                '>' +
                grow(
                  r +
                    sm(
                      L(
                        'Gerencia pessoas, cobranças e configurações|Cria e edita projetos, publicações e arquivos|Pode apenas consultar o espaço de trabalho|Acessa os projetos compartilhados com sua empresa',
                      )[i],
                    ),
                ) +
                '</label>',
            )
            .join('') +
          '</div><div class="basicFields">' +
          dropdown('team', 'Equipe', teams) +
          '<div>Acesso a clientes<div class="choices">' +
          ['Todos', 'Selecionados']
            .map((t, i) =>
              b(
                t,
                () => {
                  if (!i && data.role === 3) return done('Clientes precisam de acesso restrito');
                  data.limited = !!i;
                  draw();
                },
                data.limited === !!i ? 'chosen' : '',
              ),
            )
            .join('') +
          '</div></div></div>' +
          (data.limited
            ? '<div class="scope">' +
              clients
                .map(
                  (c, i) =>
                    '<label><input type="checkbox" name="clients" value="' +
                    i +
                    '" ' +
                    (data.clients.includes(i) ? 'checked' : '') +
                    '>' +
                    c +
                    '</label>',
                )
                .join('') +
              '</div>'
            : ''),
      );
      const activity = card(
        'atividade',
        heading(3, 'Atividade', 'Ações e acessos recentes'),
        '<div class="activityTabs">' +
          tabs('activity', L('Tudo|Trabalho|Entradas')) +
          '</div>' +
          events
            .filter((e) => !state.activity || !!e[3] === (state.activity === 2))
            .map(([t, d, when]) => line(t, d, sm(when)))
            .join(''),
        12,
        'accountActivity',
      );
      const danger = card(
        'acoes',
        heading(icon('alert'), 'Ações críticas', 'As alterações têm efeito imediato nesta demonstração'),
        line(
          suspended ? 'Reativar conta' : 'Suspender conta',
          'Bloqueia o acesso sem excluir dados.',
          b(
            suspended ? 'Reativar' : 'Suspender',
            () => confirm(suspended ? 'Reativar conta' : 'Suspender conta', () => (suspended = !suspended)),
            'warn',
          ),
        ) +
          line(
            'Transferir propriedade',
            'Somente o proprietário atual pode transferir a conta.',
            '<button disabled>Transferir</button>',
          ) +
          line(
            'Excluir usuário',
            'Libera uma licença. Projetos e arquivos ficam com o estúdio.',
            b('Excluir usuário', () => confirm('Excluir usuário', () => (deleted = true)), 'remove'),
          ),
        12,
        'accountDanger',
      );
      const footer = card(
        'rodape',
        'Salvar conta',
        '<div class="saveStatus" role="status">' +
          (dirty() ? 'Alterações não salvas' : 'Todas as alterações salvas') +
          '</div><div class="tools">' +
          back +
          b('Cancelar', () => {
            data = structuredClone(saved);
            draw();
          }) +
          b(icon('check') + 'Salvar', save, 'active') +
          '</div>',
        12,
        'wide accountSave',
      );
      return (
        top +
        identity +
        nav +
        summary() +
        '<div class="fieldsStack">' +
        profile +
        access +
        activity +
        danger +
        '</div>' +
        footer
      );
    };
  }
  function userList() {
    const roles = L('Proprietário|Admin|Editor|Leitor|Cliente'),
      teams = L('Operações|Design|Foto|Fjord Outdoor|Nordic Thread|Kaya Ceramics|Mira Optics'),
      states = L('Ativo|Convidado|Suspenso');
    const columns = L('Usuário|Função|Equipe|Status|2FA|Último acesso');
    const users = L(
      'Olivia Lane|Alex Reyes|Ana Petit|Ben Costa|Erik Lund|Ida Svensson|Jakob Moreau|Jon Reyes|Lena Krüger|Leo Park|Marco Bellini|Mia Hoffmann|Nina Lee|Paul Hart|Sara Ortiz|Sofie Dahl|Tom Weber',
    ).map((name, id) => {
      const team = [0, 1, 0, 1, 3, 2, 1, 2, 4, 0, 1, 5, 2, 0, 1, 6, 2][id];
      return {
        name,
        id,
        team,
        email:
          name.split(' ')[0].toLowerCase() +
          '@' +
          (team < 3 ? 'avava.studio' : teams[team].replace(' ', '').toLowerCase() + '.com'),
        role: [0, 1, 1, 2, 4, 3, 2, 2, 4, 3, 2, 4, 3, 2, 2, 4, 3][id],
        status: [5, 6, 12].includes(id) ? 1 : id === 13 ? 2 : 0,
        age: [0, 120, 55, 17280, 4320, 7200, 2880, 1440, 240, 8640, 60, 1440, 1440, 30000, 60, 1440, 20000][
          id
        ],
        secure: ![4, 5, 6, 12, 16].includes(id),
      };
    });
    const selected = new Set();
    let role = 0,
      status = 0,
      team = 0,
      sort = -1,
      dir = 1,
      page = 0,
      size = 10,
      nextId = 17;
    const elapsed = (n) =>
      !n
        ? 'Agora'
        : n < 60
          ? 'Há ' + n + ' min'
          : n < 1440
            ? 'Há ' + Math.floor(n / 60) + ' h'
            : n === 1440
              ? 'Ontem'
              : 'Há ' + Math.floor(n / 1440) + ' dias';
    const access = (x) => (x.status === 1 ? 'Convite pendente' : !x.id ? 'Online agora' : elapsed(x.age));
    const factor = (x) => (x.status === 1 ? '—' : x.secure ? 'Ativo' : 'Inativo');
    const values = (x) => [x.name, roles[x.role], teams[x.team], states[x.status], factor(x), access(x)];
    const seats = () => users.filter((x) => x.role !== 4).length;
    function edit(x) {
      if (x?.id === 0)
        return modal(
          'Seu perfil',
          E(x.name) + ' · ' + E(x.email) + sm('Proprietário · Operações · 2FA ativo'),
        );
      const invited = x?.status === 1;
      modal(
        x ? 'Gerenciar usuário' : 'Convidar usuário',
        field('name', 'Nome', x?.name, 'text', 'required pattern=".*\\S.*" maxlength="80"') +
          field('email', 'E-mail', x?.email, 'email', 'required') +
          '<label>Função' +
          select('role', roles.slice(1), (x?.role ?? 2) - 1) +
          '</label><label>Equipe ou cliente' +
          select('team', teams, x?.team ?? 1) +
          '</label>' +
          sm('Convite de demonstração. Nenhum e-mail será enviado.'),
        (v) => {
          const email = v.email.toLowerCase(),
            roleId = +v.role + 1;
          if (users.some((u) => u !== x && u.email === email)) return done('E-mail já cadastrado');
          if (roleId !== 4 && (!x || x.role === 4) && seats() >= 15)
            return done('Não há licenças disponíveis');
          const info = { email, name: v.name.trim(), role: roleId, team: +v.team };
          if (x) Object.assign(x, info);
          else {
            users.push({ ...info, id: nextId++, status: 1, age: 0, secure: false });
            query = '';
            role = status = team = page = 0;
            sort = -1;
            state.locate = nextId - 1;
          }
          done(x ? 'Usuário atualizado' : 'Convite criado');
        },
        x ? 'Salvar' : 'Convidar',
        !x
          ? ''
          : invited
            ? b('Reenviar', () => {
                x.age = 0;
                done('Reenvio simulado');
              }) +
              b('Cancelar convite', () =>
                modal(
                  'Cancelar convite?',
                  E(x.email),
                  () => {
                    users.splice(users.indexOf(x), 1);
                    selected.delete(x.id);
                    done('Convite cancelado');
                  },
                  'Confirmar',
                ),
              )
            : b(x.status ? 'Reativar' : 'Suspender', () => {
                x.status = x.status ? 0 : 2;
                done('Status atualizado');
              }),
      );
    }
    function render() {
      const active = users.filter((x) => !x.status),
        recent = active.filter((x) => x.age < 10080).length,
        pending = users.filter((x) => x.status === 1),
        used = seats();
      const list = users.filter(
        (x) =>
          (!role || x.role === role - 1) &&
          (!team || x.team === team - 1) &&
          (!status || x.status === status - 1) &&
          matches(x.name + ' ' + x.email),
      );
      if (sort >= 0)
        list.sort(
          (a, b) =>
            dir * (sort === 5 ? a.age - b.age : values(a)[sort].localeCompare(values(b)[sort], 'pt-BR')),
        );
      const csv = () =>
        recordCSV(
          'usuarios.csv',
          columns.concat('E-mail'),
          (selected.size ? users.filter((x) => selected.has(x.id)) : list).map((x) =>
            values(x).concat(x.email),
          ),
        );
      const metric = (id, t, n, detail) =>
        card(id, t, '<div class="figure">' + n + '</div>' + sm(detail), 3, 'metric');
      const badge = (v, i) => '<span class="statePill status' + i + '">' + v + '</span>';
      const identity = (x) =>
        b(
          '<span class="' +
            (x.id ? '' : 'online') +
            '">' +
            face([4, 3, 0, 1, 5, 0, 3, 1, 4, 2][x.id] ?? x.id) +
            '</span><span>' +
            E(x.name) +
            (x.id ? '' : ' ' + badge('Você', 5)) +
            sm(E(x.email)) +
            '</span>',
          () => (x.id === 1 ? location.assign('/catalogo/paginas/usuarios/conta') : edit(x)),
          'plain identity',
        );
      const cells = (x) => [
        identity(x),
        badge(roles[x.role], [4, 1, 0, 5, 2][x.role]),
        x.role === 4 ? sm(teams[x.team].toUpperCase()) : teams[x.team],
        badge(states[x.status], [0, 1, 3][x.status]),
        x.status === 1
          ? '—'
          : badge(
              '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor"><path d="M8 1 2 3v4q0 5 6 8 6-3 6-8V3Z"/><path d="' +
                (x.secure ? 'M5 8l2 2 4-4' : 'M8 4v5m0 1v1') +
                '"/></svg> ' +
                factor(x),
              x.secure ? 0 : 2,
            ),
        access(x) + sm(x.status === 1 ? elapsed(x.age) : x.id ? 'Web' : 'Berlim · Chrome'),
        b('···', () => edit(x), 'more', 'Ações de ' + x.name),
      ];
      page = recordPage(list, page, size);
      const jump = (n) => {
        page = n;
        draw();
      };
      const results = (x, check, toggle) =>
        '<tr><td>' +
        check('Selecionar ' + x.name, selected.has(x.id), () => {
          toggle(x);
          draw();
        }) +
        '</td><td>' +
        cells(x).join('</td><td>') +
        '</td></tr>';
      return (
        (only
          ? ''
          : '<header><h1>Usuários</h1>' +
            sm('Pessoas com acesso ao espaço de trabalho do estúdio') +
            '<div class="tools">' +
            b(icon('download') + 'Exportar', csv) +
            b(icon('plus') + 'Convidar usuário', () => edit(), 'active') +
            '</div></header>') +
        metric(
          'total',
          'Total de usuários',
          users.length,
          used + ' da equipe · ' + (users.length - used) + ' clientes',
        ) +
        metric(
          'atividade',
          'Ativos · 7 dias',
          recent,
          Math.round((100 * recent) / active.length) + '% das contas ativas',
        ) +
        metric(
          'convites',
          'Convites pendentes',
          pending.length,
          pending.length
            ? 'Mais antigo · ' + elapsed(Math.max(...pending.map((x) => x.age)))
            : 'Sem pendências',
        ) +
        card(
          'vagas',
          'Licenças · Plano Studio',
          '<div class="figure">' +
            used +
            ' <span>de 15</span></div><div class="licenseBar"><div style="width:' +
            (used / 15) * 100 +
            '%"></div></div><a href="/catalogo/paginas/usuarios/planos">' +
            (15 - used) +
            ' disponíveis · Cobrança e planos →</a>',
          3,
          'metric licenses',
        ) +
        card(
          'membros',
          'Membros do espaço de trabalho',
          sm('A equipe usa licenças pagas. O acesso de clientes é gratuito.') +
            '<div class="filters"><div>' +
            icon('search') +
            search('Buscar por nome ou e-mail…') +
            '</div>' +
            select('statusFilter', ['Todos os status', ...states], status) +
            select('teamFilter', ['Todas as equipes', ...teams], team) +
            '</div><div class="statusBar">' +
            L('Todos|Proprietário|Admins|Editores|Leitores|Clientes')
              .map((t, i) =>
                b(
                  t,
                  () => {
                    role = i;
                    jump(0);
                  },
                  role === i ? 'active' : '',
                ),
              )
              .join('') +
            (selected.size
              ? b('Limpar seleção (' + selected.size + ')', () => {
                  selected.clear();
                  draw();
                }) + b('Exportar seleção', csv)
              : '') +
            '</div>' +
            recordTable(
              list,
              columns,
              selected,
              page,
              size,
              sort,
              dir,
              jump,
              (i, d) => {
                sort = i;
                dir = d;
              },
              results,
            ),
        )
      );
    }
    root.oninput = (e) => {
      if (e.target.type === 'search') {
        query = e.target.value;
        page = 0;
        draw();
      }
    };
    root.onchange = (e) => {
      const el = e.target;
      if (el.dataset.act != null) return actions[el.dataset.act]();
      if (el.name === 'statusFilter') status = +el.value;
      else if (el.name === 'teamFilter') team = +el.value;
      else if (el.name === 'pageSize') size = +el.selectedOptions[0].textContent;
      else return;
      page = 0;
      draw();
    };

    return render;
  }

  function clientList() {
    const owners = L('Olivia|Sara|Alex|Jon'),
      industries = L('Beleza|Ar livre|Hotelaria|Moda|Tecnologia|Design|Alimentação');
    const states = L('Ativo|Lead|Pausado|Perdido');
    const columns = L('Cliente|Status|Responsável|Setor|Projetos|Receita no ano|Último contato');
    const names = L(
      'Alma Bakery|Atelier Sora|Basalt Studio|Brisk Running|Cobalt Audio|Dune Leather|Ember Candles|Fjord Outdoor|Flint Knives|Grove Gardens|Halden|Harbor Shoes|Iris Beauty|Juniper Kids|Kaya Ceramics|Kiln & Clay|Linen Lane|Lume Studio|Maple Audio|Mira Optics|Nordic Thread|Nova Agency|Orbit Goods|Orbi Labs|Pique|Quartz Design|River House|Sand Studio|Sierra Sports|Sol Atelier|Terra Home|Union Labs|Velvet Fox|West End|Willow Works|Zenith',
    );
    const statuses = [
      3,
      1,
      1,
      3,
      0,
      1,
      0,
      0,
      3,
      0,
      ...range(10).map(() => 0),
      ...range(7).map(() => 1),
      ...range(6).map(() => 2),
      3,
      3,
      3,
    ];
    const clients = names.map((name, id) => ({
      id,
      name,
      site: name.toLowerCase().replace(/[^a-z]/g, '') + '.com',
      status: statuses[id],
      owner: [0, 1, 2, 1, 0, 3, 2, 3, 0, 3][id] ?? id % 4,
      industry: [0, 1, 2, 2, 3, 1, 3, 1, 2, 3][id] ?? id % 7,
      projects: [0, 2, 4, 5, 0, 5, 5, 4, 3, 4][id] ?? id % 6,
      revenue:
        ([36, 53.6, 12.6, 67.5, 47.2, 20.5, 48.6, 64.2, 51.6, 53][id] ?? ((id * 173) % 690) / 10) * 1000,
      contact:
        id === 7
          ? date(-1)
          : id < 10
            ? today.getFullYear() + '-' + L('09-28|09-21|10-03|09-17|10-20|10-11|09-07||10-18|09-20')[id]
            : date(-id),
    }));
    const selected = new Set();
    let status = -1,
      owner = 0,
      industry = 0,
      compact = false,
      sort = 0,
      dir = 1,
      page = 0,
      size = 10,
      nextId = clients.length;
    const normalize = (t) =>
      t
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
    const values = (x) => [
      x.name,
      states[x.status],
      owners[x.owner],
      industries[x.industry],
      x.projects,
      x.revenue,
      x.contact,
    ];
    const money = (n) =>
      '€' +
      (n >= 1000
        ? (n / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mil'
        : n.toLocaleString('pt-BR'));
    const csv = (list) =>
      recordCSV(
        'clientes.csv',
        columns.concat('Site'),
        list.map((x) => values(x).concat(x.site)),
      );
    function edit(x) {
      modal(
        x ? 'Editar registro' : 'Novo registro',
        field('name', 'Cliente', x?.name, 'text', 'required pattern=".*\\S.*"') +
          field('site', 'Site', x?.site, 'text', 'required') +
          '<label>Status' +
          select('status', states, x?.status) +
          '</label><label>Responsável' +
          select('owner', owners, x?.owner) +
          '</label><label>Setor' +
          select('industry', industries, x?.industry) +
          '</label>' +
          row(
            field('projects', 'Projetos', x?.projects ?? 0, 'number', 'required min="0"'),
            field('revenue', 'Receita no ano (€)', x?.revenue ?? 0, 'number', 'required min="0" step="0.01"'),
          ) +
          field('contact', 'Último contato', x?.contact || date(0), 'date', 'required'),
        (v) => {
          for (const key of ['status', 'industry', 'owner', 'projects', 'revenue']) v[key] = +v[key];
          if (x) Object.assign(x, v);
          else {
            clients.push({ ...v, id: nextId++ });
            query = '';
            owner = industry = page = 0;
            status = -1;
            sort = 0;
            dir = 1;
            state.locate = nextId - 1;
          }
          done('Registro salvo');
        },
      );
    }
    const options = (x) =>
      modal(
        x.name,
        sm(E(x.site)) +
          values(x)
            .slice(1)
            .map((v, i) => row(grow(columns[i + 1]), E(i === 4 ? money(v) : i === 5 ? pretty(v) : v)))
            .join('') +
          row(
            b('Editar', () => edit(x), 'active'),
            b('Registrar acompanhamento', () => {
              x.contact = date(0);
              done('Contato registrado');
            }),
            b('Excluir', () =>
              modal(
                'Excluir registro?',
                E(x.name),
                () => {
                  clients.splice(clients.indexOf(x), 1);
                  selected.delete(x.id);
                  done('Registro excluído');
                },
                'Excluir',
              ),
            ),
          ),
      );
    function render() {
      const list = clients.filter(
        (x) =>
          (status < 0 || status === x.status) &&
          (!owner || owner === x.owner + 1) &&
          (!industry || industry === x.industry + 1) &&
          normalize([x.name, x.site, industries[x.industry], owners[x.owner]].join(' ')).includes(
            normalize(query),
          ),
      );
      list.sort((a, b) => {
        const u = values(a)[sort],
          v = values(b)[sort];
        return dir * (typeof u === 'number' ? u - v : u.localeCompare(v, 'pt-BR'));
      });
      page = recordPage(list, page, size);
      const jump = (n) => {
        page = n;
        draw();
      };
      const results = (x, check, toggle) =>
        '<tr class="status' +
        x.status +
        '"><td>' +
        check('Selecionar ' + x.name, selected.has(x.id), () => {
          toggle(x);
          draw();
        }) +
        '</td><td>' +
        b(
          '<span class="initials shade' +
            (x.id % 4) +
            '">' +
            E(
              x.name
                .split(/\s+/)
                .slice(0, 2)
                .map((t) => t[0])
                .join('')
                .toUpperCase(),
            ) +
            '</span><span>' +
            E(x.name) +
            sm(E(x.site)) +
            '</span>',
          () => options(x),
          'plain identity',
        ) +
        '</td><td><span class="statePill">' +
        states[x.status] +
        '</span></td><td>' +
        face([4, 2, 3, 1][x.owner]) +
        owners[x.owner] +
        '</td><td>' +
        industries[x.industry] +
        '</td><td>' +
        x.projects +
        '</td><td>' +
        money(x.revenue) +
        '</td><td>' +
        (x.contact === date(0) ? 'Hoje' : x.contact === date(-1) ? 'Ontem' : pretty(x.contact)) +
        '</td><td>' +
        b('···', () => options(x), 'more', 'Ações de ' + x.name) +
        '</td></tr>';
      return (
        (only
          ? ''
          : '<header><h1>Lista de dados</h1>' +
            sm('Pesquise, filtre e edite os registros do estúdio') +
            '<div class="tools">' +
            b(icon('download') + 'Exportar', () =>
              csv(selected.size ? clients.filter((x) => selected.has(x.id)) : list),
            ) +
            b(icon('plus') + 'Novo registro', () => edit(), 'active') +
            '</div></header>') +
        card(
          'clientes',
          'Clientes',
          sm(clients.length + ' empresas que trabalham com o estúdio') +
            '<div class="density">' +
            ['Confortável', 'Compacta']
              .map((t, i) =>
                b(
                  t,
                  () => {
                    compact = !!i;
                    draw();
                  },
                  compact === !!i ? 'active' : '',
                ),
              )
              .join('') +
            '</div>' +
            '<div class="filters"><div>' +
            icon('search') +
            search('Buscar clientes, sites ou setores…') +
            '</div>' +
            select('ownerFilter', ['Todos os responsáveis', ...owners], owner) +
            select('industryFilter', ['Todos os setores', ...industries], industry) +
            '</div>' +
            '<div class="statusBar">' +
            L('Todos|Ativos|Leads|Pausados|Perdidos')
              .map((t, i) =>
                b(
                  (i ? '<i></i>' : '') + t + ' ' + clients.filter((x) => !i || x.status === i - 1).length,
                  () => {
                    status = i - 1;
                    jump(0);
                  },
                  'status' + (i - 1) + (status === i - 1 ? ' active' : ''),
                ),
              )
              .join('') +
            (selected.size
              ? b('Limpar seleção (' + selected.size + ')', () => {
                  selected.clear();
                  draw();
                }) + b('Exportar seleção', () => csv(clients.filter((x) => selected.has(x.id))))
              : '') +
            '</div>' +
            recordTable(
              list,
              columns,
              selected,
              page,
              size,
              sort,
              dir,
              jump,
              (i, d) => {
                sort = i;
                dir = d;
              },
              results,
              compact,
              'Clientes',
            ),
        )
      );
    }
    root.oninput = (e) => {
      if (e.target.type === 'search') {
        query = e.target.value;
        page = 0;
        draw();
      }
    };
    root.onchange = (e) => {
      const el = e.target;
      if (el.dataset.act != null) return actions[el.dataset.act]();
      if (el.name === 'ownerFilter') owner = +el.value;
      else if (el.name === 'industryFilter') industry = +el.value;
      else if (el.name === 'pageSize') size = +el.selectedOptions[0].textContent;
      else return;
      page = 0;
      draw();
    };
    return render;
  }
  function draw() {
    const focused = $('input[type=search]') === document.activeElement,
      pos = focused ? document.activeElement.selectionStart : 0;
    const listTop = $('.scroll')?.scrollTop || 0,
      top = $('.history')?.scrollTop || 0;
    const noticeScroll = $('.noticeScroll'),
      noticeOffset = noticeScroll ? [noticeScroll.scrollLeft, noticeScroll.scrollTop] : null;
    const detailTop = $('#exemplo-detalhes')?.scrollTop || 0;
    const gridTop = $('.register .products')?.scrollTop || 0,
      basketTop = $('.basket')?.scrollTop || 0;
    actions = [];
    const body =
      view === 55
        ? renderRestricted()
        : view === 54
          ? renderLaunch()
          : view === 53
            ? renderMaintenance()
            : view === 52
              ? renderMissing()
              : view === 51
                ? renderEditor()
                : view === 49
                  ? renderJournal()
                  : view === 48
                    ? renderSecurity()
                    : view === 46
                      ? renderAccount()
                      : view === 45
                        ? renderNotifications()
                        : view === 44
                          ? renderAccount()
                          : view === 43
                            ? renderSecurity()
                            : view === 42 || view === 47
                              ? renderPersonal()
                              : view >= 32 && view <= 40
                                ? renderAccount()
                                : view === 31
                                  ? renderUsers()
                                  : view === 29
                                    ? renderForm()
                                    : view === 28
                                      ? renderClients()
                                      : [inbox, manager, posPage, chat, publish, calendar][view - 20]();
    root.innerHTML =
      '<div class="appgrid' +
      (view === 53 || view === 54 || view === 55
        ? ' lostPage maintenance' +
          (view === 54 ? ' launch' : view === 55 ? ' crewOnly' : '') +
          (only ? ' isolated' : '')
        : view === 52
          ? ' lostPage' + (only ? ' isolated' : '')
          : view === 51
            ? ' clientForm account personal storyEditor' + (only ? ' isolated' : '')
            : view === 49
              ? ' clientForm account journal' + (only ? ' isolated' : '')
              : view === 48
                ? ' clientForm account personal personalSecurity security passwordPage' +
                  (only ? ' isolated' : '')
                : view === 47
                  ? ' clientForm account personal security profileWizard' + (only ? ' isolated' : '')
                  : view === 46
                    ? ' clientForm account personal security connections myConnections' +
                      (only ? ' isolated' : '')
                    : view === 45
                      ? ' clientForm account personal security notices myNotices' + (only ? ' isolated' : '')
                      : view === 44
                        ? ' clientForm account personal security billing personalBilling' +
                          (only ? ' isolated' : '')
                        : view === 43
                          ? ' clientForm account personal personalSecurity' + (only ? ' isolated' : '')
                          : view === 42
                            ? ' clientForm account personal' + (only ? ' isolated' : '')
                            : view >= 32 && view <= 40
                              ? ' clientForm account' +
                                (view >= 37
                                  ? ' security publicProfile' +
                                    (view === 40
                                      ? ' crewPage networkPage'
                                      : view === 39
                                        ? ' crewPage projectPage'
                                        : view === 38
                                          ? ' crewPage'
                                          : '')
                                  : view === 36
                                    ? ' security connections'
                                    : view === 35
                                      ? ' security notices'
                                      : view === 34
                                        ? ' security billing'
                                        : view === 33
                                          ? ' security'
                                          : '') +
                                (only ? ' isolated' : '')
                              : view === 31
                                ? ' clientList members'
                                : view === 29
                                  ? ' clientForm' + (only ? ' isolated' : '')
                                  : view === 28
                                    ? ' clientList'
                                    : [20, 21, 22, 23, 24, 25].includes(view)
                                      ? [
                                          ' mailbox',
                                          ' filemanager',
                                          ' register',
                                          ' chatdesk',
                                          ' publishing',
                                          ' planner',
                                        ][view - 20] + (only ? ' isolated' : '')
                                      : '') +
      '">' +
      body +
      '</div><dialog aria-label="Ações"></dialog><output role="status"></output>';
    if (noticeOffset) $('.noticeScroll')?.scrollTo(...noticeOffset);
    if (view === 23 && $('.scroll') && !focused) $('.scroll').scrollTop = listTop;
    if (view === 20) {
      if ($('.scroll') && state.lastFolder === folder && !focused) $('.scroll').scrollTop = listTop;
      if ($('.history') && state.lastMail === current) $('.history').scrollTop = top;
      state.lastMail = current;
      state.lastFolder = folder;
    }
    if (view === 21) {
      if ($('.scroll') && state.place === place && !focused) $('.scroll').scrollTop = listTop;
      if ($('#exemplo-detalhes') && state.doc === doc) $('#exemplo-detalhes').scrollTop = detailTop;
      state.place = place;
      state.doc = doc;
    }
    if (view === 22) {
      if ($('.products') && !focused && state.lastCat === state.cat) $('.products').scrollTop = gridTop;
      state.lastCat = state.cat;
      if ($('.basket')) $('.basket').scrollTop = basketTop;
      root.querySelectorAll('.unavailable').forEach((el) => (el.disabled = true));
      if ($('#exemplo-venda')) {
        $('#exemplo-venda>.arow button').disabled = !subtotal(cart);
        $('.checkout>.tile').disabled = closed || !subtotal(cart);
      }
    }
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
    if (view === 20 && el.name === 'attachment') {
      current.files.push(...el.files);
      draw();
    }
    if (el.name === 'chatfile') {
      room.file = el.files[0];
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
  const renderNotifications = view === 45 ? personalNotifications() : null;
  const renderRestricted = view === 55 ? restrictedPage() : null;
  const renderLaunch = view === 54 ? launchPage() : null;
  const renderMaintenance = view === 53 ? maintenancePage() : null;
  const renderMissing = view === 52 ? missingPage(files) : null;
  const renderEditor = view === 51 ? storyEditor(files) : null;
  const renderJournal = view === 49 ? journal(files) : null;
  const renderSecurity = view === 43 || view === 48 ? personalSecurity() : null;
  const renderPersonal = view === 42 || view === 47 ? personalAccount() : null;
  const renderAccount = view === 46 || view === 44 || (view >= 32 && view <= 40) ? account() : null;
  const renderUsers = view === 31 ? userList() : null;
  const renderForm = view === 29 ? registration() : null;
  const renderClients = view === 28 ? clientList() : null;
  if (view === 21)
    doc = docs.find((x) => x.name === new URLSearchParams(location.search).get('arquivo')) || doc;
  draw();
}
