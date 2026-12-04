# Contagem de exemplos e variantes

Esta revisão parte da [terceira passagem](gap-review.md) e detalha a contagem por destino. Os exemplos revistos conectam o menu AVAVA, a página, o grupo observado, o rótulo funcional em português, a variante e o caminho previsto no Nexus.

- **Grupo** é a seção observada com título ou posição rastreável. Um grupo pode conter mais de um exemplo, como uma barra de edição e uma barra de seleção.
- **Exemplo** é uma demonstração com finalidade ou configuração própria. Subcontroles que compõem uma interação, como as duas partes de um botão dividido, aparecem na mesma demonstração. As opções independentes têm registros de variante.
- **Variante** é uma opção distinguível demonstrada para o exemplo, como cor, tamanho, estado, conteúdo ou configuração. Capturas repetidas do mesmo exemplo em temas e viewports diferentes servem como evidência.
- **Grupo documental** explica uma demonstração ou configuração de outro grupo. A explicação é registrada no inventário de grupos sem acrescentar uma instância à contagem de exemplos.

Os rótulos em português descrevem capacidades para a futura implementação. Os estados observados indicam verificações associadas quando há evidência de interação. A classificação de contagem confirma que os grupos registrados de uma rota receberam revisão. A paridade do portal dependerá de implementar e verificar os exemplos locais, seus estados e variantes.

## Estado da revisão

A revisão semântica concluiu a contagem de 132 destinos e 884 grupos, com 937 exemplos e 3.681 variantes. O último lote cobriu painéis, aplicações operacionais, conta, comércio, faturamento, cartões e bibliotecas de ícones. Nas três galerias, o Chromium confirmou 307 ícones de contorno, 307 preenchidos e 354 Font Awesome. Foram conferidos os totais anunciados por categoria, a pesquisa por “house”, a cópia de uma classe por galeria e a restauração da lista após limpar o filtro. Execute `npm run benchmark:icons` para repetir a verificação.

## Arquivos e atualização

- [Revisão editável](example-review.json). Somente este arquivo recebe alterações manuais de exemplos, variantes, IDs e justificativas. O compilador confere os grupos e títulos contra a evidência estrutural.
- [Inventário CSV](example-inventory.csv) com uma linha por variante. O [manifesto JSON](example-inventory.json) é consumível pelo módulo de catálogo. Implementação, snippet e teste próprios têm campos reservados.
- [Fila de grupos pendentes](example-review-queue.csv). A compilação conserva o cabeçalho da fila. A revisão atual encerrou todos os grupos conhecidos.
- [Contagem por rota](example-route-counts.csv). Inclui grupos observados, revisados e documentais, além das contagens de exemplos e variantes revistos.
- [Resumo gerado](example-review-summary.json) e [matriz de cobertura](coverage-matrix.csv). Os campos de contagem desta última são preenchidos quando todos os grupos da rota foram revistos. Atalhos compartilham as contagens do destino canônico.

Para revisar uma rota, confira seus grupos no `example-boundaries.ndjson`, compare com o DOM e os registros em `route-detail.json`, descreva em português cada demonstração e atribua IDs estáveis. Registre a explicação de qualquer grupo documental. Execute `npm run benchmark:examples` para atualizar os arquivos. Caso regenere a matriz com `npm run benchmark:detail:export`, execute o compilador depois para restaurar as contagens.

O teste no Chromium carrega o manifesto sem build e confirma que a página planejada de diálogos leva ao exemplo de anatomia pelo ID de referência. Para consumo da API, consulte a [documentação do catálogo](../../packages/catalog/README.md).

A compilação registra os vínculos disponíveis do [primeiro lote de componentes](../design/componentes-feedback.md) no manifesto e no CSV. As contagens continuam descrevendo o inventário completo da referência.
