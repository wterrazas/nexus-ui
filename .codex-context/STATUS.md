# Estado atual

Verificação de 3 de dezembro de 2026.

- O [catálogo](../packages/catalog/README.md) já resolve as 132 páginas planejadas, os agrupadores e os atalhos. Também fornece breadcrumbs e busca local por nome, acentos, sinônimos e categoria.
- O [serviço de aparência](../packages/appearance/README.md) aplica claro, escuro e automático e controla LTR/RTL. O teste em Chromium sincronizou as escolhas em duas abas, confirmou a persistência depois de recarregar e verificou o retorno ao modo automático após restaurar os padrões.
- A [terceira passagem](../docs/benchmark/gap-review.md) verificou 176 alvos de âncoras, incluindo cinco que precisaram de um clique para expandir o painel. Revisou os 129 controles antes ignorados, com 121 transições observadas e oito já ativos. Foram registradas 325 unidades estruturais candidatas a exemplo nos 884 grupos de 132 páginas.
- A segunda passagem permanece registrada com 792 amostras de viewport. Dos 24 cenários especializados, 23 confirmaram a expectativa. A largura do botão de carregamento da referência passou de 131,1 para 155,1 CSS px.
- O protótipo anexado foi avaliado em 14 rotas e 84 varreduras axe-core. A evidência registra achados de contraste, nome acessível e foco em regiões roláveis.
- A [revisão semântica](../docs/benchmark/example-counting.md) concluiu a contagem dos 132 destinos e 884 grupos. O inventário soma 937 exemplos e 3.681 variantes. A fila de grupos está vazia. Busca e cópia foram exercitadas nas três galerias de ícones.
- O responsável autorizou o avanço com a [direção visual navegável](../docs/design/proposta-visual.md). O [contrato visual](../docs/benchmark/visual-contract.json) registra o escopo da decisão e três regras iniciais de cor, tipografia e botão principal.
- O [lote de alertas, diálogos e abas](../docs/design/componentes-feedback.md) cobre as contagens do inventário dessas três rotas, com 18 exemplos e 61 variantes vinculados ao código, a snippets, aos downloads e aos testes. O aceite de paridade visual e funcional por variante segue pendente. O total de referência cobre 937 exemplos e 3.681 variantes.
- O [lote de sanfona, conteúdo expansível, etiquetas e avisos](../docs/design/paineis-etiquetas-e-avisos.md) acrescentou 23 exemplos e 77 variantes vinculados ao inventário. As sete rotas de componentes entregues somam 41 exemplos e 138 variantes vinculados. O pacote instalado em projeto npm independente oferece os novos exports de CSS e JavaScript.
- O CSS de tokens e o módulo de interação foram separados em pontos de entrada consumíveis. O pacote criado por `npm pack` foi instalado em outro projeto npm, que resolveu os três pontos de entrada.
- Passaram 25 testes de unidade e integração, a verificação dos módulos no Chromium e a suíte do portal. Ela cobre fluxos por teclado, axe em claro e escuro, RTL, oito larguras entre 320 e 1920 px, regras iniciais do contrato e interações nos três HTMLs renderizados com a rede desligada.
- O Playwright instalou Firefox 159, mas o navegador terminou ao iniciar com “Could not find profile folder”. A tentativa com perfil persistente em uma pasta gravável teve o mesmo resultado. A suíte opcional do Firefox fica disponível para outra sessão.
- A logomarca oficial, a revisão manual de acessibilidade, o catálogo completo e o aceite de paridade continuam pendentes. O cabeçalho mantém a marca tipográfica provisória.
- O acesso da futura sessão no workspace Business ao repositório continua a verificar no destino.

## Documentação de produto

- O [PRD](../docs/PRD.md) consolida o escopo e os 12 requisitos rastreáveis. A [especificação técnica](../docs/ESPECIFICACAO-TECNICA.md) descreve a base atual, a arquitetura de destino e os contratos de distribuição e auditoria. Ambos foram atualizados para a versão 1.2 com o marco de catálogo e os novos contratos de consumo.
- Conferidos os links locais, as contagens e os comandos dos documentos. Passaram `npm test` (25 testes), `npm run test:browser` e `npm run test:design` no Chromium.
- Na ampliação de alertas, diálogos e abas, passaram os 25 testes unitários e as duas suítes Chromium. Foram exercitados resumo de erros, foco, tela inteira, fundo estático, fluxos de diálogo, filtros de seleção múltipla e os downloads offline. A auditoria automatizada incluiu os estados de erro e diálogo aberto.
- Na entrega de sanfona, conteúdo expansível, etiquetas e avisos, passaram os 25 testes unitários e as duas suítes Chromium. Foram exercitados teclado, duplicidade de etiquetas, estados simultâneos, pausa e fechamento do aviso temporizado, resposta e desfazer, cinco posições, RTL, oito larguras e os sete HTMLs autônomos sem rede. A checagem a 320 px também abriu os detalhes da tabela e o aviso com campo de resposta.
