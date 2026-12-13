# Segurança, cobrança e notificações do usuário

| Referência | Rota | Exemplos | Variantes |
| --- | --- | ---: | ---: |
| AV-M033 | `/catalogo/paginas/usuarios/seguranca` | 9 | 23 |
| AV-M034 | `/catalogo/paginas/usuarios/planos` | 9 | 31 |
| AV-M035 | `/catalogo/paginas/usuarios/notificacoes` | 8 | 34 |

**Segurança.** A recuperação e o segundo fator são simulados. As regras alteram a pontuação e o resumo de acesso. O histórico filtra tentativas fictícias. O encerramento de sessões e a redefinição do segundo fator exigem confirmação.

**Cobrança.** A comparação alterna preços mensais e anuais. As vagas respeitam a ocupação e o limite do plano. Cancelar a simulação restaura o último plano salvo, seu ciclo e o uso de vaga. Os meios de pagamento são predefinidos para teste. O pagamento de uma fatura exige confirmação e atualiza o gasto e o CSV exportável.

**Notificações.** Os perfis preenchem os quatro assuntos e passam a Personalizado quando um assunto muda. A prévia reflete a pausa, a frequência do resumo, o horário de silêncio e o volume por canal. O alerta de teste aparece na página. A remoção de dispositivos exige confirmação.

Os exemplos mantêm estado em memória enquanto a página está aberta. As demonstrações usam dados fictícios e não enviam mensagens nem executam transações. Os downloads HTML incorporam as dependências. Coloque o HTML da Lista de usuários na mesma pasta para usar o link de volta ao diretório offline. [Evidências e pendências](../../.codex-context/STATUS.md)
