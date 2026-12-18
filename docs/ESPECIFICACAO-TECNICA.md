# Especificação técnica — Nexus UI Design System

| Campo | Valor |
| --- | --- |
| Versão do documento | 1.124 |
| Data | 16 de dezembro de 2026 |
| Base inspecionada | `a77949e` e a distribuição 0.2.0 |
| Requisitos | [PRD e critérios de aceite](PRD.md#requisitos-e-critérios-de-aceite) |
| Evidências e retomada | [Estado atual](../.codex-context/STATUS.md) · [Arquitetura de trabalho](../.codex-context/ARCHITECTURE.md) · [Roadmap](../.codex-context/ROADMAP.md) |

## Acesso restrito

AV-M055 usa quatro componentes no renderizador de aplicações e incorpora crew.webp na exportação HTML. Cada conta mantém seu pedido em memória enquanto a página está aberta. O diagnóstico reúne código, identificador local, e-mail fictício e horário UTC. A cópia oferece seleção manual quando a API da área de transferência falha.

## Em breve

AV-M054 usa oito componentes no renderizador de aplicações. O lançamento demonstrativo está previsto para 5 de janeiro de 2027 às 13h de Brasília. O relógio usa a diferença entre a data do lançamento e o instante atual. A imagem portal-door.webp é incorporada ao HTML exportado. Os dados dos formulários ficam na página.

## Manutenção programada

AV-M053 usa uma janela local de uma hora já iniciada. O tempo decorrido determina contador, progresso, comunicados e reabertura. Os sete componentes usam o renderizador de aplicações e a fotografia lenses.webp incorporada na exportação HTML.

## Página de erro

AV-M052 compartilha os destinos de service-state-examples.js entre a página e os exemplos. A busca ignora acentos. O diagnóstico inclui identificador local e data UTC, com seleção manual se a área de transferência estiver indisponível. A rota de demonstração preserva o tratamento global de URLs desconhecidas.

## Escrever publicação

AV-M051 usa storyEditor() e journal.js na rota /catalogo/paginas/area-pessoal/editar-artigo. Os sete componentes usam o identificador artigo para abrir itens da lista. O editor aceita colagem como texto simples, preserva um conjunto limitado de elementos de formatação e decodifica imagens locais de até 2 MB. A cópia do rascunho permanece em memória até sair da página. A simulação de agendamento exige uma data futura.

## Lista de artigos

AV-M049 usa journal() e os dados de journal.js em /catalogo/paginas/area-pessoal/lista-de-artigos. A leitura e o editor reconhecem o identificador artigo. A lista compartilha favoritos com a leitura via sessionStorage e mantém estado em memória quando indisponível. Os HTMLs exportados incorporam as imagens editoriais originais journal-top e journal-grid.

## Alterar senha

AV-M048 usa personalSecurity() em /catalogo/paginas/area-pessoal/alterar-senha. Os três componentes reutilizam o medidor da área de segurança. A geração usa crypto.getRandomValues e a validação reconhece letras Unicode. O valor atual é demo-atual. O formulário intercepta a submissão e limpa os campos ao concluir ou cancelar. As ações de sessão e e-mail são simulações locais.

## Atualizar perfil

AV-M047 usa updateProfile() em /catalogo/paginas/area-pessoal/editar-perfil. O formulário e a prévia compartilham um rascunho em memória enquanto a página permanece aberta. Imagens PNG, JPEG e WebP de até 2 MB são decodificadas localmente. A conclusão valida identificação, dias e intervalo de trabalho.

## Conexões pessoais

AV-M046 usa connectionsPanel() na rota /catalogo/paginas/area-pessoal/conexoes. Os oito componentes compartilham estado em memória. Os controles de entrada e tokens reutilizam a estrutura de AV-M036. As alterações atualizam o histórico local, sem autenticação externa nem geração de credenciais reais.

## Notificações pessoais

AV-M045 usa personalNotifications() em /catalogo/paginas/area-pessoal/notificacoes. A matriz combina quatro canais com regras por evento. A prévia considera canais disponíveis, pausa e silenciamentos. O protótipo conserva preferências em memória, reproduz sons via Web Audio e simula testes sem solicitar permissões ou enviar mensagens externas.

## Cobrança e planos pessoais

AV-M044 em `/catalogo/paginas/area-pessoal/planos` usa nove componentes e compartilha a navegação de Olivia. O ciclo anual aplica desconto de 20%. A comparação não altera a assinatura até a confirmação. O CSV respeita o filtro e o PDF é gerado localmente. Pagamentos, suporte e cancelamento são simulações.

## Segurança da conta pessoal

AV-M043 em `/catalogo/paginas/area-pessoal/seguranca` compartilha a navegação de Minha conta. Oito componentes usam dados locais. A senha de teste é `demo-atual`. A atualização limpa os campos. A simulação preserva o dispositivo atual e não envia credenciais ou e-mails.

## Minha conta

AV-M042 em `/catalogo/paginas/area-pessoal/conta` usa dez componentes. O estado salvo e a edição ficam na memória da página. A prévia aceita JPEG, PNG e WebP até 2 MB. O JSON local exclui imagens. O tema altera a prévia, sem modificar o catálogo.

## Conexões do perfil

AV-M040 em `/catalogo/paginas/usuarios/conexoes-do-perfil` reutiliza o cabeçalho do perfil. Os 14 componentes incluem nove cartões e uma rede complementar. A busca normaliza acentos. Conexões, mensagens e ações de seguir são simulações locais.

## Projetos do usuário

AV-M039 em `/catalogo/paginas/usuarios/projetos` compartilha o cabeçalho de Perfil. Onze componentes exibem dados de demonstração. Os totais por cliente e os contadores usam os sete registros originais, independentemente dos filtros.

## Equipes do usuário

AV-M038 em `/catalogo/paginas/usuarios/equipes` compartilha o cabeçalho de Perfil. Sete componentes utilizam dados locais. A entrada e a saída de equipes atualizam os totais, os cartões, a agenda e as sugestões em memória.

## Perfil do usuário

AV-M037 em `/catalogo/paginas/usuarios/perfil` reúne dez componentes. O perfil reutiliza dados da conta e imagens locais. Seguir e filtrar atividades usam estado em memória. Os atalhos levam às páginas de equipes, projetos e conexões.

## Conexões do usuário

AV-M036 em `/catalogo/paginas/usuarios/conexoes` usa oito componentes. connectionsPanel mantém em memória contas, aplicativos, histórico e identificadores fictícios mascarados. O resumo acompanha a lista e indica o acesso expirado do Dropbox. Não há autenticação externa nem emissão de credenciais.

## Notificações do usuário

AV-M035 em `/catalogo/paginas/usuarios/notificacoes` usa oito componentes. notificationsPanel mantém preferências em memória, estima o volume semanal por canal e recupera a posição da matriz após mudanças. Em telas estreitas os canais ficam abaixo de cada evento.

## Cobrança e planos do usuário

AV-M034 em `/catalogo/paginas/usuarios/planos` usa nove componentes e o cabeçalho de Conta. billingPanel mantém dados em memória, aplica desconto anual de 20% e impede reduzir licenças abaixo do uso. Os cartões são fictícios e os demonstrativos PDF são gerados no navegador.

## Segurança do usuário

AV-M033 em `/catalogo/paginas/usuarios/seguranca` compartilha o cabeçalho e a navegação de Conta. O painel mantém regras e sessões em memória, usa endereços IP reservados para documentação e calcula a pontuação a partir de quatro verificações. Nenhuma credencial é gerada ou enviada.

## Conta do usuário

AV-M032 em `/catalogo/paginas/usuarios/conta` possui sete componentes. A função account mantém edição e cópia salva em memória, sem alterar permissões reais. A identidade de Alex na tabela abre a conta. O menu de ações mantém a edição rápida.

## Lista de usuários

AV-M031 em `/catalogo/paginas/usuarios/lista` usa quatro indicadores e uma tabela. As listas de clientes e usuários compartilham recordTable, recordPage e recordCSV. Os dados ficam em memória. O limite de 15 licenças se aplica à equipe e inclui convites pendentes.

## Formulário de cadastro

AV-M029 em `/catalogo/paginas/cadastros/formulario` reúne nove componentes. A função `registration()` mantém em memória o registro, o rascunho e o histórico. A prévia usa o logotipo PNG ou SVG ou as iniciais do cliente. Não há gravação na Lista de dados.

## Lista de dados

AV-M028 usa o componente clientes de apps.js na rota /catalogo/paginas/cadastros/lista. O portal exporta o exemplo interativo por studio-docs.js. As alterações e a seleção entre páginas permanecem em memória. A tabela usa rolagem interna e o CSV usa UTF-8 com separador de ponto e vírgula.

## Calendário

AV-M025 preserva os componentes filtros e calendário na rota de Agenda. A grade mensal usa seis semanas iniciadas na segunda-feira e continua eventos de vários dias na semana seguinte. A exportação usa horários locais e fim exclusivo para dias inteiros. O estado e a disponibilidade são demonstrativos.

## Publicações

AV-M024 preserva sete componentes exportáveis. A linha do tempo usa datas relativas à abertura da página. Os indicadores refletem o estado em memória. A capa original post-parka.webp e as miniaturas locais são incorporadas ao HTML exportado. Não há envio a redes sociais.

## Conversas

AV-M023 preserva os componentes conversas e mensagens na exportação. Até 850 px úteis a navegação fica acima do histórico. Rascunho, anexo pendente, mensagem fixada e contagem de não lidas pertencem à conversa e ficam em memória. Chamadas e envio são simulados.

## Ponto de venda

AV-M022 mantém catálogo e venda exportáveis com as imagens locais incorporadas. Até 1.020 px úteis os dois painéis ficam empilhados. O registro do turno soma a parcela em dinheiro das vendas divididas e exclui reembolsos. O estado é local e não há integração financeira.

## Gerenciador de arquivos

AV-M021 mantém os componentes locais, lista e detalhes exportáveis. A lista e o painel de detalhes rolam independentemente. Até 1.000 px úteis os painéis são empilhados. Os arquivos enviados ficam na memória da página. Compartilhamento e versões são demonstrativos.

## Correio

AV-M020 preserva os componentes pastas, entrada e leitura na exportação. A lista e o histórico têm rolagem própria. Até 960 px úteis os painéis ficam empilhados. Mensagens, rascunhos e arquivos permanecem na memória da demonstração, sem conexão a um servidor de e-mail.

## Avaliações de clientes

AV-M018 mantém 11 cartões exportáveis. O gráfico representa 12 semanas com meta de 4,50. Os filtros usam a mesma coleção da fila de moderação. A lista cresce de seis em seis. As ações permanecem na sessão do navegador. Fotos e retratos locais são incorporados aos exemplos HTML. Os indicadores históricos e a distribuição de notas representam amostras agregadas distintas dos 18 registros interativos.

## Detalhe do vendedor

AV-M017 preserva 14 cartões exportáveis. A rota sem parâmetro usa o destaque mensal da Nordic Thread de €44,6 mil e 603 pedidos. Com id, os indicadores vêm da linha de AV-M016. As imagens da grade são incorporadas aos exemplos HTML. Os arquivos JPEG, PNG ou WebP de até 2 MB arrastados para o catálogo criam rascunhos locais. Estoque e visibilidade atualizam contadores e valor dos itens publicados.

## Lista de vendedores

AV-M016 mantém sete cartões exportáveis. As séries acumuladas comparam dois períodos. A tabela pagina 24 lojas em grupos de oito, preservando a identidade de cada perfil durante a ordenação. A migração de sessão reaproveita estado, notas, estoque e repasses por nome das lojas correspondentes. As ações permanecem locais.

## Detalhe da transação

AV-M015 mantém oito cartões exportáveis. A abertura direta usa o pagamento de demonstração de €330. O parâmetro id seleciona o registro da lista. O retorno aos pagamentos do cliente utiliza o filtro cliente em AV-M014. A demonstração calcula IVA, taxas e repasse e registra notas e reembolsos na sessão. A fatura é um arquivo de texto. Os envios não acessam serviços externos.

## Lista de transações

AV-M014 preserva sete cartões exportáveis. Os períodos usam recortes de 90 valores diários por série. A tabela usa 36 transações de demonstração, moeda em euros e paginação compartilhada com produtos. A ordenação preserva o índice original para abrir o detalhe. O redimensionamento dos gráficos acompanha a largura do contêiner e é cancelado ao desmontar.

## Grade de projetos

AV-M013 usa projectsPage em shop.js, com cinco cartões e nove projetos por página. Filtros afetam apenas o quadro. O resumo, as entregas e os totais por tipo derivam da sessão de demonstração. A disponibilidade usa horas semanais de exemplo. studio-docs.js incorpora project-covers.webp nas exportações. check-shop cobre paginação, modos de exibição, filtros, conclusão e criação.

## Grade de produtos

AV-M012 mantém seis cartões de catalogue em shop.js. O destaque fica na sessão. A prévia rápida usa os dados de estoque por tamanho da demonstração ou soma as cores de cada variante editada. As imagens locais de grade, categorias e tênis são incorporadas por studio-docs.js. O roteiro check-shop verifica destaque, carregamento, filtros, seleção e navegação entre prévias.

## Lista de produtos

AV-M011 usa catalogue em shop.js e seis cartões independentes. A lista e a grade compartilham os 18 registros iniciais e as edições da sessão. A margem média considera os produtos ativos. A exportação independente da lista incorpora categories.webp. check-shop cobre ordenação, paginação, seleção em lote, visibilidade de colunas, prévia e download.

## Adicionar produto

AV-M010 mantém dez cartões de storefront em shop.js. A galeria usa sneakers.webp com nove vistas e aceita arquivos locais. O exportador em studio-docs.js incorpora as imagens de demonstração. A margem divide o lucro pela receita sem IVA. O estoque total soma as variantes. O agendamento guarda a data na sessão de demonstração, sem serviço de publicação externa.

## Categorias

AV-M009 usa storefront e nove seções em shop.js. A árvore, os cartões, o mapa de áreas e as pendências usam db.cats na sessão. A exportação em studio-docs.js incorpora categories.webp para uso independente. O teste check-shop cobre pontuação, expansão, filtros, publicação, gráfico e reposição.

## Entrada do sistema

O roteador de proposal.js resolve / e /index.html como routes.dashboard antes da montagem do menu e da página. A entrada usa o mesmo renderizador AV-M004 sem redirecionamento. O teste check-menu verifica título, seleção e os 12 cartões.

## Visão geral 4

AV-M007 usa o renderizador serializável de studio.js e estilos de studio.css. A duração e o número de linhas do cronograma controlam a posição do marcador de hoje. Arrastar um cartão ou mudar seu seletor altera a etapa e atualiza o contador. S42 permanece inalterada ao solicitar reequilíbrio. O gráfico mensal usa 910 horas e o semanal 216 horas. A barra de rentabilidade usa o maior valor entre orçamento e previsão como escala. O teste check-studio cobre as interações e a exportação isolada.

## Visão geral 3

AV-M006 usa o renderizador de studio.js e os estilos de studio.css. O mapa local world.svg usa dados públicos Natural Earth 1:110m em projeção Robinson, com 13 áreas interativas e 14 países acessíveis pelos marcadores, incluindo Singapura. A mesma imagem é incorporada ao HTML exportado. O horário do estúdio usa Europe/Berlin e as reuniões de demonstração usam outubro de 2026. O diretório ordena antes de paginar e conserva a seleção de clientes. As ações não enviam mensagens externas.

## Visão geral 2

O painel AV-M005 usa o renderizador serializável de studio.js, com estilos delimitados pelo atributo data-view de valor 2. As séries do comparativo usam a API toggleSeries do ApexCharts. As regiões compartilham a seleção durante a ordenação. Os dados são demonstrativos e as mudanças ficam na instância. O teste check-studio cobre períodos, filtros, atribuição, previsão, séries e exportação isolada.

## Visão geral 1 e reutilização em todo o catálogo

O arquivo `/governance/v1/reuse.json` relaciona 132 rotas a 943 identificadores `data-nexus-component`. São 937 exemplos vinculados e seis exemplos locais de tabelas e entradas. O cabeçalho e a navegação usam `shell/topbar` e `shell/sidebar`. Em 20 rotas, `exportComponent(key)` de `studio-docs.js` exporta o estado inicial da demonstração, sem serializar os dados digitados pelo usuário. As demais famílias têm modelos HTML em `/exemplos/`. Para gerar uma instância no repositório execute `node scripts/export-component.mjs AV-M004/receita receita.html light ltr`. Os parâmetros de tema e direção são opcionais. A saída requer um caminho novo. A Visão geral 1 usa a foto de demonstração `project-lead.webp`.

## Aplicações do estúdio

As rotas AV-M020 a AV-M025 usam o renderizador independente de apps.js e os estilos de apps.css com studio.css. Os registros e objetos File ficam em memória durante a visita. Recarregar restaura a demonstração. O calendário usa datas relativas ao dia de abertura e exporta iCalendar. O portal monta as cópias com studio-docs.js. Os exemplos anteriores permanecem em `?exemplos=1`. A verificação é feita por `node scripts/check-apps.mjs`.

## Comércio eletrônico · AV-M009 a AV-M018

O portal carrega `shop.js` e `shop.css` sobre a base de painéis. O parâmetro `id` liga listas e detalhes. A chave `nexus.comercio.demo.v1` em sessionStorage guarda dados de demonstração da aba. A exportação por `studio-docs.js` incorpora a função de renderização, estilos, imagens e ApexCharts com licença. As cópias usam dados iniciais em memória e dispensam a rede. Os exemplos anteriores continuam em `?exemplos=1` e a referência em `?referencia=1`. Execute `node scripts/check-shop.mjs` para conferir rotas, cartões, interações e exportações.

## 1. Arquitetura e fronteiras

O núcleo utiliza HTML semântico, CSS Custom Properties, Bootstrap estável e JavaScript em módulos ES. Node.js 24 LTS e npm são ferramentas de desenvolvimento, teste e empacotamento. O núcleo distribuído executa no navegador sem framework. O portal pode ter ferramentas próprias de build mediante ADR. Dependências especializadas entram por capacidade e precisam justificar compatibilidade, custo de bundle, licença, acessibilidade e manutenção. Adote um único responsável pelo ciclo de vida de cada controle, incluindo inicialização, eventos, foco e descarte.

| Camada | Implementação atual | Contrato de destino |
| --- | --- | --- |
| Tokens e Bootstrap | [Fonte versionada](../packages/tokens/source.json) com saídas CSS e JSON para claro e escuro. Bootstrap CSS LTR/RTL 5.3.9 e Urbanist local. | Fonte estruturada e versionada que gera os formatos de distribuição. Bootstrap permanece intacto e recebe mapeamentos de tokens globais e por componente. |
| Núcleo | [Catálogo](../packages/catalog/index.js), [aparência](../packages/appearance/index.js) [feedback](../packages/feedback/index.js) e [padrões](../packages/patterns/index.js) e [navegação](../packages/navigation/index.js) e [carregamento](../packages/loading/index.js) e [apresentação](../packages/presentation/index.js) e [interface](../packages/interface/index.js) e [interações](../packages/interactions/index.js) e [widgets](../packages/widgets/index.js) em ESM. | APIs sem dependência do portal, com markup semântico, estilos isolados, atributos, eventos, ciclo de vida, documentação e suporte a formulários e SSR quando aplicável. |
| Portal | HTML/CSS/ESM em [apps/design-proposal](../apps/design-proposal/). Servidor de prévia em Node HTTP. | Site de documentação que importa somente os pontos de entrada oficiais, compartilha metadados com o núcleo e publica URLs diretas. |
| Exemplos e consumidores | [Exemplos executáveis](../apps/design-proposal/component-examples.js) e download HTML para 132 famílias, com 937 exemplos e 3.681 variantes vinculados. Consumidores HTML sem build e Angular 21.2.27 em projeto npm isolado, testados no Chromium e Firefox. | Catálogo, templates e código reutilizável por identificador a partir das fontes compartilhadas. Consumidores independentes HTML sem build e Angular moderno instalam a distribuição. |
| Governança | Evidência Playwright, inventário, contrato visual parcial e scripts de validação do próprio produto. | Contratos de máquina versionados, skills, CLI, relatórios e template GitLab. Esses artefatos são entregáveis da implementação. |

### Fluxo de dependências de destino

```mermaid
flowchart LR
  Benchmark["Evidências do benchmark"] --> Fontes["Tokens e metadados versionados"]
  Fontes --> Build["Geração e validação"]
  Build --> Dist["Distribuição estática e npm"]
  Build --> Contratos["Contratos e documentação"]
  Dist --> Portal["Portal e exemplos"]
  Dist --> Consumidores["Sistemas consumidores"]
  Contratos --> Portal
  Contratos --> Auditoria["CLI e skills"]
  Consumidores --> Auditoria
  Auditoria --> CI["Relatórios e gate GitLab"]
```

Referências de benchmark sustentam a evolução do Nexus UI. A auditoria de consumidores aplica os contratos de uma versão aprovada do Nexus UI às capacidades e rotas que o sistema utiliza.

## 2. APIs, dados e rotas

### 2.1 APIs existentes

O [contrato público v1](../packages/contracts.json) registra as exportações da biblioteca 0.2.0, os serviços, a montagem e as propriedades CSS. O [guia de integração](../packages/README.md) especifica consumo, descarte e compatibilidade. A fonte 1.0.0 gera `nexus-ui/tokens.css` e `nexus-ui/tokens.json`. O portal expõe também `/assets/contracts.json` e `/assets/tokens.json`. O pacote npm e o build estático exigem saídas sincronizadas.

| Exportação | Contrato atual |
| --- | --- |
| `nexus-ui/catalog` | `createCatalog(manifest)` valida IDs, hierarquia, ciclos, URLs canônicas e atalhos. Expõe `get`, `resolve`, `children`, `breadcrumbs` e `search`. O índice é imutável, sem estado no DOM e sem rede. `createExampleIndex(catalog, exampleManifest)` adiciona consulta por referência e por rota. |
| `nexus-ui/appearance` | `createAppearance(options)` recebe dependências injetáveis para raiz, armazenamento, mídia e eventos. Expõe `getState`, `setMode`, `setDirection`, `reset`, `subscribe` e `dispose`. O estado expõe `mode`, `theme` e `direction`. |
| `nexus-ui/feedback` | `mountFeedback(root)` conecta alertas dispensáveis, validação com resumo de erros, diálogos nativos, abas e filtros de múltipla seleção a uma raiz com a marcação documentada. A função retornada remove os listeners. |
| `nexus-ui/tokens.css` e `nexus-ui/feedback.css` | Carregar Bootstrap CSS da direção selecionada, tokens e estilos do componente nessa ordem. O portal utiliza os arquivos correspondentes do núcleo. |

No módulo de feedback, `data-nexus-validation` associa campos e mensagens com `aria-describedby`. O resumo é atualizado após tentativa de envio e seus links levam a cada campo inválido. Os diálogos modais usam formulário nativo e valores de confirmação e cancelamento. O modo de fundo estático exige fechamento explícito. `data-nexus-filters` usa o total de cada status para recalcular a contagem a partir dos checkboxes selecionados. O catálogo e os HTMLs autônomos reutilizam a mesma marcação e o mesmo módulo. [Consumo e interações](design/componentes-feedback.md)

O módulo `nexus-ui/patterns` exporta `mountPatterns(root)` e a folha `nexus-ui/patterns.css`. Sanfonas usam `details` com grupos nativos. As regiões controladas usam IDs em `aria-controls` e atualizam o estado de todos os disparadores relacionados. Tags normalizam nomes para detectar duplicatas, preservando o texto apresentado. Avisos posicionados usam propriedades lógicas em LTR/RTL. O aviso compacto tem expiração com pausa durante interação. Avisos acionáveis continuam disponíveis até a decisão. Cada download incorpora o CSS e o módulo correspondentes à família. [Contratos de marcação e consumo](design/paineis-etiquetas-e-avisos.md)

O módulo `nexus-ui/navigation` e a folha `nexus-ui/navigation.css` cobrem menus, painéis e paginação. `mountNavigation(root)` usa eventos de teclado e foco para os menus, `HTMLDialogElement` para painéis sobrepostos e `matchMedia` para o painel integrado. A paginação atualiza a visibilidade das linhas e devolve o foco ao controle correspondente, com status e estado atual anunciados. Caminhos de navegação usam links por fragmento. O portal e os HTMLs autônomos usam os mesmos exports. [Contratos de marcação e consumo](design/menus-paineis-e-paginacao.md)

A barra usa `mountNavigation(root)` para selecionar destinos locais, anunciar ações e controlar o foco. Grupos de itens usam listas e seleções nativas, com o módulo de feedback nas variantes de abas. `nexus-ui/loading` publica `mountLoading(root)` e `nexus-ui/loading.css`. O módulo coordena `aria-busy`, proteção contra reentrada, foco e status acessível. O HTML autônomo pode combinar módulos por família e incorporar a mídia de demonstração. [Contratos de barra, listas e carregamento](design/barra-listas-e-carregamento.md)

O módulo `nexus-ui/presentation` exporta `mountPresentation(root)` e a folha `nexus-ui/presentation.css`. Carrosséis usam controles nativos, slides ocultos, foco estável e reprodução pausável. O rodapé de tabela estende a paginação existente com um seletor opcional de tamanho que preserva o primeiro registro no intervalo visível. Barras usam valores determinados acessíveis, com ações simuladas que mantêm o valor anunciado e a apresentação em sincronia. A mesma marcação alimenta a página e o download autônomo offline. [Contratos de carrossel, rodapé e progresso](design/carrossel-rodape-e-progresso.md)

O módulo `nexus-ui/interface` exporta `mountInterface(root)` e a folha `nexus-ui/interface.css`. Botões usam tokens de aparência, estados de pressão e seleção nativos, além dos módulos compartilhados de carregamento e menu. As camadas contextuais usam a API Popover, com descrições acessíveis e posicionamento ajustado ao viewport. A escala editorial usa Urbanist Variable. O download de tipografia incorpora os arquivos WOFF2 e a licença da fonte. [Contratos de botões, dicas contextuais e tipografia](design/botoes-dicas-e-tipografia.md)

O módulo `nexus-ui/interactions` exporta `mountInteractions(root)` e `nexus-ui/interactions.css`. Os bloqueios usam `inert`, `readOnly` ou diálogo nativo conforme o alvo. A movimentação usa arraste nativo e controles acionáveis por teclado e toque, com alterações no DOM, foco e status acessível. O download de avatares incorpora os retratos fictícios do catálogo. [Contratos de avatares, bloqueio e movimento](design/avatares-bloqueio-e-movimento.md)

O módulo `nexus-ui/widgets` exporta `mountWidgets(root)` e `nexus-ui/widgets.css`. Os exemplos usam vídeo local, Fullscreen, diálogos nativos, regiões roláveis focalizáveis e controles nativos de avaliação. O servidor de prévia aceita intervalos de bytes do WebM para busca por posição. O download incorpora a mídia demonstrativa. [Contratos de mídia, rolagem e avaliações](design/midia-rolagem-e-avaliacoes.md)

O portal resolve a preferência de tema e direção em um script síncrono no cabeçalho, antes do CSS. O atributo inicial segue a chave `nexus-ui:appearance:v1` e o tema padrão escuro em caso de armazenamento inválido. O módulo de aparência assume a sincronização após o carregamento.

Na API de aparência, preferência explícita persistida prevalece sobre o padrão do consumidor. Em `system`, `prefers-color-scheme` determina o tema efetivo, com fallback claro. LTR é a direção padrão. O módulo aplica `data-bs-theme` e `dir`, usa a chave `nexus-ui:appearance:v1` por padrão e aceita namespace de aplicação. Dados inválidos são ignorados e armazenamento indisponível usa memória. `reset()` limpa a escolha explícita e a sincronização por eventos atualiza as abas. O portal adota escuro como padrão inicial, mantém o modo seguir o sistema como escolha e seleciona a folha Bootstrap RTL quando necessário. A integração final deve aplicar aparência cedo, respeitar CSP e preservar o estado da tela ao alternar.

As novas APIs devem publicar exemplos, valores padrão, tipos, inputs, eventos e semântica de inicialização e descarte. O aceite inclui ciclos repetidos de montagem sem duplicar efeitos e integração entre controles nativos, Bootstrap e adaptadores.

O módulo `nexus-ui/sequences` expõe `mountSequences(root)` e `nexus-ui/sequences.css`. O diálogo usa painéis nomeados, validação nativa e restauração de foco. Separadores e linhas do tempo usam HTML e CSS com propriedades lógicas. [Contratos e exemplos](design/confirmacoes-separadores-linha-do-tempo.md)

O mesmo módulo inicializa o diálogo de linha do tempo em tela cheia, a filtragem e ordenação de eventos, o tour por etapas e as árvores de arquivos e permissões. O tour usa painel não modal com destaque do alvo e restaura o foco ao concluir ou dispensar. A árvore usa controles nativos de expansão e preserva a expansão ao limpar a busca. [Contratos e exemplos](design/linha-do-tempo-ampla-orientacao-e-arvore.md)

O módulo `nexus-ui/utilities` exporta `mountUtilities(root)` e a folha `nexus-ui/utilities.css`. As galerias usam Phosphor Web 2.1.2 sob MIT, com CSS e WOFF2 servidos localmente e arquivos incorporados nos downloads. A busca revela as galerias correspondentes, oferece cópia com alternativa por seleção e restaura a expansão ao limpar. [Contratos e licenças](design/utilitarios-e-icones-phosphor.md)

O módulo `nexus-ui/forms` exporta `mountForms(root)` e `nexus-ui/forms.css`. As demonstrações combinam controles nativos, pesquisa de opções agrupadas e seletores dependentes com descarte de listeners. A galeria Font Awesome Free 6.7.2 usa CSS e fontes locais. Seu download incorpora ambos e inclui os avisos de licença do pacote. [Contratos e licenças](design/font-awesome-campos-e-seletores.md)

As opções em cartões preservam controles HTML nativos. O grupo de caixas usa o estado `indeterminate` no controle geral. `nexus-ui/editors` expõe `mountEditors(root)` e `nexus-ui/editors.css`. Os exemplos ricos usam `contenteditable` com comandos de edição do navegador, colagem em texto simples e links HTTP(S). [Contratos](design/opcoes-e-editores.md)

O módulo `nexus-ui/field-extras` expõe `mountFieldExtras(root)` e `nexus-ui/field-extras.css`. Usa controles nativos para alternadores, números e datas. Acrescenta sincronização de estados, colagem de dígitos, prévia de assinatura com exportação PNG local e calendário com aritmética UTC. [Contratos](design/alternadores-auxiliares-datas.md)

O módulo `nexus-ui/form-workflows` expõe `mountFormWorkflows(root)` e `nexus-ui/form-workflows.css`. Sincroniza limites nativos, opera filas de anexos locais com descarte de URLs temporárias e oferece formulários verticais com validação nativa. [Contratos](design/intervalos-anexos-formulario-vertical.md)

O módulo de formulários também integra o layout horizontal responsivo, a edição no contexto, as ações fixas e o assistente numerado. O assistente desabilita os painéis ocultos, preserva valores e valida o painel ativo. [Contratos](design/layout-horizontal-acoes-etapas.md)

As variantes de etapa com ícones e navegação vertical usam o mesmo mecanismo dos passos numerados. A validação associada ao campo atualiza a mensagem, o estado inválido e o foco. Formatos, limites, dependências e estados assíncronos são demonstrados localmente. [Contratos](design/cadastro-lista-conta.md)

O módulo `nexus-ui/widgets` inicializa as três telas de configurações do usuário. As regras, sessões, faturas, dispositivos e preferências operam em memória. Os diálogos nativos confirmam ações fictícias e gerenciam o retorno do foco. O HTML autônomo reutiliza a mesma marcação e o mesmo controlador. [Contratos](design/seguranca-planos-notificacoes.md)

O mesmo módulo inicializa as buscas de aplicativos e equipes, a participação local, os fluxos de confirmação e o fallback da área de transferência. O HTML do Perfil incorpora a foto do portfólio para uso offline. [Contratos](design/conexoes-perfil-equipes.md)

Os cartões de projetos e conexões do perfil mantêm a ordem e a visibilidade no próprio catálogo e no HTML autônomo. Minha conta usa formulário nativo com prévia local e um instantâneo em memória para restaurar dados, imagens e competências. A exportação JSON cobre os campos e as competências. [Contratos](design/projetos-conexoes-minha-conta.md)

As telas de configurações pessoais compartilham o controlador de configurações e a lógica de planos, pagamento e faturas do módulo de widgets. As preferências pessoais preservam a última edição salva em memória. A prévia sonora usa Web Audio e libera o contexto ao sair da página. [Contratos](design/seguranca-cobranca-preferencias-da-conta.md)

Os assistentes de perfil e senha reutilizam o módulo `nexus-ui/form-workflows`. A conclusão emite o evento `nexus:wizard-complete` no formulário depois da validação da última etapa. O módulo de widgets usa o evento para atualizar a prévia de perfil e limpar os campos de senha fictícia. [Contratos](design/conexoes-editar-perfil-alterar-senha.md)

As telas editoriais compartilham a coleção fictícia e usam o identificador de artigo na URL. Os marcadores de leitura usam armazenamento de sessão com fallback em memória. O editor de artigo usa formulário semântico, prévia de capa local e um instantâneo de rascunho na página. [Contratos](design/lista-pagina-editor-de-artigos.md)

As páginas de erro, manutenção e prévia usam o módulo de widgets para busca e saída de recuperação, progressão local da janela de manutenção, votação e formulários fictícios. A reescrita dos links nos HTMLs autônomos é compartilhada com as páginas de artigos. [Contratos](design/erro-manutencao-em-breve.md)

A central de ajuda usa expansão nativa, busca local e reprodução de mídia incorporada. A comparação de ofertas usa preços fictícios em centavos e aplica o desconto anual à assinatura antes dos complementos por equipe. Os pedidos de acesso e o período de avaliação são simulações de sessão. [Contratos](design/acesso-faq-planos.md)

A lista, a prévia e a edição de faturas compartilham uma carteira fictícia por sessão de navegador. O identificador na URL vincula a navegação ao registro. O módulo de widgets calcula em centavos, valida pagamentos contra o saldo e mantém histórico local. [Contratos](design/lista-previa-edicao-faturas.md)

Nova fatura usa o mesmo formulário e as mesmas rotinas de valores da edição. As páginas de entrada e cadastro reutilizam apresentação e assistente. O controlador separado do formulário simulado mantém apenas o marcador da sessão de entrada no armazenamento da aba. [Contratos](design/nova-fatura-e-autenticacao.md)

A verificação, a redefinição e a recuperação operam no módulo de widgets. Os formulários usam validação nativa e mensagens de estado. O reenvio usa um temporizador cancelado ao desmontar a página. Os valores dos campos ficam restritos aos formulários locais. [Contratos](design/verificacao-e-recuperacao-de-senha.md)

A verificação em duas etapas usa códigos fixos por método. Os assistentes de compra e anúncio reutilizam `form-workflows`. O módulo de widgets atualiza as prévias a partir dos campos e usa o evento `nexus:wizard-complete` para a confirmação local. [Contratos](design/duas-etapas-pedido-imovel.md)

A proposta de negociação usa o assistente compartilhado. Os diálogos contextuais combinam `dialog` nativo, componentes do catálogo e controles locais. Os painéis básicos reutilizam widgets, avatares, mídia e links do catálogo. [Contratos](design/negociacao-dialogos-paineis.md)

Os painéis avançados, estatísticos, analíticos e com ações reutilizam os módulos de gráficos, feedback e widgets. Validação nativa e mensagens de estado acompanham os comandos locais nos HTMLs e no catálogo. [Contratos](design/paineis-avancados-estatisticos-analiticos-acoes.md)

A busca global respeita os demais diálogos modais. A lista de resultados é atualizada a cada edição e a contagem é anunciada após uma pausa de 300 ms na digitação. Destinos do inventário focam o título do exemplo após a renderização. Formulários de verificação e recuperação usam `aria-errormessage` para associar falhas aos campos marcados como inválidos. A paginação identifica a página nos nomes dos botões. O nome dos controles de dados inclui o título de cada gráfico. A vinheta usa transcrição compartilhada, e o player flutuante devolve espaço ao foco quando ele ficaria sob a janela. [Evidências da revisão](design/revisao-acessibilidade-catalogo.md)

## 2.2 Catálogo e portal

A rota `/andamento` usa os manifestos locais para calcular cobertura e uma lista versionada de marcos por etapa. O bloco da última entrega lê os exemplos e as variantes das fontes selecionadas para o lote. O painel segue no mesmo pacote publicado a cada versão do catálogo. `npm run sites:build` gera os destinos navegáveis do mesmo portal e quatro combinações de tema e direção para os downloads, com Bootstrap, fontes e mídias locais.

| Endereço atual | Função |
| --- | --- |
| `/`, `/aparencia` | Início e preferências de aparência. |
| `/catalogo/<área>/<recurso>` e demais caminhos canônicos do manifesto | Página de referência, demo ou página existente com ambas. `?referencia=1` abre a ficha de referência nas páginas com amostras. |
| `/api/navigation.json`, `/api/examples.json` | JSON estático servido aos módulos da prévia. O índice de exemplos é carregado quando a ficha de referência precisa dele. |
| `/exemplos/<família>.html?tema=dark&direcao=rtl` | Download HTML das famílias implementadas. Tema e direção têm valores limitados aos suportados. O arquivo inclui CSS e JavaScript locais da mesma fonte e funciona offline. |

O [manifesto de navegação v1](design/catalog-navigation.json) distingue `group`, `page` e `shortcut`, com `id`, `label`, `parent` quando aplicável e `route` nas entradas navegáveis. `source` conecta a entrada à referência e `keywords` acrescenta sinônimos. Atualmente o índice resolve atalhos e busca por rótulos, sinônimos, categorias e referência. A lateral em [menu.js](../apps/design-proposal/menu.js) reproduz a ordem dos IDs AV-M, com seis seções independentes, 17 grupos e destinos diretos. A busca lateral percorre os rótulos traduzidos e os seus grupos. O diálogo de busca geral conserva sinônimos do catálogo. O menu único lista as 132 rotas canônicas uma vez cada e reutiliza o mesmo renderizador de grupos com ícone e contagem em todos os níveis. Os grupos ancestrais abrem ao acessar uma página diretamente. A busca também dá acesso às rotas e aos atalhos. As páginas de referência visual reutilizam a moldura e a renderização de cartões do catálogo. [Padrão visual obrigatório](design/padrao-visual-nexus.md) O portal de destino precisa expor cada entrada funcional, incluindo atalhos, ampliar a busca para variantes e acrescentar as áreas documentais do PRD.

O [manifesto de exemplos v1](benchmark/example-inventory.json) vincula cada `reference` e suas `variants[]` a uma `plannedRoute`. Quando existe entrega vinculada, registra `implementation`, `snippet`, `test` e `implementedVariants`. `npm run benchmark:examples` valida vínculos e gera JSON, CSV e contagens. Uma variante com vínculo indica que há implementação associada. O aceite de equivalência exige também evidência funcional, atributos aplicáveis, acessibilidade e revisão do escopo. [Metodologia](benchmark/example-counting.md) · [Matriz de cobertura](benchmark/coverage-matrix.csv)

O portal final deve validar unicidade, referências e links. Cada página combina finalidade, anatomia, variantes visíveis, estados, API, referência técnica, acessibilidade e referências de teste. Playgrounds complementam a galeria e expõem controles, eventos e reset. Tabelas com conteúdo bidimensional devem limitar rolagem ao contêiner, com acesso por teclado. Gráficos oferecem tabela, resumo ou alternativa de dados apropriada.

### 2.3 Contrato de distribuição e schemas de destino

| Artefato | Conteúdo e validação |
| --- | --- |
| Fonte de tokens | Primitivos, semânticos e de componente. ID, tipo, valor ou alias, modo, fonte, critério de contraste e justificativa de ajuste. Usar formato DTCG quando viável. Validar nomes, tipos, referências, ciclos, temas e sincronização do build. |
| Manifests de biblioteca | Versão de schema e biblioteca, componentes, variantes, props, eventos, estados, dependências, tokens, seletores, receitas, demos, documentação e testes. IDs estáveis, exportações resolvíveis e schemas verificáveis em CI. |
| Catálogo e contratos de auditoria | Rastreio entre regra, categoria, severidade, tolerância, método, evidência e versões compatíveis. O contrato visual inicial contém três regras. Expandir por família e preservar compatibilidade explicitamente. |
| Distribuição estática | CSS e JS legíveis e minificados, módulos e assets locais, CSS LTR/RTL, tokens CSS e JSON, licença e instruções de integração sem Node.js ou build no consumidor. Gerar Sass e tipos quando aplicável. |
| Distribuição npm | Entradas públicas, versão fixada, dependências declaradas, arquivos de distribuição e verificação em projeto isolado. O pacote atual é privado e o tarball local já foi verificado. A configuração do registro corporativo depende de autorização. |

Os tokens devem cobrir cores, tipografia, números tabulares, spacing, dimensões, grid, bordas, raios, elevação, foco, z-index, movimento e visualização de dados. Mapear aliases para variáveis Bootstrap e variáveis locais de botões, campos, tabelas, badges, menus e paginação. O build deve validar contrastes obrigatórios, modos disponíveis e referências resolvidas. Correções por contraste ou licença ficam ligadas à evidência. Paletas adicionais dependem das capacidades observadas e aprovadas. Expor overrides documentados e com escopo controlado.

A estratégia de evolução usa SemVer, changelog, avisos de depreciação e guia de migração para alterações incompatíveis. O portal e os consumidores de referência devem ser testados com a mesma distribuição do release. [Contrato visual](benchmark/visual-contract.json) · [Fundamentos e medições](benchmark/report.md) · [Diretrizes DG-01 a DG-12](design/visual-quality-checklist.md)

## 3. Segurança, localização e desempenho

- Valide entradas nas fronteiras. Escape texto e snippets, restrinja destinos de URLs e trate conteúdo HTML fornecido por usuários com sanitização apropriada. Documente CSP compatível, riscos de exportação e uploads e políticas da aplicação hospedeira. Templates utilizam mocks para operações de negócio, identidade e acesso. Autorização e validação reais pertencem ao backend do consumidor.
- Persista localmente apenas preferências pertinentes. Use dados fictícios, sem credenciais, dados de clientes ou segredos no repositório, exemplos, fixtures, logs, capturas e relatórios. Em auditoria autenticada, utilize fixtures e credenciais de teste protegidas, respeitando o escopo autorizado.
- Fixe versões no lockfile, catalogue dependências e licenças, audite atualizações e gere inventário de dependências ou SBOM quando viável. O portal usa Bootstrap sob MIT e Urbanist sob OFL. Recursos de terceiros só entram com origem e licença verificadas.
- Use `Intl` e pt-BR para datas, valores, números e percentuais. Receba o fuso do consumidor e diferencie datas civis de instantes. Preserve zeros com IDs textuais. Separe mensagens da lógica, dê espaço para textos extensos e suporte LTR/RTL.
- Sirva recursos locais, selecione módulos por necessidade e meça bundle, tempo de carga e resposta em formulários, filtros, paginação, overlays, temas e gráficos. Registre cenário, viewport, equipamento e versões. Defina limites numéricos por ADR após baseline do portal e dos consumidores.

## 4. Testes, cobertura e evidências

| Camada | Verificação mínima de entrega |
| --- | --- |
| Unidade e integração | Tokens e schemas, formatação, validação, preferências, fallback, eventos, integração Bootstrap, foco e descarte. Meta de 85% de linhas e 80% de branches no código próprio, mais cobertura explícita de comportamentos críticos. |
| E2E | Playwright em Chromium e Firefox. Busca, rotas, clipboard e fallback, tema e persistência, formulário, tabela avançada, gráficos, CRUD, wizard e consumidores. Matriz mínima de 320, 375, 768, 1024, 1280, 1440 e 1920 CSS px. |
| Acessibilidade | WCAG 2.2 AA e WAI-ARIA APG aplicável. axe-core mais revisão manual de teclado, nomes, foco, anúncios, zoom de 200%, reflow a 320 CSS px, leitor de tela, toque, alto contraste, movimento reduzido e RTL. Contraste de texto normal ≥ 4,5:1, texto grande ≥ 3:1 e não textual ≥ 3:1 quando aplicável. Alvos de interação com pelo menos 24 × 24 CSS px ou exceções aplicáveis. |
| Fidelidade visual e paridade | Verificar atributos computados por tema, variante, estado e viewport. Guardar tolerâncias, evidências e ajustes aprovados. Baselines de screenshots são do próprio Nexus UI, com dados, relógio, fontes e animação controlados. Validar DG-01 a DG-12 e a matriz funcional por destino. |
| Build e distribuição | Instalação determinística, lint, checagem de tipos quando aplicável, build e contrato. Usar `npm pack`, testar os artefatos locais e executar snippets e fluxos independentes em HTML sem build e Angular moderno. |
| Auditoria e resiliência | Casos conforme, divergente, não aplicável, execução incompleta e bloqueada. Cobrir versões incompatíveis, token incorreto, overrides, componente recriado, regressão de tema, falha crítica de teclado, rotas inacessíveis e recuperação após correção. |

### Comandos existentes

A base utiliza Playwright Test 1.65.2, Playwright CLI 0.1.25 e axe-core 4.14.1. O [lockfile](../package-lock.json) fixa as dependências. Use Frontend Design para a revisão de composição e Playwright CLI para a exploração das referências e a inspeção da interface. Os testes versionados de navegador executam com Playwright Test e axe-core.

```bash
npm ci
npx playwright install chromium
npm test
npm run test:browser
npm run test:design
npm run benchmark:examples
npm run design:preview
```

Em ambiente com Firefox disponível, `npx playwright install firefox` e `NEXUS_TEST_FIREFOX=1 npm run test:design` incluem os fluxos selecionados de alertas, diálogos, abas, carrossel, rodapé, progresso, botões, dicas, tipografia, avatares, bloqueio, movimento de itens, mídia, rolagem e avaliações. Quando houver Chromium já instalado, `BENCHMARK_CHROMIUM` aponta para o executável. A prévia usa a porta 3000 por padrão e aceita `PORT`. Consulte o [ambiente de retomada](../.codex-context/ENVIRONMENT.md) para dependências e limitações confirmadas.

O modo padrão usa `file:` para abrir os downloads. `npm run test:design:offline` cobre os mesmos casos no Chromium que bloqueia esse protocolo. O Playwright responde localmente a navegações GET para downloads conhecidos em uma origem HTTPS de teste. O contexto fica sem rede e com service workers bloqueados, com as APIs de contexto seguro disponíveis. Esse modo verifica os artefatos e os links relativos, enquanto a abertura por `file:` mantém seu teste próprio.

Depois de `npm run sites:build`, `npm run test:catalog-links` confere o inventário, as âncoras renderizadas no Chromium, os links da página de referência e as cópias HTML por tema e direção. [Escopo da verificação](design/verificacao-vinculos-catalogo.md)

A suíte de design executa os cenários de Diálogos modais no catálogo e no HTML autônomo. Enquanto o diálogo estiver na camada modal, a folha de feedback bloqueia a rolagem da página. O próprio diálogo e suas regiões roláveis continuam disponíveis. A suíte verifica a rolagem interna, o retorno de foco e a restauração da rolagem da página. [Evidência dos diálogos](design/paridade-dialogos-modais.md)

A mesma suíte verifica as 19 variantes de Alertas nas duas formas de entrega. Ela cobre papéis de cor, ícones, títulos, descarte, restauração, detalhes acionáveis e validação pelo resumo de erros. [Evidência de Alertas](design/paridade-alertas.md)

A cobertura de Abas reúne 30 variantes no catálogo e no HTML autônomo. Os testes percorrem a seleção, o foco e os painéis, verificam os filtros de seleção múltipla e conferem a igualdade das larguras na grade justificada ao quebrar linha. [Evidência de Abas](design/paridade-abas.md)

A cobertura de Sanfona inclui os estados iniciais dos 14 painéis, a abertura exclusiva e simultânea, a ordem de foco dos cabeçalhos e a ação interna que revela a lista de conferência. A suíte usa o catálogo e o HTML autônomo. [Evidência de Sanfona](design/paridade-sanfona.md)

A suíte executa no catálogo e no HTML autônomo as verificações de Etiquetas, incluindo remoção e retorno de foco, e de Conteúdo expansível, incluindo múltiplos alvos, movimento reduzido e preservação de valores. A folha de padrões permite a quebra de textos longos nas mensagens de status de tags. [Evidência das duas famílias](design/paridade-etiquetas-e-conteudo-expansivel.md)

A suíte cobre 16 variantes de Avisos temporários e 20 de Menus. Nos menus suspensos, a abertura e o redimensionamento calculam o espaço na janela. O painel abre acima ou abaixo do disparador quando precisa ajustar sua posição e limita a altura ao espaço disponível. [Evidência das duas famílias](design/paridade-avisos-e-menus.md)

A suíte cobre 12 variantes de Painel lateral e 23 de Paginação e caminho de navegação. Na mudança de largura, o painel responsivo transfere o foco que está dentro da área integrada para o disparador visível. Quando a janela volta ao modo integrado, o cabeçalho recebe o foco se o disparador estava em foco ou se o diálogo estava aberto. Ao fechar pelo botão, por Esc, pelo fundo ou após aplicar filtros, o painel devolve o foco ao disparador no próprio comando. [Evidência das duas famílias](design/paridade-painel-lateral-e-paginacao.md)

A suíte cobre 28 variantes de Barra de navegação e 14 de Grupos de itens. O módulo de navegação seleciona inicialmente a primeira vista visível, permitindo exemplos com todas as vistas recolhidas. A busca compara o termo normalizado, preserva o rótulo exibido e leva o foco à vista encontrada. [Evidência das duas famílias](design/paridade-barra-de-navegacao-e-grupos-de-itens.md)

A suíte cobre 30 variantes de Indicadores de carregamento e 26 de Barras de progresso. Desmontar uma ação pendente cancela o temporizador, limpa a mensagem de espera e libera os controles. A exportação interrompida também restaura o valor inicial da barra. [Evidência das duas famílias](design/paridade-carregamento-e-progresso.md)

A suíte verifica 16 variantes de Carrossel e 12 de Rodapé no catálogo e no HTML autônomo. Na montagem, o carrossel respeita o foco e a posição do ponteiro já existentes. Os testes cobrem retomada explícita, transição com movimento reduzido e posição da barra de ações do rodapé durante a rolagem interna. [Evidência das duas famílias](design/paridade-carrossel-e-rodape.md)

A suíte verifica 146 variantes de Botões, Dicas contextuais e Tipografia no catálogo e no HTML autônomo. Balões configurados para abrir por ponteiro ou foco mantêm a abertura ao clique com mouse, e o toque conserva a alternância nativa. [Evidência das três famílias](design/paridade-botoes-dicas-e-tipografia.md)

A suíte verifica 57 variantes de Avatares, Bloqueio contextual e Arrastar e soltar no catálogo e no HTML autônomo. Quando o bloqueio termina, o módulo devolve o foco ao disparador se o foco ainda estiver dentro da região. [Evidência das três famílias](design/paridade-avatares-bloqueio-e-movimento.md)

A suíte verifica 73 variantes de Reprodução de mídia, Rolagem personalizada e Avaliação por estrelas. A pausa automática devolve a posição final ao limite do clipe quando a atualização do vídeo ultrapassa esse ponto. O comando de fechamento pausa o clipe antes de devolver o foco ao seu disparador. [Evidência das três famílias](design/paridade-midia-rolagem-e-avaliacao.md)

A revisão de Confirmações, Separadores e Linha do tempo abrange 63 variantes. A auditoria do HTML autônomo também verifica o diálogo de exclusão aberto. Os botões secundários de avisos usam os tokens de contraste do catálogo. [Evidência das três famílias](design/paridade-confirmacoes-separadores-e-linha-do-tempo.md)

A rota `/fluxos` reúne 62 modelos e uma fila local com cadastro em etapas, busca, filtros de situação, edição, exclusão, processamento assíncrono simulado, retentativa, histórico e relatório CSV. O build incorpora a navegação nas páginas de fluxos e andamento. A confirmação administrativa da conta é aplicada no envio do formulário e devolve o foco ao disparador. [Validação do REQ-09](design/modelos-e-fluxos.md)

O build gera `/andamento/index.html` com marcos, cobertura e última entrega já renderizados. O menu usa a navegação incorporada na página. O modo dinâmico usa o mesmo modelo de apresentação. Após o build, `npm run test:progress` verifica os indicadores com a API bloqueada, sem JavaScript e no modo dinâmico.

O build do Sites incorpora o CSS do Bootstrap em gzip e Base64 nos HTMLs autônomos para manter o pacote expandido dentro de 256 MiB. O navegador precisa de JavaScript e `DecompressionStream` para restaurar os estilos antes da montagem. O teste de vínculos compara o CSS restaurado com o original por direção nos 660 arquivos e abre o diálogo de confirmação sem rede em ambos os temas e direções.

Cada registro de teste deve incluir versão, rota/variante, modo, estado, direção, viewport, método, resultado e artefato quando aplicável. Separar casos executados, não aplicáveis justificados, bloqueados e não executados. Auditoria automatizada de acessibilidade é evidência parcial. O gate do produto verifica paridade e qualidade do Nexus UI. O gate de consumidores calcula aderência ao contrato publicado.

## 5. Contrato de adoção e auditoria

### Descoberta e CLI

O [contrato de agentes v1](agentes.md) é gerado por `governance/assets.mjs` para o servidor local e o Site. A rota `/ia` expõe o índice, os JSONs, os schemas Draft 7 e o instalador autocontido. A CI valida os schemas com Python 3 e jsonschema, instala as skills em consumidor temporário e confere as consultas com Node e o portal com Chromium.

- Publicar `llms.txt`, manifests, schemas, documentação e a área de IA do portal. As skills instaláveis `nexus-ui-design-system` e `nexus-ui-audit` consultam a versão adotada, documentam seus fluxos e são verificadas em sessão limpa quando disponível. A skill de desenvolvimento preserva as regras de negócio. A de auditoria opera em leitura por padrão e corrige apenas com autorização e comparação antes/depois.
- `nexus-ui init` identifica stack e dependências, prepara referência à versão oficial e orientações do projeto. Dry-run mostra o plano e alterações destrutivas requerem confirmação.
- `nexus-ui audit` opera sem modelo de IA. Aceita modo fonte e renderizado, URL local ou servidor configurado, versão do contrato, rotas, estados, temas, viewports, fixtures, credenciais de teste autorizadas e saídas HTML/JSON/Markdown. Modo somente fonte produz resultado parcial. Os códigos de saída são `0` para aprovado, `1` para reprovado e `2` para erro ou inconclusivo. `--min-score` abaixo de 95 pode servir ao diagnóstico e mantém a certificação corporativa condicionada ao limite oficial.
- Cada achado registra ID de regra, gravidade, rota, componente, seletor, localização quando conhecida, esperado, encontrado, diferença, evidência, correção sugerida e status. O relatório agrega nota por categoria, total de verificações, cobertura e exceções com justificativa, aceite e validade.

### Níveis e cálculo

| Nível | Evidência exigida |
| --- | --- |
| Fonte | Parsing de imports, versões, markup, estilos e tokens. |
| Estilos computados | Propriedades e dimensões renderizadas, temas, estados e tolerâncias. |
| Visual contextual | Capturas e comparação de regiões representativas com a versão oficial. |
| Funcional | Fluxos, estados, teclado, foco, navegação, formulários, tabelas e overlays aplicáveis. |
| Acessibilidade | Semântica, axe, contraste e revisão manual para verificações que a automação não cobre. |

A nota atribui 20% a componentes oficiais, 15% a cores e tokens, 15% a layouts, 10% a tipografia, 10% a espaçamento e dimensionamento, 10% a interações e estados, 8% a responsividade, 7% a acessibilidade e 5% a temas. Pontuar uma regra por suas instâncias e contextos, agregar regras por peso interno versionado e calcular a nota geral com `Σ(peso × nota da categoria) / Σ(pesos aplicáveis)`. Só renormalizar exclusões comprovadamente não aplicáveis. Publicar pesos, numerador, denominador, cobertura e regras faltantes. Evidência obrigatória ausente, bloqueada ou inconclusiva impede certificação mesmo que uma nota parcial possa ser calculada.

O relatório classifica a nota como excelente de 98 a 100, alta aderência de 95 a menos de 98, necessita ajustes de 90 a menos de 95, aderência parcial de 80 a menos de 90, baixa aderência de 60 a menos de 80 e não conforme abaixo de 60. A certificação aplica a nota sem arredondamento para aprovar, exige **≥ 95%, zero falhas críticas e cobertura integral aplicável**. Falhas críticas precisam de regras objetivas e testes negativos, incluindo falta do núcleo oficial ou equivalente autorizado, tema gravemente incompatível, barreiras graves de acessibilidade e operações essenciais inviáveis.

### CI e release

A [versão 0.2.0](release.md) produz um tarball npm e uma distribuição local gerada com esbuild e GNU tar. O [pipeline do produto](../scripts/verify-release.mjs) compara os pacotes com o manifesto SHA-256, verifica as exportações, mede os cenários dos consumidores e compara as seis referências visuais com o Chromium. O Firefox executa as verificações de comportamento e acessibilidade. Os limites estão na [ADR 002](adr/002-release.md). O job do GitLab usa o mesmo comando local. O envio a um registro não faz parte do job.

O pipeline de referência do produto instala pelo lockfile, executa análise estática, gera tokens, biblioteca e portal, testa, empacota, inspeciona dependências e registra artefatos. Publicação precisa de destino autorizado e etapa explícita. O template GitLab do consumidor fixa versões do núcleo, CLI e contrato, sobe ambiente de teste, executa Playwright, axe-core e auditoria e publica relatórios como artifacts. Configuração de runner, cache, retenção, credenciais de teste e merge request deve constar do guia. Falhas críticas, execução incompleta, nota abaixo do limite oficial ou cobertura insuficiente bloqueiam o merge previsto no template. O procedimento local executa verificações equivalentes. [Critérios de produto](PRD.md#requisitos-e-critérios-de-aceite)

## 6. Decisões e lacunas técnicas

| Tema | Estado e condição de fechamento |
| --- | --- |
| Implementação incremental | A direção navegável foi autorizada. 132 rotas têm os 937 exemplos e as 3.681 variantes de referência vinculados. Verificar equivalência e acessibilidade por variante antes de fechar a paridade. |
| Build e tokens | Bootstrap 5.3.9 está fixado. A [ADR 001](adr/001-tokens-e-contratos.md) registra a geração e o empacotamento dos tokens. Documentar as demais decisões do portal e das dependências avançadas. |
| Contratos e governança | REQ-10 e REQ-11 validados com os contratos v1, as skills e a [CLI 1.0.0](auditoria.md) para o perfil de cobranças. A suíte exercita os códigos 0, 1 e 2. O [template GitLab 1.0.0](gitlab-consumidores.md) fixa a CLI em `564b393` e separa o build da verificação. A execução local exige revisão externa ao consumidor, gera três relatórios e falha com código 1 ou 2. A implantação em um runner remoto e as permissões do projeto consumidor permanecem externas ao teste. |
| Identidade e acessibilidade | A marca tipográfica atual foi autorizada e a etapa com leitor de tela foi aceita pelo responsável com base na amostra registrada. O Firefox foi exercitado em Cloud com os ajustes de inicialização documentados no guia de ambiente. |
| Consumo e desempenho | Distribuições, consumidores e limites registrados na [ADR 002](adr/002-release.md). Consolidar cobertura de linhas dos testes de navegador e acompanhar as medições em novas versões. |

A responsabilidade por cada decisão, as exceções aprovadas e as evidências de aceite devem ser registradas no repositório antes de fechar o respectivo requisito. [Histórico](../.codex-context/HISTORY.md) · [Roadmap](../.codex-context/ROADMAP.md)

## Manutenção da especificação

Revise este documento a cada incremento. Atualize-o junto da entrega quando arquitetura, APIs, contratos, dependências, distribuição, validação ou estado técnico documentado mudarem. Vincule as mudanças às evidências e aos critérios do [PRD](PRD.md).

### Visões AV-M004 a AV-M007

As quatro rotas usam o renderizador independente de studio.js e o CSS local de studio.css. Apenas o portal carrega studio-docs.js. O portal atribui um identificador técnico depois da renderização. A exportação serializa a função com a visão e o identificador escolhidos, incorpora estilos e imagens e dispensa acesso à rede. O mapa usa contornos de domínio público do Natural Earth, escala 1:110 milhões. A demonstração mantém dados em memória. Os exemplos anteriores continuam disponíveis com `?exemplos=1` e o inventário com `?referencia=1`.

Execute `node scripts/check-studio.mjs` para conferir as quatro rotas, o carregamento dos 48 cartões isolados, a cópia das visões, interações representativas e verificações automáticas de acessibilidade a 320 e 1440 px.

As visões carregam ApexCharts 3.54.1 (MIT) a partir dos arquivos locais do portal. O exportador incorpora a biblioteca e sua licença aos exemplos com gráficos. O portal redesenha as séries após a troca de tema, período ou região. O teste de ponteiro em Chromium verifica agosto no relatório de receita e na comparação de vendas, junho em clientes e o projeto Halden no cronograma. A verificação por amostra não atesta paridade integral dos dados ou dos fluxos.

### Estado e arquivos dos painéis

Cada execução de `studio` mantém seus registros em memória, com escopo por instância. O mesmo renderizador executa no catálogo e no HTML copiado. A navegação que recarrega o documento restaura os dados de demonstração. A agenda usa datas de referência de outubro para chamadas e dezembro para o calendário do estúdio. Os relógios dos participantes usam fusos IANA. Nenhum lembrete, contato ou convite é enviado.

Os anexos fictícios manual.pdf, campanha.docx e ativos.zip são servidos localmente. O exportador converte esses arquivos em URLs de dados apenas para a visão do estúdio e o cartão de aprovações. Os arquivos são amostras reduzidas e preservam os tamanhos ilustrativos da interface de referência. O teste `scripts/check-studio.mjs` cobre a alteração e a reversão do saldo, os nove cadastros, cancelamento de tarefa e downloads, além das verificações anteriores.
