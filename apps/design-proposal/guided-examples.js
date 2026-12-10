function example(reference, variants, title, description, markup) {
  return { id: reference.split('/').at(-1), reference, variants: variants.split(' '), title, description, markup };
}

const categories = [
  ['milestone', 'Marcos'], ['file', 'Arquivos'], ['comment', 'Comentários'],
  ['payment', 'Pagamentos'], ['team', 'Equipe'],
];
const history = [
  ['2026-10-07', 'milestone', 'Cronograma aprovado', 'A equipe confirmou as datas da central de atendimento.'],
  ['2026-10-22', 'team', 'Integração da equipe', 'Paula assumiu a revisão dos relatórios.'],
  ['2026-11-03', 'file', 'Relatório anexado', 'A equipe incluiu a ata de conferência.'],
  ['2026-11-17', 'comment', 'Revisão de acessibilidade', 'A equipe registrou a checagem de contraste.'],
  ['2026-12-01', 'payment', 'Pagamento conciliado', 'O financeiro confirmou a primeira parcela.'],
  ['2026-12-08', 'milestone', 'Entrega aprovada', 'A coordenação aprovou a implantação.'],
];
const dateLabel = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeZone: 'UTC' });
const months = [['2026-10', 'Outubro'], ['2026-11', 'Novembro'], ['2026-12', 'Dezembro']];

function historyList(items) {
  return `<ol class="nexus-sequence" role="list">${items.map(([date, category, title, text]) =>
    `<li data-category="${category}"><time datetime="${date}">${dateLabel.format(new Date(date))}</time>
    <strong>${title}</strong><small>${categories.find(([id]) => id === category)[1]} · ${text}</small></li>`).join('')}</ol>`;
}

const chronologyExamples = [
  example('AV-M112/G1/contexto', 'identidade-do-projeto acoes-contextuais',
    'Identidade e ações do projeto', 'Abra a linha do tempo em tela cheia e consulte os marcos da central de atendimento.',
    `<div data-nexus-expanded-timeline>
      <p><strong>NX-204 · Central de atendimento</strong><br>Implantação acompanhada pela equipe de Operações.</p>
      <button type="button" class="btn btn-primary" data-open-timeline>Abrir linha do tempo em tela cheia</button>
      <dialog class="nexus-expanded-timeline" aria-labelledby="expanded-timeline-title">
        <div>
          <form method="dialog"><button class="btn btn-outline-secondary mb-3" autofocus>Fechar linha do tempo</button></form>
          <h3 id="expanded-timeline-title">Linha do tempo da central de atendimento</h3>
          <p>NX-204 · Marcos de outubro a dezembro de 2026.</p>
          <nav class="nexus-period-links mb-3" aria-label="Períodos em tela cheia">${months.map(([id, month]) =>
            `<a class="btn btn-outline-secondary" href="#expanded-${id}">${month}</a>`).join('')}</nav>
          ${months.map(([id, month]) => `<section class="mb-3"><h4 id="expanded-${id}" tabindex="-1">${month}</h4>
            ${historyList(history.filter(([date]) => date.startsWith(id)))}</section>`).join('')}
        </div>
      </dialog>
    </div>`),
  example('AV-M112/G2/eventos', 'todos marcos arquivos comentarios pagamentos equipe busca ordem-temporal',
    'Histórico de eventos filtrável', 'Combine a categoria e a busca. Alterne a ordem para conferir o início ou o fim do histórico.',
    `<div data-nexus-chronology>
      <form class="nexus-chronology-controls">
        <label>Categoria <select name="category" class="form-select"><option value="">Todos</option>${categories.map(([id, label]) =>
          `<option value="${id}">${label}</option>`).join('')}</select></label>
        <label>Buscar evento <input class="form-control" name="query" type="search"></label>
        <label>Ordem temporal <select name="order" class="form-select"><option value="newest">Mais recentes</option><option value="oldest">Mais antigos</option></select></label>
      </form>
      <p role="status"></p>
      ${historyList(history)}
    </div>`),
  example('AV-M112/G3/atalho', 'ir-a-um-periodo-da-linha-do-tempo',
    'Atalhos por período', 'Vá direto aos marcos do mês selecionado.',
    `<nav class="nexus-period-links mb-3" aria-label="Ir a um período">${months.map(([id, month]) =>
      `<a class="btn btn-outline-secondary" href="#history-${id}">${month}</a>`).join('')}</nav>
    ${months.map(([id, month]) => `<section class="mb-3"><h3 id="history-${id}" tabindex="-1">${month}</h3>
      ${historyList(history.filter(([date, category]) => date.startsWith(id) && category === 'milestone').length
        ? history.filter(([date, category]) => date.startsWith(id) && category === 'milestone')
        : history.filter(([date]) => date.startsWith(id)).slice(0, 1))}</section>`).join('')}`),
];

