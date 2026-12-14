# Paridade de Indicadores de carregamento e Barras de progresso

Revisão de 14 de dezembro de 2026. As rotas `/catalogo/componentes/interface/carregamento` e `/catalogo/componentes/interface/progresso` somam 56 variantes vinculadas. [Inventário](../benchmark/example-inventory.json)

## Indicadores de carregamento

A referência `AV-M097` documenta a composição de oito grupos. Os estados e as interações abaixo foram verificados no Nexus. [Detalhes da referência](../benchmark/route-detail.json)

| Grupo | Verificação no Nexus |
| --- | --- |
| G1 e G2 — Borda e pulsação | As duas galerias exibem sete papéis identificados por texto. Os indicadores decorativos ficam fora da árvore de acessibilidade. A preferência de movimento reduzido desativa a animação. |
| G3 e G4 — Tamanho e alinhamento | Os dois tipos apresentam três tamanhos crescentes. Os exemplos de alinhamento preservam os rótulos das operações. |
| G5 — Botões | As três ações mantêm a largura do botão e seu foco enquanto estão em andamento. O estado ocupado é anunciado, o acionamento repetido é ignorado e a mensagem de conclusão aparece. |
| G6 — Campo | Uma consulta vazia informa o erro no campo. Durante uma consulta válida, o campo preserva o foco e fica temporariamente somente leitura. |
| G7 — Atualização | O painel preserva o total de 12 protocolos durante a espera e passa para 14 ao concluir. |
| G8 — Linhas | As três linhas da tabela apresentam seus próprios estados de espera e mensagens de conclusão. |

## Barras de progresso

A referência `AV-M096` documenta a composição de nove grupos. Os valores anunciados e as ações abaixo foram verificados no Nexus. [Detalhes da referência](../benchmark/route-detail.json)

| Grupo | Verificação no Nexus |
| --- | --- |
| G1 e G2 — Cores, alturas e rótulos | Cinco papéis e quatro variantes de altura mantêm rótulo, valor acessível e medida da barra em sincronia. |
| G3 — Listras e animação | Validação e revisão mostram listras estáticas. A exportação avança de 0 a 100%, mantém o foco no controle e respeita a preferência de movimento reduzido. |
| G4 — Segmentos | Os quatro segmentos da distribuição de faturas expõem seus nomes e valores. |
| G5–G7 — Tarefa, armazenamento e meta | As três barras apresentam o contexto da tarefa, do armazenamento e da meta. Limpar temporários reduz o valor acessível e visual de 82% para 64%. |
| G8 e G9 — Anéis e lista | Três anéis e quatro registros de lista expõem seus valores, incluindo 0% e 100%. |

## Interrupção e execução

Antes do ajuste, desmontar um componente durante a operação deixava a mensagem “em andamento” visível. A exportação também preservava um valor parcial. A desmontagem agora limpa a mensagem de uma operação interrompida, devolve a barra ao valor inicial e libera os controles. O teste de desmontagem aguarda além do prazo previsto de conclusão e confirma que os temporizadores cancelados não publicam um resultado tardio.

As 30 variantes de carregamento e as 26 de progresso passaram no Chromium, no catálogo e nos HTMLs sem rede, em escuro LTR a 1440 × 900 px e claro RTL a 320 × 500 px. As 12 auditorias axe passaram. O aceite formal de paridade segue em aberto. [Suíte de design](../../scripts/check-design-proposal.mjs)
