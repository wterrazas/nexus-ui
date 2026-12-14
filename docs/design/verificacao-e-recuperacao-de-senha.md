# Verificação e recuperação de senha

| Referência | Rota | Exemplos | Variantes |
| --- | --- | ---: | ---: |
| AV-M066 | `/catalogo/paginas/autenticacao/verificar-email` | 1 | 4 |
| AV-M067 | `/catalogo/paginas/autenticacao/redefinir-senha` | 1 | 6 |
| AV-M068 | `/catalogo/paginas/autenticacao/recuperar-senha` | 1 | 4 |

**Verificação de e-mail.** A ajuda expansível mostra o código de seis dígitos. A página indica quando o código está incorreto e disponibiliza a redefinição após a confirmação. Cada reenvio simulado desabilita o botão por cinco segundos.

**Redefinição de senha.** O formulário permite preencher uma senha de exemplo, alternar a visibilidade dos dois campos e simular o encerramento de outras sessões. A confirmação deve coincidir com a senha. A conclusão limpa os campos e restaura a ocultação.

**Recuperação de senha.** O formulário aceita endereços de exemplo terminados em `example.invalid`. Ao simular um link de recuperação, aparece o acesso à verificação de e-mail. A alternativa por mensagem de texto apresenta a confirmação na página.

Os três fluxos operam localmente, sem enviar mensagens nem gravar os valores dos campos. Os HTMLs baixáveis usam links relativos entre arquivos da mesma pasta. [Evidências e pendências](../../.codex-context/STATUS.md)
