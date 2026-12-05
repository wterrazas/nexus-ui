# Estado atual

Atualização de 4 de dezembro de 2026.

- O [catálogo](../packages/catalog/README.md) já resolve as 132 páginas planejadas, os agrupadores e os atalhos. Também fornece breadcrumbs e busca local por nome, acentos, sinônimos e categoria.
- O [serviço de aparência](../packages/appearance/README.md) aplica claro, escuro e automático e controla LTR/RTL. O teste em Chromium sincronizou as escolhas em duas abas, confirmou a persistência depois de recarregar e verificou o retorno ao modo automático após restaurar os padrões.
- A [terceira passagem](../docs/benchmark/gap-review.md) verificou 176 alvos de âncoras, incluindo cinco que precisaram de um clique para expandir o painel. Revisou os 129 controles antes ignorados, com 121 transições observadas e oito já ativos. Foram registradas 325 unidades estruturais candidatas a exemplo nos 884 grupos de 132 páginas.
- A segunda passagem permanece registrada com 792 amostras de viewport. Dos 24 cenários especializados, 23 confirmaram a expectativa. A largura do botão de carregamento da referência passou de 131,1 para 155,1 CSS px.
- O protótipo anexado foi avaliado em 14 rotas e 84 varreduras axe-core. A evidência registra achados de contraste, nome acessível e foco em regiões roláveis.
- A [revisão semântica](../docs/benchmark/example-counting.md) concluiu a contagem dos 132 destinos e 884 grupos. O inventário soma 937 exemplos e 3.681 variantes. A fila de grupos está vazia. Busca e cópia foram exercitadas nas três galerias de ícones.
- O responsável autorizou o avanço com a [direção visual navegável](../docs/design/proposta-visual.md). O [contrato visual](../docs/benchmark/visual-contract.json) registra o escopo da decisão e três regras iniciais de cor, tipografia e botão principal.
- O [lote de alertas, diálogos e abas](../docs/design/componentes-feedback.md) cobre as contagens do inventário dessas três rotas, com 18 exemplos e 61 variantes vinculados ao código, a snippets, aos downloads e aos testes. O aceite de paridade visual e funcional por variante segue pendente. O total de referência cobre 937 exemplos e 3.681 variantes.
- O [lote de sanfona, conteúdo expansível, etiquetas e avisos](../docs/design/paineis-etiquetas-e-avisos.md) acrescentou 23 exemplos e 77 variantes vinculados ao inventário. As sete rotas de componentes entregues somam 41 exemplos e 138 variantes vinculados. O pacote instalado em projeto npm independente oferece os novos exports de CSS e JavaScript.
- O [lote de menus, painel lateral e paginação](../docs/design/menus-paineis-e-paginacao.md) acrescentou 21 exemplos e 55 variantes. Dez rotas somam 62 exemplos e 193 variantes vinculados, com documentação e downloads offline. A instalação do tarball em outro projeto npm confirmou os exports de CSS e JavaScript do módulo de navegação.
- O [lote de barras, listas e carregamento](../docs/design/barra-listas-e-carregamento.md) acrescentou 25 exemplos e 72 variantes. Treze rotas somam 87 exemplos e 265 variantes vinculados ao inventário. Os downloads incluem os módulos por família e a mídia de navegação sobre fotografia. A instalação do tarball em outro projeto npm confirmou os novos exports de CSS e JavaScript.
- O [lote de carrossel, rodapé e barras de progresso](../docs/design/carrossel-rodape-e-progresso.md) acrescentou 20 exemplos e 54 variantes. Dezesseis rotas somam 107 exemplos e 319 variantes vinculados ao inventário. As novas rotas oferecem trechos copiáveis e HTMLs autônomos. O tarball instalado em outro projeto npm resolveu os exports de CSS e JavaScript de apresentação.
- O [lote de botões, dicas e balões contextuais e tipografia](../docs/design/botoes-dicas-e-tipografia.md) acrescentou 35 exemplos e 146 variantes. Dezenove rotas somam 142 exemplos e 465 variantes vinculados ao inventário. Cada rota oferece trechos copiáveis e um HTML autônomo.
- O [lote de avatares, bloqueio e movimento](../docs/design/avatares-bloqueio-e-movimento.md) acrescentou 21 exemplos e 57 variantes. Vinte e duas rotas somam 163 exemplos e 522 variantes vinculados ao inventário. Cada nova página oferece trechos copiáveis e HTML autônomo.
- O [lote de mídia, rolagem e avaliações](../docs/design/midia-rolagem-e-avaliacoes.md) acrescentou 17 exemplos e 73 variantes. Vinte e cinco rotas somam 180 exemplos e 595 variantes vinculados ao inventário. As novas páginas oferecem trechos copiáveis e HTML autônomo.
- O CSS de tokens e o módulo de interação foram separados em pontos de entrada consumíveis. O pacote criado por `npm pack` foi instalado em outro projeto npm, que resolveu os três pontos de entrada.
- Passaram 25 testes de unidade e integração, a verificação dos módulos no Chromium e a suíte do portal. Ela cobre fluxos por teclado, axe em claro e escuro, RTL, oito larguras entre 320 e 1920 px, regras iniciais do contrato e interações nos três HTMLs renderizados com a rede desligada.
- No Firefox 159, o erro anterior “Could not find profile folder” foi resolvido com diretórios graváveis em `XDG_CONFIG_HOME` e `XDG_CACHE_HOME`. A abertura das abas no Cloud também exigiu desativar o sandbox de conteúdo do Firefox na execução isolada em loopback. O procedimento está no [guia de ambiente](ENVIRONMENT.md).
- A logomarca oficial, a revisão manual de acessibilidade, o catálogo completo e o aceite de paridade continuam pendentes. O cabeçalho mantém a marca tipográfica provisória.
- O acesso da futura sessão no workspace Business ao repositório continua a verificar no destino.

