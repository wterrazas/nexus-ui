import { actionPanelFamily } from './panel-action-examples.js';
import { reportPanelFamilies } from './report-panel-examples.js';
import { authDemoFamilies } from './auth-demo-examples.js';
import { checkoutListingFamilies } from './checkout-listing-examples.js';
import { contextPanelFamilies } from './context-panel-examples.js';
import { invoiceFamilies } from './invoice-examples.js';
import { helpPricingFamilies } from './help-pricing-examples.js';
import { serviceStateFamilies } from './service-state-examples.js';
import { articleFamilies } from './article-examples.js';
import { personalWorkflowFamilies } from './personal-workflow-examples.js';
import { personalSettingsFamilies } from './personal-settings-examples.js';
import { personalProfileFamilies } from './personal-profile-examples.js';
import { communityFamilies } from './community-examples.js';
import { userSettingsFamilies } from './user-settings-examples.js';
import { accountFamilies } from './account-examples.js';
import { planningFamilies } from './planning-examples.js';
import { applicationFamilies } from './application-examples.js';
import { sellerMailFamilies } from './seller-mail-examples.js';
import { transactionFamilies } from './transaction-examples.js';
import { recordFamilies } from './catalog-record-examples.js';
import { commerceFamilies } from './commerce-examples.js';
import { dashboardFamilies } from './dashboard-examples.js';
import { mapFamily } from './map-examples.js';
import { advancedChartFamilies } from './advanced-chart-examples.js';
import { chartFamilies } from './chart-examples.js';
import { interactiveTableFamilies } from './table-examples.js';
import { formStepFamilies } from './form-step-examples.js';
import { formLayoutFamilies } from './form-layout-examples.js';
import { formWorkflowFamilies } from './form-workflow-examples.js';
import { fieldExtrasFamilies } from './field-extras-examples.js';
import { choiceFamilies } from './choice-examples.js';
import { editorFamily } from './editor-examples.js';
import { selectFamily } from './form-examples.js';
import { utilityFamilies } from './utility-examples.js';
import { guidedFamilies } from './guided-examples.js';
import { sequenceFamilies } from './sequence-examples.js';
import { widgetFamilies } from './widget-examples.js';
import { interactionFamilies } from './interaction-examples.js';
import { interfaceFamilies } from './interface-examples.js';
import { presentationFamilies } from './presentation-examples.js';
import { workspaceFamilies } from './workspace-examples.js';
import { navigationFamilies } from './navigation-examples.js';
import { patternFamilies } from './pattern-examples.js';

const roles = [
  ['primary', 'Operação disponível', 'O lote de solicitações está pronto para revisão.'],
  ['secondary', 'Registro de referência', 'O histórico deste lote foi arquivado.'],
  ['success', 'Revisão concluída', 'As alterações do lote foram salvas.'],
  ['info', 'Conferência agendada', 'A próxima revisão começa às 14h.'],
  ['warning', 'Prazo próximo', 'Revise as solicitações pendentes até amanhã.'],
  ['danger', 'Falha ao salvar', 'Confira a conexão e tente novamente.'],
];

const roleSymbols = { primary: '→', success: '✓', warning: '!', danger: '×', info: 'i' };

function alertMessage(color, title, text, withIcon = false) {
  const icon = withIcon ? '<span class="nexus-alert-symbol" aria-hidden="true">' + roleSymbols[color] + '</span>' : '';
  return '<div class="alert alert-' + color + '">' + icon + '<strong>' + title + '</strong><p>' + text + '</p></div>';
}

function alertRoles() {
  return '<div class="nexus-feedback-stack">' + roles.map(role => alertMessage(...role)).join('') + '</div>';
}

function alertDetails(id, label, text) {
  return `<details class="nexus-alert-details" id="${id}">
    <summary>${label}</summary><p>${text}</p>
  </details>`;
}

