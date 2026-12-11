function example(source, key, variants, title, description, markup) {
  return { id: key.split('/').at(-1), reference: source + '/' + key, variants: variants.split(' '), title, description, markup };
}
const horizontalExample = (...args) => example('AV-M134', ...args);
const fixedExample = (...args) => example('AV-M135', ...args);
const stepsExample = (...args) => example('AV-M137', ...args);
const status = '<p class="mb-0" role="status"></p>';
const stack = content => `<div class="nexus-flow-stack">${content}</div>`;
const row = (id, label, content) => `<div class="nexus-horizontal-row"><label for="${id}">${label}</label>${content}</div>`;
const control = (id, attrs = '') => `<input class="form-control" id="${id}" name="${id}" ${attrs}>`;
const field = (id, label, attrs = '') => `<div><label for="${id}">${label}</label>${control(id,attrs)}</div>`;
const textArea = (id, attrs = '') => `<textarea class="form-control" id="${id}" name="${id}" rows="3" ${attrs}></textarea>`;
const select = (id, values) => `<select class="form-select" id="${id}" name="${id}">${values.map(value => `<option>${value}</option>`).join('')}</select>`;
const button = (title, attrs = '') => `<button type="button" class="btn btn-outline-secondary" ${attrs}>${title}</button>`;
const submit = (title, attrs = '') => `<button type="submit" class="btn btn-primary" ${attrs}>${title}</button>`;
const summaryList = (rows, attr) => `<dl>${rows.map(([label,key]) => `<dt>${label}</dt><dd ${attr}="${key}"></dd>`).join('')}</dl>`;

function horizontalForm(rows) {
  return `<form class="nexus-horizontal-fields" data-nexus-vertical-form="Configuração fictícia salva.">
    ${rows.join('')}<div>${submit('Salvar configuração')}</div>${status}</form>`;
}

const horizontal = [
  horizontalExample('G1/configuracao', 'nome url e-mail-de-faturamento fuso inicio-da-semana descricao',
    'Configuração em duas colunas', 'Associe rótulos e campos em linha no desktop e em uma coluna no celular.',
    horizontalForm([
      row('horizontal-name','Nome',control('horizontal-name','required')),
      row('horizontal-url','URL',control('horizontal-url','type="url"')),
      row('horizontal-email','E-mail de faturamento',control('horizontal-email','type="email" required')),
      row('horizontal-zone','Fuso',select('horizontal-zone',['Brasília (UTC−03:00)','Manaus (UTC−04:00)','UTC'])),
      row('horizontal-week','Início da semana',select('horizontal-week',['Segunda-feira','Domingo'])),
      row('horizontal-description','Descrição',textArea('horizontal-description')),
    ])),
  horizontalExample('G2/longos', 'prazo-de-pagamento multa antecedencia-de-lembrete',
    'Rótulos longos', 'Permita que rótulos extensos quebrem linha sem deslocar o campo.',
    horizontalForm([
      row('horizontal-term','Prazo de pagamento contado em dias após a emissão',control('horizontal-term','type="number" min="0" value="30" required')),
      row('horizontal-fee','Percentual de multa para pagamentos em atraso',control('horizontal-fee','type="number" min="0" max="100" step="0.1" value="2"')),
      row('horizontal-reminder','Antecedência de lembrete em dias corridos',control('horizontal-reminder','type="number" min="0" value="5"')),
    ])),
  horizontalExample('G3/grupos', 'dimensoes faixa-de-datas unidades perfil-de-cor',
    'Grupos em linha', 'Use campos agrupados para dimensões e datas, com nomes próprios para cada campo.',
    horizontalForm([
      '<fieldset class="nexus-flow-grid"><legend class="h6">Dimensões</legend>' +
        field('horizontal-width','Largura','type="number" min="1" value="120"') +
        field('horizontal-height','Altura','type="number" min="1" value="80"') + '</fieldset>',
      '<fieldset class="nexus-flow-grid"><legend class="h6">Faixa de datas</legend>' +
        field('horizontal-start','Data inicial','type="date"') + field('horizontal-end','Data final','type="date"') + '</fieldset>',
      row('horizontal-units','Unidades',select('horizontal-units',['Centímetros','Milímetros','Pixels'])),
      row('horizontal-color','Perfil de cor',select('horizontal-color',['sRGB','Display P3','CMYK'])),
    ])),
  horizontalExample('G4/leitura', 'responsavel plano licencas identificacao-fiscal',
    'Modo de leitura com edição', 'Edite os dados fictícios no próprio cartão e preserve os valores ao cancelar.',
    `<div class="nexus-flow-stack" data-nexus-edit-summary>
      <div class="nexus-flow-stack" data-summary-display><dl class="mb-0">
        <dt>Responsável</dt><dd>Ana Lima</dd><dt>Plano</dt><dd>Equipe</dd><dt>Licenças</dt><dd>8</dd><dt>Identificação fiscal</dt><dd>DEMO-0042</dd>
      </dl><div>${button('Editar dados','data-summary-edit')}</div></div>
      <form class="nexus-horizontal-fields" hidden>
        ${row('edit-owner','Responsável',control('edit-owner','required'))}
        ${row('edit-plan','Plano',control('edit-plan','required'))}
        ${row('edit-licenses','Licenças',control('edit-licenses','type="number" min="1" required'))}
        ${row('edit-tax-id','Identificação fiscal',control('edit-tax-id','required'))}
        <div class="nexus-flow-actions">${button('Cancelar edição','data-summary-cancel')}${submit('Salvar dados')}</div>
      </form>${status}
    </div>`),
  horizontalExample('G5/linhas', 'item quantidade tarifa remover-linha adicionar-linha',
    'Linhas repetíveis', 'Inclua itens e remova linhas. O foco retorna a uma ação disponível.',
    `<form class="nexus-flow-stack" data-nexus-repeatable>
      <div class="nexus-flow-stack" data-row-list></div>
      <template><div class="nexus-repeat-row" role="group" aria-label="Linha de item" data-repeat-row>
        <label>Item<input class="form-control" name="item" required></label>
        <label>Quantidade<input class="form-control" type="number" name="quantity" min="1" value="1" required></label>
        <label>Tarifa<input class="form-control" type="number" name="rate" min="0" step="0.01" required></label>
        ${button('Remover linha','data-remove-row')}
      </div></template>
      <div class="nexus-flow-actions">${button('Adicionar linha','data-add-row')}${submit('Registrar itens')}</div>${status}
    </form>`),
];