const workSteps = [
  ['client', 'Buscar cliente', 'Localize um cliente fictício pelo nome ou protocolo.', 'Busca de clientes aberta na simulação.'],
  ['invoice', 'Criar primeira fatura fictícia', 'Abra a criação de uma fatura de demonstração.', 'Nova fatura fictícia aberta.'],
  ['month', 'Consultar mês atual', 'Use o período atual para revisar os resultados.', 'Mês atual selecionado na simulação.'],
  ['project', 'Abrir projeto', 'Consulte o resumo do projeto da central de atendimento.', 'Projeto fictício aberto.'],
];
const highlightSteps = [
  ['export', 'Exportar', 'Exporte uma cópia dos registros visíveis.', 'Exportação simulada.'],
  ['share', 'Compartilhar', 'Compartilhe uma cópia com a sua equipe.', 'Compartilhamento simulado.'],
  ['filters', 'Filtros', 'Use os filtros para refinar os resultados.', 'Filtros simulados.'],
  ['export', 'Novidade junto a Exportar', 'A exportação agora respeita os filtros ativos.'],
  ['share', 'Novidade junto a Compartilhar', 'Você pode revisar os destinatários antes de compartilhar.'],
];

function guide(id, steps, { start = 'Iniciar tour', shortcuts = false, modes = false, label = 'Ações de demonstração' } = {}) {
  const controls = steps.filter(([key, , , result], index) =>
    result && steps.findIndex(step => step[0] === key) === index);
  return `<div data-nexus-guide>
    ${modes ? `<label class="d-block mb-2">Modo do tour <select class="form-select">
      <option value="buttons">Somente botões</option><option value="clear">Sem fundo</option>
      <option value="target">Avançar ao clicar no alvo</option>
    </select></label>` : ''}
    <div class="nexus-notice-actions">
      ${shortcuts ? steps.map(([, title], index) =>
        `<button class="btn btn-outline-secondary" type="button" data-guide-start="${index}">Orientar: ${title}</button>`).join('')
        : `<button class="btn btn-primary" type="button" data-guide-start="0">${start}</button>`}
    </div>
    ${controls.length ? `<div class="nexus-guide-workspace" role="group" aria-label="${label}">
      <div class="nexus-notice-actions">${controls.map(([key, title, , result]) =>
        `<button class="btn btn-outline-secondary" type="button" data-guide-target="${key}" data-guide-result="${result}">${title}</button>`).join('')}</div>
    </div>` : ''}
    <section class="nexus-guide-panel mt-3" data-guide-panel aria-labelledby="${id}-title" tabindex="-1" hidden>
      <h3 class="h5" id="${id}-title">Orientação</h3>
      <p data-guide-position></p>
      ${steps.map(([key, title, text]) => `<div data-guide-step="${key}" hidden><h4 class="h6">${title}</h4><p>${text}</p></div>`).join('')}
      <div class="nexus-notice-actions">
        <button class="btn btn-outline-secondary" type="button" data-guide-action="previous">Etapa anterior</button>
        <button class="btn btn-primary" type="button" data-guide-action="next">Próxima etapa</button>
        <button class="btn btn-outline-secondary" type="button" data-guide-action="close">Dispensar tour</button>
      </div>
    </section>
    <p role="status" class="mt-2 mb-0"></p>
  </div>`;
}

const guideExamples = [
  example('AV-M113/G1/tour', 'disparador-e-controles-de-demonstracao', 'Tour de produto',
    'Conheça os controles do portal financeiro de demonstração e navegue pelas etapas.', guide('guide-product', workSteps)),
  example('AV-M113/G2/passos', 'buscar-cliente criar-primeira-fatura-ficticia consultar-mes-atual abrir-projeto',
    'Abertura por etapa', 'Comece pela ação em que precisa de ajuda.', guide('guide-shortcuts', workSteps, { shortcuts: true })),
  example('AV-M113/G3/destaques', 'exportar compartilhar filtros novidade-junto-a-exportar novidade-junto-a-compartilhar',
    'Destaques em controles existentes', 'Abra a orientação sobre um controle e veja a ação correspondente realçada.',
    guide('guide-highlights', highlightSteps, { shortcuts: true })),
  example('AV-M113/G4/novidades', 'abrir-resumo-de-novidades', 'Resumo de novidades',
    'Apresente as mudanças recentes em uma etapa curta e dispensável.',
    guide('guide-news', [['news', 'Atualizações da versão', 'A exportação respeita os filtros, o compartilhamento mostra os destinatários e os relatórios têm atalhos por período.']], { start: 'Abrir resumo de novidades' })),
  example('AV-M113/G5/opcoes', 'sem-fundo avancar-ao-clicar-no-alvo somente-botoes',
    'Configurações do tour', 'Escolha o realce sem fundo, o avanço pelo alvo destacado ou os botões do painel.',
    guide('guide-modes', highlightSteps.slice(0, 3), { start: 'Testar configurações', modes: true })),
];

