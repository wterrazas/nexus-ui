# Paridade de Etiquetas e Conteúdo expansível

Revisão de 14 de dezembro de 2026. As rotas `/catalogo/componentes/interface/etiquetas` e `/catalogo/componentes/interface/conteudo-expansivel` somam 47 variantes vinculadas. [Inventário](../benchmark/example-inventory.json)

## Etiquetas de status

A referência `AV-M085` documenta a composição dos sete grupos. O inventário também registra adição e remoção em contexto. A execução automatizada da referência contém evidência estrutural para esta família. [Detalhes da referência](../benchmark/route-detail.json)

| Grupo | Verificação no Nexus |
| --- | --- |
| G1 — Sólidas | Sete estados com rótulos visíveis. |
| G2 — Suaves | Seis estados usam o estilo suave. |
| G3 — Cápsulas e ícones | Quatro cápsulas e quatro etiquetas com ícones. Os ícones decorativos ficam fora da árvore de acessibilidade. |
| G4 — Contadores | Cinco quantidades aparecem junto aos respectivos estados. |
| G5 — Títulos e rótulos | Cinco etiquetas aparecem nos contextos esperados. O estado do protocolo integra o rótulo acessível do campo. |
| G6 — Tags | As três tags iniciais são removíveis por teclado. O campo rejeita valores vazios e duplicados, exibe texto literal e recupera o foco após a última remoção. |
| G7 — Tabela | As quatro linhas mantêm uma etiqueta com texto na coluna de situação. |

Uma etiqueta de 48 caracteres sem espaços aumentava a largura rolável do catálogo de 320 para 654 px em RTL. A mensagem de status passou a quebrar palavras longas. O teste confirma que a página cabe na janela e que o botão de remover continua inteiramente visível ao trazer a etiqueta para a área de visualização.

## Conteúdo expansível

| Grupo da referência `AV-M088` | Verificação no Nexus |
| --- | --- |
| G1 — Botão e link | Os dois controles alternam o painel e sincronizam `aria-expanded`. O link com papel de botão responde a Enter e Espaço. |
| G2 — Horizontal | A borda acompanha o início da linha. A abertura ocorre sem animação quando a preferência de movimento reduzido está ativa. |
| G3 — Múltiplos alvos | Os dois painéis podem ser alternados separadamente ou juntos. O estado anunciado pelo controle conjunto acompanha a visibilidade dos dois painéis. |
| G4 — Exibir mais | O controle troca de rótulo ao abrir e fechar, mantendo o foco. |
| G5 — Detalhes abaixo da linha | A linha adicional aparece na própria tabela e ocupa as duas colunas. |
| G6 — Opções avançadas | Tab passa do controle para a observação quando o painel está aberto. O valor digitado permanece após fechar e reabrir. |

O benchmark registra oito mudanças de estado de alvos individuais. A tentativa de acionar o seletor de classe dos dois painéis juntos foi pulada pelo coletor. O comportamento conjunto da tabela acima foi verificado no Nexus. [Detalhes da referência](../benchmark/route-detail.json)

## Execução

As 38 variantes de Etiquetas e as 9 de Conteúdo expansível passaram no Chromium, no catálogo e nos HTMLs com rede desligada, em escuro LTR a 1440 × 900 px e claro RTL a 320 × 500 px. As oito auditorias axe da rodada passaram. O aceite formal de paridade segue em aberto. [Suíte de design](../../scripts/check-design-proposal.mjs)
