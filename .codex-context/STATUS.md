# Estado atual

Verificação de 3 de dezembro de 2026.

- O [catálogo](../packages/catalog/README.md) já resolve as 132 páginas planejadas, os agrupadores e os atalhos. Também fornece breadcrumbs e busca local por nome, acentos, sinônimos e categoria.
- O [serviço de aparência](../packages/appearance/README.md) aplica claro, escuro e automático e controla LTR/RTL. O teste em Chromium sincronizou as escolhas em duas abas, confirmou a persistência depois de recarregar e verificou o retorno ao modo automático após restaurar os padrões.
- A [terceira passagem](../docs/benchmark/gap-review.md) verificou 176 alvos de âncoras, incluindo cinco que precisaram de um clique para expandir o painel. Revisou os 129 controles antes ignorados, com 121 transições observadas e oito já ativos. Foram registradas 325 unidades estruturais candidatas a exemplo nos 884 grupos de 132 páginas.
- A segunda passagem permanece registrada com 792 amostras de viewport. Dos 24 cenários especializados, 23 confirmaram a expectativa. A largura do botão de carregamento da referência passou de 131,1 para 155,1 CSS px.
- O protótipo anexado foi avaliado em 14 rotas e 84 varreduras axe-core. A evidência registra achados de contraste, nome acessível e foco em regiões roláveis.
- A [revisão semântica](../docs/benchmark/example-counting.md) atualizou a matriz com a contagem de 78 destinos, 455 grupos revisados, 469 exemplos e 1.519 variantes. A [fila de revisão](../docs/benchmark/example-review-queue.csv) tem 429 grupos em 54 destinos.
- O catálogo consulta o manifesto dos exemplos por ID e rota canônica. A integração visual, os snippets do produto e a confirmação de paridade seguem pendentes. A apresentação da proposta navegável e o aceite visual precedem a expansão do portal.
- O acesso da futura sessão no workspace Business ao repositório continua a verificar no destino.
