function example(source, id, variants, title, description, markup) {
  return { id: id.split('/').at(-1), reference: source + '/' + id, variants: variants.split(' '), title, description, markup };
}

function options(id, title, items, { type = 'checkbox', layout = 'stack', card = false } = {}) {
  return `<fieldset class="nexus-choice"><legend class="h6">${title}</legend>
    <div class="nexus-choice-${layout}">
      ${items.map(([label, detail = '', feature = '', attributes = '']) => `
        <label class="${card ? 'nexus-choice-card' : 'nexus-choice-label'}">
          <input class="form-check-input" type="${type}" name="${id}" value="${label.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}" ${attributes}>
          <span>${feature}<strong>${label}</strong>${detail ? '<small>' + detail + '</small>' : ''}</span>
        </label>`).join('')}
    </div>
  </fieldset>`;
}

const items = (...labels) => labels.map(label => [label]);
const radio = { type: 'radio' };
const inline = { layout: 'inline' };
const cards = { layout: 'grid', card: true };
const radioCards = { ...cards, ...radio };
const check = (...args) => example('AV-M124', ...args);
const custom = (...args) => example('AV-M125', ...args);
const selectedStatus = '<p class="mb-0 mt-2" role="status"></p>';
const glyph = name => `<i class="ph ph-${name} nexus-choice-icon" aria-hidden="true"></i>`;

const standard = [
  check('G1/aceite', 'aceitar-termos', 'Caixa de aceite', 'Dê ao usuário controle explícito sobre a confirmação.',
    options('terms', 'Termos da atividade', [['Li e aceito os termos da atividade', 'Confirmação para esta demonstração.']])),
  check('G1/espaco', 'individual equipe estudio', 'Tamanho do espaço', 'Escolha uma capacidade para uma sala.',
    options('workspace-size', 'Capacidade do espaço', items('Individual', 'Equipe', 'Estúdio'), radio)),
  check('G2/avisos', 'comentarios mencoes resumo-semanal', 'Preferências de aviso', 'Escolha avisos independentes com uma descrição para cada opção.',
    options('notify', 'Quais avisos receber?', [['Comentários', 'Respostas em solicitações acompanhadas.'], ['Menções', 'Aviso quando alguém citar seu nome.'], ['Resumo semanal', 'Resumo das alterações da equipe.']])),
  check('G3/selecionar', 'todos logotipo guia-de-marca modelos-de-redes-sociais embalagem video', 'Seleção geral de itens',
    'Selecione itens individualmente ou use o controle geral. Uma seleção parcial deixa a caixa geral em estado misto.',
    `<fieldset class="nexus-choice" data-nexus-check-group><legend class="h6">Arquivos para incluir</legend>
      <label class="nexus-choice-label mb-2"><input class="form-check-input" type="checkbox" data-check-all> <strong>Selecionar todos os arquivos</strong></label>
      <div class="nexus-choice-stack">${['Logotipo','Guia de marca','Modelos de redes sociais','Embalagem','Vídeo'].map(label =>
        `<label class="nexus-choice-label"><input class="form-check-input" type="checkbox" data-check-item> <span>${label}</span></label>`).join('')}</div>
      ${selectedStatus}</fieldset>`),
  check('G4/dias', 'segunda terca quarta quinta sexta', 'Dias da semana', 'Agrupe escolhas independentes em linha.',
    options('days', 'Dias de atendimento', items('Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'), inline)),
  check('G4/idioma', 'ingles alemao noruegues', 'Idioma preferido', 'Selecione um idioma para os resumos.',
    options('language', 'Idioma do resumo', items('Inglês', 'Alemão', 'Norueguês'), { ...radio, ...inline })),
  check('G4/restricoes', 'arquivamento-com-posicao-invertida opcao-ativa-desabilitada opcao-de-plano-desabilitada',
    'Posição e disponibilidade', 'Inverta a posição da caixa e apresente opções com edição bloqueada.',
    `<fieldset class="nexus-choice nexus-choice-stack"><legend class="h6">Preferências e bloqueios</legend>
      <label class="nexus-choice-label nexus-choice-reverse"><input class="form-check-input" type="checkbox"> <span>Arquivamento automático</span></label>
      <label class="nexus-choice-label"><input class="form-check-input" type="checkbox" checked disabled> <span>Auditoria ativa (bloqueada)</span></label>
      <label class="nexus-choice-label"><input class="form-check-input" type="radio" name="blocked-plan" disabled> <span>Plano avançado (indisponível)</span></label>
    </fieldset>`),
  check('G5/permissoes', 'projetos arquivos clientes cobranca acoes-de-ver-editar-ou-excluir selecionar-linha-inteira',
    'Matriz de permissões', 'Marque ações específicas ou altere todas as permissões de uma linha.',
    `<div class="nexus-choice-table" role="region" aria-label="Matriz de permissões" tabindex="0">
      <table class="table mb-0"><caption class="visually-hidden">Ações por área</caption>
      <thead><tr><th scope="col">Área</th><th scope="col">Todas</th><th scope="col">Ver</th><th scope="col">Editar</th><th scope="col">Excluir</th></tr></thead>
      <tbody>${['Projetos','Arquivos','Clientes','Cobrança'].map(area =>
        `<tr data-nexus-check-group><th scope="row">${area}</th><td><input class="form-check-input" type="checkbox" data-check-all aria-label="Todas as permissões de ${area}"></td>
        ${['Ver','Editar','Excluir'].map(action => `<td><input class="form-check-input" type="checkbox" data-check-item aria-label="${action} em ${area}"></td>`).join('')}</tr>`).join('')}
      </tbody></table></div>`),
  check('G6/setores', 'marca embalagem web fotografia movimento', 'Botões de seleção múltipla', 'Selecione as áreas envolvidas no projeto.',
    options('sectors', 'Áreas envolvidas', items('Marca','Embalagem','Web','Fotografia','Movimento'), { ...cards, ...inline })),
  check('G6/exibicao', 'lista quadro calendario', 'Botões de seleção única', 'Escolha a forma de exibição do trabalho.',
    options('display', 'Modo de exibição', [['Lista','','','checked'],['Quadro'],['Calendário']], { ...radioCards, ...inline })),
  check('G7/tarefas', 'primeira-tarefa segunda-tarefa terceira-tarefa quarta-tarefa', 'Lista de tarefas',
    'Marque as etapas concluídas no seu fluxo de trabalho.',
    options('tasks', 'Etapas de preparação', [['Revisar briefing'], ['Confirmar responsáveis'], ['Validar prazos'], ['Preparar entrega']])),
];

