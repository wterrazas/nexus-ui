function mediaClock(seconds) {
  const time = Math.max(0, Math.floor(seconds || 0));
  return Math.floor(time / 60) + ':' + String(time % 60).padStart(2, '0');
}

function mountVideoPlayer(scope, signal) {
  const video = scope.querySelector('video');
  const shell = scope.querySelector('[data-video-shell]');
  const document = scope.ownerDocument;
  const play = scope.querySelector('[data-video-play]');
  const mute = scope.querySelector('[data-video-mute]');
  const volume = scope.querySelector('[data-video-volume]');
  const seek = scope.querySelector('[data-video-seek]');
  const clock = scope.querySelector('[data-video-clock]');
  const floating = scope.querySelector('[data-video-float]');
  const fullscreen = scope.querySelector('[data-video-fullscreen]');
  const status = scope.querySelector('[data-video-status]');
  const choices = [...scope.querySelectorAll('[data-video-review]')];

  function updateTime() {
    if (!seek) return;
    const duration = Number.isFinite(video.duration) ? video.duration : 0;
    seek.max = String(duration);
    seek.disabled = !duration;
    seek.value = String(video.currentTime);
    seek.setAttribute('aria-valuetext', mediaClock(video.currentTime) + ' de ' + mediaClock(duration));
    clock.textContent = mediaClock(video.currentTime) + ' / ' + mediaClock(duration);
  }

  function updateControls() {
    if (play) play.textContent = video.paused ? 'Reproduzir' : 'Pausar';
    if (mute) {
      mute.setAttribute('aria-pressed', String(video.muted));
      volume.value = String(video.volume);
    }
  }

  function setFloating(active) {
    shell.toggleAttribute('data-floating', active);
    floating.setAttribute('aria-pressed', String(active));
    floating.querySelector('[data-video-float-label]').textContent = active ? 'Fechar janela flutuante' : 'Janela flutuante';
  }

  if (play) {
    video.controls = false;
    scope.querySelector('[data-video-controls]').hidden = false;
    video.addEventListener('loadedmetadata', updateTime, { signal });
    video.addEventListener('timeupdate', updateTime, { signal });
    for (const event of ['play', 'pause', 'ended', 'volumechange']) video.addEventListener(event, updateControls, { signal });
    seek.addEventListener('input', () => { video.currentTime = Number(seek.value); }, { signal });
    volume.addEventListener('input', () => {
      video.volume = Number(volume.value);
      if (video.volume > 0) video.muted = false;
    }, { signal });
    scope.querySelector('[data-video-rate]').addEventListener('change', event => {
      video.playbackRate = Number(event.target.value);
    }, { signal });
    updateTime();
    updateControls();
  }

  if (fullscreen) {
    fullscreen.hidden = !document.fullscreenEnabled;
    document.addEventListener('fullscreenchange', () => {
      fullscreen.textContent = document.fullscreenElement === shell ? 'Sair da tela inteira' : 'Tela inteira';
    }, { signal });
  }

  scope.addEventListener('click', async event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button === play) {
      if (!video.paused) video.pause();
      else {
        try {
          await video.play();
        } catch (error) {
          if (error.name !== 'AbortError' && !signal.aborted) status.textContent = 'Não foi possível reproduzir o vídeo.';
        }
      }
    } else if (button === mute) {
      video.muted = !video.muted;
    } else if (button === floating) {
      setFloating(!shell.hasAttribute('data-floating'));
    } else if (button === fullscreen) {
      try {
        if (document.fullscreenElement === shell) await document.exitFullscreen();
        else await shell.requestFullscreen();
      } catch {
        if (!signal.aborted) status.textContent = 'Tela inteira indisponível neste contexto.';
      }
    } else if (button.hasAttribute('data-video-time')) {
      video.currentTime = Number(button.dataset.videoTime);
      status.textContent = 'Trecho selecionado em ' + mediaClock(video.currentTime) + '.';
    } else if (button.hasAttribute('data-video-review')) {
      choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
      status.textContent = button.dataset.videoReview;
    }
  }, { signal });

  if (floating) {
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && shell.hasAttribute('data-floating') && scope.contains(document.activeElement)) {
        if (document.fullscreenElement) return;
        setFloating(false);
        floating.focus();
      }
    }, { signal });
  }

  video.addEventListener('error', () => { status.textContent = 'O arquivo de vídeo está indisponível.'; }, { signal });
  signal.addEventListener('abort', () => {
    video.pause();
    if (floating) setFloating(false);
    if (document.fullscreenElement === shell) document.exitFullscreen().catch(() => {});
    if (play) {
      video.controls = true;
      scope.querySelector('[data-video-controls]').hidden = true;
    }
  }, { once: true });
}

function mountClipDialog(scope, signal) {
  const dialog = scope.querySelector('dialog');
  const video = dialog.querySelector('video');
  const title = dialog.querySelector('h3');
  let opener;
  let start = 0;
  let end = 0;

  scope.addEventListener('click', event => {
    const button = event.target.closest('[data-video-clip]');
    if (!button) return;
    opener = button;
    start = Number(button.dataset.videoClip);
    end = start + 4;
    title.textContent = button.textContent;
    video.currentTime = start;
    dialog.showModal();
  }, { signal });

  video.addEventListener('seeking', () => {
    if (!dialog.open) return;
    if (video.currentTime < start || video.currentTime > end) video.currentTime = Math.min(end, Math.max(start, video.currentTime));
  }, { signal });
  video.addEventListener('play', () => {
    if (video.currentTime >= end) video.currentTime = start;
  }, { signal });
  video.addEventListener('timeupdate', () => {
    if (dialog.open && video.currentTime >= end) video.pause();
  }, { signal });
  dialog.addEventListener('close', () => {
    video.pause();
    opener?.focus();
  }, { signal });
  signal.addEventListener('abort', () => {
    video.pause();
    if (dialog.open) dialog.close();
  }, { once: true });
}

