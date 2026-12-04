# Alertas, diálogos e abas

As três rotas do primeiro lote têm demonstrações, vínculos por exemplo com o inventário e um arquivo HTML para download. O arquivo inclui Bootstrap 5.3.9, tokens, estilos e JavaScript, funciona sem rede e preserva o tema e a direção ativos no momento do download. A versão autônoma usa a fonte de sistema. O trecho copiável na página contém a marcação, com dependências no arquivo completo.

| Página | Exemplos disponíveis | Cobertura a concluir |
| --- | --- | --- |
| [Alertas](../../apps/design-proposal/component-examples.js) | Seis papéis semânticos e três alertas dispensáveis com restauração e anúncio. | Ícones, hierarquia de mensagens, ações e erro de formulário. |
| Diálogos modais | Estrutura com título, fechamento e ações, quatro tamanhos e corpo rolável. | Tela inteira, variações de fundo e centralização da referência, diálogos contextuais. |
| Abas e seletores de visualização | Abas horizontais, cápsulas e abas verticais. Navegação com setas, Home e End e indicador de seleção. | Controle segmentado, preenchimento e justificação, indicadores adicionais e seleção múltipla. |

## Consumo

1. Carregue o CSS Bootstrap e, em seguida, `nexus-ui/tokens.css` e `nexus-ui/feedback.css`.
2. Use a marcação do exemplo dentro de um elemento com classe `nexus-feedback`. Mantenha IDs únicos, botões com nomes acessíveis, e as associações de título, painéis e controles.
3. Importe `mountFeedback` de `nexus-ui/feedback` e chame `mountFeedback(container)` após inserir a marcação. A função retornada remove os listeners se o contêiner for desmontado.
4. Aplique `data-bs-theme` e `dir` à raiz. Para RTL, carregue a distribuição RTL de Bootstrap. O portal integra o [serviço de aparência](../../packages/appearance/README.md).

## Rastreabilidade e testes

`npm run benchmark:examples` liga as variantes listadas nas demonstrações ao [inventário de referência](../benchmark/example-inventory.csv). Use os IDs `AV-M084`, `AV-M092` e `AV-M098` para filtrar. O vínculo registra a implementação, o HTML e o teste da família. A coluna de estado não representa aceite de paridade.

`npm run test:design` verifica fluxos no Chromium. Para incluir os fluxos do primeiro lote no Firefox, instale o navegador com `npx playwright install firefox` e execute `NEXUS_TEST_FIREFOX=1 npm run test:design`.
