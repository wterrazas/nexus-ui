# Revisão de acessibilidade do catálogo

Primeira rodada na navegação do portal, nos diálogos e nos formulários de verificação e recuperação. Os percursos usam teclado real no Chromium via Playwright e inspeção de nomes acessíveis, vínculos de erro e estados de foco.

| Percurso | Achado | Ajuste | Critérios relacionados |
| --- | --- | --- | --- |
| Busca do catálogo | O atalho de um único caractere funcionava em toda a página. O atalho com modificador também podia abrir a busca sobre um diálogo de exemplo. | A busca usa Ctrl+K ou ⌘+K fora de campos de edição e de outros diálogos modais. Escape fecha a busca mesmo após digitar e devolve o foco ao ponto de origem. | WCAG 2.1.4, 2.4.3 |
| Inventário e demonstração | Os links tinham o mesmo nome. O destino carregava e rolava sem focar o exemplo. | O nome acessível identifica o exemplo. Na abertura direta, o foco começa no título da demonstração e o próximo Tab alcança seus controles. | WCAG 2.4.3, 2.4.4 |
| Verificação e recuperação | Os erros apareciam visualmente e em uma região de estado, sem vínculo explícito com o campo. Alterar a preferência de dispositivo apagava o erro do código. | O estado inválido referencia a mensagem correspondente. As preferências independentes preservam o erro até a correção do campo ou a troca de método. O reenvio limpa o código e inicia nova tentativa. | WCAG 3.3.1, 4.1.3 |

O atalho **Ir para o conteúdo** foi conferido desde o primeiro Tab. Em largura móvel, a abertura do menu expõe seus grupos na sequência de foco. O diálogo impede o acionamento da busca global enquanto a confirmação está aberta.

O aceite formal de paridade e a leitura com tecnologia assistiva seguem pendentes. [Resultado e ambiente da revisão](../../.codex-context/STATUS.md)
