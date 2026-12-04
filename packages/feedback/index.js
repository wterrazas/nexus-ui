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
    const actions = new Map([
      ['confirm', dialog.dataset.confirmMessage],
      ['cancel', 'Ação cancelada.'],
    ]);
    listen(launcher, 'click', () => {
      dialog.returnValue = 'cancel';
      status.textContent = '';
      dialog.showModal();
    });
    listen(dialog, 'close', () => {
      status.textContent = actions.get(dialog.returnValue) ?? actions.get('cancel');
      if (document.activeElement === document.body) launcher.focus();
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
