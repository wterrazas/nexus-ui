function mountContextBlock(scope, signal) {
  const content = scope.querySelector('[data-block-content]');
  const start = scope.querySelector('[data-block-start]');
  const release = scope.querySelector('[data-block-release]');
  const status = scope.querySelector('[data-block-status]');
  const blocked = scope.querySelector('[data-block-message]');
  const message = blocked?.querySelector('span');
  const progress = scope.querySelector('progress');
  const retry = scope.querySelector('[data-block-retry]');
  const mode = scope.dataset.nexusBlock;
  const textFields = mode === 'readonly' ? [...content.querySelectorAll('input, textarea')] : [];
  const originalReadOnly = textFields.map(field => field.readOnly);
  let active = false;
  let timer;

  function change(locked) {
    active = locked;
    if (mode === 'readonly') {
      textFields.forEach((field, index) => { field.readOnly = locked || originalReadOnly[index]; });
    } else {
      content.inert = locked;
    }
    if (locked && (mode === 'progress' || mode === 'recovery')) content.setAttribute('aria-busy', 'true');
    else content.removeAttribute('aria-busy');
    if (blocked) blocked.hidden = !locked;
    start.hidden = locked;
    release.hidden = !locked;
  }

  function finish(message) {
    const restoreFocus = scope.contains(scope.ownerDocument.activeElement);
    clearInterval(timer);
    change(false);
    status.textContent = message;
    if (restoreFocus) start.focus();
  }

  function run(shouldFail) {
    clearInterval(timer);
    change(true);
    if (retry) retry.hidden = true;
    message.textContent = 'Processamento';
    release.focus();
    status.textContent = 'Processamento iniciado.';
    let value = 0;
    if (progress) progress.value = value;
    timer = setInterval(() => {
      value += 20;
      if (progress) progress.value = value;
      if (value < 100) return;
      clearInterval(timer);
      if (!shouldFail) {
        finish('Processamento concluído.');
        return;
      }
      content.removeAttribute('aria-busy');
      retry.hidden = false;
      message.textContent = 'Falha na sincronização';
      status.textContent = 'Falha simulada. Tente novamente ou cancele.';
    }, 250);
  }

  start.addEventListener('click', () => {
    if (active) return;
    if (mode === 'progress' || mode === 'recovery') {
      run(mode === 'recovery');
      return;
    }
    change(true);
    status.textContent = mode === 'readonly' ? 'Edição suspensa.' : 'Região bloqueada.';
    release.focus();
  }, { signal });
  retry?.addEventListener('click', () => run(false), { signal });
  release.addEventListener('click', () => finish(
    mode === 'progress' || mode === 'recovery' ? 'Processamento cancelado.' : 'Região liberada.',
  ), { signal });
  signal.addEventListener('abort', () => {
    clearInterval(timer);
    if (active) {
      change(false);
      status.textContent = '';
    }
  }, { once: true });
}

function mountPageBlock(scope, signal) {
  const dialog = scope.querySelector('dialog');
  const trigger = scope.querySelector('[data-page-block-start]');
  trigger.addEventListener('click', () => dialog.showModal(), { signal });
  dialog.addEventListener('close', () => trigger.focus(), { signal });
  signal.addEventListener('abort', () => { if (dialog.open) dialog.close(); }, { once: true });
}

