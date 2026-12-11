function bindSwitches(root, signal) {
  const dialog = root.querySelector('dialog');
  const confirmation = root.querySelector('[data-confirm-switch]');
  function refresh() {
    const master = root.querySelector('[data-switch-master]');
    const dependents = root.querySelector('[data-switch-dependents]');
    if (master && dependents) dependents.disabled = !master.checked;
    for (const label of root.querySelectorAll('[data-switch-state]')) {
      label.textContent = label.closest('label').querySelector('input').checked ? 'Ativo' : 'Inativo';
    }
  }
  root.addEventListener('change', event => {
    if (event.target === confirmation && !confirmation.checked) {
      confirmation.checked = true;
      dialog.returnValue = '';
      dialog.showModal();
    }
    refresh();
  }, { signal });
  dialog?.addEventListener('close', () => {
    if (dialog.returnValue === 'confirm') confirmation.checked = false;
    root.querySelector('[role="status"]').textContent = confirmation.checked
      ? 'A configuração fictícia continua ativa.' : 'Configuração fictícia desativada.';
    refresh();
    confirmation.focus();
  }, { signal });
  refresh();
}

function bindStepper(root, signal) {
  const input = root.querySelector('input');
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-step]');
    if (!button) return;
    const previous = input.value;
    if (button.dataset.step === 'up') input.stepUp();
    else input.stepDown();
    if (input.value !== previous) input.dispatchEvent(new Event('input', { bubbles: true }));
  }, { signal });
}

function bindColor(root, signal) {
  const native = root.querySelector('input[type="color"]');
  const hex = root.querySelector('input[type="text"]');
  const status = root.querySelector('[role="status"]');
  function update(value) {
    native.value = value;
    hex.value = value;
    hex.setCustomValidity('');
    for (const button of root.querySelectorAll('[data-color-value]')) {
      button.setAttribute('aria-pressed', String(button.dataset.colorValue === value));
    }
    status.textContent = 'Cor selecionada: ' + value + '.';
  }
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-color-value]');
    if (button) update(button.dataset.colorValue);
  }, { signal });
  native.addEventListener('input', () => update(native.value), { signal });
  hex.addEventListener('input', () => {
    const value = hex.value.trim().toLowerCase();
    if (/^#[a-f0-9]{6}$/.test(value)) update(value);
    else {
      hex.setCustomValidity('Informe # seguido de seis caracteres hexadecimais.');
      status.textContent = 'Informe # seguido de seis caracteres hexadecimais.';
    }
  }, { signal });
}

function bindPin(form, signal) {
  const fields = [...form.querySelectorAll('input')];
  const status = form.querySelector('[role="status"]');
  function distribute(start, value) {
    const digits = value.replace(/[^0-9]/g, '');
    for (const [offset, digit] of [...digits].slice(0, fields.length - start).entries()) fields[start + offset].value = digit;
    fields[Math.min(start + digits.length, fields.length - 1)].focus();
  }
  fields.forEach((field, index) => {
    field.addEventListener('input', () => {
      const digits = field.value.replace(/[^0-9]/g, '');
      field.value = '';
      if (digits) distribute(index, digits);
    }, { signal });
    field.addEventListener('paste', event => {
      event.preventDefault();
      distribute(index, event.clipboardData.getData('text/plain'));
    }, { signal });
    field.addEventListener('keydown', event => {
      if (event.key === 'Backspace' && !field.value && index) fields[index - 1].focus();
    }, { signal });
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    status.textContent = 'Código de demonstração preenchido.';
  }, { signal });
}

function bindSampleToken(root, signal) {
  const field = root.querySelector('input');
  const show = root.querySelector('[data-token-action="show"]');
  const status = root.querySelector('[role="status"]');
  function reveal(active) {
    field.type = active ? 'text' : 'password';
    show.setAttribute('aria-pressed', String(active));
  }
  root.addEventListener('click', async event => {
    const action = event.target.closest('[data-token-action]')?.dataset.tokenAction;
    if (action === 'show') reveal(field.type === 'password');
    if (action === 'new') {
      field.value = 'DEMO-' + crypto.randomUUID().slice(0, 8).toUpperCase();
      status.textContent = 'Novo valor fictício gerado.';
    }
    if (action === 'copy') {
      try {
        await navigator.clipboard.writeText(field.value);
        status.textContent = 'Valor fictício copiado.';
      } catch {
        reveal(true);
        field.focus();
        field.select();
        status.textContent = 'Valor selecionado para cópia manual.';
      }
    }
  }, { signal });
}

