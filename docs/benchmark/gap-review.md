# Revisão de âncoras, estados e exemplos

A terceira passagem usa os links e os controles registrados nas duas passagens anteriores. Ela verifica o DOM renderizado, reabre áreas aninhadas por seus controles públicos e tenta ações locais. Requisições de envio, chamadas de dados e navegação para páginas externas são bloqueadas durante essas verificações.

## Resultados

- As 176 âncoras resolveram para um alvo único. Em 171 casos, o alvo já estava visível no DOM inicial. Nos outros cinco, o clique no link abriu o painel de destino.
- Os 129 controles antes ignorados foram revistos. O Playwright observou 121 transições, das quais 72 depois de paginar ou carregar mais itens. Os outros oito controles já apresentavam a seleção ativa.
- Foram registrados 884 grupos e 325 limites estruturais em 132 páginas. A contagem final dos exemplos e das variantes depende da revisão por finalidade dentro de cada grupo.

## Evidência

- [Âncoras](anchor-review.csv) com origem, destino, ocorrência do ID ou do nome e visibilidade inicial. Um alvo oculto pode pertencer a um painel recolhido ou a uma aba. O roteiro abre pelo link os destinos encontrados inicialmente ocultos e registra a mudança de visibilidade.
- [Controles](control-recheck.json) com comparação de estado, viewport quando aplicável e página da paginação quando o controle só aparece em outra página da lista. As transições usam como evidência o estado renderizado do controle ou painel.
- [Limites estruturais de exemplos](example-boundaries.ndjson) em NDJSON, com um registro por grupo e vínculos ao menu AVAVA e ao caminho Nexus planejado. As unidades são formulários, fieldsets, tabelas, figuras, detalhes, painéis, gráficos e mapas observados. O campo `observedVariantSignatures` aponta para a contagem de assinaturas do grupo na segunda passagem quando título e ordem coincidem. Um conjunto de botões, linhas ou gráficos pode pertencer ao mesmo exemplo ou a exemplos com finalidades diferentes. Por isso, o arquivo preserva as unidades como candidatas à revisão semântica. Os campos de paridade da [matriz](coverage-matrix.csv) permanecem pendentes.
- [Resumo](gap-summary.json) com totais de rotas, grupos, limites estruturais e estados.

## Reprodução

```bash
BENCHMARK_STRUCTURES_ONLY=1 BENCHMARK_REVIEW_OUTPUT=.benchmark/gap-structure.json npm run benchmark:review
BENCHMARK_CONTROLS_ONLY=1 BENCHMARK_REVIEW_OUTPUT=.benchmark/gap-controls.json npm run benchmark:review
npm run benchmark:review:pagination
npm run benchmark:review:anchors
npm run benchmark:review:export
```

A revisão de controles tenta desktop e celular. Para evitar interferência entre demonstrações, ela volta ao estado inicial depois de uma tentativa com interação. O roteiro de paginação avança páginas da mesma tabela ou usa o controle de carregar mais no grid e abre apenas menus de opções. Ele registra a expansão sem executar itens do menu. Use `BENCHMARK_ROUTE` para repetir uma rota específica, `BENCHMARK_CONTROL` junto dela para repetir só o controle indicado e `BENCHMARK_LIMIT` para executar um lote.
