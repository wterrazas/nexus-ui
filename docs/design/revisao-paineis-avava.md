# Revisão dos quatro painéis do Nexus UI

Em 15 de dezembro de 2026, comparei a implementação de `1fbf274` com as quatro páginas públicas do Avava em Chromium a 1440 × 960 px. Comparei o conteúdo renderizado, os controles e a altura dos 48 cartões. Em 29 deles, a altura diferiu em pelo menos 40 px. A altura ajuda a localizar diferenças de composição e inclui efeitos da tradução, das fontes e da largura disponível. Não mede sozinha a paridade. O português, a marca Nexus e o acesso exclusivo do catálogo ao código são intencionais.

Testei por amostragem o ponteiro sobre gráficos, a aprovação de arquivo, o avanço de notas e a abertura das ações da fatura INV-1042. Abri os nove formulários abaixo nos dois sistemas e comparei campos e descrições. Verifiquei no código do Nexus como as ações atualizam os dados. Não submeti cadastros ao Avava. Os efeitos esperados abaixo seguem os textos dos diálogos. A revisão não cobre todas as combinações de filtros, gestos móveis, foco, exports e mudanças de estado.

## Ordem de correção recomendada

1. Corrigir associações de clientes, datas, valores e ações das faturas. Unificar os dados usados por listas, gráficos, resumos e exportações para que alterações não fiquem restritas a uma linha ou mensagem.
2. Alinhar os nove formulários e conferir o efeito de salvar e cancelar em todos os cartões relacionados. Verificar se a alteração persiste ao trocar de aba.
3. Completar filtros, menus por linha, ações em lote, calendário e relógios. Comparar os resultados das exportações e a navegação para os detalhes.
4. Revisar fotos, legendas, espaçamento e alturas em ambos os temas, em desktop e celular, depois de estabilizar o conteúdo. Testar os mesmos fluxos nas cópias independentes.

## Formulários de Adicionar

| Visão e ação | Campos do Avava | Campos do Nexus | Resultado esperado no Avava |
| --- | --- | --- | --- |
| 2 · Tarefa | Tarefa, horas | Descrição, data | Entrar na fila de tarefas sem responsável |
| 2 · Cliente | Empresa, setor, receita trimestral | Descrição, país, data | Entrar em integração nos principais clientes |
| 2 · Pagamento | Cliente, valor, método | Descrição, valor, data | Atualizar pagamentos de hoje |
| 3 · Cliente | Empresa, setor, cidade, gerente, receita anual | Descrição, país, data | Entrar no diretório em integração |
| 3 · Chamada | Cliente, assunto, hora de Berlim, duração | Descrição, horário, data | Aparecer nas próximas chamadas |
| 3 · Contato | Cliente, resultado | Descrição, data | Atualizar a lista de retenção |
| 4 · Projeto | Cliente, projeto, equipe, início, duração, orçamento | Descrição, etapa, data | Entrar em cronograma, etapa inicial e rentabilidade |
| 4 · Horas | Categoria, horas | Descrição, horas, data | Atualizar semana e mês |
| 4 · Prazo | Dia útil, cliente, tarefa | Descrição, data | Entrar na lista de prazos da semana |

## Comparação cartão por cartão

As alturas estão em pixels. As observações se referem à revisão indicada acima. Os itens a conferir permanecem em aberto.

### Visão 1 · Estúdio

