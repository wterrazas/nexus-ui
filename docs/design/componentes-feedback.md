# Alertas, diálogos e abas

As três rotas do primeiro lote têm demonstrações, vínculos por exemplo com o inventário e um arquivo HTML para download. O arquivo inclui Bootstrap 5.3.9, tokens, estilos e JavaScript, funciona sem rede e preserva o tema e a direção ativos no momento do download. A versão autônoma usa a fonte de sistema. O trecho copiável na página contém a marcação, com dependências no arquivo completo.

| Página | Exemplos / variantes | Demonstrações disponíveis |
| --- | ---: | --- |
| Alertas | 6 / 19 | Papéis semânticos, ícones acompanhados de texto, restauração de avisos, hierarquia, ações no alerta e resumo de erros com links para os campos. |
| Diálogos modais | 4 / 12 | Estrutura, cinco tamanhos incluindo tela inteira, centralização, corpo rolável, fundo estático e fluxos fictícios de criação, exclusão restaurável e compartilhamento. |
| Abas e seletores de visualização | 8 / 30 | Abas horizontais e verticais, cápsulas, segmentos, preenchimento, justificação, status e filtros de múltipla seleção com contagem. |

O inventário vincula 18 exemplos e 61 variantes nessas três rotas. A revisão final de paridade também exige evidências de comportamento, aparência e acessibilidade por variante.

## Consumo

1. Carregue o CSS Bootstrap e, em seguida, `nexus-ui/tokens.css` e `nexus-ui/feedback.css`.
2. Use a marcação do exemplo dentro de um elemento com classe `nexus-feedback`. Mantenha IDs únicos, botões com nomes acessíveis, e as associações de título, painéis e controles.
3. Importe `mountFeedback` de `nexus-ui/feedback` e chame `mountFeedback(container)` após inserir a marcação. A função retornada remove os listeners se o contêiner for desmontado.
4. Aplique `data-bs-theme` e `dir` à raiz. Para RTL, carregue a distribuição RTL de Bootstrap. O portal integra o [serviço de aparência](../../packages/appearance/README.md).

## Interação e estados

- Resumos de formulário levam o foco para a lista de erros. Os links levam aos campos correspondentes. Revalide após edição e anuncie o sucesso ao validar os campos.
- Diálogos usam `dialog.showModal()`, formulário com `method="dialog"` e dados locais. Em fundo estático, clique externo e Esc mantêm a janela aberta. Os botões Cancelar e Fechar encerram a interação e retornam o foco. A confirmação de exclusão expõe a opção de restaurar o rascunho.
- Abas usam setas, Home e End, com foco e seleção sincronizados. A navegação horizontal acompanha LTR/RTL. Filtros independentes usam checkboxes nativos e anunciam a soma dos status selecionados.

## Rastreabilidade e testes

`npm run benchmark:examples` liga as variantes listadas nas demonstrações ao [inventário de referência](../benchmark/example-inventory.csv). Use os IDs `AV-M084`, `AV-M092` e `AV-M098` para filtrar. O vínculo registra a implementação, o HTML e o teste da família. A coluna de estado não representa aceite de paridade.

`npm run test:design` verifica fluxos no Chromium. Para incluir os fluxos do primeiro lote no Firefox, instale o navegador com `npx playwright install firefox` e execute `NEXUS_TEST_FIREFOX=1 npm run test:design`.
