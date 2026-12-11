const numberFormat = new Intl.NumberFormat('pt-BR');
const moneyFormat = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function mountRangeControls(root, signal) {
  const sliders = [...root.querySelectorAll('input[type="range"]')];
  const fields = [...root.querySelectorAll('input[type="number"]')];
  const outputs = [...root.querySelectorAll('output')];
  function render() {
    sliders.forEach((slider, index) => {
      const value = Number(slider.value);
      const format = slider.dataset.format === 'currency' ? moneyFormat : numberFormat;
      const label = slider.dataset.labels?.split('|')[value] ?? (format.format(value) + (slider.dataset.unit ?? ''));
      outputs[index].value = label;
      slider.setAttribute('aria-valuetext', label);
      if (fields[index]) fields[index].value = slider.value;
      if (slider.hasAttribute('data-preview')) root.style.setProperty('--range-preview', value + 'px');
    });
    const zone = root.querySelector('[data-range-zone]');
    if (zone) zone.textContent = Number(sliders[0].value) > Number(zone.dataset.rangeZone) ? 'Acima do orçamento previsto' : 'Dentro do orçamento previsto';
  }
  function change(index, value) {
    const slider = sliders[index];
    if (!Number.isFinite(value)) return;
    if (root.hasAttribute('data-range-pair')) {
      value = index === 0 ? Math.min(value, Number(sliders[1].value)) : Math.max(value, Number(sliders[0].value));
    }
    slider.value = value;
    render();
  }
  sliders.forEach((slider, index) => slider.addEventListener('input', () => change(index, Number(slider.value)), { signal }));
  fields.forEach((field, index) => field.addEventListener('change', () => {
    if (field.value !== '') change(index, field.valueAsNumber);
    else render();
  }, { signal }));
  root.querySelectorAll('[data-range-preset]').forEach(button => button.addEventListener('click', () => {
    button.dataset.rangePreset.split(',').forEach((value, index) => { sliders[index].value = value; });
    render();
  }, { signal }));
  render();
}

const supportedImages = new Set(['image/png', 'image/jpeg', 'image/webp']);
const maximumSize = 5 * 1024 * 1024;
function sampleImage(index, document) {
  return new Promise(resolve => {
    const canvas = document.createElement('canvas');
    canvas.width = 180;
    canvas.height = 120;
    const drawing = canvas.getContext('2d');
    drawing.fillStyle = index ? '#284463' : '#156b7a';
    drawing.fillRect(0, 0, 180, 120);
    drawing.fillStyle = '#ecf5ff';
    drawing.fillRect(18, 22, 144, 12);
    drawing.fillRect(18, 48, 86, 7);
    drawing.fillRect(18, 65, 122, 7);
    canvas.toBlob(blob => resolve(new File([blob], 'modelo-' + (index + 1) + '.png', { type: 'image/png' })));
  });
}

