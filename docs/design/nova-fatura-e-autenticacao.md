# Nova fatura, Entrar e Cadastro de conta

| Referência | Rota | Exemplos | Variantes |
| --- | --- | ---: | ---: |
| AV-M062 | `/catalogo/paginas/faturas/nova` | 7 | 33 |
| AV-M064 | `/catalogo/paginas/autenticacao/entrar` | 3 | 15 |
| AV-M065 | `/catalogo/paginas/autenticacao/registro` | 4 | 16 |

**Nova fatura.** É possível começar em branco, a partir de projeto ou orçamento, ou duplicar um registro. Aplicar uma origem preenche novamente os campos. As sugestões acrescentam itens editáveis à carteira fictícia. A criação compartilha os cálculos em centavos com a edição e abre uma prévia para o identificador criado na sessão.

**Entrar.** Os campos aceitam o par de teste exibido. Os botões de provedor, chave de acesso e link por e-mail apresentam a resposta simulada na página. Se a opção de manter sessão estiver marcada, o navegador guarda apenas um marcador da demonstração na aba. O botão de encerramento limpa o marcador.

**Cadastro de conta.** O assistente usa as etapas de conta, estúdio, equipe e resultado. O formulário independente aceita um endereço de demonstração que termina em `example.invalid`, exige aceite dos termos e limpa a senha de teste ao concluir. As telas de entrada e cadastro compartilham o carrossel de três capas.

Os formulários operam localmente, sem serviços de autenticação ou cobrança. Os arquivos HTML incorporam os recursos e usam links relativos para as outras páginas baixadas na mesma pasta. [Evidências e pendências](../../.codex-context/STATUS.md)
