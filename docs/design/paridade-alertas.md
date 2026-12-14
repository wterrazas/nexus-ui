# Paridade de Alertas

Revisão de 14 de dezembro de 2026 sobre a rota `/catalogo/componentes/interface/alertas`, referência `AV-M084`. O inventário vincula 6 exemplos e 19 variantes. [Inventário](../benchmark/example-inventory.json)

| Grupo | Evidência da referência | Verificação no Nexus |
| --- | --- | --- |
| G1 — Cores | Seis papéis de cor. | Os seis papéis têm título visível que identifica a situação. |
| G2 — Ícones | Cinco papéis com ícone. | Cada ícone aparece junto de um título e fica fora da árvore de acessibilidade. |
| G3 — Dispensar | Três avisos dispensáveis. O cenário do benchmark observa a remoção do primeiro aviso acionado. | Cada aviso é dispensado individualmente por teclado. O foco passa para Restaurar e volta ao botão de dispensar após a restauração. A região de status informa as duas mudanças. |
| G4 — Hierarquia | Mensagens de sucesso e perigo com título e corpo. | As duas mensagens apresentam título de nível 3 e instrução em texto. |
| G5 — Ações | Um aviso dispensável e uma mensagem informativa com controles de ação. | Ações de consulta abrem diretamente os detalhes do prazo e dos horários. Dispensar o aviso preserva a mensagem informativa. Restaurar devolve o foco e recupera o detalhe aberto. |
| G6 — Formulário | Mensagem de perigo acompanhada por campos de texto e e-mail. | O envio vazio foca o resumo. Os dois links do resumo focam os campos corretos. Nome só com espaços e e-mail incompleto são rejeitados. Após a correção, a demonstração confirma a validação. |

A referência documenta a composição dos seis grupos e o descarte do primeiro aviso dispensável. A restauração, os painéis de detalhes e a validação pelo resumo são comportamentos demonstrados pelo Nexus. O aceite formal de paridade segue em aberto. [Detalhes da referência](../benchmark/route-detail.json) · [Cenário de descarte](../benchmark/scenario-observations.json)

As 19 variantes passaram no Chromium no catálogo e nos HTMLs sem rede, em escuro LTR a 1440 × 900 px e claro RTL a 320 × 500 px. As quatro execuções verificaram a ausência de transbordamento horizontal no documento. As oito auditorias axe, com o resumo de erros aberto e após a correção, passaram. A suíte de design executa os mesmos cenários tanto no catálogo quanto no HTML autônomo. [Suíte de design](../../scripts/check-design-proposal.mjs)
