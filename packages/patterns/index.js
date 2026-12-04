function bindDisclosures(scope, signal) {
  const controls = Array.from(scope.querySelectorAll('[data-nexus-disclosure]'), trigger => {
    const ids = trigger.getAttribute('aria-controls')?.trim().split(/\s+/) ?? [];
    const panels = ids.map(id => scope.querySelector('#' + CSS.escape(id))).filter(Boolean);
    return { trigger, panels };
  });
  const expanded = panels => panels.length > 0 && panels.every(panel => !panel.hidden);
  const sync = () => {
    for (const { trigger, panels } of controls) {
      const open = expanded(panels);
      trigger.setAttribute('aria-expanded', String(open));
      if (trigger.dataset.expandedLabel) {
        trigger.textContent = open ? trigger.dataset.expandedLabel : trigger.dataset.collapsedLabel;
      }
    }
  };
  for (const { trigger, panels } of controls) {
    trigger.addEventListener('click', event => {
      event.preventDefault();
      const show = !expanded(panels);
      for (const panel of panels) panel.hidden = !show;
      sync();
    }, { signal });
    if (trigger.tagName === 'A') {
      trigger.addEventListener('keydown', event => {
        if (event.key !== ' ') return;
        event.preventDefault();
        trigger.click();
      }, { signal });
    }
  }
  sync();
}

function bindTags(form, signal) {
  const input = form.querySelector('[data-tag-input]');
  const list = form.querySelector('[data-tag-list]');
  const status = form.querySelector('[role="status"]');

  function addItem(name) {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'nexus-tag-remove';
    button.dataset.tagRemove = name;
    button.setAttribute('aria-label', 'Remover etiqueta ' + name);
    button.textContent = '×';
    item.append(document.createTextNode(name), button);
    list.append(item);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const value = input.value.trim();
    const existing = Array.from(list.querySelectorAll('[data-tag-remove]'),
      button => button.dataset.tagRemove.normalize('NFC').toLocaleLowerCase('pt-BR'));
    if (!value || existing.includes(value.normalize('NFC').toLocaleLowerCase('pt-BR'))) {
      status.textContent = value ? 'Essa etiqueta já existe.' : 'Informe o nome da etiqueta.';
      input.focus();
      return;
    }
    addItem(value);
    status.textContent = 'Etiqueta adicionada: ' + value + '.';
    input.value = '';
    input.focus();
  }, { signal });

  list.addEventListener('click', event => {
    const button = event.target.closest('[data-tag-remove]');
    if (!button) return;
    const item = button.closest('li');
    const neighbor = item.nextElementSibling ?? item.previousElementSibling;
    item.remove();
    status.textContent = 'Etiqueta removida: ' + button.dataset.tagRemove + '.';
    (neighbor?.querySelector('button') ?? input).focus();
  }, { signal });
}

function bindNotice(scope, signal) {
  const card = scope.querySelector('[data-notice-card]');
  const open = scope.querySelector('[data-notice-open]');
  const live = scope.querySelector('[role="status"]');
  const record = scope.querySelector('[data-notice-record]');
  const announcer = scope.querySelector('[data-notice-announcer]');
  const duration = Number(card.dataset.duration);
  let timer = null;
  let remaining;
  let deadline;

  function clearTimer() {
    clearTimeout(timer);
    timer = null;
  }
  function dismiss(message = '') {
    clearTimer();
    const returnFocus = card.contains(card.ownerDocument.activeElement);
    card.hidden = true;
    live.textContent = message;
    announcer.textContent = '';
    if (returnFocus) open.focus();
  }
  function pause() {
    if (timer === null) return;
    clearTimer();
    remaining = Math.max(0, deadline - performance.now());
  }
  function resume() {
    if (signal.aborted || !duration || card.hidden || card.matches(':hover, :focus-within')) return;
    clearTimeout(timer);
    deadline = performance.now() + remaining;
    timer = setTimeout(dismiss, remaining);
  }

  open.addEventListener('click', () => {
    clearTimer();
    remaining = duration;
    card.hidden = false;
    if (record) record.hidden = true;
    live.textContent = '';
    announcer.textContent = card.querySelector('[data-notice-message]').textContent;
    resume();
  }, { signal });
  card.addEventListener('click', event => {
    const action = event.target.closest('[data-notice-result]');
    if (!action) return;
    if (record && action.hasAttribute('data-notice-undo')) record.hidden = false;
    dismiss(action.dataset.noticeResult);
  }, { signal });
  const reply = card.querySelector('form');
  reply?.addEventListener('submit', event => {
    event.preventDefault();
    const value = reply.elements.namedItem('reply').value.trim();
    if (!value) return;
    dismiss('Resposta registrada: ' + value);
    reply.reset();
  }, { signal });
  if (duration) {
    card.addEventListener('pointerenter', pause, { signal });
    card.addEventListener('pointerleave', resume, { signal });
    card.addEventListener('focusin', pause, { signal });
    card.addEventListener('focusout', () => queueMicrotask(resume), { signal });
    signal.addEventListener('abort', clearTimer, { once: true });
  }
}

/** Initialize enhanced patterns inside a subtree and return their cleanup function. */
export function mountPatterns(root) {
  const controller = new AbortController();
  const { signal } = controller;
  for (const group of root.querySelectorAll('[data-nexus-disclosures]')) bindDisclosures(group, signal);
  for (const form of root.querySelectorAll('[data-nexus-tags]')) bindTags(form, signal);
  for (const notice of root.querySelectorAll('[data-nexus-notice]')) bindNotice(notice, signal);
  return () => controller.abort();
}
