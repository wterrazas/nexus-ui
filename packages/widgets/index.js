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
    document.addEventListener('focusin', event => {
      if (!shell.hasAttribute('data-floating') || shell.contains(event.target)) return;
      document.defaultView.requestAnimationFrame(() => {
        if (signal.aborted || document.activeElement !== event.target || !shell.hasAttribute('data-floating')) return;
        const target = event.target.getBoundingClientRect();
        const overlay = shell.getBoundingClientRect();
        if (target.right > overlay.left && target.left < overlay.right &&
            target.bottom > overlay.top && target.top < overlay.bottom) setFloating(false);
      });
    }, { signal });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !event.defaultPrevented && shell.hasAttribute('data-floating')) {
        if (document.fullscreenElement || document.querySelector('dialog:modal')) return;
        event.preventDefault();
        setFloating(false);
        if (shell.contains(event.target)) floating.focus();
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

  function close() {
    video.pause();
    dialog.close();
    opener?.focus();
  }

  scope.addEventListener('click', event => {
    const button = event.target.closest('[data-video-clip]');
    if (!button || dialog.open) return;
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
    if (!dialog.open || video.currentTime < end) return;
    video.pause();
    if (video.currentTime > end) video.currentTime = end;
  }, { signal });
  dialog.querySelector('form[method="dialog"]').addEventListener('submit', event => {
    event.preventDefault();
    close();
  }, { signal });
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    close();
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
      button.setAttribute('aria-label', 'Página ' + (index + 1));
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

function mountCommerceTable(scope, signal) {
  const body = scope.querySelector('tbody');
  const rows = [...(body?.rows ?? [])];
  const search = scope.querySelector('[data-commerce-search]');
  const order = scope.querySelector('[data-commerce-order]');
  const filters = [...scope.querySelectorAll('[data-commerce-filter]')];
  const status = scope.querySelector('[data-commerce-status]');
  const collator = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' });
  const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
  const picks = () => [...scope.querySelectorAll('[data-commerce-pick]:checked')].filter(check => !check.closest('[hidden]'));
  function render() {
    const query = normalize(search?.value ?? '');
    for (const row of rows) {
      row.hidden = !normalize(row.cells[0].textContent).includes(query) || filters.some(control =>
        !['Todos', 'Todas'].includes(control.value) && control.value !== row.dataset[control.dataset.commerceFilter]);
    }
    if (order) {
      const key = 'data-order-' + order.selectedIndex;
      body.append(...[...rows].sort((a, b) => {
        const first = a.getAttribute(key);
        const last = b.getAttribute(key);
        return Number.isFinite(Number(first)) && Number.isFinite(Number(last))
          ? Number(first) - Number(last) : collator.compare(first, last);
      }));
    }
    status.textContent = rows.filter(row => !row.hidden).length + ' registros visíveis.';
  }
  search?.addEventListener('input', render, { signal });
  scope.addEventListener('change', event => {
    if (event.target.matches('[data-commerce-pick]')) status.textContent = picks().length + ' selecionados.';
    else render();
  }, { signal });
  scope.addEventListener('click', event => {
    const button = event.target.closest('[data-commerce-forward]');
    if (!button) return;
    const name = button.dataset.commerceForward;
    const count = picks().length;
    status.textContent = name ? 'Pendência de ' + name + ' encaminhada.'
      : count ? count + ' pendências encaminhadas.' : 'Selecione pelo menos uma categoria.';
  }, { signal });
  if (rows.length) render();
}

function mountCommerceTree(scope, signal) {
  const groups = [...scope.querySelectorAll('[data-tree-group]')];
  const all = scope.querySelector('[data-tree-all]');
  const form = scope.querySelector('form');
  const name = form.elements.namedItem('name');
  const group = form.elements.namedItem('group');
  const cancel = form.querySelector('[data-tree-cancel]');
  const save = form.querySelector('[type="submit"]');
  const status = scope.querySelector('[data-commerce-status]');
  const template = groups[0].querySelector('li').cloneNode(true);
  const checks = () => [...scope.querySelectorAll('[data-tree-pick]')];
  let editing;
  function syncSelection() {
    const available = checks();
    const total = available.filter(check => check.checked).length;
    all.checked = total === available.length;
    all.indeterminate = total > 0 && total < available.length;
  }
  function resetEdit() {
    editing = null;
    form.reset();
    save.textContent = 'Adicionar subcategoria';
    cancel.hidden = true;
  }
  scope.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.matches('[data-tree-open], [data-tree-close]')) {
      for (const item of groups) item.open = button.hasAttribute('data-tree-open');
    } else if (button.hasAttribute('data-tree-edit')) {
      editing = button.closest('li');
      name.value = editing.querySelector('label span').textContent;
      group.selectedIndex = groups.indexOf(editing.closest('details'));
      save.textContent = 'Salvar subcategoria';
      cancel.hidden = false;
      name.focus();
    } else if (button === cancel) {
      const previous = editing?.querySelector('[data-tree-edit]');
      resetEdit();
      previous?.focus();
    }
  }, { signal });
  scope.addEventListener('change', event => {
    if (event.target === all) for (const check of checks()) check.checked = all.checked;
    if (event.target === all || event.target.hasAttribute('data-tree-pick')) syncSelection();
  }, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const trimmed = name.value.trim();
    if (!trimmed) {
      status.textContent = 'Informe o nome da subcategoria.';
      name.focus();
      return;
    }
    const item = editing ?? template.cloneNode(true);
    if (!editing) item.querySelector('[data-tree-pick]').checked = false;
    item.querySelector('label span').textContent = trimmed;
    const edit = item.querySelector('[data-tree-edit]');
    edit.setAttribute('aria-label', 'Editar ' + trimmed);
    const parent = groups[group.selectedIndex];
    parent.querySelector('ul').append(item);
    parent.open = true;
    status.textContent = editing ? 'Subcategoria atualizada.' : 'Subcategoria adicionada.';
    resetEdit();
    syncSelection();
    edit.focus();
  }, { signal });
}

function mountProduct(root, form, signal) {
  const doc = root.ownerDocument;
  const browser = doc.defaultView;
  const named = key => form.elements.namedItem(key);
  const description = named('description');
  const media = root.querySelector('[data-product-media]');
  const gallery = media.querySelector('[data-product-gallery]');
  const variantScope = root.querySelector('[data-product-variants]');
  const previewImage = root.querySelector('[data-product-preview-image]');
  const urls = new Map();
  const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const status = form.querySelector('[data-commerce-status]');
  const headline = root.querySelector('[data-product-preview-name]');
  const info = root.querySelector('[data-product-preview-info]');
  const copy = root.querySelector('[data-product-preview-description]');

  function render() {
    headline.textContent = named('name').value.trim() || 'Produto sem nome';
    const price = named('price').valueAsNumber;
    info.textContent = [named('state').value, named('category').value, ...(Number.isNaN(price) ? [] : [currency.format(price)])].join(' · ');
    copy.replaceChildren(...description.value.split(/(\*\*[^*]+\*\*)/).map(part => {
      if (!part.startsWith('**') || !part.endsWith('**') || part.length <= 4) return doc.createTextNode(part);
      const bold = doc.createElement('strong');
      bold.textContent = part.slice(2, -2);
      return bold;
    }));
    const main = gallery.querySelector('.nexus-commerce-media');
    const alt = main.querySelector('[data-product-alt]').value.trim();
    const src = urls.get(main);
    previewImage.hidden = !src;
    const old = previewImage.querySelector('img');
    if (src && old?.getAttribute('src') !== src) {
      const image = doc.createElement('img');
      image.src = src;
      previewImage.replaceChildren(image);
    } else if (!src) previewImage.replaceChildren();
    if (src) previewImage.querySelector('img').alt = alt;
    const requirements = [
      ['name', 'Nome e slug', named('name').value.trim() && named('slug').validity.valid],
      ['price', 'Preço', named('price').validity.valid],
      ['sku', 'SKU', named('sku').value.trim()],
      ['media', 'Imagem principal com texto alternativo', src && alt],
    ];
    for (const [key, label, valid] of requirements) {
      const item = root.querySelector('[data-product-ready="' + key + '"]');
      const text = label + (valid ? ' · pronto' : ' · pendente');
      if (item.textContent !== text) item.textContent = text;
    }
    return requirements.every(([, , valid]) => valid);
  }

  function generate() {
    const existing = new Map([...variantScope.querySelectorAll('tbody tr')].map(row =>
      [row.cells[0].textContent, [...row.querySelectorAll('input')].map(input => input.value)]));
    const distinct = key => [...new Set(variantScope.querySelector('[data-product-' + key + ']').value.split(',').map(value => value.trim()).filter(Boolean))];
    const sizes = distinct('sizes');
    const colors = distinct('colors');
    const message = variantScope.querySelector('[data-commerce-status]');
    if (!sizes.length || !colors.length || sizes.length * colors.length > 36) {
      message.textContent = 'Informe tamanhos e cores para gerar até 36 combinações.';
      return;
    }
    const body = variantScope.querySelector('tbody');
    body.replaceChildren();
    for (const size of sizes) for (const color of colors) {
      const label = size + ' · ' + color;
      const row = body.insertRow();
      const heading = doc.createElement('th');
      heading.scope = 'row';
      heading.textContent = label;
      row.append(heading);
      for (const [index, [name, step]] of [['Preço', '.01'], ['Estoque', '1']].entries()) {
        const input = doc.createElement('input');
        input.className = 'form-control';
        input.type = 'number';
        input.min = '0';
        input.max = '999999';
        input.step = step;
        input.setAttribute('form', form.id);
        input.setAttribute('aria-label', name + ' de ' + label);
        input.value = existing.get(label)?.[index] ?? '';
        row.insertCell().append(input);
      }
    }
    message.textContent = body.rows.length + ' combinações geradas.';
  }

  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-product-add')) {
      const tile = media.querySelector('template').content.cloneNode(true);
      const index = gallery.children.length - 2;
      tile.querySelector('strong').textContent = 'Imagem adicional ' + index;
      for (const label of tile.querySelectorAll('label span')) label.textContent += ' ' + index;
      gallery.append(tile);
      gallery.lastElementChild.querySelector('[data-product-file]').focus();
    } else if (button.hasAttribute('data-product-generate')) generate();
    else if (button.hasAttribute('data-product-step')) {
      const stock = named('stock');
      if (button.dataset.productStep === '1') stock.stepUp();
      else stock.stepDown();
    } else if (button.hasAttribute('data-product-bold')) {
      const start = description.selectionStart;
      const end = description.selectionEnd;
      if (start !== end) description.setRangeText('**' + description.value.slice(start, end) + '**', start, end, 'select');
      description.focus();
      render();
    } else if (button.hasAttribute('data-product-suggest')) {
      named('meta').value = [named('name').value.trim(), named('brand').value.trim(), description.value.replaceAll('**', '').trim()].filter(Boolean).join(' · ').slice(0, 160);
      named('meta').focus();
    }
  }, { signal });
  root.addEventListener('input', event => {
    if (event.target.hasAttribute('data-product-alt')) {
      const image = event.target.closest('.nexus-commerce-media').querySelector('img');
      if (image) image.alt = event.target.value.trim();
    }
    render();
  }, { signal });
  media.addEventListener('change', event => {
    if (!event.target.hasAttribute('data-product-file')) return;
    const tile = event.target.closest('.nexus-commerce-media');
    const slot = tile.querySelector('[data-product-image]');
    const file = event.target.files[0];
    if (urls.has(tile)) browser.URL.revokeObjectURL(urls.get(tile));
    urls.delete(tile);
    slot.replaceChildren();
    const message = media.querySelector('[data-commerce-status]');
    if (file && ['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      const image = doc.createElement('img');
      const url = browser.URL.createObjectURL(file);
      urls.set(tile, url);
      image.src = url;
      image.alt = tile.querySelector('[data-product-alt]').value.trim();
      slot.append(image);
      message.textContent = 'Imagem adicionada à prévia.';
    } else {
      const placeholder = doc.createElement('span');
      placeholder.textContent = '◇';
      placeholder.setAttribute('aria-hidden', 'true');
      slot.append(placeholder);
      message.textContent = file ? 'Selecione uma imagem PNG, JPEG ou WebP.' : 'Imagem removida.';
      if (file) event.target.value = '';
    }
    render();
  }, { signal });
  root.addEventListener('change', render, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    status.textContent = render() ? 'Publicação simulada para ' + named('name').value.trim() + '.'
      : 'Confira as condições pendentes antes de simular a publicação.';
  }, { signal });
  signal.addEventListener('abort', () => {
    for (const url of urls.values()) browser.URL.revokeObjectURL(url);
  }, { once: true });
  render();
}

function mountCommerce(root, signal) {
  for (const scope of root.querySelectorAll('[data-commerce-table]')) mountCommerceTable(scope, signal);
  for (const scope of root.querySelectorAll('[data-commerce-tree]')) mountCommerceTree(scope, signal);
  for (const form of root.querySelectorAll('[data-category-form]')) form.addEventListener('submit', event => {
    event.preventDefault();
    const name = form.elements.namedItem('name').value.trim();
    const image = form.elements.namedItem('image').files[0];
    const status = form.querySelector('[data-commerce-status]');
    if (!name) status.textContent = 'Informe o nome da categoria.';
    else if (image && !['image/png', 'image/jpeg', 'image/webp'].includes(image.type)) status.textContent = 'Selecione uma imagem PNG, JPEG ou WebP.';
    else status.textContent = 'Configuração de ' + name + ' salva nesta demonstração.' + (image ? ' Imagem selecionada: ' + image.name + '.' : '');
  }, { signal });
  const product = root.querySelector('#nexus-product');
  if (product) mountProduct(root, product, signal);
}

function downloadWidgetFile(doc, name, contents, type) {
  const browser = doc.defaultView;
  const url = browser.URL.createObjectURL(new Blob([contents], { type }));
  const link = doc.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  browser.setTimeout(() => browser.URL.revokeObjectURL(url), 1000);
}

function mountSale(scope, signal) {
  const status = scope.querySelector('[data-sale-status]');
  const doc = scope.ownerDocument;
  const dialog = scope.querySelector('[data-sale-confirm]');
  const refund = scope.querySelector('[data-sale-refund]');
  const fallback = scope.querySelector('[data-sale-copy-fallback]');
  scope.addEventListener('click', async event => {
    const button = event.target.closest('button');
    if (!button || button.getAttribute('aria-disabled') === 'true') return;
    if (button.hasAttribute('data-sale-copy')) {
      const value = button.dataset.saleCopy;
      try {
        await doc.defaultView.navigator.clipboard.writeText(value);
        if (signal.aborted) return;
        fallback.hidden = true;
        status.textContent = 'Texto copiado.';
      } catch {
        if (signal.aborted) return;
        fallback.hidden = false;
        const field = fallback.querySelector('input');
        field.value = value;
        field.focus();
        field.select();
        status.textContent = 'Texto selecionado. Use o comando de copiar.';
      }
    } else if (button.hasAttribute('data-sale-action')) status.textContent = button.dataset.saleAction;
    else if (button.hasAttribute('data-sale-invoice')) {
      downloadWidgetFile(doc, 'fatura-TX-701.html', '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Fatura fictícia TX-701</title><h1>Fatura fictícia TX-701</h1><p>Cliente Aurora · 13/12/2026</p><ul><li>2 bolsas Aurora · R$ 298</li><li>1 estojo Verde · R$ 55</li><li>Envio e tributos · R$ 37</li></ul><p>Total: R$ 390</p><p>Documento demonstrativo, sem valor fiscal.</p>', 'text/html;charset=utf-8');
      status.textContent = 'Fatura fictícia preparada.';
    } else if (button === refund) {
      dialog.returnValue = '';
      dialog.showModal();
    } else if (button.hasAttribute('data-sale-decision')) {
      const row = button.closest('[data-sale-applicant]');
      row.querySelector('[data-sale-applicant-state]').textContent = button.dataset.saleDecision;
      status.textContent = row.dataset.saleApplicant + ' · ' + button.dataset.saleDecision + '.';
    }
  }, { signal });
  dialog?.addEventListener('close', () => {
    if (dialog.returnValue === 'confirm') {
      scope.querySelector('[data-sale-payment-state]').textContent = 'Reembolsada';
      refund.setAttribute('aria-disabled', 'true');
      status.textContent = 'Reembolso de TX-701 simulado.';
    }
    refund.focus();
  }, { signal });
}

function mountRecords(scope, signal) {
  const items = [...scope.querySelectorAll('[data-record-item]')];
  const container = items[0]?.parentElement ?? scope.querySelector('tbody');
  const search = scope.querySelector('[data-record-search]');
  const filters = [...scope.querySelectorAll('[data-record-filter]')];
  const sort = scope.querySelector('[data-record-sort]');
  const layout = scope.querySelector('[data-record-layout]');
  const columns = [...scope.querySelectorAll('[data-record-column]')];
  const steps = [...scope.querySelectorAll('[data-record-step]')];
  const more = scope.querySelector('[data-record-more]');
  const reviewAll = scope.querySelector('[data-review-all], [data-record-select-page]');
  const density = scope.querySelector('[data-record-density]');
  const status = scope.querySelector('[data-record-message]');
  const dialog = scope.querySelector('dialog');
  const title = dialog.querySelector('[data-record-dialog-title]');
  const detail = dialog.querySelector('[data-record-dialog-detail]');
  const state = dialog.querySelector('[data-record-dialog-state]');
  const pageSizeControl = scope.querySelector('[data-record-page-size]');
  let pageSize = Number(pageSizeControl?.value ?? 4);
  const collator = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' });
  const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
  let page = 0;
  let visibleLimit = pageSize;
  let opener;
  let matching;

  function render(message = '') {
    const query = normalize(search.value);
    matching = items.filter(item => normalize(item.dataset.find).includes(query) &&
      filters.every(field => ['Todos', 'Todas'].includes(field.value) || item.dataset[field.dataset.recordFilter]?.split('|').includes(field.value)));
    if (sort) {
      matching.sort((a, b) => {
        const sortKey = 'data-sort-' + sort.selectedIndex;
        const first = a.getAttribute(sortKey);
        const last = b.getAttribute(sortKey);
        if (first !== null && last !== null) {
          return Number.isFinite(Number(first)) && Number.isFinite(Number(last)) ? Number(first) - Number(last) : collator.compare(first, last);
        }
        if (sort.selectedIndex === 1) return Number(a.dataset.price) - Number(b.dataset.price);
        if (sort.selectedIndex === 2) return Number(b.dataset.quantity) - Number(a.dataset.quantity);
        return collator.compare(a.dataset.name, b.dataset.name);
      });
      if (matching.some((item, index) => container.children[index] !== item)) container.prepend(...matching);
    }
    const lastPage = Math.max(0, Math.ceil(matching.length / pageSize) - 1);
    page = Math.max(0, Math.min(page, lastPage));
    const start = more ? 0 : page * pageSize;
    const end = Math.min(matching.length, more ? visibleLimit : start + pageSize);
    const shown = new Set(matching.slice(start, end));
    for (const item of items) item.hidden = !shown.has(item);
    for (const button of steps) {
      const next = page + Number(button.dataset.recordStep);
      button.setAttribute('aria-disabled', String(next < 0 || next > lastPage));
    }
    if (more) more.setAttribute('aria-disabled', String(end === matching.length));
    const count = matching.length ? 'Exibindo ' + (start + 1) + '–' + end + ' de ' + matching.length + '.'
      : 'Nenhum resultado. Altere a busca ou os filtros.';
    status.textContent = message ? message + ' ' + count : count;
    if (reviewAll) syncReviewSelection();
  }

  function visibleReviewPicks() {
    return items.filter(item => !item.hidden).map(item => item.querySelector('[data-review-pick], [data-record-pick]'));
  }
  function syncReviewSelection() {
    const visible = visibleReviewPicks();
    const checked = visible.filter(input => input.checked).length;
    reviewAll.checked = visible.length > 0 && visible.length === checked;
    reviewAll.indeterminate = checked > 0 && checked < visible.length;
  }

  function restart() {
    page = 0;
    visibleLimit = pageSize;
    render();
  }
  pageSizeControl?.addEventListener('change', () => {
    pageSize = Number(pageSizeControl.value);
    restart();
  }, { signal });
  search.addEventListener('input', restart, { signal });
  reviewAll?.addEventListener('change', () => {
    for (const input of visibleReviewPicks()) input.checked = reviewAll.checked;
    syncReviewSelection();
  }, { signal });
  if (reviewAll) scope.addEventListener('change', event => {
    if (event.target.matches('[data-review-pick], [data-record-pick]')) syncReviewSelection();
  }, { signal });
  for (const field of [...filters, ...(sort ? [sort] : [])]) field.addEventListener('change', restart, { signal });
  density?.addEventListener('change', () => {
    container.closest('table').classList.toggle('nexus-record-compact', density.value === 'Compacta');
  }, { signal });
  layout?.addEventListener('change', () => {
    container.classList.toggle('nexus-record-list-layout', layout.value === 'Lista');
  }, { signal });
  for (const field of columns) field.addEventListener('change', () => {
    const column = Number(field.dataset.recordColumn);
    const header = scope.querySelector('thead tr');
    for (const row of [header, ...items]) row.cells[column].hidden = !field.checked;
  }, { signal });
  scope.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.getAttribute('aria-disabled') === 'true') return;
    const step = button.dataset.recordStep;
    if (step) {
      page += Number(step);
      render();
    } else if (button === more) {
      visibleLimit += pageSize;
      render();
    } else if (button.matches('[data-seller-hide], [data-seller-restock]')) {
      const item = button.closest('[data-record-item]');
      const hide = button.hasAttribute('data-seller-hide');
      if (hide) item.dataset.state = 'Ocultos';
      else {
        item.dataset.stockQty = String(Number(item.dataset.stockQty) + 10);
        item.querySelector('[data-seller-stock]').textContent = item.dataset.stockQty;
        item.dataset.state = item.dataset.state.replace('|Estoque baixo', '');
      }
      item.querySelector('[data-seller-product-state]').textContent = item.dataset.state.replace('|', ' · ');
      render(hide ? item.dataset.name + ' foi ocultado.' : 'Estoque de ' + item.dataset.name + ' reposto.');
      if (item.hidden) filters[0].focus();
    } else if (button.hasAttribute('data-record-export')) {
      const header = scope.querySelector('thead tr');
      const lines = [header, ...matching].map(row => [...row.cells].slice(0, -1).map(cell =>
        '"' + cell.textContent.trim().replaceAll('"', '""') + '"').join(','));
      downloadWidgetFile(scope.ownerDocument, button.dataset.recordExport, '\uFEFF' + lines.join('\r\n'), 'text/csv;charset=utf-8');
    } else if (button.hasAttribute('data-record-open')) {
      const item = button.closest('[data-record-item]');
      opener = button;
      title.textContent = item.dataset.name;
      detail.textContent = item.dataset.detail;
      state.textContent = 'Situação · ' + item.dataset.state;
      dialog.showModal();
    } else if (button.matches('[data-record-change], [data-record-follow]')) {
      const item = button.closest('[data-record-item]');
      const menu = button.closest('details');
      const follow = button.hasAttribute('data-record-follow');
      let message = 'Acompanhamento de ' + item.dataset.name + ' registrado nesta demonstração.';
      if (!follow) {
        const restoring = item.dataset.state === 'Arquivados';
        item.dataset.state = restoring ? 'Rascunhos' : 'Arquivados';
        const badge = item.querySelector('[data-record-state] > span');
        badge.textContent = item.dataset.state;
        badge.dataset.state = restoring ? 'warning' : 'secondary';
        button.textContent = restoring ? 'Arquivar produto' : 'Restaurar rascunho';
        message = item.dataset.name + (restoring ? ' voltou para rascunho.' : ' foi arquivado.');
      }
      menu.open = false;
      render(message);
      (item.hidden ? filters[0] : menu.querySelector('summary')).focus();
    }
  }, { signal });
  dialog.addEventListener('close', () => opener?.focus(), { signal });
  render();
}

