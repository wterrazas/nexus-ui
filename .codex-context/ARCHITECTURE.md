# Arquitetura

A [ADR 002](../docs/adr/002-release.md) descreve o empacotamento local e npm, os consumidores e o pipeline. As saídas ficam em `artifacts/<versão>`. Os hashes, as referências visuais e as medições ficam em `release/`.

A [jornada de atendimento](../docs/design/modelos-e-fluxos.md) em `/fluxos` mantém a fila e o histórico na memória da página. O build estático inclui o diretório de modelos na navegação incorporada.

## Implementação atual

- `scripts/benchmark-avava.mjs` usa Playwright para descobrir e visitar documentos públicos da edição Bootstrap por links observados. Usa contextos independentes, limita a taxa, registra medições em claro e escuro quando o controle existe e mantém checkpoint local.
- `scripts/benchmark-prototype.mjs` serve o HTML anexado em loopback, com CSP específica da inspeção. Descobre as opções pelo menu e mede as rotas em 1440×960, 768×1024 e 390×844, em claro e escuro. Registra interações representativas e resultados de acessibilidade por axe-core.
- `scripts/export-benchmark.mjs` transforma o checkpoint AVAVA em CSV e JSON para revisão. Grava observações com estado explícito e sinaliza o aceite de paridade como pendente.
- `scripts/inspect-avava-controls.js` é um envio para `playwright-cli run-code` que observa controles do shell, botões e campos após as transições.

- `scripts/inspect-avava-examples.mjs` executa a segunda passagem em três viewports e dois temas. Registra grupos, assinaturas visíveis e estados para revisão por rota.
- `scripts/inspect-avava-interactions.mjs` roda cenários especializados com asserções e exporta os resultados. `scripts/export-avava-detail.mjs` gera as evidências e cruza a matriz com a proposta de destinos.
- [catalog-navigation.json](../docs/design/catalog-navigation.json) registra a arquitetura de informação proposta. O portal deve compartilhar essa origem entre rotas, busca e breadcrumbs quando o catálogo for implementado.

## Módulos de produto

- [Catálogo](../packages/catalog/README.md) recebe o manifesto de navegação como parâmetro e fornece resolução canônica, grupos, breadcrumbs e busca local. Funciona como ES module em Node.js e navegador. O índice de exemplos valida a ligação do manifesto JSON a uma rota canônica e expõe os IDs estáveis das variantes.
- [Aparência](../packages/appearance/README.md) aplica `data-bs-theme` e `dir`, acompanha a preferência do dispositivo em automático e sincroniza as escolhas persistidas entre abas. O serviço oferece fallback em memória e pode ser inicializado sem DOM.
- `npm run test:browser` carrega os dois módulos e o manifesto em uma página estática de teste, sem build, e verifica a comunicação entre abas.
- A terceira passagem do benchmark liga [âncoras, controles e limites de exemplos](../docs/benchmark/gap-review.md) ao plano do catálogo. Os candidatos estruturais alimentam a [revisão semântica](../docs/benchmark/example-counting.md). O compilador gera o manifesto e a matriz por variante, preservando contagens em aberto até a revisão dos grupos da rota.

## Limites e requisitos de arquitetura do produto

Bootstrap estável, HTML semântico, CSS/tokens e módulos JS formam o núcleo requerido. Separe tokens, Bootstrap customizado, componentes e distribuições do portal e dos consumidores. O portal importa a distribuição pública. A geração de contratos e documentação deve partir de fontes compartilhadas. O empacotamento final, os exemplos, os adaptadores, as skills corporativas e a CLI de auditoria seguem pendentes.

