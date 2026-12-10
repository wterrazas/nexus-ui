# Confirmações, separadores e linha do tempo

| Família | Referência | Exemplos | Variantes vinculadas |
| --- | --- | ---: | ---: |
| [Confirmações e avisos](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/componentes/interacoes/confirmacoes) | AV-M109 | 5 | 21 |
| [Separadores com texto](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/componentes/interacoes/separadores) | AV-M110 | 8 | 28 |
| [Linha do tempo](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/componentes/interacoes/linha-do-tempo) | AV-M111 | 6 | 14 |

As demonstrações usam o menu, os tokens, os cartões e as ações de código do portal Nexus UI. Os exemplos são originais, em pt-BR, e usam dados fictícios. A matriz liga cada variante à demonstração e ao HTML autônomo. O aceite formal de paridade permanece em aberto.

## Consumo

Carregue o CSS do Bootstrap na direção desejada, os tokens Nexus e `nexus-ui/sequences.css`, nessa ordem. Para os avisos, importe `mountSequences(root)` de `nexus-ui/sequences` e chame o descarte retornado quando desmontar o conteúdo. Os separadores e as linhas do tempo podem ser usados apenas com o CSS e HTML. A marcação e as dependências estão nos snippets e nos três HTMLs autônomos da página.

- **Confirmações.** `data-nexus-notices` agrupa os disparadores, um `dialog` nativo e uma região de status. `data-notice-open` identifica o painel pelo ID. O painel fornece o nome do diálogo pelo `legend`. Ações com consequências simuladas dão foco inicial a Cancelar. Escape e Fechar devolvem o foco ao disparador. Os exemplos incluem validação nativa, feedback em página, fechamento por fundo quando habilitado, aviso temporizado e sequência em três passos.
- **Separadores.** Use `hr` para uma divisão temática sem rótulo e `.nexus-divider` para divisores rotulados. `data-align="start"` e `data-align="end"` seguem a direção de leitura. Use a classe `.nexus-vertical-rule` com `aria-hidden="true"` em divisores puramente visuais. Preserve títulos semânticos nas seções reais da aplicação.
- **Linha do tempo.** Use uma lista ordenada, datas com `time datetime` e `aria-current="step"` na etapa atual quando aplicável. A variante horizontal distribui os itens conforme o espaço disponível e preserva a ordem em telas estreitas.

## Painel de andamento

A rota `/andamento` lê os totais do manifesto de navegação e do inventário compilado. Os indicadores contam páginas com exemplos vinculados, exemplos vinculados e variantes vinculadas. Os marcos qualitativos usam contagem com peso igual dentro de cada etapa e são mantidos em `apps/design-proposal/project-progress.js`. Atualize a lista de marcos e a última entrega quando a evidência correspondente mudar. Os indicadores de cobertura não representam o aceite formal de paridade.
