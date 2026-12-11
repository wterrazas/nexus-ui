# Etapas com ícones, etapas verticais e validação de formulário

| Família | Referência | Exemplos | Variantes vinculadas |
| --- | --- | ---: | ---: |
| [Etapas com ícones](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/formulario-em-etapas/com-icones) | AV-M138 | 3 | 12 |
| [Etapas verticais](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/formulario-em-etapas/vertical) | AV-M139 | 3 | 15 |
| [Validação de formulário](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/validacao) | AV-M140 | 4 | 15 |

Carregue Bootstrap CSS, tokens Nexus e `nexus-ui/form-workflows.css`. Use `mountFormWorkflows(root)` de `nexus-ui/form-workflows` e chame a função de descarte ao desmontar o conteúdo. O download de etapas com ícones incorpora Phosphor regular e a licença. As demonstrações do inventário usam o mesmo HTML no portal e nos downloads.

- **Etapas.** A versão com ícones mantém o texto visível e oculta os sinais decorativos de tecnologias assistivas. A versão vertical posiciona os marcadores ao lado do conteúdo e empilha as seções em telas estreitas. Ambas preservam valores ao voltar, indicam a etapa atual com `aria-current="step"` e impedem o avanço com um campo inválido. O foco vai para o primeiro campo inválido ou para o título da próxima etapa.
- **Validação.** Os exemplos associam mensagens com `aria-describedby`, usam `aria-invalid` quando necessário e pedem correção antes de confirmar. Incluem formatos, limites, senhas coincidentes e pelo menos um canal. A verificação de estado ocorre com dados fictícios no navegador. A demonstração anterior de solicitação continua acessível na mesma rota.

O aceite formal de paridade permanece aberto. [Acompanhar cobertura](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/andamento)
