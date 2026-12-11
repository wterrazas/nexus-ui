# Formulário horizontal, ações fixas e etapas numeradas

| Família | Referência | Exemplos | Variantes vinculadas |
| --- | --- | ---: | ---: |
| [Formulário horizontal](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/layouts/horizontal) | AV-M134 | 5 | 22 |
| [Ações fixas](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/layouts/acoes-fixas) | AV-M135 | 3 | 9 |
| [Etapas numeradas](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/formulario-em-etapas/numerado) | AV-M137 | 5 | 15 |

Carregue Bootstrap CSS, tokens Nexus e `nexus-ui/form-workflows.css`. Use `mountFormWorkflows(root)` de `nexus-ui/form-workflows` e chame a função retornada ao desmontar o conteúdo. O portal e os downloads HTML usam as mesmas demonstrações.

- **Formulário horizontal.** Rótulos e campos passam de duas colunas para uma em telas estreitas. O modo de edição preserva os valores anteriores ao cancelar. Linhas repetíveis usam controles nativos, com foco no item novo ao adicionar e em uma ação disponível ao remover.
- **Ações fixas.** A barra fica fora da área de edição rolável e permanece visível enquanto o conteúdo rola. O resumo acompanha os campos associados. O rodapé de fluxo usa a mesma navegação do assistente.
- **Etapas numeradas.** Os painéis inativos ficam ocultos e desabilitados. A etapa atual usa `aria-current="step"`. Ao avançar, a validação nativa direciona o foco ao primeiro campo inválido, ou ao título da nova etapa quando os dados são válidos. Voltar preserva os valores. Revisões mostram dados fictícios e campos opcionais vazios. O diálogo devolve o foco ao disparador.

O aceite formal de paridade permanece aberto. [Acompanhar cobertura](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/andamento)
