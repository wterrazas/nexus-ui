# Paridade de Abas e seletores de visualização

Revisão de 14 de dezembro de 2026 sobre a rota `/catalogo/componentes/interface/abas`, referência `AV-M098`. O inventário vincula 8 exemplos e 30 variantes. [Inventário](../benchmark/example-inventory.json)

| Grupo | Evidência da referência | Verificação no Nexus |
| --- | --- | --- |
| G1 — Abas | As abas de produção e arquivos abrem seus painéis. Há um controle desabilitado. | As três abas habilitadas alternam painel e foco. A navegação ignora Chat, que permanece desabilitado. |
| G2 — Cápsulas | Atividade e relatórios abrem os painéis correspondentes. | As três cápsulas exibem o painel correspondente à seleção. |
| G3 — Segmentos | Mês e ano abrem seus painéis. | Os três períodos alternam painel por teclado. |
| G4 — Contagem e status | O grupo demonstra contagens e indicadores de situação. | Os quatro rótulos são acessíveis com os números e os textos Pendente e Novo. Cada rótulo identifica seu painel. |
| G5 — Vertical | Segurança, notificações e cobrança abrem os painéis correspondentes. | As quatro preferências usam as setas para cima e para baixo em LTR e RTL. |
| G6 — Preenchimento e justificação | O grupo apresenta os dois arranjos. | Os oito controles abrem seus painéis. Na variante justificada, as colunas mantêm larguras iguais quando as abas quebram em várias linhas. |
| G7 — Filtros | Os quatro filtros alternam individualmente entre ativo e inativo. | As caixas de seleção ligam e desligam os quatro estados. A contagem atualiza com zero, singular e plural. |

Nas listas de abas, o teste percorre todas as opções habilitadas, verifica as duas direções e a passagem entre a primeira e a última aba. Home e End alcançam as extremidades. Tab leva ao painel ativo, e um clique na primeira aba restaura a seleção inicial. Cada lista mantém um controle na ordem de tabulação e um painel visível. [Suíte de design](../../scripts/check-design-proposal.mjs)

Antes do ajuste, no HTML claro RTL a 430 px, três abas justificadas mediam cerca de 116 px e a quarta media 356 px. A justificação passou a usar uma grade responsiva para manter colunas de mesma largura entre linhas.

As 30 variantes passaram no Chromium no catálogo e nos HTMLs sem rede, em escuro LTR a 1440 × 900 px e claro RTL a 320 × 500 px e 430 × 500 px. As seis auditorias axe passaram. O registro do benchmark confirma a composição e as interações observadas acima. O aceite formal de paridade segue em aberto. [Detalhes da referência](../benchmark/route-detail.json)
