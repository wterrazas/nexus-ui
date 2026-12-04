# Avatares, bloqueio contextual e arrastar e soltar

O catálogo acrescenta 21 exemplos e 57 variantes vinculados ao inventário. Cada página oferece trechos HTML copiáveis e um download autônomo com o tema e a direção ativos.

| Página | Exemplos / variantes | Demonstrações |
| --- | ---: | --- |
| Avatares | 9 / 33 | Retratos, iniciais, formas, tamanhos, presença, grupos com contador, tabela, comentários e grade de equipe. |
| Bloqueio contextual | 7 / 15 | Cartão, ações pequenas, linhas independentes, progresso cancelável, falha recuperável, somente leitura e diálogo de página. |
| Arrastar e soltar | 5 / 9 | Ordenação em lista ou grade, transferência entre listas, movimentação de arquivo e ordenação por botões. |

## Consumo

Carregue Bootstrap na direção escolhida, `nexus-ui/tokens.css` e `nexus-ui/interactions.css`. Importe `mountInteractions(root)` de `nexus-ui/interactions` para inicializar bloqueios e movimentação. O descarte remove os listeners, cancela temporizadores e libera regiões bloqueadas pelo módulo.

- **Avatares.** Use `.nexus-avatar` com `data-size`, `data-shape` e `data-tone` para definir a apresentação. A marcação fornece o nome acessível quando o avatar identifica a pessoa por si só. Use `aria-hidden="true"` quando o nome estiver junto à imagem. Expresse presença com texto além da cor. Os retratos fictícios gerados para esta demonstração estão agrupados em um WebP local e ficam incorporados no download. O contador reutiliza `mountInterface(root)` e `nexus-ui/interface.css` para apresentar os nomes adicionais.
- **Bloqueio.** Em `data-nexus-block`, o alvo `data-block-content` fica `inert` durante o bloqueio. Liberação, cancelamento e status ficam fora desse alvo. A liberação devolve o foco ao disparador. Em `data-nexus-block="readonly"`, campos textuais permanecem selecionáveis e voltam ao estado anterior ao liberar. As operações de progresso e recuperação são simulações locais. `data-nexus-page-block` usa um diálogo modal nativo com fechamento por Escape ou pelo botão de liberação.
- **Movimentação.** Marque os itens com `data-move-item` e os destinos com `data-move-list`. Pelo ponteiro, arraste a alça para inserir antes de outro item. Use o botão Soltar para inserir no final da lista. Com teclado ou toque, selecione o item e acione o destino. Escape cancela a seleção. A alternativa por botões muda uma posição por vez. As ações preservam o foco no item movido e anunciam a lista e a posição resultantes. As mudanças ficam na demonstração atual.

As entradas AV-M103, AV-M104 e AV-M105 conectam exemplos e variantes a demonstrações, downloads e testes. O aceite formal de paridade permanece pendente. [Inventário](../benchmark/example-inventory.csv) · [Testes](../../scripts/check-design-proposal.mjs) · [Critérios DG-01 a DG-12](visual-quality-checklist.md)
