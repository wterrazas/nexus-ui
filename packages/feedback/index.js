/** Activate controls in one example and return a cleanup function. */
export function mountFeedback(root) {
  const controller = new AbortController();
  const { signal } = controller;
  const listen = (target, type, handler) => target.addEventListener(type, handler, { signal });

  for (const region of root.querySelectorAll('[data-nexus-dismiss]')) {
    const message = region.querySelector('[data-message]');
    const restore = region.querySelector('[data-restore]');
    const status = region.querySelector('[role="status"]');
    const dismiss = region.querySelector('[data-dismiss]');
    listen(dismiss, 'click', () => {
      message.hidden = true;
      restore.hidden = false;
      restore.focus();
      status.textContent = 'Aviso dispensado.';
    });
    listen(restore, 'click', () => {
      restore.hidden = true;
      message.hidden = false;
      dismiss.focus();
      status.textContent = 'Aviso restaurado.';
    });
  }

  for (const region of root.querySelectorAll('[data-nexus-dialog]')) {
    const dialog = region.querySelector('dialog');
    const status = region.querySelector('[role="status"]');
    const launcher = region.querySelector('[data-open-dialog]');
    const record = region.querySelector('[data-dialog-record]');
    const restore = region.querySelector('[data-dialog-restore]');
    if (restore) {
      listen(restore, 'click', () => {
        record.hidden = false;
        restore.hidden = true;
        launcher.focus();
        status.textContent = 'Rascunho restaurado.';
      });
    }
    const actions = new Map([
      ['confirm', dialog.dataset.confirmMessage],
      ['cancel', 'Ação cancelada.'],
    ]);
    listen(launcher, 'click', () => {
      dialog.returnValue = 'cancel';
      status.textContent = '';
      dialog.showModal();
    });
    listen(dialog, 'cancel', event => {
      if (dialog.getAttribute('closedby') === 'none') event.preventDefault();
    });
    listen(dialog, 'close', () => {
      const form = dialog.querySelector('form');
      const field = dialog.dataset.resultField && form.elements.namedItem(dialog.dataset.resultField);
      const value = dialog.returnValue === 'confirm' && field ? field.value.trim() : '';
      const message = actions.get(dialog.returnValue) ?? actions.get('cancel');
      status.textContent = value ? message + ': ' + value + '.' : message;
      if (dialog.returnValue === 'confirm' && field) form.reset();
      if (dialog.returnValue === 'confirm' && restore) {
        record.hidden = true;
        restore.hidden = false;
        restore.focus();
      } else if (document.activeElement === document.body) launcher.focus();
    });
  }

  for (const form of root.querySelectorAll('[data-nexus-validation]')) {
    const summary = form.querySelector('[data-validation-summary]');
    const list = summary.querySelector('ul');
    const status = form.querySelector('[role="status"]');
    const fields = [...form.querySelectorAll(':is(input, select, textarea)[aria-describedby]')];
    let submitted = false;

    function validate() {
      const errors = [];
      for (const field of fields) {
        const error = form.querySelector('#' + CSS.escape(field.getAttribute('aria-describedby')));
        const invalid = field.willValidate && (!field.validity.valid || (field.required && !field.value.trim()));
        error.hidden = !invalid;
        if (!invalid) {
          field.removeAttribute('aria-invalid');
          continue;
        }
        field.setAttribute('aria-invalid', 'true');
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = '#' + field.id;
        link.textContent = error.textContent;
        item.append(link);
        errors.push(item);
      }
      list.replaceChildren(...errors);
      summary.hidden = errors.length === 0;
      return errors.length === 0;
    }

    listen(form, 'submit', event => {
      event.preventDefault();
      submitted = true;
      if (validate()) status.textContent = 'Contato validado nesta demonstração.';
      else {
        status.textContent = '';
        summary.focus();
      }
    });
    listen(form, 'input', () => {
      if (!submitted) return;
      status.textContent = '';
      validate();
    });
    listen(list, 'click', event => {
      const link = event.target.closest('a');
      if (!link) return;
      event.preventDefault();
      form.querySelector('#' + CSS.escape(link.getAttribute('href').slice(1)))?.focus();
    });
  }

  for (const group of root.querySelectorAll('[data-nexus-filters]')) {
    const options = [...group.querySelectorAll('input[type="checkbox"]')];
    const status = group.querySelector('[role="status"]');
    const number = new Intl.NumberFormat(group.closest('[lang]')?.lang || 'pt-BR');
    listen(group, 'change', () => {
      const selected = options.filter(input => input.checked);
      const total = selected.reduce((sum, input) => sum + Number(input.dataset.count), 0);
      const count = number.format(total);
      status.textContent = total === 1 ? count + ' fatura nos status selecionados.' : count + ' faturas nos status selecionados.';
    });
  }

  for (const tablist of root.querySelectorAll('[data-nexus-tabs]')) {
    const tabs = [...tablist.querySelectorAll('[role="tab"]:not([disabled])')];
    const panels = tabs.map(tab => root.querySelector('#' + CSS.escape(tab.getAttribute('aria-controls'))));
    const vertical = tablist.getAttribute('aria-orientation') === 'vertical';

    function activate(index, focus) {
      tabs.forEach((tab, position) => {
        const selected = index === position;
        tab.tabIndex = selected ? 0 : -1;
        tab.setAttribute('aria-selected', String(selected));
        panels[position].hidden = !selected;
      });
      if (focus) tabs[index].focus();
    }

    tabs.forEach((tab, index) => {
      listen(tab, 'click', () => activate(index, false));
      listen(tab, 'keydown', event => {
        const rtl = !vertical && getComputedStyle(tablist).direction === 'rtl';
        const next = vertical ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight';
        const previous = vertical ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft';
        const targets = {
          [next]: (index + 1) % tabs.length,
          [previous]: (index - 1 + tabs.length) % tabs.length,
          Home: 0,
          End: tabs.length - 1,
        };
        if (!Object.hasOwn(targets, event.key)) return;
        event.preventDefault();
        activate(targets[event.key], true);
      });
    });
  }

  return () => controller.abort();
}
