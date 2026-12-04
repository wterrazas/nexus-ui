# Barra de navegação, grupos de itens e carregamento

As três rotas acrescentam 25 exemplos e 72 variantes vinculados ao inventário. O catálogo oferece HTML copiável e um download autônomo por família. Os downloads incluem Bootstrap, CSS, JavaScript e os recursos usados na demonstração. As operações de edição, busca, consulta e processamento usam dados locais ou simulados.

| Página | Exemplos / variantes | Demonstrações |
| --- | ---: | --- |
| Barra de navegação | 7 / 28 | Aplicação com busca e menu, mídia, contexto de projeto, prévia e publicação, ações em lote, identidade e navegação lateral. |
| Grupos de itens | 10 / 14 | Arquivos, etapas, tarefas, links e ações, pessoas, seleção múltipla e única, contagens, organização responsiva e abas. |
| Indicadores de carregamento | 8 / 30 | Borda, pulsação, cores, tamanhos e alinhamentos. Feedback de processamento em botões, campo de consulta, painel e linhas de tabela. |

A [imagem demonstrativa](../../apps/design-proposal/assets/workspace-courtyard.webp) foi gerada para esta entrega. É decorativa e fica incorporada ao HTML baixado. O texto da barra mantém uma superfície própria de alto contraste.

## Contratos de consumo

- **Barra.** Carregue `nexus-ui/navigation.css` e use `mountNavigation(root)` de `nexus-ui/navigation`. Em `data-nexus-workspace`, os links apontam para regiões identificadas por ID. A inicialização conserva o destino ativo com `aria-current="location"` e envia o foco à região acionada. Buscas locais usam os nomes das regiões e os resultados são anunciados. O botão Baixar gera um CSV local com os protocolos do exemplo.
- **Grupos.** Use listas e controles nativos do Bootstrap junto aos estilos de navegação. `data-nexus-selection` anuncia as escolhas de checkboxes e rádios. A variante por abas combina `mountNavigation` com `mountFeedback` e o CSS do módulo de feedback.
- **Carregamento.** Use `nexus-ui/loading.css` com Bootstrap e importe `mountLoading(root)` de `nexus-ui/loading`. O gatilho, a região processada, o indicador e a mensagem têm seletores próprios em `data-nexus-loading`. `aria-busy` indica processamento, `aria-disabled` bloqueia ativações repetidas sem remover o foco e uma região de status anuncia início e fim. O campo de consulta fica somente leitura durante a operação. A preferência por movimento reduzido interrompe a animação e mantém indicador e texto visíveis. O cleanup cancela os temporizadores e encerra o estado de espera.

As entradas AV-M091, AV-M093 e AV-M097 relacionam cada exemplo ao código, download e teste. A revisão formal de paridade exige evidências comparativas adicionais por variante. [Inventário](../benchmark/example-inventory.csv) · [Critérios DG-01 a DG-12](visual-quality-checklist.md)