function bindInlineEdit(root, signal) {
  const display = root.querySelector('[data-edit-value]');
  const opener = root.querySelector('[data-edit-open]');
  const form = root.querySelector('form');
  const field = form.querySelector('input');
  const status = root.querySelector('[role="status"]');
  function close() {
    form.hidden = true;
    opener.hidden = false;
    opener.focus();
  }
  opener.addEventListener('click', () => {
    field.value = display.textContent;
    form.hidden = false;
    opener.hidden = true;
    field.focus();
  }, { signal });
  form.querySelector('[data-edit-cancel]').addEventListener('click', close, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!field.value.trim()) return;
    display.textContent = field.value.trim();
    status.textContent = 'Valor atualizado na demonstração.';
    close();
  }, { signal });
}

function bindSignature(root, signal) {
  const canvas = root.querySelector('canvas');
  const context = canvas.getContext('2d');
  if (!context) return;
  const input = root.querySelector('input');
  const status = root.querySelector('[role="status"]');
  const download = root.querySelector('[data-sign-action="download"]');
  const undo = root.querySelector('[data-sign-action="undo"]');
  const strokes = [];
  let current;
  let pointer;
  function render() {
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = context.strokeStyle = '#182836';
    context.lineWidth = 3;
    context.lineCap = 'round';
    context.font = '30px cursive';
    context.fillText(input.value.trim(), 16, canvas.height - 22, canvas.width - 32);
    for (const stroke of current ? [...strokes, current] : strokes) {
      context.beginPath();
      context.moveTo(...stroke[0]);
      context.lineTo(stroke[0][0] + 0.01, stroke[0][1]);
      stroke.slice(1).forEach(point => context.lineTo(...point));
      context.stroke();
    }
    undo.disabled = !strokes.length;
    download.disabled = !strokes.length && !input.value.trim();
  }
  function coordinates(event) {
    const rect = canvas.getBoundingClientRect();
    return [(event.clientX - rect.left) * canvas.width / rect.width, (event.clientY - rect.top) * canvas.height / rect.height];
  }
  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0 || current) return;
    pointer = event.pointerId;
    canvas.setPointerCapture(pointer);
    current = [coordinates(event)];
    render();
  }, { signal });
  canvas.addEventListener('pointermove', event => {
    if (!current || event.pointerId !== pointer) return;
    current.push(coordinates(event));
    render();
  }, { signal });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(type, event => {
      if (!current || event.pointerId !== pointer) return;
      if (type === 'pointerup') {
        strokes.push(current);
        status.textContent = 'Traço adicionado.';
      }
      current = undefined;
      render();
    }, { signal });
  }
  input.addEventListener('input', render, { signal });
  root.addEventListener('click', event => {
    const action = event.target.closest('[data-sign-action]')?.dataset.signAction;
    if (action === 'undo') {
      strokes.pop();
      status.textContent = 'Último traço removido.';
    }
    if (action === 'clear') {
      strokes.length = 0;
      input.value = '';
      status.textContent = 'Assinatura limpa.';
    }
    if (action === 'download') {
      const link = root.ownerDocument.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = 'assinatura-demonstracao.png';
      link.click();
      status.textContent = 'PNG preparado para download.';
    }
    render();
  }, { signal });
  render();
}

const dateLabel = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeZone: 'UTC' });
function bindDateRange(root, signal) {
  const [start, end] = root.querySelectorAll('input');
  const status = root.querySelector('[role="status"]');
  function update() {
    end.min = start.value;
    start.max = end.value;
    const reversed = Boolean(start.value && end.value && start.value > end.value);
    end.setCustomValidity(reversed ? 'A data final deve ser igual ou posterior à inicial.' : '');
    status.textContent = reversed ? end.validationMessage
      : start.value && end.value ? 'Intervalo selecionado: ' + dateLabel.format(new Date(start.value)) + ' a ' + dateLabel.format(new Date(end.value)) + '.' : '';
  }
  root.addEventListener('input', update, { signal });
  update();
}

