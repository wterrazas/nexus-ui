# Paridade de Painel lateral e Paginação

Revisão de 14 de dezembro de 2026. As rotas `/catalogo/componentes/interface/painel-lateral` e `/catalogo/componentes/interface/paginacao-e-caminho` somam 35 variantes vinculadas. [Inventário](../benchmark/example-inventory.json)

## Painel lateral

A referência `AV-M094` registra seis grupos e dez aberturas observadas. O coletor pulou o disparador responsivo. O foco, a rolagem com roda do mouse e a transição entre apresentações foram verificados no Nexus. [Detalhes da referência](../benchmark/route-detail.json)

| Grupo | Verificação no Nexus |
| --- | --- |
| G1 — Posição | Medição das quatro bordas, com início e fim acompanhando a direção de leitura. Fechar libera a rolagem. |
| G2 — Fundo e rolagem | Sem fundo, o diálogo é não modal. Com fundo normal, o diálogo mantém o contexto modal e permite rolagem do documento. O fundo estático mantém o painel aberto ao pressionar Esc. |
| G3 — Registro | O painel mostra a responsável pelo chamado e retorna o foco ao disparador ao fechar. |
| G4 — Filtros | Aplicar a seleção fecha o painel e apresenta o filtro aplicado. |
| G5 — Comentários | Adicionar um comentário atualiza a lista e sua contagem. |
| G6 — Responsivo | Ao trocar entre apresentação integrada e sobreposta, o foco passa ao cabeçalho integrado ou ao botão que abre a sobreposição, conforme a largura. |

Antes do ajuste, estreitar a janela enquanto o painel integrado tinha foco levava o foco para o corpo do documento. A transição agora identifica o elemento ativo antes de ocultar o painel e foca o botão visível. Ao ampliar a janela, o cabeçalho integrado recebe o foco quando o botão ou o painel modal deixa de estar disponível.

Na troca imediata entre o painel estático e o painel sem fundo, o evento de fechamento do primeiro podia devolver o foco ao disparador anterior. Agora o fechamento devolve o foco no próprio comando. O teste abre o segundo painel no mesmo ciclo de execução e confirma que o botão Fechar painel continua em foco e responde a Esc.

## Paginação e caminho de navegação

A referência `AV-M095` registra a composição de seis grupos. Os comportamentos abaixo são evidência dos testes executados no Nexus. [Detalhes da referência](../benchmark/route-detail.json)

| Grupo | Verificação no Nexus |
| --- | --- |
| G1 — Paginação | As quatro páginas curtas, o intervalo longo, as reticências, os limites e a página atual foram conferidos. O foco permanece no controle de avanço enquanto ele está disponível. |
| G2 — Tamanho e alinhamento | Os três arranjos alteram a página selecionada. Os tamanhos e alinhamentos correspondem às variantes do catálogo. |
| G3 — Tabela | As três páginas mantêm os cabeçalhos e atualizam as linhas. Anterior e Próxima navegam entre os conjuntos de registros. |
| G4 — Controles compactos e progressivos | Os controles adjacentes respeitam o início da fila. O carregamento por lotes chega a oito resultados e preserva o foco no botão final. |
| G5 — Profundidade | Os caminhos de um, dois e três níveis indicam a página atual. Um link intermediário leva o foco à seção de destino. |
| G6 — Ícones e separadores | O caminho com ícone mantém o rótulo atual. As setas ficam fora da árvore de acessibilidade. A variante de barras usa o tamanho reduzido. |

## Execução

As 12 variantes de Painel lateral e as 23 de Paginação e caminho de navegação passaram no Chromium, no catálogo e nos HTMLs com rede desligada, em escuro LTR a 1440 × 900 px e claro RTL a 320 × 500 px. As 12 auditorias axe passaram. O aceite formal de paridade segue em aberto. [Suíte de design](../../scripts/check-design-proposal.mjs)
