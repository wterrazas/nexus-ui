function mountMenu(scope, signal) {
  const trigger = scope.querySelector('[data-menu-toggle]');
  const panel = scope.querySelector('[data-menu-panel]');
  const status = scope.querySelector('[role="status"]');
  const actions = Array.from(panel.querySelectorAll('[role="menuitem"]:not([disabled])'));
  const firstField = panel.querySelector('input, button');
  const anchor = trigger.parentElement;
  const doc = scope.ownerDocument;
  const view = doc.defaultView;

  function position() {
    panel.style.removeProperty('--menu-nudge');
    panel.style.removeProperty('--menu-rise');
    panel.style.removeProperty('--menu-available-block');
    delete panel.dataset.menuBlock;
    const inset = 8;
    const width = doc.documentElement.clientWidth;
    const placement = panel.getBoundingClientRect();
    const edge = anchor.getBoundingClientRect();
    const lateral = placement.top === edge.top && (placement.right <= edge.left || placement.left >= edge.right);
    if (!lateral || placement.left < inset || placement.right > width - inset) {
      const above = edge.top - inset;
      const below = view.innerHeight - edge.bottom - inset;
      const needed = placement.height + inset;
      const preferAbove = anchor.dataset.placement === 'above';
      const useAbove = preferAbove ? above >= needed || above >= below : below < needed && above > below;
      panel.dataset.menuBlock = useAbove ? 'above' : 'below';
      panel.style.setProperty('--menu-available-block', Math.max(0, useAbove ? above : below) + 'px');
    } else {
      const rise = Math.max(inset - placement.top, 0) - Math.max(placement.bottom - view.innerHeight + inset, 0);
      panel.style.setProperty('--menu-rise', rise + 'px');
    }
    const rect = panel.getBoundingClientRect();
    const nudge = Math.max(inset - rect.left, 0) - Math.max(rect.right - width + inset, 0);
    panel.style.setProperty('--menu-nudge', nudge + 'px');
  }

  function close(returnFocus) {
    if (panel.hidden) return;
    panel.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    if (returnFocus) trigger.focus();
  }

  function open(last = false) {
    panel.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    position();
    if (actions.length) actions[last ? actions.length - 1 : 0].focus();
    else firstField?.focus();
  }

  function activate(button) {
    status.textContent = button.dataset.menuResult;
    if (button.dataset.menuChoice) trigger.textContent = button.dataset.menuChoice;
    close(!panel.hidden);
  }

  trigger.addEventListener('click', () => {
    if (panel.hidden) open();
    else close(true);
  }, { signal });
  scope.addEventListener('focusout', event => {
    if (!scope.contains(event.relatedTarget)) close(false);
  }, { signal });
  doc.addEventListener('pointerdown', event => {
    if (!scope.contains(event.target)) close(false);
  }, { signal });
  view.addEventListener('resize', () => {
    if (!panel.hidden) position();
  }, { signal });

  scope.addEventListener('keydown', event => {
    if (!panel.hidden && event.key === 'Escape') {
      event.preventDefault();
      close(true);
      return;
    }
    if (!panel.hidden && event.key === 'Tab' && event.shiftKey &&
        (actions.includes(event.target) || event.target === firstField)) {
      event.preventDefault();
      close(true);
      return;
    }
    if (event.target === trigger && ['ArrowDown', 'ArrowUp'].includes(event.key)) {
      event.preventDefault();
      open(event.key === 'ArrowUp');
      return;
    }
    const index = actions.indexOf(event.target);
    if (index < 0) return;
    if (event.altKey) {
      const shortcut = actions.find(action => action.dataset.menuShortcut === event.key.toLowerCase());
      if (shortcut) {
        event.preventDefault();
        activate(shortcut);
      }
      return;
    }
    const moves = {
      ArrowDown: (index + 1) % actions.length,
      ArrowUp: (index - 1 + actions.length) % actions.length,
      Home: 0,
      End: actions.length - 1,
    };
    if (Object.hasOwn(moves, event.key)) {
      event.preventDefault();
      actions[moves[event.key]].focus();
    }
  }, { signal });

  for (const button of actions) button.addEventListener('click', () => activate(button), { signal });
  scope.querySelector('[data-menu-primary]')?.addEventListener('click', event => {
    status.textContent = event.currentTarget.dataset.menuResult;
  }, { signal });
  panel.querySelector('form')?.addEventListener('submit', event => {
    event.preventDefault();
    const selected = new FormData(event.currentTarget).getAll('filter');
    status.textContent = selected.length ? 'Filtros: ' + selected.join(', ') + '.' : 'Todos os resultados.';
    close(true);
  }, { signal });
}

