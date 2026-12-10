# Linha do tempo em tela cheia, orientação guiada e navegação em árvore

| Família | Referência | Exemplos | Variantes vinculadas |
| --- | --- | ---: | ---: |
| [Linha do tempo em tela cheia](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/componentes/interacoes/linha-do-tempo-ampla) | AV-M112 | 3 | 11 |
| [Orientação guiada](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/componentes/interacoes/orientacao-guiada) | AV-M113 | 5 | 14 |
| [Navegação em árvore](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/componentes/interacoes/arvore) | AV-M114 | 4 | 14 |

Os exemplos usam dados fictícios, os tokens do Nexus e o mesmo código no portal e nos três downloads autônomos. O inventário registra os vínculos. O aceite de paridade por variante continua em aberto.

## Consumo e teclado

Carregue Bootstrap CSS na direção desejada, os tokens e `nexus-ui/sequences.css`. Importe `mountSequences(root)` de `nexus-ui/sequences` e use a função retornada para desmontar os comportamentos. O código copiável inclui a marcação esperada.

- **Linha do tempo em tela cheia.** `data-nexus-expanded-timeline` agrupa um disparador e um diálogo nativo que ocupa a janela. Os atalhos movem o foco para o título do mês. Escape e o botão Fechar devolvem o foco ao disparador. `data-nexus-chronology` agrupa formulário e lista cronológica, com filtro por categoria, busca que ignora acentos, ordenação e região de resultado.
- **Orientação guiada.** `data-nexus-guide` agrupa os controles da demonstração e o painel de passos. Um disparador `data-guide-start` recebe o índice do primeiro passo. O painel indica a posição, recebe o foco a cada avanço e associa o passo ao alvo pelo identificador. Os modos permitem percorrer pelos botões, retirar o fundo de realce ou avançar com Enter, Espaço ou clique no controle realçado. Escape, Concluir e Dispensar retornam o foco ao disparador. O restante da página permanece navegável com Tab.
- **Navegação em árvore.** Pastas usam `details` e `summary`, com Tab para navegar e Enter ou Espaço para abrir. Os botões de arquivo indicam a seleção. A busca mantém os ancestrais visíveis e restaura a expansão anterior ao limpar. Em `data-nexus-permissions`, o checkbox pai alterna todos os filhos e mostra estado parcial quando aplicável. O sumário usa âncoras nativas.

## Andamento

O [painel](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/andamento) calcula a cobertura total e os números da última entrega pelo inventário compilado. Para mudar o lote exibido, atualize os identificadores em `latestSources` de `apps/design-proposal/project-progress.js`. Cada incremento publica o painel junto do catálogo no mesmo Site privado.
