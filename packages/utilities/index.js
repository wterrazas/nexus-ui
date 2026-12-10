async function copyValue(field, status, value = field.value) {
  field.value = value;
  try {
    await navigator.clipboard.writeText(value);
    status.textContent = 'Copiado: ' + value;
  } catch {
    field.focus();
    field.select();
    status.textContent = 'Copie o valor selecionado com Ctrl+C ou ⌘C.';
  }
}

function mountCopy(root, signal) {
  const status = root.querySelector('[role="status"]');
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-copy-field]');
    const field = button && root.querySelector('#' + CSS.escape(button.dataset.copyField));
    if (field) copyValue(field, status);
  }, { signal });
}

function mountCounter(root, signal) {
  const button = root.querySelector('button');
  const value = root.querySelector('[data-counter-value]');
  const status = root.querySelector('[role="status"]');
  const total = Number(value.dataset.counterValue);
  const formatter = new Intl.NumberFormat('pt-BR');
  let frame;
  button.addEventListener('click', () => {
    cancelAnimationFrame(frame);
    status.textContent = '';
    const start = performance.now();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function tick(now) {
      const progress = reduced ? 1 : Math.min((now - start) / 850, 1);
      value.textContent = formatter.format(Math.round(total * progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
      else status.textContent = 'Contagem concluída.';
    }
    frame = requestAnimationFrame(tick);
  }, { signal });
  signal.addEventListener('abort', () => cancelAnimationFrame(frame), { once: true });
}

function mountRelativeTime(root, signal) {
  const formatter = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto' });
  const absolute = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  const started = Date.now();
  const entries = [...root.querySelectorAll('time')].map(element => ({
    element, timestamp: started + Number(element.dataset.relativeMinutes) * 60_000,
  }));
  function update() {
    for (const { element, timestamp } of entries) {
      const date = new Date(timestamp);
      const minutes = Math.round((timestamp - Date.now()) / 60_000);
      const magnitude = Math.abs(minutes);
      const [unit, divisor] = magnitude >= 1440 ? ['day', 1440] : magnitude >= 60 ? ['hour', 60] : ['minute', 1];
      element.dateTime = date.toISOString();
      element.textContent = formatter.format(Math.round(minutes / divisor), unit);
      element.title = absolute.format(date);
    }
  }
  update();
  const timer = setInterval(update, 30_000);
  signal.addEventListener('abort', () => clearInterval(timer), { once: true });
}

function mountExcerpt(root, signal) {
  const button = root.querySelector('button');
  const excerpt = root.querySelector('[data-excerpt]');
  const full = root.querySelector('[data-full-text]');
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    button.textContent = expanded ? 'Expandir texto' : 'Recolher texto';
    excerpt.hidden = !expanded;
    full.hidden = expanded;
  }, { signal });
}

function mountFormat(root, signal) {
  const result = root.querySelector('output');
  const raw = Number(result.dataset.formatAmount);
  function update() {
    const style = root.querySelector('input:checked').value;
    const options = style === 'currency' ? { style, currency: 'BRL' } : { style, maximumFractionDigits: 2 };
    result.textContent = new Intl.NumberFormat('pt-BR', options).format(style === 'percent' ? raw / 100 : raw);
  }
  root.addEventListener('change', update, { signal });
  update();
}

function searchKey(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim().replace(/[-\s]+/g, ' ');
}

function mountGallery(root, signal) {
  const filters = root.querySelector('[data-icon-search]');
  if (!filters) return;
  const search = filters.querySelector('input[type="search"]');
  const result = filters.querySelector('[data-icon-value]');
  const count = filters.querySelector('[data-icon-count]');
  const status = filters.querySelector('[data-copy-status]');
  const groups = [...root.querySelectorAll('[data-icon-group]')];
  const demonstrations = [...root.querySelectorAll('[data-icon-section="demo"]')];
  const icons = [...root.querySelectorAll('[data-icon-id]')];
  let expansion;

  search.addEventListener('input', () => {
    const query = searchKey(search.value);
    if (query && !expansion) expansion = groups.map(group => group.open);
    for (const icon of icons) {
      icon.parentElement.hidden = Boolean(query)
        && !searchKey(icon.dataset.iconId + ' ' + icon.closest('[data-icon-group]').dataset.iconGroup).includes(query);
    }
    demonstrations.forEach(section => { section.hidden = Boolean(query); });
    groups.forEach((group, index) => {
      const container = group.closest('[data-icon-section="category"]') ?? group;
      container.hidden = Boolean(query) && !group.querySelector('li:not([hidden])');
      if (query) group.open = !container.hidden;
      else if (expansion) group.open = expansion[index];
    });
    if (!query) expansion = undefined;
    const total = icons.filter(icon => !icon.parentElement.hidden).length;
    count.textContent = total ? total + (total === 1 ? ' ícone encontrado.' : ' ícones encontrados.') : 'Nenhum ícone encontrado.';
  }, { signal });
  root.addEventListener('click', event => {
    const icon = event.target.closest('[data-icon-id]');
    if (icon) copyValue(result, status, icon.dataset.iconId);
  }, { signal });
}

export function mountUtilities(root) {
  const controller = new AbortController();
  const { signal } = controller;
  for (const [selector, mount] of [
    ['[data-nexus-copy]', mountCopy], ['[data-nexus-counter]', mountCounter],
    ['[data-nexus-relative-time]', mountRelativeTime], ['[data-nexus-excerpt]', mountExcerpt],
    ['[data-nexus-format]', mountFormat],
  ]) {
    for (const element of root.querySelectorAll(selector)) mount(element, signal);
  }
  mountGallery(root, signal);
  root.addEventListener('click', event => {
    const marker = event.target.closest('[data-icon-marker]');
    if (marker) {
      const active = marker.getAttribute('aria-pressed') === 'true';
      marker.setAttribute('aria-pressed', String(!active));
      marker.querySelector('i').className = (active ? 'ph' : 'ph-fill') + ' ph-bookmark';
    }
    const action = event.target.closest('[data-icon-action]');
    if (action) action.closest('[data-icon-actions]').querySelector('[role="status"]').textContent = action.dataset.iconAction;
  }, { signal });
  return () => controller.abort();
}
