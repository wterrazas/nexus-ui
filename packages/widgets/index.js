function mediaClock(seconds) {
  const time = Math.max(0, Math.floor(seconds || 0));
  return Math.floor(time / 60) + ':' + String(time % 60).padStart(2, '0');
}

function mountVideoPlayer(scope, signal) {
  const video = scope.querySelector('video');
  const shell = scope.querySelector('[data-video-shell]');
  const document = scope.ownerDocument;
  const play = scope.querySelector('[data-video-play]');
  const mute = scope.querySelector('[data-video-mute]');
  const volume = scope.querySelector('[data-video-volume]');
  const seek = scope.querySelector('[data-video-seek]');
  const clock = scope.querySelector('[data-video-clock]');
  const floating = scope.querySelector('[data-video-float]');
  const fullscreen = scope.querySelector('[data-video-fullscreen]');
  const status = scope.querySelector('[data-video-status]');
  const choices = [...scope.querySelectorAll('[data-video-review]')];

  function updateTime() {
    if (!seek) return;
    const duration = Number.isFinite(video.duration) ? video.duration : 0;
    seek.max = String(duration);
    seek.disabled = !duration;
    seek.value = String(video.currentTime);
    seek.setAttribute('aria-valuetext', mediaClock(video.currentTime) + ' de ' + mediaClock(duration));
    clock.textContent = mediaClock(video.currentTime) + ' / ' + mediaClock(duration);
  }

  function updateControls() {
    if (play) play.textContent = video.paused ? 'Reproduzir' : 'Pausar';
    if (mute) {
      mute.setAttribute('aria-pressed', String(video.muted));
      volume.value = String(video.volume);
    }
  }

  function setFloating(active) {
    shell.toggleAttribute('data-floating', active);
    floating.setAttribute('aria-pressed', String(active));
    floating.querySelector('[data-video-float-label]').textContent = active ? 'Fechar janela flutuante' : 'Janela flutuante';
  }

  if (play) {
    video.controls = false;
    scope.querySelector('[data-video-controls]').hidden = false;
    video.addEventListener('loadedmetadata', updateTime, { signal });
    video.addEventListener('timeupdate', updateTime, { signal });
    for (const event of ['play', 'pause', 'ended', 'volumechange']) video.addEventListener(event, updateControls, { signal });
    seek.addEventListener('input', () => { video.currentTime = Number(seek.value); }, { signal });
    volume.addEventListener('input', () => {
      video.volume = Number(volume.value);
      if (video.volume > 0) video.muted = false;
    }, { signal });
    scope.querySelector('[data-video-rate]').addEventListener('change', event => {
      video.playbackRate = Number(event.target.value);
    }, { signal });
    updateTime();
    updateControls();
  }

  if (fullscreen) {
    fullscreen.hidden = !document.fullscreenEnabled;
    document.addEventListener('fullscreenchange', () => {
      fullscreen.textContent = document.fullscreenElement === shell ? 'Sair da tela inteira' : 'Tela inteira';
    }, { signal });
  }

  scope.addEventListener('click', async event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button === play) {
      if (!video.paused) video.pause();
      else {
        try {
          await video.play();
        } catch (error) {
          if (error.name !== 'AbortError' && !signal.aborted) status.textContent = 'Não foi possível reproduzir o vídeo.';
        }
      }
    } else if (button === mute) {
      video.muted = !video.muted;
    } else if (button === floating) {
      setFloating(!shell.hasAttribute('data-floating'));
    } else if (button === fullscreen) {
      try {
        if (document.fullscreenElement === shell) await document.exitFullscreen();
        else await shell.requestFullscreen();
      } catch {
        if (!signal.aborted) status.textContent = 'Tela inteira indisponível neste contexto.';
      }
    } else if (button.hasAttribute('data-video-time')) {
      video.currentTime = Number(button.dataset.videoTime);
      status.textContent = 'Trecho selecionado em ' + mediaClock(video.currentTime) + '.';
    } else if (button.hasAttribute('data-video-review')) {
      choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
      status.textContent = button.dataset.videoReview;
    }
  }, { signal });

  if (floating) {
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && shell.hasAttribute('data-floating') && scope.contains(document.activeElement)) {
        if (document.fullscreenElement) return;
        setFloating(false);
        floating.focus();
      }
    }, { signal });
  }

  video.addEventListener('error', () => { status.textContent = 'O arquivo de vídeo está indisponível.'; }, { signal });
  signal.addEventListener('abort', () => {
    video.pause();
    if (floating) setFloating(false);
    if (document.fullscreenElement === shell) document.exitFullscreen().catch(() => {});
    if (play) {
      video.controls = true;
      scope.querySelector('[data-video-controls]').hidden = true;
    }
  }, { once: true });
}

