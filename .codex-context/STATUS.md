# Estado atual

Verificação de 3 de dezembro de 2026.

- O [catálogo](../packages/catalog/README.md) já resolve as 132 páginas planejadas, os agrupadores e os atalhos. Também fornece breadcrumbs e busca local por nome, acentos, sinônimos e categoria.
- O [serviço de aparência](../packages/appearance/README.md) aplica claro, escuro e automático e controla LTR/RTL. O teste em Chromium sincronizou as escolhas em duas abas, confirmou a persistência depois de recarregar e verificou o retorno ao modo automático após restaurar os padrões.
- A [terceira passagem](../docs/benchmark/gap-review.md) verificou 176 alvos de âncoras, incluindo cinco que precisaram de um clique para expandir o painel. Revisou os 129 controles antes ignorados, com 121 transições observadas e oito já ativos. Foram registradas 325 unidades estruturais candidatas a exemplo nos 884 grupos de 132 páginas.
- A segunda passagem permanece registrada com 792 amostras de viewport. Dos 24 cenários especializados, 23 confirmaram a expectativa. A largura do botão de carregamento da referência passou de 131,1 para 155,1 CSS px.
- O protótipo anexado foi avaliado em 14 rotas e 84 varreduras axe-core. A evidência registra achados de contraste, nome acessível e foco em regiões roláveis.
- A [revisão semântica](../docs/benchmark/example-counting.md) concluiu a contagem dos 132 destinos e 884 grupos. O inventário soma 937 exemplos e 3.681 variantes. A fila de grupos está vazia. Busca e cópia foram exercitadas nas três galerias de ícones.
- A [proposta navegável](../docs/design/proposta-visual.md) usa Bootstrap 5.3.9 e inclui catálogo, botões, validação de formulário, tabela com filtros, visão geral de operações e ajuste de aparência. As rotas fora das amostras exibem as fichas de referência.
- Os 24 testes de unidade e integração, o teste dos módulos e os fluxos da proposta passaram no Chromium quando aplicável. A proposta passou pela auditoria automatizada axe em claro e escuro e verificações de RTL e largura em oito tamanhos de 320 a 1920 px. O script de galerias confirmou 968 identificadores e exercitou busca e cópia. A revisão manual de acessibilidade e a validação em Firefox permanecem pendentes.
- A logomarca oficial, a aprovação do responsável, a implementação do catálogo completo e a verificação de paridade continuam pendentes. A marca da prévia é tipográfica e provisória.
- O acesso da futura sessão no workspace Business ao repositório continua a verificar no destino.
