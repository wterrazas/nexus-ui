import { contributors, stories, topics } from './journal.js';
import { example } from './chart-examples.js';
import { btn, buttons, table } from './dashboard-examples.js';
import { choose, grid, input } from './commerce-examples.js';

const listing = (...args) => example('AV-M049', ...args);
const article = (...args) => example('AV-M050', ...args);
const editor = (...args) => example('AV-M051', ...args);
const base = '/catalogo/paginas/area-pessoal';
const articleRoute = base + '/artigo';
const status = name => `<p class="nexus-dashboard-status mb-0" role="status" data-blog-status="${name}"></p>`;
const action = (label, name, value = '', attrs = '') => btn(label, `data-blog-action="${name}" data-value="${value}" ${attrs}`);
const tags = ['Produção', 'Estúdio', 'Processo', 'Cliente', 'Campanha', 'Cor', 'Fluxo', 'Web', 'Marca'];
const authors = [['Lia Nunes', 'Pesquisa e design'], ['Bia Torres', 'Planejamento editorial'], ['João Alves', 'Operações de produção']];
const posts = [
  ['guia-de-campo', 'Guia de campo para uma produção no estúdio', 'Estúdio', 0, 'Estúdio Maré', 'Um roteiro para organizar a preparação, a captação e a revisão de materiais com a equipe.',
    ['Combine com a equipe o resultado esperado e confirme o espaço, os horários e as pessoas responsáveis.', 'Reserve os primeiros minutos para conferir a luz, testar os equipamentos e revisar a ordem das cenas.', 'Separe o roteiro de captação, referências autorizadas e uma lista dos arquivos que precisam ser entregues.', 'Anote ajustes no momento em que surgem e revise os aprendizados no encontro seguinte.']],
  ['producao-aurora', 'Bastidores da produção Aurora', 'Produção', 2, 'Campanha Aurora', 'Como a equipe organizou os materiais e revisou o plano de captação.',
    ['Agrupe as cenas por espaço e combine as autorizações necessárias.', 'Valide o plano com a equipe antes de começar.', 'Mantenha um registro das cenas gravadas por horário.', 'Agrupar cenas reduziu o número de mudanças de equipamento.']],
  ['prazos-horizonte', 'Prazos sem perder a revisão', 'Processo', 1, 'Portal Horizonte', 'Uma rotina para preservar a revisão quando surgem novas entregas.',
    ['Reserve uma janela de revisão antes da data de entrega.', 'Confirme a disponibilidade dos responsáveis pela aprovação.', 'Use uma lista de decisões com os pontos de revisão.', 'Separe o tempo de execução do tempo necessário para aprovação.']],
  ['portal-horizonte', 'O redesenho do portal Horizonte', 'Web', 0, 'Portal Horizonte', 'Um estudo de caso sobre navegação e acesso aos conteúdos mais usados.',
    ['Liste as tarefas mais comuns a partir do atendimento da equipe.', 'Observe como as pessoas encontram as páginas principais.', 'Registre o mapa de navegação e as alternativas testadas.', 'Use os termos que as pessoas já usam nas suas buscas.']],
  ['guia-da-campanha', 'Guia de produção da próxima campanha', 'Campanha', 2, 'Campanha Aurora', 'Do primeiro alinhamento à entrega, com responsabilidades claras por etapa.',
    ['Defina os canais e prazos de cada entrega.', 'Revise a primeira peça junto com quem vai distribuí-la.', 'Mantenha um inventário de arquivos por versão.', 'O inventário facilitou a revisão dos materiais nos diferentes canais.']],
  ['vaga-no-estudio', 'Uma vaga na produção do estúdio', 'Fluxo', 1, 'Estúdio Maré', 'Conheça a rotina de produção e como a equipe divide as tarefas.',
    ['Leia a descrição das responsabilidades e organize perguntas.', 'Conheça as pessoas que colaboram com a produção.', 'Confira exemplos de cronogramas e listas de entregas.', 'A função alterna planejamento, acompanhamento e revisão.']],
  ['escrita-de-marca', 'Guia de escrita para uma marca', 'Marca', 0, 'Identidade Maré', 'Dicas para alinhar tom de voz, nomes e referências de cor na documentação da marca.',
    ['Reúna exemplos de comunicação do projeto.', 'Combine os termos que precisam ser usados com consistência.', 'Prepare pares de exemplos para orientar a revisão.', 'Revise o texto no contexto em que ele será lido.']],
  ['equipe-em-campo', 'O que aprendemos com a equipe em campo', 'Cliente', 1, 'Campanha Aurora', 'Decisões que saíram das conversas com clientes e viraram mudanças de fluxo.',
    ['Convide pessoas que conhecem etapas diferentes do trabalho.', 'Registre as dúvidas sem interromper o fluxo de quem está executando.', 'Organize os registros por tarefa e necessidade.', 'Verifique as mudanças com a mesma equipe antes de adotá-las.']],
];
const sections = [['preparacao', 'Preparação'], ['primeiro-dia', 'Primeiro dia'], ['materiais', 'Materiais'], ['aprendizados', 'Aprendizados']];
const href = id => articleRoute + '?artigo=' + id;
const link = (id, label) => `<a class="d-inline-block py-1" href="${href(id)}" data-blog-download="pagina-de-artigo">${label}</a>`;
const cover = '<img class="img-fluid rounded mb-3" src="/assets/workspace-courtyard.webp" alt="Pátio do estúdio com mesas e vegetação" width="1200" height="675">';
const bookmark = (id, title) => action('Salvar para depois', 'save', id, `aria-pressed="false" aria-label="Salvar para depois: ${title}"`);