## Documentação de produto

- O [PRD](../docs/PRD.md) consolida o escopo e os 12 requisitos rastreáveis. A [especificação técnica](../docs/ESPECIFICACAO-TECNICA.md) descreve a base atual, a arquitetura de destino e os contratos de distribuição e auditoria. Ambos foram atualizados para a versão 1.8 com o marco de catálogo e os contratos de mídia, rolagem e avaliações.
- Conferidos os links locais, as contagens e os comandos dos documentos. Passaram `npm test` (25 testes), `npm run test:browser` e `npm run test:design` no Chromium.
- Na ampliação de alertas, diálogos e abas, passaram os 25 testes unitários e as duas suítes Chromium. Foram exercitados resumo de erros, foco, tela inteira, fundo estático, fluxos de diálogo, filtros de seleção múltipla e os downloads offline. A auditoria automatizada incluiu os estados de erro e diálogo aberto.
- Na entrega de sanfona, conteúdo expansível, etiquetas e avisos, passaram os 25 testes unitários e as duas suítes Chromium. Foram exercitados teclado, duplicidade de etiquetas, estados simultâneos, pausa e fechamento do aviso temporizado, resposta e desfazer, cinco posições, RTL, oito larguras e os sete HTMLs autônomos sem rede. A checagem a 320 px também abriu os detalhes da tabela e o aviso com campo de resposta.
- Na entrega de menus, painel lateral e paginação, passaram os 25 testes unitários e as duas suítes Chromium. Foram verificados teclado, atalhos, foco, filtros, posições do painel, mudança de largura, paginação de tabela, carregamento progressivo, navegação por fragmento, temas, RTL e dez downloads offline. A checagem a 320 px também abriu menu e painel e inspecionou a largura da tabela.
- Na entrega de barra, listas e carregamento passaram os 25 testes unitários e as duas suítes Chromium. Foram verificados busca local, navegação e edição, exportação, seleção, abas, estados com e sem movimento, largura estável dos botões, protocolo no campo, atualização, sincronização por linha e downloads offline. A checagem a 320 px incluiu menu aberto e sincronização ativa.

## Validação do lote de carrossel, rodapé e progresso

- O remoto `origin` apontava para `wterrazas/nexus-ui`, com `main` em `1a2544b`. O workspace iniciou sem checkout ativo. Um clone limpo nessa revisão serviu de base para o incremento.
- `npm run benchmark:examples` manteve 937 exemplos e 3.681 variantes de referência. `npm test` passou os 25 testes, e `npm run test:browser` verificou módulos, catálogo de 132 destinos e aparência no Chromium.
- A etapa Chromium 159 de `npm run test:design` passou com teclado, foco, axe em claro e escuro, RTL, movimento reduzido e oito larguras de 320 a 1920 px. Os dezesseis downloads foram abertos por `file:` com a rede desligada. O lote exercitou reprodução automática e manual, miniaturas, foco preservado, edição e inscrição no rodapé, paginação de 5 a 20 itens, ações fixas e atualização de valores de progresso.
- No Chromium 159, os três HTMLs novos também foram abertos localmente a 320 px, em tema escuro e RTL, sem requisições HTTP. Foram exercitados a navegação do carrossel, o seletor do rodapé e a ação de armazenamento.
- O bloco opcional do Firefox 159 passou separadamente com a configuração do guia de ambiente. Ele verificou alertas, diálogos, abas, carrossel, rodapé e progresso a 390 px em escuro, com interações por teclado ou ponteiro e auditoria axe. A varredura de oito larguras e os downloads offline foram executados no Chromium.
- O lote seguinte priorizou Botões, Dicas e balões contextuais e Tipografia. A revisão manual com leitor de tela, a logomarca oficial e o aceite formal por variante continuam abertos. [Roadmap](ROADMAP.md)

