# Ícones Font Awesome, campos de entrada e seletores

| Família | Referência | Exemplos | Variantes vinculadas |
| --- | --- | ---: | ---: |
| [Ícones Font Awesome](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/componentes/icones/font-awesome) | AV-M119 | 19 | 375 |
| [Campos de entrada](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/campos/entradas) | AV-M122 | 8 | 31 |
| [Seletores](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/campos/selecao) | AV-M123 | 8 | 18 |

A galeria apresenta 354 símbolos em 14 categorias. O formulário de referência e seus cartões existentes permanecem na rota Campos de entrada, junto às demonstrações do inventário. Os exemplos usam dados fictícios e têm trechos copiáveis e HTML autônomo. O aceite formal por variante segue em aberto.

## Consumo

- **Font Awesome.** O portal serve Font Awesome Free 6.7.2 localmente. As classes copiadas identificam o estilo e o símbolo. Os downloads incorporam CSS, fontes WOFF2 e o aviso de licença original. A distribuição usada no portal inclui fontes sob SIL OFL 1.1 e CSS sob MIT. O pacote original licencia SVG e JS de ícones sob CC BY 4.0. Use texto ou nome acessível junto a ícones que identificam ações. [Licença oficial](https://fontawesome.com/license/free)
- **Campos e seletores.** Carregue Bootstrap CSS, tokens Nexus e `nexus-ui/forms.css`. Importe `mountForms(root)` de `nexus-ui/forms` e chame a função de descarte ao desmontar. A alternância de visibilidade da senha mantém o valor, o foco e `aria-pressed`. O código de referência usa validação nativa. Os campos especializados e as sugestões usam elementos HTML nativos.
- **Seletores dinâmicos.** A busca de fusos usa um campo separado do seletor nativo, filtra opções agrupadas, ignora acentos e indica ausência de resultados. A mudança de país limpa a cidade anterior. A lista de cidades permanece indisponível até a escolha do país. A seleção múltipla usa controles nativos. A demonstração de etiquetas reutiliza `nexus-ui/patterns`, e a ação de cópia em Campos de entrada reutiliza `nexus-ui/utilities`.
