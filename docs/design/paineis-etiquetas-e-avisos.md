# Sanfona, conteúdo expansível, etiquetas e avisos temporários

As quatro rotas do lote disponibilizam 23 exemplos e 77 variantes vinculados ao inventário. Cada rota oferece código HTML copiável e arquivo autônomo com o Bootstrap, tokens, estilos e módulo do lote. O download conserva tema e direção e usa a fonte do sistema. Os exemplos usam dados fictícios.

| Página | Exemplos / variantes | Capacidades demonstradas |
| --- | ---: | --- |
| Sanfona | 4 / 14 | Painéis exclusivos com um item que começa aberto, grupo sem contorno, painéis simultâneos e conteúdo com ação. |
| Conteúdo expansível | 6 / 9 | Disparadores sincronizados, expansão horizontal, múltiplos alvos, alternância do rótulo, detalhes em tabelas e campos persistentes durante a expansão. |
| Etiquetas de status | 8 / 38 | Variações sólidas e suaves, cápsulas, ícones, contagens, contexto em títulos e em linhas e adição e remoção de tags. |
| Avisos temporários | 5 / 16 | Mensagens compactas e semânticas, resposta, adiamento, desfazer, disparos de demonstração e cinco posições lógicas. |

## Consumo

1. Carregue Bootstrap na direção do documento, `nexus-ui/tokens.css` e `nexus-ui/patterns.css`. Use uma raiz com a classe `nexus-patterns`.
2. Sanfonas usam elementos nativos `details` e `summary`. Um atributo `name` compartilhado no mesmo grupo limita a expansão a um painel. Sem o atributo, os painéis funcionam independentemente. Use nomes de grupo únicos no documento.
3. Importe `mountPatterns` de `nexus-ui/patterns` para controles aprimorados. Chame `mountPatterns(container)` após inserir a marcação. A função retornada remove os listeners e cancela temporizadores na desmontagem.
4. Em `data-nexus-disclosures`, os disparadores têm `data-nexus-disclosure` e `aria-controls` com IDs únicos separados por espaço. O estado expandido corresponde à visibilidade de todos os alvos do disparador. Botões suportam Enter e Espaço. Links usados como botões também aceitam Espaço.
5. Em `data-nexus-tags`, o formulário associa `data-tag-input`, `data-tag-list`, botões `data-tag-remove` e `role="status"`. A comparação ignora caixa e espaços nas bordas, com normalização Unicode. O nome da tag é inserido como texto. Ao retirar uma tag, o foco vai para uma etiqueta vizinha ou volta à entrada.
6. Em `data-nexus-notice`, combine o botão `data-notice-open`, o cartão `data-notice-card` com `data-notice-message`, o anunciador `data-notice-announcer` e o resultado `role="status"`. `data-duration` recebe milissegundos. Use zero para avisos com ações, para que permaneçam abertos até a decisão. Se houver temporizador, a contagem pausa com foco ou ponteiro sobre o aviso. Fechar uma região focada restaura o foco no disparador. As posições usam início e fim da direção do documento.

## Rastreabilidade

As entradas AV-M083, AV-M085, AV-M088 e AV-M099 indicam a rota, o exemplo, suas variantes, o arquivo autônomo e os testes nas linhas correspondentes do inventário. A validação de paridade permanece vinculada às evidências de estados, comportamento e atributos visuais. [Inventário de exemplos](../benchmark/example-inventory.csv) · [Critérios DG-01 a DG-12](visual-quality-checklist.md)