[Avava](https://templates-preview.com/dashboard/avava-studioos/bootstrap/index.html)

| Cartão | Avava | Nexus | Evidência ou verificação pendente |
| --- | ---: | ---: | --- |
| Projeto atual | 743 | 696 | Os três percentuais coincidem. Foto, estado em dia, legendas e posição dos medidores diferem. |
| Orçamento | 300 | 328 | Total, gasto e saldo coincidem. Falta o estado do plano e a hierarquia do total é diferente. |
| Arquivos e aprovações | 419 | 345 | Aprovar atualiza 1 de 3 nos dois. Faltam datas e acesso a todos os arquivos. O download do Nexus gera texto. |
| Responsável | 118 | 151 | Nome e cargo coincidem. Retrato e controle de contato diferentes. Validar o destino do contato. |
| Calendário | 601 | 522 | Mês e dias coincidem. A agenda do Nexus repete a revisão no dia 15 de qualquer mês. Validar a troca de mês no original. |
| Relatório do estúdio | 192 | 235 | Os quatro totais coincidem. Faltam contexto mensal e bases comparativas. Atualizar no Nexus sorteia a receita. |
| Receita | 486 | 557 | Conferidos agosto e troca para trimestres. A última posição anual sem faturamento usa um traço no Nexus. Revisar transições e demais pontos. |
| Serviços | 486 | 557 | 46%, 31% e 23% coincidem. O Nexus adiciona barras na legenda. Conferir seleção de fatias. |
| Faturas | 373 | 468 | INV-1042 é da Lume Studio no Avava e da Atelier no Nexus. O original oferece visualizar, marcar pendente e baixar. O Nexus abre um resumo. Falta o saldo de US$ 48 mil. |
| Atividade | 373 | 468 | Horários, nomes completos, versões e quantidades diferem. Mostrar tudo abre um resumo no Nexus. |
| Projetos | 625 | 630 | Faltam descrições por projeto, total de 12 e acesso à lista completa. Comparar ações por linha. |
| Notas | 625 | 630 | Avançar mostra a segunda nota da Lume nos dois. Faltam horário, autoria e detalhes da impressão. |

### Visão 2 · Vendas

[Avava](https://templates-preview.com/dashboard/avava-studioos/bootstrap/index-2.html)

| Cartão | Avava | Nexus | Evidência ou verificação pendente |
| --- | ---: | ---: | --- |
| Lucro líquido | 480 | 572 | Períodos e séries revisados. Conferir a seleção de um mês e as variações do resumo em cada intervalo. |
| Valor médio | 225 | 274 | US$ 8.420 coincide. Faltam comparação com US$ 7.940 de setembro e rótulo de 84% da meta. |
| Conversão | 225 | 274 | 7,6% coincide. Faltam 6,4% de setembro e indicação de 76% da meta de 10%. |
| Novos clientes | 207 | 274 | 94 coincide. Falta a base de 76 em setembro. |
| Despesas | 207 | 274 | US$ 96.400 coincide. O Nexus informa 60% do orçamento e o Avava 61%. Falta a base de US$ 99.400. |
| Receita e despesas | 714 | 622 | Quatro séries conferidas em agosto. Faltam melhor mês, margem média e crescimento em relação a 2024 no rodapé. |
| Meta mensal | 714 | 622 | US$ 48.250 de US$ 80 mil coincide. Faltam edição da meta e detalhe dos intervalos. |
| Origem | 518 | 600 | As quatro participações coincidem. Faltam detalhes e variações por canal. |
| Funil | 518 | 600 | Faltam volumes, perdas por motivo, referências por etapa e valor ganho. O Nexus simplifica o período acumulado no ano. |
| Principais clientes | 632 | 630 | Faltam contadores por estado, saúde média, setor e último contato. O cadastro de cliente não insere uma linha na tabela. |
| Carga da equipe | 695 | 707 | No original seleciona-se a tarefa e depois o responsável. O Nexus usa seletores por tarefa. Faltam 125 de 200 horas e inclusão na fila. |
| Pagamentos | 695 | 707 | Clientes e valores divergentes. Faltam grupos por dia, método, horário, saldo líquido e inclusão do novo pagamento na lista. |
| Regiões | 512 | 472 | O Nexus omite participação, contagem de clientes e resumo da região fixada. Trimestres secundários estimados. |

### Visão 3 · Clientes

[Avava](https://templates-preview.com/dashboard/avava-studioos/bootstrap/index-3.html)

| Cartão | Avava | Nexus | Evidência ou verificação pendente |
| --- | ---: | ---: | --- |
| Clientes | 269 | 271 | 59, cinco novos e 54 recorrentes coincidem. Falta a indicação de outubro em tempo real. |
| Países | 269 | 271 | 14 coincide. Ordem das regiões diferente. Faltam os dois novos países e seus nomes. |
| Média por cliente | 269 | 271 | US$ 43,5 mil e 97% coincidem. Falta o mês de referência. |
| Retenção | 269 | 271 | 92% e quatro em risco coincidem. Falta distância da meta. Contatar todos só altera o botão. |
| Mapa | 609 | 628 | O filtro por país funciona. A roda do mouse captura a rolagem sem modificador, e os detalhes de país e os dados por métrica são simplificados. |
| Setores | 565 | 586 | As contagens coincidem. Faltam participações, variações anuais e destaque do setor que mais cresceu. |
| Novos e recorrentes | 565 | 586 | Junho conferido com dois novos e sete recorrentes. Falta a opção de comparar com o ano anterior e as variações correspondentes. |
| Satisfação | 506 | 512 | NPS 62 coincide. Nexus mostra 86 respostas e Avava 186. Faltam composição da nota e tendência regional. Ásia e Oriente Médio têm notas invertidas. |
| Planejador | 506 | 512 | Faltam relógios locais dinâmicos, seleção de horário e combinação de participantes no agendamento. |
| Próximas chamadas | 523 | 459 | Quatro itens presentes. Faltam grupos por dia, duração e horários locais. Validar lembretes e calendário. |
| Retenção em risco | 523 | 459 | Faltam opções por conta para enviar e-mail, marcar chamada e adiar sete dias. Contatar remove a linha sem recalcular os indicadores. |
| Diretório | 830 | 813 | 20 registros e paginação presentes. Falta filtro de região separado, contexto de setor e cidade, contadores por estado e ações em lote. |

### Visão 4 · Produção

[Avava](https://templates-preview.com/dashboard/avava-studioos/bootstrap/index-4.html)

| Cartão | Avava | Nexus | Evidência ou verificação pendente |
| --- | ---: | ---: | --- |
| Projetos ativos | 170 | 218 | 12 e variação de cinco coincidem. Falta indicar os três inícios do mês. |
| Entregas | 170 | 218 | 87% e 13 de 15 coincidem. Falta variação de nove pontos desde março. |
| Utilização | 170 | 218 | 82% e meta de 80% coincidem. Falta variação de 12 pontos desde março. |
| Revisões | 170 | 218 | 2,4 coincide. Falta a redução de 0,7 desde março. |
| Cronograma | 533 | 532 | Conferida a dica do projeto Halden. Verificar os demais intervalos e a posição da dica nas bordas. O cadastro não atualiza o cronograma. |
| Etapas | 484 | 724 | Arraste funcional no Nexus. Faltam resumo de dez projetos, oito em andamento e sinalização de risco da Nova. O Nexus inclui um seletor adicional. |
| Capacidade | 658 | 610 | A matriz cobre as mesmas oito semanas. Pessoas, percentuais e ordem divergem. Faltam funções e legenda de ocupação. |
| Horas | 1056 | 654 | 75% faturável coincide. Faltam total de 216 horas, seis pessoas, horas por categoria e meta. Registro não recalcula semana e mês. |
| Aguardando clientes | 1056 | 654 | Faltam nomes dos arquivos, remetente, rodadas e destaque dos atrasos. Ordem e tempo de espera divergem. |
| Prazos | 1056 | 654 | O Avava usa 12 a 16 de outubro e o Nexus usa dezembro. Divergem tarefas, clientes e categorias. Novo prazo não atualiza o contador. |
| Rentabilidade | 946 | 983 | Divergem dados por projeto e ordenação. Coincidem orçamento de US$ 350 mil, gastos de US$ 192 mil, previsão de US$ 340 mil e margem de 3%. |