function mountSellerReview(root, signal) {
  for (const scope of root.querySelectorAll('[data-seller-local]')) {
    const status = scope.querySelector('[data-seller-status]');
    scope.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-seller-suspend')) {
        const state = scope.querySelector('[data-seller-store-state]');
        const restoring = state.textContent === 'Suspensa';
        state.textContent = restoring ? 'Ativa' : 'Suspensa';
        button.textContent = restoring ? 'Simular suspensão' : 'Restaurar loja';
        status.textContent = restoring ? 'Loja reativada nesta demonstração.' : 'Suspensão simulada.';
      } else if (button.hasAttribute('data-review-moderate')) {
        const row = button.closest('tr');
        row.querySelector('[data-review-decision]').textContent = button.dataset.reviewModerate;
        status.textContent = row.cells[0].textContent + ' · ' + button.dataset.reviewModerate + '.';
      } else if (button.dataset.sellerAction) status.textContent = button.dataset.sellerAction;
    }, { signal });
    const form = scope.querySelector('[data-seller-message]');
    form?.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.elements.message.value.trim()) return;
      status.textContent = form.dataset.sellerMessage;
      form.reset();
    }, { signal });
  }
  for (const scope of root.querySelectorAll('[data-seller-activity]')) {
    const filter = scope.querySelector('[data-seller-activity-filter]');
    const list = scope.querySelector('ul');
    const form = scope.querySelector('form');
    function render() {
      for (const item of list.children) item.hidden = filter.value !== 'Tudo' && item.dataset.activity !== filter.value;
    }
    filter.addEventListener('change', render, { signal });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const value = form.elements.message.value.trim();
      if (!value) return;
      const item = scope.ownerDocument.createElement('li');
      item.dataset.activity = 'Notas';
      item.textContent = value;
      list.prepend(item);
      filter.value = 'Notas';
      form.reset();
      render();
      scope.querySelector('[data-seller-status]').textContent = 'Nota interna adicionada.';
    }, { signal });
  }
  const stars = [...root.querySelectorAll('[data-review-rating]')];
  if (stars.length) {
    const rating = root.querySelector('[data-record-filter="rating"]');
    rating.addEventListener('change', () => {
      for (const button of stars) button.setAttribute('aria-pressed', String(button.dataset.reviewRating === rating.value));
    }, { signal });
    for (const button of stars) button.addEventListener('click', () => {
      rating.value = rating.value === button.dataset.reviewRating ? 'Todas' : button.dataset.reviewRating;
      rating.dispatchEvent(new Event('change'));
    }, { signal });
  }
}

function mountMail(root, signal) {
  const list = root.querySelector('[data-mail-list-scope]');
  if (!list) return;
  const doc = root.ownerDocument;
  const reader = root.querySelector('[data-mail-reader]');
  const content = reader.querySelector('[data-mail-content]');
  const feedback = reader.querySelector('[data-mail-feedback]');
  const title = reader.querySelector('[data-mail-title]');
  const attachments = reader.querySelector('[data-mail-download]');
  const form = reader.querySelector('form');
  const mode = form.elements.mode;
  const recipient = form.elements.recipient;
  const search = list.querySelector('[data-mail-search]');
  const filter = list.querySelector('[data-mail-filter]');
  const folders = [...root.querySelectorAll('[data-mail-folder]')];
  const items = [...list.querySelectorAll('[data-mail-item]')];
  const steps = [...reader.querySelectorAll('[data-mail-step]')];
  const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
  let folder = 'Entrada';
  let current = null;

  function visibleItems() {
    const query = normalize(search.value);
    return items.filter(({ dataset: item }) => {
      const inFolder = folder === 'Favoritas' ? item.mailStar === 'true' && item.mailLocation !== 'Lixeira' && item.mailLocation !== 'Spam'
        : item.mailLocation === folder || (item.mailTag === folder && !['Lixeira', 'Spam'].includes(item.mailLocation));
      return inFolder && normalize(item.mailSubject + ' ' + item.mailName).includes(query) &&
        (filter.value === 'Todas' || (filter.value === 'Não lidas' ? item.mailUnread === 'true' : Boolean(item.mailFile)));
    });
  }
  function render() {
    const visible = visibleItems();
    for (const button of folders) button.setAttribute('aria-pressed', String(button.dataset.mailFolder === folder));
    for (const item of items) {
      item.hidden = !visible.includes(item);
      item.querySelector('[data-mail-open]').setAttribute('aria-pressed', String(current === item));
      item.querySelector('[data-mail-read-label]').textContent = item.dataset.mailUnread === 'true' ? ' · Não lida' : ' · Lida';
      item.querySelector('[data-mail-star]').setAttribute('aria-pressed', String(item.dataset.mailStar === 'true'));
    }
    list.querySelector('[data-mail-count]').textContent = folder + ' · ' + visible.length + (visible.length === 1 ? ' conversa' : ' conversas');
    content.hidden = !current;
    reader.querySelector('[data-mail-empty]').hidden = Boolean(current);
    if (!current) return;
    const item = current.dataset;
    title.textContent = item.mailSubject;
    reader.querySelector('[data-mail-sender]').textContent = item.mailName + (item.mailUnread === 'true' ? ' · Não lida' : ' · Lida');
    reader.querySelector('[data-mail-message]').textContent = item.mailBody;
    attachments.hidden = !item.mailFile;
    if (item.mailFile) attachments.textContent = 'Baixar ' + item.mailFile;
    const index = visible.indexOf(current);
    for (const button of steps) {
      const next = index + Number(button.dataset.mailStep);
      button.setAttribute('aria-disabled', String(index < 0 || next < 0 || next >= visible.length));
    }
  }
  function show(item) {
    if (current !== item) {
      form.reset();
      updateMode();
    }
    current = item;
    current.dataset.mailUnread = 'false';
    feedback.textContent = '';
    render();
    title.focus();
  }
  function updateMode() {
    const forwarding = mode.value === 'Encaminhar';
    recipient.closest('label').hidden = !forwarding;
    recipient.required = forwarding;
    recipient.disabled = !forwarding;
  }
  for (const button of folders) button.addEventListener('click', () => {
    folder = button.dataset.mailFolder;
    current = null;
    search.value = '';
    filter.value = 'Todas';
    feedback.textContent = '';
    render();
  }, { signal });
  search.addEventListener('input', render, { signal });
  filter.addEventListener('change', render, { signal });
  mode.addEventListener('change', updateMode, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!current || !form.elements.message.value.trim()) return;
    feedback.textContent = 'Envio simulado · ' + mode.value + ' · “' + current.dataset.mailSubject + '”.';
    form.reset();
    updateMode();
  }, { signal });
  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.getAttribute('aria-disabled') === 'true') return;
    const item = button.closest('[data-mail-item]');
    if (button.hasAttribute('data-mail-open')) show(item);
    else if (button.hasAttribute('data-mail-star')) {
      item.dataset.mailStar = String(item.dataset.mailStar !== 'true');
      render();
      if (item.hidden) search.focus();
    } else if (button.hasAttribute('data-mail-move')) {
      const target = item ?? current;
      if (!target) return;
      target.dataset.mailLocation = button.dataset.mailMove;
      if (target === current) current = null;
      const menu = button.closest('details');
      if (menu) menu.open = false;
      feedback.textContent = 'Conversa movida para ' + target.dataset.mailLocation + '.';
      render();
      (item && !item.hidden ? menu.querySelector('summary') : search).focus();
    } else if (button.hasAttribute('data-mail-step') && current) {
      const visible = visibleItems();
      const next = visible[visible.indexOf(current) + Number(button.dataset.mailStep)];
      if (next) show(next);
    } else if (button.hasAttribute('data-mail-unread-action') && current) {
      current.dataset.mailUnread = 'true';
      feedback.textContent = 'Conversa marcada como não lida.';
      render();
    } else if (button === attachments && current?.dataset.mailFile) {
      downloadWidgetFile(doc, current.dataset.mailFile, 'Anexo fictício · ' + current.dataset.mailSubject + '\n' + current.dataset.mailBody, 'text/plain;charset=utf-8');
    }
  }, { signal });
  updateMode();
  render();
}

function applicationSearch(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
}

function mountFileDemo(root, signal) {
  const list = root.querySelector('[data-file-list]');
  if (!list) return;
  const doc = root.ownerDocument;
  const details = root.querySelector('[data-file-details]');
  const content = details.querySelector('[data-file-content]');
  const heading = details.querySelector('[data-file-heading]');
  const state = details.querySelector('[data-file-state]');
  const status = details.querySelector('[data-file-feedback]');
  const search = list.querySelector('[data-file-search]');
  const type = list.querySelector('[data-file-type]');
  const view = list.querySelector('[data-file-view]');
  const locations = [...root.querySelectorAll('[data-file-location]')];
  const collection = list.querySelector('ul');
  const template = collection.firstElementChild.cloneNode(true);
  const files = new Map([...collection.children].map(item => [item, {
    initialState: item.dataset.state, history: ['Versão inicial registrada.'], comments: [],
  }]));
  let location = 'Todos';
  let active;
  const visible = item => {
    const data = item.dataset;
    const inLocation = location === 'Lixeira' ? data.area === 'Lixeira' : data.area !== 'Lixeira' &&
      (location === 'Todos' || location === data.area || location === data.folder ||
        (location === 'Favoritos' && data.favorite === 'true') || (location === 'Recentes' && data.recent === 'true'));
    return inLocation && (type.value === 'Todos' || type.value === data.type) &&
      applicationSearch(data.name).includes(applicationSearch(search.value));
  };
  function render() {
    let count = 0;
    for (const item of files.keys()) {
      item.hidden = !visible(item);
      count += Number(!item.hidden);
      item.querySelector('[data-file-open]').setAttribute('aria-pressed', String(active === item));
      item.querySelector('[data-file-star]').setAttribute('aria-pressed', String(item.dataset.favorite === 'true'));
    }
    for (const button of locations) button.setAttribute('aria-pressed', String(button.dataset.fileLocation === location));
    list.querySelector('[data-file-count]').textContent = count + (count === 1 ? ' arquivo.' : ' arquivos.');
    collection.classList.toggle('nexus-app-grid', view.value === 'Grade');
    content.hidden = !active;
    details.querySelector('[data-file-empty]').hidden = Boolean(active);
    if (!active) return;
    heading.textContent = active.dataset.name;
    state.value = active.dataset.state;
    const data = files.get(active);
    for (const [key, text] of [['history', data.history], ['comments', data.comments]]) {
      details.querySelector('[data-file-' + key + ']').replaceChildren(...text.map(value => {
        const item = doc.createElement('li');
        item.textContent = value;
        return item;
      }));
    }
  }
  function activate(item) {
    active = item;
    item.dataset.recent = 'true';
    details.querySelector('[data-file-link]').hidden = true;
    details.querySelector('form').reset();
    status.textContent = '';
    render();
    heading.focus();
  }
  for (const button of locations) button.addEventListener('click', () => {
    location = button.dataset.fileLocation;
    active = null;
    status.textContent = '';
    render();
  }, { signal });
  search.addEventListener('input', render, { signal });
  for (const field of [type, view]) field.addEventListener('change', render, { signal });
  list.querySelector('[data-file-upload]').addEventListener('change', event => {
    for (const file of event.target.files) {
      const item = template.cloneNode(true);
      const category = file.type.startsWith('image/') ? 'Imagens' : file.type.startsWith('video/') ? 'Vídeos'
        : /\.(zip|gz|rar|7z)$/i.test(file.name) ? 'Compactados' : 'Documentos';
      Object.assign(item.dataset, { name: file.name, type: category, folder: '', area: 'Meus arquivos', state: 'Rascunho', recent: 'true' });
      item.querySelector('[data-file-open]').textContent = file.name;
      item.querySelector('[data-file-star]').textContent = 'Favoritar ' + file.name;
      item.querySelector('[data-file-type-label]').textContent = category;
      collection.append(item);
      files.set(item, { file, initialState: 'Rascunho', history: ['Arquivo adicionado nesta sessão.'], comments: [] });
    }
    event.target.value = '';
    render();
  }, { signal });
  list.addEventListener('click', event => {
    const button = event.target.closest('button');
    const item = button?.closest('[data-file-item]');
    if (!item) return;
    if (button.hasAttribute('data-file-open')) activate(item);
    else if (button.hasAttribute('data-file-star')) {
      item.dataset.favorite = String(item.dataset.favorite !== 'true');
      render();
      if (item.hidden) search.focus();
    }
  }, { signal });
  state.addEventListener('change', () => {
    active.dataset.state = state.value;
    files.get(active).history.unshift('Estado atualizado para ' + state.value + '.');
    status.textContent = 'Estado atualizado.';
    render();
  }, { signal });
  details.addEventListener('submit', event => {
    event.preventDefault();
    if (!active) return;
    const text = event.target.elements.message.value.trim();
    if (!text) return;
    files.get(active).comments.push(text);
    event.target.reset();
    status.textContent = 'Comentário adicionado.';
    render();
  }, { signal });
  details.addEventListener('click', async event => {
    const action = event.target.closest('[data-file-action]')?.dataset.fileAction;
    if (!active || !action) return;
    const data = files.get(active);
    const name = active.dataset.name;
    if (action === 'download') {
      downloadWidgetFile(doc, data.file ? name : name + '.demo.txt', data.file ?? 'Arquivo demonstrativo · ' + name, data.file?.type || 'text/plain;charset=utf-8');
    } else if (action === 'share') status.textContent = 'Compartilhamento simulado para ' + name + '.';
    else if (action === 'copy') {
      const url = 'https://example.invalid/arquivos/' + encodeURIComponent(name);
      try {
        await doc.defaultView.navigator.clipboard.writeText(url);
        if (!signal.aborted) status.textContent = 'Link demonstrativo copiado.';
      } catch {
        if (signal.aborted || data !== files.get(active)) return;
        const fallback = details.querySelector('[data-file-link]');
        fallback.hidden = false;
        const field = fallback.querySelector('input');
        field.value = url;
        field.focus();
        field.select();
        status.textContent = 'Link selecionado para cópia manual.';
      }
    } else if (action === 'trash') {
      active.dataset.area = 'Lixeira';
      active = null;
      status.textContent = 'Arquivo movido para a lixeira.';
      render();
      search.focus();
    } else if (action === 'restore') {
      active.dataset.state = data.initialState;
      data.history.unshift('Versão inicial restaurada.');
      status.textContent = 'Versão inicial restaurada.';
      render();
    }
  }, { signal });
  render();
}

function mountPosDemo(root, signal) {
  const catalog = root.querySelector('[data-pos-catalog]');
  if (!catalog) return;
  const doc = root.ownerDocument;
  const sale = root.querySelector('[data-pos-sale]');
  const list = sale.querySelector('[data-pos-cart]');
  const search = catalog.querySelector('[data-pos-search]');
  const filter = catalog.querySelector('[data-pos-filter]');
  const sort = catalog.querySelector('[data-pos-sort]');
  const items = [...catalog.querySelectorAll('[data-pos-item]')];
  const client = sale.querySelector('[data-pos-client]');
  const payment = sale.querySelector('[data-pos-payment]');
  const code = sale.querySelector('[data-pos-code]');
  const status = sale.querySelector('[data-pos-feedback]');
  const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  let cart = new Map();
  let discount = false;
  let held;

  function renderCatalog() {
    const query = applicationSearch(search.value);
    const ordered = sort.selectedIndex === 0 ? items : [...items].sort((a, b) => a.dataset.name.localeCompare(b.dataset.name, 'pt-BR'));
    items[0].parentElement.append(...ordered);
    let count = 0;
    for (const item of items) {
      item.hidden = !applicationSearch(item.dataset.name + ' ' + item.dataset.sku).includes(query) ||
        (filter.value !== 'Todos' && (filter.value === 'Promoção' ? item.dataset.promo !== 'true' : item.dataset.group !== filter.value));
      count += Number(!item.hidden);
    }
    catalog.querySelector('[data-pos-catalog-status]').textContent = count + ' produtos.';
  }
  const total = () => {
    const subtotal = [...cart].reduce((sum, [item, quantity]) => sum + Number(item.dataset.price) * quantity, 0);
    return Math.round(subtotal * (discount ? .9 : 1));
  };
  function renderSale() {
    list.replaceChildren(...[...cart].map(([item, quantity]) => {
      const row = doc.createElement('li');
      row.textContent = item.dataset.name + ' · ' + quantity + ' × ' + money.format(Number(item.dataset.price) / 100) + ' ';
      const remove = doc.createElement('button');
      remove.type = 'button';
      remove.className = 'btn btn-outline-secondary';
      remove.dataset.posRemove = item.dataset.sku;
      remove.textContent = 'Remover uma unidade de ' + item.dataset.name;
      row.append(remove);
      return row;
    }));
    sale.querySelector('[data-pos-total]').textContent = money.format(total() / 100);
    sale.querySelector('[data-pos-held]').hidden = !held;
  }
  function add(item) {
    cart.set(item, (cart.get(item) ?? 0) + 1);
    status.textContent = item.dataset.name + ' adicionado.';
    renderSale();
  }
  function clear() {
    cart = new Map();
    client.value = '';
    payment.selectedIndex = 0;
    code.value = '';
    discount = false;
  }
  search.addEventListener('input', renderCatalog, { signal });
  for (const control of [filter, sort]) control.addEventListener('change', renderCatalog, { signal });
  catalog.addEventListener('click', event => {
    const button = event.target.closest('[data-pos-add]');
    if (button) add(button.closest('[data-pos-item]'));
  }, { signal });
  catalog.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    const item = items.find(item => item.dataset.sku.toLowerCase() === event.target.elements.sku.value.trim().toLowerCase());
    if (item) add(item);
    else status.textContent = 'SKU não encontrado.';
    event.target.reset();
  }, { signal });
  sale.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const action = button.dataset.posAction;
    if (button.dataset.posRemove) {
      const item = items.find(item => item.dataset.sku === button.dataset.posRemove);
      const quantity = cart.get(item);
      if (quantity === 1) cart.delete(item);
      else cart.set(item, quantity - 1);
      status.textContent = 'Quantidade atualizada.';
      renderSale();
      ([...list.querySelectorAll('button')].find(control => control.dataset.posRemove === item.dataset.sku) ?? code).focus();
      return;
    }
    switch (action) {
      case 'code':
        discount = code.value.trim().toUpperCase() === 'NEXUS10';
        status.textContent = discount ? 'Desconto de 10% aplicado.' : 'Código promocional inválido.';
        break;
      case 'hold':
        if (!cart.size || held) {
          status.textContent = held ? 'Retome ou descarte a venda em espera.' : 'Adicione produtos antes de segurar a venda.';
          return;
        }
        held = { cart, client: client.value, payment: payment.selectedIndex, code: code.value, discount };
        clear();
        status.textContent = 'Venda colocada em espera.';
        break;
      case 'resume':
        if (!held || cart.size) {
          status.textContent = 'Limpe a venda atual antes de retomar a venda em espera.';
          return;
        }
        cart = held.cart;
        client.value = held.client;
        payment.selectedIndex = held.payment;
        code.value = held.code;
        discount = held.discount;
        held = null;
        status.textContent = 'Venda retomada.';
        client.focus();
        break;
      case 'discard':
        held = null;
        status.textContent = 'Venda em espera descartada.';
        client.focus();
        break;
      case 'clear':
        clear();
        status.textContent = 'Venda limpa.';
        break;
      case 'finish':
        if (!cart.size) {
          status.textContent = 'Adicione produtos antes de finalizar.';
          return;
        }
        status.textContent = 'Venda fictícia de ' + money.format(total() / 100) + ' por ' + payment.value + ' concluída.';
        clear();
        break;
      default: return;
    }
    renderSale();
  }, { signal });
  renderCatalog();
  renderSale();
}

function mountChatDemo(root, signal) {
  const panel = root.querySelector('[data-chat-list]');
  if (!panel) return;
  const doc = root.ownerDocument;
  const thread = root.querySelector('[data-chat-thread]');
  const list = panel.querySelector('[data-chat-items]');
  const template = list.firstElementChild.cloneNode(true);
  const content = thread.querySelector('[data-chat-content]');
  const title = thread.querySelector('[data-chat-title]');
  const status = thread.querySelector('[data-chat-feedback]');
  const form = thread.querySelector('[data-chat-compose]');
  const filter = panel.querySelector('[data-chat-filter]');
  const search = panel.querySelector('[data-chat-search]');
  const messageSearch = thread.querySelector('[data-chat-message-search]');
  const messages = thread.querySelector('[data-chat-messages]');
  const pin = thread.querySelector('[data-chat-action="pin"]');
  const cancel = thread.querySelector('[data-chat-action="cancel"]');
  const quote = form.querySelector('[data-chat-reply]');
  const conversations = new Map([...list.children].map(item => [item, [{ sender: item.dataset.sender, text: item.dataset.body }]]));
  let current;
  let reply;

  function renderList() {
    let visible = 0;
    let unread = 0;
    for (const item of conversations.keys()) {
      const data = item.dataset;
      const match = filter.value === 'Todas' || filter.value === data.type ||
        (filter.value === 'Fixados' && data.pinned === 'true');
      item.hidden = !match || !applicationSearch(data.title).includes(applicationSearch(search.value));
      visible += Number(!item.hidden);
      if (!item.hidden) unread += Number(data.unread);
      item.querySelector('button').setAttribute('aria-pressed', String(current === item));
      item.querySelector('[data-chat-meta]').textContent = data.type +
        (data.pinned === 'true' ? ' · Fixada' : '') + (Number(data.unread) ? ' · ' + data.unread + ' não lidas' : '');
    }
    panel.querySelector('[data-chat-count]').textContent = visible + ' conversas · ' + unread + ' mensagens não lidas.';
  }
  function messageButton(label, action, index) {
    const button = doc.createElement('button');
    button.type = 'button';
    button.className = 'btn btn-outline-secondary';
    button.dataset.chatAction = action;
    button.dataset.messageIndex = index;
    button.textContent = label;
    return button;
  }
  function renderMessages() {
    if (!current) return;
    const query = applicationSearch(messageSearch.value);
    messages.replaceChildren(...conversations.get(current).flatMap((message, index) => {
      if (!applicationSearch(message.sender + ' ' + message.text + ' ' + (message.file?.name ?? '')).includes(query)) return [];
      const item = doc.createElement('li');
      item.textContent = message.sender + ' · ' + message.text;
      if (message.quote) {
        const block = doc.createElement('blockquote');
        block.textContent = message.quote;
        item.prepend(block);
      }
      const buttons = doc.createElement('div');
      buttons.className = 'nexus-record-actions';
      buttons.append(messageButton('Responder à mensagem ' + (index + 1), 'reply', index),
        messageButton('Criar tarefa da mensagem ' + (index + 1), 'task', index));
      if (message.file) buttons.append(messageButton('Baixar ' + message.file.name, 'download', index));
      item.append(buttons);
      return [item];
    }));
  }
  function resetReply() {
    reply = undefined;
    quote.hidden = true;
    cancel.hidden = true;
  }
  function open(item) {
    current = item;
    current.dataset.unread = '0';
    form.reset();
    messageSearch.value = '';
    resetReply();
    content.hidden = false;
    thread.querySelector('[data-chat-empty]').hidden = true;
    title.textContent = item.dataset.title;
    pin.textContent = item.dataset.pinned === 'true' ? 'Desafixar conversa' : 'Fixar conversa';
    status.textContent = '';
    renderList();
    renderMessages();
    title.focus();
  }

  search.addEventListener('input', renderList, { signal });
  filter.addEventListener('change', renderList, { signal });
  messageSearch.addEventListener('input', renderMessages, { signal });
  list.addEventListener('click', event => {
    const button = event.target.closest('[data-chat-open]');
    if (button) open(button.closest('[data-chat-item]'));
  }, { signal });
  panel.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    const name = event.target.elements.title.value.trim();
    if (!name) return;
    const item = template.cloneNode(true);
    Object.assign(item.dataset, { title: name, type: 'Mensagens individuais', pinned: 'false', unread: '0' });
    item.querySelector('button').textContent = name;
    list.append(item);
    conversations.set(item, []);
    event.target.reset();
    search.value = '';
    filter.selectedIndex = 0;
    open(item);
    status.textContent = 'Conversa local criada.';
  }, { signal });
  thread.addEventListener('click', event => {
    const control = event.target.closest('[data-chat-action]');
    if (!control || !current) return;
    const message = conversations.get(current)[Number(control.dataset.messageIndex)];
    switch (control.dataset.chatAction) {
      case 'call': status.textContent = 'Chamada de voz simulada.'; break;
      case 'video': status.textContent = 'Videochamada simulada.'; break;
      case 'pin':
        current.dataset.pinned = String(current.dataset.pinned !== 'true');
        pin.textContent = current.dataset.pinned === 'true' ? 'Desafixar conversa' : 'Fixar conversa';
        renderList();
        break;
      case 'reply':
        reply = message;
        quote.textContent = 'Respondendo a ' + message.sender + ': ' + (message.text || message.file.name);
        quote.hidden = false;
        cancel.hidden = false;
        form.elements.message.focus();
        break;
      case 'cancel':
        resetReply();
        form.elements.message.focus();
        break;
      case 'task': status.textContent = 'Tarefa fictícia criada a partir da mensagem de ' + message.sender + '.'; break;
      case 'download': downloadWidgetFile(doc, message.file.name, message.file, message.file.type); break;
    }
  }, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const text = form.elements.message.value.trim();
    const file = form.elements.attachment.files[0];
    if (!current || (!text && !file)) {
      status.textContent = 'Digite uma mensagem ou anexe um arquivo.';
      return;
    }
    conversations.get(current).push({ sender: 'Você', text, file, quote: reply && reply.sender + ' · ' + (reply.text || reply.file.name) });
    form.reset();
    resetReply();
    messageSearch.value = '';
    renderMessages();
    status.textContent = 'Mensagem adicionada à conversa local.';
  }, { signal });
  renderList();
}

