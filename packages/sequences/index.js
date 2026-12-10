export function mountSequences(root) {
  const controller = new AbortController();
  const { signal } = controller;
  for (const group of root.querySelectorAll('[data-nexus-notices]')) {
    const dialog = group.querySelector('dialog');
    const status = group.querySelector('[role="status"]');
    let opener;
    let panel;
    let timer;
    let stage = 0;

    function show(next) {
      dialog.querySelectorAll('[data-notice-panel]').forEach(item => {
        item.hidden = item !== next;
        item.disabled = item !== next;
        item.querySelector('[value="confirm"]').type = item === next ? 'submit' : 'button';
      });
      panel = next;
      dialog.setAttribute('aria-labelledby', panel.querySelector('legend').id);
    }

    group.addEventListener('click', event => {
      const trigger = event.target.closest('[data-notice-open]');
      if (!trigger || dialog.open) return;
      clearTimeout(timer);
      const first = dialog.querySelector('#' + trigger.dataset.noticeOpen);
      status.textContent = '';
      if (first.dataset.toast !== undefined) {
        status.textContent = first.dataset.toast;
        timer = setTimeout(() => { status.textContent = ''; }, 4500);
        return;
      }
      opener = trigger;
      stage = 0;
      dialog.returnValue = '';
      show(first);
      dialog.showModal();
      panel.querySelector('[data-initial-focus]')?.focus();
      if (panel.dataset.auto !== undefined) {
        timer = setTimeout(() => dialog.close('automatic'), 4500);
      }
    }, { signal });

    dialog.querySelector('[data-notice-close]').addEventListener('click', () => dialog.close(), { signal });
    dialog.addEventListener('click', event => {
      if (event.target.closest('[data-notice-cancel]')) {
        status.textContent = 'Operação cancelada.';
        dialog.close('cancel');
      } else if (event.target === dialog && panel.dataset.backdrop !== undefined) {
        dialog.close();
      }
    }, { signal });
    dialog.querySelector('form').addEventListener('submit', event => {
      event.preventDefault();
      if (panel.dataset.steps !== undefined && stage < 2) {
        stage++;
        panel.querySelector('[data-notice-step]').textContent = [
          '1 de 3 · Conferir dados', '2 de 3 · Revisar permissões', '3 de 3 · Concluir a simulação',
        ][stage];
        panel.querySelector('[value="confirm"]').textContent = stage === 2 ? 'Concluir' : 'Continuar';
        return;
      }
      const field = panel.querySelector('input, select, textarea');
      if (field?.required && !field.value.trim()) {
        field.setCustomValidity('Preencha este campo.');
        field.reportValidity();
        return;
      }
      status.textContent = [panel.dataset.result ?? 'Aviso reconhecido.', field?.value.trim()].filter(Boolean).join(' ');
      dialog.close('confirm');
    }, { signal });
    dialog.addEventListener('input', event => event.target.setCustomValidity?.(''), { signal });
    dialog.addEventListener('close', () => {
      clearTimeout(timer);
      if (dialog.returnValue === 'automatic') status.textContent = 'O aviso foi fechado automaticamente.';
      if (!dialog.returnValue) status.textContent = 'Aviso fechado.';
      dialog.querySelector('form').reset();
      panel.querySelector('input, select, textarea')?.setCustomValidity('');
      if (panel.dataset.steps !== undefined) {
        panel.querySelector('[data-notice-step]').textContent = '1 de 3 · Conferir dados';
        panel.querySelector('[value="confirm"]').textContent = 'Continuar';
      }
      opener?.focus();
    }, { signal });
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      if (dialog.open) dialog.close();
    }, { once: true });
  }
  for (const [selector, mount] of [
    ['[data-nexus-chronology]', mountChronology],
    ['[data-nexus-expanded-timeline]', mountExpandedTimeline],
    ['[data-nexus-guide]', mountGuide],
    ['[data-nexus-folder-tree]', mountFolderTree],
    ['[data-nexus-permissions]', mountPermissions],
  ]) {
    for (const element of root.querySelectorAll(selector)) mount(element, signal);
  }
  return () => controller.abort();
}

function mountChronology(root, signal) {
  const list = root.querySelector('ol');
  const entries = [...list.children];
  const filters = root.querySelector('form');
  const { category, query, order } = filters.elements;
  const status = root.querySelector('[role="status"]');

  function update() {
    const search = normalizedText(query.value);
    const sorted = order.value === 'oldest' ? entries : entries.slice().reverse();
    for (const entry of sorted) {
      entry.hidden = Boolean(category.value && entry.dataset.category !== category.value)
        || !normalizedText(entry.textContent).includes(search);
    }
    list.append(...sorted);
    const count = entries.filter(entry => !entry.hidden).length;
    status.textContent = count ? count + (count === 1 ? ' evento encontrado.' : ' eventos encontrados.') : 'Nenhum evento encontrado.';
  }

  filters.addEventListener('input', update, { signal });
  filters.addEventListener('submit', event => event.preventDefault(), { signal });
  update();
}

function normalizedText(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').trim().toLocaleLowerCase('pt-BR');
}