function mountDrawer(scope, signal) {
  const dialog = scope.querySelector('dialog');
  const trigger = scope.querySelector('[data-drawer-open]');
  const status = scope.querySelector('[data-drawer-status]');
  const integrated = scope.querySelector('[data-drawer-inline]');
  const doc = scope.ownerDocument;
  const view = doc.defaultView;
  const keepOpen = dialog.dataset.backdrop === 'static';
  const overlay = dialog.dataset.backdrop !== 'none';

  if (integrated) {
    const media = view.matchMedia('(min-width: 992px)');
    const sync = () => {
      const active = doc.activeElement;
      const focusIntegrated = media.matches && (dialog.open || active === trigger);
      const focusTrigger = !media.matches && integrated.contains(active);
      integrated.hidden = !media.matches;
      trigger.hidden = media.matches;
      if (media.matches && dialog.open) dialog.close();
      if (focusIntegrated) integrated.querySelector('h3').focus();
      if (focusTrigger) trigger.focus();
    };
    media.addEventListener('change', sync, { signal });
    sync();
  }

  trigger.addEventListener('click', () => {
    if (dialog.open) return;
    if (overlay) dialog.showModal();
    else dialog.show();
    dialog.querySelector('[data-drawer-close]').focus();
  }, { signal });
  function close() {
    dialog.close();
    if (!trigger.hidden) trigger.focus();
  }
  dialog.querySelector('[data-drawer-close]').addEventListener('click', close, { signal });
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    if (!keepOpen) close();
  }, { signal });
  dialog.addEventListener('click', event => {
    if (event.target === dialog && overlay && !keepOpen) close();
  }, { signal });
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || overlay) return;
    event.preventDefault();
    close();
  }, { signal });

  dialog.querySelector('[data-drawer-filter]')?.addEventListener('submit', event => {
    event.preventDefault();
    const values = new FormData(event.currentTarget).getAll('filter');
    status.textContent = values.length ? 'Filtros: ' + values.join(', ') + '.' : 'Nenhum filtro aplicado.';
    close();
  }, { signal });
  dialog.querySelector('[data-drawer-comments]')?.addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    const input = form.elements.namedItem('comment');
    const value = input.value.trim();
    if (!value) return;
    const list = dialog.querySelector('[data-drawer-list]');
    const item = dialog.ownerDocument.createElement('li');
    item.textContent = value;
    list.append(item);
    dialog.querySelector('[data-drawer-count]').textContent = list.children.length + ' comentários';
    form.reset();
    input.focus();
  }, { signal });

  signal.addEventListener('abort', () => {
    if (dialog.open) dialog.close();
  }, { once: true });
}

function mountPagination(scope, signal) {
  const list = scope.querySelector('[data-pages-list]');
  const nav = scope.querySelector('nav');
  const output = scope.querySelector('[data-page-status]');
  const pageSize = scope.querySelector('[data-page-size]');
  let perPage = Number(pageSize?.value ?? scope.dataset.perPage);
  const records = Array.from(list.children);
  const doc = scope.ownerDocument;
  let active = 1;

  function makeButton(label, target, disabled, current = false) {
    const button = doc.createElement('button');
    button.type = 'button';
    const size = ['sm', 'lg'].includes(nav.dataset.size) ? ' btn-' + nav.dataset.size : '';
    button.className = 'btn btn-outline-secondary' + size;
    button.dataset.pageTarget = target;
    button.textContent = label;
    if (typeof target === 'number') button.setAttribute('aria-label', 'Página ' + label);
    button.disabled = disabled;
    if (current) button.setAttribute('aria-current', 'page');
    return button;
  }

  function render() {
    const pageCount = Math.ceil(records.length / perPage);
    const first = (active - 1) * perPage;
    const last = Math.min(first + perPage, records.length);
    records.forEach((item, index) => { item.hidden = index < first || index >= last; });
    output.textContent = 'Página ' + active + ' de ' + pageCount + '. Itens ' + (first + 1) + ' a ' + last + '.';
    const buttons = [makeButton('Anterior', 'previous', active === 1)];
    if (scope.dataset.pagination !== 'adjacent') {
      const pages = new Set([1, pageCount]);
      if (pageCount <= 5) {
        for (let page = 1; page <= pageCount; page++) pages.add(page);
      } else {
        for (let page = Math.max(2, active - 1); page <= Math.min(pageCount - 1, Math.max(3, active + 1)); page++) pages.add(page);
      }
      let previous = 0;
      for (const page of [...pages].sort((a, b) => a - b)) {
        if (page - previous > 1) {
          const gap = doc.createElement('span');
          gap.textContent = '…';
          gap.setAttribute('aria-hidden', 'true');
          buttons.push(gap);
        }
        buttons.push(makeButton(String(page), page, false, page === active));
        previous = page;
      }
    }
    buttons.push(makeButton('Próxima', 'next', active === pageCount));
    nav.replaceChildren(...buttons);
  }

  pageSize?.addEventListener('change', () => {
    const first = (active - 1) * perPage;
    perPage = Number(pageSize.value);
    active = Math.floor(first / perPage) + 1;
    render();
  }, { signal });

  nav.addEventListener('click', event => {
    const button = event.target.closest('[data-page-target]');
    if (!button || button.disabled) return;
    const target = button.dataset.pageTarget;
    active = target === 'previous' ? active - 1 : target === 'next' ? active + 1 : Number(target);
    render();
    const retained = nav.querySelector('[data-page-target="' + target + '"]:not([disabled])');
    (retained ?? nav.querySelector('[aria-current]') ?? nav.querySelector('button:not(:disabled)'))?.focus();
  }, { signal });

  render();
}

