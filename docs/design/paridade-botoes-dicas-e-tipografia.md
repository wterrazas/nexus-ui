# Paridade de Botões, Dicas contextuais e Tipografia

Revisão de 14 de dezembro de 2026. As três rotas somam 146 variantes vinculadas. [Inventário](../benchmark/example-inventory.json)

## Botões

A referência `AV-M086` registra nove grupos e observa uma alternância de estado e duas aberturas de menu. O cenário de carregamento da referência registrou aumento de 131,1 para 155,1 CSS px. No Nexus, a largura do botão Salvar registro se manteve durante o carregamento. [Detalhes da referência](../benchmark/route-detail.json) · [Cenários do benchmark](../benchmark/scenario-observations.json)

| Grupo | Verificação no Nexus |
| --- | --- |
| G1 e G2 — Sólidos e contorno | As ações de cada estilo respondem a Enter e mantêm o foco. |
| G3 — Tamanhos | Os três tamanhos crescem em altura nas duas apresentações e anunciam a opção acionada. |
| G4 — Ícones | As ações com rótulo ou apenas ícone têm nome acessível e feedback local. |
| G5 — Estados | Alternadores mudam o estado pressionado. Controles desabilitados permanecem indisponíveis. O botão em espera mantém a largura e o foco até a conclusão. |
| G6 — Grupos | A seleção única muda o período ou o alinhamento da prévia. |
| G7 — Menus | A ação principal do botão dividido funciona separadamente. Os menus abrem pelo teclado e executam ações. |
| G8 — Ferramentas e formulário | Negrito, itálico e sublinhado alteram a prévia. Link e mídia aparecem na composição. Salvar, cancelar e redefinir preservam a preferência esperada. |
| G9 — Largura total | As duas ações podem ser acionadas no layout estreito. |

## Dicas contextuais

A referência `AV-M100` registra oito grupos. O cenário dirigido observa dica por ponteiro e balão por clique. [Detalhes da referência](../benchmark/route-detail.json) · [Cenários do benchmark](../benchmark/scenario-observations.json)

| Grupo | Verificação no Nexus |
| --- | --- |
| G1–G4 — Direções, ferramentas, identidade e nomes longos | As dicas associam a descrição acessível ao controle e aparecem com foco ou ponteiro. Escape fecha a dica. |
| G5 — Ação desabilitada e campo | O invólucro com foco informa o motivo da indisponibilidade. O botão de ajuda revela a instrução do protocolo. |
| G6 — Balões por direção | Os quatro balões permanecem nos limites da janela e o disparador acompanha a abertura em `aria-expanded`. |
| G7 — Gatilhos | Os controles por clique abrem e fecham. O balão de atualização permanece aberto ao receber clique com foco e ponteiro. No Chromium com toque emulado, dois toques abrem e fecham esse balão. |
| G8 — Tabela | As duas dicas e os dois balões se associam aos controles da linha correspondente e podem ser fechados pelo teclado. |

## Tipografia

A referência `AV-M101` registra a composição de nove grupos. No Nexus foram verificadas as seis escalas de títulos, os destaques, os nove tratamentos de texto na linha, as citações com autoria, os quatro estilos de listas, os cinco pares de termos e valores e o texto técnico. Os utilitários cobrem cor, peso, tamanho, capitalização e truncamento. O teste verifica Urbanist carregada, o bloco JSON rolável pelo teclado em tela estreita e a estrutura da composição editorial. [Detalhes da referência](../benchmark/route-detail.json)

## Execução

As 54 variantes de Botões, 30 de Dicas contextuais e 62 de Tipografia passaram no Chromium no catálogo e nos HTMLs sem rede, em escuro LTR a 1440 × 900 px e claro RTL a 320 × 500 px. As 16 auditorias axe passaram. O aceite formal de paridade segue em aberto. [Suíte de design](../../scripts/check-design-proposal.mjs)
