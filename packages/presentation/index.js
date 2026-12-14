function mountCarousel(scope, signal) {
  const slides = [...scope.querySelectorAll('[data-slide]')];
  const selectors = [...scope.querySelectorAll('[data-slide-to]')];
  const rotation = scope.querySelector('[data-carousel-rotation]');
  const status = scope.querySelector('[data-carousel-status]');
  const document = scope.ownerDocument;
  const motion = document.defaultView.matchMedia('(prefers-reduced-motion: reduce)');
  const configuredDelay = Number(scope.dataset.carouselInterval);
  const delay = configuredDelay >= 1000 ? configuredDelay : 5000;
  let current = Math.max(0, slides.findIndex(slide => !slide.hidden));
  let playing = scope.hasAttribute('data-carousel-autoplay') && !motion.matches && !scope.contains(document.activeElement);
  let hovered = document.defaultView.matchMedia('(hover: hover)').matches && scope.matches(':hover');
  let timer;
  let fadeLayer;
  let pointerRotation;

  function show(index) {
    const next = (index + slides.length) % slides.length;
    fadeLayer?.remove();
    if (current !== next && scope.dataset.transition === 'fade' && !motion.matches) {
      const outgoing = slides[current].querySelector('.nexus-carousel-media').firstElementChild;
      fadeLayer = outgoing.cloneNode(true);
      fadeLayer.classList.add('nexus-carousel-outgoing');
      fadeLayer.setAttribute('aria-hidden', 'true');
      slides[next].querySelector('.nexus-carousel-media').append(fadeLayer);
      const layer = fadeLayer;
      layer.animate([{ opacity: 1 }, { opacity: 0 }], 350).finished.then(() => layer.remove());
    }
    current = next;
    slides.forEach((slide, position) => { slide.hidden = position !== current; });
    selectors.forEach(button => {
      if (Number(button.dataset.slideTo) === current) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    status.textContent = slides[current].getAttribute('aria-label');
  }

  function schedule() {
    clearTimeout(timer);
    if (!playing || hovered || document.hidden) return;
    timer = setTimeout(() => {
      show(current + 1);
      schedule();
    }, delay);
  }

  function setPlaying(next) {
    playing = next;
    status.setAttribute('aria-live', playing ? 'off' : 'polite');
    if (rotation) rotation.textContent = playing ? 'Pausar reprodução' : 'Iniciar reprodução';
    schedule();
  }

  function select(index) {
    setPlaying(false);
    show(index);
  }

  rotation?.addEventListener('pointerdown', () => {
    pointerRotation = !playing;
  }, { signal });
  scope.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button === rotation) {
      setPlaying((event.detail > 0 ? pointerRotation : undefined) ?? !playing);
      pointerRotation = undefined;
    } else if (button.hasAttribute('data-slide-to')) select(Number(button.dataset.slideTo));
    else if (button.hasAttribute('data-slide-step')) select(current + Number(button.dataset.slideStep));
  }, { signal });
  scope.addEventListener('keydown', event => {
    if (!event.target.matches('[data-slide-to], [data-slide-step]')) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const rtl = getComputedStyle(scope).direction === 'rtl';
    const forward = event.key === (rtl ? 'ArrowLeft' : 'ArrowRight');
    event.preventDefault();
    select(current + (forward ? 1 : -1));
  }, { signal });
  scope.addEventListener('focusin', () => setPlaying(false), { signal });
  scope.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    hovered = true;
    schedule();
  }, { signal });
  scope.addEventListener('pointerleave', () => {
    hovered = false;
    schedule();
  }, { signal });
  motion.addEventListener('change', () => {
    if (motion.matches) {
      fadeLayer?.remove();
      setPlaying(false);
    }
  }, { signal });
  document.addEventListener('visibilitychange', schedule, { signal });
  signal.addEventListener('abort', () => {
    fadeLayer?.remove();
    clearTimeout(timer);
  }, { once: true });
  show(current);
  setPlaying(playing);
}

function mountFooterForm(form, signal) {
  const status = form.querySelector('[data-footer-status]');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = [...new FormData(form).values()];
    status.textContent = form.dataset.footerSuccess.replace('{valor}', () => values[0] ?? '');
    for (const field of form.elements) {
      if (field instanceof HTMLInputElement && field.type !== 'email') field.defaultValue = field.value;
      if (field instanceof HTMLTextAreaElement) field.defaultValue = field.value;
    }
    if (form.hasAttribute('data-footer-clear')) form.reset();
  }, { signal });
  form.addEventListener('reset', () => {
    if (form.dataset.footerReset) status.textContent = form.dataset.footerReset;
  }, { signal });
}

function mountProgressAction(scope, signal) {
  const button = scope.querySelector('button');
  const bar = scope.querySelector('[role="progressbar"]');
  const output = scope.querySelector('[data-progress-value]');
  const status = scope.querySelector('[role="status"]');
  const initialValue = Number(bar.getAttribute('aria-valuenow'));
  let timer;

  function update(value) {
    bar.setAttribute('aria-valuenow', value);
    bar.style.setProperty('--nexus-progress-value', value + '%');
    output.textContent = value + '%';
  }

  function stop() {
    clearInterval(timer);
    timer = undefined;
    bar.removeAttribute('data-progress-active');
    button.removeAttribute('aria-disabled');
  }

  button.addEventListener('click', () => {
    if (timer !== undefined) return;
    if (scope.dataset.nexusProgress === 'storage') {
      update(initialValue - 18);
      status.textContent = 'Arquivos temporários removidos. Uso reduzido para ' + output.textContent + '.';
      return;
    }
    let value = 0;
    update(value);
    bar.setAttribute('data-progress-active', '');
    button.setAttribute('aria-disabled', 'true');
    status.textContent = 'Exportação em andamento.';
    timer = setInterval(() => {
      value += 20;
      update(value);
      if (value === 100) {
        stop();
        status.textContent = 'Exportação concluída.';
      }
    }, 250);
  }, { signal });
  signal.addEventListener('abort', () => {
    if (timer === undefined) return;
    stop();
    update(initialValue);
    status.textContent = '';
  }, { once: true });
}

/** Mounts carousels and demo actions. Returns a function that releases listeners and timers. */
export function mountPresentation(root) {
  const controller = new AbortController();
  const { signal } = controller;
  for (const scope of root.querySelectorAll('[data-nexus-carousel]')) mountCarousel(scope, signal);
  for (const form of root.querySelectorAll('[data-nexus-footer-form]')) mountFooterForm(form, signal);
  for (const scope of root.querySelectorAll('[data-nexus-progress]')) mountProgressAction(scope, signal);
  return () => controller.abort();
}
