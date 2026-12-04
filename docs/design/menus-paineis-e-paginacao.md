# Menus suspensos, painel lateral e paginação

O lote cobre 21 exemplos e 55 variantes vinculados às rotas AV-M089, AV-M094 e AV-M095. As três páginas oferecem código copiável e um download HTML com Bootstrap local, tokens, CSS e JavaScript do componente. Os dados são fictícios e as operações de negócio são simuladas no navegador.

| Página | Exemplos / variantes | Demonstrações |
| --- | ---: | --- |
| Menus suspensos | 7 / 20 | Ações básicas, cinco alinhamentos, ações divididas por tamanho, atalhos no menu, perfil, seletor de estado e filtros independentes. |
| Painel lateral | 6 / 12 | Quatro bordas, fundo e rolagem, detalhes, filtros, comentários e painel integrado a partir de 992 px. |
| Paginação e caminho de navegação | 8 / 23 | Listas e tabela com dados por página, intervalo longo com reticências, três tamanhos ou alinhamentos, navegação adjacente, carregamento progressivo e caminhos com âncoras locais. |

## Contratos de consumo

Carregue Bootstrap na direção do documento, `nexus-ui/tokens.css` e `nexus-ui/navigation.css`. Use a classe `nexus-navigation` na raiz dos exemplos. Importe `mountNavigation` de `nexus-ui/navigation` e chame `mountNavigation(container)` após inserir a marcação. A função retornada remove listeners, encerra painéis abertos e cancela o carregamento pendente.

- **Menus.** `data-nexus-menu` agrupa o disparador `data-menu-toggle`, o painel `data-menu-panel` e a mensagem `role="status"`. Menus de ações usam `role="menuitem"` com setas, Home, End e Escape. Atalhos de ação valem com foco em um item do menu. Filtros usam um formulário com caixas de seleção e ordem de tabulação nativa. Início, fim e alinhamento seguem a direção de leitura. Em tela estreita, as posições laterais passam para baixo do disparador.
- **Painéis.** `data-nexus-drawer` associa disparador, `dialog`, botão de fechar e resultado. Painéis modais usam `showModal()`. O caso sem fundo usa `show()` e permite interação com a página. `data-lock-scroll` controla a rolagem do documento. O fundo estático mantém o painel aberto com Escape e clique externo. No painel responsivo, use uma região integrada com `data-drawer-inline` e um título programaticamente focável.
- **Paginação.** `data-nexus-pagination` associa a lista ou corpo da tabela, paginação e status. `data-per-page` indica a quantidade por página, `aria-current="page"` marca a posição nos controles numerados e os extremos desabilitam Anterior ou Próxima. A marcação de `data-nexus-load-more` inclui botão, status e progresso. Durante o carregamento o acionamento fica indisponível. Caminhos de navegação usam lista ordenada, links locais e indicação da página atual.

O vínculo de implementação preserva as variantes do inventário. A revisão de paridade ainda exige evidência de equivalência por estado, tema e largura. [Matriz do catálogo](../benchmark/example-inventory.csv) · [Critérios DG-01 a DG-12](visual-quality-checklist.md)