function mountClipDialog(scope, signal) {
  const dialog = scope.querySelector('dialog');
  const video = dialog.querySelector('video');
  const title = dialog.querySelector('h3');
  let opener;
  let start = 0;
  let end = 0;

  scope.addEventListener('click', event => {
    const button = event.target.closest('[data-video-clip]');
    if (!button) return;
    opener = button;
    start = Number(button.dataset.videoClip);
    end = start + 4;
    title.textContent = button.textContent;
    video.currentTime = start;
    dialog.showModal();
  }, { signal });

  video.addEventListener('seeking', () => {
    if (!dialog.open) return;
    if (video.currentTime < start || video.currentTime > end) video.currentTime = Math.min(end, Math.max(start, video.currentTime));
  }, { signal });
  video.addEventListener('play', () => {
    if (video.currentTime >= end) video.currentTime = start;
  }, { signal });
  video.addEventListener('timeupdate', () => {
    if (dialog.open && video.currentTime >= end) video.pause();
  }, { signal });
  dialog.addEventListener('close', () => {
    video.pause();
    opener?.focus();
  }, { signal });
  signal.addEventListener('abort', () => {
    video.pause();
    if (dialog.open) dialog.close();
  }, { once: true });
}

function mountScrollPanel(scope, signal) {
  const viewport = scope.querySelector('[data-scroll-viewport]');
  const indicator = scope.querySelector('[data-scroll-indicator]');
  const form = scope.querySelector('form');
  const items = viewport.querySelector('[data-scroll-items]');

  function updatePosition() {
    const travel = viewport.scrollHeight - viewport.clientHeight;
    indicator.value = travel > 0 ? Math.max(0, viewport.scrollTop) * 100 / travel : 0;
  }

  if (indicator) {
    viewport.addEventListener('scroll', updatePosition, { signal });
    const observer = new ResizeObserver(updatePosition);
    observer.observe(viewport);
    if (items) observer.observe(items);
    signal.addEventListener('abort', () => observer.disconnect(), { once: true });
    updatePosition();
  }

  viewport.addEventListener('keydown', event => {
    if (event.target !== viewport || event.altKey || event.ctrlKey || event.metaKey) return;
    const horizontal = { ArrowLeft: -40, ArrowRight: 40 }[event.key];
    const vertical = { ArrowUp: -40, ArrowDown: 40, PageUp: -viewport.clientHeight,
      PageDown: viewport.clientHeight, Home: -viewport.scrollHeight, End: viewport.scrollHeight }[event.key];
    if (horizontal && viewport.scrollWidth > viewport.clientWidth) {
      event.preventDefault();
      viewport.scrollLeft += horizontal;
    } else if (vertical && viewport.scrollHeight > viewport.clientHeight) {
      event.preventDefault();
      viewport.scrollTop += vertical;
    }
  }, { signal });

  scope.addEventListener('click', event => {
    const button = event.target.closest('[data-scroll-to]');
    if (!button) return;
    viewport.scrollTop = button.dataset.scrollTo === 'end' ? viewport.scrollHeight : 0;
  }, { signal });

  form?.addEventListener('submit', event => {
    event.preventDefault();
    const field = form.querySelector('input');
    const message = field.value.trim();
    if (!message) {
      field.value = '';
      field.focus();
      return;
    }
    const entry = scope.ownerDocument.createElement('li');
    entry.textContent = 'Você: ' + message;
    items.append(entry);
    form.reset();
    viewport.scrollTop = viewport.scrollHeight;
    scope.querySelector('[data-scroll-status]').textContent = 'Mensagem enviada ao histórico.';
    field.focus();
  }, { signal });
}

function mountRatingPanel(scope, signal) {
  const groups = [...scope.querySelectorAll('[data-rating-stars]')];
  const status = scope.querySelector('[data-rating-status]');
  const selectedScore = group => Number(group.querySelector('input:checked')?.value ?? 0);

  function updateStars() {
    for (const group of groups) {
      const score = selectedScore(group);
      for (const label of group.querySelectorAll('label[data-rating-value]')) {
        label.toggleAttribute('data-filled', Number(label.dataset.ratingValue) <= score);
      }
    }
  }

  updateStars();
  scope.addEventListener('change', event => {
    if (!event.target.matches('input[type="radio"]')) return;
    updateStars();
    if (status) {
      const stars = event.target.closest('[data-rating-stars]');
      const label = stars?.querySelector('legend').textContent;
      status.textContent = stars ? label + ': ' + event.target.value + ' de 5.' : 'Recomendação: ' + event.target.value + ' de 10.';
    }
  }, { signal });
  if (scope.matches('form')) {
    scope.addEventListener('submit', event => {
      event.preventDefault();
      const average = groups.reduce((total, group) => total + selectedScore(group), 0) / groups.length;
      status.textContent = 'Avaliação registrada. Média: ' + average.toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + ' de 5.';
    }, { signal });
  }
}

