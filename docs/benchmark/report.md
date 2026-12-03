# Benchmark inicial do Nexus UI

Levantamento de 3 de dezembro de 2026 em Chromium, com Playwright Test e Playwright CLI. A fonte pública foi a [edição Bootstrap do AVAVA Studio OS](https://templates-preview.com/dashboard/avava-studioos/bootstrap/). O título renderizado identifica Bootstrap 5.3. A versão comercial do template permanece sem confirmação. O HTML Nexus UI veio dos anexos do responsável.

## Cobertura da primeira passagem

| Referência | Resultado |
| --- | --- |
| AVAVA | 132 documentos públicos distintos medidos em claro e escuro, com 528 amostras de viewport. As seis páginas de autenticação herdaram o modo selecionado no shell. A fila de links HTML observados terminou vazia, com 176 âncoras registradas para análise de estados. O destino Chat teve um erro transitório e retornou HTTP 200 após nova tentativa em Chromium. |
| Menu AVAVA | 158 registros, com 23 expansores e 135 links, incluindo atalhos e repetição de destinos. Os seis grupos principais têm respectivamente 14, 6, 42, 40, 23 e 7 links cadastrados no inventário. |
| Nexus UI | 14 de 14 rotas internas inspecionadas em claro e escuro, em 1440×960 e 390×844. A execução registrou zero exceções JavaScript. |
| Interações observadas | AVAVA: expansores, foco da busca, menu móvel, tema persistente e alternância RTL. Nexus UI: busca e atalho, tema persistente, RTL, menu móvel, modal e clipboard, validação nativa, ordenação e filtro da tabela, agrupamento, edição em memória e alternância de série. |

As capturas e checkpoints brutos são gerados localmente. Os CSVs e JSONs abaixo conservam os dados necessários para retomar a análise de qualquer rota:

- [Menu](menu-inventory.csv) e [rotas](route-inventory.csv) com categorias, estados, origem, status e modos observados.
- [Fichas automatizadas](page-observations.json) e [candidatos a exemplos](example-candidates.csv) com sinais DOM e cabeçalhos. Esses candidatos precisam de inspeção e agrupamento antes da contagem final.
- [Estilos computados do AVAVA](visual-observations.json) e [amostras estabilizadas de controles](control-observations.json). Os valores logo após alternar tema podem refletir transições. Use as amostras estabilizadas como evidência para os papéis medidos e repita medidas quando houver divergência.
- [Medições e interações do protótipo](prototype-observations.json) e [matriz de cobertura funcional](coverage-matrix.csv).
- [Resumo gerado](summary.json) e [checklist de qualidade visual](../design/visual-quality-checklist.md).

## Conciliação inicial das referências

| Aspecto | AVAVA observado | Nexus UI anexado | Implicação para a proposta |
| --- | --- | --- | --- |
| Superfícies | Canvas escuro `#11131a`, texto `#eef0f5`. No claro, canvas `#e8ecf1` e texto `#11131a`. | Canvas escuro `#111219` e texto `#f2f3f5` na amostra. | Definir papéis independentes de canvas, superfície e borda. Verificar cada combinação de contraste. |
| Ação principal | Botão amostrado `#9adbe6` com texto `#11131a`, preenchimento 8×18 CSS px, altura 40,5 px e anel de foco com sombra de 4 px. Hover medido `rgb(169, 224, 234)`. | Acento declarado `#a0e0e7` e botões em cápsula. | Validar acento, hierarquia entre ações e foco em fundos claros e escuros antes de aprovar tokens. |
| Tipografia | Urbanist carregada no Chromium. Corpo de 15 px com entrelinha 22,5 px. | Urbanist declarada com fallbacks locais, corpo de 14 px com entrelinha de 20,3 px. O arquivo anexado não fornece a fonte. | Aferir densidade e testar fallbacks. Os binários públicos da Urbanist estão disponíveis sob [SIL OFL 1.1](https://github.com/google/fonts/blob/main/ofl/urbanist/OFL.txt). |
| Navegação | Sidebar agrupada, breadcrumb e busca com 132 destinos mapeados. | Sidebar de 276 px no desktop, busca, breadcrumb e menu móvel. | Desenhar uma composição própria com profundidade de navegação, foco previsível e acesso rápido ao catálogo. |
| Responsividade | Foram observadas rotas com documento excedendo o viewport de 390 CSS px. | Fundamentos, Formulários e Agrupamento excederam 390 CSS px na amostra móvel escura. | Tratar controles, tabelas e trechos de código com overflow localizado e testar a página a partir de 320 px. |
| Código | O levantamento de formatos e variantes de exemplo ainda requer validação individual. | O botão copia um trecho renderizado que depende dos estilos e scripts do protótipo. | Gerar código completo a partir da mesma fonte do exemplo e executá-lo em consumidor isolado. |

## Segunda passagem

A [inspeção detalhada](detail-method.md) acrescenta tablet, inventário de grupos, variantes renderizadas, estados acionados e uma avaliação axe-core do protótipo. O [mapa em português](../design/navigation.md) conecta as entradas de origem às páginas planejadas.

## Terceira passagem

A [revisão de âncoras, estados e exemplos](gap-review.md) encontrou alvos únicos para os 176 links com fragmento e verificou os 129 controles antes ignorados. As unidades estruturais ligadas ao catálogo em português permitem revisar as contagens por finalidade.

## Revisão da contagem

A [contagem por exemplo e variante](example-counting.md) revisou os grupos de 78 destinos. O manifesto liga os exemplos revisados às páginas previstas e mantém a implementação e a paridade do Nexus pendentes.

## Aceite pendente

O percurso automatizado verificou a existência e renderização das rotas e coletou amostras. A próxima revisão deve confirmar, por rota, cada grupo de exemplos, contagem de variantes, interações, estados e configurações observadas, inclusive destinos por âncora e comportamentos que exigem interação. Para cada item, registre a intenção funcional, o escopo, o estado inicial, como reproduzir em navegador, modos/viewports, diferenças e evidências. Revise o contrato de estilo após essas verificações e a análise de contraste. A proposta original e os ativos corporativos vão para aprovação antes da expansão do portal.
