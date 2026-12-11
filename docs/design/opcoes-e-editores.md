# Caixas, opções personalizadas e editores de conteúdo

| Família | Referência | Exemplos | Variantes vinculadas |
| --- | --- | ---: | ---: |
| [Caixas e botões de opção](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/campos/opcoes) | AV-M124 | 11 | 42 |
| [Opções personalizadas](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/campos/opcoes-personalizadas) | AV-M125 | 10 | 42 |
| [Editores de conteúdo](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/campos/editores) | AV-M126 | 5 | 18 |

As demonstrações usam casos fictícios e estão disponíveis como trechos copiáveis ou downloads HTML. O vínculo com o inventário permanece aberto ao aceite formal de paridade.

## Consumo

- **Opções.** Carregue Bootstrap CSS na direção escolhida, tokens Nexus e `nexus-ui/forms.css`. Aplique `mountForms(root)` de `nexus-ui/forms` com descarte ao desmontar. Cada seção `data-nexus-check-group` sincroniza seu controle `data-check-all` com os controles habilitados `data-check-item`, incluindo o estado misto. A matriz usa cabeçalhos nativos e um contêiner rolável por teclado. Os cartões personalizados mantêm caixas de seleção e botões de opção nativos, valores e rótulos. Os cartões com símbolos usam Phosphor regular, com fonte e licença incorporadas no download.
- **Editores.** Carregue `nexus-ui/editors.css` depois dos tokens e chame `mountEditors(root)` de `nexus-ui/editors`. A barra usa comandos de edição do navegador e restaura a seleção para aplicar a formatação. A barra contextual aparece ao selecionar texto e pode ser alcançada com Tab. A inserção de link aceita HTTP e HTTPS e exige um trecho selecionado. Colagens entram como texto simples e a demonstração de comentário mantém os dados na página. O exemplo somente leitura usa marcação semântica e o exemplo de texto simples usa `textarea`. A função retornada remove os listeners.
