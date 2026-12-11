# Controles de intervalo, upload de arquivos e formulário vertical

| Família | Referência | Exemplos | Variantes vinculadas |
| --- | --- | ---: | ---: |
| [Controles de intervalo](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/campos/intervalos) | AV-M130 | 6 | 16 |
| [Upload de arquivos](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/campos/anexos) | AV-M131 | 5 | 18 |
| [Formulário vertical](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/layouts/vertical) | AV-M133 | 6 | 14 |

Carregue Bootstrap CSS, tokens Nexus e `nexus-ui/form-workflows.css`. Inicialize os controles com `mountFormWorkflows(root)` de `nexus-ui/form-workflows` e use a função retornada para remover os listeners e liberar as URLs temporárias. Cada rota oferece código copiável e download HTML autônomo.

- **Intervalos.** Os sliders nativos sincronizam campos numéricos e anunciam valores com unidade ou rótulo. Os limites pareados aceitam igualdade e impedem inversão. O mixer vertical tem cinco bandas e duas predefinições.
- **Anexos.** A seleção por dispositivo ou arraste alimenta uma lista local com remoção acessível. A grade e o perfil aceitam PNG, JPEG e WebP. Os exemplos verificam tipo informado, limite de 5 MiB por arquivo e capacidade de até seis itens, ou um item no perfil. As miniaturas usam URLs temporárias liberadas na remoção ou descarte. O envio de mensagem é simulado localmente. A validação é demonstrativa e um serviço real deve validar os arquivos no servidor.
- **Formulários.** Os exemplos verticais usam rótulos, seções e validação HTML nativa. O diálogo de convite devolve o foco ao disparador após cancelar ou concluir. Os dados de demonstração permanecem no navegador.

O aceite formal de paridade permanece aberto. [Acompanhar cobertura](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/andamento)