function tableGroupRows(rows, index, collapsed, doc) {
  const groups = new Map();
  for (const row of rows) {
    const label = row.cells[index].textContent.trim();
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push(row);
  }
  return [...groups].flatMap(([label, members]) => {
    const expanded = !collapsed.has(label);
    const row = doc.createElement('tr');
    row.className = 'nexus-table-group';
    const cell = row.insertCell();
    cell.colSpan = members[0].cells.length;
    const button = doc.createElement('button');
    button.type = 'button';
    button.className = 'btn btn-outline-secondary';
    button.dataset.tableGroupKey = label;
    button.setAttribute('aria-expanded', String(expanded));
    button.textContent = label + ' (' + members.length + ')';
    cell.append(button);
    return expanded ? [row, ...members] : [row];
  });
}

function mountTableEditor(scope, rows, render, resetView, signal) {
  const doc = scope.ownerDocument;
  const body = scope.querySelector('tbody');
  const message = scope.querySelector('[data-table-message]');
  const add = scope.querySelector('[data-table-add]');
  const undo = scope.querySelector('[data-table-undo]');
  const history = [];
  const template = rows[0].cloneNode(true);
  const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  let editing = null;
  let nextService = 1;

  function setValue(button, value) {
    button.dataset.value = value;
    const kind = button.dataset.tableEdit;
    button.textContent = kind === 'price' ? money.format(Number(value) / 100) : value;
    if (kind !== 'name') button.closest('td').dataset.sortValue = value;
  }

  function updateTotal(row) {
    const values = [...row.querySelectorAll('[data-table-edit]')].map(button => button.dataset.value);
    const cents = Number(values[1]) * Number(values[2]);
    row.cells[3].dataset.sortValue = cents;
    row.cells[3].textContent = money.format(cents / 100);
    for (const [index, button] of [...row.querySelectorAll('[data-table-edit]')].entries()) {
      const heading = scope.querySelector('thead tr').cells[index].querySelector('button').firstChild.textContent;
      button.setAttribute('aria-label', button.textContent + ', Editar ' + heading.toLowerCase() + ' de ' + values[0]);
    }
  }

  function close(restore = false) {
    if (!editing) return;
    const { button, form } = editing;
    editing = null;
    form.remove();
    button.hidden = false;
    if (restore) button.focus();
  }

  function remember(change) {
    history.push(change);
    undo.setAttribute('aria-disabled', 'false');
  }

  function start(button) {
    if (editing?.button === button) return;
    close();
    const kind = button.dataset.tableEdit;
    const old = button.dataset.value;
    const row = button.closest('tr');
    const form = doc.createElement('form');
    form.className = 'nexus-table-editor';
    const input = doc.createElement('input');
    input.className = 'form-control';
    input.required = true;
    const labels = { name: 'Nome do serviço', quantity: 'Quantidade do serviço', price: 'Preço unitário do serviço' };
    input.setAttribute('aria-label', labels[kind]);
    if (kind === 'name') {
      input.maxLength = 70;
    } else {
      input.type = 'number';
      input.min = '0';
      input.max = kind === 'quantity' ? '9999' : '999999';
      input.step = kind === 'quantity' ? '1' : '0.01';
    }
    input.value = kind === 'price' ? Number(old) / 100 : old;
    const save = doc.createElement('button');
    save.className = 'btn btn-primary';
    save.type = 'submit';
    save.textContent = 'Salvar';
    const cancel = doc.createElement('button');
    cancel.className = 'btn btn-outline-secondary';
    cancel.type = 'button';
    cancel.textContent = 'Cancelar';
    form.append(input, save, cancel);
    button.after(form);
    button.hidden = true;
    editing = { button, form };
    input.focus();
    input.select();

    function cancelEdit() {
      close(true);
      message.textContent = 'Edição cancelada.';
    }
    cancel.addEventListener('click', cancelEdit);
    form.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      cancelEdit();
    });
    input.addEventListener('input', () => input.setCustomValidity(''));
    form.addEventListener('submit', event => {
      event.preventDefault();
      const value = kind === 'price' ? String(Math.round(input.valueAsNumber * 100)) : input.value.trim();
      if (!value) {
        input.setCustomValidity('Informe o nome do serviço.');
        input.reportValidity();
        return;
      }
      if (value !== old) {
        remember(() => {
          setValue(button, old);
          updateTotal(row);
        });
        setValue(button, value);
        updateTotal(row);
      }
      close();
      render();
      (button.isConnected ? button : scope.querySelector('[data-table-search]')).focus();
      message.textContent = 'Serviço salvo.';
    });
  }

  for (const row of rows) updateTotal(row);
  body.addEventListener('click', event => {
    const button = event.target.closest('[data-table-edit]');
    if (button) start(button);
  }, { signal });
  body.addEventListener('dblclick', event => {
    const button = event.target.closest('td, th')?.querySelector('[data-table-edit]');
    if (button) start(button);
  }, { signal });
  add.addEventListener('click', () => {
    const row = template.cloneNode(true);
    const [name, quantity, price] = row.querySelectorAll('[data-table-edit]');
    setValue(name, 'Novo serviço ' + nextService++);
    setValue(quantity, '1');
    setValue(price, '0');
    updateTotal(row);
    rows.unshift(row);
    remember(() => rows.splice(rows.indexOf(row), 1));
    resetView();
    start(name);
    message.textContent = 'Serviço adicionado.';
  }, { signal });
  undo.addEventListener('click', () => {
    const change = history.pop();
    if (!change) return;
    change();
    undo.setAttribute('aria-disabled', String(history.length === 0));
    render();
    message.textContent = 'Alteração desfeita.';
  }, { signal });
  signal.addEventListener('abort', () => close(), { once: true });
  return close;
}

