const roles = [
  ['primary', 'Operação disponível', 'O lote de solicitações está pronto para revisão.'],
  ['secondary', 'Registro de referência', 'O histórico deste lote foi arquivado.'],
  ['success', 'Revisão concluída', 'As alterações do lote foram salvas.'],
  ['info', 'Conferência agendada', 'A próxima revisão começa às 14h.'],
  ['warning', 'Prazo próximo', 'Revise as solicitações pendentes até amanhã.'],
  ['danger', 'Falha ao salvar', 'Confira a conexão e tente novamente.'],
];

function alertRoles() {
  return '<div class="nexus-feedback-stack">' + roles.map(([color, title, text]) =>
    '<div class="alert alert-' + color + '"><strong>' + title + '</strong><p>' + text + '</p></div>').join('') + '</div>';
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

function dialog({ id, label, title, message, confirm, result, width, scrollContent = '' }) {
  return `<div data-nexus-dialog>
    <button class="btn btn-outline-secondary" type="button" data-open-dialog>${label}</button>
    <dialog class="nexus-popup" aria-labelledby="${id}-title" aria-describedby="${id}-description" data-confirm-message="${result}" style="--popup-width: ${width}">
      <form method="dialog">
        <header class="nexus-popup-heading">
          <h3 id="${id}-title">${title}</h3>
          <button class="btn btn-outline-secondary" value="cancel" aria-label="Fechar diálogo">×</button>
        </header>
        <p id="${id}-description">${message}</p>
        ${scrollContent}
        <div class="nexus-feedback-actions">
          <button class="btn btn-outline-secondary" value="cancel" autofocus>Cancelar</button>
          <button class="btn btn-primary" value="confirm">${confirm}</button>
        </div>
      </form>
    </dialog>
    <p class="nexus-feedback-state" role="status"></p>
  </div>`;
}

function tabs({ id, label, vertical = false, pills = false, items }) {
  const controls = items.map(([title, , disabled], index) => `
    <button type="button" role="tab" id="${id}-tab-${index}" aria-controls="${id}-panel-${index}"
      aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}"${disabled ? ' disabled' : ''}>${title}</button>`).join('');
  const panels = items.map(([, text], index) => `
    <div id="${id}-panel-${index}" role="tabpanel" aria-labelledby="${id}-tab-${index}" tabindex="0"${index ? ' hidden' : ''}><p>${text}</p></div>`).join('');
  return `<div${vertical ? ' class="nexus-tab-layout"' : ''}>
    <div class="nexus-tablist" role="tablist" data-nexus-tabs aria-label="${label}"${vertical ? ' aria-orientation="vertical"' : ''}${pills ? ' data-style="pills"' : ''}>${controls}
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
    { id: 'dispensar', reference: 'AV-M084/G3/dispensar', variants: ['primario', 'sucesso', 'aviso'],
      title: 'Alertas dispensáveis', description: 'Dispense uma mensagem e restaure-a para repetir o fluxo.', markup: dismissibleAlerts() },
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
    { id: 'tamanhos', reference: 'AV-M092/G2/tamanhos', variants: ['pequeno', 'padrao', 'grande', 'extragrande'],
      title: 'Tamanhos de diálogo', description: 'Compare larguras com o mesmo conteúdo. Em telas pequenas, a janela respeita a área disponível.',
      markup: '<div class="nexus-feedback-actions">' + [
        ['Pequeno', '20rem'], ['Padrão', '29rem'], ['Grande', '44rem'], ['Extragrande', '62rem'],
      ].map(([label, width], index) => dialog({ id: 'dialog-size-' + index, label, title: 'Encaminhar solicitação',
        message: 'Encaminhe a solicitação NX-204 para a equipe de Atendimento.',
        confirm: 'Encaminhar', result: 'Encaminhamento registrado nesta demonstração.', width })).join('') + '</div>' },
    { id: 'rolagem', reference: 'AV-M092/G3/comportamento', variants: ['corpo-rolavel'],
      title: 'Corpo rolável', description: 'As ações permanecem disponíveis enquanto você percorre os itens da revisão.',
      markup: dialog({ id: 'dialog-scroll', label: 'Abrir conferência de registros', title: 'Conferir registros',
        message: 'Confira as solicitações e confirme a leitura da lista.', confirm: 'Concluir conferência',
        result: 'Conferência concluída nesta demonstração.', width: '36rem',
        scrollContent: '<div data-popup-scroll role="region" aria-label="Registros para conferência" tabindex="0"><ul>' +
          ['Acesso ao portal', 'Atualização cadastral', 'Permissão de edição', 'Revisão de relatório', 'Ajuste de cobrança',
            'Inclusão na equipe', 'Restaurar acesso', 'Verificar pagamento', 'Relatório semanal', 'Revisão de permissões',
            'Solicitação de auditoria', 'Atualização de contatos'].map(item => '<li>' + item + '</li>').join('') + '</ul></div>' }) },
  ],
};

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
      markup: tabs({ id: 'tabs-views', label: 'Perspectivas da operação', pills: true, items: [
        ['Visão geral', 'O volume diário está dentro da meta.'],
        ['Atividade', 'Cinco solicitações foram encaminhadas hoje.'],
        ['Relatórios', 'O resumo semanal já está disponível.'],
      ] }) },
    { id: 'vertical', reference: 'AV-M098/G5/vertical', variants: ['perfil', 'seguranca', 'notificacoes', 'cobranca'],
      title: 'Abas verticais', description: 'Use as setas para cima e para baixo para navegar nas preferências.',
      markup: tabs({ id: 'tabs-settings', label: 'Preferências', vertical: true, items: [
        ['Perfil', 'Nome e equipe aparecem na área pessoal.'],
        ['Segurança', 'A revisão de acessos acontece a cada trimestre.'],
        ['Notificações', 'As atualizações importantes são reunidas no aplicativo.'],
        ['Cobrança', 'O demonstrativo mensal está disponível para consulta.'],
      ] }) },
  ],
};

export const componentFamilies = Object.fromEntries([alerts, dialogs, tabPatterns].map(family => [
  family.id, { ...family, route: '/catalogo/componentes/interface/' + family.id },
]));
