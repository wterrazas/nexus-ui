# Modelos e fluxos com dados fictícios

A página [Modelos e fluxos](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/fluxos) reúne a fila de atendimento e nove grupos de páginas do catálogo. O link aparece na página inicial e no painel de andamento. O build incorpora a navegação para que a página funcione sem consultar a API do catálogo.

## Jornada de atendimento

1. Abra **Nova solicitação**. Informe um assunto fictício de pelo menos três caracteres e escolha uma equipe. Revise os dados e use **Voltar** para conferir o preenchimento. Salve para gerar o código da solicitação.
2. Localize o código, edite o assunto e confirme. A busca também aceita texto do assunto ou da equipe. Os indicadores filtram os registros por situação e mostram a composição da fila inteira.
3. Marque **Simular falha no próximo processamento** e processe a solicitação. A falha aparece no histórico. Use **Tentar novamente** para concluir. Os registros em processamento ficam protegidos contra edição e exclusão.
4. Selecione **Concluída**, pesquise o código e exporte o CSV. O arquivo contém as linhas filtradas. Campos de texto são delimitados e recebem proteção contra interpretação como fórmulas.
5. Cancele uma exclusão com Escape e depois confirme. Confira o histórico, limpe os filtros e exclua os demais registros para visualizar a fila vazia. Recarregue a página para restaurar os quatro registros de exemplo.

A fila é uma demonstração local. O processamento usa um temporizador, e o histórico pertence à página aberta. Nenhum registro é transmitido ou gravado em um serviço. Os modelos do catálogo possuem dados próprios. O registro de operações serve para acompanhar a simulação.

## Cobertura do REQ-09

Os grupos abaixo reúnem 62 destinos, 423 exemplos e 1.258 variantes do inventário. A fila é um complemento corporativo e fica fora das contagens de referência.

| Grupo | Destinos | Cobertura funcional |
| --- | ---: | --- |
| Painéis | 4 | Indicadores, séries e comparações |
| Comércio | 10 | Produtos, projetos, transações, vendedores e avaliações |
| Aplicações | 6 | Correio, arquivos, ponto de venda, conversas, publicações e agenda |
| Cadastros e usuários | 8 | Consulta, cadastro, perfil, ações administrativas e preferências |
| Perfis e preferências | 11 | Equipes, rede, projetos e configurações da conta |
| Artigos e páginas especiais | 9 | Publicação, erros, manutenção, ajuda e preços |
| Faturamento | 4 | Listagem, prévia, edição e criação |
| Autenticação simulada | 6 | Entrada, registro, verificação, recuperação e segunda etapa |
| Fluxos em etapas | 4 | Finalização de pedido, anúncio de imóvel, negociação e diálogos em contexto |

A validação do [catálogo](../../scripts/check-design-proposal.mjs) exercita as aplicações, tabelas com filtros, gráficos e formulários em etapas. A conta do usuário registra a ação no envio do diálogo para que o fechamento da janela anterior não altere a confirmação seguinte.

## Evidência de 14 de dezembro de 2026

Execute `npm run sites:build` e `npm run test:workflows` com Chromium. O [teste da jornada](../../scripts/check-workflows.mjs) bloqueia os endpoints de dados, confere os 62 destinos, exercita a fila e alterna a situação da conta fictícia nos arquivos autônomos. O teste de andamento verifica 3 de 4 marcos nesta etapa e 12 de 19 no total.

- DG-01 a DG-04 e DG-06. A revisão de capturas a 1440 px em escuro LTR e 320 px em claro RTL verificou a hierarquia da fila, o alinhamento dos indicadores e a distribuição dos controles. No celular os indicadores ocupam duas colunas. O cabeçalho, o menu, a tipografia e os temas usam o padrão do catálogo.
- DG-05, DG-08, DG-10 e DG-11. A página apresenta ação principal, acesso direto aos grupos, foco inicial no cancelamento da exclusão, resultados filtrados, falha recuperável e histórico. As seis auditorias axe cobrem início, revisão e diretório aberto nas duas configurações. A altura mínima dos títulos expansíveis foi corrigida após o primeiro teste.
- DG-07 e DG-09. Os snippets e os downloads permanecem nas páginas dos exemplos. A fila é uma jornada de uso do portal.
- DG-12. A composição usa controles próprios do Nexus UI e dados fictícios. O responsável autorizou a manutenção da marca em texto atual em 14 de dezembro de 2026.

## Aceite de paridade

A revisão funcional da jornada não encerra o aceite de identidade e paridade. Os 14 relatórios de paridade registram 28 rotas e 658 variantes. A revisão detalhada restante cobre 104 rotas e 3.023 variantes. O responsável optou por aguardar a revisão restante antes de deliberar sobre a paridade. Registrar a versão avaliada, a decisão do responsável e eventuais ressalvas antes de alterar o último marco.
