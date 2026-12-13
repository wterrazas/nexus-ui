# Segurança da conta, Cobrança e planos e Preferências de notificação

| Referência | Rota | Exemplos | Variantes |
| --- | --- | ---: | ---: |
| AV-M043 | `/catalogo/paginas/area-pessoal/seguranca` | 8 | 18 |
| AV-M044 | `/catalogo/paginas/area-pessoal/planos` | 9 | 29 |
| AV-M045 | `/catalogo/paginas/area-pessoal/notificacoes` | 9 | 37 |

**Segurança da conta.** A senha conhecida `demo-atual` permite experimentar validação, confirmação e exibição no formulário local. A operação limpa os campos. O segundo fator, as chaves e os métodos de recuperação são gerenciados com dados fictícios. O encerramento de outras sessões preserva a sessão atual. Sinalizar uma sessão atualiza a indicação de atenção.

**Cobrança e planos.** O ciclo mensal ou anual atualiza os preços exibidos. O número de membros limita as vagas e os planos que podem ser selecionados. Os métodos de pagamento são opções predefinidas. A filtragem, a exportação CSV e a confirmação de pagamento usam as faturas de exemplo. O alerta de orçamento acompanha o total pago.

**Preferências de notificação.** A prévia aplica a pausa, o perfil de eventos, as regras dos canais e os silenciamentos. A janela de foco e o resumo aparecem na configuração. As amostras sonoras são geradas no navegador. Descartar restaura as preferências e os silenciamentos da última configuração salva.

A execução usa estado em memória. Os downloads HTML incorporam código e estilos. [Evidências e pendências](../../.codex-context/STATUS.md)
