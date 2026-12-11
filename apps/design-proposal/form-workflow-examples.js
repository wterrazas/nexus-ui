function example(source, key, variants, title, description, markup) {
  return { id: key.split('/').at(-1), reference: source + '/' + key, variants: variants.split(' '), title, description, markup };
}
const rangeExample = (...args) => example('AV-M130', ...args);
const uploadExample = (...args) => example('AV-M131', ...args);
const formExample = (...args) => example('AV-M133', ...args);
const status = '<p class="mb-0" role="status"></p>';
const group = (content, layout = 'stack', attributes = '') => `<div class="nexus-flow-${layout}" ${attributes}>${content}</div>`;
const input = (id, title, attributes = '') => `<div><label for="${id}">${title}</label><input class="form-control" id="${id}" name="${id}" ${attributes}></div>`;
const textarea = (id, title, attributes = '') => `<div><label for="${id}">${title}</label><textarea class="form-control" id="${id}" name="${id}" rows="3" ${attributes}></textarea></div>`;
const button = (text, attrs = '') => `<button class="btn btn-outline-secondary" type="button" ${attrs}>${text}</button>`;
const submit = text => `<button class="btn btn-primary" type="submit">${text}</button>`;

function range(id, title, min, max, value, { step = 1, attrs = '', number = false } = {}) {
  return `<div class="nexus-flow-range">
    <label for="${id}">${title}</label>
    <input type="range" class="form-range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}" ${attrs}>
    <output for="${id}">${value}</output>
    ${number ? input(id + '-number', title + ' em número', `type="number" min="${min}" max="${max}" step="${step}" value="${value}"`) : ''}
  </div>`;
}

const ranges = [
  rangeExample('G1/nativo', 'opacidade colunas-do-grid qualidade', 'Controles deslizantes nativos', 'Ajuste valores com as setas ou com o ponteiro.',
    group(range('range-opacity','Opacidade',0,100,70,{attrs:'data-unit="%"'}) + range('range-columns','Colunas do grid',1,12,4) + range('range-quality','Qualidade',0,100,80,{step:5,attrs:'data-unit="%"'}), 'grid', 'data-nexus-ranges')),
  rangeExample('G2/sincrono', 'raio-de-borda', 'Slider com campo sincronizado', 'Altere o raio pelo campo numérico ou pelo controle deslizante.',
    group(range('range-radius','Raio de borda',0,40,12,{attrs:'data-unit=" px" data-preview',number:true}) + '<div class="nexus-radius-preview">Prévia do canto</div>', 'stack', 'data-nexus-ranges')),
  rangeExample('G3/intervalo', 'limite-inferior limite-superior', 'Limites do intervalo', 'O limite inferior permanece menor ou igual ao superior.',
    group(range('range-lower','Limite inferior',0,100,20,{number:true}) + range('range-upper','Limite superior',0,100,80,{number:true}), 'grid', 'data-nexus-ranges data-range-pair')),
  rangeExample('G4/marcas', 'escala-de-prioridade', 'Escala com passos rotulados', 'Escolha uma das quatro prioridades.',
    group(range('range-priority','Prioridade',0,3,1,{attrs:'list="range-priority-labels" data-labels="Baixa|Média|Alta|Urgente"'}) +
      '<datalist id="range-priority-labels"><option value="0" label="Baixa"><option value="1" label="Média"><option value="2" label="Alta"><option value="3" label="Urgente"></datalist><div class="nexus-flow-actions">Baixa · Média · Alta · Urgente</div>', 'stack', 'data-nexus-ranges')),
  rangeExample('G5/mixer', 'predefinicao-plana predefinicao-voz 60-hz 230-hz 910-hz 3-6-khz 14-khz', 'Mixer vertical', 'Ajuste os cinco níveis em dB ou aplique uma predefinição.',
    group(group(button('Predefinição plana', 'data-range-preset="0,0,0,0,0"') + button('Predefinição voz', 'data-range-preset="-4,-2,5,3,0"'), 'actions') +
      `<div class="nexus-flow-mixer">${['60 Hz','230 Hz','910 Hz','3,6 kHz','14 kHz'].map((label,index)=>range('mixer-'+index,label,-12,12,0,{attrs:'data-unit=" dB"'})).join('')}</div>`, 'stack', 'data-nexus-ranges')),
  rangeExample('G6/zonas', 'orcamento-atual uso-anterior', 'Zonas de orçamento', 'Compare o orçamento atual com o uso anterior e o limite previsto de R$ 7.500.',
    group(range('range-budget','Orçamento atual',0,12000,6500,{step:100,attrs:'data-format="currency"'}) +
      '<p class="mb-0">Uso anterior: R$ 5.800,00</p><p class="mb-0" data-range-zone="7500" role="status"></p>', 'stack', 'data-nexus-ranges')),
];

