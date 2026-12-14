# Lista de faturas, Prévia da fatura e Editar fatura

| Referência | Rota | Exemplos | Variantes |
| --- | --- | ---: | ---: |
| AV-M059 | `/catalogo/paginas/faturas/lista` | 6 | 16 |
| AV-M060 | `/catalogo/paginas/faturas/visualizar` | 5 | 11 |
| AV-M061 | `/catalogo/paginas/faturas/editar` | 6 | 31 |

**Lista de faturas.** A busca combina número, cliente e projeto com os filtros de estado e cliente. As ações de cada linha abrem a fatura pelo identificador ou exportam seu resumo fictício em JSON. O ranking considera valores em EUR, e a lista de vencimentos usa a janela demonstrativa de 14 a 28 de dezembro de 2026.

**Prévia da fatura.** O pagamento simulado pode ser parcial ou integral e respeita o saldo. O valor e a situação são atualizados no histórico local. O link aponta para a fatura escolhida. O pagamento online e os lembretes representam preferências da demonstração.

**Editar fatura.** É possível reordenar, duplicar e remover itens. Os totais são calculados em centavos. O desconto reduz a base tributável e a alíquota padrão fictícia de 20% incide sobre essa base. As opções em EUR, NOK e SEK alteram a moeda dos valores nominais. A duplicação cria um rascunho com saldo integral, e a exclusão pede confirmação.

As mudanças ficam no armazenamento de sessão do navegador, com alternativa em memória na página. Os HTMLs usam links relativos quando baixados juntos na mesma pasta. [Evidências e pendências](../../.codex-context/STATUS.md)
