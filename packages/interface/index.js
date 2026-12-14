function positionContext(trigger, panel, dismissOffscreen) {
  const { clientWidth: width, clientHeight: height } = trigger.ownerDocument.documentElement;
  const target = trigger.getBoundingClientRect();
  const offscreen = target.bottom < 0 || target.top > height || target.right < 0 || target.left > width;
  panel.style.visibility = offscreen ? 'hidden' : '';
  if (offscreen) {
    if (dismissOffscreen) panel.hidePopover();
    return;
  }
  const bubble = panel.getBoundingClientRect();
  const gap = 6;
  const edge = 8;
  const centerX = target.left + (target.width - bubble.width) / 2;
  const centerY = target.top + (target.height - bubble.height) / 2;
  const locations = {
    top: [centerX, target.top - bubble.height - gap],
    right: [target.right + gap, centerY],
    bottom: [centerX, target.bottom + gap],
    left: [target.left - bubble.width - gap, centerY],
  };
  const fits = {
    top: locations.top[1] >= edge,
    right: locations.right[0] + bubble.width <= width - edge,
    bottom: locations.bottom[1] + bubble.height <= height - edge,
    left: locations.left[0] >= edge,
  };
  const requested = Object.hasOwn(fits, panel.dataset.contextSide) ? panel.dataset.contextSide : 'top';
  const opposite = { top: 'bottom', right: 'left', bottom: 'top', left: 'right' }[requested];
  const placement = [requested, opposite, 'bottom', 'top', 'right', 'left'].find(side => fits[side]) ?? requested;
  const [left, top] = locations[placement];
  panel.style.left = Math.max(edge, Math.min(left, width - bubble.width - edge)) + 'px';
  panel.style.top = Math.max(edge, Math.min(top, height - bubble.height - edge)) + 'px';
}

function mountContext(scope, signal) {
  const trigger = scope.querySelector('[data-context-trigger]');
  const panel = scope.querySelector('[popover]');
  const document = scope.ownerDocument;
  const tooltip = panel.getAttribute('role') === 'tooltip';
  const hover = scope.dataset.nexusContext === 'hover';
  const opened = () => panel.matches(':popover-open');
  const reposition = (dismissOffscreen = false) => { if (opened()) positionContext(trigger, panel, dismissOffscreen); };
  let delay;
  let suppressed = false;
  let touch = false;

  function reveal() {
    clearTimeout(delay);
    if (suppressed) return;
    if (!opened()) panel.showPopover({ source: trigger });
    reposition();
  }

  function dismiss() {
    clearTimeout(delay);
    if (opened()) panel.hidePopover();
  }

  panel.addEventListener('toggle', () => {
    if (!tooltip) trigger.setAttribute('aria-expanded', String(opened()));
    reposition();
  }, { signal });
  if (tooltip || hover) {
    function hideAfterLeave() {
      clearTimeout(delay);
      delay = setTimeout(() => {
        if (scope.contains(document.activeElement) || trigger.matches(':hover') || panel.matches(':hover')) return;
        suppressed = false;
        dismiss();
      }, 180);
    }

    trigger.addEventListener('focus', () => {
      if (touch) return;
      suppressed = false;
      reveal();
    }, { signal });
    trigger.addEventListener('blur', () => { touch = false; hideAfterLeave(); }, { signal });
    trigger.addEventListener('pointerdown', event => { touch = event.pointerType === 'touch'; }, { signal });
    trigger.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      touch = false;
      suppressed = false;
      reveal();
    }, { signal });
    trigger.addEventListener('pointerleave', hideAfterLeave, { signal });
    panel.addEventListener('pointerenter', () => clearTimeout(delay), { signal });
    panel.addEventListener('pointerleave', hideAfterLeave, { signal });
    if (hover) {
      trigger.addEventListener('click', event => {
        if (touch) return;
        event.preventDefault();
        reveal();
      }, { signal });
    }
    if (tooltip) {
      trigger.addEventListener('click', () => {
        if (!touch) return;
        suppressed = false;
        if (opened()) dismiss();
        else reveal();
      }, { signal });
      document.addEventListener('pointerdown', event => {
        if (!scope.contains(event.target)) dismiss();
      }, { signal });
      document.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || !opened()) return;
        suppressed = true;
        dismiss();
      }, { signal });
    }
  }
  signal.addEventListener('abort', () => {
    dismiss();
    if (!tooltip) trigger.setAttribute('aria-expanded', 'false');
  }, { once: true });
  return reposition;
}

function mountControlActions(scope, signal) {
  const status = scope.querySelector('[role="status"]');
  scope.addEventListener('click', event => {
    const button = event.target.closest('button[data-control-message]');
    if (!button) return;
    const pressed = button.getAttribute('aria-pressed');
    if (pressed !== null) {
      button.setAttribute('aria-pressed', String(pressed !== 'true'));
      const target = scope.querySelector('[data-control-preview]');
      if (target && button.dataset.controlFormat) target.toggleAttribute('data-format-' + button.dataset.controlFormat, pressed !== 'true');
      if (button.dataset.controlTarget) {
        scope.querySelector('#' + button.dataset.controlTarget).hidden = pressed === 'true';
      }
    }
    if (status) status.textContent = pressed === null ? button.dataset.controlMessage :
      button.dataset.controlMessage + (pressed === 'true' ? ' desativado.' : ' ativado.');
  }, { signal });
  scope.addEventListener('change', event => {
    const option = event.target.closest('input[data-control-option]');
    if (!option) return;
    status.textContent = option.dataset.controlOption;
    const target = scope.querySelector('[data-control-preview]');
    if (target) target.dataset.alignment = option.value;
  }, { signal });
}

function mountControlForm(form, signal) {
  const status = form.querySelector('[role="status"]');
  const field = form.querySelector('input[name]');
  form.addEventListener('reset', () => { status.textContent = 'Valor restaurado.'; }, { signal });
  form.querySelector('[data-control-cancel]').addEventListener('click', () => {
    form.reset();
    status.textContent = 'Edição cancelada.';
  }, { signal });
  form.addEventListener('submit', event => {
    event.preventDefault();
    field.defaultValue = field.value;
    status.textContent = 'Preferência salva.';
  }, { signal });
}

/** Mounts contextual layers and button examples below root. Returns a cleanup function. */
export function mountInterface(root) {
  const controller = new AbortController();
  const { signal } = controller;
  for (const scope of root.querySelectorAll('[data-control-actions]')) mountControlActions(scope, signal);
  for (const form of root.querySelectorAll('[data-control-form]')) mountControlForm(form, signal);
  const layers = [...root.querySelectorAll('[data-nexus-context]')].map(scope => mountContext(scope, signal));
  if (layers.length) {
    const view = root.ownerDocument.defaultView;
    const reposition = () => layers.forEach(update => update());
    const finishScroll = () => layers.forEach(update => update(true));
    view.addEventListener('resize', finishScroll, { signal });
    view.addEventListener('scroll', reposition, { capture: true, signal });
    view.addEventListener('scrollend', finishScroll, { capture: true, signal });
  }
  return () => controller.abort();
}