function markers(titles, icons) {
  return `<ol class="nexus-flow-steps" aria-label="Etapas do fluxo" role="list">${titles.map((title,index) =>
    `<li data-wizard-marker><span aria-hidden="true">${icons ? `<i class="ph ph-${icons[index]}"></i>` : index+1}</span><span>${title}</span></li>`).join('')}</ol>`;
}
export function wizard(panels, { numbered = true, icons, vertical = false } = {}) {
  return `<form class="nexus-flow-stack${vertical ? ' nexus-vertical-flow' : ''}" data-nexus-wizard novalidate>
    ${numbered ? markers(panels.map(([name]) => name), icons) : ''}
    <div class="nexus-flow-stack nexus-wizard-content">
    ${panels.map(([title,content],index) => `<fieldset class="nexus-flow-stack nexus-flow-panel" data-wizard-panel${index ? ' hidden disabled' : ''}>
      <legend class="h6" tabindex="-1" data-step-heading>${title}</legend>${content}
    </fieldset>`).join('')}
    <div class="nexus-flow-bar">${button('Voltar','data-wizard-back disabled')}${submit('Avançar','data-wizard-next')}
      <p class="mb-0" role="status" data-wizard-status></p>
    </div></div>
  </form>`;
}

const fixed = [
  fixedExample('G1/edicao', 'dados-basicos orcamento-e-datas escopo salvar',
    'Edição longa com ações fixas', 'Role o formulário enquanto as ações permanecem visíveis abaixo da área de edição.',
    `<form class="nexus-flow-stack" data-nexus-vertical-form="Projeto fictício salvo.">
      <div class="nexus-flow-scroll" role="region" aria-label="Área de edição do projeto" tabindex="0">
        ${stack('<h3 class="h6 mb-0">Dados básicos</h3>' + field('fixed-project','Nome do projeto','required') + field('fixed-owner','Responsável pela edição','required'))}
        ${stack('<h3 class="h6 mb-0">Orçamento e datas</h3>' + field('fixed-budget','Orçamento do projeto','type="number" min="0"') + field('fixed-start','Início do projeto','type="date"') + field('fixed-end','Prazo do projeto','type="date"'))}
        ${stack('<h3 class="h6 mb-0">Escopo</h3><label for="fixed-scope">Escopo do projeto</label>' + textArea('fixed-scope'))}
      </div>
      <div class="nexus-flow-bar"><button class="btn btn-outline-secondary" type="reset">Limpar edição</button>${submit('Salvar projeto')}${status}</div>
    </form>`),
  fixedExample('G2/resumo', 'resumo-associado-a-edicao', 'Resumo ao lado da edição', 'Confira o resumo atualizado enquanto preenche os campos.',
    `<form class="nexus-flow-stack" data-nexus-vertical-form="Resumo fictício salvo." data-nexus-live-summary>
      <div class="nexus-flow-grid">${stack(field('summary-project','Projeto para resumo','required') + field('summary-owner','Responsável pelo resumo'))}
        <aside class="nexus-flow-summary" aria-label="Resumo da edição"><h3 class="h6">Resumo da edição</h3>
          ${summaryList([['Projeto','summary-project'],['Responsável','summary-owner']], 'data-summary-value')}
        </aside>
      </div><div class="nexus-flow-bar">${submit('Salvar resumo')}${status}</div>
    </form>`),
  fixedExample('G3/rodape', 'nome contato voltar avancar', 'Rodapé do fluxo em etapas', 'Avance ou volte com ações que permanecem no rodapé do exemplo.',
    wizard([['Nome',field('footer-name','Nome para o fluxo','required')],['Contato',field('footer-email','Contato para o fluxo','type="email" required')]],{numbered:false})),
];

