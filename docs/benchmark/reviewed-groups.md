# Revisão inicial de grupos e variantes

Esta revisão confere unidades renderizadas nos grupos abaixo e relaciona decisões de capacidade ao catálogo próprio. A contagem de instâncias descreve o estado inicial observado. A matriz de paridade mantém campos distintos para contar os exemplos completos e as variantes interativas.

| Página pública | Grupos observados | Instâncias renderizadas no escuro desktop | Capacidade a demonstrar no Nexus |
| --- | --- | --- | --- |
| [Botões](https://templates-preview.com/dashboard/avava-studioos/bootstrap/ui-buttons.html) | 9 | Sólidos 9, contorno 6, tamanhos 6, ícones 9, estados 5, grupos com 3 botões e 3 opções de rádio, menu 3, ferramentas 8 e largura total 2 | Comparar papéis por variante, combinar ícone com rótulo ou nome acessível e mostrar estado pressionado, desabilitado, carregamento sem mudar a largura e ações em grupo. Incluir menu dividido e largura total em contexto. |
| [Alertas](https://templates-preview.com/dashboard/avava-studioos/bootstrap/ui-alerts.html) | 6 | 19 alertas distribuídos em cores 6, ícones 5, dispensáveis 3, título e texto 2, ações 2 e formulário 1 | Separar semântica de cor. Demonstrar fechamento e ações, associação de erro ao campo e diferenças entre mensagem estática e anúncio dinâmico. |
| [Etiquetas](https://templates-preview.com/dashboard/avava-studioos/bootstrap/ui-badges.html) | 7 | 38 etiquetas distribuídas em sólidas 7, suaves 6, cápsulas e ícones 8, contadores 5, títulos/rótulos 5, tags 3 e tabela 4 | Diferenciar status, contador e tag editável. Incluir etiquetas em controles, títulos e linhas de tabela, com texto ou nome acessível. |
| [Sanfona](https://templates-preview.com/dashboard/avava-studioos/bootstrap/ui-accordion.html) | 4 | 14 painéis distribuídos em 4 padrão, 4 sem contorno, 3 simultâneos e 3 com conteúdo rico. Quatro iniciam abertos. | Cobrir expansão individual e simultânea, estado inicial e conteúdo rico. Nomear disparadores e preservar ordem de foco. |
| [Diálogos](https://templates-preview.com/dashboard/avava-studioos/bootstrap/ui-modals.html) | 4 | Uma demonstração de anatomia e 11 disparadores nos grupos de tamanho 5, comportamento 3 e contexto 3 | Distinguir o elemento de anatomia dos diálogos operáveis. Testar foco inicial, confinamento, fechamento e retorno ao disparador em cada política aplicável. |


## Formulários e dados

| Página pública | Grupos e variantes observados | Comportamento conferido |
| --- | --- | --- |
| [Seletores de data e hora](https://templates-preview.com/dashboard/avava-studioos/bootstrap/form-date-pickers.html) | Seis grupos com data simples, faixa, data e hora, restrições, calendário inline e entradas nativas. Foram identificados sete campos do seletor e quatro entradas nativas. | Selecionar uma data ou dois limites do intervalo atualiza o campo associado. |
| [Validação de formulário](https://templates-preview.com/dashboard/avava-studioos/bootstrap/form-validation.html) | Quatro grupos com formulário, cinco amostras de estado do campo, regras com dicas e validação de escolhas agrupadas. | Endereço inválido e válido produzem estados de validade nativa distintos. As amostras de erro, aviso e sucesso têm estados próprios. |
| [Tabela com filtros avançados](https://templates-preview.com/dashboard/avava-studioos/bootstrap/datatables-advanced.html) | Uma tabela principal, busca, seletor de tamanho da página, filtros de responsável e faixa de valor, chips de estado e três regiões de apoio. | A seleção de um estado ativa seu filtro. A ação de limpar restaura a seleção. |
| [Edição em tabela](https://templates-preview.com/dashboard/avava-studioos/bootstrap/datatables-editable.html) | Quatro grupos com tabela principal, edição por célula, ações da linha e informações derivadas. | O duplo clique abre o campo da célula. Escape cancela e preserva o valor anterior. |
| [Linhas e áreas](https://templates-preview.com/dashboard/avava-studioos/bootstrap/charts-line-and-area.html) | Sete grupos e oito contêineres de gráfico. O último grupo mostra duas visualizações. | A seleção de curva reconfigura a série e muda o caminho SVG renderizado. |

Os grupos podem mudar com uma atualização da referência. A evidência por rota registra assinaturas dos elementos e os estados que alteraram durante o roteiro. Use [route-detail.json](route-detail.json) para conferir as identificações locais e [scenario-observations.json](scenario-observations.json) para os fluxos com asserção. As recomendações de implementação serão verificadas no portal e nos consumidores próprios.
