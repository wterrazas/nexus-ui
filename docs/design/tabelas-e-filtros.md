# Tabelas e filtros

| Referência | Rota | Exemplos | Variantes |
| --- | --- | ---: | ---: |
| AV-M141 | `/catalogo/formularios-e-tabelas/tabelas` | 8 | 14 |
| AV-M143 | `/catalogo/formularios-e-tabelas/tabelas-interativas/basicas` | 2 | 15 |
| AV-M144 | `/catalogo/formularios-e-tabelas/tabelas-interativas/filtros` | 1 | 11 |

As tabelas estáticas incluem linhas alternadas, realce ao apontar, bordas, densidade compacta, totais, detalhes por projeto e dados mensais com rolagem própria. O catálogo conserva as amostras anteriores do protótipo, com os mesmos destinos internos.

A tabela de clientes oferece busca sem distinção de acentos, ordenação por seis colunas e paginação. A tabela de arquivos ordena tamanho pelo valor numérico e datas pelo valor ISO. A tabela de faturas combina filtros de estado, responsável, valor e busca textual. Alterações na busca, nos filtros, na ordenação ou no tamanho da página retornam à primeira página. Limpar filtros preserva a ordenação e o tamanho da página. A exportação CSV de solicitações permanece disponível na página de filtros.

O módulo [widgets](../../packages/widgets/index.js) atualiza as linhas e conserva os cabeçalhos. O cabeçalho ordenado indica a direção com `aria-sort`, o resumo de resultados usa uma região de status e a paginação mantém o foco quando o botão de página é recriado. Os exemplos e seus downloads usam apenas dados fictícios e executam no navegador.

O [painel de andamento](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/andamento) usa o inventário gerado por `npm run benchmark:examples` e apresenta 55 de 132 rotas, 381 de 937 exemplos e 2.113 de 3.681 variantes vinculadas. [Evidências e pendências](../../.codex-context/STATUS.md)
