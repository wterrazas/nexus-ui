import { studio } from './studio.js';

// Only the portal imports this module. Exports are built from the renderer, never the portal DOM.
async function embeddedStyles(view, id) {
  const response = await fetch('/studio.css');
  if (!response.ok) throw Error();
  let css = await response.text();
  if (view >= 9) {
    const extra = await fetch(view >= 20 ? '/apps.css' : '/shop.css');
    if (!extra.ok) throw Error();
    css += await extra.text();
    css = css.replaceAll('/assets/catalog.webp', await dataURL('/assets/catalog.webp'));
  }
  for (const file of ['team-portraits.webp', 'workspace-courtyard.webp', 'world.svg']) {
    const path = '/assets/' + file;
    const needed =
      file === 'world.svg'
        ? view === 3 && (!id || id === 'mapa')
        : file === 'workspace-courtyard.webp'
          ? view >= 20 || view === 13 || (view === 1 && (!id || id === 'lancamento'))
          : true;
    if (!needed) {
      css = css.replaceAll('url(' + path + ')', 'none');
      continue;
    }
    const url = await dataURL(path);
    css = css.replaceAll(path, url);
  }
  return css;
}

async function dataURL(path) {
  const data = await fetch(path);
  if (!data.ok) throw Error();
  const blob = await data.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
const files = ['manual.pdf', 'campanha.docx', 'ativos.zip'].map((name) => ({ name, url: '/assets/' + name }));
export function displayStudio(main, view, renderer = studio) {
  const root = document.createElement('div');
  main.append(root);

  const modal = document.createElement('dialog');
  modal.dataset.portalOnly = '';
  modal.className = 'studio-source';
  modal.setAttribute('aria-label', 'Código do exemplo');
  modal.innerHTML =
    '<form method="dialog"><button class="btn btn-outline-secondary">Fechar</button></form><h2></h2><p>HTML, estilos e interações independentes. Os controles de documentação ficam apenas no Nexus UI.</p><button class="btn btn-primary">Copiar código</button> <a class="btn btn-outline-secondary">Baixar HTML</a><p role="status"></p><pre tabindex="0"><code></code></pre>';
  main.append(modal);
  const code = modal.querySelector('code'),
    status = modal.querySelector('[role=status]'),
    download = modal.querySelector('a'),
    copy = modal.querySelector('.btn-primary');
  let pending = 0;
  modal.onclose = () => {
    pending++;
    URL.revokeObjectURL(download.href);
    code.textContent = '';
  };
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      status.textContent = 'Código copiado.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      status.textContent = 'Código selecionado. Use Ctrl+C ou ⌘C.';
    }
  };
  function decorate() {
    for (const parent of root.querySelectorAll('header,section')) {
      if (parent.querySelector(':scope > [data-portal-only]')) continue;
      const id = parent.dataset.key || '';
      const label = parent.querySelector('h1,h2').textContent;
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.dataset.portalOnly = '';
      trigger.textContent = '</>';
      trigger.title = 'Ver código de ' + label;
      trigger.setAttribute('aria-label', trigger.title);
      parent.append(trigger);
      trigger.onclick = async () => {
        const ticket = ++pending;
        modal.querySelector('h2').textContent = label;
        status.textContent = 'Preparando código…';
        copy.disabled = true;
        download.hidden = true;
        modal.showModal();
        try {
          const css = await embeddedStyles(view, id);
          let bundle = '';
          if (
            view < 20 &&
            (view >= 9 || parent === root.querySelector('header') || parent.querySelector('[data-chart]'))
          ) {
            const [lib, license] = await Promise.all(
              ['/apexcharts.min.js', '/apex-license.txt'].map(async (path) => {
                const response = await fetch(path);
                if (!response.ok) throw Error();
                return response.text();
              }),
            );
            bundle = `<script>/*! ${license} */
${lib.replace(/<\/script/gi, '<\\/script')}
</script>`;
          }
          const attachments =
            view === 1 && (!id || id === 'aprovacoes')
              ? await Promise.all(
                  files.map(async (file) => ({ name: file.name, url: await dataURL(file.url) })),
                )
              : [];
          if (ticket !== pending) return;
          const theme = document.documentElement.dataset.bsTheme;
          const fragment = `${bundle}<style>${css}</style>
<div data-bs-theme="${theme}" dir="${document.documentElement.dir}"><div ${id ? 'data-single' : ''}></div></div>
<script>(${renderer.toString()})(document.currentScript.previousElementSibling.firstElementChild,${view},${JSON.stringify(id)},${JSON.stringify(attachments)});</script>`;
          code.textContent = fragment;
          const page = `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${label.replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</title><body style="margin:3%;background:${theme === 'dark' ? '#111219' : '#eef1f5'}">${fragment}</body></html>`;
          download.download = 'nexus-' + (id || 'visao-' + view) + '.html';
          download.href = URL.createObjectURL(new Blob([page], { type: 'text/html' }));
          copy.disabled = false;
          download.hidden = false;
          status.textContent = '';
        } catch {
          status.textContent = 'Não foi possível carregar os recursos. Feche e tente novamente.';
        }
      };
    }
  }
  renderer(root, view, '', files, decorate);
  decorate();
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