function mountTableOutputs(scope, rows, getResults, signal) {
  const doc = scope.ownerDocument;
  const browser = doc.defaultView;
  const table = scope.querySelector('table');
  const columns = [...scope.querySelectorAll('[data-table-column]')];
  const message = scope.querySelector('[data-table-message]');
  function snapshot() {
    const hidden = new Set(columns.filter(field => !field.checked).map(field => Number(field.dataset.tableColumn)));
    const visible = (_, index) => !hidden.has(index);
    const headings = [...table.tHead.rows[0].cells].filter(visible).map(cell => cell.querySelector('button').firstChild.textContent);
    const results = getResults().map(row => [...row.cells].filter(visible).map(cell => cell.textContent.trim()));
    return [headings, ...results];
  }
  for (const field of columns) field.addEventListener('change', () => {
    const index = Number(field.dataset.tableColumn);
    for (const row of [table.tHead.rows[0], ...rows]) row.cells[index].hidden = !field.checked;
    const empty = table.querySelector('[data-table-empty]');
    if (empty) empty.colSpan = 1 + columns.filter(field => field.checked).length;
  }, { signal });

  function exportFile(contents, type, extension) {
    const url = browser.URL.createObjectURL(new Blob([contents], { type }));
    const link = doc.createElement('a');
    link.href = url;
    link.download = 'projetos-nexus.' + extension;
    link.click();
    browser.setTimeout(() => browser.URL.revokeObjectURL(url), 1000);
  }
  function print(data) {
    const section = doc.createElement('section');
    section.className = 'nexus-table-print';
    const heading = doc.createElement('h1');
    heading.textContent = table.caption.textContent;
    const copy = doc.createElement('table');
    const header = copy.createTHead().insertRow();
    for (const label of data[0]) {
      const cell = doc.createElement('th');
      cell.scope = 'col';
      cell.textContent = label;
      header.append(cell);
    }
    const body = copy.createTBody();
    for (const line of data.slice(1)) {
      const row = body.insertRow();
      for (const value of line) row.insertCell().textContent = value;
    }
    section.append(heading, copy);
    doc.body.append(section);
    doc.body.classList.add('nexus-printing-table');
    try {
      browser.print();
    } finally {
      section.remove();
      doc.body.classList.remove('nexus-printing-table');
    }
  }
  for (const button of scope.querySelectorAll('[data-table-output]')) button.addEventListener('click', async () => {
    const data = snapshot();
    switch (button.dataset.tableOutput) {
      case 'csv':
        exportFile('\uFEFF' + data.map(row => row.map(value => '"' + value.replaceAll('"', '""') + '"').join(',')).join('\r\n'), 'text/csv;charset=utf-8', 'csv');
        break;
      case 'json':
        exportFile(JSON.stringify(data.slice(1).map(row => Object.fromEntries(data[0].map((label, index) => [label, row[index]]))), null, 2), 'application/json', 'json');
        break;
      case 'print':
        print(data);
        break;
      case 'copy': {
        const text = data.map(row => row.join('\t')).join('\n');
        const field = scope.querySelector('[data-table-copy-text]');
        try {
          await browser.navigator.clipboard.writeText(text);
          if (signal.aborted) return;
          field.hidden = true;
          message.textContent = 'Resultados copiados.';
        } catch {
          if (signal.aborted) return;
          field.hidden = false;
          field.value = text;
          field.focus();
          field.select();
          message.textContent = 'Use o comando de copiar para copiar o texto selecionado.';
        }
        break;
      }
    }
  }, { signal });
}