function mountUpload(root, signal) {
  const document = root.ownerDocument;
  const mode = root.dataset.nexusUpload;
  const input = root.querySelector('input[type="file"]');
  const list = root.querySelector('[data-upload-list]');
  const status = root.querySelector('[role="status"]');
  const drop = root.querySelector('[data-upload-drop]');
  const images = mode === 'images' || mode === 'avatar';
  const limit = mode === 'avatar' ? 1 : 6;
  let entries = [];
  function release() {
    for (const entry of entries) if (entry.url) URL.revokeObjectURL(entry.url);
    entries = [];
  }
  function render() {
    list.replaceChildren();
    entries.forEach((entry, index) => {
      const item = document.createElement('li');
      if (entry.url) {
        const image = document.createElement('img');
        image.src = entry.url;
        image.alt = mode === 'avatar' ? 'Prévia da imagem de perfil' : '';
        item.append(image);
      }
      const text = document.createElement('span');
      text.textContent = entry.file.name;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'btn btn-outline-secondary btn-sm';
      remove.textContent = 'Remover';
      remove.setAttribute('aria-label', 'Remover ' + entry.file.name);
      remove.addEventListener('click', () => {
        if (entry.url) URL.revokeObjectURL(entry.url);
        entries.splice(index, 1);
        render();
        (list.querySelectorAll('button')[Math.min(index, entries.length - 1)] ?? input).focus();
        status.textContent = 'Arquivo removido.';
      }, { signal });
      item.append(text, remove);
      list.append(item);
    });
  }
  function add(files) {
    let rejected = 0;
    let accepted = 0;
    for (const file of files) {
      if (file.size > maximumSize || (images && !supportedImages.has(file.type))) {
        rejected++;
        continue;
      }
      if (limit === 1) release();
      else if (entries.length >= limit) {
        rejected++;
        continue;
      }
      entries.push({ file, url: images ? URL.createObjectURL(file) : undefined });
      accepted++;
    }
    render();
    status.textContent = accepted + ' arquivo(s) adicionado(s).' +
      (rejected ? ' ' + rejected + ' recusado(s). Confira o formato, o limite de 5 MB por arquivo e o total permitido.' : '');
  }
  input.addEventListener('change', () => { add(input.files); input.value = ''; }, { signal });
  if (drop) {
    drop.addEventListener('dragover', event => {
      if (!event.dataTransfer.types.includes('Files')) return;
      event.preventDefault();
      drop.dataset.dragging = '';
    }, { signal });
    drop.addEventListener('dragleave', () => { delete drop.dataset.dragging; }, { signal });
    drop.addEventListener('drop', event => {
      event.preventDefault();
      delete drop.dataset.dragging;
      add(event.dataTransfer.files);
    }, { signal });
  }
  root.querySelector('[data-upload-examples]')?.addEventListener('click', async () => {
    const examples = images
      ? await Promise.all([sampleImage(0, document), sampleImage(1, document)])
      : [new File(['Relatório fictício.'], 'relatorio.txt', { type: 'text/plain' }), new File(['Etapa,Estado\nRevisão,Concluída'], 'checklist.csv', { type: 'text/csv' })];
    if (!signal.aborted) add(examples);
  }, { signal });
  root.querySelector('[data-upload-message]')?.addEventListener('submit', event => {
    event.preventDefault();
    release();
    event.currentTarget.reset();
    render();
    status.textContent = 'Mensagem fictícia enviada na demonstração.';
  }, { signal });
  signal.addEventListener('abort', release, { once: true });
  if (mode === 'message') add([new File([''], 'briefing.txt'), new File([''], 'cronograma.csv')]);
}

function mountVerticalForm(form, signal) {
  const status = form.querySelector('[role="status"]');
  const dialog = form.closest('dialog');
  form.addEventListener('submit', event => {
    event.preventDefault();
    status.textContent = form.dataset.nexusVerticalForm;
    if (dialog) dialog.close('submitted');
  }, { signal });
  form.addEventListener('reset', () => { status.textContent = ''; }, { signal });
}

function mountFormDialog(root, signal) {
  const dialog = root.querySelector('dialog');
  const open = root.querySelector('[data-open-vertical-dialog]');
  const status = root.querySelector('[data-dialog-result]');
  open.addEventListener('click', () => {
    dialog.returnValue = '';
    status.textContent = '';
    dialog.showModal();
  }, { signal });
  dialog.querySelector('[data-close-vertical-dialog]').addEventListener('click', () => dialog.close(), { signal });
  dialog.addEventListener('close', () => {
    if (dialog.returnValue === 'submitted') {
      status.textContent = root.dataset.dialogSuccess || 'Convite fictício preparado.';
      dialog.querySelector('form').reset();
    }
    open.focus();
  }, { signal });
}

function mountRepeatable(root, signal) {
  const template = root.querySelector('template');
  const list = root.querySelector('[data-row-list]');
  const add = root.querySelector('[data-add-row]');
  const status = root.querySelector('[role="status"]');
  function addRow(focus) {
    const row = template.content.firstElementChild.cloneNode(true);
    list.append(row);
    if (focus) row.querySelector('input').focus();
  }
  add.addEventListener('click', () => {
    addRow(true);
    status.textContent = 'Linha adicionada.';
  }, { signal });
  list.addEventListener('click', event => {
    const remove = event.target.closest('[data-remove-row]');
    if (!remove) return;
    const row = remove.closest('[data-repeat-row]');
    const neighbor = row.nextElementSibling ?? row.previousElementSibling;
    row.remove();
    (neighbor?.querySelector('[data-remove-row]') ?? add).focus();
    status.textContent = 'Linha removida.';
  }, { signal });
  root.addEventListener('submit', event => {
    event.preventDefault();
    status.textContent = 'Itens fictícios registrados.';
  }, { signal });
  addRow(false);
}