function mountItemMovement(scope, signal) {
  const items = [...scope.querySelectorAll('[data-move-item]')];
  const origin = items.map(item => item.parentElement);
  const status = scope.querySelector('[data-move-status]');
  const controls = new Map(items.map(item => [item, item.querySelector('[data-move-pick]')]));
  let selected;
  let dragging;
  let indicated;

  function mark(target) {
    indicated?.removeAttribute('data-move-target');
    indicated = target;
    indicated?.setAttribute('data-move-target', '');
  }

  function select(item) {
    if (selected) controls.get(selected).setAttribute('aria-pressed', 'false');
    selected = item;
    if (selected) controls.get(selected).setAttribute('aria-pressed', 'true');
  }

  function updateBoundaries() {
    for (const item of items) {
      item.querySelector('[data-move-step="-1"]')?.setAttribute('aria-disabled', String(!item.previousElementSibling));
      item.querySelector('[data-move-step="1"]')?.setAttribute('aria-disabled', String(!item.nextElementSibling));
    }
  }

  function place(item, list, before, focus = controls.get(item)) {
    if (before !== item) list.insertBefore(item, before);
    select(null);
    mark(null);
    updateBoundaries();
    const position = [...list.children].indexOf(item) + 1;
    status.textContent = item.dataset.moveItem + ' movido para ' + list.dataset.moveList + ', posição ' + position + '.';
    focus?.focus();
  }

  function step(item, direction, focus) {
    const sibling = direction < 0 ? item.previousElementSibling : item.nextElementSibling;
    if (!sibling) return;
    place(item, item.parentElement, direction < 0 ? sibling : sibling.nextElementSibling, focus);
  }

  function targetFor(element) {
    const list = element.closest('[data-move-list]') ?? element.closest('[data-move-zone]')?.querySelector('[data-move-list]');
    return list && scope.contains(list) ? list : null;
  }

  scope.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const item = button.closest('[data-move-item]');
    if (button.hasAttribute('data-move-reset')) {
      items.forEach((entry, index) => origin[index].append(entry));
      select(null);
      mark(null);
      updateBoundaries();
      status.textContent = 'Ordem original restaurada.';
    } else if (button.hasAttribute('data-move-step')) {
      step(item, Number(button.dataset.moveStep), button);
    } else if (button.hasAttribute('data-move-pick')) {
      if (selected && selected !== item) {
        place(selected, item.parentElement, item);
      } else {
        select(selected ? null : item);
        status.textContent = selected ? selected.dataset.moveItem + ' selecionado. Escolha o destino.' : 'Movimento cancelado.';
      }
    } else if (button.hasAttribute('data-move-end') && selected) {
      place(selected, targetFor(button), null);
    }
  }, { signal });

  scope.addEventListener('keydown', event => {
    if (event.key === 'Escape' && selected) {
      event.preventDefault();
      controls.get(selected).focus();
      select(null);
      status.textContent = 'Movimento cancelado.';
    }
  }, { signal });

  scope.addEventListener('dragstart', event => {
    const handle = event.target.closest('[data-move-pick]');
    if (!handle) return;
    dragging = handle.closest('[data-move-item]');
    select(null);
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', 'nexus-item');
  }, { signal });
  scope.addEventListener('dragover', event => {
    const list = targetFor(event.target);
    if (!dragging || !list) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    mark(event.target.closest('[data-move-item]') ?? list);
  }, { signal });
  scope.addEventListener('drop', event => {
    const list = targetFor(event.target);
    if (!dragging || !list) return;
    event.preventDefault();
    const target = event.target.closest('[data-move-item]');
    // Dropping on a card inserts before it. The end of each list has its own target.
    place(dragging, list, target);
    dragging = null;
  }, { signal });
  scope.addEventListener('dragleave', event => {
    if (!event.relatedTarget || !scope.contains(event.relatedTarget)) mark(null);
  }, { signal });
  scope.addEventListener('dragend', () => {
    dragging = null;
    mark(null);
  }, { signal });
  signal.addEventListener('abort', () => { select(null); mark(null); }, { once: true });
  updateBoundaries();
}

/** Inicializa bloqueios e movimentos dentro de uma raiz e devolve seu descarte. */
export function mountInteractions(root) {
  const controller = new AbortController();
  const { signal } = controller;
  for (const scope of root.querySelectorAll('[data-nexus-block]')) mountContextBlock(scope, signal);
  for (const scope of root.querySelectorAll('[data-nexus-page-block]')) mountPageBlock(scope, signal);
  for (const scope of root.querySelectorAll('[data-nexus-move]')) mountItemMovement(scope, signal);
  return () => controller.abort();
}