const planningDay = 86400000;
const planningToday = Date.UTC(2026, 11, 13);
const planningDate = value => new Date(value).toISOString().slice(0, 10);
const planningFormat = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeZone: 'UTC' });
const planningMonth = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric', timeZone: 'UTC' });
function planningWeek(value) {
  const weekday = new Date(value).getUTCDay();
  return value - ((weekday + 6) % 7) * planningDay;
}

function mountEditorial(root, signal) {
  const scope = root.querySelector('[data-editorial]');
  if (!scope) return;
  const state = scope.querySelector('[data-editorial-state]');
  const channel = scope.querySelector('[data-editorial-channel]');
  const items = [...scope.querySelectorAll('[data-editorial-item]')];
  const steps = [...scope.querySelectorAll('[data-editorial-step]')];
  const period = scope.querySelector('[data-editorial-period]');
  const start = planningWeek(planningToday);
  let offset = 1;

  function render() {
    const from = start + offset * 7 * planningDay;
    const to = from + 6 * planningDay;
    let count = 0;
    for (const item of items) {
      item.hidden = item.dataset.state !== state.value ||
        (channel.value !== 'Todos' && channel.value !== item.dataset.channel) ||
        item.dataset.date < planningDate(from) || item.dataset.date > planningDate(to);
      count += Number(!item.hidden);
    }
    for (const button of steps) {
      const next = offset + Number(button.dataset.editorialStep);
      button.setAttribute('aria-disabled', String(next < -1 || next > 3));
    }
    period.textContent = planningFormat.format(from) + ' a ' + planningFormat.format(to) + ' · ' + count + (count === 1 ? ' publicação' : ' publicações');
    scope.querySelector('[data-editorial-empty]').hidden = count !== 0;
  }
  state.addEventListener('change', () => {
    offset = state.value === 'Publicadas' ? 0 : 1;
    render();
  }, { signal });
  channel.addEventListener('change', render, { signal });
  for (const button of steps) button.addEventListener('click', () => {
    if (button.getAttribute('aria-disabled') === 'true') return;
    offset += Number(button.dataset.editorialStep);
    render();
  }, { signal });
  const review = root.querySelector('[data-editorial-review]');
  review.addEventListener('click', event => {
    const button = event.target.closest('[data-editorial-review-action]');
    if (!button) return;
    const row = button.closest('tr');
    row.querySelector('[data-editorial-decision]').textContent = button.dataset.editorialReviewAction;
    review.querySelector('[data-editorial-review-status]').textContent =
      row.cells[0].textContent + ' · ' + button.dataset.editorialReviewAction + '.';
  }, { signal });
  render();
}

function mountAgenda(root, signal) {
  const scope = root.querySelector('[data-agenda-calendar]');
  if (!scope) return;
  const doc = root.ownerDocument;
  const filters = root.querySelector('[data-agenda-filters]');
  const category = filters.querySelector('[data-agenda-category]');
  const person = filters.querySelector('[data-agenda-person]');
  const upcoming = filters.querySelector('[data-agenda-upcoming]');
  const mode = scope.querySelector('[data-agenda-mode]');
  const period = scope.querySelector('[data-agenda-period]');
  const grid = scope.querySelector('[data-agenda-grid]');
  const dialog = scope.querySelector('dialog');
  const events = [...scope.querySelector('template').content.children].map(node => node.dataset);
  const weekdays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  let reading = planningToday;
  let trigger;

  const matching = () => events.filter(event => (category.value === 'Todas' || event.category === category.value) &&
    (person.value === 'Todas' || event.person === person.value));
  function eventButton(event) {
    const button = doc.createElement('button');
    button.type = 'button';
    button.className = 'btn btn-outline-secondary';
    button.dataset.agendaEvent = events.indexOf(event);
    button.textContent = event.time + ' · ' + event.title;
    return button;
  }
  function range() {
    const date = new Date(reading);
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth();
    if (mode.value === 'Mês') return [Date.UTC(year, month, 1), Date.UTC(year, month + 1, 1)];
    if (mode.value === 'Semana') return [planningWeek(reading), planningWeek(reading) + 7 * planningDay];
    return [reading, reading + (mode.value === 'Lista' ? 30 : 1) * planningDay];
  }
  function renderUpcoming() {
    const events = matching().filter(event => event.date >= planningDate(planningToday));
    upcoming.replaceChildren(...events.map(event => {
      const row = doc.createElement('li');
      row.append(planningFormat.format(Date.parse(event.date)) + ' · ', eventButton(event));
      return row;
    }));
    if (!events.length) {
      const row = doc.createElement('li');
      row.textContent = 'Nenhum próximo evento.';
      upcoming.append(row);
    }
  }
  function renderCalendar() {
    const [from, until] = range();
    const selectedEvents = matching().filter(event => event.date >= planningDate(from) && event.date < planningDate(until));
    period.textContent = (mode.value === 'Mês' ? planningMonth.format(from) :
      mode.value === 'Dia' ? planningFormat.format(from) : planningFormat.format(from) + ' a ' + planningFormat.format(until - planningDay))
      + ' · ' + selectedEvents.length + ' eventos';
    grid.replaceChildren();
    grid.classList.toggle('nexus-agenda-month', mode.value === 'Mês');
    if (mode.value === 'Mês') {
      for (const name of weekdays) {
        const label = doc.createElement('span');
        label.className = 'nexus-agenda-weekday';
        label.textContent = name;
        grid.append(label);
      }
      for (let day = planningWeek(from); day < from; day += planningDay) {
        const filler = doc.createElement('span');
        filler.className = 'nexus-agenda-filler';
        filler.setAttribute('aria-hidden', 'true');
        grid.append(filler);
      }
    }
    const days = mode.value === 'Lista'
      ? [...new Set(selectedEvents.map(event => Date.parse(event.date)))]
      : Array.from({ length: (until - from) / planningDay }, (_, index) => from + index * planningDay);
    for (const day of days) {
      const cell = doc.createElement('div');
      cell.className = 'nexus-agenda-day';
      const sameDay = selectedEvents.filter(event => event.date === planningDate(day));
      if (sameDay.length) cell.dataset.hasEvents = '';
      const label = doc.createElement('time');
      label.dateTime = planningDate(day);
      label.textContent = mode.value === 'Mês' ? String(new Date(day).getUTCDate()) : planningFormat.format(day);
      if (day === planningToday) label.setAttribute('aria-current', 'date');
      cell.append(label, ...sameDay.map(eventButton));
      grid.append(cell);
    }
    if (!selectedEvents.length && mode.value !== 'Mês') {
      const empty = doc.createElement('p');
      empty.textContent = 'Nenhum evento neste período.';
      grid.append(empty);
    }
  }

  for (const control of [category, person]) control.addEventListener('change', () => {
    renderUpcoming();
    renderCalendar();
  }, { signal });
  mode.addEventListener('change', renderCalendar, { signal });
  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-agenda-event')) {
      const selected = events[Number(button.dataset.agendaEvent)];
      trigger = button;
      dialog.querySelector('[data-agenda-title]').textContent = selected.title;
      dialog.querySelector('[data-agenda-detail]').textContent = selected.person + ' · ' +
        planningFormat.format(Date.parse(selected.date)) + ' · ' + selected.time + ' · ' + selected.detail;
      dialog.showModal();
    } else if (button.hasAttribute('data-agenda-step')) {
      const step = Number(button.dataset.agendaStep);
      if (mode.value === 'Mês') {
        const date = new Date(reading);
        reading = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + step, 1);
      } else {
        reading += step * planningDay * (mode.value === 'Semana' ? 7 : mode.value === 'Lista' ? 30 : 1);
      }
      renderCalendar();
    } else if (button.hasAttribute('data-agenda-today')) {
      reading = planningToday;
      renderCalendar();
    }
  }, { signal });
  dialog.addEventListener('close', () => {
    if (!dialog.open && (doc.activeElement === doc.body || dialog.contains(doc.activeElement))) trigger?.focus();
  }, { signal });
  renderUpcoming();
  renderCalendar();
}

function recordInitials(name, fallback) {
  return name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map(word => Array.from(word)[0]).join('').toLocaleUpperCase('pt-BR') || fallback;
}

function mountClientRecord(root, signal) {
  const form = root.querySelector('#nexus-client-record');
  if (!form) return;
  const doc = root.ownerDocument;
  const controls = Array.from(form.elements).filter(element => element.name && element.type !== 'file');
  const field = name => form.elements.namedItem(name);
  const logoInput = field('logo');
  const avatar = root.querySelector('[data-client-avatar]');
  const progress = root.querySelector('[data-client-progress]');
  const status = root.querySelector('[data-client-feedback]');
  const tagsList = root.querySelector('[data-client-tags]');
  const contactsList = root.querySelector('[data-client-contacts]');
  const tagForm = root.querySelector('[data-client-tag-form]');
  const contactForm = root.querySelector('[data-client-contact-form]');
  const history = root.querySelector('[data-client-history]');
  let tags = [];
  let contacts = [];
  let primary = null;
  let nextId = 0;
  let logo;
  let imageUrl;
  const snapshot = () => ({ values: controls.map(control => control.value), tags: [...tags],
    contacts: [...contacts], primary, logo });
  const initial = snapshot();
  let saved = initial;

  function avatarImage() {
    if (imageUrl) doc.defaultView.URL.revokeObjectURL(imageUrl);
    imageUrl = logo && doc.defaultView.URL.createObjectURL(logo);
    if (!imageUrl) return;
    const image = doc.createElement('img');
    image.alt = '';
    image.src = imageUrl;
    avatar.replaceChildren(image);
  }
  function restore(state) {
    controls.forEach((control, index) => { control.value = state.values[index]; });
    tags = [...state.tags];
    contacts = [...state.contacts];
    primary = state.primary;
    logo = state.logo;
    logoInput.value = '';
    avatarImage();
    renderLists();
    render();
  }
  function clientButton(text, label, action, id) {
    const button = doc.createElement('button');
    button.type = 'button';
    button.className = 'btn btn-outline-secondary';
    button.textContent = text;
    button.setAttribute('aria-label', label);
    button.dataset.clientListAction = action;
    button.dataset.clientId = id;
    return button;
  }
  function renderLists() {
    tagsList.replaceChildren(...tags.map((tag, index) => {
      const item = doc.createElement('li');
      item.textContent = tag + ' ';
      item.append(clientButton('Remover', 'Remover etiqueta ' + tag, 'tag', index));
      return item;
    }));
    contactsList.replaceChildren(...contacts.map(contact => {
      const item = doc.createElement('li');
      item.textContent = contact.name + ' · ' + contact.email + ' · ' + contact.role + (contact.id === primary ? ' · Principal' : '') + ' ';
      if (contact.id !== primary) item.append(clientButton('Definir principal', 'Definir principal: ' + contact.name, 'primary', contact.id), ' ');
      item.append(clientButton('Remover contato', 'Remover contato ' + contact.name, 'contact', contact.id));
      return item;
    }));
  }
  function render() {
    const name = field('clientName').value.trim();
    if (!imageUrl) avatar.textContent = recordInitials(name, 'CL');
    root.querySelector('[data-client-preview-name]').textContent = name || 'Cliente sem nome';
    root.querySelector('[data-client-preview-summary]').textContent = [
      field('website').value, field('sector').value, field('state').value, field('owner').value,
    ].filter(Boolean).join(' · ');
    const completed = [name, field('website').value && field('website').validity.valid,
      field('revenue').value && field('revenue').validity.valid, contacts.length, field('notes').value.trim()].filter(Boolean).length;
    progress.value = completed * 20;
    root.querySelector('[data-client-progress-label]').textContent = progress.value + '%';
  }
  function announce(message, log = false) {
    status.textContent = message;
    if (log) {
      const entry = doc.createElement('li');
      entry.textContent = message;
      history.prepend(entry);
    }
  }
  root.addEventListener('input', event => {
    if (event.target.form === form) render();
  }, { signal });
  root.addEventListener('change', event => {
    if (event.target.form === form) render();
  }, { signal });
  logoInput.addEventListener('change', () => {
    const file = logoInput.files[0];
    if (file && !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      logoInput.value = '';
      announce('Selecione uma imagem PNG, JPEG ou WebP.');
      return;
    }
    logo = file;
    avatarImage();
    render();
  }, { signal });
  tagForm.addEventListener('submit', event => {
    event.preventDefault();
    const tag = tagForm.elements.tag.value.trim();
    if (!tag || tags.some(value => value.toLowerCase() === tag.toLowerCase())) {
      announce('Informe uma etiqueta diferente.');
      return;
    }
    tags.push(tag);
    tagForm.reset();
    renderLists();
    announce('Etiqueta adicionada.');
  }, { signal });
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const fields = contactForm.elements;
    const name = fields.contactName.value.trim();
    const role = fields.role.value.trim();
    if (!name || !role) {
      announce('Informe nome e função do contato.');
      return;
    }
    const id = ++nextId;
    contacts.push({ id, name, role, email: fields.email.value });
    primary ??= id;
    contactForm.reset();
    renderLists();
    render();
    announce('Contato adicionado.');
  }, { signal });
  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const id = Number(button.dataset.clientId);
    switch (button.dataset.clientListAction) {
      case 'tag':
        tags.splice(id, 1);
        renderLists();
        tagForm.elements.tag.focus();
        announce('Etiqueta removida.');
        return;
      case 'primary':
        primary = id;
        renderLists();
        contactForm.elements.contactName.focus();
        announce('Contato principal atualizado.');
        return;
      case 'contact':
        contacts = contacts.filter(contact => contact.id !== id);
        if (primary === id) primary = contacts[0]?.id ?? null;
        renderLists();
        render();
        contactForm.elements.contactName.focus();
        announce('Contato removido da demonstração.');
        return;
    }
    switch (button.dataset.clientAction) {
      case 'draft':
        saved = snapshot();
        announce('Rascunho salvo nesta sessão.', true);
        break;
      case 'cancel':
        restore(saved);
        announce('Edição restaurada ao último estado salvo.');
        break;
      case 'delete':
        saved = initial;
        restore(initial);
        announce('Exclusão fictícia registrada.', true);
        break;
    }
  }, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!field('clientName').value.trim()) {
      announce('Informe o nome do cliente.');
      field('clientName').focus();
      return;
    }
    saved = snapshot();
    announce('Registro salvo nesta demonstração.', true);
  }, { signal });
  signal.addEventListener('abort', () => {
    if (imageUrl) doc.defaultView.URL.revokeObjectURL(imageUrl);
  }, { once: true });
  render();
}

function mountAccountRecord(root, signal) {
  const form = root.querySelector('#nexus-account-record');
  if (!form) return;
  const field = name => form.elements.namedItem(name);
  const status = root.querySelector('[data-account-feedback]');
  const admin = root.querySelector('[data-account-admin]');
  const adminFeedback = admin.querySelector('[data-account-admin-status]');
  const dialog = admin.querySelector('dialog');
  const actionNames = { suspend: 'Suspender conta', transfer: 'Transferir conta para Operações', delete: 'Excluir conta fictícia' };
  let state = 'Ativa';
  let pending;
  let trigger;

  function render() {
    const name = field('profileName').value.trim();
    root.querySelector('[data-account-name]').textContent = name || 'Membro sem nome';
    root.querySelector('[data-account-avatar]').textContent = recordInitials(name, 'ME');
    root.querySelector('[data-account-summary]').textContent = [state, field('role').value, field('team').value, field('access').value].join(' · ');
  }
  for (const type of ['input', 'change']) root.addEventListener(type, event => {
    if (event.target.form !== form) return;
    status.textContent = 'Alterações não salvas.';
    render();
  }, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!field('profileName').value.trim()) {
      status.textContent = 'Informe o nome do membro.';
      field('profileName').focus();
      return;
    }
    status.textContent = 'Conta salva nesta demonstração.';
  }, { signal });
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-account-action]');
    if (!button || button.getAttribute('aria-disabled') === 'true') return;
    const action = button.dataset.accountAction;
    if (action === 'recover') {
      root.querySelector('[data-account-action-status]').textContent = 'Recuperação simulada. Nenhuma mensagem foi enviada.';
      return;
    }
    pending = action;
    trigger = button;
    dialog.returnValue = '';
    dialog.querySelector('[data-account-dialog-title]').textContent =
      action === 'suspend' && state === 'Suspensa' ? 'Reativar conta' : actionNames[action];
    dialog.showModal();
  }, { signal });
  // O evento close pode chegar depois de uma nova abertura do mesmo diálogo.
  dialog.querySelector('form').addEventListener('submit', event => {
    if (event.submitter?.value === 'confirm') {
      if (pending === 'suspend') {
        state = state === 'Suspensa' ? 'Ativa' : 'Suspensa';
        trigger.textContent = state === 'Suspensa' ? 'Reativar conta' : 'Suspender conta';
        adminFeedback.textContent = 'Conta ' + (state === 'Suspensa' ? 'suspensa' : 'reativada') + ' na demonstração.';
      } else if (pending === 'transfer') {
        field('team').value = 'Operações';
        adminFeedback.textContent = 'Transferência fictícia para Operações registrada.';
      } else if (pending === 'delete') {
        state = 'Excluída';
        for (const button of admin.querySelectorAll('[data-account-action]')) button.setAttribute('aria-disabled', 'true');
        adminFeedback.textContent = 'Exclusão simulada.';
      }
      render();
    }
    event.preventDefault();
    dialog.close(event.submitter?.value ?? 'cancel');
    trigger?.focus();
  }, { signal });
  linkToMemberList(root);
  render();
}

function linkToMemberList(root) {
  rewriteDownloadLinks(root, 'data-account-return');
}

function userSettingsControls(root) {
  const find = selector => root.querySelector(selector);
  const all = selector => [...root.querySelectorAll(selector)];
  const field = name => find('[data-user-setting="' + name + '"]');
  const status = name => find('[data-user-status="' + name + '"]');
  const announce = (name, message, focus = false) => {
    const target = status(name);
    target.textContent = message;
    if (focus) {
      target.tabIndex = -1;
      target.focus();
    }
  };
  return { find, all, field, announce };
}

function removeDemoItems(items, announce, status, message) {
  for (const item of items) item.hidden = true;
  announce(status, message, true);
}

function securitySettings({ find, all, field, announce }) {
  const sessions = () => all('[data-user-item="session"]:not([hidden])');
  function render() {
    const factors = field('factors').value === 'Exigir';
    const password = field('password').checked;
    const network = field('network').checked;
    find('[data-security-score]').textContent = (60 + 20 * factors + 10 * password + 10 * network) + ' / 100';
    const pending = [
      factors ? '' : 'exigir dois fatores',
      password ? '' : 'exigir troca de senha',
      network ? '' : 'restringir à rede do estúdio',
    ].filter(Boolean);
    find('[data-security-advice]').textContent = pending.length ? 'Itens de atenção: ' + pending.join(', ') + '.' : 'Todas as regras do exemplo estão ativas.';
    find('[data-security-summary]').textContent = sessions().length + ' sessões ativas · ' + field('duration').value +
      ' de duração máxima · ' + (factors ? 'dois fatores exigidos' : 'dois fatores solicitados');
    find('[data-user-action="sessions"]').disabled = sessions().length === 0;
  }
  return {
    render,
    actions: {
      recover: () => announce('password', 'Recuperação registrada na demonstração.'),
      generate: () => announce('factors', 'Código fictício: DEMO-0042.'),
      'reset-factor': () => {
        field('factors').value = 'Solicitar';
        announce('factors', 'Segundo fator redefinido no exemplo.');
      },
      session: button => removeDemoItems([button.closest('li')], announce, 'sessions', 'Sessão fictícia encerrada.'),
      sessions: () => removeDemoItems(sessions(), announce, 'sessions', 'Todas as sessões fictícias foram encerradas.'),
    },
  };
}

function billingSettings({ find, all, field, announce }, doc) {
  const plans = all('[data-plan]');
  const plan = () => plans.find(button => button.dataset.plan === terms.plan);
  const seats = find('[data-billing-seats]');
  const personalMembers = Number(seats.dataset.members);
  const personal = Boolean(personalMembers);
  const initial = { plan: 'Estúdio', seats: personal ? 5 : 12, cycle: 'Mensal', seatType: 'Vaga paga' };
  let terms = { ...initial };
  let saved = { ...initial };
  const payment = field('payment');
  const methods = [...payment.options].map(option => option.value);
  let enabledMethods = methods.slice(0, 2);
  let primary = methods[0];
  const invoices = all('[data-invoice]');
  const pending = row => row.querySelector('[data-invoice-state]').textContent === 'Pendente';
  const used = () => personalMembers || (terms.seatType === 'Vaga paga' ? 8 : 7);
  let cancelled = false;
  const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  function render() {
    const limit = Number(plan().dataset.limit);
    seats.textContent = terms.plan + ' · ' + used() + ' de ' + terms.seats + ' vagas ocupadas · limite de ' + limit;
    find('[data-value="-1"]').disabled = terms.seats <= used();
    find('[data-value="1"]').disabled = terms.seats >= limit;
    const clear = find('[data-user-action="clear-seats"]');
    if (clear) clear.disabled = terms.seats === used();
    if (personal) {
      const toggle = find('[data-user-action="toggle-cycle"]');
      toggle.textContent = 'Alternar para ' + (terms.cycle === 'Mensal' ? 'anual' : 'mensal');
      toggle.disabled = cancelled;
      field('cycle').disabled = cancelled;
      find('[data-user-action="cancel-subscription"]').disabled = cancelled;
      find('[data-billing-cycle]').textContent = terms.plan + ' · ' + terms.cycle + ' · assinatura ' + (cancelled ? 'cancelada' : 'ativa');
    }
    for (const button of plans) {
      const selected = button === plan();
      button.disabled = Number(button.dataset.limit) < used();
      button.setAttribute('aria-pressed', String(selected));
      button.textContent = selected ? button.dataset.plan + ' · plano atual' : 'Selecionar ' + button.dataset.plan;
    }
    for (const price of all('[data-plan-price]')) price.textContent = terms.cycle === 'Anual' ? price.dataset.annual : price.dataset.monthly;
    const filter = field('invoice-filter').value;
    for (const row of invoices) row.hidden = (filter === 'Não pagas' && !pending(row)) || (filter === 'Pagas' && pending(row));
    const paid = invoices.filter(row => !pending(row)).reduce((sum, row) => sum + Number(row.dataset.amount.replace(',', '.')), 0);
    find('[data-billing-spend]').textContent = 'Total pago na demonstração: ' + currency.format(paid);
    if (personal) {
      const budget = field('budget');
      find('[data-billing-budget]').textContent = !budget.value || !budget.validity.valid ? 'Informe um limite válido.' :
        (paid > budget.valueAsNumber ? 'Total acima do orçamento.' : 'Total dentro do orçamento.');
    }
    find('[data-billing-payment]').textContent = primary ? 'Principal: ' + primary : 'Cadastre um meio de teste.';
    find('[data-user-action="add-payment"]').disabled = enabledMethods.length === methods.length;
    for (const name of ['primary-payment', 'remove-payment']) find('[data-user-action="' + name + '"]').disabled = !payment.value;
  }
  function refreshPayment(selected) {
    payment.replaceChildren(...enabledMethods.map(name => {
      const option = doc.createElement('option');
      option.textContent = name;
      return option;
    }));
    payment.value = enabledMethods.includes(selected) ? selected : enabledMethods[0] ?? '';
  }
  refreshPayment(primary);
  return {
    render,
    confirmations: personal ? { 'cancel-subscription': 'Cancelar a assinatura fictícia?' } : {},
    change(name) {
      if (name === 'cycle') terms.cycle = field(name).value;
      if (name === 'seat-type') {
        terms.seatType = field(name).value;
        terms.seats = Math.max(terms.seats, used());
      }
    },
    save() { saved = { ...terms }; },
    actions: {
      'toggle-cycle': () => {
        terms.cycle = terms.cycle === 'Mensal' ? 'Anual' : 'Mensal';
        field('cycle').value = terms.cycle;
        announce('plan', 'Ciclo alterado para ' + terms.cycle.toLowerCase() + ' na demonstração.');
      },
      'billing-support': () => announce('subscription', 'Contato fictício com suporte registrado.'),
      'cancel-subscription': () => {
        cancelled = true;
        announce('subscription', 'Assinatura fictícia cancelada.', true);
      },
      seat: button => { terms.seats += Number(button.dataset.value); },
      'clear-seats': () => { terms.seats = used(); },
      'cancel-plan': () => {
        terms = { ...saved };
        field('cycle').value = terms.cycle;
        field('seat-type').value = terms.seatType;
        announce('plan', 'Última configuração salva restaurada.');
      },
      plan: button => {
        cancelled = false;
        terms.plan = button.dataset.plan;
        terms.seats = Number(button.dataset.limit);
        announce('plan', 'Plano ' + terms.plan + ' selecionado no exemplo.');
      },
      'add-payment': () => {
        const method = methods.find(name => !enabledMethods.includes(name));
        enabledMethods.push(method);
        refreshPayment(method);
        announce('payment', 'Meio de pagamento fictício adicionado.', enabledMethods.length === methods.length);
      },
      'primary-payment': () => {
        primary = payment.value;
        announce('payment', 'Meio principal atualizado.');
      },
      'remove-payment': () => {
        const selected = payment.value;
        enabledMethods = enabledMethods.filter(name => name !== selected);
        if (primary === selected) primary = enabledMethods[0];
        refreshPayment(primary);
        announce('payment', 'Meio de pagamento removido.', enabledMethods.length === 0);
      },
      invoice: button => {
        const row = button.closest('tr');
        row.querySelector('[data-invoice-state]').textContent = 'Paga';
        button.hidden = true;
        announce('invoices', 'Pagamento fictício de ' + row.dataset.invoice + ' registrado.', true);
      },
      'export-invoices': () => {
        const rows = invoices.map(row => [row.dataset.invoice, row.dataset.amount, row.querySelector('[data-invoice-state]').textContent].join(';'));
        downloadWidgetFile(doc, 'faturas-ficticias.csv', '\uFEFFFatura;Valor;Estado\r\n' + rows.join('\r\n'), 'text/csv;charset=utf-8');
      },
    },
  };
}