function mountLoadMore(scope, signal) {
  const button = scope.querySelector('button');
  const records = Array.from(scope.querySelector('[data-pages-list]').children);
  const status = scope.querySelector('[data-page-status]');
  const progress = scope.querySelector('progress');
  const step = Number(scope.dataset.perPage);
  let visible = step;
  let pending;
  const render = () => {
    records.forEach((item, index) => { item.hidden = index >= visible; });
    progress.value = visible;
    status.textContent = visible + ' de ' + records.length + ' resultados.';
  };
  button.addEventListener('click', () => {
    if (pending || visible >= records.length) return;
    button.setAttribute('aria-disabled', 'true');
    button.textContent = 'Carregando…';
    scope.setAttribute('aria-busy', 'true');
    pending = setTimeout(() => {
      pending = null;
      visible = Math.min(visible + step, records.length);
      scope.removeAttribute('aria-busy');
      if (visible < records.length) button.removeAttribute('aria-disabled');
      button.textContent = visible < records.length ? 'Exibir mais' : 'Todos os resultados exibidos';
      render();
    }, 400);
  }, { signal });
  signal.addEventListener('abort', () => clearTimeout(pending), { once: true });
  render();
}

function mountWorkspace(scope, signal) {
  const links = Array.from(scope.querySelectorAll('[data-workspace-link]'));
  const views = Array.from(scope.querySelectorAll('[data-workspace-view]'));
  const status = scope.querySelector('[data-workspace-status]');
  const selection = scope.querySelector('[data-workspace-selection]');

  function openView(id, focus = false) {
    const selected = views.find(view => view.id === id);
    if (!selected) return;
    for (const view of views) view.hidden = view !== selected;
    for (const link of links) {
      if (link.getAttribute('href') === '#' + id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    if (focus) selected.focus();
  }

  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      openView(link.getAttribute('href').slice(1), true);
    }, { signal });
  }
  const initialView = views.find(view => !view.hidden);
  if (initialView) openView(initialView.id);

  for (const button of scope.querySelectorAll('[data-workspace-action]')) {
    button.addEventListener('click', () => {
      const action = button.dataset.workspaceAction;
      if (action === 'clear') {
        selection.textContent = 'Nenhum item selecionado';
        selection.tabIndex = -1;
        selection.focus();
        for (const operation of scope.querySelectorAll('[data-workspace-selection-action]')) operation.disabled = true;
      }
      if (action === 'download') {
        const link = scope.ownerDocument.createElement('a');
        const url = URL.createObjectURL(new Blob(['protocolo\nNX-248\nNX-251\n'], { type: 'text/csv;charset=utf-8' }));
        link.href = url;
        link.download = 'protocolos.csv';
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
      if (button.dataset.workspaceTarget) openView(button.dataset.workspaceTarget);
      status.textContent = button.dataset.workspaceMessage;
    }, { signal });
  }
  const search = scope.querySelector('[data-workspace-search]');
  const normalize = value => value.trim().normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR');
  search?.addEventListener('submit', event => {
    event.preventDefault();
    const input = search.elements.namedItem('query');
    const query = normalize(input.value);
    const result = query && views.find(view => normalize(view.dataset.workspaceView).includes(query));
    if (result) {
      openView(result.id, true);
      status.textContent = 'Destino encontrado: ' + result.dataset.workspaceView + '.';
    } else {
      status.textContent = query ? 'Nenhum destino encontrado.' : 'Informe um destino para buscar.';
    }
  }, { signal });
}

function mountSelection(scope, signal) {
  const output = scope.querySelector('[role="status"]');
  const controls = Array.from(scope.querySelectorAll('input'));
  function announce() {
    const selected = controls.filter(input => input.checked).map(input => input.value);
    output.textContent = selected.length ? 'Selecionado: ' + selected.join(', ') + '.' : 'Nenhuma seleção.';
  }
  scope.addEventListener('change', announce, { signal });
  announce();
}

/** Wire up the interactive navigation examples. Returns a cleanup function for that subtree. */
export function mountNavigation(root) {
  const controller = new AbortController();
  const { signal } = controller;
  const bindings = [
    ['[data-nexus-menu]', mountMenu],
    ['[data-nexus-drawer]', mountDrawer],
    ['[data-nexus-pagination]', mountPagination],
    ['[data-nexus-load-more]', mountLoadMore],
    ['[data-nexus-workspace]', mountWorkspace],
    ['[data-nexus-selection]', mountSelection],
  ];
  for (const [selector, mount] of bindings) {
    for (const scope of root.querySelectorAll(selector)) mount(scope, signal);
  }
  return () => controller.abort();
}
