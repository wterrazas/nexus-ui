# Linha do tempo ampla e Orientação guiada

Revisão de 14 de dezembro de 2026, a partir de `a77949e`. As duas páginas cobrem oito grupos e 25 variantes do [inventário](../benchmark/example-inventory.json). O [levantamento da referência](../benchmark/route-detail.json) identifica os mesmos grupos em claro e escuro e registra a composição em 1440, 768 e 390 px. Os campos de interações da referência estão vazios. As verificações de comportamento abaixo se aplicam ao Nexus UI. A equivalência visual integral aguarda o aceite do responsável.

## Linha do tempo ampla · AV-M112

O benchmark separa identidade do projeto, histórico e navegação por período. O Nexus identifica o projeto fictício NX-204 e distribui as 11 variantes em três exemplos. O cabeçalho usa texto e uma ação que abre o diálogo de tela cheia. Avatares, imagens e indicador de progresso do cabeçalho da referência ficam fora desta composição. Um seletor substitui os seis filtros de escolha única.

O teste conferiu foco na abertura, seis eventos no diálogo e os atalhos de outubro a dezembro de 2026, tanto na tela cheia quanto na página. Escape devolveu o foco ao disparador. O teste espera o evento de fechamento antes de usar o próximo atalho. O histórico exibiu seis itens em Todos, dois em Marcos e um em cada outra categoria. A troca de ordem inverteu os dois marcos. A busca sem acento por COORDENACAO restringiu o resultado a um item e uma consulta inexistente produziu o aviso de lista vazia.

O axe detectou contraste insuficiente nos três atalhos mensais do HTML autônomo escuro. O portal e os downloads agora compartilham a [folha dos botões secundários](../../apps/design-proposal/secondary-buttons.css). Os pacotes da release 0.2.0 continuam intactos.

## Orientação guiada · AV-M113

A referência agrupa apresentação, início por etapa, destaques, novidades e opções. No Nexus, cinco painéis locais mostram as 14 variantes. Os controles simulam ações financeiras. A orientação aparece no fluxo da página e a posição é textual. A busca e o avatar do cenário original dão lugar a ações com rótulos. O seletor reúne os três modos.

O teste confirmou o foco inicial, avanço, retorno e bloqueio do retorno na primeira etapa. Abriu diretamente quatro etapas e cinco destaques, conferindo os títulos e o vínculo com o alvo. Escape removeu o realce e restaurou o foco. A conclusão do resumo de novidades gerou uma mensagem de estado. Clicar no alvo avançou apenas no modo correspondente. As opções sem fundo e somente botões mantiveram a primeira etapa. Dispensar a orientação atualizou a mensagem de estado.

## Reprodução

Execute `npm run sites:build` e `node scripts/check-guided-parity.mjs`. O [teste](../../scripts/check-guided-parity.mjs) abre as duas famílias no portal e nos HTMLs independentes, com rede desativada e arquivos locais interceptados. São oito combinações de entrega e tela, em escuro LTR a 1440 × 900 e claro RTL a 320 × 500. Passaram as 16 auditorias axe de página e estado aberto, com verificação de largura do documento.