function notificationSettings({ find, all, field, announce }) {
  const topics = all('[data-notification-topic]');
  const labels = topics.map(node => node.textContent);
  const presets = {
    Tudo: [0, 0, 0, 0],
    Recomendado: [0, 1, 0, 1],
    Focado: [1, 1, 1, 2],
    Mínimo: [1, 2, 2, 2],
  };
  function applyPreset() {
    presets[field('preset').value]?.forEach((level, index) => {
      field('topic-' + index).selectedIndex = level;
    });
  }
  applyPreset();
  return {
    change(name) {
      if (name === 'preset') applyPreset();
      if (name.startsWith('topic-')) field('preset').value = 'Personalizado';
    },
    render() {
      const pause = field('pause').value;
      const digest = field('digest').value;
      field('digest-time').disabled = digest === 'Desligado';
      const quiet = [field('quiet-start').value, field('quiet-end').value];
      const summary = [
        pause === 'Sem pausa' ? pause : 'Pausa: ' + pause.toLowerCase(),
        digest === 'Desligado' ? 'Resumo desligado' : 'Resumo ' + digest.toLowerCase() + ' às ' + field('digest-time').value,
        quiet.every(Boolean) ? 'Silêncio das ' + quiet.join(' às ') : 'Sem horário de silêncio',
        field('weekend').checked ? 'Fim de semana em silêncio' : '',
        field('important').checked ? 'Mantém alertas importantes' : '',
        'Navegador: ' + field('browser-volume').value.toLowerCase(),
        'Celular: ' + field('mobile-volume').value.toLowerCase(),
      ].filter(Boolean);
      find('[data-notification-summary]').textContent = summary.join(' · ');
      topics.forEach((node, index) => {
        const level = field('topic-' + index).value;
        node.textContent = labels[index] + ' · ' + (pause === 'Sem pausa' ? level : 'Em pausa');
      });
      find('[data-user-action="test-notification"]').disabled = all('[data-user-item="device"]:not([hidden])').length === 0;
    },
    actions: {
      device: button => removeDemoItems([button.closest('li')], announce, 'devices', 'Dispositivo fictício removido.'),
      'test-notification': () => announce('devices', 'Prévia local: revisão do projeto Horizonte às 14h.'),
    },
  };
}

function personalSecuritySettings({ find, all, field, announce }, doc, signal) {
  const passwordForm = find('[data-demo-password]');
  const showPassword = find('[data-user-action="show-password"]');
  const factors = find('[data-user-action="personal-factor"]');
  const keys = new Map([[1, 'Chave de exemplo 1']]);
  const flagged = new Set();
  const recovery = new Set(['E-mail de reserva']);
  const sessions = () => all('[data-other-session]').map(item => item.closest('li')).filter(item => !item.hidden);
  let mainRecovery = 'E-mail de reserva';
  let keyIndex = 1;

  function renderKeys() {
    find('[data-passkey-list]').replaceChildren(...[...keys].map(([id, name]) => {
      const item = doc.createElement('li');
      const options = doc.createElement('details');
      options.className = 'nexus-dashboard-menu';
      const summary = doc.createElement('summary');
      summary.textContent = 'Opções de ' + name;
      const remove = doc.createElement('button');
      remove.type = 'button';
      remove.className = 'btn btn-outline-secondary';
      remove.dataset.userAction = 'remove-passkey';
      remove.dataset.value = id;
      remove.textContent = 'Remover ' + name;
      options.append(summary, remove);
      item.append(options);
      return item;
    }));
  }

  function render() {
    find('[data-recovery-summary]').textContent = 'Principal: ' + mainRecovery + ' · ' +
      [...recovery].filter(method => method !== mainRecovery).join(', ').replace(/^$/, 'Sem reserva adicional');
    const active = factors.getAttribute('aria-pressed') === 'true';
    const risk = [
      flagged.size ? flagged.size + (flagged.size === 1 ? ' sessão sinalizada' : ' sessões sinalizadas') : '',
      active ? '' : 'segundo fator desativado',
      keys.size ? '' : 'sem chave de exemplo',
    ].filter(Boolean);
    find('[data-personal-risk]').textContent = risk.length ? 'Atenção: ' + risk.join(' · ') + '.' : 'Nenhum item de atenção na demonstração.';
    find('[data-user-action="personal-sessions"]').disabled = !sessions().length;
  }

  function updatePasswordFields() {
    const shown = showPassword.getAttribute('aria-pressed') === 'true';
    for (const field of passwordForm.querySelectorAll('input')) field.type = shown ? 'text' : 'password';
  }
  showPassword.setAttribute('aria-pressed', 'false');
  passwordForm.addEventListener('submit', event => {
    event.preventDefault();
    const { current, next, repeat } = passwordForm.elements;
    if (current.value !== 'demo-atual') {
      announce('password', 'Use demo-atual como senha atual de teste.');
      current.focus();
    } else if (next.value.length < 8 || next.value === current.value) {
      announce('password', 'Informe uma nova senha fictícia diferente, com pelo menos oito caracteres.');
      next.focus();
    } else if (repeat.value !== next.value) {
      announce('password', 'As duas novas senhas precisam ser iguais.');
      repeat.focus();
    } else {
      passwordForm.reset();
      showPassword.setAttribute('aria-pressed', 'false');
      updatePasswordFields();
      announce('password', 'Alteração fictícia de senha concluída.');
    }
  }, { signal });
  renderKeys();
  return {
    render,
    confirmations: {
      'remove-passkey': 'Remover esta chave fictícia?',
      'personal-session': 'Encerrar esta sessão fictícia?',
      'personal-sessions': 'Encerrar as outras sessões?',
    },
    actions: {
      'show-password': () => {
        showPassword.setAttribute('aria-pressed', String(showPassword.getAttribute('aria-pressed') === 'false'));
        updatePasswordFields();
      },
      'personal-factor': () => {
        const active = factors.getAttribute('aria-pressed') === 'false';
        factors.setAttribute('aria-pressed', String(active));
        announce('factor', active ? 'Segundo fator configurado na demonstração.' : 'Segundo fator desativado no exemplo.');
      },
      'add-passkey': () => {
        keys.set(++keyIndex, 'Chave de exemplo ' + keyIndex);
        renderKeys();
        announce('keys', 'Chave fictícia adicionada.');
      },
      'remove-passkey': button => {
        keys.delete(Number(button.dataset.value));
        renderKeys();
        announce('keys', 'Chave fictícia removida.', true);
      },
      'set-recovery': () => {
        mainRecovery = field('recovery').value;
        recovery.add(mainRecovery);
        announce('recovery', 'Método fictício principal atualizado.');
      },
      'add-recovery': () => {
        const method = field('recovery').value;
        if (recovery.has(method)) {
          announce('recovery', 'Esse método já está cadastrado.');
          return;
        }
        recovery.add(method);
        announce('recovery', 'Método de reserva adicionado.');
      },
      'personal-session': button => removeDemoItems([button.closest('li')], announce, 'sessions', 'Sessão fictícia encerrada.'),
      'personal-sessions': () => removeDemoItems(sessions(), announce, 'sessions', 'Outras sessões encerradas. A sessão atual foi mantida.'),
      'flag-session': button => {
        flagged.add(button.dataset.value);
        button.disabled = true;
        announce('sessions', button.dataset.value + ' sinalizado para revisão.', true);
      },
    },
  };
}

function personalNotificationSettings({ find, all, field, announce }, doc, signal) {
  const channels = ['Aplicativo', 'E-mail', 'Push', 'Desktop'];
  const profiles = {
    Tudo: ['critical', 'mentions', 'updates'],
    Recomendado: ['critical', 'mentions', 'updates'],
    'Menções e mensagens': ['mentions'],
    Mínimo: ['critical'],
  };
  const messages = [
    ['critical', 'Equipe Aurora', 'Prazo de aprovação termina às 15h.'],
    ['mentions', 'Chat de produto', 'Bia mencionou você na conversa do projeto.'],
    ['updates', 'Projeto Horizonte', 'O resumo semanal foi publicado.'],
  ];
  const storedFields = all('[data-user-setting]').filter(control => control.dataset.userSetting !== 'mute-search');
  const mutes = new Map([['Projeto Horizonte', 'Um dia']]);
  const mutedList = find('[data-focus-mutes]');
  const preview = find('[data-focus-preview]');
  const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
  let context;
  let oscillator;

  function snapshot() {
    return {
      fields: storedFields.map(control => control.type === 'checkbox' ? control.checked : control.value),
      mutes: new Map(mutes),
    };
  }
  let saved = snapshot();

  function allowedChannels(event) {
    if (!profiles[field('event-profile').value].includes(event)) return [];
    return channels.filter((_, index) => {
      if (!field('channel-' + index).checked) return false;
      const rule = field('channel-rule-' + index).value;
      if (rule === 'Nenhum') return false;
      if (rule === 'Somente importantes') return event === 'critical';
      return field('event-profile').value !== 'Recomendado' || event !== 'updates' || index < 2;
    });
  }
  function renderMutes() {
    const query = normalize(field('mute-search').value);
    mutedList.replaceChildren(...[...mutes].filter(([name]) => normalize(name).includes(query)).map(([name, duration]) => {
      const item = doc.createElement('li');
      const title = doc.createElement('p');
      title.textContent = name + ' · ' + duration;
      const button = doc.createElement('button');
      button.type = 'button';
      button.className = 'btn btn-outline-secondary';
      button.dataset.userAction = 'unmute';
      button.dataset.value = name;
      button.textContent = 'Remover silêncio de ' + name;
      item.append(title, button);
      return item;
    }));
  }
  function render() {
    const pause = field('pause').value;
    const digest = field('digest').value;
    const days = [field('focus-weekdays').checked ? 'dias úteis' : '', field('focus-weekend').checked ? 'fim de semana' : ''].filter(Boolean);
    field('digest-time').disabled = digest === 'Desligado';
    find('[data-focus-summary]').textContent = [
      pause === 'Sem pausa' ? pause : 'Pausa: ' + pause.toLowerCase(),
      digest === 'Desligado' ? 'Resumo desligado' : 'Resumo ' + digest.toLowerCase() + ' às ' + field('digest-time').value,
      days.length ? 'Foco em ' + days.join(' e ') + ', das ' + field('focus-start').value + ' às ' + field('focus-end').value : 'Agenda de foco desligada',
      field('focus-clients').checked ? 'Menções de clientes permitidas durante o foco' : 'Menções de clientes seguem o horário de foco',
    ].join(' · ');
    const items = [];
    if (pause === 'Sem pausa') for (const [kind, target, message] of messages) {
      if (mutes.has(target)) continue;
      const enabled = allowedChannels(kind);
      if (!enabled.length) continue;
      const item = doc.createElement('li');
      item.textContent = (field('badges').checked ? 'Novo · ' : '') + message + ' · ' + enabled.join(', ');
      items.push(item);
    }
    preview.replaceChildren(...items);
    if (!items.length) {
      const empty = doc.createElement('li');
      empty.textContent = 'Nenhuma notificação para as regras atuais.';
      preview.append(empty);
    }
    renderMutes();
  }

  async function playSample() {
    const sound = field('sound').value;
    if (sound === 'Sem som') {
      announce('sound', 'A configuração atual está sem som.');
      return;
    }
    const samples = { Toque: [620, .24, 'sine'], Estalo: [950, .09, 'triangle'], 'Batida suave': [235, .3, 'sine'] };
    try {
      context ??= new doc.defaultView.AudioContext();
      await context.resume();
      if (signal.aborted) return;
      oscillator?.stop();
      const [frequency, duration, type] = samples[sound];
      const tone = context.createOscillator();
      const volume = context.createGain();
      const now = context.currentTime;
      tone.type = type;
      tone.frequency.value = frequency;
      volume.gain.setValueAtTime(.12, now);
      volume.gain.exponentialRampToValueAtTime(.001, now + duration);
      tone.connect(volume).connect(context.destination);
      tone.addEventListener('ended', () => {
        tone.disconnect();
        volume.disconnect();
        if (oscillator === tone) oscillator = undefined;
      }, { once: true });
      tone.start(now);
      tone.stop(now + duration);
      oscillator = tone;
      announce('sound', 'Amostra reproduzida: ' + sound + '.');
    } catch {
      if (!signal.aborted) announce('sound', 'Reprodução de amostra indisponível neste navegador.');
    }
  }
  signal.addEventListener('abort', () => {
    if (context && context.state !== 'closed') void context.close().catch(() => {});
  }, { once: true });

  return {
    render,
    save() { saved = snapshot(); },
    actions: {
      'personal-test': () => {
        const active = channels.filter((_, index) => field('channel-' + index).checked);
        announce('test', active.length ? 'Teste fictício preparado para ' + active.join(', ') + '.' : 'Ative um canal para simular o envio.');
      },
      mute: () => {
        const name = field('mute-target').value;
        mutes.set(name, field('mute-duration').value);
        field('mute-search').value = '';
        announce('mutes', name + ' silenciado na demonstração.');
      },
      unmute: button => {
        mutes.delete(button.dataset.value);
        announce('mutes', 'Silêncio removido de ' + button.dataset.value + '.', true);
      },
      'play-sound': () => { void playSample(); },
      'discard-notifications': () => {
        storedFields.forEach((control, index) => {
          if (control.type === 'checkbox') control.checked = saved.fields[index];
          else control.value = saved.fields[index];
        });
        mutes.clear();
        for (const [name, duration] of saved.mutes) mutes.set(name, duration);
        field('mute-search').value = '';
        announce('mutes', '');
        announce('save', 'Últimas preferências salvas restauradas.');
      },
    },
  };
}

function bindDialogDecision(dialog, signal, onDecision) {
  dialog.addEventListener('submit', event => {
    event.preventDefault();
    const result = event.submitter?.value ?? 'cancel';
    dialog.close(result);
    onDecision(result);
  }, { signal });
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    dialog.close('cancel');
    onDecision('cancel');
  }, { signal });
}

function mountUserSettings(root, signal) {
  const form = root.querySelector('[data-user-settings]');
  if (!form) return;
  const kind = form.dataset.userSettings;
  const controls = userSettingsControls(root);
  const { find, all, announce } = controls;
  const doc = root.ownerDocument;
  const settings = {
    security: securitySettings,
    billing: billingSettings,
    notifications: notificationSettings,
    'personal-security': personalSecuritySettings,
    'personal-billing': billingSettings,
    'personal-notifications': personalNotificationSettings,
  }[kind](controls, doc, signal);
  const dialog = find('#nexus-user-confirm')?.closest('dialog');
  const confirmations = {
    session: 'Encerrar esta sessão?',
    sessions: 'Encerrar todas as sessões?',
    'reset-factor': 'Redefinir o segundo fator?',
    invoice: 'Registrar pagamento fictício?',
    device: 'Remover este dispositivo?',
    ...settings.confirmations,
  };
  const feedbackOnly = new Set(['recover', 'generate', 'export-invoices', 'test-notification', 'show-password',
    'billing-support', 'personal-test', 'play-sound', 'discard-notifications']);
  let trigger;
  function dispatch(button) {
    settings.actions[button.dataset.userAction](button);
    settings.render();
    if (!feedbackOnly.has(button.dataset.userAction)) {
      announce('save', 'Alterações nesta demonstração.');
    }
  }
  root.addEventListener('input', event => {
    const name = event.target.dataset.userSetting;
    if (!name) return;
    settings.change?.(name);
    settings.render();
    if (!['invoice-filter', 'mute-search'].includes(name)) announce('save', 'Alterações nesta demonstração.');
  }, { signal });
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-user-action]');
    if (!button) return;
    const title = confirmations[button.dataset.userAction];
    if (title) {
      trigger = button;
      find('#nexus-user-confirm').textContent = title;
      dialog.showModal();
    } else {
      dispatch(button);
    }
  }, { signal });
  if (dialog) bindDialogDecision(dialog, signal, result => {
    const button = trigger;
    trigger = undefined;
    button.focus();
    if (result === 'confirm') dispatch(button);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const invalid = all('[data-user-setting]').find(field => !field.validity.valid);
    if (invalid) {
      invalid.reportValidity();
      return;
    }
    settings.save?.();
    announce('save', 'Configuração salva nesta demonstração.');
  }, { signal });
  if (find('[data-account-return]')) linkToMemberList(root);
  settings.render();
}

function mountCommunityDirectory(scope, signal) {
  const search = scope.querySelector('[data-community-search]');
  const filter = scope.querySelector('[data-community-filter]');
  const items = [...scope.querySelectorAll('[data-community-item]')];
  const status = scope.querySelector('[data-community-status="results"]');
  const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();

  function render() {
    const query = normalize(search.value);
    const all = filter.selectedIndex === 0;
    let count = 0;
    for (const item of items) {
      item.hidden = !(normalize(item.dataset.find).includes(query) && (all || filter.value === item.dataset.category));
      if (!item.hidden) count++;
    }
    status.textContent = count ? count + (count === 1 ? ' resultado.' : ' resultados.') : 'Nenhum resultado para esta busca.';
  }
  search.addEventListener('input', render, { signal });
  filter.addEventListener('change', render, { signal });
  render();
}

function communityAnnounce(root, name, message, focus = false) {
  const status = root.querySelector('[data-community-status="' + name + '"]');
  status.textContent = message;
  if (focus) {
    status.tabIndex = -1;
    status.focus();
  }
}

function mountCommunityConnections(root, signal) {
  const summary = root.querySelector('[data-community-summary]');
  if (!summary) return;
  const doc = root.ownerDocument;
  const integrations = new Map([...root.querySelectorAll('[data-integration]')].map(row => [row.dataset.integration, row]));
  const catalog = [...root.querySelectorAll('[data-community-action="connect-app"]')];
  const dialog = root.querySelector('#community-confirm-title').closest('dialog');
  const history = root.querySelector('[data-community-history]');
  const key = root.querySelector('#community-key');
  const identity = root.querySelector('[data-identity-state]');
  const announce = (...args) => communityAnnounce(root, ...args);
  let keyNumber = 0;
  let opener;
  let identityConnected = true;

  function record(message) {
    const item = doc.createElement('li');
    item.textContent = message;
    history.prepend(item);
    if (history.children.length > 6) history.lastElementChild.remove();
    if (root.querySelector('[data-community-status="save"]')) announce('save', 'Alterações nesta demonstração.');
  }

  function render() {
    let connected = 0;
    let pending = 0;
    for (const row of integrations.values()) {
      const { state, name } = row.dataset;
      row.hidden = state === 'Disponível';
      if (!row.hidden) connected++;
      if (state === 'Reconexão pendente') pending++;
      row.querySelector('[data-integration-state]').textContent = state;
      const pause = row.querySelector('[data-community-action="pause-app"]');
      pause.textContent = (state === 'Pausado' ? 'Ativar ' : 'Pausar ') + name;
      pause.disabled = state === 'Reconexão pendente';
      row.querySelector('[data-community-action="reconnect"]').hidden = state !== 'Reconexão pendente';
      const sync = row.querySelector('[data-community-action="sync"]');
      if (sync) sync.disabled = state !== 'Ativo';
    }
    for (const button of catalog) {
      const { state, name } = integrations.get(button.dataset.id).dataset;
      button.textContent = state === 'Disponível' ? 'Conectar ' + name : name + ' conectado';
      button.setAttribute('aria-disabled', String(state !== 'Disponível'));
    }
    const reconnectAll = root.querySelector('[data-community-action="reconnect-all"]');
    if (reconnectAll) reconnectAll.disabled = !pending;
    summary.textContent = connected + (connected === 1 ? ' aplicativo conectado' : ' aplicativos conectados') +
      ' · ' + pending + (pending === 1 ? ' reconexão pendente.' : ' reconexões pendentes.');
  }

  function updateApp(button, state, message, region, focus = false) {
    const row = integrations.get(button.dataset.id);
    row.dataset.state = state;
    record(message);
    render();
    const menu = button.closest('details');
    if (menu) {
      menu.open = false;
      if (!row.hidden) menu.querySelector('summary').focus();
    }
    announce(region, message, focus);
  }

  const actions = {
    identity(button) {
      identityConnected = !identityConnected;
      identity.textContent = identityConnected ? 'Conectada' : 'Desconectada';
      button.textContent = (identityConnected ? 'Desconectar' : 'Conectar') + ' conta do estúdio';
      const message = 'Conta do estúdio ' + identity.textContent.toLowerCase() + ' na demonstração.';
      record(message);
      announce('identity', message);
    },
    'pause-app'(button) {
      const { name, state } = integrations.get(button.dataset.id).dataset;
      const next = state === 'Pausado' ? 'Ativo' : 'Pausado';
      updateApp(button, next, name + (next === 'Ativo' ? ' ativado.' : ' pausado.'), 'apps');
    },
    reconnect(button) {
      const { name } = integrations.get(button.dataset.id).dataset;
      updateApp(button, 'Ativo', name + ' reconectado.', 'apps');
    },
    'reconnect-all'() {
      let count = 0;
      for (const row of integrations.values()) if (row.dataset.state === 'Reconexão pendente') {
        row.dataset.state = 'Ativo';
        count++;
      }
      const message = count + (count === 1 ? ' integração reconectada.' : ' integrações reconectadas.');
      record(message);
      render();
      announce('apps', message, true);
    },
    'configure-sync'(button) {
      const row = integrations.get(button.dataset.id);
      row.dataset.syncTopics = [...row.querySelectorAll('[data-sync-topic]:checked')].map(field => field.value).join(', ');
      updateApp(button, row.dataset.state, 'Sincronização configurada para ' + row.dataset.name + '.', 'apps');
    },
    sync(button) {
      const row = integrations.get(button.dataset.id);
      const topics = row.dataset.syncTopics ?? 'Novidades, Atividade';
      if (!topics) {
        announce('apps', 'Escolha algum conteúdo para sincronizar.');
        return;
      }
      updateApp(button, row.dataset.state, row.dataset.name + ' sincronizado: ' + topics + '.', 'apps');
    },
    'connect-app'(button) {
      const { name } = integrations.get(button.dataset.id).dataset;
      updateApp(button, 'Ativo', name + ' conectado na demonstração.', 'catalog');
    },
    'create-key'() {
      key.querySelector('[data-demo-key]').textContent = 'EXEMPLO-' + String(++keyNumber).padStart(2, '0');
      key.hidden = false;
      root.querySelector('[data-community-action="create-key"]').setAttribute('aria-disabled', 'true');
      record('Identificador de exemplo criado.');
      announce('key', 'Identificador de exemplo criado.');
    },
    save() { announce('save', 'Integrações salvas nesta demonstração.'); },
  };
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-community-action]');
    if (!button || button.getAttribute('aria-disabled') === 'true') return;
    const action = button.dataset.communityAction;
    if (['disconnect-app', 'revoke-key', 'revoke-third-party'].includes(action)) {
      opener = button;
      const titles = { 'revoke-key': 'Revogar o identificador de exemplo?',
        'revoke-third-party': 'Revogar acesso de ' + button.dataset.id + '?' };
      dialog.querySelector('h3').textContent = titles[action] ?? 'Desconectar ' + integrations.get(button.dataset.id).dataset.name + '?';
      dialog.showModal();
      return;
    }
    actions[action]?.(button);
  }, { signal });
  bindDialogDecision(dialog, signal, result => {
    const button = opener;
    opener = undefined;
    if (result !== 'confirm') {
      button.focus();
      return;
    }
    if (button.dataset.communityAction === 'disconnect-app') {
      const name = integrations.get(button.dataset.id).dataset.name;
      updateApp(button, 'Disponível', name + ' desconectado.', 'apps', true);
    } else if (button.dataset.communityAction === 'revoke-third-party') {
      removeDemoItems([button.closest('li')], announce, 'third-party', 'Acesso fictício de ' + button.dataset.id + ' revogado.');
      record('Acesso de ' + button.dataset.id + ' revogado.');
    } else {
      key.hidden = true;
      const create = root.querySelector('[data-community-action="create-key"]');
      create.removeAttribute('aria-disabled');
      create.focus();
      record('Identificador de exemplo revogado.');
      announce('key', 'Identificador de exemplo revogado.');
    }
  });
  if (root.querySelector('[data-account-return]')) linkToMemberList(root);
  render();
}