const listingExamples = [
  listing('G1/destaque', 'Publicação editorial em destaque', 'Leia o guia que abre a edição do estúdio.', 'capa-e-conteudo-introdutorio',
    cover + `<div data-blog-card data-topic="Estúdio"><h3 class="h5">${link(posts[0][0], posts[0][1])}</h3><p>${posts[0][5]}</p></div>`, 'full'),
  listing('G12/etiquetas', 'Assuntos dos artigos', 'Escolha um assunto para filtrar as publicações da edição.',
    'producao estudio processo cliente campanha cor fluxo web marca', `<div data-blog-filter>
    ${buttons(...['Todos', ...tags].map((tag, index) => action(tag, 'topic', tag, `aria-pressed="${index === 0}"`)))}${status('topics')}</div>`, 'full'),
  ...posts.slice(1).map(([id, title, topic, author, , summary], index) => listing('G' + (index + 2) + '/artigo-' + (index + 1),
    title, summary, 'resumo-e-salvar-para-depois', `<div data-blog-card data-topic="${topic}${topic === 'Marca' ? '|Cor' : ''}">
      <p>${authors[author][0]} · ${topic}</p>${buttons(link(id, 'Ler artigo: ' + title), bookmark(id, title))}${status('bookmark')}</div>`)),
  listing('G9/populares', 'Publicações mais lidas', 'Ranking demonstrativo do mês.',
    'ranking-mensal', '<ol>' + [posts[0], posts[3], posts[6]].map((post, index) =>
      `<li>${link(post[0], post[1])} · ${[482, 390, 316][index]} leituras</li>`).join('') + '</ol>'),
  listing('G10/autores', 'Autores do portal', 'Conheça as pessoas e a quantidade de textos de cada uma nesta edição.',
    'identidade-funcao-e-contagem-por-autor', table('Autores da edição', ['Pessoa', 'Função', 'Artigos'],
      authors.map(([name, role], index) => [name, role, posts.filter(post => post[3] === index).length]))),
  listing('G11/edicao', 'Próxima edição', 'Registre interesse em receber a próxima edição fictícia.', 'solicitar-edicao-ficticia',
    buttons(action('Solicitar próxima edição fictícia', 'edition', '', 'aria-pressed="false"')) + status('edition'), 'full'),
];
function body(post) {
  return `<h3 class="h4" data-blog-title>${post[1]}</h3><p>${post[5]}</p>${sections.map(([id, title], index) =>
    `<section aria-labelledby="artigo-${id}"><h4 id="artigo-${id}" class="h5" tabindex="-1">${title}</h4><p>${post[6][index]}</p></section>`).join('')}`;
}
const articleExamples = [
  article('G1/artigo', 'Artigo com seções', 'Leia a publicação e use as ações de leitura.',
    'preparacao primeiro-dia materiais aprendizados curtir salvar copiar-link', `<article data-blog-article>
      ${cover}<div data-blog-content>${body(posts[0])}</div>
      ${posts.map(post => `<template data-blog-post="${post[0]}" data-author="${authors[post[3]][0]}" data-role="${authors[post[3]][1]}" data-project="${post[4]}">${body(post)}</template>`).join('')}
      ${stories.filter(s => !s.status).map(s => `<template data-blog-post="${s.id}" data-author="${contributors[s.author][0]}" data-role="${contributors[s.author][1]}" data-project="${s.project}">${body([s.id, s.title, topics[s.topic], s.author, s.project, s.summary, s.body])}</template>`).join('')}
      ${buttons(action('Curtir artigo', 'like', '', 'aria-pressed="false"'), bookmark(posts[0][0], posts[0][1]), action('Copiar link do artigo', 'copy'))}
      <div data-blog-copy hidden>${input('Link para copiar', 'readonly')}</div>${status('article')}</article>`, 'full'),
  article('G2/comentarios', 'Comentários do artigo', 'Leia três comentários fictícios e acrescente uma mensagem durante a sessão.',
    'tres-comentarios campo-para-escrever publicar-em-demonstracao', `<ul class="nexus-app-items" role="list" data-blog-comments>
      <li><strong>Bia Torres</strong><p class="mb-0">O roteiro ajudou a organizar a primeira revisão.</p></li>
      <li><strong>João Alves</strong><p class="mb-0">Incluí a lista de materiais no planejamento.</p></li>
      <li><strong>Iara Souza</strong><p class="mb-0">Usei as perguntas na retrospectiva.</p></li>
      </ul><form data-blog-comment-form><label class="nexus-dashboard-field"><span>Seu comentário de teste</span>
      <textarea class="form-control" name="comment" rows="3" maxlength="400" required></textarea></label>
      <button class="btn btn-primary mt-2" type="submit">Publicar comentário fictício</button></form>${status('comments')}`, 'full'),
  article('G3/sumario', 'Sumário do artigo', 'Vá direto à seção desejada.', 'navegacao-por-secoes',
    `<nav aria-label="Seções do artigo"><ul>${sections.map(([id, title]) =>
      `<li><a class="d-inline-block py-1" href="#artigo-${id}" data-blog-section>${title}</a></li>`).join('')}</ul></nav>
      <a class="d-inline-block py-1" href="${base}/lista-de-artigos" data-blog-download="lista-de-artigos">Voltar à lista de artigos</a>`),
  article('G4/autor', 'Informações do autor', 'Conheça quem escreveu o texto e siga sua atividade fictícia.', 'identidade seguir',
    '<p><strong data-blog-author>Lia Nunes</strong><br><span data-blog-role>Pesquisa e design</span></p>' +
    buttons(action('Seguir autor', 'follow', '', 'aria-pressed="false"')) + status('author')),
  article('G5/projeto', 'Projeto associado', 'Consulte o projeto mencionado na publicação.', 'identificacao-e-vinculo',
    '<p><strong data-blog-project>Estúdio Maré</strong></p><a class="d-inline-block py-1" href="/catalogo/paginas/usuarios/projetos" data-blog-download="projetos-do-perfil">Ver projetos do perfil</a>'),
  article('G6/relacionados', 'Leituras relacionadas', 'Continue por outro artigo da edição.', 'proximo-conteudo',
    '<ul>' + [posts[1], posts[3], posts[6]].map(post => `<li data-blog-related="${post[0]}">${link(post[0], post[1])}</li>`).join('') + '</ul>', 'full'),
];