const numbered = [
  stepsExample('G1/conta', 'conta dados-pessoais perfis-opcionais revisao', 'Configuração de conta em etapas',
    'Valide a etapa atual, volte sem perder dados e confira o resumo antes de concluir.',
    wizard([['Conta',field('wizard-account','E-mail da conta fictícia','type="email" required')],
      ['Dados pessoais',field('wizard-person','Nome da pessoa','required')],
      ['Perfis opcionais',field('wizard-profile','Perfil público fictício','type="url"')],
      ['Revisão',summaryList([['Conta','wizard-account'],['Nome','wizard-person'],['Perfil','wizard-profile']], 'data-wizard-value')]])),
  stepsExample('G2/cliente', 'empresa contato cobranca confirmacao', 'Cadastro de cliente em etapas',
    'Reúna empresa, contato e cobrança fictícios e confirme o cadastro.',
    wizard([['Empresa',field('wizard-company','Empresa do cliente','required')],
      ['Contato',field('wizard-contact','E-mail do contato','type="email" required')],
      ['Cobrança',field('wizard-billing','Endereço de cobrança fictício','required')],
      ['Confirmação',summaryList([['Empresa','wizard-company'],['Contato','wizard-contact'],['Cobrança','wizard-billing']], 'data-wizard-value')]])),
  stepsExample('G3/compacto', 'informacoes-iniciais-do-projeto', 'Assistente compacto',
    'Preencha as informações iniciais e confirme o projeto.',
    wizard([['Informações iniciais',field('compact-project','Nome para o projeto inicial','required')],
      ['Conferência',summaryList([['Projeto','compact-project']], 'data-wizard-value')]])),
  stepsExample('G4/modal', 'convidar-equipe-ficticia', 'Fluxo em diálogo',
    'Preencha os dados do convite fictício e reveja a seleção antes de fechar.',
    `<div class="nexus-flow-stack" data-nexus-vertical-dialog data-dialog-success="Convite de equipe fictícia preparado.">
      <div>${button('Convidar equipe','data-open-vertical-dialog')}</div>
      <dialog class="nexus-flow-dialog" aria-labelledby="wizard-invite-title">
        <h3 class="h5" id="wizard-invite-title">Convite de equipe fictícia</h3>
        ${wizard([['Equipe',field('wizard-team','Nome da equipe fictícia','required autofocus')],
          ['Revisão',summaryList([['Equipe','wizard-team']], 'data-wizard-value')]])}
        <div class="mt-2">${button('Cancelar fluxo','data-close-vertical-dialog')}</div>
      </dialog><p class="mb-0" role="status" data-dialog-result></p>
    </div>`),
  stepsExample('G5/estados', 'concluido invalido atual opcional futuro', 'Estados da etapa',
    'Leia os estados por texto e acompanhe a etapa atual.',
    `<ol class="nexus-flow-steps" aria-label="Exemplos de estado" role="list">
      ${[['Concluído','complete'],['Inválido','invalid'],['Atual','current'],['Opcional','optional'],['Futuro','future']].map(([label,state],index) =>
        `<li data-step-state="${state}"${state === 'current' ? ' aria-current="step"' : ''}><span aria-hidden="true">${index+1}</span><span>${label}</span></li>`).join('')}
    </ol>`),
];

export const formLayoutFamilies = [
  { id: 'horizontal', route: '/catalogo/formularios-e-tabelas/layouts/horizontal', title: 'Formulário horizontal', description: 'Alinhe rótulos, grupos e linhas editáveis em um layout responsivo.', examples: horizontal },
  { id: 'acoes-fixas', route: '/catalogo/formularios-e-tabelas/layouts/acoes-fixas', title: 'Ações fixas', description: 'Mantenha ações de edição e navegação ao alcance durante o preenchimento.', examples: fixed },
  { id: 'numerado', route: '/catalogo/formularios-e-tabelas/formulario-em-etapas/numerado', title: 'Etapas numeradas', description: 'Organize formulários em etapas com validação, navegação e revisão.', examples: numbered },
].map(family => ({ ...family, modules: ['form-workflows'], layout: 'catalog-grid', wrapper: 'nexus-form-workflows' }));
