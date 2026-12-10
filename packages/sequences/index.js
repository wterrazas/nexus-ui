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
  return () => controller.abort();
}
