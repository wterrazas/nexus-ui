# Botões, dicas contextuais e tipografia

O catálogo acrescenta 35 exemplos e 146 variantes vinculados ao inventário. Cada página oferece trechos HTML copiáveis e um download autônomo com o tema e a direção ativos.

| Página | Exemplos / variantes | Demonstrações |
| --- | ---: | --- |
| Botões | 13 / 54 | Hierarquia original, ações sólidas e com contorno, tamanhos, ícones, estados, seleção de alinhamento e período, menus, barra de ferramentas, formulário e largura total. |
| Dicas e balões contextuais | 9 / 30 | Direções, ferramentas, identidade, truncamento, ações desabilitadas, ajuda em campos, balões com diferentes gatilhos e tabela de indicadores. |
| Tipografia | 13 / 62 | Escala, destaque, formatação semântica, citações, listas, código, utilitários e composição editorial. |

## Consumo

Carregue Bootstrap na direção escolhida, `nexus-ui/tokens.css` e `nexus-ui/interface.css`. Os controles e o foco usam os tokens de aparência em `.nexus-interface`. Importe `mountInterface(root)` de `nexus-ui/interface` após inserir a marcação. A função retorna um descarte de listeners e temporizadores e fecha dicas e balões abertos pelo módulo.

- **Botões.** Use `data-control-tone` e o atributo opcional `data-control-outline` para aplicar o papel visual. Os botões com ícone e sem rótulo visível têm nome acessível. Os estados alternáveis usam `aria-pressed` e as opções exclusivas usam rádios nativos. A amostra de processamento reserva espaço para o indicador e reutiliza `mountLoading(root)` e `nexus-ui/loading.css`. Os menus usam `mountNavigation(root)`, `nexus-ui/navigation.css` e a classe `.nexus-navigation`. Edição e envio usam dados locais. A foto do exemplo de mídia está incorporada ao download.
- **Dicas e balões.** Use `data-nexus-context` para agrupar a origem `data-context-trigger` e seu painel. Dicas usam `popover="manual"`, `role="tooltip"` e `aria-describedby` no elemento descrito. Abrem por foco ou ponteiro e aceitam Escape. Os balões usam `popover="auto"` e um botão com `popovertarget` e `aria-controls`. O navegador gerencia o fechamento por Escape e clique fora. O módulo atualiza `aria-expanded` e posiciona o painel. `data-context-side` aceita `top`, `right`, `bottom` e `left`. As direções são físicas e usam o lado oposto ou outro lado livre quando necessário. Os textos essenciais do formulário ficam visíveis junto ao campo.
- **Tipografia.** A classe `.nexus-type` usa Urbanist Variable com fallback do sistema. Escolha o nível semântico dos títulos pela estrutura do documento. As classes da escala visual podem ser aplicadas independentemente do nível. Região de código rolável tem nome acessível e foco por teclado. O HTML autônomo incorpora a fonte e sua licença.

As entradas AV-M086, AV-M100 e AV-M101 conectam exemplos e variantes a demonstrações, downloads e testes. O aceite formal de paridade permanece pendente. [Inventário](../benchmark/example-inventory.csv) · [Testes](../../scripts/check-design-proposal.mjs) · [Critérios DG-01 a DG-12](visual-quality-checklist.md)
