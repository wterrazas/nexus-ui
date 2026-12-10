function example(source, id, variants, title, description, markup, span = '') {
  return { id: id.split('/').at(-1), reference: source + '/' + id, variants: variants.split(' '), title, description, markup, span };
}

const pill = 'btn btn-outline-secondary';
const input = (label, attrs = '', size = '') =>
  `<label class="d-block">${label}<input class="form-control ${size}" ${attrs}></label>`;
function select(label, options, attrs = '', size = '') {
  const id = 'selection-' + label.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return `<div><label for="${id}">${label}</label><select id="${id}" class="form-select ${size}" ${attrs}>${options.map(option =>
    `<option>${option}</option>`).join('')}</select></div>`;
}
const grid = items => '<div class="nexus-field-grid">' + items.join('') + '</div>';
const stack = items => '<div class="nexus-field-stack">' + items.join('') + '</div>';
const field = (...args) => example('AV-M122', ...args);
const selector = (...args) => example('AV-M123', ...args);

export const inputExamples = [
  field('G1/basicos', 'texto e-mail senha mostrar-senha numero', 'Tipos básicos',
    'Use o tipo adequado para cada dado e permita conferir a senha quando necessário.',
    grid([
      input('Nome do solicitante', 'type="text" autocomplete="name"'),
      input('E-mail de contato', 'type="email" autocomplete="email"'),
      `<div data-nexus-password><label for="entry-password">Senha da demonstração</label>
        <div class="nexus-field-affix"><input class="form-control" id="entry-password" type="password" autocomplete="new-password">
          <button class="${pill} nexus-password-toggle" type="button" aria-pressed="false" aria-controls="entry-password">Mostrar senha</button></div></div>`,
      input('Quantidade de licenças', 'type="number" min="1" max="500" step="1" value="12"'),
    ]), 'full'),
  field('G2/tamanhos', 'pequeno padrao grande busca-compacta', 'Tamanhos',
    'Compare as densidades dos campos e a busca compacta.',
    stack([input('Código curto', 'placeholder="NX-204"', 'form-control-sm'), input('Nome da unidade'), input('Título do registro', '', 'form-control-lg'), input('Busca compacta', 'type="search" placeholder="Buscar registro"', 'form-control-sm')]), 'wide'),
  field('G3/flutuantes', 'nome sobrenome cargo observacao', 'Rótulos flutuantes',
    'Mantenha o rótulo legível com o campo vazio ou preenchido.',
    stack([['nome','Nome'],['sobrenome','Sobrenome'],['cargo','Cargo'],['observacao','Observação']].map(([key,label]) =>
      `<div class="form-floating">${key === 'observacao'
        ? '<textarea class="form-control" id="floating-' + key + '" placeholder="' + label + '"></textarea>'
        : '<input class="form-control" id="floating-' + key + '" placeholder="' + label + '">'}
        <label for="floating-${key}">${label}</label></div>`)), 'narrow'),
  field('G4/agrupados', 'prefixo-de-url tarifa link-com-copiar codigo-com-aplicar', 'Entradas agrupadas',
    'Agrupe prefixos, moeda e ações com o campo a que se referem.',
    stack([
      '<div><label for="entry-slug">Endereço da página</label><div class="nexus-field-affix"><span class="nexus-field-prefix" id="entry-prefix">https://portal.example/</span><input class="form-control" id="entry-slug" aria-describedby="entry-prefix" value="relatorios"></div></div>',
      '<div><label for="entry-price">Tarifa por hora</label><div class="nexus-field-affix"><span id="entry-currency" class="nexus-field-prefix">R$</span><input class="form-control" id="entry-price" aria-describedby="entry-currency" inputmode="decimal" value="42,50"></div></div>',
      `<div data-nexus-copy><label for="entry-share">Link de compartilhamento</label><div class="nexus-field-affix">
        <input class="form-control" id="entry-share" value="https://example.com/registro/nx-204" readonly>
        <button class="${pill}" data-copy-field="entry-share" type="button">Copiar link</button></div><p class="mb-0 mt-2" role="status"></p></div>`,
      `<form data-nexus-apply-code><label for="entry-code">Código de referência</label><div class="nexus-field-affix">
        <input class="form-control" id="entry-code" required pattern="[A-Za-z0-9]{3,12}" aria-describedby="entry-code-help">
        <button class="${pill}" type="submit">Aplicar código</button></div>
        <small id="entry-code-help">Use de 3 a 12 letras ou números.</small><p class="mb-0 mt-2" role="status"></p></form>`,
    ]), 'wide'),
  field('G5/multilinha', 'area-de-texto-de-briefing', 'Área de texto',
    'Use uma área multilinha para informações com mais contexto.',
    '<label class="d-block">Briefing da entrega<textarea class="form-control" rows="4" maxlength="400" aria-describedby="entry-briefing-limit"></textarea></label><small id="entry-briefing-limit">Até 400 caracteres.</small>', 'narrow'),
  field('G6/estados', 'desabilitado somente-leitura valido invalido dica-de-responsavel', 'Estados e ajuda',
    'Compare restrições de edição e mensagens associadas aos campos.',
    grid([
      input('Conta desabilitada', 'value="Em migração" disabled'),
      input('Protocolo somente leitura', 'value="NX-0248" readonly'),
      '<div><label class="d-block">Código confirmado<input class="form-control is-valid" value="OK248" aria-describedby="entry-ok"></label><p class="small text-success-emphasis d-block mb-0" id="entry-ok">Código confirmado.</p></div>',
      '<div><label class="d-block">E-mail inválido<input class="form-control is-invalid" type="email" value="ana@" aria-invalid="true" aria-describedby="entry-error"></label><p class="small text-danger-emphasis d-block mb-0" id="entry-error">Informe um endereço de e-mail completo.</p></div>',
      '<div><label class="d-block">Responsável da solicitação<input class="form-control" aria-describedby="entry-owner-help"></label><small id="entry-owner-help">Use o nome registrado no diretório interno.</small></div>',
    ]), 'full'),
  field('G7/tipos', 'telefone url data hora cor arquivo', 'Entradas especializadas',
    'Utilize os controles nativos para datas, cores e anexos.',
    grid([input('Telefone', 'type="tel" autocomplete="tel"'), input('URL do serviço', 'type="url"'),
      input('Data da entrega', 'type="date"'), input('Hora da revisão', 'type="time"'),
      '<label class="d-block">Cor da categoria<input class="form-control form-control-color" type="color" value="#0a707a"></label>',
      input('Arquivo de apoio', 'type="file" accept=".pdf,.txt"')]), 'full'),
  field('G8/sugestoes', 'cliente projeto', 'Sugestões de preenchimento',
    'Digite para consultar sugestões nativas e mantenha a opção de texto livre.',
    grid([input('Cliente', 'list="entry-clients"') + '<datalist id="entry-clients"><option value="Aurora Digital"><option value="Verde Norte"></datalist>',
      input('Projeto', 'list="entry-projects"') + '<datalist id="entry-projects"><option value="Central de atendimento"><option value="Catálogo de compras"></datalist>']), 'full'),
];

