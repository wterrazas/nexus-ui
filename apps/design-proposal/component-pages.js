import { mountFeedback } from '/modules/feedback.js';
import { mountPatterns } from '/modules/patterns.js';
import { mountNavigation } from '/modules/navigation.js';
import { mountLoading } from '/modules/loading.js';
import { mountInteractions } from '/modules/interactions.js';
import { mountInterface } from '/modules/interface.js';
import { mountPresentation } from '/modules/presentation.js';

export function renderComponents(root, family, preferences) {
  const download = document.createElement('a');
  download.className = 'btn btn-outline-secondary align-self-start';
  download.textContent = 'Baixar exemplos em HTML';
  const updateDownload = ({ theme, direction }) => {
    download.href = '/exemplos/' + family.id + '.html?tema=' + theme + '&direcao=' + direction;
  };
  updateDownload(preferences.getState());
  preferences.subscribe(updateDownload);
  root.append(download);

  for (const example of family.examples) {
    const section = document.createElement('section');
    section.className = 'surface demo component-example';
    section.id = 'exemplo-' + example.id;
    section.innerHTML = `
      <h2>${example.title}</h2>
      <p>${example.description}</p>
      <div class="${family.wrapper ?? 'nexus-feedback'}">${example.markup}</div>
      <details class="component-source">
        <summary>Ver código HTML</summary>
        <button class="btn btn-outline-secondary" type="button">Copiar trecho HTML</button>
        <pre tabindex="0" role="region" aria-label="Trecho HTML"><code></code></pre>
        <p role="status"></p>
      </details>`;
    section.querySelector('.component-source code').textContent = example.markup.trim();
    section.querySelector('.component-source button').addEventListener('click', async () => {
      const status = section.querySelector('.component-source [role="status"]');
      try {
        await navigator.clipboard.writeText(example.markup.trim());
        status.textContent = 'Trecho HTML copiado.';
      } catch {
        status.textContent = 'Selecione o trecho para copiá-lo manualmente.';
      }
    });
    root.append(section);
  }
  const mounts = { feedback: mountFeedback, patterns: mountPatterns, navigation: mountNavigation, loading: mountLoading, presentation: mountPresentation, interface: mountInterface, interactions: mountInteractions };
  for (const module of family.modules ?? [family.module ?? 'feedback']) mounts[module](root);
}
