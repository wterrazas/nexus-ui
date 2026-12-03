# Segunda passagem do benchmark

A primeira passagem identificou os documentos. A segunda produziu 792 amostras de 132 rotas em três viewports e dois temas. Observou 314 transições em controles nativos ou Bootstrap e identificou 129 controles que o roteiro genérico deixou de acionar. Dos 19 cenários dirigidos, 18 confirmaram a expectativa e um registrou divergência.

## Captura por rota

`npm run benchmark:detail` visita os documentos canônicos do [inventário visual](visual-observations.json) em Chromium. Abre um contexto para claro e outro para escuro, selecionando o tema na página pública. Em cada documento mede as larguras da janela, do documento e do conteúdo em 1440×960, 768×1024 e 390×844. Registra ainda quantas tabelas visíveis e quantos contêineres de gráficos encontrou.

O inventário estrutural observa cartões visíveis de primeiro nível na área principal. Em páginas sem cartões, usa a região principal como uma unidade. Cada grupo mantém seu título quando disponível e organiza elementos visíveis por tipo, assinatura de classe, tamanho e atributos de estado. Uma assinatura pode ocorrer várias vezes com a mesma função. Esses registros são candidatos para a contagem dos exemplos e para definir requisitos de variantes.

No desktop escuro, o roteiro exercita controles Bootstrap e `details` acessíveis e não submetíveis. Para cada controle registra estado inicial, transição observada ou motivo da pendência. Na abertura de diálogos e painéis tenta o controle de fechamento do próprio exemplo; nos menus suspensos usa Escape. Trata transições sem mudança, controles ignorados e falhas de execução como resultados distintos. Uma transição observada cobre o comportamento verificado naquele contexto. A verificação funcional em celular, tablet e claro continua registrada como trabalho adicional.

## Cenários com critério de resultado

`npm run benchmark:scenarios` percorre fluxos que exigem seletores e verificações próprios. Cada caso usa uma sessão descartável, dados sintéticos quando precisa preencher campos e valida um efeito observável. A automação restringe a navegação às páginas previstas e permite requisições de leitura. A largura do botão de carregamento passou de 131,1 para 155,1 CSS px na referência, apesar da descrição de largura fixa. O registro sinaliza a divergência para que o componente próprio preserve a largura durante o carregamento. A rodada mais recente executou 24 cenários, com 23 comportamentos observados e uma divergência de largura no botão em carregamento. Os cinco cenários acrescentados conferiram lista dependente, seleção coletiva com estado indeterminado, interruptor com dependências, inclusão e remoção de anexos fictícios e visibilidade da senha sem autenticação. Os cenários estão no [registro de resultados](scenario-observations.json).

## Artefatos e retomada

- [Resumo da segunda passagem](detail-summary.json) e [índice por rota](route-detail-index.csv).
- [Evidência dos grupos e estados por rota](route-detail.json). As chaves `G…` e `T…` identificam a ordem observada dentro de cada documento. Use o título e o controle para recadastrar o item se a demonstração mudar.
- [Revisão inicial de grupos e variantes](reviewed-groups.md) para exemplos de interface, formulários e visualização de dados.
- [Matriz de cobertura](coverage-matrix.csv) com os destinos planejados. Os campos de contagem confirmada permanecem disponíveis para a validação individual.
- [Navegação proposta](../design/catalog-navigation.json) com IDs semânticos e referência ao menu original.

O checkpoint bruto fica em `.benchmark/examples.json`. Em um clone limpo, copie `docs/benchmark/route-detail.json` para esse caminho para retomar o estado registrado. A exportação usa os cenários de `.benchmark/scenarios.json`, que podem ser recuperados de `docs/benchmark/scenario-observations.json`. Use `BENCHMARK_LIMIT` para trabalhar em lotes ou `BENCHMARK_ROUTE=ui-buttons.html` para focar uma página. Um `BENCHMARK_DETAIL_OUTPUT` diferente permite repetir rotas já presentes no checkpoint. `BENCHMARK_RETRY_FAILED=1` repete rotas com erros de navegação ou interação. `BENCHMARK_SCENARIO` repete um cenário especializado pelo seu identificador e conserva os demais resultados no arquivo local. Após rodar os cenários e a segunda passagem, execute `npm run benchmark:detail:export` para atualizar as evidências. Use `BENCHMARK_DETAIL_SCREENSHOTS=1` para capturas de página inteira no diretório local do checkpoint. Se reconstruir a primeira passagem com `benchmark:export`, execute também a exportação detalhada para recompor a matriz com os destinos em português.

## Acessibilidade do protótipo anexado

O script do protótipo também executa axe-core 4.14.1 com regras WCAG A e AA em cada combinação de rota, viewport e tema. Fez 84 varreduras sem exceções JavaScript. O [registro do axe](prototype-accessibility.json) contabiliza nós e mostra até três seletores por regra e amostra.

| Regra sinalizada | Amostras com achado | Ocorrências de nós nas amostras |
| --- | ---: | ---: |
| Contraste de cor | 43 | 257 |
| Divergência entre texto visível e nome acessível | 28 | 28 |
| Região rolável sem acesso adequado ao foco | 6 | 20 |

Um mesmo elemento pode aparecer em vários viewports e modos. Há ainda resultados que o axe classificou como inconclusivos, principalmente de contraste. Na implementação própria, teste os textos auxiliares sobre superfícies de destaque, alinhe nome acessível a rótulos visíveis e revise navegação de regiões roláveis por teclado. Combine a automação com a inspeção manual de zoom, leitor de tela, foco, gráficos e combinações de estados.

## Pares de cor observados

Os pares sólidos medidos em [control-observations.json](control-observations.json) foram avaliados pela luminância relativa WCAG. Os resultados ajudam a revisar os papéis de conteúdo e ação. Gradientes, transparência, foco, desabilitado e componentes compostos exigem verificação na superfície e no estado específicos.

| Papel observado | Primeiro plano | Fundo | Contraste |
| --- | --- | --- | --- |
| Texto do canvas escuro | `#eef0f5` | `#11131a` | 16,27:1 |
| Texto do canvas claro | `#11131a` | `#e8ecf1` | 15,64:1 |
| Texto da ação primária | `#11131a` | `#9adbe6` | 12,06:1 |
| Texto da ação primária em hover | `#11131a` | `#a9e0ea` | 12,84:1 |
| Texto do campo claro | `#11131a` | `#ffffff` | 18,55:1 |

## Validação de paridade

A revisão por amostra deve agrupar os exemplos que têm a mesma finalidade, contar as variações apresentadas, checar âncoras com conteúdo relevante e identificar plugins ou estados ainda sem cenário. A evidência dos três viewports serve para priorizar páginas com overflow e conferir o agrupamento. Vincule cada caso validado ao destino Nexus e mais tarde ao teste e ao snippet do componente.