function folder(label, children, open = false) {
  return `<li data-tree-node><details${open ? ' open' : ''}><summary>${label}</summary><ul role="list">${children.join('')}</ul></details></li>`;
}

function file(label) {
  return `<li data-tree-node><button class="btn" type="button" data-tree-file>${label}</button></li>`;
}

function tree(title, nodes, search = false) {
  return `<div data-nexus-folder-tree>
    ${search ? '<label class="d-block mb-2">Buscar cliente ou projeto <input type="search" class="form-control"></label>' :
      '<div class="nexus-notice-actions mb-2"><button type="button" class="btn btn-outline-secondary" data-tree-expand="true">Expandir tudo</button><button type="button" class="btn btn-outline-secondary" data-tree-expand="false">Recolher tudo</button></div>'}
    <ul role="list" class="nexus-tree" aria-label="${title}">${nodes.join('')}</ul>
    <p role="status" class="mb-0"></p>
  </div>`;
}

const permissions = [
  ['Clientes', 'Consultar clientes', 'Editar cadastro'], ['Projetos', 'Visualizar projetos', 'Aprovar cronograma'],
  ['Arquivos', 'Ler anexos', 'Enviar anexos'], ['Faturas', 'Consultar faturas', 'Emitir faturas'],
  ['Configurações', 'Ler preferências', 'Alterar preferências'],
];

const treeExamples = [
  example('AV-M114/G1/arquivos', 'expandir-tudo recolher-tudo alternar-pasta selecionar-arquivo',
    'Árvore de arquivos', 'Abra pastas com Enter ou Espaço e selecione documentos.',
    tree('Arquivos da central de atendimento', [
      folder('Central de atendimento', [folder('Planejamento', [file('Cronograma.pdf'), file('Briefing.md')]), file('Equipe.csv')], true),
      folder('Entregas', [folder('Revisões', [file('Relatório final.pdf')]), file('Checklist.md')]),
    ])),
  example('AV-M114/G2/permissoes', 'clientes projetos arquivos faturas configuracoes opcoes-filhas',
    'Árvore de permissões', 'Marque um grupo para selecionar suas opções. O grupo fica parcial quando apenas algumas estão marcadas.',
    `<div data-nexus-permissions>
      ${permissions.map(([group, ...children]) => `<fieldset class="nexus-tree-permission"><legend>${group}</legend>
        <label><input class="form-check-input" type="checkbox" data-permission-parent> Todas as permissões de ${group}</label>
        ${children.map(label => `<label><input class="form-check-input" type="checkbox" data-permission-child> ${label}</label>`).join('')}
      </fieldset>`).join('')}<p role="status" class="mb-0"></p>
    </div>`),
  example('AV-M114/G3/busca', 'busca-por-cliente-ou-projeto',
    'Busca hierárquica', 'Encontre clientes ou projetos. A busca preserva as pastas ancestrais para mostrar o contexto do resultado.',
    tree('Clientes e projetos fictícios', [
      folder('Cliente Aurora', [folder('Projetos Aurora', [file('Implantação Aurora'), file('Auditoria de acessibilidade')])]),
      folder('Cliente Ipê', [folder('Projetos Ipê', [file('Migração Ipê'), file('Catálogo operacional')])]),
    ], true)),
  example('AV-M114/G4/estrutura', 'secao subsecao destinos-por-ancora',
    'Sumário hierárquico', 'Navegue entre uma seção e suas subseções por links locais.',
    `<nav aria-label="Sumário do guia operacional"><ul role="list" class="nexus-tree-outline">
      <li><a href="#outline-manual">Guia operacional</a><ul role="list">
        <li><a href="#outline-review">Revisão de dados</a></li>
        <li><a href="#outline-delivery">Entrega</a></li>
      </ul></li>
    </ul></nav>
    <section><h3 id="outline-manual" tabindex="-1">Guia operacional</h3>
      <h4 id="outline-review" tabindex="-1">Revisão de dados</h4><p>Confira campos obrigatórios e permissões.</p>
      <h4 id="outline-delivery" tabindex="-1">Entrega</h4><p>Registre a data de implantação e o responsável pelo retorno.</p>
    </section>`),
];

export const guidedFamilies = [
  { id: 'linha-do-tempo-ampla', title: 'Linha do tempo em tela cheia', description: 'Consulte a atividade de um projeto, filtre eventos e navegue por períodos.', examples: chronologyExamples },
  { id: 'orientacao-guiada', title: 'Orientação guiada', description: 'Apresente etapas, destaque ações e divulgue novidades do produto.', examples: guideExamples },
  { id: 'arvore', title: 'Navegação em árvore', description: 'Explore arquivos, permissões e sumários em hierarquias navegáveis.', examples: treeExamples },
].map(family => ({ ...family, modules: ['sequences'], wrapper: 'nexus-sequences', path: 'interacoes', layout: 'catalog-grid' }));
