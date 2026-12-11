import { mountFeedback } from '/modules/feedback.js';
import { mountPatterns } from '/modules/patterns.js';
import { mountNavigation } from '/modules/navigation.js';
import { mountLoading } from '/modules/loading.js';
import { mountFormWorkflows } from '/modules/form-workflows.js';
import { mountFieldExtras } from '/modules/field-extras.js';
import { mountEditors } from '/modules/editors.js';
import { mountForms } from '/modules/forms.js';
import { mountUtilities } from '/modules/utilities.js';
import { mountSequences } from '/modules/sequences.js';
import { mountWidgets } from '/modules/widgets.js';
import { mountInteractions } from '/modules/interactions.js';
import { mountInterface } from '/modules/interface.js';
import { mountPresentation } from '/modules/presentation.js';

export function renderComponents(root, family, preferences, actions) {
  const download = document.createElement('a');
  download.className = 'btn btn-outline-secondary align-self-start';
  download.textContent = 'Baixar exemplos em HTML';
  download.download = 'nexus-' + family.id + '.html';
  const updateDownload = ({ theme, direction }) => {
    const path = family.id + '.html';
    download.href = document.documentElement.hasAttribute('data-static-site')
      ? '/exemplos/' + theme + '/' + direction + '/' + path
      : '/exemplos/' + path + '?tema=' + theme + '&direcao=' + direction;
  };
  updateDownload(preferences.getState());
  preferences.subscribe(updateDownload);
  (actions ?? root).append(download);
  if (family.layout || family.groups) root.dataset.layout = family.layout ?? 'catalog-grid';
  const sections = new Map();

  for (const example of family.examples) {
    const section = document.createElement('section');
    section.className = 'surface demo component-example';
    section.id = 'exemplo-' + example.id;
    if (example.span) section.dataset.span = example.span;
    if (example.galleryRole) section.dataset.iconSection = example.galleryRole;
    section.innerHTML = `
      <h2>${example.title}</h2>
      <p>${example.description}</p>
      <div class="${family.wrapper ?? 'nexus-feedback'}">${example.markup}</div>
      <details class="component-source">
        <summary title="Ver código HTML"><span aria-hidden="true">&lt;/&gt;</span><span class="visually-hidden">Ver código HTML</span></summary>
        <button class="btn btn-outline-secondary" type="button">Copiar trecho HTML</button>
        <pre tabindex="0" role="region" aria-label="Trecho HTML"><code></code></pre>
        <p role="status"></p>
      </details>`;
    if (family.id === 'botoes' && example.id === 'so-icone') {
      section.dataset.compact = '';
      section.querySelector('h2').classList.add('visually-hidden');
      section.querySelector('p').classList.add('visually-hidden');
    }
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
    sections.set(example.id, section);
  }
  const groups = family.groups ?? family.examples.map(example => [example.id]);
  for (const ids of groups) {
    if (ids.length === 1) root.append(sections.get(ids[0]));
    else {
      const group = document.createElement('div');
      group.className = 'surface demo-group';
      for (const id of ids) {
        const section = sections.get(id);
        section.classList.remove('surface');
        group.append(section);
      }
      root.append(group);
    }
  }
  const mounts = { feedback: mountFeedback, patterns: mountPatterns, navigation: mountNavigation, loading: mountLoading, presentation: mountPresentation, interface: mountInterface, interactions: mountInteractions, widgets: mountWidgets, sequences: mountSequences, utilities: mountUtilities, forms: mountForms, editors: mountEditors, 'field-extras': mountFieldExtras, 'form-workflows': mountFormWorkflows };
  for (const module of family.modules ?? [family.module ?? 'feedback']) mounts[module](root);
}