## Validação do lote de botões, dicas contextuais e tipografia

- O trabalho partiu de um checkout limpo da `main` em `4964eae`, confirmado no remoto `wterrazas/nexus-ui`.
- `npm run benchmark:examples` manteve 937 exemplos e 3.681 variantes de referência. `npm test` passou os 25 testes. `npm run test:browser` verificou o catálogo e a aparência no Chromium. O tarball instalado em um projeto npm separado resolveu os novos exports de CSS e JavaScript.
- `npm run test:design` passou no Chromium 159 com teclado, foco, axe em claro e escuro, RTL e oito larguras de 320 a 1920 px. A suíte abriu os 19 downloads por `file:` com a rede desligada.
- Os três downloads foram exercitados a 320 px, em escuro e RTL, sem requisições HTTP. A verificação incluiu formatação e menus, título e foco no código, Urbanist incorporada, abertura e fechamento de camadas, além de toque para abrir e dispensar dicas no Chromium.
- O bloco opcional do Firefox 159 passou separadamente com os ajustes de ambiente registrados. Foram exercitados os novos controles a 390 px em escuro e a auditoria axe.
- O lote seguinte priorizou Avatares, Bloqueio contextual e Arrastar e soltar. A revisão manual com leitor de tela, a logomarca oficial e o aceite formal de paridade continuam abertos. [Roadmap](ROADMAP.md)

## Validação do lote de avatares, bloqueio e movimento

- O trabalho partiu de um checkout limpo da `main` em `33bd5d5`, confirmado no remoto `wterrazas/nexus-ui`.
- `npm run benchmark:examples` manteve 937 exemplos e 3.681 variantes de referência. `npm test` passou os 25 testes. `npm run test:browser` verificou o catálogo e a aparência no Chromium. O tarball instalado em um projeto npm separado resolveu os exports de CSS e JavaScript de interações.
- `npm run test:design` passou no Chromium 159 com auditoria axe em claro e escuro, foco, RTL e oito larguras de 320 a 1920 px. A suíte abriu os 22 HTMLs por `file:` com a rede desligada. Foram exercitados o contador de avatares, bloqueio por cartão e por linha, progresso, cancelamento, falha e recuperação, somente leitura, diálogo modal, arraste nativo e alternância por teclado.
- Os três downloads novos funcionaram a 320 px em escuro e RTL sem requisições HTTP. A transferência entre listas por toque foi exercitada no Chromium. O bloco opcional do Firefox 159 passou em execução isolada, com os ajustes documentados no guia de ambiente.
- O lote seguinte priorizou Reprodução de mídia, Rolagem personalizada e Avaliação por estrelas. A revisão manual com leitor de tela, a logomarca oficial e o aceite formal de paridade continuam abertos. [Roadmap](ROADMAP.md)

## Validação do lote de mídia, rolagem e avaliações

- O trabalho partiu de um checkout limpo da `main` em `a2bfb5d`, confirmado no remoto `wterrazas/nexus-ui`.
- A interface compartilhada, o menu do protótipo e as telas Visão geral, Botões, Tabelas básicas, Campos e seleção e Linhas e áreas foram alinhados às imagens fornecidas. O [padrão obrigatório](../docs/design/padrao-visual-nexus.md) e o contrato visual passaram a orientar as próximas entregas. O aceite formal de paridade segue em aberto.
- Passaram `npm test` (25 testes), `npm run test:browser` e a regeneração do inventário, que preservou as 937 referências de exemplo e 3.681 variantes. O tarball resolveu os exports de CSS e ESM do novo módulo.
- `npm run test:design` passou no Chromium 159. A suíte cobriu navegação com o menu novo em desktop e celular, estrutura das telas de referência, auditoria axe em claro e escuro, foco, RTL, oito larguras de 320 a 1920 px e 28 downloads abertos por `file:` com a rede desligada.
- A verificação direcionada da interface e das novas páginas incluiu axe em claro e escuro, navegação por teclado e RTL a 320 px. Os seis novos HTMLs funcionaram localmente a 320 px em escuro e RTL, sem requisições HTTP. As cinco telas ajustadas responderam na prévia.
- No Firefox 159 do ambiente Cloud, passaram Tabelas básicas, Campos e seleção, Linhas e áreas, Rolagem personalizada e Avaliação por estrelas, com auditoria axe. O vídeo carregou os metadados e o tempo ficou parado. O mesmo ocorreu com amostras WebM em VP8 e MP4 em H.264. A validação de reprodução no Firefox segue pendente.
- O próximo lote proposto cobre Confirmações e avisos, Separadores com texto e Linha do tempo. Seguem abertos a revisão manual com leitor de tela e o recebimento da logomarca oficial. [Roadmap](ROADMAP.md)