function mountEditableSummary(root, signal) {
  const form = root.querySelector('form');
  const edit = root.querySelector('[data-summary-edit]');
  const display = root.querySelector('[data-summary-display]');
  const status = root.querySelector('[role="status"]');
  const fields = [...form.querySelectorAll('input')];
  const values = [...display.querySelectorAll('dd')];
  function close() {
    form.hidden = true;
    display.hidden = false;
    edit.focus();
  }
  edit.addEventListener('click', () => {
    fields.forEach((field, index) => { field.value = values[index].textContent; });
    display.hidden = true;
    form.hidden = false;
    fields[0].focus();
  }, { signal });
  form.querySelector('[data-summary-cancel]').addEventListener('click', close, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    fields.forEach((field, index) => { values[index].textContent = field.value.trim(); });
    status.textContent = 'Dados fictícios atualizados.';
    close();
  }, { signal });
}

function mountLiveSummary(form, signal) {
  function update() {
    for (const item of form.querySelectorAll('[data-summary-value]')) {
      const field = form.elements.namedItem(item.dataset.summaryValue);
      item.textContent = field.value || 'Não preenchido';
    }
  }
  form.addEventListener('input', update, { signal });
  form.addEventListener('reset', () => queueMicrotask(update), { signal });
  update();
}

function mountWizard(form, signal) {
  const panels = [...form.querySelectorAll('[data-wizard-panel]')];
  const markers = [...form.querySelectorAll('[data-wizard-marker]')];
  const previous = form.querySelector('[data-wizard-back]');
  const next = form.querySelector('[data-wizard-next]');
  const status = form.querySelector('[data-wizard-status]');
  const last = panels.length - 1;
  let current = 0;
  function show(moveFocus = false) {
    panels.forEach((panel, index) => {
      panel.hidden = panel.disabled = index !== current;
      if (!markers[index]) return;
      markers[index].dataset.stepState = index < current ? 'complete' : index === current ? 'current' : 'future';
      if (index === current) markers[index].setAttribute('aria-current', 'step');
      else markers[index].removeAttribute('aria-current');
    });
    previous.disabled = current === 0;
    next.textContent = current === last ? 'Concluir' : 'Avançar';
    for (const value of form.querySelectorAll('[data-wizard-value]')) {
      value.textContent = form.elements.namedItem(value.dataset.wizardValue)?.value || 'Não preenchido';
    }
    status.textContent = 'Etapa ' + (current + 1) + ' de ' + panels.length + '.';
    if (moveFocus) panels[current].querySelector('[data-step-heading]').focus();
  }
  previous.addEventListener('click', () => {
    if (current > 0) { current--; show(true); }
  }, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (current < last) {
      current++;
      show(true);
      return;
    }
    const dialog = form.closest('dialog');
    if (dialog) dialog.close('submitted');
    else status.textContent = 'Fluxo fictício concluído.';
  }, { signal });
  form.addEventListener('reset', () => queueMicrotask(() => { current = 0; show(); }), { signal });
  show();
}

export function mountFormWorkflows(root) {
  const controller = new AbortController();
  for (const [selector, mount] of [
    ['[data-nexus-ranges]', mountRangeControls], ['[data-nexus-upload]', mountUpload],
    ['[data-nexus-vertical-form]', mountVerticalForm], ['[data-nexus-vertical-dialog]', mountFormDialog],
    ['[data-nexus-repeatable]', mountRepeatable], ['[data-nexus-edit-summary]', mountEditableSummary],
    ['[data-nexus-live-summary]', mountLiveSummary], ['[data-nexus-wizard]', mountWizard],
  ]) {
    for (const element of root.querySelectorAll(selector)) mount(element, controller.signal);
  }
  return () => controller.abort();
}
