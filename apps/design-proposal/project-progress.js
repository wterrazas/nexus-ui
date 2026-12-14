const localePercent = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 });
const localeNumber = new Intl.NumberFormat('pt-BR');
const repository = 'https://github.com/wterrazas/nexus-ui/blob/main/';

const latestSources = new Set(['AV-M112', 'AV-M113']);

// O teste de andamento confere a lista com os relatórios de paridade.
export const reviewedSources = [
  'AV-M083', 'AV-M084', 'AV-M085', 'AV-M086', 'AV-M087', 'AV-M088', 'AV-M089',
  'AV-M090', 'AV-M091', 'AV-M092', 'AV-M093', 'AV-M094', 'AV-M095', 'AV-M096',
  'AV-M097', 'AV-M098', 'AV-M099', 'AV-M100', 'AV-M101', 'AV-M103', 'AV-M104',
  'AV-M105', 'AV-M106', 'AV-M107', 'AV-M108', 'AV-M109', 'AV-M110', 'AV-M111', 'AV-M112', 'AV-M113',
];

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
    [true, 'Modelos e fluxos com dados fictícios validados. <a href="/fluxos">Abrir demonstrações</a>'],
    [true, 'Revisão com leitor de tela aceita pelo responsável com base na amostra com Orca.'],
    [false, 'Concluir a revisão restante e obter o aceite formal de paridade.'],
  ]],
  ['Integração e release', [
    [true, 'Exports npm disponíveis e consumo do tarball demonstrado em projeto isolado.'],
    [true, 'Distribuições local e npm 0.2.0 reproduzidas e verificadas com SHA-256.'],
    [true, 'Consumidores HTML e Angular validados em Chromium e Firefox.'],
    [true, 'Referências visuais, limites de desempenho e pipeline de release verificados.'],
  ]],
  ['Governança', [
    [true, '<a href="/ia">Contratos, schemas, llms.txt e skills de adoção e auditoria.</a>'],
    [true, `<a href="${repository}docs/auditoria.md">CLI de auditoria e relatórios HTML, JSON e Markdown.</a>`],
    [true, `<a href="${repository}docs/gitlab-consumidores.md">Template GitLab e limite de 95% validados localmente.</a>`],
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

  const reviewed = linked.filter(item => reviewedSources.includes(item.source));
  const reviewedVariants = reviewed.reduce((sum, item) => sum + item.variants.length, 0);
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
    <section class="surface demo mt-3" aria-labelledby="review-title">
      <h2 id="review-title">Revisão de paridade</h2>
      <p>A marca em texto foi autorizada. O aceite formal aguarda a revisão das interações, dos estados e da composição das variantes restantes.</p>
      <div class="progress-indicators">
        ${indicator('Rotas revisadas', new Set(reviewed.map(item => item.plannedRoute)).size, routes.size, 'review-routes')}
        ${indicator('Variantes revisadas', reviewedVariants, totalVariants, 'review-variants')}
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
      <p>A <a href="${repository}docs/auditoria.md">CLI de auditoria</a> gera relatórios HTML, JSON e Markdown. O <a href="${repository}docs/gitlab-consumidores.md">template GitLab</a> foi testado localmente com os consumidores de referência.</p>
      <p><a href="/ia">IA e agentes</a> reúne os contratos v1 e o instalador das duas skills.</p>
      <p><a href="${repository}docs/release.md">Integração e release 0.2.0</a> inclui os pacotes local e npm e a validação dos consumidores HTML e Angular.</p>
      <p><a href="/fluxos">Modelos e fluxos</a> reúne 62 destinos e uma fila de atendimento com dados fictícios.</p>
      <p>${localeNumber.format(latest.length)} exemplos e ${localeNumber.format(latestVariants)} variantes vinculados nas ${latestRoutes.length} famílias revisadas.</p>
      <ul>${latestRoutes.map(route => `<li><a href="${route}">${pageLabels.get(route)}</a></li>`).join('')}</ul>
      <p class="mb-0"><a href="${repository}.codex-context/ROADMAP.md">Roadmap</a> · <a href="${repository}.codex-context/STATUS.md">Validações e pendências</a></p>
    </section>`;
}