const acceptImages = 'accept="image/png,image/jpeg,image/webp"';
function dropFiles(id, label, images = false) {
  return group('<p class="mb-0">Arraste arquivos para esta área ou selecione no dispositivo. Até 6 arquivos de 5 MB.</p>' +
    input(id,label,`type="file" multiple ${images ? acceptImages : ''}`) +
    '<div>' + button('Adicionar exemplos', 'data-upload-examples') + '</div>', 'stack', 'data-upload-drop').replace('nexus-flow-stack','nexus-flow-stack nexus-upload-drop');
}
const fileList = (extra = '') => `<ul class="nexus-upload-list ${extra}" role="list" aria-label="Arquivos selecionados" data-upload-list></ul>`;
const uploads = [
  uploadExample('G1/lista', 'arrastar selecionar-no-dispositivo adicionar-exemplos', 'Arquivos em lista', 'Adicione anexos e remova itens da lista local.',
    group(dropFiles('upload-list-files','Selecionar arquivos para a lista') + fileList() + status, 'stack', 'data-nexus-upload="list"')),
  uploadExample('G2/imagens', 'arrastar-imagens selecionar-imagens adicionar-exemplos', 'Imagens em grade', 'Confira miniaturas de imagens PNG, JPEG ou WebP.',
    group(dropFiles('upload-grid-files','Selecionar imagens para a grade',true) + fileList('nexus-upload-grid') + status, 'stack', 'data-nexus-upload="images"')),
  uploadExample('G3/avatar', 'previa selecionar remover', 'Imagem de perfil', 'Selecione uma imagem e confira a prévia local.',
    group(input('upload-avatar-file','Selecionar imagem de perfil','type="file" ' + acceptImages) + fileList('nexus-upload-avatar') + status, 'stack', 'data-nexus-upload="avatar"')),
  uploadExample('G4/anexos', 'primeiro-anexo-removivel segundo-anexo-removivel anexar enviar-mensagem-ficticia', 'Anexos em mensagem', 'Prepare uma mensagem fictícia e gerencie os arquivos no mesmo local.',
    group(`<form class="nexus-flow-stack" data-upload-message>${textarea('upload-message','Mensagem fictícia','required')}
      ${input('upload-message-files','Anexar à mensagem','type="file" multiple')}${fileList()}<div>${submit('Enviar mensagem fictícia')}</div></form>${status}`, 'stack', 'data-nexus-upload="message"')),
  uploadExample('G5/nativos', 'contrato-em-pdf multiplas-imagens pequena grande desabilitada', 'Entradas nativas de arquivo', 'Compare formatos, tamanhos e estado desabilitado.',
    group(input('file-pdf','Contrato em PDF','type="file" accept="application/pdf,.pdf"') + input('file-images','Múltiplas imagens','type="file" multiple ' + acceptImages) +
      input('file-small','Entrada pequena','type="file"').replace('form-control','form-control form-control-sm') +
      input('file-large','Entrada grande','type="file"').replace('form-control','form-control form-control-lg') +
      input('file-disabled','Anexo indisponível','type="file" disabled'))),
];

function form(body, submitText, result, reset = false) {
  return `<form class="nexus-flow-stack nexus-flow-form" data-nexus-vertical-form="${result}">${body}
    <div class="nexus-flow-actions">${submit(submitText)}${reset ? '<button class="btn btn-outline-secondary" type="reset">Limpar</button>' : ''}</div>${status}</form>`;
}
function section(title, body) {
  return `<fieldset class="nexus-flow-stack nexus-flow-section"><legend class="h6">${title}</legend>${body}</fieldset>`;
}