function dismissibleAlerts() {
  return '<div class="nexus-feedback-stack">' + [roles[0], roles[2], roles[4]].map(([color, title, text]) => `
    <section data-nexus-dismiss aria-label="${title}">
      <div class="alert alert-${color}" data-message>
        <strong>${title}</strong>
        <p>${text}</p>
        <div class="nexus-feedback-actions">
          <button class="btn btn-outline-secondary" type="button" data-dismiss aria-label="Dispensar aviso: ${title}">Dispensar aviso</button>
        </div>
      </div>
      <button class="btn btn-outline-secondary" type="button" data-restore hidden aria-label="Restaurar aviso: ${title}">Restaurar aviso</button>
      <p class="nexus-feedback-state" role="status"></p>
    </section>`).join('') + '</div>';
}

function dialog({ id, label, title, message, confirm, result, width = '29rem', content = '', presentation = '',
  resultField = '', closePolicy = '', deletable = '' }) {
  const launch = '<button class="btn btn-outline-secondary" type="button" data-open-dialog>' + label + '</button>';
  return `<div data-nexus-dialog>
    ${deletable ? '<div data-dialog-record><p>' + deletable + '</p>' + launch + '</div>' : launch}
    ${deletable ? '<button class="btn btn-outline-secondary" type="button" data-dialog-restore hidden>Restaurar rascunho</button>' : ''}
    <dialog class="nexus-popup" aria-labelledby="${id}-title" aria-describedby="${id}-description" data-confirm-message="${result}" style="--popup-width: ${width}"${presentation ? ' data-presentation="' + presentation + '"' : ''}${resultField ? ' data-result-field="' + resultField + '"' : ''}${closePolicy ? ' closedby="' + closePolicy + '"' : ''}>
      <form method="dialog">
        <header class="nexus-popup-heading">
          <h3 id="${id}-title">${title}</h3>
          <button class="btn btn-outline-secondary" value="cancel" formnovalidate aria-label="Fechar diálogo">×</button>
        </header>
        <p id="${id}-description">${message}</p>
        ${content}
        <div class="nexus-feedback-actions">
          <button class="btn btn-outline-secondary" value="cancel" formnovalidate autofocus>Cancelar</button>
          <button class="btn btn-primary" value="confirm">${confirm}</button>
        </div>
      </form>
    </dialog>
    <p class="nexus-feedback-state" role="status"></p>
  </div>`;
}

function tabs({ id, label, vertical = false, style = '', items }) {
  const controls = items.map(([title, , disabled], index) => `
    <button type="button" role="tab" id="${id}-tab-${index}" aria-controls="${id}-panel-${index}"
      aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}"${disabled ? ' disabled' : ''}>${title}</button>`).join('');
  const panels = items.map(([, text], index) => `
    <div id="${id}-panel-${index}" role="tabpanel" aria-labelledby="${id}-tab-${index}" tabindex="0"${index ? ' hidden' : ''}><p>${text}</p></div>`).join('');
  return `<div${vertical ? ' class="nexus-tab-layout"' : ''}>
    <div class="nexus-tablist" role="tablist" data-nexus-tabs aria-label="${label}"${vertical ? ' aria-orientation="vertical"' : ''}${style ? ' data-style="' + style + '"' : ''}>${controls}
    </div>
    <div>${panels}</div>
  </div>`;
}

