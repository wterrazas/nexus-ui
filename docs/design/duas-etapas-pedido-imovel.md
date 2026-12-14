# Verificação em duas etapas, Finalização de pedido e Anúncio de imóvel

| Referência | Rota | Exemplos | Variantes |
| --- | --- | ---: | ---: |
| AV-M069 | `/catalogo/paginas/autenticacao/duas-etapas` | 1 | 6 |
| AV-M071 | `/catalogo/paginas/fluxos/finalizar-pedido` | 2 | 7 |
| AV-M072 | `/catalogo/paginas/fluxos/anunciar-imovel` | 3 | 8 |

**Verificação em duas etapas.** Aplicativo, notificação push e SMS têm códigos fictícios distintos, disponíveis na ajuda expansível. O formulário valida o código do método selecionado e exibe o estado de confiança no dispositivo apenas na confirmação da demonstração.

**Finalização de pedido.** O assistente reúne carrinho, entrega, pagamento, revisão e resultado. O resumo acompanha quantidade, frete e total em reais. A conclusão é confirmada no assistente e no resumo. O formulário usa produtos e métodos de pagamento fictícios.

**Anúncio de imóvel.** O assistente reúne título, bairro de exemplo, área, conjunto de fotos, preço e publicação fictícia. A prévia mostra o título e os dados da oferta. O indicador conta os cinco campos válidos e preenchidos.

Os fluxos operam no navegador com dados fictícios. Os HTMLs baixáveis incorporam os mesmos controles, estados e validações. [Evidências e pendências](../../.codex-context/STATUS.md)