function mountExpandedTimeline(root, signal) {
  const dialog = root.querySelector('dialog');
  const open = root.querySelector('[data-open-timeline]');
  open.addEventListener('click', () => dialog.showModal(), { signal });
  dialog.addEventListener('close', () => open.focus(), { signal });
  signal.addEventListener('abort', () => dialog.close(), { once: true });
}

function mountGuide(root, signal) {
  const steps = [...root.querySelectorAll('[data-guide-step]')];
  const targets = [...root.querySelectorAll('[data-guide-target]')];
  const panel = root.querySelector('[data-guide-panel]');
  const position = root.querySelector('[data-guide-position]');
  const previous = root.querySelector('[data-guide-action="previous"]');
  const next = root.querySelector('[data-guide-action="next"]');
  const status = root.querySelector('[role="status"]');
  const mode = root.querySelector('select');
  let opener;
  let step = 0;

  function finish(message) {
    panel.hidden = true;
    root.removeAttribute('data-guide-active');
    targets.forEach(target => target.removeAttribute('data-highlighted'));
    status.textContent = message;
    opener?.focus();
  }

  function show(index, moveFocus = true) {
    step = index;
    steps.forEach((item, i) => { item.hidden = i !== step; });
    const target = steps[step].dataset.guideStep;
    targets.forEach(item => item.toggleAttribute('data-highlighted', item.dataset.guideTarget === target));
    root.dataset.guideActive = mode?.value || 'buttons';
    panel.hidden = false;
    position.textContent = 'Etapa ' + (step + 1) + ' de ' + steps.length;
    previous.disabled = step === 0;
    next.textContent = step === steps.length - 1 ? 'Concluir tour' : 'Próxima etapa';
    if (moveFocus) panel.focus();
  }

  function advance() {
    if (step === steps.length - 1) finish('Tour concluído.');
    else show(step + 1);
  }

  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-guide-start')) {
      opener = button;
      status.textContent = '';
      show(Number(button.dataset.guideStart));
    } else if (button === previous) {
      show(step - 1);
    } else if (button === next) {
      advance();
    } else if (button.dataset.guideAction === 'close') {
      finish('Tour dispensado.');
    } else if (button.hasAttribute('data-guide-target')) {
      if (root.dataset.guideActive === 'target' && button.hasAttribute('data-highlighted')) advance();
      else status.textContent = button.dataset.guideResult;
    }
  }, { signal });
  mode?.addEventListener('change', () => {
    if (!panel.hidden) show(step, false);
  }, { signal });
  root.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || panel.hidden) return;
    event.preventDefault();
    finish('Tour dispensado.');
  }, { signal });
}

function mountFolderTree(root, signal) {
  const branches = [...root.querySelectorAll('details')];
  const status = root.querySelector('[role="status"]');
  const search = root.querySelector('input[type="search"]');
  let expansion;
  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-tree-expand')) {
      branches.forEach(branch => { branch.open = button.dataset.treeExpand === 'true'; });
    }
    if (button.hasAttribute('data-tree-file')) {
      root.querySelector('[aria-current="true"]')?.removeAttribute('aria-current');
      button.setAttribute('aria-current', 'true');
      status.textContent = 'Selecionado: ' + button.textContent.trim() + '.';
    }
  }, { signal });
  search?.addEventListener('input', () => {
    const query = normalizedText(search.value);
    if (query && !expansion) expansion = branches.map(branch => branch.open);
    const nodes = [...root.querySelectorAll('[data-tree-node]')];
    for (const node of nodes.slice().reverse()) {
      const label = normalizedText((node.querySelector(':scope > details > summary') ?? node.firstElementChild).textContent);
      const matchesAncestor = branches.some(branch => branch !== node && branch.contains(node)
        && normalizedText(branch.querySelector('summary').textContent).includes(query));
      const matchesChild = Boolean(node.querySelector('[data-tree-node]:not([hidden])'));
      node.hidden = Boolean(query) && !label.includes(query) && !matchesAncestor && !matchesChild;
    }
    branches.forEach((branch, index) => {
      if (query) branch.open = !branch.closest('[hidden]');
      else if (expansion) branch.open = expansion[index];
    });
    if (!query) expansion = undefined;
    const count = nodes.filter(node => node.matches('li') && !node.querySelector('details') && !node.hidden).length;
    status.textContent = query ? (count ? count + (count === 1 ? ' resultado.' : ' resultados.') : 'Nenhum resultado.') : '';
  }, { signal });
}

function mountPermissions(root, signal) {
  const groups = [...root.querySelectorAll('fieldset')];
  const status = root.querySelector('[role="status"]');
  function update() {
    let selected = 0;
    for (const group of groups) {
      const parent = group.querySelector('[data-permission-parent]');
      const children = [...group.querySelectorAll('[data-permission-child]')];
      const checked = children.filter(child => child.checked).length;
      parent.checked = checked === children.length;
      parent.indeterminate = checked > 0 && checked < children.length;
      selected += checked;
    }
    status.textContent = selected + (selected === 1 ? ' permissão selecionada.' : ' permissões selecionadas.');
  }
  root.addEventListener('change', event => {
    const changed = event.target;
    if (changed.hasAttribute('data-permission-parent')) {
      changed.closest('fieldset').querySelectorAll('[data-permission-child]').forEach(child => {
        child.checked = changed.checked;
      });
    }
    update();
  }, { signal });
  update();
}