const alerts = {
  id: 'alertas',
  title: 'Alertas',
  description: 'Comunique o resultado de uma operação e indique quando a pessoa precisa agir.',
  examples: [
    { id: 'cores', reference: 'AV-M084/G1/cores', variants: ['primario', 'secundario', 'sucesso', 'informacao', 'aviso', 'perigo'],
      title: 'Papéis do alerta', description: 'O título comunica a situação também em leitura sem cor.', markup: alertRoles() },
    { id: 'icones', reference: 'AV-M084/G2/icones', variants: ['primario', 'sucesso', 'aviso', 'perigo', 'informacao'],
      title: 'Alertas com ícone', description: 'Cada símbolo reforça a mensagem escrita.',
      markup: '<div class="nexus-feedback-stack">' + [0, 2, 4, 5, 3].map(index => alertMessage(...roles[index], true)).join('') + '</div>' },
    { id: 'dispensar', reference: 'AV-M084/G3/dispensar', variants: ['primario', 'sucesso', 'aviso'],
      title: 'Alertas dispensáveis', description: 'Dispense uma mensagem e restaure-a para repetir o fluxo.', markup: dismissibleAlerts() },
    { id: 'hierarquia', reference: 'AV-M084/G4/hierarquia', variants: ['sucesso', 'perigo'],
      title: 'Mensagens com título e corpo', description: 'Use o título para indicar o resultado e o corpo para orientar o próximo passo.',
      markup: `<div class="nexus-feedback-stack">
        <div class="alert alert-success"><h3 class="h5">Dossiê enviado</h3><p>A equipe de conferência já recebeu os quatro anexos.</p></div>
        <div class="alert alert-danger"><h3 class="h5">Um anexo ficou de fora</h3><p>Substitua o arquivo ilegível e envie novamente o dossiê.</p></div>
      </div>` },
    { id: 'acoes', reference: 'AV-M084/G5/acoes', variants: ['aviso-dispensavel-com-acoes', 'informacao-com-acoes'],
      title: 'Mensagens com ações', description: 'Ofereça um próximo passo no próprio alerta.',
      markup: `<div class="nexus-feedback-stack">
        <div data-nexus-dismiss aria-label="Prazo da conferência" role="region">
          <div class="alert alert-warning" data-message>
            <strong>Prazo da conferência</strong><p>Há dois registros aguardando análise até as 17h.</p>
            ${alertDetails('feedback-prazo', 'Ver próximos passos', 'Abra a fila de Operações e revise os registros com status Pendente.')}
            <div class="nexus-feedback-actions"><button class="btn btn-outline-secondary" type="button" data-dismiss>Dispensar aviso de prazo</button></div>
          </div>
          <button class="btn btn-outline-secondary" type="button" data-restore hidden>Restaurar aviso de prazo</button>
          <p class="nexus-feedback-state" role="status"></p>
        </div>
        <div class="alert alert-info">
          <strong>Janelas de manutenção</strong><p>O processamento agendado acontece no fim do expediente.</p>
          ${alertDetails('feedback-janelas', 'Consultar horários', 'De segunda a sexta, entre 19h e 20h, no fuso configurado pela equipe.')}
        </div>
      </div>` },
    { id: 'formulario', reference: 'AV-M084/G6/formulario', variants: ['mensagem-de-perigo-com-campos-agrupados'],
      title: 'Alerta de erro no formulário', description: 'Envie com campos vazios para conferir o resumo de erros. Cada item leva ao campo correspondente.',
      markup: `<form class="nexus-feedback-form" data-nexus-validation novalidate>
        <div class="alert alert-danger" data-validation-summary role="region" aria-labelledby="feedback-error-title" tabindex="-1" hidden>
          <strong id="feedback-error-title">Revise o formulário</strong><ul></ul>
        </div>
        <fieldset><legend class="h6">Contato de conferência</legend>
          <label class="form-label" for="feedback-contact">Nome completo</label>
          <input id="feedback-contact" class="form-control" name="name" required aria-describedby="feedback-contact-error">
          <p id="feedback-contact-error" class="nexus-field-error" hidden>Informe o nome completo.</p>
          <label class="form-label" for="feedback-email">E-mail de trabalho</label>
          <input id="feedback-email" class="form-control" name="email" type="email" required aria-describedby="feedback-email-error">
          <p id="feedback-email-error" class="nexus-field-error" hidden>Informe um e-mail válido.</p>
        </fieldset>
        <button class="btn btn-primary" type="submit">Validar contato</button>
        <p class="nexus-feedback-state" role="status">Preencha os dois campos obrigatórios.</p>
      </form>` },
  ],
};