function mountInteractiveTable(scope, signal) {
  const doc = scope.ownerDocument;
  const body = scope.querySelector('tbody');
  const rows = [...body.rows];
  const sorts = [...scope.querySelectorAll('[data-sort-column]')];
  const search = scope.querySelector('[data-table-search]');
  const filters = [...scope.querySelectorAll('[data-table-filter]')];
  const size = scope.querySelector('[data-table-size]');
  const count = scope.querySelector('[data-table-count]');
  const pagination = scope.querySelector('[data-table-pagination]');
  const pages = scope.querySelector('[data-table-pages]');
  const collator = new Intl.Collator('pt-BR', { sensitivity: 'base', numeric: true });
  const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR').trim();
  const cellValue = cell => cell.dataset.sortValue ?? cell.textContent.trim();
  const group = scope.querySelector('[data-table-group]');
  const collapsed = new Set();
  let closeEditor;
  let page = 0;
  let order = null;
  let direction = 1;

  function matchesFilter(row, field) {
    if (!field.value) return true;
    const value = cellValue(row.cells[Number(field.dataset.tableFilter)]);
    if (!field.value.includes(':')) return value === field.value;
    const [min, max] = field.value.split(':').map(Number);
    return Number(value) > min && Number(value) <= max;
  }

  function getResults() {
    const query = normalize(search?.value ?? '');
    const results = rows.filter(row => (!query || normalize([...row.cells].map(cell => cell.textContent).join(' ')).includes(query)) &&
      filters.every(field => matchesFilter(row, field)));
    if (order) {
      const index = Number(order.dataset.sortColumn);
      const numeric = order.dataset.sortType === 'number';
      results.sort((a, b) => {
        const first = cellValue(a.cells[index]);
        const second = cellValue(b.cells[index]);
        return direction * (numeric ? Number(first) - Number(second) : collator.compare(first, second));
      });
    }
    return results;
  }

  function render() {
    closeEditor?.();
    const results = getResults();
    const pageSize = Number(size?.value ?? Math.max(1, results.length));
    const pageCount = Math.max(1, Math.ceil(results.length / pageSize));
    page = Math.max(0, Math.min(page, pageCount - 1));
    const start = page * pageSize;
    const groupFocus = doc.activeElement?.dataset.tableGroupKey;
    const visible = group ? tableGroupRows(results, Number(group.value), collapsed, doc) : results.slice(start, start + pageSize);
    body.replaceChildren(...visible);
    if (groupFocus) [...body.querySelectorAll('[data-table-group-key]')].find(button => button.dataset.tableGroupKey === groupFocus)?.focus();
    if (!results.length) {
      const cell = body.insertRow().insertCell();
      cell.dataset.tableEmpty = '';
      cell.colSpan = sorts.filter(sort => !sort.closest('th').hidden).length;
      cell.textContent = 'Nenhum registro corresponde aos filtros.';
    }
    if (count) count.textContent = pagination && results.length
      ? `${start + 1}–${Math.min(start + pageSize, results.length)} de ${results.length} registros`
      : `${results.length} registros`;
    if (!pagination) return;
    const restoreFocus = pages.contains(doc.activeElement);
    pages.replaceChildren();
    for (let index = 0; results.length && index < pageCount; index += 1) {
      const button = doc.createElement('button');
      button.type = 'button';
      button.className = index === page ? 'btn btn-primary' : 'btn btn-outline-secondary';
      button.dataset.tablePage = index;
      button.textContent = index + 1;
      if (index === page) button.setAttribute('aria-current', 'page');
      pages.append(button);
      if (restoreFocus && index === page) button.focus();
    }
    pagination.querySelector('[data-table-move="-1"]').setAttribute('aria-disabled', String(page === 0));
    pagination.querySelector('[data-table-move="1"]').setAttribute('aria-disabled', String(page === pageCount - 1));
  }

  for (const button of sorts) button.addEventListener('click', () => {
    direction = button === order ? -direction : 1;
    order = button;
    updateSort();
    restart();
  }, { signal });
  function updateSort() {
    for (const sort of sorts) {
      const header = sort.closest('th');
      if (sort === order) header.setAttribute('aria-sort', direction === 1 ? 'ascending' : 'descending');
      else header.removeAttribute('aria-sort');
      sort.querySelector('span').textContent = sort !== order ? '↕' : direction === 1 ? '↑' : '↓';
    }
  }
  function restart() {
    page = 0;
    render();
  }
  search?.addEventListener('input', restart, { signal });
  for (const field of [...filters, ...(size ? [size] : [])]) field.addEventListener('change', restart, { signal });
  scope.querySelector('[data-table-clear]')?.addEventListener('click', () => {
    search.value = '';
    for (const field of filters) field.value = '';
    restart();
  }, { signal });
  pagination?.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.getAttribute('aria-disabled') === 'true') return;
    page = button.dataset.tablePage === undefined ? page + Number(button.dataset.tableMove) : Number(button.dataset.tablePage);
    render();
  }, { signal });
  if (group) {
    group.addEventListener('change', () => {
      collapsed.clear();
      render();
    }, { signal });
    scope.querySelector('[data-table-expand]').addEventListener('click', () => {
      collapsed.clear();
      render();
    }, { signal });
    scope.querySelector('[data-table-collapse]').addEventListener('click', () => {
      for (const row of rows) collapsed.add(row.cells[Number(group.value)].textContent.trim());
      render();
    }, { signal });
    body.addEventListener('click', event => {
      const button = event.target.closest('[data-table-group-key]');
      if (!button) return;
      const key = button.dataset.tableGroupKey;
      if (collapsed.has(key)) collapsed.delete(key);
      else collapsed.add(key);
      render();
    }, { signal });
  }
  if (scope.querySelector('[data-table-add]')) closeEditor = mountTableEditor(scope, rows, render, () => {
    order = null;
    search.value = '';
    updateSort();
    restart();
  }, signal);
  if (scope.querySelector('[data-table-output]')) mountTableOutputs(scope, rows, getResults, signal);
  render();
}

