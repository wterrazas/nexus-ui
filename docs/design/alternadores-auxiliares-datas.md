# Alternadores, recursos auxiliares e seletores de data e hora

| Família | Referência | Exemplos | Variantes vinculadas |
| --- | --- | ---: | ---: |
| [Alternadores](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/campos/alternadores) | AV-M127 | 6 | 20 |
| [Recursos auxiliares](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/campos/auxiliares) | AV-M128 | 7 | 22 |
| [Seletores de data e hora](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/catalogo/formularios-e-tabelas/campos/datas) | AV-M129 | 6 | 11 |

Carregue Bootstrap CSS, tokens Nexus e `nexus-ui/field-extras.css`. Use `mountFieldExtras(root)` de `nexus-ui/field-extras` para inicializar os comportamentos demonstrados. Chame a função retornada para remover os listeners. Os três HTMLs autônomos incluem estilos e comportamentos locais.

- **Alternadores.** Os controles usam checkbox nativo com semântica de interruptor. O controle principal habilita ou bloqueia as opções dependentes e preserva os valores. O diálogo confirma a mudança fictícia, mantém o estado anterior ao cancelar e devolve o foco ao interruptor.
- **Recursos auxiliares.** Os incrementos respeitam os limites nativos. O seletor sincroniza o valor hexadecimal e a cor. O código mantém zeros à esquerda e distribui os dígitos colados. O valor mascarado é fictício e pode ser copiado manualmente quando a área de transferência estiver indisponível. A edição local usa tipos e validação nativos. A assinatura aceita desenho por ponteiro ou entrada de nome por teclado, permite desfazer traços e gera PNG no navegador. Os exemplos funcionam com dados de demonstração locais.
- **Datas e horários.** Os controles nativos seguem a apresentação do navegador. Intervalos validam a ordem, dias úteis consideram segunda a sexta e a seleção múltipla impede duplicatas. O calendário usa dia, mês e ano em UTC internamente para manter a data civil estável, com rótulos pt-BR e anúncio da seleção. O exemplo de data e hora combinadas usa hora local, sem ajuste de fuso.

O aceite formal de paridade permanece aberto. [Acompanhar cobertura](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/andamento)
