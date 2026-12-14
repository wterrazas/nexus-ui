# Paridade de Sanfona

Revisão de 14 de dezembro de 2026 sobre a rota `/catalogo/componentes/interface/sanfona`, referência `AV-M083`. O inventário vincula 4 exemplos e 14 variantes. [Inventário](../benchmark/example-inventory.json)

| Grupo | Evidência da referência | Verificação no Nexus |
| --- | --- | --- |
| G1 — Padrão | O primeiro painel começa aberto e os outros três começam fechados. O benchmark observa a alternância de estados. | Os quatro painéis respondem a Enter e Espaço. Ao abrir outro painel, o anterior fecha. É possível fechar todos. |
| G2 — Sem contorno | Os quatro painéis começam fechados e a abertura de cada um foi observada. | O exemplo começa fechado. Tab percorre os quatro cabeçalhos na ordem, e a abertura é exclusiva. |
| G3 — Simultâneos | Dois painéis começam abertos. O benchmark registra o fechamento de cada um e a abertura do terceiro. | O terceiro painel abre sem fechar os outros dois. Cada painel pode ser fechado sem alterar os demais. |
| G4 — Conteúdo rico | O primeiro painel começa aberto. Há controles no conteúdo e o benchmark registra a abertura dos outros dois painéis. | Tab chega à ação no primeiro painel. A ação alterna a lista de conferência, atualiza `aria-expanded` e mantém o foco no controle, permitindo seguir para os demais cabeçalhos. |

A referência registra a estrutura dos quatro grupos e 14 mudanças de estado. A lista de conferência e a ordem de foco acima são demonstradas pelo Nexus. O aceite formal de paridade segue em aberto. [Detalhes da referência](../benchmark/route-detail.json)

Os 14 painéis passaram no Chromium no catálogo e nos HTMLs com rede desligada, em escuro LTR a 1440 × 900 px e claro RTL a 320 × 500 px. As quatro auditorias axe, com a lista de conferência aberta, passaram. Os testes verificaram a ausência de transbordamento horizontal no documento. [Suíte de design](../../scripts/check-design-proposal.mjs)
