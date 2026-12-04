# Carrossel, rodapé e barras de progresso

O catálogo acrescenta 20 exemplos e 54 variantes vinculados ao inventário. Cada página oferece um trecho HTML copiável por exemplo e um download autônomo com o tema e a direção ativos. Os HTMLs incorporam Bootstrap, tokens, estilos, módulos e, no carrossel, a fotografia criada para o Nexus UI. As demais artes do carrossel são decorativas e foram compostas em CSS.

| Página | Exemplos / variantes | Demonstrações |
| --- | ---: | --- |
| Carrossel | 5 / 16 | Legendas sobre a mídia e abaixo dela, transição por fusão, avanço manual e automático, miniaturas e atividade contextual. |
| Rodapé | 6 / 12 | Identidade e versão, nova tentativa de sincronização, tabela com 5, 10 ou 20 linhas, ações de cartão, edição com comandos fixos e inscrição em novidades. |
| Barras de progresso | 9 / 26 | Papéis de cor, alturas, legendas, listras, exportação, segmentos, tarefa com responsável, armazenamento, meta, anéis e lista. |

## Consumo

Carregue o CSS do Bootstrap na direção escolhida, `nexus-ui/tokens.css` e `nexus-ui/presentation.css`. Use `mountPresentation(root)` de `nexus-ui/presentation` depois de renderizar o HTML com a classe `nexus-presentation`. A função retorna o descarte dos listeners e temporizadores. Ao integrar o trecho de carrossel, forneça a mídia local no caminho usado pelo exemplo ou ajuste o `src`. O arquivo baixado inclui a mídia.

- Em `data-nexus-carousel`, os slides têm `data-slide`, nome numerado e `hidden` nos itens inativos. Os controles usam `data-slide-step="-1|1"` ou `data-slide-to` com índice iniciado em zero. A seleção conserva o foco no controle acionado. As setas horizontais acompanham a direção de leitura. O controle de reprodução fica antes dos slides na ordem de tabulação. Com `data-carousel-autoplay`, o avanço inicial é opcional e vem desativado em movimento reduzido. O intervalo padrão é de 5.000 ms e `data-carousel-interval` aceita valores a partir de 1.000 ms. A rotação pausa na passagem do mouse, ao ocultar a página e ao entrar com o foco. Depois do foco ou de seleção manual, a retomada depende do comando de reprodução. O status anuncia seleções quando o avanço automático está parado.
- Os rodapés usam `footer` dentro da região correspondente. `data-nexus-footer-form` simula salvamento, restauração e inscrição usando submit, reset e validação nativos. Use também `nexus-ui/navigation.css` e `mountNavigation(root)` para a tabela. O seletor opcional `data-page-size` conserva a página que contém o primeiro registro exibido e mantém o foco no seletor. A nova tentativa usa `nexus-ui/loading.css` e `mountLoading(root)`.
- As barras determinadas usam `role="progressbar"` com nome, valor e intervalo de 0 a 100. Mantenha `aria-valuenow`, o valor visível e `--nexus-progress-value` em sincronia. Os segmentos têm nomes e valores próprios e uma legenda textual. A exportação demonstra atualizações simuladas e anuncia início e fim em uma região de status. A preferência por movimento reduzido desativa as listras animadas e a fusão do carrossel.

As entradas AV-M087, AV-M090 e AV-M096 conectam exemplos e variantes a demonstrações, downloads e testes. O aceite formal de paridade permanece pendente. [Inventário](../benchmark/example-inventory.csv) · [Testes](../../scripts/check-design-proposal.mjs) · [Critérios DG-01 a DG-12](visual-quality-checklist.md)
