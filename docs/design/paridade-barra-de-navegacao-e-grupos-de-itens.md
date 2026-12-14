# Paridade de Barra de navegação e Grupos de itens

Revisão de 14 de dezembro de 2026. As rotas `/catalogo/componentes/interface/barra-de-navegacao` e `/catalogo/componentes/interface/listas` somam 42 variantes vinculadas. [Inventário](../benchmark/example-inventory.json)

## Barra de navegação

A referência `AV-M093` documenta seis grupos. O coletor observou a abertura de um menu suspenso e de um painel lateral. Os cenários abaixo foram exercitados no Nexus. [Detalhes da referência](../benchmark/route-detail.json)

| Grupo | Verificação no Nexus |
| --- | --- |
| G1 — Aplicação | Os destinos e a contagem de notificações aparecem nos links. O menu de Clientes funciona por teclado. A busca trata consulta vazia, termo sem resultado e termo sem acento, com foco no destino quando encontrado. |
| G2 — Mídia | Os quatro links alternam o conteúdo da barra institucional. A imagem carrega também no HTML offline, incorporada como WebP. |
| G3 — Projeto | Os quatro destinos preservam os rótulos com contagem e atualizam o conteúdo. Compartilhar oferece a referência do projeto. |
| G4 — Edição e seleção | Prévia e Publicar alternam a apresentação. Baixar gera o CSV dos dois protocolos. Limpar, Mover e Excluir encerram a seleção local, focam seu resumo e desabilitam as ações. |
| G5 — Marca | A variante simples traz a marca. A variante contextual acrescenta cliente e contexto. |
| G6 — Painel lateral | Os cinco links atualizam a seção ativa e focam o conteúdo. Esc fecha o painel e devolve o foco ao disparador. |

A busca da barra passou a ignorar caixa e acentos na comparação. Assim, `CALENDARIO` encontra e foca **Calendário**, preservando o rótulo exibido.

## Grupos de itens

A referência `AV-M091` documenta nove grupos. O inventário registra a troca de painel no exemplo com abas. Os estados, o foco e a composição responsiva descritos abaixo são verificações do Nexus. [Detalhes da referência](../benchmark/route-detail.json)

| Grupo | Verificação no Nexus |
| --- | --- |
| G1–G3 — Listas | A lista simples mostra arquivos, a variante sem borda usa separadores internos e a lista numerada mantém a ordem das tarefas. |
| G4 — Ações | Detalhes do protocolo começa recolhido. Enter no link revela os detalhes e transfere o foco ao conteúdo. Marcar para revisão atualiza a mensagem de status. |
| G5 — Pessoas | As três entradas exibem os nomes e os estados de atendimento em texto. |
| G6 — Seleção | Espaço alterna caixas independentes. As setas mudam a opção do grupo de seleção única e a mensagem de status acompanha as escolhas. |
| G7 — Contagens | Os três estados mantêm rótulo e quantidade visíveis. |
| G8 — Horizontal | A lista fica em coluna a 575 px e em linha a partir de 576 px. |
| G9 — Abas | As setas levam o foco de Resumo a Equipe e Orçamento e exibem cada painel correspondente. |

## Execução

As 28 variantes de Barra de navegação e as 14 de Grupos de itens passaram no Chromium no catálogo e nos HTMLs sem rede, em escuro LTR a 1440 × 900 px e claro RTL a 320 × 500 px. As oito auditorias axe passaram. O aceite formal de paridade segue em aberto. [Suíte de design](../../scripts/check-design-proposal.mjs)
