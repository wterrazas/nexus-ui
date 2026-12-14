# Paridade de Reprodução de mídia, Rolagem personalizada e Avaliação por estrelas

Revisão de 14 de dezembro de 2026. As três rotas somam 73 variantes vinculadas. [Inventário](../benchmark/example-inventory.json)

## Reprodução de mídia

A referência `AV-M106` documenta quatro grupos e registra quatro aberturas do diálogo de mídia. As operações abaixo foram verificadas no Nexus. [Detalhes da referência](../benchmark/route-detail.json)

| Grupo | Verificação no Nexus |
| --- | --- |
| G1 — Reprodutor | Reprodução, pausa, busca por tempo, volume, silêncio e velocidade respondem aos controles. A janela flutuante fecha com Esc. A tela inteira funciona no catálogo quando o navegador a disponibiliza. |
| G2 — Comentários | Os três atalhos posicionam o vídeo em 4, 8 e 12 s. Aprovar e solicitar alteração atualizam a decisão exibida. |
| G3 — Capítulos | Os quatro capítulos levam a seus tempos iniciais. A tela inteira do reprodutor mínimo também foi verificada no catálogo. |
| G4 — Clipes | Os quatro botões abrem os trechos esperados. A pausa fixa a posição final no limite do clipe. Ao retomar no fim, ele volta ao início do trecho. O fechamento pausa o vídeo e devolve o foco ao botão de abertura. |

O segundo clipe, delimitado entre 8 e 12 s, parava por volta de 12,09 s. Após o ajuste, três repetições terminaram em 12,00 s. O fechamento passou a pausar o vídeo e devolver o foco no próprio comando, evitando que um evento anterior interfira na abertura do clipe seguinte.

## Rolagem personalizada

A referência `AV-M107` documenta cinco grupos. No Nexus, os atalhos e o teclado alcançaram início e fim da lista. A tabela respondeu aos dois eixos, e a faixa respeitou a direção de leitura. Enviar uma mensagem acrescentou uma entrada ao histórico e preservou o foco no campo. O indicador persistente acompanhou o início e o fim, e a lista de trilho largo preservou a largura padrão do navegador. [Detalhes da referência](../benchmark/route-detail.json)

## Avaliação por estrelas

A referência `AV-M108` documenta seis grupos. No Nexus, as duas entradas editáveis aceitaram as cinco notas, e a avaliação entregue conservou seu valor e seus controles desabilitados. A leitura representou notas inteiras e frações, incluindo os ícones alternativos. Foram conferidos os cinco valores do resumo, as quatro avaliações recentes, a imagem anexada, a média dos quatro critérios e todas as opções da escala de recomendação de 0 a 10. [Detalhes da referência](../benchmark/route-detail.json)

## Execução

As 21 variantes de Reprodução de mídia, as 9 de Rolagem personalizada e as 43 de Avaliação por estrelas passaram no Chromium no catálogo e nos HTMLs sem rede, em escuro LTR a 1440 × 900 px e claro RTL a 320 × 500 px. As 12 auditorias axe passaram. A reprodução no Firefox Cloud e o aceite formal de paridade seguem pendentes. [Suíte de design](../../scripts/check-design-proposal.mjs)