function mountScrollPanel(scope, signal) {
  const viewport = scope.querySelector('[data-scroll-viewport]');
  const indicator = scope.querySelector('[data-scroll-indicator]');
  const form = scope.querySelector('form');
  const items = viewport.querySelector('[data-scroll-items]');

  function updatePosition() {
    const travel = viewport.scrollHeight - viewport.clientHeight;
    indicator.value = travel > 0 ? Math.max(0, viewport.scrollTop) * 100 / travel : 0;
  }

  if (indicator) {
    viewport.addEventListener('scroll', updatePosition, { signal });
    const observer = new ResizeObserver(updatePosition);
    observer.observe(viewport);
    if (items) observer.observe(items);
    signal.addEventListener('abort', () => observer.disconnect(), { once: true });
    updatePosition();
  }

  viewport.addEventListener('keydown', event => {
    if (event.target !== viewport || event.altKey || event.ctrlKey || event.metaKey) return;
    const horizontal = { ArrowLeft: -40, ArrowRight: 40 }[event.key];
    const vertical = { ArrowUp: -40, ArrowDown: 40, PageUp: -viewport.clientHeight,
      PageDown: viewport.clientHeight, Home: -viewport.scrollHeight, End: viewport.scrollHeight }[event.key];
    if (horizontal && viewport.scrollWidth > viewport.clientWidth) {
      event.preventDefault();
      viewport.scrollLeft += horizontal;
    } else if (vertical && viewport.scrollHeight > viewport.clientHeight) {
      event.preventDefault();
      viewport.scrollTop += vertical;
    }
  }, { signal });

  scope.addEventListener('click', event => {
    const button = event.target.closest('[data-scroll-to]');
    if (!button) return;
    viewport.scrollTop = button.dataset.scrollTo === 'end' ? viewport.scrollHeight : 0;
  }, { signal });

  form?.addEventListener('submit', event => {
    event.preventDefault();
    const field = form.querySelector('input');
    const message = field.value.trim();
    if (!message) {
      field.value = '';
      field.focus();
      return;
    }
    const entry = scope.ownerDocument.createElement('li');
    entry.textContent = 'Você: ' + message;
    items.append(entry);
    form.reset();
    viewport.scrollTop = viewport.scrollHeight;
    scope.querySelector('[data-scroll-status]').textContent = 'Mensagem enviada ao histórico.';
    field.focus();
  }, { signal });
}

function mountRatingPanel(scope, signal) {
  const groups = [...scope.querySelectorAll('[data-rating-stars]')];
  const status = scope.querySelector('[data-rating-status]');
  const selectedScore = group => Number(group.querySelector('input:checked')?.value ?? 0);

  function updateStars() {
    for (const group of groups) {
      const score = selectedScore(group);
      for (const label of group.querySelectorAll('label[data-rating-value]')) {
        label.toggleAttribute('data-filled', Number(label.dataset.ratingValue) <= score);
      }
    }
  }

  updateStars();
  scope.addEventListener('change', event => {
    if (!event.target.matches('input[type="radio"]')) return;
    updateStars();
    if (status) {
      const stars = event.target.closest('[data-rating-stars]');
      const label = stars?.querySelector('legend').textContent;
      status.textContent = stars ? label + ': ' + event.target.value + ' de 5.' : 'Recomendação: ' + event.target.value + ' de 10.';
    }
  }, { signal });
  if (scope.matches('form')) {
    scope.addEventListener('submit', event => {
      event.preventDefault();
      const average = groups.reduce((total, group) => total + selectedScore(group), 0) / groups.length;
      status.textContent = 'Avaliação registrada. Média: ' + average.toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + ' de 5.';
    }, { signal });
  }
}

export function mountWidgets(root) {
  const controller = new AbortController();
  const { signal } = controller;
  for (const scope of root.querySelectorAll('[data-nexus-video]')) mountVideoPlayer(scope, signal);
  for (const scope of root.querySelectorAll('[data-nexus-clips]')) mountClipDialog(scope, signal);
  for (const scope of root.querySelectorAll('[data-nexus-scroll]')) mountScrollPanel(scope, signal);
  for (const scope of root.querySelectorAll('[data-nexus-rating]')) mountRatingPanel(scope, signal);
  for (const form of root.querySelectorAll('[data-nexus-prototype-form]')) {
    const output = form.querySelector('[role="status"]');
    const name = form.elements.namedItem('name');
    form.addEventListener('reset', () => {
      name.setCustomValidity('');
      output.textContent = '';
    }, { signal });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (name.value.trim().length < 3) {
        name.setCustomValidity('Informe pelo menos três caracteres no nome.');
        name.reportValidity();
        return;
      }
      form.reset();
      output.textContent = 'Registro salvo na demonstração.';
    }, { signal });
    form.addEventListener('input', event => event.target.setCustomValidity(''), { signal });
  }
  return () => controller.abort();
}
