/** Controls simulated loading operations and returns a cleanup function for the subtree. */
export function mountLoading(root) {
  const controller = new AbortController();
  const { signal } = controller;
  const timers = new Set();
  for (const scope of root.querySelectorAll('[data-nexus-loading]')) {
    const trigger = scope.querySelector('[data-loading-trigger]');
    const busyRegion = scope.querySelector('[data-loading-region]');
    const indicator = scope.querySelector('[data-loading-indicator]');
    const status = scope.querySelector('[role="status"]');
    const result = scope.querySelector('[data-loading-result]');
    const field = scope.querySelector('[data-loading-field]');
    let pending = false;

    function finish() {
      pending = false;
      busyRegion.removeAttribute('aria-busy');
      trigger.removeAttribute('aria-disabled');
      if (field) field.readOnly = false;
      indicator.hidden = true;
    }

    trigger.addEventListener('click', () => {
      if (pending) return;
      if (field && !field.value.trim()) {
        status.textContent = 'Informe um protocolo para consultar.';
        field.focus();
        return;
      }
      pending = true;
      busyRegion.setAttribute('aria-busy', 'true');
      trigger.setAttribute('aria-disabled', 'true');
      if (field) field.readOnly = true;
      indicator.hidden = false;
      status.textContent = trigger.dataset.loadingStart ?? 'Operação em andamento.';
      const timer = setTimeout(() => {
        timers.delete(timer);
        finish();
        if (result) result.textContent = result.dataset.loadingResult;
        status.textContent = trigger.dataset.loadingDone;
      }, 900);
      timers.add(timer);
    }, { signal });
    if (field) {
      field.addEventListener('keydown', event => {
        if (event.key !== 'Enter') return;
        event.preventDefault();
        trigger.click();
      }, { signal });
    }
    signal.addEventListener('abort', () => {
      if (!pending) return;
      finish();
      status.textContent = '';
    }, { once: true });
  }
  return () => {
    controller.abort();
    for (const timer of timers) clearTimeout(timer);
    timers.clear();
  };
}