function mountMap(scope, signal) {
  const pins = [...scope.querySelectorAll('[data-map-pin]')];
  const items = [...scope.querySelectorAll('[data-map-item]')];
  const filter = scope.querySelector('[data-map-filter]');
  const plane = scope.querySelector('.nexus-map-plane');
  const viewport = scope.querySelector('.nexus-map-scroll');
  const selection = scope.querySelector('[data-map-selection]');
  const scale = scope.querySelector('[data-map-scale]');
  const zoomIn = scope.querySelector('[data-map-zoom="in"]');
  const zoomOut = scope.querySelector('[data-map-zoom="out"]');
  const fullscreen = scope.querySelector('[data-map-fullscreen]');
  const doc = scope.ownerDocument;
  let selected = -1;
  let zoom = 100;

  function render() {
    let visible = 0;
    pins.forEach((pin, index) => {
      const show = !filter?.value || filter.value === pin.dataset.mapState;
      pin.hidden = !show;
      items[index].parentElement.hidden = !show;
      pin.setAttribute('aria-pressed', String(index === selected));
      items[index].setAttribute('aria-pressed', String(index === selected));
      if (show) visible += 1;
    });
    if (selected >= 0) {
      const item = items[selected];
      selection.textContent = item.querySelector('[data-map-name]').textContent + ' · ' + item.querySelector('[data-map-detail]').textContent;
    } else {
      selection.textContent = visible + ' locais · selecione um marcador ou um item da lista.';
    }
    if (!scale) return;
    const pin = pins[selected];
    plane.style.transformOrigin = pin ? pin.style.getPropertyValue('--pin-x') + ' ' + pin.style.getPropertyValue('--pin-y') : '50% 50%';
    plane.style.setProperty('--map-scale', zoom / 100);
    scale.textContent = zoom + '%';
    zoomIn.setAttribute('aria-disabled', String(zoom === 200));
    zoomOut.setAttribute('aria-disabled', String(zoom === 100));
  }

  scope.addEventListener('click', event => {
    const place = event.target.closest('[data-map-pin], [data-map-item]');
    if (place) {
      const index = Number(place.dataset.mapPin ?? place.dataset.mapItem);
      selected = selected === index ? -1 : index;
      render();
      if (selected >= 0 && place.hasAttribute('data-map-item')) {
        viewport.scrollLeft = pins[selected].offsetLeft - viewport.clientWidth / 2;
      }
      return;
    }
    const action = event.target.closest('[data-map-zoom]');
    if (!action || action.getAttribute('aria-disabled') === 'true') return;
    if (action.dataset.mapZoom === 'reset') zoom = 100;
    else zoom += action === zoomIn ? 25 : -25;
    render();
  }, { signal });
  fullscreen?.addEventListener('click', async () => {
    try {
      if (doc.fullscreenElement === scope) await doc.exitFullscreen();
      else await scope.requestFullscreen();
    } catch {
      selection.textContent = 'A tela cheia não está disponível neste navegador.';
    }
  }, { signal });
  if (fullscreen) doc.addEventListener('fullscreenchange', () => {
    fullscreen.textContent = doc.fullscreenElement === scope ? 'Sair da tela cheia' : 'Tela cheia';
  }, { signal });
  filter?.addEventListener('change', () => {
    if (filter.value && pins[selected]?.dataset.mapState !== filter.value) selected = -1;
    render();
  }, { signal });
  render();
}