const countries = [['br', 'Brasil', ['Brasília', 'São Paulo', 'Recife']], ['pt', 'Portugal', ['Lisboa', 'Porto', 'Braga']], ['ar', 'Argentina', ['Buenos Aires', 'Córdoba']]];
const labels = [['Prospecção', 'secondary'], ['Em revisão', 'info'], ['Pausado', 'warning'], ['Perdido', 'danger'], ['Ativo', 'success']];
const statuses = labels.map(([name]) => name);
const people = ['Ana Lima', 'Caio Costa', 'Júlia Alves'];
const selectors = [
  selector('G1/nativos', 'pais estado-de-projeto moeda', 'Seletores nativos', 'Escolha um país, um estado ou uma moeda.',
    grid([select('País', countries.map(([,name]) => name)), select('Estado de projeto', statuses), select('Moeda', ['BRL · Real', 'EUR · Euro', 'USD · Dólar'])])),
  selector('G2/tamanho', 'linhas-por-pagina area-de-trabalho colunas-visiveis-com-multipla-selecao', 'Tamanhos e seleção múltipla',
    'Compare densidade e selecione várias colunas no controle nativo.',
    stack([select('Linhas por página', ['10','25','50'], '', 'form-select-sm'), select('Área de trabalho', ['Operações','Atendimento','Plataforma'], '', 'form-select-lg'),
      select('Colunas visíveis', ['Protocolo','Unidade','Responsável','Prazo'], 'multiple size="4"')])),
  selector('G3/busca', 'fusos-horarios-agrupados', 'Fusos com busca', 'Filtre as opções por região ou cidade e selecione um fuso horário.',
    `<div class="nexus-field-stack" data-nexus-option-search>
      ${input('Buscar fuso', 'type="search"')}
      <div><label for="selection-timezone">Fuso horário</label><select class="form-select" id="selection-timezone"><option value="">Selecione um fuso</option>
        <optgroup label="América"><option>São Paulo</option><option>Buenos Aires</option><option>Nova York</option></optgroup>
        <optgroup label="Europa"><option>Lisboa</option><option>Paris</option></optgroup>
        <optgroup label="Ásia"><option>Tóquio</option><option>Singapura</option></optgroup>
      </select></div><p class="mb-0" role="status"></p>
    </div>`),
  selector('G4/pessoas', 'responsavel-unico multiplos-revisores', 'Seleção de pessoas', 'Escolha um responsável e selecione revisores em conjunto.',
    stack([select('Responsável único', people), select('Revisores', people, 'multiple size="3"')])),
  selector('G5/canais', 'canais-de-publicacao', 'Canais de publicação', 'Selecione os canais e confira o resumo da escolha.',
    `<fieldset data-nexus-channels class="nexus-field-stack"><legend class="h6">Publicar em</legend>${['Portal', 'E-mail', 'Aplicativo'].map(channel =>
      `<label><input class="form-check-input" type="checkbox" value="${channel}"> ${channel}</label>`).join('')}<p class="mb-0" role="status"></p></fieldset>`),
  selector('G6/criavel', 'adicionar-nova-etiqueta', 'Seleção com criação de etiqueta', 'Adicione ou remova etiquetas sem sair do formulário.',
    `<form data-nexus-tags class="nexus-field-stack" novalidate>
      <ul class="nexus-tags-list" data-tag-list aria-label="Etiquetas atuais"><li>Operações<button type="button" class="nexus-tag-remove" data-tag-remove="Operações" aria-label="Remover etiqueta Operações">×</button></li></ul>
      <div><label for="select-tag">Nova etiqueta</label><div class="nexus-field-affix">
        <input id="select-tag" class="form-control" data-tag-input maxlength="48"><button class="${pill}" type="submit">Adicionar etiqueta</button></div></div>
      <p class="mb-0" role="status"></p>
    </form>`),
  selector('G7/cor', 'prospeccao em-revisao pausado perdido ativo', 'Estado com cor e texto', 'Use cor junto do rótulo para identificar a seleção.',
    `<fieldset><legend class="h6">Situação</legend><div class="nexus-select-tones">${labels.map(([name,tone], index) =>
      `<label><input class="form-check-input" type="radio" name="select-tone"${index ? '' : ' checked'}> <span class="text-${tone}-emphasis">${name}</span></label>`).join('')}</div></fieldset>`),
  selector('G8/dependente', 'pais-de-origem cidade-dependente-do-pais', 'Seletores dependentes', 'Escolha o país de origem para habilitar as cidades correspondentes.',
    `<div data-nexus-dependent-select class="nexus-field-stack">
      <div><label for="selection-country">País de origem</label><select class="form-select" id="selection-country" data-parent-select><option value="">Selecione um país</option>${countries.map(([id,name]) => `<option value="${id}">${name}</option>`).join('')}</select></div>
      <div><label for="selection-city">Cidade</label><select class="form-select" id="selection-city" data-child-select disabled><option value="">Selecione uma cidade</option>
        ${countries.flatMap(([id,,cities]) => cities.map(city => `<option data-parent-choice="${id}" hidden disabled>${city}</option>`)).join('')}</select></div>
      <p class="mb-0" role="status"></p>
    </div>`),
];

export const selectFamily = {
  id: 'selecao', route: '/catalogo/formularios-e-tabelas/campos/selecao', title: 'Seletores',
  description: 'Escolha entre opções nativas, busque fusos, combine canais e vincule seletores dependentes.',
  examples: selectors, modules: ['forms', 'patterns'], layout: 'catalog-grid', wrapper: 'nexus-forms',
};