function mountCommunityProfile(root, signal) {
  const follow = root.querySelector('[data-community-action="follow"]');
  if (!follow) return;
  const doc = root.ownerDocument;
  follow.addEventListener('click', () => {
    const following = follow.getAttribute('aria-pressed') === 'false';
    follow.setAttribute('aria-pressed', String(following));
    communityAnnounce(root, 'follow', following ? 'Você está seguindo Lia Nunes.' : 'Você deixou de seguir Lia Nunes.');
  }, { signal });

  const fallback = root.querySelector('[data-community-copy]');
  if (fallback) {
    let request = 0;
    for (const button of root.querySelectorAll('[data-community-action="copy"]')) button.addEventListener('click', async () => {
      const current = ++request;
      const value = button.dataset.id === 'profile' ? button.dataset.profileUrl : button.dataset.id;
      const show = (copied) => {
        if (signal.aborted || current !== request) return;
        fallback.hidden = copied;
        if (!copied) {
          const input = fallback.querySelector('input');
          input.value = value;
          input.focus();
          input.select();
        }
        communityAnnounce(root, 'copy', copied ? 'Texto copiado.' : 'Texto selecionado para cópia manual.');
      };
      try {
        await doc.defaultView.navigator.clipboard.writeText(value);
        show(true);
      } catch {
        show(false);
      }
    }, { signal });
  }

  const membership = new Map();
  for (const button of root.querySelectorAll('[data-community-action="join"]')) {
    const key = button.dataset.id;
    if (!membership.has(key)) membership.set(key, []);
    membership.get(key).push(button);
  }
  for (const group of membership.values()) for (const button of group) button.addEventListener('click', () => {
    const joined = button.dataset.joined === 'false';
    const name = button.dataset.teamName;
    for (const control of group) {
      control.dataset.joined = String(joined);
      control.textContent = (joined ? 'Sair de ' : 'Participar de ') + name;
    }
    const scope = button.closest('.nexus-widgets');
    communityAnnounce(scope, scope.querySelector('[data-community-directory]') ? 'teams' : 'suggestions',
      joined ? 'Você entrou em ' + name + ' na demonstração.' : 'Você saiu de ' + name + ' na demonstração.');
  }, { signal });
}

function mountPersonalDirectory(root, signal) {
  const directory = root.querySelector('[data-personal-directory]');
  if (!directory) return;
  const projects = directory.dataset.personalDirectory === 'projects';
  const cards = [...root.querySelectorAll('[data-personal-card]')];
  const anchor = root.querySelector('[data-personal-end]').closest('section');
  const controls = [...directory.querySelectorAll('[data-personal-filter]')];
  const sort = directory.querySelector('[data-personal-sort]');
  const search = directory.querySelector('[data-personal-search]');
  const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
  const collator = new Intl.Collator('pt-BR', { sensitivity: 'base' });
  const comparisons = projects
    ? [(a, b) => b.date.localeCompare(a.date), (a, b) => collator.compare(a.name, b.name)]
    : [(a, b) => Number(b.common) - Number(a.common), (a, b) => Number(b.recent) - Number(a.recent)];

  function render() {
    const query = normalize(search?.value ?? '');
    const ordered = [...cards].sort((a, b) => comparisons[sort.selectedIndex](a.dataset, b.dataset));
    let visible = 0;
    for (const card of ordered) {
      const section = card.closest('section');
      const matches = (!query || normalize(card.dataset.find).includes(query)) &&
        controls.every(control => control.selectedIndex === 0 || card.dataset[control.dataset.personalFilter] === control.value);
      section.hidden = !matches;
      if (matches) visible++;
      anchor.before(section);
    }
    directory.querySelector('[data-personal-status="results"]').textContent = visible
      ? visible + (visible === 1 ? ' resultado.' : ' resultados.')
      : 'Nenhum resultado para esses filtros.';
  }
  directory.addEventListener('input', render, { signal });
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-personal-follow], [data-personal-suggest]');
    if (!button) return;
    const active = button.getAttribute('aria-pressed') === 'false';
    button.setAttribute('aria-pressed', String(active));
    const scope = button.closest('.nexus-widgets');
    const status = scope.querySelector('[data-personal-status]');
    if (button.hasAttribute('data-personal-follow')) {
      status.textContent = (active ? 'Você está seguindo ' : 'Você deixou de seguir ') + button.dataset.personalFollow + '.';
    } else {
      status.textContent = (active ? 'Conexão fictícia criada com ' : 'Conexão fictícia removida com ') + button.dataset.personalSuggest + '.';
    }
  }, { signal });
  render();
}

function mountPersonalAccount(root, signal) {
  const form = root.querySelector('#personal-profile-form');
  if (!form) return;
  const doc = root.ownerDocument;
  const browser = doc.defaultView;
  const find = selector => root.querySelector(selector);
  const formFields = [...form.elements].filter(field => field.name);
  const field = name => form.elements.namedItem(name);
  const announce = (region, message) => { find('[data-personal-status="' + region + '"]').textContent = message; };
  const skills = find('[data-personal-skills]');
  const skillForm = find('[data-personal-skill-form]');
  const skillInput = skillForm.elements.namedItem('skill');
  const photo = find('[data-personal-preview-photo]');
  const cover = find('[data-personal-preview-cover]');
  const initials = find('[data-personal-initials]');
  const dialog = find('#personal-delete-title').closest('dialog');
  const request = { photo: 0, cover: 0 };
  let image = { photo: '', cover: '' };
  let items = [{ name: 'Pesquisa com usuários', primary: true }, { name: 'Design de interação', primary: false }];
  let deleted = false;
  let opener;

  function snapshot() {
    return {
      values: Object.fromEntries(formFields.map(control => [control.name, control.type === 'checkbox' ? control.checked : control.value])),
      skills: items.map(item => ({ ...item })),
      image: { ...image },
    };
  }
  let saved = snapshot();

  function renderImage(node, value) {
    node.hidden = !value;
    if (value) node.src = value;
    else node.removeAttribute('src');
  }
  function renderPreview() {
    const name = field('publicName').value.trim() || field('name').value.trim();
    find('[data-personal-name]').textContent = deleted ? 'Conta fictícia excluída' : name || 'Sem nome';
    find('[data-personal-role]').textContent = field('showRole').checked ? field('role').value.trim() : '';
    const phone = find('[data-personal-preview-phone]');
    phone.textContent = field('showPhone').checked ? field('phone').value.trim() : '';
    phone.hidden = !phone.textContent;
    initials.textContent = recordInitials(name, '—');
    initials.hidden = Boolean(image.photo);
    renderImage(photo, image.photo);
    renderImage(cover, image.cover);
    const steps = [name, field('email').value.trim(), field('about').value.trim(), image.photo, items.some(item => item.primary)];
    const complete = 20 * steps.filter(Boolean).length;
    find('[data-personal-progress]').value = complete;
    find('[data-personal-progress-text]').textContent = complete + '% de completude · ' + items.filter(item => item.primary).length + ' competências principais';
  }
  function renderSkills() {
    skills.replaceChildren(...items.map((item, index) => {
      const row = doc.createElement('li');
      const label = doc.createElement('label');
      const check = doc.createElement('input');
      check.type = 'checkbox';
      check.className = 'form-check-input';
      check.dataset.primarySkill = index;
      check.checked = item.primary;
      label.append(check, ' Marcar ' + item.name + ' como principal');
      const remove = doc.createElement('button');
      remove.type = 'button';
      remove.className = 'btn btn-outline-secondary ms-2';
      remove.dataset.removeSkill = index;
      remove.textContent = 'Remover ' + item.name;
      row.append(label, ' ', remove);
      return row;
    }));
  }
  function render() {
    renderSkills();
    renderPreview();
  }
  function dirty() {
    announce('form', 'Alterações não salvas.');
  }
  function restore() {
    request.photo++;
    request.cover++;
    for (const control of formFields) {
      if (control.type === 'checkbox') control.checked = saved.values[control.name];
      else control.value = saved.values[control.name];
      control.setCustomValidity('');
    }
    items = saved.skills.map(item => ({ ...item }));
    image = { ...saved.image };
    for (const control of root.querySelectorAll('[data-personal-image]')) control.value = '';
    announce('media', '');
    announce('skills', '');
    render();
  }
  async function loadMedia(control) {
    const key = control.dataset.personalImage;
    const version = ++request[key];
    const [file] = control.files;
    control.value = '';
    if (!file) return;
    if (!canPreviewPersonalImage(file)) {
      announce('media', 'Escolha um PNG, JPEG ou WebP de até 2 MB.');
      return;
    }
    try {
      const value = await readPersonalImage(file, browser);
      if (signal.aborted || version !== request[key]) return;
      image[key] = value;
      renderPreview();
      announce('media', 'Prévia da ' + (key === 'photo' ? 'foto' : 'capa') + ' atualizada.');
      dirty();
    } catch {
      if (!signal.aborted && version === request[key]) announce('media', 'O arquivo escolhido não pôde ser exibido.');
    }
  }

  root.addEventListener('input', event => {
    if (event.target.form !== form) return;
    event.target.setCustomValidity('');
    renderPreview();
    dirty();
  }, { signal });
  root.addEventListener('change', event => {
    const control = event.target;
    if (control.hasAttribute('data-personal-image')) void loadMedia(control);
    if (control.hasAttribute('data-primary-skill')) {
      items[Number(control.dataset.primarySkill)].primary = control.checked;
      renderPreview();
      dirty();
    }
  }, { signal });
  skillForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = skillInput.value.trim();
    if (!name || items.some(item => item.name.localeCompare(name, 'pt-BR', { sensitivity: 'base' }) === 0)) {
      announce('skills', name ? 'Esta competência já foi adicionada.' : 'Informe uma competência.');
      skillInput.focus();
      return;
    }
    items.push({ name, primary: false });
    skillForm.reset();
    render();
    announce('skills', 'Competência adicionada.');
    dirty();
    skillInput.focus();
  }, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!field('name').value.trim()) {
      field('name').setCustomValidity('Informe o nome completo.');
      field('name').reportValidity();
      return;
    }
    saved = snapshot();
    announce('form', 'Conta salva nesta demonstração.');
  }, { signal });

  const actions = {
    discard() {
      restore();
      announce('form', 'Última versão salva restaurada.');
    },
    export() {
      const profile = snapshot();
      downloadWidgetFile(doc, 'minha-conta-ficticia.json', JSON.stringify({ ...profile.values, competencias: profile.skills }, null, 2), 'application/json');
      announce('delete', 'Exportação fictícia gerada.');
    },
    delete(button) {
      opener = button;
      dialog.returnValue = '';
      dialog.showModal();
    },
  };
  root.addEventListener('click', event => {
    const remove = event.target.closest('[data-remove-skill]');
    if (remove) {
      items.splice(Number(remove.dataset.removeSkill), 1);
      render();
      announce('skills', 'Competência removida.');
      dirty();
      skillInput.focus();
    }
    const button = event.target.closest('[data-personal-action]');
    if (button) actions[button.dataset.personalAction](button);
  }, { signal });
  dialog.addEventListener('close', () => {
    if (dialog.returnValue !== 'confirm') {
      opener?.focus();
      return;
    }
    deleted = true;
    saved = { values: Object.fromEntries(formFields.map(control => [control.name, control.type === 'checkbox' ? false : ''])), skills: [], image: { photo: '', cover: '' } };
    restore();
    for (const control of root.querySelectorAll('[form="personal-profile-form"], #personal-profile-form button, [data-personal-skill-form] input, [data-personal-skill-form] button, [data-personal-image], [data-personal-action]')) {
      control.disabled = true;
    }
    announce('form', '');
    announce('delete', 'Conta fictícia excluída.');
    const message = find('[data-personal-status="delete"]');
    message.tabIndex = -1;
    message.focus();
  }, { signal });
  render();
}

function canPreviewPersonalImage(file) {
  return ['image/png', 'image/jpeg', 'image/webp'].includes(file.type) && file.size <= 2 * 1024 * 1024;
}

async function readPersonalImage(file, browser) {
  const reader = new browser.FileReader();
  const value = await new Promise((resolve, reject) => {
    reader.addEventListener('load', () => resolve(reader.result), { once: true });
    reader.addEventListener('error', () => reject(reader.error), { once: true });
    reader.readAsDataURL(file);
  });
  const preview = new browser.Image();
  preview.src = value;
  await preview.decode();
  return value;
}

function mountGuidedPersonalProfile(root, signal) {
  const valueNodes = [...root.querySelectorAll('[data-guided-text]')];
  if (!valueNodes.length) return;
  const form = root.querySelector('[data-nexus-wizard]');
  const announce = name => root.querySelector('[data-personal-flow-status="' + name + '"]');
  const doc = root.ownerDocument;
  const initials = root.querySelector('[data-guided-initials]');
  const request = { photo: 0, cover: 0 };

  function render() {
    for (const node of valueNodes) {
      node.textContent = form.elements.namedItem(node.dataset.guidedText).value.trim() || 'Não preenchido';
    }
    initials.textContent = recordInitials(form.elements.namedItem('profileName').value.trim(), '—');
  }

  function validate() {
    for (const name of ['profileName', 'skill']) {
      const field = form.elements.namedItem(name);
      field.setCustomValidity(field.value && !field.value.trim() ? 'Preencha este campo.' : '');
    }
  }
  form.addEventListener('input', () => {
    validate();
    render();
    announce('profile').textContent = '';
  }, { signal });
  form.addEventListener('submit', validate, { capture: true, signal });
  form.addEventListener('change', async event => {
    const field = event.target;
    const type = field.dataset.guidedImage;
    if (!type) return;
    const [file] = field.files;
    field.value = '';
    if (!file) return;
    const revision = ++request[type];
    if (!canPreviewPersonalImage(file)) {
      announce('media').textContent = 'Escolha um PNG, JPEG ou WebP de até 2 MB.';
      return;
    }
    try {
      const value = await readPersonalImage(file, doc.defaultView);
      if (signal.aborted || revision !== request[type]) return;
      const preview = root.querySelector('[data-guided-preview-' + type + ']');
      preview.src = value;
      preview.hidden = false;
      if (type === 'photo') initials.hidden = true;
      announce('media').textContent = 'Prévia da ' + (type === 'photo' ? 'foto' : 'capa') + ' atualizada.';
    } catch {
      if (!signal.aborted && revision === request[type]) announce('media').textContent = 'O arquivo escolhido não pôde ser exibido.';
    }
  }, { signal });
  form.addEventListener('nexus:wizard-complete', () => {
    announce('profile').textContent = 'Perfil salvo nesta demonstração.';
  }, { signal });
  render();
}

function mountGuidedPassword(root, signal) {
  const generate = root.querySelector('[data-guided-generate]');
  if (!generate) return;
  const form = generate.closest('form');
  const showButtons = [...form.querySelectorAll('[data-guided-show]')];
  const { account, sessions } = form.elements;
  const [current, next, repeat] = ['current', 'next', 'repeat'].map(name => form.elements.namedItem('guided-password-' + name));
  const result = root.querySelector('[data-personal-flow-status="password"]');

  function validate() {
    account.setCustomValidity(account.value !== 'lia@example.invalid' && account.value ? 'Use a conta de teste lia@example.invalid.' : '');
    current.setCustomValidity(current.value !== 'demo-atual' && current.value ? 'Use demo-atual como senha atual de teste.' : '');
    next.setCustomValidity(next.value && (next.value.length < 8 || next.value === current.value) ?
      'Use pelo menos oito caracteres e escolha um valor diferente da senha atual de teste.' : '');
    repeat.setCustomValidity(repeat.value && repeat.value !== next.value ? 'As novas senhas precisam ser iguais.' : '');
  }
  function toggleVisibility(visible) {
    for (const button of showButtons) button.setAttribute('aria-pressed', String(visible));
    for (const field of [current, next, repeat]) field.type = visible ? 'text' : 'password';
  }

  form.addEventListener('input', () => {
    validate();
    result.textContent = '';
  }, { signal });
  form.addEventListener('submit', validate, { capture: true, signal });
  generate.addEventListener('click', () => {
    next.value = 'Exemplo-Nexus-2026';
    validate();
    next.focus();
    result.textContent = 'Senha fictícia preenchida: Exemplo-Nexus-2026.';
  }, { signal });
  for (const button of showButtons) {
    button.addEventListener('click', () => toggleVisibility(button.getAttribute('aria-pressed') === 'false'), { signal });
  }
  form.addEventListener('nexus:wizard-complete', () => {
    const endSessions = sessions.checked;
    form.reset();
    validate();
    toggleVisibility(false);
    queueMicrotask(() => {
      if (!signal.aborted) form.querySelector('[data-step-heading]').focus();
    });
    result.textContent = 'Senha fictícia atualizada.' + (endSessions ? ' Encerramento de outras sessões simulado.' : '');
  }, { signal });
}

function normalizeDemoSearch(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
}

function mountBlogReading(root, signal) {
  const article = root.querySelector('[data-blog-article]');
  const filter = root.querySelector('[data-blog-filter]');
  if (!article && !filter) return;
  const doc = root.ownerDocument;
  const browser = doc.defaultView;
  const url = new URL(doc.location.href);
  const status = (name, scope = root) => scope.querySelector('[data-blog-status="' + name + '"]');
  const bookmarks = [...root.querySelectorAll('[data-blog-action="save"]')];
  const storageKey = 'nexus-ui-article-bookmarks';
  let saved = new Set();
  try {
    const data = JSON.parse(browser.sessionStorage.getItem(storageKey) || '[]');
    if (Array.isArray(data)) saved = new Set(data.filter(id => typeof id === 'string'));
  } catch {
    // Bookmarks remain usable in memory when storage is unavailable.
  }

  rewriteDownloadLinks(root, 'data-blog-download');

  let articleId;
  if (article) {
    const templates = [...article.querySelectorAll('[data-blog-post]')];
    const selected = templates.find(template => template.dataset.blogPost === url.searchParams.get('artigo')) ?? templates[0];
    articleId = selected.dataset.blogPost;
    article.querySelector('[data-blog-content]').replaceChildren(selected.content.cloneNode(true));
    const title = article.querySelector('[data-blog-title]').textContent;
    const bookmark = article.querySelector('[data-blog-action="save"]');
    bookmark.dataset.value = articleId;
    bookmark.setAttribute('aria-label', 'Salvar para depois: ' + title);
    root.querySelector('[data-blog-author]').textContent = selected.dataset.author;
    root.querySelector('[data-blog-role]').textContent = selected.dataset.role;
    root.querySelector('[data-blog-project]').textContent = selected.dataset.project;
    for (const item of root.querySelectorAll('[data-blog-related]')) item.hidden = item.dataset.blogRelated === articleId;

    const form = root.querySelector('[data-blog-comment-form]');
    form.addEventListener('submit', event => {
      event.preventDefault();
      const input = form.elements.namedItem('comment');
      const comment = input.value.trim();
      if (!comment) {
        status('comments').textContent = 'Escreva um comentário para a demonstração.';
        input.focus();
        return;
      }
      const item = doc.createElement('li');
      const label = doc.createElement('strong');
      const message = doc.createElement('p');
      label.textContent = 'Você';
      message.textContent = comment;
      message.className = 'mb-0';
      item.append(label, message);
      root.querySelector('[data-blog-comments]').append(item);
      form.reset();
      input.focus();
      status('comments').textContent = 'Comentário publicado nesta demonstração.';
    }, { signal });
    root.addEventListener('click', event => {
      const anchor = event.target.closest('[data-blog-section]');
      if (!anchor) return;
      const heading = doc.getElementById(anchor.hash.slice(1));
      heading?.focus({ preventScroll: true });
    }, { signal });
  }

  const topicButtons = [...root.querySelectorAll('[data-blog-action="topic"]')];
  const cards = [...root.querySelectorAll('[data-blog-card]')];
  function filterTopics(topic = 'Todos') {
    let total = 0;
    for (const card of cards) {
      const visible = topic === 'Todos' || card.dataset.topic.split('|').includes(topic);
      card.closest('section').hidden = !visible;
      if (visible) total++;
    }
    for (const button of topicButtons) button.setAttribute('aria-pressed', String(button.dataset.value === topic));
    status('topics').textContent = total ? total + (total === 1 ? ' publicação.' : ' publicações.') : 'Nenhuma publicação neste assunto.';
  }

  function renderBookmarks() {
    for (const button of bookmarks) button.setAttribute('aria-pressed', String(saved.has(button.dataset.value)));
  }
  async function copyAddress() {
    const link = new URL('/catalogo/paginas/area-pessoal/artigo?artigo=' + articleId,
      url.protocol === 'file:' ? 'https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site' : url.origin);
    const fallback = root.querySelector('[data-blog-copy]');
    try {
      await browser.navigator.clipboard.writeText(link.href);
      if (signal.aborted) return;
      fallback.hidden = true;
      status('article').textContent = 'Link do artigo copiado.';
    } catch {
      if (signal.aborted) return;
      const input = fallback.querySelector('input');
      fallback.hidden = false;
      input.value = link.href;
      input.focus();
      input.select();
      status('article').textContent = 'Link selecionado para cópia manual.';
    }
  }
  const actions = {
    topic: button => filterTopics(button.dataset.value),
    save(button) {
      const id = button.dataset.value;
      const add = !saved.has(id);
      if (add) saved.add(id);
      else saved.delete(id);
      try { browser.sessionStorage.setItem(storageKey, JSON.stringify([...saved])); } catch { /* Memory fallback. */ }
      renderBookmarks();
      const feedback = article ? status('article') : status('bookmark', button.closest('[data-blog-card]'));
      feedback.textContent = add ? 'Artigo salvo para depois.' : 'Artigo removido da lista de leitura.';
    },
    copy: () => { void copyAddress(); },
    like: button => toggle(button, 'article', 'Artigo curtido.', 'Curtida removida.'),
    follow: button => toggle(button, 'author', 'Você está seguindo o autor.', 'Você deixou de seguir o autor.'),
    edition: button => toggle(button, 'edition', 'Interesse registrado nesta demonstração.', 'Interesse removido.'),
  };
  function toggle(button, name, on, off) {
    const active = button.getAttribute('aria-pressed') === 'false';
    button.setAttribute('aria-pressed', String(active));
    status(name).textContent = active ? on : off;
  }
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-blog-action]');
    if (button) actions[button.dataset.blogAction]?.(button);
  }, { signal });
  if (filter) filterTopics();
  renderBookmarks();
}