function mountDashboardViews(scope, signal) {
  const panels = [...scope.querySelectorAll(':scope > [data-dashboard-panel]')];
  const select = scope.querySelector('[data-dashboard-view]');
  const steps = [...scope.querySelectorAll('[data-dashboard-step]')];
  const dismiss = scope.querySelector('[data-dashboard-dismiss]');
  const label = scope.querySelector('[data-dashboard-label]');
  let index = Number(scope.dataset.dashboardInitial ?? 0);
  const available = panels.map((_, index) => index);

  function render() {
    panels.forEach((panel, position) => { panel.hidden = position !== available[index]; });
    if (label) label.textContent = panels[available[index]]?.dataset.dashboardName ?? 'Nenhuma nota restante.';
    steps.forEach(button => {
      const next = index + Number(button.dataset.dashboardStep);
      button.setAttribute('aria-disabled', String(next < 0 || next >= available.length));
    });
    dismiss?.setAttribute('aria-disabled', String(available.length === 0));
  }
  select?.addEventListener('change', () => {
    index = Number(select.value);
    render();
  }, { signal });
  for (const button of steps) button.addEventListener('click', () => {
    if (button.getAttribute('aria-disabled') === 'true') return;
    index += Number(button.dataset.dashboardStep);
    render();
  }, { signal });
  dismiss?.addEventListener('click', () => {
    if (!available.length) return;
    available.splice(index, 1);
    index = Math.max(0, Math.min(index, available.length - 1));
    render();
  }, { signal });
  render();
}

function mountDashboardTable(scope, signal) {
  const rows = [...scope.querySelectorAll('[data-dashboard-row]')];
  const filters = [...scope.querySelectorAll('[data-dashboard-filter]')];
  const search = scope.querySelector('[data-dashboard-search]');
  const order = scope.querySelector('[data-dashboard-sort]');
  const all = scope.querySelector('[data-dashboard-all]');
  const batch = scope.querySelector('[data-dashboard-batch]');
  const status = scope.querySelector('[data-dashboard-status]');
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').trim();
  const selected = () => [...scope.querySelectorAll('[data-dashboard-pick]:checked')];
  const visiblePicks = () => rows.filter(row => !row.hidden).map(row => row.querySelector('[data-dashboard-pick]'));

  function selectionSummary() {
    if (all) {
      const visible = visiblePicks();
      const count = visible.filter(check => check.checked).length;
      all.checked = visible.length > 0 && count === visible.length;
      all.indeterminate = count > 0 && count < visible.length;
    }
    status.textContent = selected().length + ' clientes selecionados.';
  }

  function render() {
    const text = normalize(search?.value ?? '');
    for (const row of rows) {
      row.hidden = !normalize(row.dataset.name ?? '').includes(text) || filters.some(filter => {
        if (filter.value === '0') return false;
        if (filter.dataset.dashboardFilter === 'range') return Number(row.dataset.days) >= (filter.value === '1' ? 2 : 7);
        return row.dataset[filter.dataset.dashboardFilter] !== filter.value;
      });
    }
    if (order && rows.length) {
      const sort = order.value;
      const body = rows[0].parentElement;
      body.append(...[...rows].sort((a, b) => {
        if (sort === 'name') return a.dataset.name.localeCompare(b.dataset.name, 'pt-BR');
        return sort === 'revenue' ? Number(b.dataset.revenue) - Number(a.dataset.revenue) : Number(a.dataset.health) - Number(b.dataset.health);
      }));
    }
    const count = rows.filter(row => !row.hidden).length;
    status.textContent = count === 1 ? '1 registro.' : count + ' registros.';
    if (all) {
      const visible = visiblePicks();
      const count = visible.filter(check => check.checked).length;
      all.checked = visible.length > 0 && count === visible.length;
      all.indeterminate = count > 0 && count < visible.length;
      status.textContent += ' ' + selected().length + ' clientes selecionados.';
    }
  }

  for (const control of [...filters, ...(order ? [order] : [])]) control.addEventListener('change', render, { signal });
  search?.addEventListener('input', render, { signal });
  all?.addEventListener('change', () => {
    for (const check of visiblePicks()) check.checked = all.checked;
    selectionSummary();
  }, { signal });
  scope.addEventListener('change', event => {
    if (event.target.matches('[data-dashboard-pick]')) selectionSummary();
  }, { signal });
  batch?.addEventListener('click', () => {
    const count = selected().length;
    status.textContent = count ? count + (count === 1 ? ' lembrete registrado.' : ' lembretes registrados.') : 'Selecione pelo menos um cliente.';
  }, { signal });
  if (rows.length) render();
}

