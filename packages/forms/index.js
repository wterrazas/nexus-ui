function bindPassword(root, signal) {
  const input = root.querySelector('input');
  const toggle = root.querySelector('button');
  toggle.addEventListener('click', () => {
    const revealed = input.type === 'password';
    input.type = revealed ? 'text' : 'password';
    toggle.setAttribute('aria-pressed', String(revealed));
  }, { signal });
}

function bindCode(form, signal) {
  const input = form.querySelector('input');
  const status = form.querySelector('[role="status"]');
  form.addEventListener('submit', event => {
    event.preventDefault();
    status.textContent = 'Código aplicado na demonstração: ' + input.value.trim() + '.';
  }, { signal });
}

function bindOptionSearch(root, signal) {
  const search = root.querySelector('input');
  const select = root.querySelector('select');
  const status = root.querySelector('[role="status"]');
  const options = [...select.options].filter(option => option.value);
  const groups = [...select.querySelectorAll('optgroup')];
  const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  search.addEventListener('input', () => {
    const term = normalize(search.value.trim());
    let matches = 0;
    for (const option of options) {
      const matched = normalize(option.textContent + ' ' + option.parentElement.label).includes(term);
      if (option.selected && !matched) select.value = '';
      option.hidden = option.disabled = !matched;
      if (matched) matches++;
    }
    for (const group of groups) group.hidden = !group.querySelector('option:not([hidden])');
    select.disabled = matches === 0;
    status.textContent = matches ? matches + (matches === 1 ? ' fuso encontrado.' : ' fusos encontrados.') : 'Nenhum fuso encontrado.';
  }, { signal });
}

function bindDependent(root, signal) {
  const parent = root.querySelector('[data-parent-select]');
  const child = root.querySelector('[data-child-select]');
  const status = root.querySelector('[role="status"]');
  const options = [...child.options].filter(option => option.dataset.parentChoice);
  function update() {
    child.value = '';
    child.disabled = !parent.value;
    for (const option of options) option.hidden = option.disabled = option.dataset.parentChoice !== parent.value;
    status.textContent = parent.value
      ? 'Cidades de ' + parent.selectedOptions[0].textContent + ' disponíveis.'
      : 'Escolha um país para habilitar a lista de cidades.';
  }
  parent.addEventListener('change', update, { signal });
  update();
}

function bindChannels(root, signal) {
  const status = root.querySelector('[role="status"]');
  function update() {
    const values = [...root.querySelectorAll('input:checked')].map(input => input.value);
    status.textContent = values.length ? 'Canais selecionados: ' + values.join(', ') + '.' : 'Nenhum canal selecionado.';
  }
  root.addEventListener('change', update, { signal });
  update();
}

function bindCheckGroup(root, signal) {
  const all = root.querySelector('[data-check-all]');
  const items = [...root.querySelectorAll('[data-check-item]:enabled')];
  const status = root.querySelector('[role="status"]');
  function update() {
    const selected = items.filter(item => item.checked).length;
    all.checked = selected === items.length && selected > 0;
    all.indeterminate = selected > 0 && selected < items.length;
    if (status) status.textContent = selected + ' de ' + items.length + ' selecionados.';
  }
  root.addEventListener('change', event => {
    if (event.target === all) items.forEach(item => { item.checked = all.checked; });
    update();
  }, { signal });
  root.closest('form')?.addEventListener('reset', () => queueMicrotask(update), { signal });
  update();
}

export function mountForms(root) {
  const controller = new AbortController();
  for (const [selector, bind] of [
    ['[data-nexus-password]', bindPassword], ['[data-nexus-apply-code]', bindCode],
    ['[data-nexus-option-search]', bindOptionSearch], ['[data-nexus-dependent-select]', bindDependent],
    ['[data-nexus-channels]', bindChannels], ['[data-nexus-check-group]', bindCheckGroup],
  ]) {
    for (const element of root.querySelectorAll(selector)) bind(element, controller.signal);
  }
  return () => controller.abort();
}