function templatePreview(type) {
  if (type === 'campanha') return '<span class="nexus-template-preview"><img src="/assets/workspace-courtyard.webp" alt=""></span>';
  return `<span class="nexus-template-preview" data-template-preview="${type}" aria-hidden="true"><span></span><span></span><span></span></span>`;
}

const customized = [
  custom('G1/armazenamento', 'basica intermediaria alta', 'Capacidade de armazenamento', 'Compare limites de armazenamento antes de escolher.',
    options('storage', 'Capacidade', [['Básica','25 GB'],['Intermediária','100 GB'],['Alta','500 GB']], radioCards)),
  custom('G2/icones', 'design desenvolvimento marketing video fotografia redacao', 'Áreas com ícones', 'Escolha múltiplos serviços para o projeto.',
    options('services', 'Serviços', [['Design','palette'],['Desenvolvimento','code'],['Marketing','megaphone'],['Vídeo','video-camera'],['Fotografia','camera'],['Redação','pencil']].map(([label, icon]) => [label,'',glyph(icon)]), cards)),
  custom('G3/imagem', 'em-branco identidade campanha apresentacao', 'Modelos com miniatura', 'Compare miniaturas de modelos e escolha uma composição.',
    options('templates', 'Modelo inicial', [['Em branco','branco'],['Identidade','identidade'],['Campanha','campanha'],['Apresentação','apresentacao']].map(([label,key]) => [label,'',templatePreview(key)]), radioCards)),
  custom('G4/frequencia', 'mensal anual', 'Frequência de pagamento', 'Compare períodos de cobrança na simulação.',
    options('billing-frequency','Periodicidade',[['Mensal','Renovação a cada mês.'],['Anual','Renovação a cada 12 meses.']],radioCards)),
  custom('G4/planos', 'individual equipe estudio', 'Escolha de plano', 'Compare os planos pelos limites de participação.',
    options('plan','Plano de trabalho',[['Individual','1 participante'],['Equipe','Até 8 participantes'],['Estúdio','Até 24 participantes']],radioCards)),
  custom('G5/entrega', 'padrao expressa retirada', 'Forma de entrega', 'Compare os prazos antes de escolher a entrega.',
    options('delivery','Entrega',[['Padrão','5 dias úteis'],['Expressa','2 dias úteis'],['Retirada','Disponível no balcão']],radioCards)),
  custom('G6/pagamento', 'primeiro-cartao segundo-cartao transferencia novo-cartao', 'Forma de pagamento',
    'Escolha uma opção simulada. Nenhum dado financeiro é solicitado.',
    options('payment','Pagamento fictício',[['Cartão terminado em 1042'],['Cartão terminado em 3025'],['Transferência'],['Novo cartão','Opção de demonstração']],radioCards)),
  custom('G7/pessoas', 'primeiro-revisor segundo-revisor terceiro-revisor quarto-revisor quinto-revisor sexto-revisor',
    'Revisores', 'Selecione as pessoas que devem revisar a entrega.',
    options('reviewers','Revisores do projeto',[['Ana Lima','Design','AL'],['Caio Costa','Produto','CC'],['Júlia Alves','Conteúdo','JA'],['Hugo Reis','Operações','HR'],['Lia Santos','Acessibilidade','LS'],['Rui Silva','Engenharia','RS']]
      .map(([name, area, letters]) => [name, area, `<span class="nexus-choice-avatar" aria-hidden="true">${letters}</span>`]),cards)),
  custom('G8/cor', 'ciano verde violeta ambar coral cinza', 'Cor do projeto', 'Escolha uma cor e confira o rótulo textual.',
    options('project-color','Cor',[['Ciano','#55c9dd'],['Verde','#66b880'],['Violeta','#a796ee'],['Âmbar','#e5ac59'],['Coral','#eb8984'],['Cinza','#a5afbe']]
      .map(([name,value]) => [name,'',`<span class="nexus-choice-swatch" style="--swatch:${value}" aria-hidden="true"></span>`]),{ ...radioCards, ...inline })),
  custom('G8/prioridade', 'minima baixa media alta urgente', 'Escala de prioridade', 'Escolha uma prioridade com descrição textual.',
    options('priority','Prioridade de atendimento',items('Mínima','Baixa','Média','Alta','Urgente'),{ ...radioCards, ...inline })),
];

const formRoute = '/catalogo/formularios-e-tabelas/campos/';
export const choiceFamilies = [
  { id: 'opcoes', title: 'Caixas e botões de opção', description: 'Combine escolhas independentes e exclusivas em listas, grupos e matrizes.', examples: standard },
  { id: 'opcoes-personalizadas', title: 'Opções personalizadas', description: 'Apresente escolhas com cartões, miniaturas, identidade e rótulos acessíveis.', examples: customized, iconWeights: ['regular'] },
].map(family => ({ ...family, route: formRoute + family.id, modules: ['forms'], layout: 'catalog-grid', wrapper: 'nexus-forms' }));
