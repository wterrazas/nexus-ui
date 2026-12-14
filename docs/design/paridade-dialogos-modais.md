# Paridade de Diálogos modais

Revisão de 14 de dezembro de 2026 sobre a rota `/catalogo/componentes/interface/dialogos`, referência `AV-M092`. O inventário vincula 4 exemplos e 12 variantes. [Inventário](../benchmark/example-inventory.json)

| Grupo | Evidência da referência | Verificação no Nexus |
| --- | --- | --- |
| G1 — Anatomia | Amostra estática com cabeçalho, botão de fechar, corpo e duas ações. | Exemplo interativo com foco inicial em Cancelar, fechamento por Esc, retorno ao acionador e mensagem de confirmação. |
| G2 — Tamanhos | Cinco acionadores observados. O cenário de teclado do tamanho pequeno confirma entrada do foco, Esc e retorno de foco. | Quatro larguras crescentes em desktop. Em 320 px, as quatro ficam dentro da janela. A quinta variante ocupa a largura e altura disponíveis. |
| G3 — Comportamento | Abertura observada nas três variantes. | Centralização vertical medida, conferência rolável com End e fundo estático que mantém o diálogo aberto após clique externo e Esc. Cancelar fecha o diálogo estático. |
| G4 — Contexto | Abertura observada para criação, exclusão e compartilhamento. | Criação rejeita nome vazio ou composto de espaços e confirma um nome válido. Exclusão esconde o rascunho e transfere o foco para Restaurar. Compartilhamento confirma a permissão escolhida. |

O cenário de teclado de referência cobre o tamanho pequeno. O registro do benchmark confirma a abertura dos demais diálogos interativos. Os resultados das ações fictícias e os testes de rolagem são evidência do Nexus. As medidas verificam a composição responsiva do Nexus. O aceite formal de paridade segue em aberto. [Detalhes da referência](../benchmark/route-detail.json) · [Cenários de interação](../benchmark/scenario-observations.json)

A roda do mouse deslocava o documento atrás do diálogo de conferência em tela estreita. A folha de feedback passou a bloquear a rolagem da página enquanto um diálogo dessa família estiver aberto. O teste verifica a rolagem da lista por teclado, a posição do documento durante uma tentativa de rolagem no fundo e o fim do bloqueio ao fechar.

As 12 variantes passaram no Chromium em quatro combinações de entrega e apresentação. O catálogo e o HTML autônomo foram exercitados em escuro LTR a 1440 × 900 px e claro RTL a 320 × 500 px. Os HTMLs foram servidos de respostas locais com rede bloqueada. As oito auditorias axe executadas com os diálogos de anatomia e fundo estático abertos passaram. [Suíte de design](../../scripts/check-design-proposal.mjs)