O [registro oficial npm](https://registry.npmjs.org/bootstrap/latest) retornou Bootstrap 5.3.9 sob licença MIT durante o levantamento. Confirme novamente no início da implementação do núcleo, fixe a versão instalada e registre a referência oficial em ADR. Limites de bundle, tecnologia de geração de tokens, motor do portal e dependências de componentes especializados dependem do diagnóstico e dos aceites registrados no [briefing de trabalho](../docs/project-brief.md).

## Proposta navegável

`apps/design-proposal/` contém o shell HTML, a camada visual e as amostras em módulos JavaScript. O servidor `scripts/serve-design-proposal.mjs` expõe os ativos, os dados do inventário e as duas APIs por caminhos explícitos. A prévia usa CSS Bootstrap 5.3.9 local em LTR e RTL. A navegação por caminho permite abrir rotas diretamente. As preferências usam o módulo de aparência. A rota de inventário carrega o manifesto de exemplos sob demanda.

## Alertas, diálogos e abas

A [fonte versionada](../packages/tokens/source.json) gera CSS e JSON dos dois temas. A [ADR 001](../docs/adr/001-tokens-e-contratos.md) descreve a validação dos tokens e dos contratos. `packages/feedback/` exporta o CSS e `mountFeedback` sem dependência de framework. `apps/design-proposal/component-examples.js` fornece marcação e referências às variantes implementadas. O portal e o download usam a mesma fonte. O download inclui o CSS Bootstrap, os tokens, o CSS dos componentes e o módulo JavaScript no mesmo HTML. A compilação valida os vínculos antes de registrá-los no inventário.

O módulo também controla resumo acessível de erros, confirmação de diálogos contextuais e contagens de filtros com controles nativos. A [especificação técnica](../docs/ESPECIFICACAO-TECNICA.md) documenta as convenções públicas de marcação e consumo.

## Painéis expansíveis, etiquetas e avisos

`packages/patterns/` fornece marcação nativa aprimorada, estilos e `mountPatterns`. `apps/design-proposal/pattern-examples.js` define as demos e os vínculos ao inventário. O portal e o HTML autônomo executam o mesmo módulo. O download seleciona o CSS e o JavaScript da família. [Contratos](../docs/design/paineis-etiquetas-e-avisos.md)

## Menus, painéis e paginação

`packages/navigation/` exporta CSS e `mountNavigation`, com ciclo de vida explícito. As demos em `apps/design-proposal/navigation-examples.js` ligam o inventário à marcação consumida pelo portal e pelos HTMLs autônomos. [Contratos](../docs/design/menus-paineis-e-paginacao.md)

## Barras, listas e carregamento

As amostras em `apps/design-proposal/workspace-examples.js` usam navegação, feedback e o novo módulo `packages/loading/`. Os downloads incorporam os módulos da família e a imagem gerada da demonstração de navegação sobre mídia. [Contratos](../docs/design/barra-listas-e-carregamento.md)

## Carrossel, rodapé e progresso

As amostras em `apps/design-proposal/presentation-examples.js` usam `packages/presentation/` e os módulos de navegação e carregamento do rodapé. A paginação aceita um seletor opcional de tamanho. Os downloads incluem a mesma marcação e os mesmos módulos da prévia. [Contratos](../docs/design/carrossel-rodape-e-progresso.md)

## Botões, dicas contextuais e tipografia

As amostras em `apps/design-proposal/interface-examples.js` usam `packages/interface/` e reaproveitam os módulos de navegação e carregamento. Os balões nativos ficam na camada superior do navegador. O HTML autônomo de tipografia incorpora Urbanist Variable. [Contratos](../docs/design/botoes-dicas-e-tipografia.md)

## Avatares, bloqueio contextual e arrastar e soltar

As amostras em `apps/design-proposal/interaction-examples.js` usam `packages/interactions/` e o módulo de dicas para o contador de avatares. A distribuição HTML incorpora os retratos, os estilos e os módulos. [Contratos](../docs/design/avatares-bloqueio-e-movimento.md)

## Mídia, rolagem e avaliações

As amostras em `apps/design-proposal/widget-examples.js` usam `packages/widgets/`. Os arquivos HTML incluem o WebM demonstrativo na rota de reprodução de mídia e a fotografia de avaliação na rota correspondente. [Contratos](../docs/design/midia-rolagem-e-avaliacoes.md)

## Confirmações, separadores, linha do tempo e andamento

`packages/sequences/` exporta CSS compartilhado e `mountSequences(root)` para avisos baseados em diálogo nativo. As demos em `apps/design-proposal/sequence-examples.js` alimentam o portal e o download HTML. `/andamento` lê os manifestos de navegação e exemplos e os marcos versionados de cada etapa. `scripts/build-sites.mjs` empacota o mesmo portal, ativos locais e downloads por tema e direção para o Sites. [Contratos](../docs/design/confirmacoes-separadores-linha-do-tempo.md)

## Linha do tempo em tela cheia, orientação e árvore

O módulo `packages/sequences/` controla a tela cheia via diálogo nativo, a filtragem e busca de eventos, os passos do tour e os comportamentos da árvore. As demonstrações em `apps/design-proposal/guided-examples.js` fornecem a marcação ao portal e aos downloads. O painel seleciona as fontes do lote atual e resolve os nomes das rotas pelos manifestos. [Contratos](../docs/design/linha-do-tempo-ampla-orientacao-e-arvore.md)

## Utilitários de interação e galerias

`packages/utilities/` fornece as interações de cópia, contagem, horário relativo, expansão de texto, formatação e pesquisa de ícones. O catálogo mantém os identificadores Phosphor por categoria em `apps/design-proposal/icon-groups.js`. O portal carrega o CSS e WOFF2 da dependência oficial com o aviso MIT. Os downloads incorporam somente os pesos usados na família. [Contratos](../docs/design/utilitarios-e-icones-phosphor.md)

## Font Awesome, entradas e seletores

`packages/forms/` fornece os comportamentos locais de senha, aplicação de código, filtros de opções, canais e seletores dependentes. A rota Campos de entrada combina a composição do protótipo com os exemplos vinculados. O compilador inclui os vínculos da mesma família usada pelo portal e pelo download. A galeria Font Awesome reutiliza os controles de busca e cópia de utilitários e carrega fontes da biblioteca oficial. [Contratos](../docs/design/font-awesome-campos-e-seletores.md)

## Opções de formulário e editores

`packages/forms/` sincroniza caixas de seleção gerais com os controles habilitados e oferece estilos para opções nativas em cartões. `packages/editors/` inicializa os exemplos de texto formatado e preserva o intervalo selecionado durante as ações da barra. A entrada por colagem usa texto simples e o formulário valida o protocolo dos links. As mesmas fontes abastecem o portal e os HTMLs autônomos. [Contratos](../docs/design/opcoes-e-editores.md)

## Alternadores, recursos auxiliares e datas

`packages/field-extras/` implementa opções dependentes, confirmação modal e controles auxiliares com dados locais. As datas usam campos nativos e um calendário incorporado com dia civil estável. O painel, o catálogo e os HTMLs autônomos são empacotados na mesma revisão. [Contratos](../docs/design/alternadores-auxiliares-datas.md)

## Intervalos, anexos e formulário vertical

`packages/form-workflows/` sincroniza sliders e campos, mantém anexos de demonstração com prévias locais e usa formulários nativos e diálogo modal nos exemplos verticais. A página de andamento e as três rotas usam os manifestos da mesma revisão. [Contratos](../docs/design/intervalos-anexos-formulario-vertical.md)

## Formulário horizontal, ações fixas e etapas

`packages/form-workflows/` também controla linhas repetíveis, resumo vinculado e navegação por etapas. O assistente valida apenas os controles habilitados, preserva valores quando volta e restaura o foco ao concluir um diálogo. [Contratos](../docs/design/layout-horizontal-acoes-etapas.md)

## Etapas com ícones, etapas verticais e validação

`packages/form-workflows/` compartilha a navegação e a validação dos assistentes e implementa as regras e os estados de formulário. O catálogo de validação preserva a demonstração anterior e acrescenta os quatro exemplos do inventário. [Contratos](../docs/design/etapas-icones-verticais-validacao.md)

## Tabelas e filtros

`apps/design-proposal/table-examples.js` declara as amostras e `packages/widgets/` monta as tabelas interativas sobre o HTML semântico. O mesmo código funciona no catálogo e nos exemplos offline. A tabela de solicitações mantém o fluxo próprio de exportação CSV. [Contratos](../docs/design/tabelas-e-filtros.md)

## Agrupamento, edição e exportação em tabelas

`packages/widgets/` usa os mesmos registros da tabela para renderizar grupos, aplicar alterações locais e gerar cópias, arquivos e a vista de impressão. A edição usa valores inteiros em centavos para o subtotal. Os formatos de saída usam todas as linhas que atendem à busca, na ordenação ativa, e somente as colunas visíveis. [Contratos](../docs/design/agrupamento-edicao-exportacao.md)

## Gráficos de linhas, barras e setores

O catálogo renderiza os gráficos a partir dos mesmos dados usados nas tabelas e nas legendas. As linhas e colunas usam SVG, as barras horizontais e os setores usam CSS e os controles de modo e período usam radios nativos. Os exemplos HTML contêm dados e estilos locais e podem ser usados offline. [Contratos](../docs/design/graficos-linhas-barras-setores.md)

## Radar, gráficos combinados e minigráficos

As amostras em SVG reutilizam a paleta, as tabelas e os seletores da família anterior. O radar usa uma escala comum, os combinados mapeiam cada série ao eixo e à unidade correspondentes e os minigráficos comparam séries dentro da mesma célula. Os downloads incluem os dados e permitem consulta offline. [Contratos](../docs/design/radar-combinados-minigraficos.md)

## Mapas interativos

O módulo de widgets recebe marcadores como botões HTML e mantém seleção e filtro sincronizados com a lista. Os exemplos usam SVG esquemático incorporado ao HTML e coordenadas relativas à ilustração. O zoom das unidades tem limites explícitos e a vista pode rolar dentro do cartão em telas estreitas. [Contratos](../docs/design/mapas-interativos.md)

## Painéis de Visão geral, operação e projetos

Os exemplos reutilizam os gráficos, tabelas e mapas do catálogo. O módulo de widgets controla painéis por período, filtros de tabela, seleção, notas e ações locais. A Visão geral preserva a demonstração existente e acrescenta exemplos com âncoras de inventário. O download HTML inclui o lote de exemplos e os convites de calendário são gerados no navegador. [Contratos](../docs/design/paineis-visao-operacao-projetos.md)

## Indicadores, categorias e cadastro de produto

O lote reutiliza as tabelas, os gráficos e os seletores dos painéis. O cadastro de produto associa controles de cartões separados a um formulário HTML e atualiza a prévia com texto seguro. Mídias têm URLs locais descartadas ao substituir arquivos ou desmontar a amostra. Os fluxos de edição usam dados locais à demonstração. [Contratos](../docs/design/indicadores-categorias-novo-produto.md)

## Lista e grades de produtos e projetos

O catálogo usa os mesmos dados iniciais nas duas apresentações de produtos. Um controlador de widgets aplica busca, filtros, ordenação, paginação e ações locais a linhas ou cartões. O quadro de projetos alterna o layout sem recriar os registros ou perder os filtros. [Contratos](../docs/design/listas-grades-produtos-projetos.md)

## Transações, detalhe e vendedores

As tabelas fiscais demonstrativas usam o controlador de registros para filtrar, ordenar, paginar e abrir detalhes. A exportação produz CSV dos registros que correspondem aos filtros, e o arquivo de fatura é criado localmente. O estado de reembolso exige confirmação e as decisões de inscrições são mantidas na memória da demonstração. [Contratos](../docs/design/transacoes-detalhe-vendedores.md)

## Detalhe do vendedor, avaliações e correio

O controlador de registros combina filtros de situação e nota e mantém a seleção de avaliações ao trocar de página. As três áreas do Correio compartilham um estado local de pasta, leitura e conversa ativa. Os anexos são gerados no navegador e os formulários de resposta operam com dados fictícios. [Contratos](../docs/design/detalhe-vendedor-avaliacoes-correio.md)

## Gerenciador de arquivos, ponto de venda e conversas

Os widgets de aplicação compartilham estado entre os cartões da mesma rota. Arquivos, versões e anexos ficam na sessão. O carrinho usa centavos inteiros para calcular quantidade, desconto e total. As vendas em espera preservam os dados do atendimento, e as conversas mantêm seus próprios anexos e respostas. [Contratos](../docs/design/arquivos-ponto-de-venda-conversas.md)

## Publicações, agenda e consulta de registros

A agenda e o cronograma editorial usam datas UTC para manter a mesma sequência nos downloads. Os filtros da agenda alimentam calendário e próximos eventos. O controlador de registros reutiliza paginação, busca, filtros, seleção por página e restauração de foco. [Contratos](../docs/design/publicacoes-agenda-consulta.md)

## Cadastro, lista e conta de usuário

Os cartões do cadastro compartilham um formulário HTML e um estado em memória com contatos, etiquetas e o último instantâneo salvo. Os controles da conta atualizam a prévia e usam diálogo nativo para confirmar ações fictícias. O controlador de registros permite configurar o tamanho da página do diretório. [Contratos](../docs/design/cadastro-lista-conta.md)

As telas de configurações do usuário compartilham o controlador do módulo de widgets e usam controles HTML nativos. As ações de segurança, faturamento e notificações atualizam estado local. A mesma implementação roda no catálogo e nos downloads. [Contratos](../docs/design/seguranca-planos-notificacoes.md)

O módulo de widgets mantém o estado das integrações e as ações de equipe em memória. Os controles de busca e categoria atualizam as listas pelo mesmo filtro. O histórico de integrações e a participação nas equipes refletem as ações da sessão. [Contratos](../docs/design/conexoes-perfil-equipes.md)

As páginas de projetos e contatos do perfil reutilizam a estrutura de cartões para filtrar e ordenar a coleção. Minha conta mantém a edição, a prévia de mídia, os campos e as competências em memória e exporta os dados textuais em JSON. [Contratos](../docs/design/projetos-conexoes-minha-conta.md)

As configurações pessoais usam o controlador de configurações do módulo de widgets. A cobrança reutiliza o estado local de planos e faturas. A segurança e as notificações mantêm controles fictícios em memória, e a amostra sonora é sintetizada pelo navegador. [Contratos](../docs/design/seguranca-cobranca-preferencias-da-conta.md)

O controlador de conexões mantém histórico e conteúdo de sincronização por aplicativo fictício. Os assistentes compartilham navegação, validação e foco. O módulo de widgets consome o evento de conclusão e mantém o perfil em prévia local ou limpa as credenciais de teste, conforme o fluxo. [Contratos](../docs/design/conexoes-editar-perfil-alterar-senha.md)

As páginas editoriais são geradas a partir de uma coleção fictícia. O catálogo e os downloads compartilham filtros, sumário, leitura selecionada por URL e interação local. O editor atualiza a prévia e o checklist a partir dos controles do formulário. [Contratos](../docs/design/lista-pagina-editor-de-artigos.md)

As páginas de estados de serviço usam o módulo de widgets para recuperação, progresso de manutenção e formulários simulados. O catálogo e os downloads compartilham mensagens, links relativos e comportamento local. [Contratos](../docs/design/erro-manutencao-em-breve.md)

O módulo de widgets monta as solicitações de acesso, a busca e a expansão das respostas de ajuda e o cálculo local de preços. A mídia usa o reprodutor existente. A comparação mantém os valores e o período de teste apenas na demonstração. [Contratos](../docs/design/acesso-faq-planos.md)

As telas de faturas compartilham dados fictícios por sessão. Os links usam um identificador estável para a lista, a prévia e a edição. O módulo de widgets faz o cálculo dos itens, descontos, tributo e saldo em centavos e mantém um histórico local. [Contratos](../docs/design/lista-previa-edicao-faturas.md)

A criação de faturas reaproveita os campos e os cálculos da edição e importa origens fictícias. As telas de autenticação de exemplo reaproveitam carrossel e assistente, com simulações locais de formulário e provedor. [Contratos](../docs/design/nova-fatura-e-autenticacao.md)

O módulo de widgets monta a verificação, a redefinição e a recuperação a partir de formulários locais. O temporizador de reenvio termina com a desmontagem da página. O catálogo e os HTMLs baixáveis compartilham o comportamento e os destinos de navegação. [Contratos](../docs/design/verificacao-e-recuperacao-de-senha.md)

O módulo de widgets monta os métodos fictícios de verificação e calcula os resumos de pedido e anúncio. Os dois assistentes reutilizam a navegação, a validação e o evento de conclusão de `form-workflows`. [Contratos](../docs/design/duas-etapas-pedido-imovel.md)

A negociação reutiliza o assistente de etapas e o vínculo de campos da compra e do anúncio. Os diálogos usam o elemento nativo `dialog`, o carrossel e o assistente do catálogo. Os painéis básicos compartilham ações, avatares e estados locais dos módulos de widgets e interações. [Contratos](../docs/design/negociacao-dialogos-paineis.md)

Os painéis finais reutilizam cartões, seletores, tabelas, gráficos e controles de vídeo. O módulo de widgets executa comandos fictícios, atualiza os estados de cada painel e recalcula os cenários da projeção. [Contratos](../docs/design/paineis-avancados-estatisticos-analiticos-acoes.md)
