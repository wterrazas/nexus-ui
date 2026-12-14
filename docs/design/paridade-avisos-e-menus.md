# Paridade de Avisos temporários e Menus

Revisão de 14 de dezembro de 2026. As rotas `/catalogo/componentes/interface/avisos-temporarios` e `/catalogo/componentes/interface/menus` somam 36 variantes vinculadas. [Inventário](../benchmark/example-inventory.json)

## Avisos temporários

A referência `AV-M099` registra quatro grupos e um cenário de exibição e fechamento local. O relógio simulado, os fluxos de resposta e as medições de posição abaixo são verificações do Nexus. [Detalhes da referência](../benchmark/route-detail.json) · [Cenários do benchmark](../benchmark/scenario-observations.json)

| Grupo | Verificação no Nexus |
| --- | --- |
| G1 — Básicos | O aviso com título apresenta mensagem e fechamento. O compacto pausa a contagem enquanto recebe foco ou ponteiro e expira após sair desses estados. |
| G2 — Cores | Sucesso, atenção e falha exibem textos distintos e podem ser fechados por teclado. |
| G3 — Ações | Responder e adiar encerram o aviso de comentário. Desfazer recupera a minuta. O foco retorna ao disparador após concluir a resposta ou fechar com o teclado. |
| G4 — Disparos e posições | Os quatro disparadores exibem seus avisos. As cinco posições foram medidas na janela em LTR e RTL. |

## Menus suspensos

A referência `AV-M089` registra sete grupos e 14 aberturas de menus. As verificações de foco, atalhos e filtros abaixo são evidência do Nexus. [Detalhes da referência](../benchmark/route-detail.json)

| Grupo | Verificação no Nexus |
| --- | --- |
| G1 — Básicos | Os três disparadores abrem o painel e focam a primeira ação. Um segundo clique fecha e devolve o foco ao disparador. |
| G2 — Direção | Os cinco arranjos abrem. A suíte verifica a abertura superior em desktop e a posição dos painéis disponíveis na janela. |
| G3 — Botões divididos | Os três tamanhos separam Enviar das ações alternativas. Seta para cima abre com foco no último item, e Home leva ao primeiro. |
| G4 — Conteúdo | As seis ações atualizam o status. Renomear e Duplicar respondem aos atalhos enquanto o menu está aberto. Escape fecha o painel e retorna o foco. |
| G5 — Perfil | A identificação da pessoa e a equipe aparecem no painel acima das ações. |
| G6 — Estado | A seleção atualiza o nome do disparador e devolve o foco. |
| G7 — Filtros | O painel recebe foco na primeira caixa, aplica as opções selecionadas e volta ao disparador. Shift+Tab da primeira caixa fecha o painel. |

Um clique no disparador aberto podia fechar o menu ao mover o foco e reabri-lo no mesmo gesto. O fechamento agora ocorre ao clicar novamente ou ao usar Shift+Tab para retornar ao disparador. Perto da borda inferior, o menu de filtros também podia cobrir seu disparador. O painel usa o espaço disponível acima ou abaixo e rola internamente quando necessário.

## Execução

As 16 variantes de Avisos e as 20 de Menus passaram no Chromium, no catálogo e nos HTMLs sem rede, em escuro LTR a 1440 × 900 px e claro RTL a 320 × 500 px. As oito auditorias axe da rodada passaram. O aceite formal de paridade segue em aberto. [Suíte de design](../../scripts/check-design-proposal.mjs)