const dialogs = {
  id: 'dialogos',
  title: 'Diálogos modais',
  description: 'Peça uma decisão sem tirar a pessoa do contexto da tarefa.',
  examples: [
    { id: 'anatomia', reference: 'AV-M092/G1/anatomia', variants: ['cabecalho-com-fechar-corpo-e-rodape-com-acoes'],
      title: 'Estrutura do diálogo', description: 'O foco começa em Cancelar. Esc fecha o diálogo e retorna ao botão de abertura.',
      markup: dialog({ id: 'dialog-review', label: 'Abrir revisão do lote', title: 'Revisar lote de solicitações',
        message: 'Confirme a revisão de oito solicitações para encaminhá-las à equipe de Operações.',
        confirm: 'Confirmar revisão', result: 'Revisão confirmada nesta demonstração.', width: '29rem' }) },
    { id: 'tamanhos', reference: 'AV-M092/G2/tamanhos', variants: ['pequeno', 'padrao', 'grande', 'extragrande', 'tela-inteira'],
      title: 'Tamanhos de diálogo', description: 'Compare larguras com o mesmo conteúdo. Em telas pequenas, a janela respeita a área disponível.',
      markup: '<div class="nexus-feedback-actions">' + [
        ['Pequeno', '20rem'], ['Padrão', '29rem'], ['Grande', '44rem'], ['Extragrande', '62rem'], ['Tela inteira', '100vw'],
      ].map(([label, width], index, sizes) => dialog({ id: 'dialog-size-' + index, label, title: 'Encaminhar solicitação',
        presentation: index === sizes.length - 1 ? 'fullscreen' : '',
        message: 'Encaminhe a solicitação NX-204 para a equipe de Atendimento.',
        confirm: 'Encaminhar', result: 'Encaminhamento registrado nesta demonstração.', width })).join('') + '</div>' },
    { id: 'rolagem', reference: 'AV-M092/G3/comportamento', variants: ['centralizado', 'corpo-rolavel', 'fundo-estatico'],
      title: 'Posição, rolagem e fundo do diálogo', description: 'Compare um diálogo centralizado, um corpo rolável e um fundo que exige fechamento explícito.',
      markup: '<div class="nexus-feedback-actions">' + dialog({ id: 'dialog-centered', label: 'Abrir diálogo centralizado',
        title: 'Revisar agendamento', message: 'A análise foi agendada para o próximo dia útil.',
        confirm: 'Confirmar agendamento', result: 'Agendamento confirmado nesta demonstração.' }) + dialog({ id: 'dialog-scroll', label: 'Abrir conferência de registros', title: 'Conferir registros',
        message: 'Confira as solicitações e confirme a leitura da lista.', confirm: 'Concluir conferência',
        result: 'Conferência concluída nesta demonstração.', width: '36rem',
        content: '<div data-popup-scroll role="region" aria-label="Registros para conferência" tabindex="0"><ul>' +
          ['Acesso ao portal', 'Atualização cadastral', 'Permissão de edição', 'Revisão de relatório', 'Ajuste de cobrança',
            'Inclusão na equipe', 'Restaurar acesso', 'Verificar pagamento', 'Relatório semanal', 'Revisão de permissões',
            'Solicitação de auditoria', 'Atualização de contatos'].map(item => '<li>' + item + '</li>').join('') + '</ul></div>' })
        + dialog({ id: 'dialog-static', label: 'Abrir diálogo com fundo estático', title: 'Confirmar fechamento do lote',
          message: 'Use Confirmar, Cancelar ou Fechar para sair. Cliques fora e Esc mantêm esta janela aberta.',
          confirm: 'Confirmar fechamento', result: 'Fechamento confirmado nesta demonstração.', closePolicy: 'none' })
        + '</div>' },
    { id: 'contexto', reference: 'AV-M092/G4/contexto',
      variants: ['criacao-de-projeto-ficticio', 'confirmacao-de-exclusao-ficticia', 'compartilhamento'],
      title: 'Diálogos em uma tarefa', description: 'Experimente criação, exclusão e compartilhamento em uma área de demonstração.',
      markup: '<div class="nexus-feedback-stack">' + dialog({ id: 'dialog-project', label: 'Novo projeto', title: 'Criar projeto',
        message: 'Dê um nome ao projeto que será exibido nesta demonstração.', confirm: 'Criar projeto',
        result: 'Projeto criado', resultField: 'project', content: '<div><label class="form-label" for="dialog-project-name">Nome do projeto</label><input id="dialog-project-name" class="form-control" name="project" required pattern=".*\\S.*" maxlength="80"></div>' })
        + dialog({ id: 'dialog-delete', label: 'Excluir rascunho', title: 'Excluir rascunho de auditoria',
          message: 'O rascunho será removido da demonstração ao confirmar. Cancele para mantê-lo.',
          confirm: 'Confirmar exclusão', result: 'Rascunho excluído nesta demonstração.', deletable: 'Rascunho de auditoria NX-048' })
        + dialog({ id: 'dialog-share', label: 'Compartilhar relatório', title: 'Compartilhar relatório de conferência',
          message: 'Escolha a permissão para o convite fictício.', confirm: 'Registrar convite',
          result: 'Convite registrado com a permissão', resultField: 'access', content: '<div><label class="form-label" for="dialog-share-access">Permissão</label><select id="dialog-share-access" name="access" class="form-select"><option>Leitura</option><option>Edição</option></select></div>' })
        + '</div>' },
  ],
};