const vertical = [
  formExample('G1/cadastro', 'empresa contato endereco observacoes', 'Cadastro vertical com seções', 'Organize um cadastro fictício por etapas de preenchimento na mesma página.',
    form(section('Empresa',input('register-company','Nome da empresa','required')) + section('Contato',input('register-email','E-mail da empresa','type="email" required')) +
      section('Endereço',input('register-address','Endereço comercial','required')) + section('Observações',textarea('register-notes','Observações do cadastro')),
    'Salvar cadastro','Cadastro fictício validado.',true)),
  formExample('G2/coluna', 'e-mail senha manter-sessao-ficticia', 'Formulário em coluna única', 'Experimente a estrutura vertical com credenciais de demonstração.',
    form(input('session-email','E-mail de demonstração','type="email" required autocomplete="off"') +
      input('session-password','Senha fictícia','type="password" required minlength="6" autocomplete="new-password"') +
      '<label><input class="form-check-input" type="checkbox"> Manter sessão fictícia</label>',
    'Simular acesso','Acesso fictício simulado.')),
  formExample('G3/secao', 'identidade-do-estudio identificacao-fiscal', 'Identidade e identificação fiscal', 'Use uma coluna de contexto junto aos campos e empilhe em telas estreitas.',
    group('<div><h3 class="h6">Identidade do estúdio</h3><p>Cadastre os dados fictícios para exibição interna.</p></div>' +
      form(input('studio-name','Nome do estúdio','required') + input('studio-tax','Identificação fiscal fictícia','required'),
      'Salvar identidade','Identidade fictícia validada.'), 'grid')),
  formExample('G4/perfil', 'nome cargo', 'Formulário de perfil', 'Atualize o nome e o cargo do perfil de demonstração.',
    form(input('vertical-profile-name','Nome do perfil','required') + input('vertical-profile-role','Cargo','required'), 'Atualizar perfil','Perfil fictício atualizado.')),
  formExample('G5/contato', 'e-mail telefone', 'Formulário de contato', 'Valide os dados de contato no navegador.',
    form(input('vertical-contact-email','E-mail de contato','type="email" required') + input('vertical-contact-phone','Telefone de contato','type="tel" required'), 'Salvar contato','Contato fictício validado.')),
  formExample('G6/modal', 'convite-de-participante-ficticio', 'Formulário compacto em diálogo', 'Abra um diálogo e prepare um convite fictício.',
    group('<div>' + button('Abrir convite', 'data-open-vertical-dialog') + '</div>' +
      `<dialog class="nexus-flow-dialog" aria-labelledby="vertical-invite-title">
        <h3 id="vertical-invite-title" class="h5">Convidar participante</h3>
        ${form(input('vertical-invite-email','E-mail do participante','type="email" required autofocus') +
          '<div>' + button('Cancelar convite', 'data-close-vertical-dialog') + '</div>', 'Preparar convite','Convite fictício preparado.')}
      </dialog><p class="mb-0" role="status" data-dialog-result></p>`, 'stack', 'data-nexus-vertical-dialog')),
];

export const formWorkflowFamilies = [
  { id: 'intervalos', route: '/catalogo/formularios-e-tabelas/campos/intervalos', title: 'Controles de intervalo', description: 'Ajuste valores, limites e predefinições com controles deslizantes.', examples: ranges },
  { id: 'anexos', route: '/catalogo/formularios-e-tabelas/campos/anexos', title: 'Upload de arquivos', description: 'Selecione, arraste e organize arquivos de demonstração no navegador.', examples: uploads },
  { id: 'vertical', route: '/catalogo/formularios-e-tabelas/layouts/vertical', title: 'Formulário vertical', description: 'Organize cadastros, perfis, contatos e convites em formulários responsivos.', examples: vertical },
].map(family => ({ ...family, modules: ['form-workflows'], layout: 'catalog-grid', wrapper: 'nexus-form-workflows' }));