function bindDateRules(root, signal) {
  const weekday = root.querySelector('[data-weekday]');
  const multi = root.querySelector('[data-multi-date]');
  const list = root.querySelector('ul');
  const status = root.querySelector('[role="status"]');
  weekday.addEventListener('input', () => {
    const invalid = weekday.value && [0, 6].includes(new Date(weekday.value).getUTCDay());
    weekday.setCustomValidity(invalid ? 'Escolha um dia útil, de segunda a sexta.' : '');
    if (invalid) weekday.setAttribute('aria-invalid', 'true');
    else weekday.removeAttribute('aria-invalid');
    status.textContent = invalid ? weekday.validationMessage : weekday.value ? 'Dia útil selecionado.' : '';
  }, { signal });
  root.querySelector('[data-add-date]').addEventListener('click', () => {
    if (!multi.reportValidity()) return;
    if ([...list.children].some(item => item.dataset.date === multi.value)) {
      status.textContent = 'Essa data já está na lista.';
      return;
    }
    const item = root.ownerDocument.createElement('li');
    item.dataset.date = multi.value;
    const remove = root.ownerDocument.createElement('button');
    remove.type = 'button';
    remove.className = 'btn btn-outline-secondary btn-sm';
    remove.textContent = 'Remover ' + dateLabel.format(new Date(multi.value));
    remove.addEventListener('click', () => {
      item.remove();
      multi.focus();
      status.textContent = 'Data removida.';
    }, { signal });
    item.append(remove);
    list.append(item);
    status.textContent = 'Data adicionada.';
    multi.value = '';
    multi.focus();
  }, { signal });
}

function bindInlineCalendar(root, signal) {
  const month = root.querySelector('[data-calendar-month]');
  const year = root.querySelector('[data-calendar-year]');
  const days = root.querySelector('[data-calendar-days]');
  const status = root.querySelector('[role="status"]');
  let selected;
  function render() {
    const first = new Date(Date.UTC(Number(year.value), Number(month.value), 1));
    const size = new Date(Date.UTC(Number(year.value), Number(month.value) + 1, 0)).getUTCDate();
    days.replaceChildren();
    for (let i = 0; i < first.getUTCDay(); i++) {
      const spacer = root.ownerDocument.createElement('span');
      spacer.setAttribute('aria-hidden', 'true');
      days.append(spacer);
    }
    for (let day = 1; day <= size; day++) {
      const date = new Date(Date.UTC(Number(year.value), Number(month.value), day));
      const button = root.ownerDocument.createElement('button');
      button.type = 'button';
      button.className = 'btn btn-outline-secondary btn-sm';
      button.textContent = day;
      button.dataset.calendarDate = date.toISOString();
      button.setAttribute('aria-label', dateLabel.format(date));
      button.setAttribute('aria-pressed', String(button.dataset.calendarDate === selected));
      days.append(button);
    }
  }
  month.addEventListener('change', render, { signal });
  year.addEventListener('change', render, { signal });
  days.addEventListener('click', event => {
    const button = event.target.closest('[data-calendar-date]');
    if (!button) return;
    days.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
    selected = button.dataset.calendarDate;
    button.setAttribute('aria-pressed', 'true');
    status.textContent = 'Data selecionada: ' + dateLabel.format(new Date(selected)) + '.';
  }, { signal });
  render();
}

export function mountFieldExtras(root) {
  const controller = new AbortController();
  for (const [selector, bind] of [
    ['switches', bindSwitches], ['stepper', bindStepper], ['color', bindColor], ['pin', bindPin],
    ['sample-token', bindSampleToken], ['inline-edit', bindInlineEdit], ['signature', bindSignature],
    ['date-range', bindDateRange], ['date-rules', bindDateRules], ['inline-calendar', bindInlineCalendar],
  ]) {
    for (const element of root.querySelectorAll('[data-nexus-' + selector + ']')) bind(element, controller.signal);
  }
  return () => controller.abort();
}