function statusFilters() {
  const filters = [['pago', 'Pago', 7, true], ['enviado', 'Enviado', 4, true], ['vencido', 'Vencido', 2, false], ['rascunho', 'Rascunho', 1, false]];
  return `<fieldset class="nexus-status-filters" data-nexus-filters>
    <legend class="h6">Situação das faturas</legend>
    <div class="nexus-feedback-actions">
      ${filters.map(([id, label, count, active]) => `<div>
        <input type="checkbox" class="btn-check" id="invoice-filter-${id}" data-count="${count}"${active ? ' checked' : ''}>
        <label class="btn btn-outline-secondary" for="invoice-filter-${id}">${label} (${count})</label>
      </div>`).join('')}
    </div>
    <p class="nexus-feedback-state" role="status">11 faturas nos status selecionados.</p>
  </fieldset>`;
}

const tabPatterns = {
  id: 'abas',
  title: 'Abas e seletores de visualização',
  description: 'Alterne entre conjuntos de informações relacionados por meio do teclado ou do mouse.',
  examples: [
    { id: 'abas', reference: 'AV-M098/G1/abas', variants: ['resumo', 'producao-com-contagem', 'arquivos-com-contagem', 'chat-desabilitado'],
      title: 'Navegação por abas', description: 'Use as setas horizontais para trocar de painel. Home e End vão para as extremidades.',
      markup: tabs({ id: 'tabs-project', label: 'Áreas do projeto', items: [
        ['Resumo', 'O próximo marco do projeto está previsto para quinta-feira.'],
        ['Produção (3)', 'Três entregas estão em andamento.'],
        ['Arquivos (2)', 'Dois arquivos aguardam revisão.'],
        ['Chat', 'O chat está indisponível neste projeto.', true],
      ] }) },
    { id: 'capsulas', reference: 'AV-M098/G2/capsulas', variants: ['visao-geral', 'atividade', 'relatorios'],
      title: 'Navegação por cápsulas', description: 'Use a mesma interação para alternar entre perspectivas de uma operação.',
      markup: tabs({ id: 'tabs-views', label: 'Perspectivas da operação', style: 'pills', items: [
        ['Visão geral', 'O volume diário está dentro da meta.'],
        ['Atividade', 'Cinco solicitações foram encaminhadas hoje.'],
        ['Relatórios', 'O resumo semanal já está disponível.'],
      ] }) },
    { id: 'segmentos', reference: 'AV-M098/G3/segmentos', variants: ['semana', 'mes', 'ano'],
      title: 'Controle segmentado', description: 'Compare o mesmo indicador por período.',
      markup: tabs({ id: 'tabs-period', label: 'Período do relatório', style: 'segments', items: [
        ['Semana', '18 solicitações concluídas na semana.'], ['Mês', '72 solicitações concluídas no mês.'],
        ['Ano', '908 solicitações concluídas no ano.'],
      ] }) },
    { id: 'contagens', reference: 'AV-M098/G4/contagens', variants: ['visao-geral', 'tarefas-com-contagem', 'faturas-com-aviso', 'comentarios-com-indicador'],
      title: 'Abas com contagem e status', description: 'Mostre a quantidade e a situação com texto nos rótulos.',
      markup: tabs({ id: 'tabs-status', label: 'Acompanhamento da operação', items: [
        ['Visão geral', 'O plano de trabalho está disponível.'], ['Tarefas (4)', 'Quatro tarefas aguardam atendimento.'],
        ['Faturas <span class="nexus-tab-status">Pendente</span>', 'Uma fatura aguarda conferência.'],
        ['Comentários <span class="nexus-tab-status">Novo</span>', 'Há um comentário ainda não lido.'],
      ] }) },
    { id: 'vertical', reference: 'AV-M098/G5/vertical', variants: ['perfil', 'seguranca', 'notificacoes', 'cobranca'],
      title: 'Abas verticais', description: 'Use as setas para cima e para baixo para navegar nas preferências.',
      markup: tabs({ id: 'tabs-settings', label: 'Preferências', vertical: true, items: [
        ['Perfil', 'Nome e equipe aparecem na área pessoal.'],
        ['Segurança', 'A revisão de acessos acontece a cada trimestre.'],
        ['Notificações', 'As atualizações importantes são reunidas no aplicativo.'],
        ['Cobrança', 'O demonstrativo mensal está disponível para consulta.'],
      ] }) },
    { id: 'preencher', reference: 'AV-M098/G6/preencher', variants: ['todos', 'fotos', 'videos', 'documentos'],
      title: 'Navegação com preenchimento', description: 'Distribua os controles pelo espaço disponível de acordo com seus rótulos.',
      markup: tabs({ id: 'tabs-files', label: 'Arquivos por tipo', style: 'fill', items: [
        ['Todos', 'A pasta reúne mídias e documentos.'], ['Fotos', 'Registro fotográfico da conferência.'],
        ['Vídeos', 'Gravação da reunião de acompanhamento.'], ['Documentos', 'Ata e relatório de conferência.'],
      ] }) },
    { id: 'justificar', reference: 'AV-M098/G6/justificar', variants: ['pago', 'enviado', 'vencido', 'rascunho'],
      title: 'Navegação justificada', description: 'Use larguras iguais quando os filtros têm a mesma importância.',
      markup: tabs({ id: 'tabs-invoices', label: 'Agrupar faturas por situação', style: 'justified', items: [
        ['Pago', 'Sete pagamentos confirmados.'], ['Enviado', 'Quatro faturas enviadas ao financeiro.'],
        ['Vencido', 'Duas faturas aguardam regularização.'], ['Rascunho', 'Uma fatura em edição.'],
      ] }) },
    { id: 'filtros', reference: 'AV-M098/G7/filtros', variants: ['pago-ativo', 'enviado-ativo', 'vencido', 'rascunho'],
      title: 'Seleção múltipla com contagem', description: 'Combine status independentes. A contagem acompanha os filtros marcados.', markup: statusFilters() },
  ],
};

