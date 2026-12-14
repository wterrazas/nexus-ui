# Paridade de Avatares, Bloqueio contextual e Arrastar e soltar

Revisão de 14 de dezembro de 2026. As três rotas somam 57 variantes vinculadas. As referências `AV-M103`, `AV-M104` e `AV-M105` documentam a composição dos grupos. Os estados, as interações e o foco abaixo foram verificados no Nexus. [Inventário](../benchmark/example-inventory.json) · [Detalhes da referência](../benchmark/route-detail.json)

## Avatares

| Grupo | Verificação no Nexus |
| --- | --- |
| G1 e G2 — Tamanho, imagem, iniciais e formas | As duas escalas apresentam cinco tamanhos crescentes. As formas circular e arredondada mostram as cores, as iniciais e a imagem previstas. O retrato incorporado no HTML offline é decodificado pelo navegador. |
| G3 e G4 — Presença e grupos | Os rótulos de disponibilidade permanecem em texto. O contador de pessoas adicionais tem descrição acessível e abre a dica com foco, que pode ser fechada com Esc. |
| G5–G7 — Tabela, comentários e equipe | A tabela exibe cinco pessoas, os comentários usam dois tamanhos de avatar e a grade apresenta seis perfis. |

## Bloqueio contextual

| Grupo | Verificação no Nexus |
| --- | --- |
| G1 e G2 — Cartão e regiões pequenas | O conteúdo fica inerte durante o bloqueio. O botão de liberar recebe foco e devolve o foco ao botão de bloquear. |
| G3 — Por linha | Cada uma das três linhas pode ser bloqueada isoladamente. |
| G4 e G5 — Progresso e recuperação | A importação permite cancelar ou acompanhar a conclusão. Uma falha simulada mantém o bloqueio e oferece nova tentativa. |
| G6 e G7 — Somente leitura e página | A nota permanece habilitada para seleção enquanto estiver somente leitura. O diálogo de página mantém o foco no controle de liberação e devolve o foco ao disparador quando fecha. |

Antes do ajuste, concluir a importação tirava o foco da nota de revisão e o levava ao botão que iniciou a operação. Agora o foco só retorna ao disparador se ainda estiver dentro da região bloqueada no momento da conclusão.

## Arrastar e soltar

| Grupo | Verificação no Nexus |
| --- | --- |
| G1 — Lista | Selecionar a origem e o destino por teclado reordena a fila. Restaurar ordem recupera a sequência inicial. |
| G2 e G3 — Colunas e grade | Arrastar com ponteiro em desktop e usar os controles por teclado em tela estreita transferem ou reordenam os itens, mantendo o foco no item movido. |
| G4 — Pastas | O movimento pode ser cancelado com Esc. Selecionar o arquivo e acionar a pasta transfere o item. |
| G5 — Botões | As ações de subir e descer alteram a ordem sem arrastar. A ação inviável no limite conserva o foco e informa a indisponibilidade. |

## Execução

As 33 variantes de Avatares, 15 de Bloqueio contextual e 9 de Arrastar e soltar passaram no Chromium no catálogo e nos HTMLs sem rede, em escuro LTR a 1440 × 900 px e claro RTL a 320 × 500 px. As 12 auditorias axe passaram. O aceite formal de paridade segue em aberto. [Suíte de design](../../scripts/check-design-proposal.mjs)