function mountBlogEditor(root, signal) {
  const form = root.querySelector('#article-editor');
  if (!form) return;
  const doc = root.ownerDocument;
  const browser = doc.defaultView;
  const field = name => form.elements.namedItem(name);
  const status = name => root.querySelector('[data-blog-status="' + name + '"]');
  const cover = root.querySelector('[data-blog-cover]');
  const coverInput = root.querySelector('[data-blog-cover-input]');
  const preview = root.querySelector('[data-blog-url]');
  const tagList = root.querySelector('[data-blog-tags]');
  const tagForm = root.querySelector('[data-blog-tag-form]');
  const tagInput = tagForm.elements.namedItem('tag');
  const controls = [...form.elements].filter(control => control.name);
  const coauthors = controls.filter(control => control.name === 'coauthor');
  const checks = [...root.querySelectorAll('[data-blog-check]')];
  let tags = [];
  let image = '';
  let customSlug = false;
  let draft;
  let fileRequest = 0;

  const storyId = new URL(doc.location.href).searchParams.get('artigo');
  const story = [...form.querySelectorAll('template[data-story-id]')].find(item => item.dataset.storyId === storyId);
  if (story) {
    field('title').value = story.dataset.title;
    field('body').value = story.dataset.summary;
    field('slug').value = storyId;
    field('category').value = story.dataset.topic;
    field('author').value = story.dataset.name;
  }

  function checksForPublication() {
    return [
      [field('title'), Boolean(field('title').value.trim())],
      [field('category'), field('category').selectedIndex > 0],
      [field('body'), Boolean(field('body').value.trim())],
      [field('slug'), Boolean(field('slug').value && field('slug').validity.valid)],
      [field('coverAlt'), !image || Boolean(field('coverAlt').value.trim())],
    ];
  }
  function render() {
    for (const coauthor of coauthors) {
      coauthor.disabled = coauthor.value === field('author').value;
      if (coauthor.disabled) coauthor.checked = false;
    }
    const slug = field('slug');
    preview.textContent = slug.value && slug.validity.valid ? '/artigos/' + slug.value : 'Identificador da URL pendente.';
    root.querySelector('[data-blog-search-title]').textContent = field('searchTitle').value.trim() || field('title').value.trim() || 'Título de busca';
    root.querySelector('[data-blog-search-description]').textContent = field('searchDescription').value.trim() ||
      field('body').value.trim().slice(0, 160) || 'Descrição do artigo.';
    const state = checksForPublication();
    const remaining = state.filter(([, ready]) => !ready).length;
    root.querySelector('[data-blog-readiness]').textContent = remaining
      ? remaining + (remaining === 1 ? ' item pendente.' : ' itens pendentes.')
      : 'Artigo pronto para publicação fictícia.';
    checks.forEach((node, index) => {
      node.textContent = index === 4 && !image ? 'Sem capa' : state[index][1] ? 'Concluído' : 'Pendente';
    });
    cover.hidden = !image;
    cover.alt = field('coverAlt').value.trim();
    if (image) cover.src = image;
    else cover.removeAttribute('src');
  }

  function renderTags() {
    tagList.replaceChildren(...tags.map((tag, index) => {
      const item = doc.createElement('li');
      const remove = doc.createElement('button');
      remove.type = 'button';
      remove.className = 'btn btn-outline-secondary';
      remove.dataset.blogAction = 'remove-tag';
      remove.dataset.value = String(index);
      remove.textContent = 'Remover ' + tag;
      item.append(tag, ' ', remove);
      return item;
    }));
    tagList.hidden = !tags.length;
  }

  function addTag(value) {
    const tag = value.trim();
    if (!tag || tags.some(item => normalizeDemoSearch(item) === normalizeDemoSearch(tag))) {
      status('tags').textContent = tag ? 'Esta etiqueta já foi adicionada.' : 'Informe uma etiqueta.';
      return false;
    }
    tags.push(tag);
    renderTags();
    status('tags').textContent = 'Etiqueta adicionada.';
    return true;
  }

  function publish(schedule) {
    const missing = checksForPublication().find(([, ready]) => !ready);
    if (missing) {
      status('publish').textContent = 'Preencha os itens pendentes do checklist.';
      missing[0].focus();
      return;
    }
    if (schedule) {
      const date = field('schedule');
      const time = new Date(date.value).getTime();
      if (!Number.isFinite(time) || time <= Date.now()) {
        status('publish').textContent = 'Escolha um horário futuro para o agendamento fictício.';
        date.focus();
        return;
      }
      status('publish').textContent = 'Artigo agendado nesta demonstração.';
    } else {
      status('publish').textContent = 'Artigo publicado nesta demonstração.';
    }
  }

  const actions = {
    draft() {
      draft = {
        values: controls.map(control => control.type === 'checkbox' ? control.checked : control.value),
        tags: [...tags], image, customSlug,
      };
      root.querySelector('[data-blog-action="restore"]').disabled = false;
      status('publish').textContent = 'Rascunho salvo nesta página.';
    },
    restore() {
      if (!draft) return;
      fileRequest++;
      controls.forEach((control, index) => {
        if (control.type === 'checkbox') control.checked = draft.values[index];
        else control.value = draft.values[index];
      });
      ({ image, customSlug } = draft);
      tags = [...draft.tags];
      coverInput.value = '';
      status('cover').textContent = '';
      status('tags').textContent = '';
      renderTags();
      render();
      status('publish').textContent = 'Rascunho restaurado.';
    },
    schedule: () => publish(true),
    'suggest-tag': button => addTag(button.dataset.value),
    'remove-tag': button => {
      tags.splice(Number(button.dataset.value), 1);
      renderTags();
      tagInput.focus();
      status('tags').textContent = 'Etiqueta removida.';
    },
  };
  coverInput.addEventListener('change', async () => {
    const [file] = coverInput.files;
    const current = ++fileRequest;
    coverInput.value = '';
    if (!file) return;
    if (!canPreviewPersonalImage(file)) {
      status('cover').textContent = 'Escolha um PNG, JPEG ou WebP de até 2 MB.';
      return;
    }
    try {
      const value = await readPersonalImage(file, browser);
      if (signal.aborted || fileRequest !== current) return;
      image = value;
      render();
      status('cover').textContent = 'Prévia de capa atualizada.';
    } catch {
      if (!signal.aborted && fileRequest === current) status('cover').textContent = 'O arquivo escolhido não pôde ser exibido.';
    }
  }, { signal });
  root.addEventListener('input', event => {
    const control = event.target;
    if (control.form !== form) return;
    if (control === field('slug')) customSlug = Boolean(control.value);
    if (control === field('title') && !customSlug) field('slug').value =
      normalizeDemoSearch(control.value).replace(/[^a-z0-9]+/g, '-').slice(0, 80).replace(/^-|-$/g, '');
    render();
  }, { signal });
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-blog-action]');
    if (button) actions[button.dataset.blogAction]?.(button);
  }, { signal });
  tagForm.addEventListener('submit', event => {
    event.preventDefault();
    if (addTag(tagInput.value)) tagForm.reset();
    tagInput.focus();
  }, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    publish(false);
  }, { signal });
  root.querySelector('[data-blog-action="restore"]').disabled = true;
  render();
}

function rewriteDownloadLinks(root, attribute) {
  const location = root.ownerDocument.location;
  if (location.protocol !== 'file:' && !location.pathname.endsWith('.html')) return;
  const prefix = location.pathname.split('/').at(-1).startsWith('nexus-') ? 'nexus-' : '';
  for (const link of root.querySelectorAll('[' + attribute + ']')) {
    const target = new URL(link.href);
    link.href = './' + prefix + link.getAttribute(attribute) + '.html' + target.search + target.hash;
  }
}

function serviceStateStatus(root, name, message) {
  root.querySelector('[data-service-status="' + name + '"]').textContent = message;
}

function mountServiceRecovery(root, signal) {
  const recovery = root.querySelector('[data-service-recovery]');
  if (!recovery) return;
  const form = recovery.querySelector('[data-service-search]');
  const query = form.querySelector('[data-service-query]');
  const destinations = [...root.querySelectorAll('[data-service-destination]')];
  const doc = root.ownerDocument;

  function render() {
    const text = normalizeDemoSearch(query.value);
    let visible = 0;
    for (const entry of destinations) {
      const matches = normalizeDemoSearch(entry.dataset.serviceDestination).includes(text);
      entry.closest('section').hidden = !matches;
      if (matches) visible++;
    }
    serviceStateStatus(root, 'search', visible ? visible + (visible === 1 ? ' atalho encontrado.' : ' atalhos encontrados.') :
      'Nenhum atalho encontrado. Experimente outro termo.');
  }
  query.addEventListener('input', render, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    render();
  }, { signal });
  recovery.querySelector('[data-service-back]').addEventListener('click', event => {
    const previous = doc.referrer && new URL(doc.referrer);
    if (!previous || previous.origin !== doc.location.origin || previous.href === doc.location.href ||
      doc.defaultView.history.length <= 1) return;
    event.preventDefault();
    doc.defaultView.history.back();
  }, { signal });
  rewriteDownloadLinks(root, 'data-example-file');
  render();
}

function mountServiceMaintenance(root, signal) {
  const scope = root.querySelector('[data-service-maintenance]');
  if (!scope) return;
  const doc = root.ownerDocument;
  const steps = [...scope.querySelectorAll('[data-service-step]')];
  const progress = scope.querySelector('[data-service-progress]');
  const advance = scope.querySelector('[data-service-action="advance"]');
  const updates = root.querySelector('[data-service-updates]');
  const availability = [...root.querySelectorAll('[data-service-availability]')];
  const times = ['20h00', '20h20', '20h40', '21h00'];
  let done = progress.value;

  function render() {
    progress.value = done;
    steps.forEach((step, index) => {
      const state = index < done ? 'Concluída' : index === done ? 'Em andamento' : 'Pendente';
      step.querySelector('strong').textContent = state;
      if (index === done) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
    advance.setAttribute('aria-disabled', String(done === steps.length));
    if (done === steps.length) {
      for (const label of availability) label.textContent = 'Disponível';
    }
    serviceStateStatus(root, 'maintenance-progress', done + ' de ' + steps.length +
      (done === 1 ? ' etapa concluída.' : ' etapas concluídas.'));
  }

  advance.addEventListener('click', () => {
    if (done >= steps.length) return;
    const index = done++;
    const item = doc.createElement('li');
    const byline = doc.createElement('strong');
    const message = doc.createElement('p');
    byline.textContent = times[index] + ' · Operações';
    message.className = 'mb-0';
    message.textContent = steps[index].dataset.message;
    item.append(byline, message);
    updates.prepend(item);
    render();
  }, { signal });
  render();
}

function mountServiceLaunch(root, signal) {
  const form = root.querySelector('[data-service-access]');
  if (!form) return;
  const doc = root.ownerDocument;
  const size = form.querySelector('[data-service-team]');
  const interests = [...form.querySelectorAll('[data-service-interest]')];
  const commentForm = root.querySelector('[data-service-comment]');
  const commentInput = commentForm.querySelector('textarea');
  const comments = root.querySelector('[data-service-comments]');
  const votes = [...root.querySelectorAll('[data-service-action="vote"]')];
  let vote = '';

  const actions = {
    approval: button => serviceStateStatus(root, 'approval', 'Decisão desta demonstração: ' + button.dataset.value + '.'),
    download() {
      downloadWidgetFile(doc, 'materiais-finais.csv', '\uFEFFMaterial;Formato\r\nCapa de apresentação;PNG\r\nGuia de aplicação;PDF\r\nChecklist de entrega;CSV', 'text/csv;charset=utf-8');
      serviceStateStatus(root, 'download', 'Lista de materiais de exemplo preparada.');
    },
    vote(button) {
      const option = button.dataset.value;
      vote = vote === option ? '' : option;
      for (const choice of votes) {
        const selected = choice.dataset.value === vote;
        choice.setAttribute('aria-pressed', String(selected));
        const label = choice.closest('li').querySelector('[data-service-count]');
        label.textContent = Number(label.dataset.initial) + Number(selected) + ' votos';
      }
      serviceStateStatus(root, 'vote', vote ? 'Voto fictício registrado para ' + vote + '.' : 'Voto removido.');
    },
  };
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-service-action]');
    if (button) actions[button.dataset.serviceAction]?.(button);
  }, { signal });

  commentForm.addEventListener('submit', event => {
    event.preventDefault();
    const text = commentInput.value.trim();
    if (!text) {
      serviceStateStatus(root, 'comments', 'Digite seu comentário de teste.');
      commentInput.focus();
      return;
    }
    const item = doc.createElement('li');
    const content = doc.createElement('p');
    const author = doc.createElement('strong');
    author.textContent = 'Você';
    content.className = 'mb-0';
    content.textContent = text;
    item.append(author, content);
    comments.append(item);
    commentForm.reset();
    commentInput.focus();
    serviceStateStatus(root, 'comments', 'Comentário fictício adicionado.');
  }, { signal });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!size.selectedIndex) {
      serviceStateStatus(root, 'access', 'Selecione o tamanho da equipe.');
      size.focus();
      return;
    }
    const selected = interests.filter(interest => interest.checked);
    if (!selected.length) {
      serviceStateStatus(root, 'access', 'Selecione pelo menos um interesse.');
      interests[0].focus();
      return;
    }
    serviceStateStatus(root, 'access', 'Pedido fictício registrado para ' + size.value + ' · ' +
      selected.map(interest => interest.value).join(', ') + '.');
    form.reset();
  }, { signal });
}

function mountServiceEnrollments(root, signal) {
  for (const form of root.querySelectorAll('[data-service-enrollment]')) form.addEventListener('submit', event => {
    event.preventDefault();
    const kind = form.dataset.serviceEnrollment;
    serviceStateStatus(form, kind, kind === 'maintenance' ? 'Pedido fictício de aviso registrado nesta página.' :
      'Entrada fictícia na lista de espera registrada nesta página.');
    form.reset();
  }, { signal });
}

function mountDemoAccess(root, signal) {
  const form = root.querySelector('[data-demo-access]');
  if (!form) return;
  const permission = form.querySelector('[data-access-permission]');
  const need = form.querySelector('[data-access-need]');
  const status = form.querySelector('[data-help-status="access"]');
  rewriteDownloadLinks(root, 'data-example-file');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (need.selectedIndex === 0) {
      status.textContent = 'Selecione o motivo da solicitação.';
      need.focus();
      return;
    }
    status.textContent = 'Pedido fictício registrado para ' + permission.value.toLowerCase() +
      ' o relatório. Motivo: ' + need.value + '.';
  }, { signal });
}

function mountHelpQuestions(root, signal) {
  const search = root.querySelector('[data-help-search]');
  if (!search) return;
  const doc = root.ownerDocument;
  const query = search.querySelector('[data-help-query]');
  const topic = search.querySelector('[data-help-topic]');
  const feedback = search.querySelector('[data-help-status="search"]');
  const groups = [...root.querySelectorAll('[data-help-group]')];
  const questions = new Map([...root.querySelectorAll('[data-help-question]')].map(question => [
    question.id, { question, text: normalizeDemoSearch([
      question.closest('[data-help-group]').dataset.helpGroup,
      question.querySelector('summary').textContent,
      question.querySelector('p').textContent,
    ].join(' ')) },
  ]));

  function filter() {
    const text = normalizeDemoSearch(query.value);
    let total = 0;
    for (const group of groups) {
      let visible = 0;
      for (const question of group.querySelectorAll('[data-help-question]')) {
        const match = (topic.selectedIndex === 0 || topic.value === group.dataset.helpGroup) &&
          questions.get(question.id).text.includes(text);
        question.hidden = !match;
        if (match) visible++;
      }
      group.hidden = visible === 0;
      total += visible;
    }
    feedback.textContent = total ? total + (total === 1 ? ' pergunta encontrada.' : ' perguntas encontradas.') :
      'Nenhuma pergunta encontrada.';
  }

  function reveal(hash, focus = false) {
    const target = questions.get(hash.slice(1));
    if (!target) return;
    if (target.question.hidden) {
      query.value = '';
      topic.selectedIndex = 0;
      filter();
    }
    target.question.open = true;
    if (focus) {
      target.question.querySelector('summary').focus({ preventScroll: true });
      target.question.scrollIntoView({ block: 'nearest' });
    }
  }

  for (const field of [query, topic]) field.addEventListener('input', filter, { signal });
  root.addEventListener('click', event => {
    const link = event.target.closest('[data-help-anchor]');
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      if (doc.location.hash !== link.hash) doc.defaultView.history.pushState(null, '', link.hash);
      reveal(link.hash, true);
    }
    const button = event.target.closest('[data-help-action="helpful"]');
    if (!button) return;
    const question = button.closest('[data-help-question]');
    const chosen = button.getAttribute('aria-pressed') !== 'true';
    for (const choice of question.querySelectorAll('[data-help-action="helpful"]')) {
      choice.setAttribute('aria-pressed', String(chosen && choice === button));
    }
    question.querySelector('[data-help-status="question"]').textContent = !chosen ? 'Avaliação removida.' :
      button.dataset.value === 'yes' ? 'Resposta marcada como útil.' : 'Resposta marcada como não útil.';
  }, { signal });
  doc.defaultView.addEventListener('hashchange', () => reveal(doc.location.hash), { signal });
  rewriteDownloadLinks(root, 'data-example-file');
  filter();
  reveal(doc.location.hash);
}

function mountPriceComparison(root, signal) {
  const config = root.querySelector('[data-price-config]');
  if (!config) return;
  const period = config.querySelector('[data-price-period]');
  const currency = config.querySelector('[data-price-currency]');
  const seats = config.querySelector('[data-price-seats]');
  const differences = root.querySelector('[data-price-differences]');
  const offers = [...root.querySelectorAll('[data-price-plan]')];
  const addons = [...root.querySelectorAll('[data-price-addon]')];
  const shared = [...root.querySelectorAll('[data-price-shared]')];
  const estimate = root.querySelector('[data-price-selected]');
  const configStatus = config.querySelector('[data-help-status="config"]');
  const trialStatus = root.querySelector('[data-help-status="trial"]');
  const rate = node => Number(node.dataset.rates.split(',')[currency.selectedIndex]);
  let selection;

  function effectiveOptions() {
    const count = seats.valueAsNumber;
    const valid = seats.validity.valid && Number.isInteger(count);
    const annual = period.value === 'Anual';
    const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: currency.value });
    return { count, valid, annual, price: cents => money.format(cents / 100) };
  }
  function eligible(offer, settings) {
    return settings.valid && settings.count <= Number(offer.dataset.capacity);
  }
  function monthlyAddons() {
    return addons.filter(addon => addon.checked).reduce((sum, addon) => sum + rate(addon), 0);
  }

  function render() {
    const settings = effectiveOptions();
    const { annual, valid, count, price } = settings;
    const interval = annual ? 'ano' : 'mês';
    const extra = monthlyAddons() * (annual ? 12 : 1);
    configStatus.textContent = valid ? 'Estimativa para ' + count + (count === 1 ? ' pessoa' : ' pessoas') +
      ' · ' + period.value + ' · ' + currency.value + '.' :
      'Informe uma quantidade inteira de 1 a 100 pessoas.';
    for (const offer of offers) {
      const { capacity, pricePlan, planName } = offer.dataset;
      const unit = annual ? Math.round(rate(offer) * 12 * .8) : rate(offer);
      const enabled = eligible(offer, settings);
      offer.querySelector('[data-price-unit]').textContent = price(unit) + ' por pessoa / ' + interval;
      offer.querySelector('[data-price-total]').textContent = enabled ? 'Total para a equipe: ' + price(unit * count + extra) + ' / ' + interval : '';
      offer.querySelector('[data-price-capacity]').textContent = valid && !enabled ? 'Este plano comporta até ' + capacity +
        (Number(capacity) === 1 ? ' pessoa.' : ' pessoas.') : 'Capacidade: ' + capacity + (Number(capacity) === 1 ? ' pessoa.' : ' pessoas.');
      const button = offer.querySelector('[data-help-action="plan"]');
      button.disabled = !enabled;
      button.setAttribute('aria-pressed', String(selection === offer && enabled));
      const savings = root.querySelector('[data-savings-plan="' + pricePlan + '"]');
      const full = rate(offer) * 12 * count;
      const discounted = Math.round(rate(offer) * 12 * .8) * count;
      savings.querySelector('[data-savings-before]').textContent = enabled ? price(full) : '—';
      savings.querySelector('[data-savings-after]').textContent = enabled ? price(discounted) : '—';
      savings.querySelector('[data-savings-delta]').textContent = enabled ? price(full - discounted) : '—';
      if (selection === offer) estimate.textContent = enabled ? 'Plano selecionado: ' + planName +
        '. Estimativa: ' + price(unit * count + extra) + ' / ' + interval + '.' : 'O plano selecionado não comporta a equipe. Escolha outra oferta.';
    }
    for (const addon of addons) {
      addon.closest('label').querySelector('[data-addon-price]').textContent =
        '· ' + price(rate(addon) * (annual ? 12 : 1)) + ' por equipe / ' + interval;
    }
    for (const row of shared) row.hidden = differences.selectedIndex === 1;
  }

  root.addEventListener('input', event => {
    const control = event.target;
    if (control !== differences && !config.contains(control) && !addons.includes(control)) return;
    if (control !== differences) trialStatus.textContent = '';
    render();
  }, { signal });
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-help-action]');
    if (!button) return;
    if (button.dataset.helpAction === 'plan') {
      selection = button.closest('[data-price-plan]');
      trialStatus.textContent = '';
      render();
    } else if (button.dataset.helpAction === 'trial') {
      if (!selection || !eligible(selection, effectiveOptions())) {
        trialStatus.textContent = 'Selecione um plano compatível para simular o teste.';
        return;
      }
      trialStatus.textContent = 'Teste fictício de 14 dias iniciado para ' + selection.dataset.planName + '.';
    }
  }, { signal });
  render();
}

function invoiceAmount(cents, currency) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency }).format(cents / 100);
}

function invoiceTotals(invoice) {
  const subtotal = invoice.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const discount = Math.min(subtotal, invoice.discountType === 'Percentual' ? Math.round(subtotal * invoice.discountValue / 100)
    : invoice.discountType === 'Valor fixo' ? Math.round(invoice.discountValue * 100) : 0);
  const tax = invoice.tax === 'Alíquota padrão' ? Math.round((subtotal - discount) * .2) : 0;
  return { subtotal, discount, tax, total: subtotal - discount + tax };
}

function invoiceDueDate(invoice) {
  const date = new Date(invoice.issue + 'T00:00:00Z');
  if (!Number.isFinite(date.getTime())) return '';
  date.setUTCDate(date.getUTCDate() + Number(invoice.term));
  return date.toISOString().slice(0, 10);
}

function invoiceDateLabel(date) {
  return date ? date.split('-').reverse().join('/') : '—';
}

function invoiceLocalStore(doc, seed) {
  const key = 'nexus-ui-invoices-v1';
  let invoices = seed;
  try {
    const stored = JSON.parse(doc.defaultView.sessionStorage.getItem(key));
    if (Array.isArray(stored) && stored.every(row => typeof row?.id === 'string' && Array.isArray(row.items))) invoices = stored;
  } catch {
    // The current page can use the seed even without browser storage.
  }
  return {
    invoices,
    persist() {
      try {
        doc.defaultView.sessionStorage.setItem(key, JSON.stringify(invoices));
        return true;
      } catch {
        return false;
      }
    },
  };
}

