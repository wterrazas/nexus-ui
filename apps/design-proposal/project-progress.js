const localePercent = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 });
const localeNumber = new Intl.NumberFormat('pt-BR');
const repository = 'https://github.com/wterrazas/nexus-ui/blob/main/';

const latestSources = new Set(['AV-M109', 'AV-M110', 'AV-M111']);

const stages = [
  ['Pesquisa e direção visual', [
    [true, 'Inventário funcional de 132 destinos e 884 grupos revisados.'],
    [true, 'Contagem de exemplos e variantes reconciliada.'],
    [true, 'Direção visual autorizada e contrato inicial versionado.'],
  ]],
  ['Núcleo e catálogo por lotes', [
    [true, 'Bootstrap local, tokens CSS, temas persistentes e RTL.'],
    [true, 'Catálogo com busca, navegação e URLs diretas.'],
    [true, 'Demonstrações com código copiável e downloads em HTML nos lotes entregues.'],
    [true, 'Inventário de referência vinculado ao catálogo.'],
    [true, 'Fonte geradora de tokens versionada e contratos públicos do núcleo validados.'],
  ]],
  ['Catálogo de referência e fluxos', [
    [true, 'Matriz de cobertura por rota, exemplo e variante.'],
    [false, 'Concluir templates e fluxos completos com dados fictícios.'],
    [true, 'Revisão com leitor de tela aceita pelo responsável com base na amostra com Orca.'],
    [false, 'Aplicar a logomarca oficial e obter o aceite formal de paridade.'],
  ]],
  ['Integração e release', [
    [true, 'Exports npm disponíveis e consumo do tarball demonstrado em projeto isolado.'],
    [false, 'Fechar distribuição local e npm versionada e reproduzível.'],
    [false, 'Validar consumidores de referência HTML e Angular.'],
    [false, 'Concluir baselines de regressão, orçamentos e pipeline de release.'],
  ]],
  ['Governança', [
    [false, 'Publicar contratos versionados, schemas, llms.txt e skills de adoção e auditoria.'],
    [false, 'Entregar CLI de auditoria e relatórios HTML, JSON e Markdown.'],
    [false, 'Validar template GitLab com gate de 95% e cenários de certificação.'],
  ]],
];

function indicator(label, done, total, id) {
  const left = total - done;
  return `<div class="progress-indicator">
    <div class="progress-indicator-heading"><span id="${id}">${label}</span><strong>${localePercent.format(total ? done / total : 0)}</strong></div>
    <progress aria-labelledby="${id}" value="${done}" max="${Math.max(total, 1)}"></progress>
    <span>${localeNumber.format(done)} de ${localeNumber.format(total)} · ${localeNumber.format(left)} restantes</span>
  </div>`;
}

export function renderProjectProgress(entries, { examples }) {
  const linked = examples.filter(item => item.implementation);
  const routes = new Set(linked.map(item => item.plannedRoute));
  const variants = linked.reduce((total, item) => total + item.implementedVariants.length, 0);
  const totalVariants = examples.reduce((total, item) => total + item.variants.length, 0);

  const latest = linked.filter(item => latestSources.has(item.source));
  const latestVariants = latest.reduce((total, item) => total + item.implementedVariants.length, 0);
  const latestRoutes = [...new Set(latest.map(item => item.plannedRoute))];
  const pageLabels = new Map(entries.filter(entry => entry.type === 'page').map(entry => [entry.route, entry.label]));

  const milestones = stages.flatMap(([, items]) => items);
  return `
    <header class="page-heading"><div class="page-heading-copy">
      <h1>Andamento do projeto</h1>
      <p>Acompanhe a cobertura do catálogo, os marcos entregues e o trabalho restante.</p>
    </div></header>
    <section class="surface demo mb-4" aria-labelledby="progress-overall">
      ${indicator('Marcos concluídos no projeto', milestones.filter(([done]) => done).length, milestones.length, 'progress-overall')}
      <p class="mb-0">Cada marco tem o mesmo peso. A cobertura do catálogo é medida separadamente.</p>
    </section>
    <section class="surface demo" aria-labelledby="progress-coverage-title">
      <h2 id="progress-coverage-title">Cobertura do catálogo</h2>
      <p>Uma rota entra na contagem quando tem ao menos um exemplo vinculado. Veja também a cobertura por exemplo e variante. O aceite formal de paridade segue em aberto.</p>
      <div class="progress-indicators">
        ${indicator('Rotas com exemplos vinculados', routes.size, entries.filter(entry => entry.type === 'page').length, 'progress-routes')}
        ${indicator('Exemplos vinculados', linked.length, examples.length, 'progress-examples')}
        ${indicator('Variantes vinculadas', variants, totalVariants, 'progress-variants')}
      </div>
    </section>
    <section class="section-space" aria-labelledby="project-stages-title">
      <h2 id="project-stages-title">Etapas do projeto</h2>
      <p>Cada percentual divide os marcos concluídos pelos marcos listados na etapa, com peso igual dentro dela. O painel acompanha entregas verificáveis e a cobertura do catálogo em métricas próprias.</p>
      <div class="demo-stack" data-layout="catalog-grid">${stages.map(([title, milestones], index) => `
        <section class="surface demo">
          <h3>${title}</h3>
          ${indicator('Marcos concluídos', milestones.filter(([done]) => done).length, milestones.length, 'progress-stage-' + index)}
          <ul class="progress-milestones">${milestones.map(([done, label]) => `
            <li><span class="badge text-bg-${done ? 'success' : 'secondary'}">${done ? 'Concluído' : 'Pendente'}</span> <span>${label}</span></li>`).join('')}
          </ul>
        </section>`).join('')}</div>
    </section>
    <section class="section-space surface demo progress-release" aria-labelledby="progress-last-title">
      <h2 id="progress-last-title">Última entrega</h2>
      <p>${localeNumber.format(latest.length)} exemplos e ${localeNumber.format(latestVariants)} variantes vinculados nas três famílias revisadas.</p>
      <ul>${latestRoutes.map(route => `<li><a href="${route}">${pageLabels.get(route)}</a></li>`).join('')}</ul>
      <p class="mb-0"><a href="${repository}.codex-context/ROADMAP.md">Roadmap</a> · <a href="${repository}.codex-context/STATUS.md">Validações e pendências</a></p>
    </section>`;
}