export const componentFamilies = Object.fromEntries([alerts, dialogs, tabPatterns, ...patternFamilies, ...navigationFamilies, ...workspaceFamilies, ...presentationFamilies, ...interfaceFamilies, ...interactionFamilies, ...widgetFamilies, ...sequenceFamilies, ...guidedFamilies, ...utilityFamilies, selectFamily, ...choiceFamilies, editorFamily, ...fieldExtrasFamilies, ...formWorkflowFamilies, ...formLayoutFamilies, ...formStepFamilies, ...interactiveTableFamilies, ...chartFamilies, ...advancedChartFamilies, mapFamily, ...dashboardFamilies, ...commerceFamilies, ...recordFamilies, ...transactionFamilies, ...sellerMailFamilies, ...applicationFamilies, ...planningFamilies, ...accountFamilies, ...userSettingsFamilies, ...communityFamilies, ...personalProfileFamilies, ...personalSettingsFamilies, ...personalWorkflowFamilies, ...articleFamilies, ...serviceStateFamilies, ...helpPricingFamilies, ...invoiceFamilies, ...authDemoFamilies, ...checkoutListingFamilies, ...contextPanelFamilies, ...reportPanelFamilies, actionPanelFamily].map(family => [
  family.id, { ...family, route: family.route ?? '/catalogo/componentes/' + (family.path ?? 'interface') + '/' + family.id },
]));
