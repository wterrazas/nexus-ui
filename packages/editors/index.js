const toggleCommands = ['bold', 'italic', 'underline', 'strikeThrough', 'insertOrderedList', 'insertUnorderedList'];

function bindEditor(root, signal) {
  const document = root.ownerDocument;
  const editable = root.querySelector('[contenteditable]');
  const toolbar = root.querySelector('[data-editor-toolbar]');
  const linkForm = root.querySelector('[data-editor-link-form]');
  const link = linkForm?.querySelector('input');
  const status = root.querySelector('[role="status"]');
  const buttons = [...toolbar.querySelectorAll('[data-editor-command]')];
  const contextual = root.hasAttribute('data-editor-contextual');
  let savedRange;

  function inside(range) {
    return range && editable.contains(range.commonAncestorContainer);
  }

  function track() {
    const selection = document.getSelection();
    const range = selection.rangeCount ? selection.getRangeAt(0) : null;
    if (inside(range)) {
      savedRange = range.cloneRange();
      for (const button of buttons) {
        if (toggleCommands.includes(button.dataset.editorCommand)) {
          button.setAttribute('aria-pressed', String(document.queryCommandState(button.dataset.editorCommand)));
        }
      }
      if (contextual && (!linkForm || linkForm.hidden)) toolbar.hidden = range.collapsed;
    }
  }

  function restore() {
    const range = savedRange;
    editable.focus();
    if (inside(range)) {
      const selection = document.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
  }

  function command(name, value = null) {
    restore();
    document.execCommand(name, false, value);
    track();
  }

  function closeLink() {
    linkForm.hidden = true;
    link.value = '';
    link.setCustomValidity('');
    restore();
  }

  document.addEventListener('selectionchange', track, { signal });
  editable.addEventListener('paste', event => {
    event.preventDefault();
    document.execCommand('insertText', false, event.clipboardData?.getData('text/plain') ?? '');
  }, { signal });
  editable.addEventListener('drop', event => event.preventDefault(), { signal });
  toolbar.addEventListener('mousedown', event => {
    if (event.target.closest('button')) event.preventDefault();
  }, { signal });
  toolbar.addEventListener('click', event => {
    const button = event.target.closest('[data-editor-command]');
    if (!button) return;
    const name = button.dataset.editorCommand;
    if (name === 'createLink') {
      if (!inside(savedRange) || savedRange.collapsed) {
        status.textContent = 'Selecione o texto que receberá o link.';
        restore();
        return;
      }
      linkForm.hidden = false;
      status.textContent = '';
      link.focus();
    } else {
      command(name, button.dataset.editorValue);
    }
  }, { signal });

  if (linkForm) {
    link.addEventListener('input', () => link.setCustomValidity(''), { signal });
    linkForm.querySelector('[data-editor-cancel-link]').addEventListener('click', closeLink, { signal });
    linkForm.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLink();
      }
    }, { signal });
    linkForm.addEventListener('submit', event => {
      event.preventDefault();
      let url;
      try {
        url = new URL(link.value.trim());
      } catch {
        link.setCustomValidity('Informe um endereço HTTP ou HTTPS completo.');
      }
      if (url && !['http:', 'https:'].includes(url.protocol)) {
        link.setCustomValidity('Informe um endereço HTTP ou HTTPS completo.');
      }
      if (!link.reportValidity()) return;
      command('createLink', url.href);
      closeLink();
      status.textContent = 'Link adicionado.';
    }, { signal });
  }

  if (contextual) {
    root.addEventListener('focusout', event => {
      if (!root.contains(event.relatedTarget)) toolbar.hidden = true;
    }, { signal });
  }

  root.querySelector('[data-editor-send]')?.addEventListener('click', () => {
    if (!editable.textContent.trim()) {
      status.textContent = 'Digite um comentário antes de enviar.';
      editable.focus();
      return;
    }
    editable.replaceChildren();
    savedRange = undefined;
    status.textContent = 'Comentário enviado na demonstração.';
    editable.focus();
  }, { signal });
}

export function mountEditors(root) {
  const controller = new AbortController();
  for (const editor of root.querySelectorAll('[data-nexus-editor]')) bindEditor(editor, controller.signal);
  return () => controller.abort();
}
