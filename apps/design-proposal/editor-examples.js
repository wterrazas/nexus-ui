function editorExample(id, variants, title, description, markup) {
  return { id: id.split('/').at(-1), reference: 'AV-M126/' + id, variants: variants.split(' '), title, description, markup };
}

const controls = {
  bold: ['Negrito', true], italic: ['Itálico', true], underline: ['Sublinhado', true], strikeThrough: ['Tachado', true],
  insertOrderedList: ['Lista ordenada', true], insertUnorderedList: ['Lista não ordenada', true],
  quote: ['Citação', false, 'formatBlock', 'blockquote'], code: ['Bloco de código', false, 'formatBlock', 'pre'],
  createLink: ['Link'], removeFormat: ['Limpar estilos'],
};

function editor(id, label, content, commands, { contextual = false, send = false } = {}) {
  const hasLink = commands.includes('createLink');
  const toolbar = `<div class="nexus-editor-toolbar" role="group" aria-label="Formatação de ${label.toLowerCase()}" data-editor-toolbar${contextual ? ' hidden' : ''}>
      ${commands.map(key => {
        const [text, toggle, command = key, value] = controls[key];
        return `<button type="button" class="btn btn-outline-secondary btn-sm" data-editor-command="${command}"${toggle ? ' aria-pressed="false"' : ''}${value ? ' data-editor-value="' + value + '"' : ''}>${text}</button>`;
      }).join('')}
    </div>`;
  return `<div class="nexus-editor-shell" data-nexus-editor${contextual ? ' data-editor-contextual' : ''}>
    ${contextual ? '<p class="mb-0" id="' + id + '-help">Selecione texto para exibir as opções de formatação.</p>' : ''}
    ${contextual ? '' : toolbar}
    <div class="nexus-editor-area" contenteditable="true" role="textbox" aria-multiline="true"
      aria-label="${label}"${contextual ? ' aria-describedby="' + id + '-help"' : ''}>${content}</div>
    ${contextual ? toolbar : ''}
    ${hasLink ? `<form data-editor-link-form hidden>
      <label for="${id}-url">Endereço do link</label><input class="form-control" id="${id}-url" type="url" required placeholder="https://example.com">
      <div class="nexus-editor-link-actions"><button class="btn btn-primary" type="submit">Inserir link</button>
        <button class="btn btn-outline-secondary" type="button" data-editor-cancel-link>Cancelar link</button></div>
    </form>` : ''}
    ${send ? '<div class="nexus-editor-actions"><button class="btn btn-primary" type="button" data-editor-send>Enviar comentário fictício</button></div>' : ''}
    <p class="mb-0" role="status"></p>
  </div>`;
}

const examples = [
  editorExample('G1/completo', 'negrito italico sublinhado tachado lista-ordenada lista-nao-ordenada citacao bloco-de-codigo link limpar-estilos',
    'Editor com barra completa', 'Formate a seleção, crie listas e inclua links HTTP ou HTTPS.',
    editor('editor-full', 'Conteúdo da entrega', '<p>Revise o plano e confirme os responsáveis pela entrega.</p>',
      Object.keys(controls))),
  editorExample('G2/comentario', 'negrito italico link lista enviar-comentario-ficticio',
    'Editor de comentário', 'Formate um comentário e simule o envio no próprio exemplo.',
    editor('editor-comment', 'Comentário da revisão', '', ['bold','italic','createLink','insertUnorderedList'], { send: true })),
  editorExample('G3/flutuante', 'selecao-de-texto-e-acoes-da-barra', 'Editor com barra contextual',
    'As ações aparecem quando há uma seleção de texto. Use Shift e setas para selecionar com o teclado.',
    editor('editor-context', 'Trecho do briefing', '<p>Selecione um trecho do briefing para aplicar destaque.</p>', ['bold','italic','createLink'], { contextual: true })),
  editorExample('G4/leitura', 'conteudo-renderizado-sem-edicao', 'Conteúdo somente leitura',
    'Exiba a formatação com HTML semântico quando o conteúdo estiver disponível para consulta.',
    '<article class="nexus-editor-area" aria-label="Briefing publicado"><h3 class="h6">Revisão do catálogo</h3><p>O escopo aprovado inclui <strong>documentação</strong> e <em>acessibilidade</em>.</p><ul><li>Conferir estados e mensagens.</li><li>Validar teclado e contraste.</li></ul></article>'),
  editorExample('G5/texto', 'texto-de-proposta', 'Editor de texto simples',
    'Use uma área nativa para escrever e revisar conteúdo sem formatação.',
    '<label class="d-block" for="editor-proposal">Texto da proposta</label><textarea class="form-control" rows="5" id="editor-proposal">Proposta de revisão do catálogo.\nListe as etapas, os prazos e os responsáveis.</textarea>'),
];

export const editorFamily = {
  id: 'editores', route: '/catalogo/formularios-e-tabelas/campos/editores', title: 'Editores de conteúdo',
  description: 'Edite texto formatado, componha comentários e apresente conteúdo em modo leitura.',
  examples, modules: ['editors'], layout: 'catalog-grid', wrapper: 'nexus-editors',
};