function invoiceDemoContext(root, data) {
  const doc = root.ownerDocument;
  const { clients, seed, draft, sources } = JSON.parse(data.textContent);
  const store = invoiceLocalStore(doc, seed);
  const find = selector => root.querySelector(selector);
  const message = (name, text) => { find('[data-invoice-feedback="' + name + '"]').textContent = text; };
  const id = new URLSearchParams(doc.location.search).get('fatura');
  const creating = data.dataset.invoiceDemo === 'new';
  const invoice = id === null ? (creating ? undefined : store.invoices[0]) : store.invoices.find(record => record.id === id);
  function persist(name, text) {
    message(name, text + (store.persist() ? '' : ' Alteração disponível só nesta página.'));
  }
  function updateLinks(scope, id) {
    for (const link of scope.querySelectorAll('a[data-example-file]')) {
      if (link.dataset.exampleFile === 'lista-de-faturas') continue;
      const url = new URL(link.getAttribute('href'), doc.location.href);
      url.searchParams.set('fatura', id);
      link.href = url.pathname + url.search + url.hash;
    }
    rewriteDownloadLinks(scope, 'data-example-file');
  }
  function listItems(node, entries) {
    node.replaceChildren(...entries.map(value => {
      const item = doc.createElement('li');
      item.textContent = value;
      return item;
    }));
  }
  return { doc, store, invoice, clients, creating, explicit: id !== null, draft, sources, find, message, persist, updateLinks, listItems };
}

function mountInvoiceList(root, context, signal) {
  const { doc, store, find, updateLinks, listItems } = context;
  const entries = store.invoices.map(invoice => ({ ...invoice, value: invoiceTotals(invoice).total, due: invoiceDueDate(invoice) }));
  const summary = find('[data-invoice-metrics]');
  const open = entries.filter(row => !['Paga', 'Rascunho'].includes(row.stage));
  function totalsByCurrency(items, amount) {
    const totals = new Map();
    for (const item of items) totals.set(item.currency, (totals.get(item.currency) ?? 0) + amount(item));
    return [...totals].map(([currency, cents]) => invoiceAmount(cents, currency)).join(' · ') || '—';
  }
  const totals = [
    totalsByCurrency(open, row => Math.max(0, row.value - row.paid)),
    totalsByCurrency(entries.filter(row => row.issue.startsWith('2026-12') && row.stage === 'Paga'), row => row.paid),
    String(entries.filter(row => row.stage === 'Vencida').length),
  ];
  [...summary.querySelectorAll('strong')].forEach((node, index) => { node.textContent = totals[index]; });

  const template = find('[data-invoice-row-template]');
  const body = find('[data-invoice-list] tbody');
  for (const row of entries) {
    const entry = doc.importNode(template.content.firstElementChild, true);
    Object.assign(entry.dataset, { find: [row.number, row.client, row.project].join(' '), number: row.id, state: row.stage, client: row.client });
    [row.number, row.client, row.stage, invoiceDateLabel(row.due), invoiceAmount(row.value, row.currency)].forEach((value, index) => {
      entry.cells[index].textContent = value;
    });
    entry.querySelector('summary').textContent = 'Ações de ' + row.number;
    updateLinks(entry, row.id);
    body.append(entry);
  }
  const sales = new Map();
  for (const row of entries.filter(item => item.currency === 'EUR')) sales.set(row.client, (sales.get(row.client) ?? 0) + row.value);
  const ranked = [...sales].sort((a, b) => b[1] - a[1]).slice(0, 5)
    .map(([name, amount]) => name + ' · ' + invoiceAmount(amount, 'EUR'));
  listItems(find('[data-invoice-ranking]'), ranked.length ? ranked : ['Nenhum cliente com faturas em EUR.']);
  const dues = open.filter(row => row.due >= '2026-12-14' && row.due <= '2026-12-28')
    .sort((a, b) => a.due.localeCompare(b.due)).map(row => row.number + ' · ' + row.client + ' · ' + invoiceDateLabel(row.due));
  listItems(find('[data-invoice-dues]'), dues.length ? dues : ['Nenhum vencimento na janela demonstrativa.']);
  body.addEventListener('click', event => {
    const button = event.target.closest('[data-invoice-action="export-row"]');
    if (!button) return;
    const record = entries.find(row => row.id === button.closest('tr').dataset.number);
    downloadWidgetFile(doc, record.id + '.json', JSON.stringify(record, null, 2), 'application/json');
  }, { signal });
}

function mountInvoicePreview(root, context, signal) {
  const { doc, invoice, find, message, persist, updateLinks, listItems } = context;
  const form = find('[data-invoice-payment]');
  const amount = form.querySelector('input');
  const payment = form.querySelector('button');
  const online = find('[data-invoice-action="online"]');
  const copy = find('[data-invoice-action="copy"]');
  const reminders = [...root.querySelectorAll('[data-invoice-reminder]')];
  if (!invoice) {
    message('payment', 'Fatura não encontrada nesta sessão.');
    form.hidden = true;
    online.disabled = copy.disabled = true;
    for (const reminder of reminders) reminder.disabled = true;
    find('[data-example-file="editar-fatura"]').hidden = true;
    find('[data-invoice-preview-items]').hidden = true;
    rewriteDownloadLinks(root, 'data-example-file');
    return;
  }
  const { total, discount, tax } = invoiceTotals(invoice);
  const money = cents => invoiceAmount(cents, invoice.currency);
  const body = find('[data-invoice-preview-items] tbody');
  for (const item of invoice.items) {
    const row = body.insertRow();
    const heading = doc.createElement('th');
    heading.scope = 'row';
    heading.textContent = item.description;
    row.append(heading);
    for (const value of [item.quantity, money(item.price), money(item.price * item.quantity)]) row.insertCell().textContent = value;
  }
  find('[data-invoice-preview-adjustments]').textContent = 'Desconto: ' + money(discount) + ' · Tributo fictício: ' + money(tax);
  const remaining = () => Math.max(0, total - invoice.paid);
  function render() {
    find('[data-invoice-number]').textContent = invoice.number;
    find('[data-invoice-client]').textContent = invoice.client;
    find('[data-invoice-project]').textContent = invoice.project;
    find('[data-invoice-state-label]').textContent = invoice.stage;
    find('[data-invoice-balance]').textContent = 'Total: ' + invoiceAmount(total, invoice.currency) +
      ' · Saldo: ' + invoiceAmount(remaining(), invoice.currency);
    amount.max = (remaining() / 100).toFixed(2);
    amount.disabled = payment.disabled = remaining() === 0;
    online.setAttribute('aria-pressed', String(invoice.online));
    for (const reminder of reminders) reminder.checked = invoice.reminders.includes(reminder.dataset.invoiceReminder);
    const history = ['Emissão registrada em ' + invoiceDateLabel(invoice.issue) + '.'];
    if (invoice.stage !== 'Rascunho') history.push('Envio registrado no cenário de exemplo.');
    listItems(find('[data-invoice-events]'), [...history, ...invoice.events]);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const cents = Math.round(amount.valueAsNumber * 100);
    if (!Number.isInteger(cents) || cents < 1 || cents > remaining()) {
      message('payment', 'Informe um valor positivo até o saldo em aberto.');
      amount.focus();
      return;
    }
    invoice.paid += cents;
    if (!remaining()) invoice.stage = 'Paga';
    invoice.events.push('Pagamento fictício registrado: ' + invoiceAmount(cents, invoice.currency) + '.');
    form.reset();
    render();
    persist('payment', 'Pagamento fictício registrado.');
    const status = find('[data-invoice-feedback="payment"]');
    status.tabIndex = -1;
    status.focus();
  }, { signal });
  online.addEventListener('click', () => {
    invoice.online = !invoice.online;
    const state = invoice.online ? 'habilitado' : 'desabilitado';
    invoice.events.push('Pagamento online simulado ' + state + '.');
    render();
    persist('sharing', 'Pagamento online simulado ' + state + '.');
  }, { signal });
  for (const reminder of reminders) reminder.addEventListener('change', () => {
    invoice.reminders = reminders.filter(control => control.checked).map(control => control.dataset.invoiceReminder);
    persist('reminders', 'Preferências fictícias de lembrete atualizadas.');
  }, { signal });
  copy.addEventListener('click', async () => {
    const browser = doc.defaultView;
    const origin = doc.location.protocol === 'file:' ? 'https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site' : doc.location.origin;
    const url = new URL('/catalogo/paginas/faturas/visualizar', origin);
    url.searchParams.set('fatura', invoice.id);
    const fallback = find('[data-invoice-copy]');
    try {
      await browser.navigator.clipboard.writeText(url.href);
      if (signal.aborted) return;
      fallback.hidden = true;
      message('sharing', 'Link da fatura copiado.');
    } catch {
      if (signal.aborted) return;
      const input = fallback.querySelector('input');
      fallback.hidden = false;
      input.value = url.href;
      input.focus();
      input.select();
      message('sharing', 'Link selecionado para cópia manual.');
    }
  }, { signal });
  updateLinks(root, invoice.id);
  render();
}

function mountInvoiceEditor(root, context, signal) {
  const { doc, store, clients, creating, explicit, draft, sources, find, message, persist, updateLinks } = context;
  const form = find('#invoice-edit');
  const items = find('[data-invoice-items]');
  const template = find('[data-invoice-item-template]');
  const dialog = find('#invoice-delete-heading')?.closest('dialog');
  const origins = find('[data-invoice-origin-controls]');
  const origin = origins?.querySelector('[data-invoice-origin]');
  const copySource = origins?.querySelector('[data-invoice-copy-source]');
  const createButton = form.querySelector('button[type="submit"]');
  const previewLink = find('[data-example-file="previa-da-fatura"]');
  const remove = form.querySelector('[data-invoice-action="delete-invoice"]');
  const reminders = [...root.querySelectorAll('[data-invoice-reminder]')];
  const field = name => form.elements.namedItem(name);
  const details = ['number', 'client', 'project', 'issue', 'order', 'currency', 'tax', 'discountType', 'bank', 'notes'];
  let selected = context.invoice;
  let working = selected ? structuredClone(selected) : creating && !explicit ? startDraft('Em branco') : undefined;

  function nextNumber() {
    const last = store.invoices.flatMap(row => [row.id, row.number]).reduce((max, value) => {
      const match = /^NX-(\d{1,9})$/.exec(value);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 1042);
    return 'NX-' + String(last + 1);
  }
  function startDraft(kind, source) {
    const original = kind === 'Duplicação' ? source : sources[kind];
    return { ...structuredClone(draft), ...structuredClone(original ?? {}),
      id: '', number: nextNumber(), stage: 'Rascunho', issue: draft.issue, paid: 0, events: [],
      bank: original?.bank === 'Conta em NOK' ? 'Conta em NOK' : 'Conta em EUR' };
  }
  const money = cents => invoiceAmount(cents, working.currency);

  function disableEditing() {
    for (const control of form.elements) control.disabled = true;
    for (const button of root.querySelectorAll('[data-invoice-action]')) button.disabled = true;
    find('[data-example-file="previa-da-fatura"]').hidden = true;
    rewriteDownloadLinks(root, 'data-example-file');
  }
  if (!working) {
    disableEditing();
    message('edit', 'Fatura não encontrada nesta sessão.');
    return;
  }

  function loadFields() {
    for (const name of details) field(name).value = working[name];
    field('term').selectedIndex = [0, 7, 14, 30].indexOf(working.term);
    field('discountValue').value = working.discountValue;
    field('online').checked = working.online;
    field('currency').disabled = working.paid > 0;
    for (const reminder of reminders) reminder.checked = working.reminders.includes(reminder.dataset.invoiceReminder);
  }
  function numeric(control) {
    return control.validity.valid && Number.isFinite(control.valueAsNumber) ? control.valueAsNumber : 0;
  }
  function collectFields() {
    for (const name of details) working[name] = field(name).value.trim();
    working.term = [0, 7, 14, 30][field('term').selectedIndex];
    working.discountValue = field('discountType').value === 'Sem desconto' ? 0 : numeric(field('discountValue'));
    working.online = field('online').checked;
    working.reminders = reminders.filter(reminder => reminder.checked).map(reminder => reminder.dataset.invoiceReminder);
  }
  function refreshTotals() {
    const mode = field('discountType').value;
    const discountField = field('discountValue');
    discountField.disabled = mode === 'Sem desconto';
    discountField.max = mode === 'Percentual' ? '100' : '999999';
    collectFields();
    const [, email, address, identity] = clients.find(([name]) => name === working.client);
    find('[data-invoice-client-email]').textContent = email;
    find('[data-invoice-client-address]').textContent = address;
    find('[data-invoice-client-ref]').textContent = identity;
    find('[data-invoice-due]').textContent = 'Vencimento: ' + invoiceDateLabel(invoiceDueDate(working));
    const { subtotal, discount, tax, total } = invoiceTotals(working);
    for (const [name, value] of Object.entries({ subtotal, discount, tax, total })) {
      find('[data-invoice-' + name + ']').textContent = money(value);
    }
    [...items.children].forEach((node, index) => {
      const line = working.items[index];
      node.querySelector('[data-invoice-line-total]').textContent = 'Subtotal do item: ' + money(line.quantity * line.price);
    });
  }

  function renderItems() {
    items.replaceChildren(...working.items.map((item, index) => {
      const row = doc.importNode(template.content.firstElementChild, true);
      row.dataset.invoiceLine = index;
      row.querySelector('[data-invoice-item-title]').textContent = 'Item ' + (index + 1);
      for (const control of row.querySelectorAll('[data-invoice-item-field]')) {
        const key = control.dataset.invoiceItemField;
        control.value = key === 'price' ? (item.price / 100).toFixed(2) : item[key];
        const caption = control.closest('label').querySelector('span');
        caption.textContent += ' do item ' + (index + 1);
      }
      for (const [action, disabled] of [['up', index === 0], ['down', index === working.items.length - 1]]) {
        row.querySelector('[data-invoice-action="' + action + '"]').disabled = disabled;
      }
      return row;
    }));
    items.hidden = !working.items.length;
    refreshTotals();
  }

  function focusLine(index, action = '') {
    const row = items.children[index];
    const button = action && row?.querySelector('[data-invoice-action="' + action + '"]:not(:disabled)');
    (button || row?.querySelector('input') || find('[data-invoice-action="add-item"]')).focus();
  }

  function validate() {
    collectFields();
    const invalid = [...form.elements].find(control => control.willValidate && !control.validity.valid);
    if (invalid) {
      message('edit', 'Revise os campos indicados antes de salvar.');
      invalid.reportValidity();
      return false;
    }
    if (!working.number || !working.project) {
      message('edit', 'Informe o número e o projeto da fatura.');
      field(!working.number ? 'number' : 'project').focus();
      return false;
    }
    if (store.invoices.some(row => row.id !== selected?.id && row.number === working.number)) {
      message('edit', 'Já existe uma fatura com esse número.');
      field('number').focus();
      return false;
    }
    const blank = working.items.findIndex(item => !item.description.trim());
    if (blank >= 0) {
      message('edit', 'Preencha a descrição de cada item.');
      focusLine(blank);
      return false;
    }
    const total = invoiceTotals(working).total;
    if (!working.items.length || total < Math.max(1, working.paid)) {
      message('edit', 'Inclua itens com total positivo e suficiente para manter os pagamentos registrados.');
      find('[data-invoice-action="add-item"]').focus();
      return false;
    }
    return true;
  }

  function replaceSelection(record) {
    selected = record;
    working = structuredClone(record);
    const url = new URL(doc.location.href);
    url.searchParams.set('fatura', record.id);
    doc.defaultView.history.replaceState(null, '', url);
    loadFields();
    renderItems();
    updateLinks(root, record.id);
    if (creating) {
      origins.hidden = true;
      previewLink.hidden = false;
      createButton.textContent = 'Salvar fatura';
    }
  }

  function updateOrigin() {
    const duplicate = origin.value === 'Duplicação';
    copySource.disabled = !duplicate;
    copySource.closest('label').hidden = !duplicate;
  }
  if (origin) {
    copySource.replaceChildren(...[['', 'Selecione'], ...store.invoices.map(row => [row.id, row.number])].map(([id, name]) => {
      const option = doc.createElement('option');
      option.value = id;
      option.textContent = name;
      return option;
    }));
    origin.addEventListener('change', updateOrigin, { signal });
    updateOrigin();
  }

  function appendItem(item) {
    working.items.push(item);
    renderItems();
    focusLine(working.items.length - 1);
    message('items', 'Novo item adicionado.');
  }

  function move(index, offset, action) {
    const next = index + offset;
    if (next < 0 || next >= working.items.length) return;
    [working.items[index], working.items[next]] = [working.items[next], working.items[index]];
    renderItems();
    focusLine(next, action);
    message('items', 'Item movido para a posição ' + (next + 1) + '.');
  }

  const actions = {
    up: (_, index) => move(index, -1, 'up'),
    down: (_, index) => move(index, 1, 'down'),
    'apply-origin': () => {
      const kind = origin.value;
      const source = store.invoices.find(row => row.id === copySource.value);
      if (kind === 'Duplicação' && !source) {
        message('origin', 'Selecione a fatura de origem.');
        copySource.focus();
        return;
      }
      working = startDraft(kind, source);
      loadFields();
      renderItems();
      message('origin', 'Origem aplicada: ' + kind + '.');
    },
    'add-item': () => appendItem({ description: '', detail: '', quantity: 1, price: 0 }),
    'suggest-item': button => appendItem({ description: button.dataset.description, detail: '', quantity: 1, price: Number(button.dataset.price) }),
    'duplicate-item': (_, index) => {
      working.items.splice(index + 1, 0, { ...working.items[index] });
      renderItems();
      focusLine(index + 1);
      message('items', 'Item duplicado.');
    },
    'remove-item': (_, index) => {
      working.items.splice(index, 1);
      renderItems();
      focusLine(Math.min(index, working.items.length - 1));
      message('items', 'Item removido.');
    },
    note: button => {
      const notes = field('notes');
      notes.value = [notes.value.trim(), button.dataset.note].filter(Boolean).join('\n').slice(0, notes.maxLength);
      collectFields();
      notes.focus();
    },
    'duplicate-invoice': () => {
      if (!validate()) return;
      let copy = 1;
      while (store.invoices.some(row => row.id === selected.id + '-copia-' + copy ||
        row.number === working.number.slice(0, 20) + '-CÓPIA-' + copy)) copy++;
      const record = { ...structuredClone(working), id: selected.id + '-copia-' + copy,
        number: working.number.slice(0, 20) + '-CÓPIA-' + copy, paid: 0, stage: 'Rascunho', events: [] };
      store.invoices.unshift(record);
      replaceSelection(record);
      persist('edit', 'Fatura duplicada como rascunho: ' + record.number + '.');
    },
    'delete-invoice': () => {
      dialog.returnValue = '';
      dialog.showModal();
    },
  };
  root.addEventListener('input', event => {
    const control = event.target;
    if (control.form !== form) return;
    const key = control.dataset.invoiceItemField;
    if (key) {
      const index = Number(control.closest('[data-invoice-line]').dataset.invoiceLine);
      working.items[index][key] = key === 'price' ? Math.round(numeric(control) * 100) :
        key === 'quantity' ? numeric(control) : control.value;
    }
    refreshTotals();
  }, { signal });
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-invoice-action]');
    if (!button) return;
    const index = Number(button.closest('[data-invoice-line]')?.dataset.invoiceLine);
    actions[button.dataset.invoiceAction]?.(button, index);
  }, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!validate()) return;
    if (!selected) {
      const record = { ...structuredClone(working), id: nextNumber(), events: ['Rascunho criado na demonstração.'] };
      store.invoices.unshift(record);
      replaceSelection(record);
      persist('edit', 'Fatura fictícia criada: ' + record.number + '.');
      return;
    }
    working.events.push('Edição da fatura salva na demonstração.');
    if (working.paid && working.paid >= invoiceTotals(working).total) working.stage = 'Paga';
    else if (working.stage === 'Paga') working.stage = 'Enviada';
    Object.assign(selected, structuredClone(working));
    persist('edit', 'Fatura salva nesta demonstração.');
  }, { signal });
  dialog?.addEventListener('close', () => {
    if (dialog.returnValue !== 'confirm') {
      remove.focus();
      return;
    }
    store.invoices.splice(store.invoices.indexOf(selected), 1);
    disableEditing();
    persist('edit', 'Fatura fictícia excluída.');
    const status = find('[data-invoice-feedback="edit"]');
    status.tabIndex = -1;
    status.focus();
  }, { signal });
  loadFields();
  renderItems();
  if (selected) {
    updateLinks(root, selected.id);
    if (creating) {
      origins.hidden = true;
      createButton.textContent = 'Salvar fatura';
    }
  } else {
    previewLink.hidden = true;
    rewriteDownloadLinks(root, 'data-example-file');
  }
}

function mountDemoInvoices(root, signal) {
  const data = root.querySelector('[data-invoice-demo]');
  if (!data) return;
  const context = invoiceDemoContext(root, data);
  const mount = { list: mountInvoiceList, preview: mountInvoicePreview, edit: mountInvoiceEditor, new: mountInvoiceEditor };
  mount[data.dataset.invoiceDemo](root, context, signal);
}

function isDemoEmail(value) {
  return /^[^@\s]+@(?:[a-z0-9-]+\.)*example\.invalid$/i.test(value.trim());
}

function mountEmailVerification(form, feedback, next, signal) {
  const code = form.querySelector('#auth-verify-code');
  const resend = form.querySelector('[data-auth-resend]');
  const clock = form.ownerDocument.defaultView;
  let cooldown;
  code.addEventListener('input', () => {
    next.hidden = true;
    code.removeAttribute('aria-invalid');
    feedback.textContent = '';
  }, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const verified = code.value === '204816';
    next.hidden = !verified;
    feedback.textContent = verified ? 'E-mail fictício verificado.' : 'Código incorreto. Consulte a ajuda.';
    if (verified) code.removeAttribute('aria-invalid');
    else {
      code.setAttribute('aria-invalid', 'true');
      code.focus();
    }
  }, { signal });
  resend.addEventListener('click', () => {
    if (resend.getAttribute('aria-disabled') === 'true') return;
    code.value = '';
    code.removeAttribute('aria-invalid');
    next.hidden = true;
    resend.setAttribute('aria-disabled', 'true');
    resend.textContent = 'Aguarde 5 segundos';
    feedback.textContent = 'Reenvio simulado. Consulte o código na ajuda e aguarde 5 segundos para reenviar.';
    cooldown = clock.setTimeout(() => {
      resend.removeAttribute('aria-disabled');
      resend.textContent = 'Simular reenvio';
    }, 5000);
  }, { signal });
  signal.addEventListener('abort', () => clock.clearTimeout(cooldown), { once: true });
}

function mountPasswordReset(form, feedback, signal) {
  const password = form.querySelector('#auth-reset-password');
  const confirmation = form.querySelector('#auth-reset-confirm');
  const visibility = form.querySelector('[data-auth-visibility]');
  const endOtherSessions = form.querySelector('[data-auth-end-other]');

  function showPasswords(visible) {
    password.type = confirmation.type = visible ? 'text' : 'password';
    visibility.setAttribute('aria-pressed', String(visible));
  }

  function clearFeedback() {
    confirmation.removeAttribute('aria-invalid');
    feedback.textContent = '';
  }

  form.addEventListener('input', event => {
    if (event.target !== endOtherSessions || confirmation.getAttribute('aria-invalid') !== 'true') clearFeedback();
  }, { signal });
  visibility.addEventListener('click', () => showPasswords(visibility.getAttribute('aria-pressed') === 'false'), { signal });
  form.querySelector('[data-auth-generate]').addEventListener('click', () => {
    password.value = confirmation.value = 'demo-nexus-2026';
    clearFeedback();
    feedback.textContent = 'Senha de exemplo preenchida nos dois campos.';
  }, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (password.value !== confirmation.value) {
      confirmation.setAttribute('aria-invalid', 'true');
      feedback.textContent = 'As senhas devem coincidir.';
      confirmation.focus();
      return;
    }
    clearFeedback();
    feedback.textContent = endOtherSessions.checked
      ? 'Senha fictícia redefinida. Encerramento de outras sessões simulado.'
      : 'Senha fictícia redefinida.';
    form.reset();
    showPasswords(false);
  }, { signal });
}

function mountRecoveryRequest(form, feedback, next, signal) {
  const email = form.querySelector('#auth-recovery-email');

  function simulate(useText) {
    next.hidden = true;
    if (!form.reportValidity()) return;
    if (!isDemoEmail(email.value)) {
      email.setAttribute('aria-invalid', 'true');
      feedback.textContent = 'Use um endereço de exemplo terminado em example.invalid.';
      email.focus();
      return;
    }
    email.removeAttribute('aria-invalid');
    next.hidden = useText;
    feedback.textContent = useText
      ? 'Mensagem de texto simulada nesta página.'
      : 'Link de recuperação simulado. Consulte o e-mail fictício.';
  }

  email.addEventListener('input', () => {
    email.removeAttribute('aria-invalid');
    next.hidden = true;
    feedback.textContent = '';
  }, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    simulate(false);
  }, { signal });
  form.querySelector('[data-auth-recover-text]').addEventListener('click', () => simulate(true), { signal });
}