function mountDashboard(root, signal) {
  for (const scope of root.querySelectorAll('[data-dashboard-views]')) mountDashboardViews(scope, signal);
  for (const scope of root.querySelectorAll('[data-dashboard-table]')) mountDashboardTable(scope, signal);
  for (const scope of root.querySelectorAll('[data-dashboard-work]')) scope.addEventListener('click', event => {
    const action = event.target.closest('[data-dashboard-assign], [data-dashboard-restore]');
    if (!action) return;
    const assign = action.hasAttribute('data-dashboard-assign');
    scope.querySelectorAll('[data-dashboard-owner]').forEach((owner, index) => {
      owner.textContent = assign ? ['Lia Nunes', 'João Alves', 'Bia Torres'][index] : 'Sem responsável';
    });
    scope.querySelector('[data-dashboard-status]').textContent = assign ? 'Três tarefas distribuídas.' : 'Atribuições restauradas.';
  }, { signal });
  for (const scope of root.querySelectorAll('[data-dashboard-planner]')) {
    const time = scope.querySelector('[data-dashboard-time]');
    const zone = scope.querySelector('[data-dashboard-zone]');
    const duration = scope.querySelector('[data-dashboard-duration]');
    function render() {
      const start = [840, 930, 1020][Number(time.value)] - [0, 180, 300][Number(zone.value)];
      const end = start + (duration.value === '0' ? 30 : 60);
      const clock = minutes => [Math.floor(minutes / 60), minutes % 60].map(value => String(value).padStart(2, '0')).join(':');
      scope.querySelector('[data-dashboard-status]').textContent =
        clock(start) + '–' + clock(end) + ' · ' + zone.selectedOptions[0].textContent + ' · 11 de dezembro de 2026';
    }
    scope.addEventListener('change', render, { signal });
    render();
  }
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-dashboard-action], [data-dashboard-ics]');
    if (!button) return;
    const scope = button.closest('.nexus-widgets');
    const status = scope.querySelector('[data-dashboard-status]');
    if (button.dataset.dashboardAction) {
      status.textContent = button.dataset.dashboardAction;
      if (button.dataset.dashboardReplace) {
        button.closest('tr').querySelector('[data-dashboard-row-status]').textContent = button.dataset.dashboardReplace;
      }
      const menu = button.closest('details.nexus-dashboard-menu');
      if (menu) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
      return;
    }
    const doc = scope.ownerDocument;
    const browser = doc.defaultView;
    const name = button.dataset.dashboardIcs;
    const start = button.dataset.dashboardStart;
    const calendar = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Nexus UI//Demonstrações//PT',
      'BEGIN:VEVENT', 'UID:' + start + '-' + name.toLowerCase() + '@nexus.example', 'DTSTAMP:20261201T120000Z',
      'DTSTART:' + start, 'DURATION:PT30M', 'SUMMARY:Chamada fictícia com ' + name, 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
    const url = browser.URL.createObjectURL(new Blob([calendar], { type: 'text/calendar;charset=utf-8' }));
    const link = doc.createElement('a');
    link.href = url;
    link.download = 'chamada-' + name.toLowerCase() + '.ics';
    link.click();
    browser.setTimeout(() => browser.URL.revokeObjectURL(url), 1000);
    status.textContent = 'Convite de ' + name + ' preparado.';
  }, { signal });
}

export function mountWidgets(root) {
  const controller = new AbortController();
  const { signal } = controller;
  for (const scope of root.querySelectorAll('[data-nexus-video]')) mountVideoPlayer(scope, signal);
  for (const scope of root.querySelectorAll('[data-nexus-clips]')) mountClipDialog(scope, signal);
  for (const scope of root.querySelectorAll('[data-nexus-scroll]')) mountScrollPanel(scope, signal);
  for (const scope of root.querySelectorAll('[data-nexus-rating]')) mountRatingPanel(scope, signal);
  mountDashboard(root, signal);
  for (const scope of root.querySelectorAll('[data-nexus-map]')) mountMap(scope, signal);
  for (const scope of root.querySelectorAll('[data-nexus-interactive-table]')) mountInteractiveTable(scope, signal);
  for (const form of root.querySelectorAll('[data-nexus-prototype-form]')) {
    const output = form.querySelector('[role="status"]');
    const name = form.elements.namedItem('name');
    form.addEventListener('reset', () => {
      name.setCustomValidity('');
      output.textContent = '';
    }, { signal });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (name.value.trim().length < 3) {
        name.setCustomValidity('Informe pelo menos três caracteres no nome.');
        name.reportValidity();
        return;
      }
      form.reset();
      output.textContent = 'Registro salvo na demonstração.';
    }, { signal });
    form.addEventListener('input', event => event.target.setCustomValidity(''), { signal });
  }
  return () => controller.abort();
}
