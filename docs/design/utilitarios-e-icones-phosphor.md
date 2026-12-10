# Utilitários de interação e ícones Phosphor

| Família | Referência | Exemplos | Variantes vinculadas |
| --- | --- | ---: | ---: |
| [Utilitários de interação](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/componentes/interacoes/utilitarios) | AV-M115 | 6 | 9 |
| [Ícones de contorno](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/componentes/icones/contorno) | AV-M117 | 16 | 325 |
| [Ícones preenchidos](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/componentes/icones/preenchidos) | AV-M118 | 17 | 327 |

Cada galeria apresenta 307 símbolos em 12 categorias, além das demonstrações de tamanho, cor, ações e busca. A galeria preenchida também demonstra um marcador alternável. O inventário registra cada variante vinculada. O aceite formal por variante segue em aberto.

## Consumo

Carregue Bootstrap CSS na direção escolhida, tokens Nexus, `nexus-ui/utilities.css` e a folha Phosphor do peso usado. As folhas de origem estão disponíveis em `@phosphor-icons/web/regular` e `@phosphor-icons/web/fill`. Mantenha os arquivos de fonte junto às folhas ao publicar localmente. Os HTMLs autônomos incorporam fontes WOFF2, estilos, código e licença. A dependência Phosphor Web 2.1.2 está fixada no lockfile, com licença MIT. [Origem e licença](https://github.com/phosphor-icons/web)

Importe `mountUtilities(root)` de `nexus-ui/utilities` para conectar eventos, a contagem e os relógios relativos. A função retornada encerra os listeners, a atualização periódica e a animação. Os snippets mostram a marcação de cada demonstração.

- **Cópia.** `data-nexus-copy` agrupa campos de leitura e disparadores ligados pelo ID em `data-copy-field`. Com acesso à área de transferência, a ação copia e confirma o valor. Quando a API falha, o campo recebe foco e o texto fica selecionado para cópia manual. Botões que mostram somente um ícone têm nome acessível.
- **Contagem e tempo.** A contagem respeita a preferência de movimento reduzido e anuncia sua conclusão. O tempo relativo usa `Intl.RelativeTimeFormat` em pt-BR e preserva a data absoluta em `datetime`. Os exemplos de formato usam `Intl.NumberFormat` para decimal, real brasileiro e percentual.
- **Texto e teclas.** O botão de expansão declara `aria-expanded` e `aria-controls`, alterna resumo e texto completo e preserva o foco. As instruções de teclado usam `kbd`.
- **Galerias.** Cada raiz de galeria engloba os controles `data-icon-search`, as categorias `data-icon-group` e os botões `data-icon-id`. A busca aceita nomes e identificadores, abre as categorias correspondentes e restaura a expansão anterior quando o termo é apagado. Marque os cartões como `data-icon-section="category"` ou `data-icon-section="demo"` para ajustar a exibição durante a busca. A ativação de uma célula copia o identificador, por exemplo `ph ph-house` ou `ph-fill ph-house`. Use o peso apropriado junto de texto ou rótulo acessível e oculte da árvore de acessibilidade o símbolo redundante.