function mountAuthRecovery(root, signal) {
  const form = root.querySelector('[data-auth-recovery]');
  if (!form) return;
  rewriteDownloadLinks(root, 'data-example-file');
  const feedback = form.querySelector('[data-auth-recovery-status]');
  const next = root.querySelector('[data-auth-recovery-next]');
  switch (form.dataset.authRecovery) {
    case 'verify': mountEmailVerification(form, feedback, next, signal); break;
    case 'reset': mountPasswordReset(form, feedback, signal); break;
    case 'request': mountRecoveryRequest(form, feedback, next, signal); break;
  }
}

function mountAuthDemo(root, signal) {
  const form = root.querySelector('[data-auth-form]');
  if (!form) return;
  const doc = root.ownerDocument;
  const mode = form.dataset.authForm;
  const email = form.querySelector('[data-auth-email]');
  const password = form.querySelector('[data-auth-secret]');
  const show = form.querySelector('[data-auth-visibility]');
  const end = form.querySelector('[data-auth-end]');
  const feedback = form.querySelector('[data-auth-status="form"]');
  const key = 'nexus-ui-demo-session';

  function showPassword(visible) {
    password.type = visible ? 'text' : 'password';
    show.setAttribute('aria-pressed', String(visible));
  }
  function setRemembered(active) {
    try {
      if (active) doc.defaultView.sessionStorage.setItem(key, 'active');
      else doc.defaultView.sessionStorage.removeItem(key);
    } catch {
      // The simulated session remains available on the current page.
    }
  }
  if (end) {
    try {
      if (doc.defaultView.sessionStorage.getItem(key) === 'active') {
        end.hidden = false;
        feedback.textContent = 'Sessão fictícia restaurada nesta aba.';
      }
    } catch {
      // Storage is optional in autonomous HTML files.
    }
    end.addEventListener('click', () => {
      setRemembered(false);
      end.hidden = true;
      feedback.textContent = 'Sessão fictícia encerrada.';
      email.focus();
    }, { signal });
  }

  show.addEventListener('click', () => showPassword(show.getAttribute('aria-pressed') === 'false'), { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (mode === 'login') {
      if (email.value.trim().toLowerCase() !== 'lia@example.invalid' || password.value !== 'demo-nexus-2026') {
        feedback.textContent = 'Use o e-mail e a senha de teste indicados no exemplo.';
        password.focus();
        return;
      }
      setRemembered(form.querySelector('[data-auth-remember]').checked);
      end.hidden = false;
      feedback.textContent = 'Entrada fictícia concluída.';
    } else {
      const name = form.querySelector('#auth-signup-name');
      if (!name.value.trim() || !isDemoEmail(email.value)) {
        feedback.textContent = !name.value.trim() ? 'Informe um nome para a demonstração.' :
          'Use um endereço de exemplo terminado em example.invalid.';
        (!name.value.trim() ? name : email).focus();
        return;
      }
      feedback.textContent = 'Cadastro fictício concluído.' + (form.querySelector('[data-auth-updates]').checked ?
        ' Preferência por novidades registrada nesta página.' : '');
    }
    password.value = '';
    showPassword(false);
  }, { signal });

  const providers = root.querySelector('[data-auth-providers]');
  const providerStatus = providers.querySelector('[data-auth-status="providers"]');
  const providerNames = { google: 'Google', apple: 'Apple', microsoft: 'Microsoft', key: 'chave de acesso de teste' };
  providers.addEventListener('click', event => {
    const button = event.target.closest('[data-auth-provider]');
    if (!button) return;
    const provider = button.dataset.authProvider;
    if (provider === 'email') {
      if (!isDemoEmail(email.value)) {
        providerStatus.textContent = 'Preencha um e-mail de exemplo para simular o link.';
        email.focus();
        return;
      }
      providerStatus.textContent = 'Link por e-mail simulado nesta página.';
      return;
    }
    const name = providerNames[provider];
    providerStatus.textContent = mode === 'signup' ? 'Cadastro fictício com ' + name + ' concluído.' :
      'Entrada fictícia com ' + name + ' concluída.';
  }, { signal });

  root.querySelector('[data-nexus-wizard]')?.addEventListener('nexus:wizard-complete', () => {
    root.querySelector('[data-auth-status="wizard"]').textContent = 'Configuração fictícia da conta concluída.';
  }, { signal });
  rewriteDownloadLinks(root, 'data-example-file');
}

function mountTwoStepDemo(root, signal) {
  const form = root.querySelector('[data-auth-two-step]');
  if (!form) return;
  rewriteDownloadLinks(root, 'data-example-file');
  const code = form.querySelector('#auth-two-step-code');
  const trust = form.querySelector('[data-auth-trust]');
  const sample = form.querySelector('[data-auth-two-step-sample]');
  const status = form.querySelector('[data-auth-two-step-status]');
  let expected = sample.textContent;

  form.addEventListener('input', event => {
    if (event.target.matches('[data-demo-code]')) {
      expected = event.target.dataset.demoCode;
      sample.textContent = expected;
      code.value = '';
    }
    if (event.target === trust && code.getAttribute('aria-invalid') === 'true') return;
    status.textContent = '';
    code.removeAttribute('aria-invalid');
  }, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (code.value !== expected) {
      code.setAttribute('aria-invalid', 'true');
      status.textContent = 'Código incorreto para este método.';
      code.focus();
      return;
    }
    code.value = '';
    status.textContent = trust.checked
      ? 'Segunda etapa confirmada. Confiança no dispositivo registrada nesta demonstração.'
      : 'Segunda etapa confirmada.';
  }, { signal });
}

function checkoutWizardValues(form, money) {
  const { quantity, shipping, payment } = form.elements;
  const subtotal = quantity.validity.valid && quantity.valueAsNumber >= 1 && quantity.valueAsNumber <= 20
    ? quantity.valueAsNumber * 4800 : 0;
  const freight = shipping.value === 'delivery' ? 1200 : 0;
  return {
    quantity: subtotal ? quantity.value : '—',
    subtotal: money.format(subtotal / 100),
    freight: shipping.value ? money.format(freight / 100) : 'A definir',
    total: money.format((subtotal + freight) / 100),
    payment: payment.value ? payment.selectedOptions[0].textContent : 'A definir',
  };
}

function listingWizardValues(form, money) {
  const { title, district, area, photos, price } = form.elements;
  const filled = [title, district, area, photos, price].filter(field => field.value.trim() && field.validity.valid).length;
  return {
    title: title.value.trim() || 'Título do anúncio',
    district: district.value ? district.selectedOptions[0].textContent : '—',
    area: area.value && area.validity.valid ? area.value + ' m²' : '—',
    photos: photos.value ? photos.selectedOptions[0].textContent : '—',
    price: price.value && price.validity.valid ? money.format(price.valueAsNumber) : '—',
    filled,
    completeness: filled + ' de 5 campos preenchidos',
  };
}

function dealWizardValues(form, money) {
  const { customer, scope, team, budget, deadline } = form.elements;
  return {
    customer: customer.value ? customer.selectedOptions[0].textContent : '—',
    scope: scope.value.trim() || '—',
    team: team.value ? team.selectedOptions[0].textContent : '—',
    budget: budget.value && budget.validity.valid ? money.format(budget.valueAsNumber) : '—',
    deadline: deadline.value ? deadline.selectedOptions[0].textContent : '—',
  };
}

function mountCatalogWizard(root, signal) {
  const scope = root.querySelector('[data-catalog-wizard]');
  if (!scope) return;
  const form = scope.querySelector('[data-nexus-wizard]');
  const [readValues, done] = {
    checkout: [checkoutWizardValues, 'Pedido fictício confirmado.'],
    listing: [listingWizardValues, 'Anúncio de exemplo publicado nesta demonstração.'],
    deal: [dealWizardValues, 'Proposta fictícia registrada.'],
  }[scope.dataset.catalogWizard];
  const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const fields = root.querySelectorAll('[data-catalog-wizard-value]');
  const status = form.querySelector('[data-wizard-status]');
  const confirmation = root.querySelector('[data-checkout-confirmation]');
  const progress = root.querySelector('[data-catalog-wizard-progress]');
  const description = form.elements.namedItem('title') || form.elements.namedItem('scope');

  function render() {
    const values = readValues(form, money);
    for (const field of fields) field.textContent = values[field.dataset.catalogWizardValue];
    if (progress) progress.value = values.filled;
  }
  function validateDescription() {
    description.setCustomValidity(description.value && !description.value.trim() ? 'Preencha o campo com um texto.' : '');
  }

  form.addEventListener('input', () => {
    if (description) validateDescription();
    if (confirmation) confirmation.textContent = '';
    render();
  }, { signal });
  if (description) form.addEventListener('submit', validateDescription, { capture: true, signal });
  if (confirmation) form.querySelector('[data-wizard-back]').addEventListener('click', () => {
    confirmation.textContent = '';
  }, { signal });
  form.addEventListener('nexus:wizard-complete', () => {
    status.textContent = done;
    if (confirmation) confirmation.textContent = status.textContent;
  }, { signal });
  render();
}

function mountContextInvites(dialog, inline, signal) {
  const group = dialog.querySelector('[data-context-invites]');
  const email = group.querySelector('[data-context-email]');
  const list = group.querySelector('[data-context-tags]');
  const addresses = new Set();

  function render() {
    const doc = group.ownerDocument;
    list.replaceChildren(...[...addresses].map(address => {
      const item = doc.createElement('li');
      const remove = doc.createElement('button');
      remove.type = 'button';
      remove.className = 'btn btn-outline-secondary btn-sm';
      remove.dataset.contextRemove = address;
      remove.textContent = 'Remover ' + address;
      item.append(remove);
      return item;
    }));
  }
  function add() {
    const address = email.value.trim().toLowerCase();
    if (!email.reportValidity() || !isDemoEmail(address)) {
      inline.textContent = 'Informe um endereço fictício terminado em example.invalid.';
      email.focus();
      return false;
    }
    addresses.add(address);
    email.value = '';
    render();
    inline.textContent = address + ' adicionado.';
    email.focus();
    return true;
  }

  group.querySelector('[data-context-add]').addEventListener('click', add, { signal });
  email.addEventListener('keydown', event => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    add();
  }, { signal });
  list.addEventListener('click', event => {
    const remove = event.target.closest('[data-context-remove]');
    if (!remove) return;
    addresses.delete(remove.dataset.contextRemove);
    render();
    inline.textContent = 'Endereço removido.';
    email.focus();
  }, { signal });
  dialog.querySelector('form').addEventListener('submit', event => {
    if (event.submitter?.value === 'cancel') return;
    if (email.value && !add()) {
      event.preventDefault();
      return;
    }
    if (addresses.size) {
      event.preventDefault();
      const permission = dialog.querySelector('[name="role"]').selectedOptions[0].textContent;
      dialog.close(addresses.size + ' convite(s) fictício(s) com permissão de ' + permission + '.');
      return;
    }
    event.preventDefault();
    inline.textContent = 'Adicione pelo menos um e-mail de exemplo.';
    email.focus();
  }, { signal });
  return () => [...addresses].join(', ');
}

function mountContextStages(tour, signal) {
  const screens = [...tour.querySelectorAll('[data-context-stage]')];
  const previous = tour.querySelector('[data-context-step="-1"]');
  const next = tour.querySelector('[data-context-step="1"]');
  let current = 0;

  function show(index) {
    current = index;
    screens.forEach((screen, position) => { screen.hidden = position !== current; });
    previous.disabled = current === 0;
    next.disabled = current === screens.length - 1;
    screens[current].querySelector('h4').focus();
  }

  previous.addEventListener('click', () => show(current - 1), { signal });
  next.addEventListener('click', () => show(current + 1), { signal });
}

function mountContextDialog(region, signal) {
  const launcher = region.querySelector('[data-context-open]');
  const dialog = region.querySelector('dialog');
  const status = region.querySelector('[data-context-status]');
  const inline = dialog.querySelector('[data-context-inline]');
  const undo = region.querySelector('[data-context-undo]');
  const record = region.querySelector('[data-context-undo-record]');
  const browser = region.ownerDocument.defaultView;
  const tour = dialog.querySelector('[data-context-stages]');
  const link = dialog.querySelector('[data-context-link]');
  const files = dialog.querySelector('[data-context-files]');
  const commands = dialog.querySelector('[data-context-search]');
  const copy = dialog.querySelector('[data-context-copy]');
  const wizard = dialog.querySelector('[data-nexus-wizard]');
  const invited = dialog.querySelector('[data-context-invites]') ? mountContextInvites(dialog, inline, signal) : null;
  const edit = dialog.querySelector('[data-context-edit-field]')?.form;
  let savedValues;
  let timeout;

  if (tour) mountContextStages(tour, signal);
  if (wizard) wizard.addEventListener('nexus:wizard-complete', () => {
    dialog.returnValue = 'Agendamento fictício confirmado.';
  }, { signal });
  if (link) {
    const { permission, expiration } = dialog.querySelector('form').elements;
    const update = () => { link.textContent = 'https://example.invalid/revisao?acesso=' + ['leitura', 'comentario', 'edicao'][permission.value] +
      '&validade=' + ['7-dias', '30-dias', 'indefinida'][expiration.value]; };
    dialog.addEventListener('change', update, { signal });
    update();
  }
  if (files) files.addEventListener('change', () => {
    const names = [...files.files].map(file => file.name);
    dialog.querySelector('[data-context-file-list]').textContent = names.join(', ') || 'Nenhum arquivo selecionado.';
  }, { signal });
  if (commands) {
    const options = [...dialog.querySelectorAll('[data-context-commands] button')];
    commands.addEventListener('input', () => {
      const query = normalizeDemoSearch(commands.value.trim());
      for (const option of options) option.hidden = !normalizeDemoSearch(option.textContent).includes(query);
      dialog.querySelector('[data-context-search-empty]').hidden = options.some(option => !option.hidden);
    }, { signal });
    commands.addEventListener('keydown', event => {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      options.find(option => !option.hidden)?.click();
    }, { signal });
  }
  if (copy) copy.addEventListener('click', async () => {
    const text = invited ? invited() : link?.textContent || copy.dataset.contextCopyText;
    if (!text) {
      inline.textContent = 'Adicione um endereço de exemplo para copiar.';
      return;
    }
    try {
      await browser.navigator.clipboard.writeText(text);
      inline.textContent = 'Texto copiado.';
    } catch {
      inline.textContent = 'Selecione para copiar: ' + text;
    }
  }, { signal });

  function endUndo() {
    browser.clearTimeout(timeout);
    if (undo && dialog.ownerDocument.activeElement === undo) (launcher.hidden ? status : launcher).focus();
    if (undo) undo.hidden = true;
  }

  launcher.addEventListener('click', () => {
    endUndo();
    dialog.returnValue = 'cancel';
    status.textContent = '';
    if (inline) inline.textContent = '';
    if (edit) savedValues = [...edit.querySelectorAll('input, select')].map(field => [field, field.value]);
    dialog.showModal();
    if (commands) commands.focus();
  }, { signal });
  dialog.querySelector('[data-context-close]').addEventListener('click', () => dialog.close('cancel'), { signal });
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    dialog.close('cancel');
  }, { signal });
  dialog.addEventListener('close', () => {
    const result = dialog.returnValue || 'cancel';
    if (result === 'Alterações fictícias descartadas.') dialog.querySelector('form').reset();
    if (result === 'cancel' && edit) {
      for (const [field, value] of savedValues) field.value = value;
    }
    if (wizard && result !== 'cancel') wizard.reset();
    status.textContent = result === 'cancel' ? 'Diálogo fechado.' : result;
    const doc = dialog.ownerDocument;
    if (doc.activeElement === doc.body || dialog.contains(doc.activeElement)) launcher.focus();
    if (!undo || result === 'cancel') return;
    record.hidden = true;
    launcher.hidden = true;
    undo.hidden = false;
    undo.focus();
    timeout = browser.setTimeout(() => {
      endUndo();
      status.textContent = 'Item fictício retirado. O prazo para desfazer terminou.';
    }, 8000);
  }, { signal });
  if (undo) undo.addEventListener('click', () => {
    launcher.hidden = false;
    endUndo();
    record.hidden = false;
    status.textContent = 'Item de exemplo restaurado.';
  }, { signal });
  signal.addEventListener('abort', () => browser.clearTimeout(timeout), { once: true });
}

function mountBasicPanels(root, signal) {
  const tasks = root.querySelector('[data-panel-tasks]');
  if (!tasks) return;
  rewriteDownloadLinks(root, 'data-example-file');
  const period = root.querySelector('[data-panel-period] select');
  const follow = root.querySelector('[data-panel-follow]');
  const setStatus = (name, message) => { root.querySelector('[data-panel-state="' + name + '"]').textContent = message; };
  const updateTasks = () => setStatus('tasks', tasks.querySelectorAll(':checked').length + ' de 5 tarefas concluídas.');
  const updatePeriod = () => setStatus('period', [2, 8, 24][Number(period.value)] + ' entregas no período.');
  tasks.addEventListener('change', updateTasks, { signal });
  period.addEventListener('change', updatePeriod, { signal });
  follow.addEventListener('click', () => {
    const active = follow.getAttribute('aria-pressed') !== 'true';
    follow.setAttribute('aria-pressed', String(active));
    setStatus('follow', active ? 'Acompanhamento ativado.' : 'Acompanhamento desativado.');
  }, { signal });
  for (const button of root.querySelectorAll('[data-panel-resolve]')) {
    button.addEventListener('click', () => setStatus(button.dataset.panelGroup, button.dataset.panelResolve), { signal });
  }
  updateTasks();
  updatePeriod();
  setStatus('loading', 'Aguardando o carregamento de projetos.');
  setStatus('error', 'O exemplo de atualização falhou.');
  setStatus('portal', 'Portal inativo.');
}

function mountPanelCommands(form, signal) {
  const status = form.querySelector('[data-panel-command-status]');
  const decision = form.querySelector('[data-panel-decision]');
  const config = form.querySelector('[data-panel-config]');

  form.addEventListener('click', event => {
    const preset = event.target.closest('[data-panel-preset]');
    if (!preset) return;
    const field = form.elements.namedItem(preset.dataset.panelPreset);
    field.value = preset.dataset.panelText;
    field.setCustomValidity('');
    field.focus();
  }, { signal });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const command = event.submitter;
    if (!command) return;
    const values = new FormData(form);
    const selected = [...form.querySelectorAll('input[name="files"]:checked')];
    const change = command.dataset.commandChange;
    if ((change === 'remove-files' || change === 'mark-files') && selected.length === 0) {
      status.textContent = 'Selecione pelo menos um arquivo.';
      form.querySelector('input[name="files"]:not(:disabled)')?.focus();
      return;
    }
    if (change === 'remove-files') {
      for (const field of selected) {
        field.checked = false;
        field.disabled = true;
        const label = field.closest('label');
        label.hidden = true;
        label.classList.remove('d-block');
      }
    } else if (change === 'mark-files') {
      for (const field of selected) field.checked = false;
    } else if (change === 'toggle-config') {
      config.hidden = !config.hidden;
      command.textContent = config.hidden ? 'Exibir configuração' : 'Ocultar configuração';
      status.textContent = config.hidden ? 'Configuração de exemplo oculta.' : 'Configuração de exemplo visível.';
      return;
    } else if (change && decision) {
      decision.textContent = change;
    }

    status.textContent = command.value.replace(/\{(\w+)\}/g, (_, name) => {
      if (name === 'setupCount') return values.getAll('setup').length;
      return values.getAll(name).map(value => String(value).trim()).join(', ');
    });
  }, { signal });

  for (const field of form.querySelectorAll('textarea[required]')) {
    field.addEventListener('input', () => {
      field.setCustomValidity(field.value && !field.value.trim() ? 'Digite uma mensagem.' : '');
    }, { signal });
  }
}

function mountPanelForecast(form, signal) {
  const { people, price, contracts } = form.elements;
  const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  const percent = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 });
  const metrics = ['revenue', 'cost', 'margin'].map(id => form.querySelector('[data-forecast-' + id + ']'));
  const status = form.querySelector('[data-forecast-status]');

  function render(message = '') {
    const valid = [people, price, contracts].every(field => field.validity.valid);
    if (!valid) {
      for (const metric of metrics) metric.textContent = '—';
      status.textContent = 'Revise os valores do cenário.';
      return;
    }
    const revenue = (contracts.valueAsNumber * 6000 + people.valueAsNumber * 9000) * (100 + price.valueAsNumber) / 100;
    const cost = people.valueAsNumber * 7000 + 1000;
    const values = [currency.format(revenue), currency.format(cost), percent.format((revenue - cost) / revenue)];
    metrics.forEach((metric, index) => { metric.textContent = values[index]; });
    status.textContent = message;
  }

  form.addEventListener('input', () => render('Cenário recalculado.'), { signal });
  form.querySelector('[data-forecast-reset]').addEventListener('click', () => {
    form.reset();
    render('Cenário inicial restaurado.');
  }, { signal });
  form.addEventListener('submit', event => event.preventDefault(), { signal });
  render();
}

function mountReportPanels(root, signal) {
  for (const command of root.querySelectorAll('[data-panel-command-form]')) mountPanelCommands(command, signal);
  for (const forecast of root.querySelectorAll('[data-panel-forecast]')) mountPanelForecast(forecast, signal);
  root.querySelectorAll('[data-panel-toggle]').forEach(button => button.addEventListener('click', () => {
    const pressed = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!pressed));
    button.closest('.nexus-widgets').querySelector('[data-dashboard-status]').textContent =
      pressed ? button.dataset.panelInactive : button.dataset.panelToggle;
  }, { signal }));
  const seats = root.querySelector('[data-panel-seats]');
  if (seats) {
    const output = seats.querySelector('[data-seat-count]');
    const controls = seats.querySelectorAll('[data-seat-step]');
    let count = 5;
    for (const button of controls) button.addEventListener('click', () => {
      count += Number(button.dataset.seatStep);
      output.textContent = String(count);
      controls[0].disabled = count <= 1;
      controls[1].disabled = count >= 10;
      seats.querySelector('[data-dashboard-status]').textContent = count + (count === 1 ? ' vaga contratada.' : ' vagas contratadas.');
    }, { signal });
  }
  const notifications = root.querySelector('[data-panel-notifications]');
  if (notifications) notifications.querySelector('[data-panel-read-all]').addEventListener('click', () => {
    notifications.querySelector('[data-panel-unread]').textContent = 'Nenhuma notificação não lida';
    notifications.querySelector('[data-dashboard-status]').textContent = 'As três notificações de exemplo foram marcadas como lidas.';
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
  mountCommerce(root, signal);
  mountSellerReview(root, signal);
  mountMail(root, signal);
  mountFileDemo(root, signal);
  mountPosDemo(root, signal);
  mountChatDemo(root, signal);
  mountEditorial(root, signal);
  mountAgenda(root, signal);
  mountClientRecord(root, signal);
  mountAccountRecord(root, signal);
  mountUserSettings(root, signal);
  for (const scope of root.querySelectorAll('[data-community-directory]')) mountCommunityDirectory(scope, signal);
  mountCommunityConnections(root, signal);
  mountCommunityProfile(root, signal);
  mountPersonalDirectory(root, signal);
  mountPersonalAccount(root, signal);
  mountGuidedPersonalProfile(root, signal);
  mountGuidedPassword(root, signal);
  mountBlogReading(root, signal);
  mountBlogEditor(root, signal);
  mountServiceRecovery(root, signal);
  mountServiceMaintenance(root, signal);
  mountServiceLaunch(root, signal);
  mountServiceEnrollments(root, signal);
  mountDemoAccess(root, signal);
  mountHelpQuestions(root, signal);
  mountPriceComparison(root, signal);
  mountDemoInvoices(root, signal);
  mountAuthDemo(root, signal);
  mountAuthRecovery(root, signal);
  mountTwoStepDemo(root, signal);
  mountCatalogWizard(root, signal);
  for (const context of root.querySelectorAll('[data-context-dialog]')) mountContextDialog(context, signal);
  mountBasicPanels(root, signal);
  mountReportPanels(root, signal);
  for (const scope of root.querySelectorAll('[data-sale-example]')) mountSale(scope, signal);
  for (const scope of root.querySelectorAll('[data-nexus-records]')) mountRecords(scope, signal);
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