const control = (label, name, attrs = '') => input(label, `name="${name}" form="article-editor" ${attrs}`);
const select = (label, name, options) => choose(label, options, `name="${name}" form="article-editor"`);
const area = (label, name, limit, rows) => `<label class="nexus-dashboard-field"><span>${label}</span>
  <textarea class="form-control" name="${name}" form="article-editor" rows="${rows}" maxlength="${limit}"></textarea></label>`;
const editorExamples = [
  editor('G1/editor', 'Editor de publicação', 'Escolha uma capa e edite o conteúdo fictício.',
    'capa categoria titulo corpo-da-publicacao', grid(control('Título do artigo', 'title', 'maxlength="100"'),
      select('Categoria do artigo', 'category', ['Selecione', ...tags, ...topics.slice(1)])) + area('Corpo da publicação', 'body', 4000, 6) +
      grid(input('Capa local do artigo', 'type="file" accept="image/png,image/jpeg,image/webp" data-blog-cover-input'),
        control('Texto alternativo da capa', 'coverAlt', 'maxlength="150"')) +
      '<img class="img-fluid rounded mt-3" data-blog-cover alt="" hidden>' + status('cover'), 'full'),
  editor('G2/publicar', 'Configuração de publicação', 'Salve um rascunho ou simule o agendamento ou a publicação.',
    'rascunho agendar publicar-ficticiamente url', grid(control('Identificador da URL', 'slug', 'maxlength="80" pattern="[a-z0-9]+(-[a-z0-9]+)*"'),
      control('Data e hora do agendamento', 'schedule', 'type="datetime-local"')) + '<p class="text-break" data-blog-url></p>' +
      `<form id="article-editor" class="nexus-record-actions" novalidate>
        ${stories.filter(s => s.status).map(s => `<template data-story-id="${s.id}" data-title="${s.title}" data-summary="${s.summary}" data-topic="${topics[s.topic]}" data-name="${contributors[s.author][0]}"></template>`).join('')}
        ${action('Salvar rascunho', 'draft')}${action('Restaurar rascunho', 'restore')}
        ${action('Agendar artigo fictício', 'schedule')}<button class="btn btn-primary" type="submit">Publicar artigo fictício</button></form>${status('publish')}`, 'full'),
  editor('G3/autoria', 'Autoria da publicação', 'Escolha a pessoa responsável e acrescente coautores.',
    'autor-principal coautores', select('Autor principal', 'author', [...authors, ...contributors].map(([name]) => name)) +
      '<fieldset class="mt-2"><legend class="h6">Coautores</legend>' + grid(...authors.map(([name]) =>
        `<label><input class="form-check-input" type="checkbox" name="coauthor" value="${name}" form="article-editor"> ${name}</label>`)) + '</fieldset>'),
  editor('G4/etiquetas', 'Etiquetas do artigo', 'Use uma sugestão de assunto ou adicione sua própria etiqueta.',
    'adicionar-etiqueta sugestoes', `<form data-blog-tag-form>${grid(input('Nova etiqueta', 'name="tag" maxlength="35" required'),
      '<div><button class="btn btn-primary" type="submit">Adicionar etiqueta</button></div>')}</form>
      ${buttons(...['Produção', 'Processo', 'Marca'].map(tag => action('Sugerir ' + tag, 'suggest-tag', tag)))}
      <ul class="nexus-account-tags mt-3" role="list" data-blog-tags hidden></ul>${status('tags')}`),
  editor('G5/projeto', 'Associação a projeto', 'Associe o artigo a um projeto do portfólio, se aplicável.',
    'nenhum projeto-existente', select('Projeto associado', 'project', ['Nenhum', 'Estúdio Maré', 'Portal Horizonte', 'Campanha Aurora'])),
  editor('G6/busca', 'Metadados de busca e compartilhamento', 'Personalize o título e a descrição da prévia.',
    'titulo-de-busca descricao-de-busca', control('Título de busca', 'searchTitle', 'maxlength="70"') +
      area('Descrição de busca', 'searchDescription', 160, 3) +
      '<p class="mt-2 mb-0"><strong data-blog-search-title></strong></p><p data-blog-search-description></p>'),
  editor('G7/prontidao', 'Checklist editorial', 'Confira os campos pendentes antes da publicação ou do agendamento.',
    'estado-de-prontidao', `<p role="status" data-blog-readiness></p><ul role="list">
      ${['Título', 'Categoria', 'Corpo', 'URL', 'Texto alternativo da capa'].map((name, index) => `<li>${name} · <strong data-blog-check="${index}">Pendente</strong></li>`).join('')}</ul>`, 'full'),
];

export const articleFamilies = [
  { id: 'lista-de-artigos', route: base + '/lista-de-artigos', title: 'Lista de artigos', description: 'Explore a edição do estúdio, filtre por assunto e salve leituras.', examples: listingExamples },
  { id: 'pagina-de-artigo', route: articleRoute, title: 'Página de artigo', description: 'Leia uma publicação fictícia, navegue nas seções e experimente comentar.', examples: articleExamples },
  { id: 'editor-de-artigo', route: base + '/editar-artigo', title: 'Editor de artigo', description: 'Prepare um texto, acompanhe sua prontidão e experimente o fluxo de publicação.', examples: editorExamples },
].map(family => ({ ...family, layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'] }));
