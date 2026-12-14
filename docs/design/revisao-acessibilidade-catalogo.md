# Revisão de acessibilidade do catálogo

Primeira rodada na navegação do portal, nos diálogos e nos formulários de verificação e recuperação. Os percursos usam teclado real no Chromium via Playwright e inspeção de nomes acessíveis, vínculos de erro e estados de foco.

| Percurso | Achado | Ajuste | Critérios relacionados |
| --- | --- | --- | --- |
| Busca do catálogo | O atalho de um único caractere funcionava em toda a página. O atalho com modificador também podia abrir a busca sobre um diálogo de exemplo. | A busca usa Ctrl+K ou ⌘+K fora de campos de edição e de outros diálogos modais. Escape fecha a busca mesmo após digitar e devolve o foco ao ponto de origem. | WCAG 2.1.4, 2.4.3 |
| Inventário e demonstração | Os links tinham o mesmo nome. O destino carregava e rolava sem focar o exemplo. | O nome acessível identifica o exemplo. Na abertura direta, o foco começa no título da demonstração e o próximo Tab alcança seus controles. | WCAG 2.4.3, 2.4.4 |
| Verificação e recuperação | Os erros apareciam visualmente e em uma região de estado, sem vínculo explícito com o campo. Alterar a preferência de dispositivo apagava o erro do código. | O estado inválido referencia a mensagem correspondente. As preferências independentes preservam o erro até a correção do campo ou a troca de método. O reenvio limpa o código e inicia nova tentativa. | WCAG 3.3.1, 4.1.3 |

O atalho **Ir para o conteúdo** foi conferido desde o primeiro Tab. Em largura móvel, a abertura do menu expõe seus grupos na sequência de foco. O diálogo impede o acionamento da busca global enquanto a confirmação está aberta.

O aceite formal de paridade e a leitura com tecnologia assistiva seguem pendentes. [Resultado e ambiente da revisão](../../.codex-context/STATUS.md)

## Segunda rodada

| Percurso | Achado | Ajuste | Critérios relacionados |
| --- | --- | --- | --- |
| Paginação e ordenação de tabelas | Os controles numerados eram anunciados apenas como números. | Os botões passaram a ter nomes como «Página 2». A página ativa é indicada por `aria-current` e o foco retorna ao botão após a atualização. Os estados de ordenação e de resultado foram retestados. | WCAG 2.4.6, 4.1.2 |
| Tabela de dados de um gráfico | Os controles para abrir a tabela tinham nomes idênticos mesmo em gráficos diferentes. | Cada controle inclui o título do gráfico no nome acessível e mantém o texto visível. Os gráficos de linhas usam a mesma marcação de título, legenda da tabela e cabeçalhos de dados. | WCAG 1.3.1, 2.4.6 |
| Reprodução de mídia | A vinheta não tinha nome acessível e os quatro títulos da imagem não estavam reunidos em texto. A janela flutuante podia permanecer aberta sobre o foco. | A vinheta ganhou nome e transcrição cronológica da imagem, dos títulos e da trilha. Escape fecha a janela flutuante com foco fora do player. Se a janela cruzar a área do controle focado, o player volta à página e preserva o foco. | WCAG 1.2.3, 2.1.1, 2.4.11, 4.1.2 |

A verificação dirigida abrangeu Tabela interativa básica, Tabela com filtros avançados, Rodapé, Linhas e áreas, Barras e colunas e Reprodução de mídia. A transcrição foi conferida no vídeo e nas demonstrações de Painéis avançados, Painéis básicos e Perguntas frequentes.

## Rodada com Orca

A amostra foi exercitada no Orca 48.1 com Chromium 156, AT-SPI e sessão X11 isolada no Debian 13. A janela de conteúdo tinha 1.000 × 760 CSS px. Os trechos abaixo vêm do registro de fala gerado pelo Orca durante a interação. O ambiente não reproduziu áudio.

| Percurso | Anúncio ou comportamento confirmado |
| --- | --- |
| Início e busca | Tab alcançou «Ir para o conteúdo». Ctrl+K focou «Página ou assunto». Digitar «dialogos em contexto» gerou «Resultados exibidos: 1» após a pausa. Escape devolveu o foco ao conteúdo. |
| Diálogo | A abertura anunciou «Arquivar rascunho». Escape fechou o diálogo e o controle «Abrir confirmação» voltou a receber foco. |
| Verificação de e-mail | «Código incorreto. Consulte a ajuda.» O campo voltou a receber foco com estado inválido. |
| Recuperação de senha | «Use um endereço de exemplo terminado em example.invalid.» O campo de e-mail voltou a receber foco. |
| Verificação em duas etapas | «Código incorreto para este método.» O campo do código voltou a receber foco com estado inválido. |
| Paginação de tabela | O Orca gerou «Página 2» e «6–10 de 12 registros». A página selecionada permaneceu focada e marcada como atual. |
| Dados do gráfico | O Orca gerou «Ver dados do gráfico: Colunas por serviço — 1º trimestre». Enter abriu a tabela do período. |

Antes do ajuste, o Orca recebia atualizações intermediárias da contagem enquanto a pessoa digitava e podia descartar a mensagem final. A busca passou a anunciar a contagem 300 ms após a última edição. A lista de links continua atualizada a cada tecla. A suíte versionada verifica os dois comportamentos.

A evidência cobre a amostra registrada. A revisão das demais famílias, a reprodução de áudio e o aceite formal de paridade seguem em aberto.

## Aceite da etapa

Em 14 de dezembro de 2026, o responsável aceitou a etapa de validação com leitor de tela com base na evidência disponível. O registro da rodada preserva o escopo da amostra e a ausência de reprodução de áudio. O aceite formal de paridade do catálogo segue em verificação.
