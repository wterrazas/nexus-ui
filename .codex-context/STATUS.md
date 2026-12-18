# Estado atual

Acesso restrito (AV-M055) verificado no Chromium nos temas claro e escuro, em RTL e até 320 px. Testados pedido com mensagem, troca de conta, destaque da função, cópia do diagnóstico e retirada do pedido. Passaram npm test, governança, test:browser, check-apps.mjs, sites:build e test:catalog-links.

Em breve (AV-M054) verificada no Chromium nos temas claro e escuro, em RTL e até 320 px. Testados contador, inscrição, aprovação, comentário, download, troca e retirada do voto e validação do beta. O teste identificou um conflito de nome no seletor de convidados, corrigido e retestado. Passaram npm test, governança, test:browser, check-apps.mjs, sites:build e test:catalog-links.

Manutenção (AV-M053) verificada em Chromium nos temas claro e escuro, em RTL e até 320 px. A janela começa com duas etapas concluídas. Aviso por e-mail e contatos de plantão simulados. Passaram npm test, governança, test:browser, check-apps.mjs, sites:build e test:catalog-links. Validados o formulário e o avanço até a reabertura.

Página de erro (AV-M052) verificada no Chromium nos temas claro e escuro, em RTL e até 320 px. Testados os seis atalhos, a busca sem acentos, o estado vazio, a cópia manual, o relato simulado e o retorno ao painel. Passaram npm test, governança, test:browser, check-apps.mjs, sites:build e test:catalog-links.

Editor de artigo (AV-M051) implementado em sete componentes. Chromium validou temas claro e escuro, RTL e larguras até 320 px. Testes cobrem edição, geração de URL, capa, coautoria, etiquetas, SEO, prévia, restauração, agendamento e publicação simulada. Exportação HTML verificada sem o rascunho local. Passaram npm test, test:browser, check-apps.mjs, sites:build, test:catalog-links e governance/check.py.

Lista de artigos (AV-M049) validada no Chromium nos temas claro e escuro, em RTL e até 320 px. Testados filtros, favoritos, leitura, editor, newsletter simulada e cartão em HTML isolado. Passaram test:browser, check-apps.mjs e test:catalog-links. Também passaram npm test, sites:build e governance/check.py.

Alterar senha (AV-M048) implementada em três componentes. Chromium validou temas claro e escuro, RTL e larguras até 320 px. Testes cobrem geração, visibilidade, erros, redefinição simulada, confirmação, opções de sessão e e-mail, limpeza e cancelamento. Passaram npm test, test:browser, check-apps.mjs, sites:build, test:catalog-links e governance/check.py.

Atualizar perfil (AV-M047) implementada em seis etapas. Chromium validou os temas claro e escuro, RTL e larguras até 320 px. Testes cobrem imagens locais, prévia, competências, retorno entre etapas, projeto em destaque, disponibilidade e publicação simulada. Passaram npm test, test:browser, check-apps.mjs, sites:build, test:catalog-links e governance/check.py.

Conexões pessoais (AV-M046) implementada com oito componentes. Chromium validou temas claro e escuro, RTL e larguras até 320 px. Os testes cobrem reconexão em lote, sincronização, filtros, conexão de aplicativo, revogação OAuth e tokens fictícios. Passaram npm test, test:browser, check-apps.mjs, sites:build, test:catalog-links e governance/check.py.

Notificações pessoais (AV-M045) implementada em nove componentes. Chromium validou temas claro e escuro, telas estreitas e RTL. Testes da página cobrem canais, foco, prévia, silenciamento, resumo, som e restauração de preferências. Dados locais em memória. Passaram npm test, test:browser, check-apps.mjs, sites:build, test:catalog-links e governance/check.py.

Cobrança AV-M044 conferida no Chromium em 1.440, 390 e 320 px com RTL. Validados ciclo anual, vagas, orçamento, cartão principal, dados, filtros, CSV, pagamento e cancelamento de demonstração.

Segurança AV-M043 conferida no Chromium em 1.440, 390 e 320 px com RTL. Validados senha de teste, segundo fator, códigos, chave, telefone, sessões, avisos e progresso de 1/5 a 5/5.

Minha conta AV-M042 conferida no Chromium em 1.440, 390 e 320 px com RTL. Validados prévia, foto, progresso, competências principais, salvar, descartar, telefone e download JSON.

Rede do perfil AV-M040 conferida no Chromium em 1.440, 390 e 320 px com RTL. Validados busca, categorias, ordenação, seguir, conectar e mensagem simulada.

Projetos AV-M039 conferido no Chromium em 1.440, 390 e 320 px com RTL. Validados filtros por cliente, estado e função, limpeza, ordenação e abertura do projeto. Capas do acervo local.

Equipes AV-M038 conferida no Chromium em 1.440, 390 e 320 px com RTL. Imagens do catálogo substituem as fotografias de referência. Validados busca por pessoa sem acentos, filtro de clientes, entrada e saída da equipe Fjord Outdoor.

Perfil AV-M037 conferido em tema claro, escuro e celular com RTL. A capa, o avatar e o portfólio reutilizam imagens do catálogo.

Conexões AV-M036 conferida em claro, escuro e RTL sem transbordamento externo em 1.440, 390 e 320 px. Validados filtros, reconexão, ativação, acesso Apple, inclusão e remoção de aplicativo, token fictício e salvamento. Passaram testes unitários, Chromium, aplicações, governança, build e vínculos de 132 rotas e 937 exemplos.

Notificações AV-M035 conferida em claro, escuro e RTL sem transbordamento externo em 1.440, 390 e 320 px. Validados perfis, segurança obrigatória, canais, resumo semanal, silêncio, pausa, testes de push, remoção de dispositivo e salvamento. Passaram testes unitários, Chromium, aplicações, governança, build e vínculos de 132 rotas e 937 exemplos.

Cobrança e planos AV-M034 conferida em claro, escuro e RTL sem transbordamento externo em 1.440, 390 e 320 px. Validados licenças, desconto, crédito, cartão fictício, pagamento, filtro de pendências e PDF com pdfinfo e pdftotext. Passaram testes unitários, Chromium, aplicações, governança, build e vínculos de 132 rotas e 937 exemplos.

Segurança AV-M033 conferida nos temas claro e escuro e em RTL a 1.440, 390 e 320 px. Testados filtro de falhas, pontuação, encerramento de sessões, recuperação simulada, 2FA e salvamento de regras. Passaram testes unitários, Chromium, aplicações, governança, build e vínculos das 132 rotas e 937 exemplos.

Conta do usuário AV-M032 validada em claro, escuro e RTL sem transbordamento externo em 1.440, 390 e 320 px. Testes de navegação, edição, acesso restrito, filtro de entradas, suspensão e exclusão reversível passaram. Governança, testes unitários, navegador, build e vínculos de 132 rotas e 937 exemplos aprovados.

Lista de usuários AV-M031 conferida nos temas claro e escuro, com quatro indicadores de 150 px em 1.518 px úteis e RTL em 1.440, 390 e 320 px sem transbordamento externo. Testes de filtros, convite, seleção e cancelamento em memória em scripts/check-apps.mjs. Os identificadores total, atividade, convites, vagas e membros seguem o inventário do catálogo.

Formulário de cadastro implementado com prévia, progresso, contatos e rascunho em memória. Verificação de vínculos no Chromium cobriu 132 rotas e 937 exemplos.

Lista de dados conferida em claro e escuro, com 1.518 px úteis no desktop e RTL sem transbordamento da página em 1.440, 390 e 320 px. Testados densidade, filtros, paginação, ordenação, seleção, CSV, criação, edição, exclusão e HTML autônomo. Após atualizar o identificador interativo em governance, passaram os vínculos das 132 rotas, os testes unitários, de navegador e de aplicações, a governança e o build estático.

Calendário verificado nos temas claro e escuro. Em 1.518 px úteis os filtros medem 254 px e a agenda 1.241 px. RTL sem transbordamento da página em 1.440, 390 e 320 px. Testados os quatro modos, filtros, navegação, validação de horário, criação e download .ics. Passaram aplicações, navegador e vínculos do catálogo. Testes unitários, governança e build estático passaram.

Publicações conferida nos temas claro e escuro. Em 1.518 px úteis a linha do tempo mede 1.004 px e a lateral 490 px. RTL sem transbordamento em 1.440, 390 e 320 px. Passaram testes unitários, aplicações, navegador, vínculos, governança e build. Conferidos filtro por canal, aprovação, pedido de ajustes e criação de rascunho.

Conversas conferida em claro e escuro. Em 1.518 px úteis a lista mede 319 px e o histórico 1.175 px. RTL sem transbordamento em 1.440, 390 e 320 px. Passaram os testes de aplicações, navegador e vínculos do catálogo, incluindo desafixar, alternar canais, contagem, rascunho, aprovação e envio por Enter. Testes unitários, governança e build estático passaram.

Ponto de venda conferido nos temas claro e escuro. Em 1.518 px úteis o catálogo mede 1.096 px e a venda 398 px. RTL sem transbordamento em 1.440, 390 e 320 px. Passaram navegador e testes de aplicações, incluindo filtro, SKU, cupom, suspensão, retomada e recibo. As fotos do acervo local são ilustrativas. Vínculos do catálogo, testes unitários, governança e build estático passaram.

Gerenciador de arquivos conferido nos temas claro e escuro com a referência enviada. Em 1.518 px úteis os painéis medem 238, 962 e 270 px. RTL sem transbordamento em 1.440, 390 e 320 px. Passaram os testes de aplicações, navegador e vínculos do catálogo. Testes unitários, governança e build estático também passaram.

Correio conferido com a captura e a demonstração do Avava. Em 1.518 px úteis, os painéis medem 199, 334 e 937 px. Temas claro e escuro conferidos no Chromium e RTL sem transbordamento em 1.440, 390 e 320 px. O total de não lidas reflete as duas mensagens após abrir a primeira conversa. Passaram os testes unitários, de aplicações, navegador, vínculos do catálogo, governança e build estático.

Avaliações conferida com os cinco prints e a referência pública. Em 1.518 px úteis a lista ocupa 1.004 px e a lateral 490 px. Testados filtros, seleção em lote, fotos, moderação, respostas com modelo, temas e RTL até 320 px. As imagens são locais. Passaram npm test, governança, Chromium, comércio e vínculos. Pacote do Site com 137 rotas verificado.

Detalhe do vendedor conferido com os seis prints e a referência pública. Em 1.518 px úteis as vendas ocupam 1.004 px e os repasses 490 px. Verificados os três períodos, rascunhos por foto, estoque, perfil por id, notas, respostas, CSV, repasse simulado, temas e RTL até 320 px. As imagens são locais. Passaram npm test, governança, Chromium, comércio e vínculos. Pacote do Site com 137 rotas verificado.

Lista de vendedores conferida com os três prints e a referência pública. Com 1.518 px úteis a tabela mede 794 px de altura. Validados filtros, paginação, aprovação, recusa, seleção, suspensão em lote, temas e RTL até 320 px. Uma configuração de preenchimento indefinida afetou outro gráfico e foi corrigida. Passaram 35 testes, governança, Chromium, comércio e vínculos. Pacote do Site com 137 rotas verificado.

Detalhe da transação conferido com três prints. Com 1.518 px úteis, o pedido ocupa 876 px e a distribuição 619 px. Verificados temas, RTL e telas até 320 px, filtros de eventos, notas, reembolso, fatura e retorno à lista filtrada. Passaram npm test, governança, Chromium, comércio e vínculos. Pacote do Site com 137 rotas verificado.

Lista de transações conferida com os três prints e a demonstração pública. Em 1.518 px úteis os indicadores medem 284 × 128 px e o gráfico ocupa 425 px de altura. Verificados os três períodos, filtros, ordenação, seleção, CSV, paginação, detalhe, temas e RTL até 320 px. Passaram 35 testes, governança, Chromium, comércio e catálogo (132 rotas e 937 exemplos). Compilação de 137 rotas e pacote verificados.

Grade de projetos conferida com os três prints e a referência pública. Em 1.518 px úteis, o quadro mede 1.004 px e a lateral 490 px, com resumo de 194 px de altura. Verificados claro, escuro e RTL em 1.440, 390 e 320 px sem transbordamento da página. Passaram check-shop, test:browser, test:catalog-links, npm test, governança e sites:build. As capas foram recriadas e os retratos são locais. Sem aceite de equivalência integral.

Grade de produtos revisada com os dois prints e amostras da referência pública. Com 1.518 px úteis a grade exibe quatro colunas, doze cartões iniciais e seis adicionais. Conferidos claro, escuro e RTL em 1.440, 390 e 320 px sem transbordamento da página. Passaram check-shop, teste de estoque após duplicação, test:browser, test:catalog-links, npm test, governança e sites:build. Houve avisos de dimensões SVG inválidas durante a suíte geral. Fotos locais recriadas, sem aceite de equivalência integral.

Lista de produtos revisada pelos dois prints e pela referência pública. Com 1.518 px úteis, cinco indicadores de 178 px de altura e tabela com dez linhas de 69 px. Conferidos temas claro e escuro, RTL em 1.440, 390 e 320 px sem transbordamento da página. Passaram check-shop, test:browser, test:catalog-links, npm test, governança e sites:build. Miniaturas locais e cálculo da margem pelos ativos são aproximações sem aceite de equivalência integral.

Adicionar produto revisada pelos seis prints e pela referência pública. No Chromium com 1.728 px úteis, colunas de 1.144 e 560 px nos dois temas. RTL em 1.440, 390 e 320 px sem transbordamento da página. Passaram check-shop, test:browser, test:catalog-links, npm test, governança e sites:build. O console registrou dimensões SVG inválidas em telas de transações durante a suíte. Fotos de demonstração recriadas, sem aceite de equivalência integral.

Categorias revisada pelos quatro prints e por interações na referência pública. No Chromium, os indicadores medem 127 px de altura, a árvore e o editor ocupam 876 e 619 px com 1.518 px úteis. Verificados claro e escuro, RTL a 1.440, 390 e 320 px sem transbordamento da página. Passaram check-shop, test:browser, test:catalog-links, npm test, governança e sites:build. As fotos geradas são demonstrativas. Não há aceite de equivalência integral.

Entrada direta na Visão geral 1 validada na versão estática em / e /index.html, no retorno pela marca e nos links diretos dos painéis 1 e 2. Passaram check-menu, check-first-paint em Chromium e Firefox, test:browser, npm test, sites:build e governance/check.py.

Visão geral 4 revisada nos dois temas com os cinco prints e amostras de interações no Avava. Em 1.518 px de conteúdo, o Chromium mediu 149 px nos indicadores, 531 no cronograma, 482 no quadro, 656 na capacidade, 640 nos cartões de horas, espera e prazos e 854 na rentabilidade. Conferidos o balão de Halden e RTL sem transbordamento da página em 320, 390 e 1.440 px. Passaram npm test, check-studio, test:browser, test:catalog-links, sites:build e governance/check.py. Os retratos e envios são demonstrativos. A comparação visual foi por amostragem.

Visão geral 3 revisada com as seis capturas e amostras de interação no Avava. No Chromium, com 1.518 px de conteúdo, os indicadores mediram 362 × 268 px, o mapa 1.518 × 818 px e as linhas seguintes 562, 477 e 521 px de altura. Conferidos claro, escuro e RTL, sem transbordamento horizontal em 320, 390 e 1.440 px. Passaram npm test, check-studio, test:browser, test:catalog-links, sites:build e governance/check.py. A validação inclui o mapa exportado, os filtros, a comparação anual, a satisfação, o agendamento e a atualização da receita ao cadastrar um cliente. As fotos e operações continuam demonstrativas. A comparação visual foi por amostragem.

Visão geral 2 revisada a partir das seis capturas e de interações no Avava. No Chromium, com 1.518 px de conteúdo, o lucro mede 747 × 478 px, os indicadores 362 × 215 px e o comparativo 1.004 × 712 px. Conferidos claro, escuro, RTL e larguras de 320 e 390 px sem rolagem horizontal da página. Passaram npm test, check-studio (incluindo acessibilidade, gráficos e exportação isolada), test:browser, test:catalog-links, sites:build e governance/check.py. Retratos e ações são demonstrativos. A validação visual é por amostragem.

Visão geral 1 e barra superior revisadas com base nos prints e interações do Avava. Medições no Chromium de 489 × 640 px para o projeto, 489 × 299 px para o orçamento e 489 × 316 px para as aprovações. Passaram check-studio, check-shop, check-apps, check-menu, check-governance, test:browser, test:catalog-links e check-first-paint em Chromium e Firefox para a primeira pintura. As 20 telas interativas e seus 150 cartões foram executados isoladamente. Conferidos 943 identificadores em 132 rotas. Exportação local de AV-M004/receita e botoes/solidos validada offline. O aceite integral de paridade segue aberto.

Aplicações AV-M020 a AV-M025. Comparação com as seis páginas públicas registrada em [Aplicações](../docs/benchmark/aplicacoes.md). Passaram `node scripts/check-apps.mjs` com seis páginas, 19 cartões, fluxos, tema claro, RTL e tela estreita, `npm test`, `npm run test:browser`, `npm run test:catalog-links` e `npm run sites:build`. As demonstrações são locais. Paridade integral ainda em revisão.

Comércio eletrônico de AV-M009 a AV-M018. As dez rotas têm 83 cartões e dez exportações de página. Em Chromium, `node scripts/check-shop.mjs` executou os 93 trechos sem os controles do portal, conferiu a troca de tema, RTL a 360 px, os tooltips e fluxos de cadastro, prévia, projeto, reembolso, aprovação de vendedor, repasse e moderação. Comparação visual em desktop escuro com as dez páginas do Avava. Fotos, textos, séries, operações financeiras e dados são de demonstração. A revisão de paridade integral permanece aberta.

Validações adicionais deste incremento com sucesso em `npm test`, `npm run test:browser`, `npm run test:catalog-links`, `node scripts/check-studio.mjs`, `python3 governance/check.py` e `npm run sites:build`.

Revisão das visões 1 a 4 em 15 de dezembro. Passaram npm test (7 testes), npm run test:browser, node scripts/check-studio.mjs e npm run sites:build. O Chromium verificou 48 exemplos isolados, quatro páginas copiadas, nove formulários, downloads de PDF, DOCX e ZIP e ações de fatura. Em 320 px com direção RTL e tema claro, as quatro páginas mantiveram 320 px de largura. A [medição de altura](../docs/design/revisao-paineis-avava.md) após o ajuste final de CSS compara 48 cartões em desktop. Faltam aceite formal e verificação exaustiva de paridade.

Gráficos com ApexCharts local, licença e biblioteca incorporadas às cópias. Conferir os períodos e o cronograma com `node scripts/check-studio.mjs`. Há valores de demonstração estimados em regiões e períodos secundários.

Painéis AV-M004 a AV-M007 com 48 cartões. Teste com `node scripts/check-studio.mjs`. Revise diferenças de imagens, gráficos, diálogos e interações com o Avava antes do aceite de paridade. Mantenha a documentação de código exclusiva do portal.

Atualização de 15 de dezembro de 2026.

- O portal aplica o tema salvo antes da primeira pintura. O destaque de página ativa e grupo pai usa a faixa e o ícone ciano dos anexos em claro e escuro. O teste `node scripts/check-first-paint.mjs` bloqueou o módulo principal em Chromium e Firefox e conferiu as cinco combinações por navegador. Passaram também o menu, o painel e os testes Node.
- Nova lateral em português após inspeção do Avava em Chromium. O teste `node scripts/check-menu.mjs` confere os 132 links em ordem, seis seções, 17 submenus, ícones, busca, teclado, recolhimento e navegação móvel. A revisão altera a navegação e preserva as páginas. Somente as referências visuais do portal mudaram. Próxima prioridade definida pelo responsável é revisar uma página por vez.

- **18 de 19 marcos (94,7%)**. A governança chegou a 3 de 3. O único marco em aberto é a revisão restante e o aceite formal de paridade. A contagem detalhada segue em 30 de 132 rotas e 683 de 3.681 variantes (18,6%). Restam 2.998 variantes.
- O [template de consumidores](../docs/gitlab-consumidores.md) fixa a CLI na revisão `564b393`. Os comandos dos dois jobs foram reproduzidos localmente com um projeto temporário, checkout limpo do GitHub, npm ci e Chromium com as bibliotecas de sistema já instaladas. Com revisão sintética, a execução produziu os três relatórios e aprovou 62/62 verificações. A revisão vencida impediu a aprovação com 96,5% e a negativa reprovou com a mesma nota. O teste de fronteira reprovou a fração inferior a 95% mesmo quando exibida como 95,00%. O runner GitLab e a configuração real de merge não foram testados.

- Verificação final do painel, inclusive sem API e sem JavaScript, confirmou 18 marcos concluídos e um pendente. Passaram os 35 testes Node, as verificações do navegador e da área de IA, os schemas, a estrutura do template e a inspeção de 660 HTMLs. Os hashes da distribuição 0.2.0 foram preservados.

## Histórico de governança

- A [CLI 1.0.0](../docs/auditoria.md) conclui o REQ-11 nos consumidores de referência HTML e Angular. O perfil de cobranças tem 62 verificações em quatro contextos. A aprovação usa revisão simulada apenas em testes isolados. A alteração de espaçamento resultou em 82,5% e a modificação do pacote em 90% com falha crítica. A restauração voltou a 100%. Faltam REQ-12 e o aceite de paridade. Total de 17 de 19 (89,5%).
- [IA e agentes](../docs/agentes.md) conclui o REQ-10. O painel registra 16 de 19 marcos (84,2%) e governança registra 1 de 3 (33,3%). Faltam a CLI de auditoria, a certificação GitLab dos consumidores e a revisão restante para o aceite de paridade.
- Os schemas Draft 7 passaram com as entradas geradas e rejeitaram dados incompletos e versões inválidas. Instalador, consultas e compatibilidade foram testados em projeto temporário com o pacote da release. A descoberta automática por um modelo em sessão interativa não foi avaliada.
- A área de IA manteve as superfícies e a navegação do portal. A correção do contraste dos comandos passou no axe em desktop escuro e tela estreita clara RTL. Passaram também os 35 testes Node, o painel sem API e sem JavaScript, o teste de navegador, os vínculos de 660 HTMLs e os 12 cenários de release. As seis comparações visuais da release tiveram diferença zero.
- A [revisão da Linha do tempo ampla e Orientação guiada](../docs/design/paridade-linha-do-tempo-ampla-e-orientacao-guiada.md) elevou a contagem para 30 de 132 rotas e 683 de 3.681 variantes (18,6%). Restam 2.998. O boletim registra as adaptações frente ao benchmark. Após compartilhar os tokens de botões secundários entre portal e downloads, passaram os oito cenários e 16 auditorias axe de página e estado aberto.

- A suíte offline passou com 132 HTMLs sem rede, oito larguras, claro, escuro e RTL no Chromium. A validação da área de IA também passou no Firefox com `NEXUS_TEST_FIREFOX=1 node scripts/check-governance.mjs`. Os testes de contratos públicos e fluxos passaram. O job remoto do GitLab não foi executado.

## Entregas anteriores

- [Integração e release 0.2.0](../docs/release.md) chegou a 4 de 4 marcos. O painel registra 15 de 19 no projeto (78,9%). A paridade formal e os três marcos de governança permanecem em aberto.
- Os pacotes local e npm foram reproduzidos em diretórios distintos com os mesmos [hashes](../release/0.2.0/SHA256SUMS). Os 12 cenários de HTML, Angular e portal passaram em Chromium e Firefox. As seis imagens de referência apresentaram diferença zero na rodada registrada. O controle negativo rejeitou a imagem trocada e o limite de 1 byte para o pacote npm.
- O pipeline do produto roda localmente. O job GitLab remoto não foi executado. A medição de cobertura do Node não inclui a suíte de navegador. [Evidências e limites](../docs/adr/002-release.md).
- A execução local de `release:verify` terminou com código zero. Foram aprovados 35 testes, 660 HTMLs estáticos, os 132 downloads sem rede, as oito larguras e os hashes dos dois arquivos. O catálogo usou Chromium 156 e a matriz de release usou Chromium e Firefox 159. A validação focada das dicas a 320 px passou nas duas direções com oito auditorias axe.

- [Modelos e fluxos](../docs/design/modelos-e-fluxos.md) reúne 62 destinos e uma jornada de atendimento em `/fluxos`. O marco do REQ-09 eleva a etapa para 3 de 4 e o total para 12 de 19 (63,2%). O responsável autorizou a marca em texto atual. O aceite formal aguarda a revisão das 3.023 variantes restantes.
- O build gerou 136 rotas. Passaram os 35 testes, o teste de navegador, o painel, o fluxo de atendimento em duas configurações e seis auditorias axe. A confirmação de conta passou a usar o envio do formulário após uma falha de reabertura rápida. Oito ciclos de suspensão e reativação foram verificados nos HTMLs autônomos.
- A suíte completa `test:design:offline` passou após a correção da conta, incluindo 132 downloads, dois temas, RTL e oito larguras. A inspeção confirmou os vínculos em 660 HTMLs. O painel distingue cobertura do inventário e revisão de paridade com base nos 14 relatórios.

- Núcleo e catálogo por lotes concluídos em 5 de 5 marcos. O painel exibe 11 de 19 no conjunto (57,9%). [Contrato v1](../packages/README.md) e [ADR de geração](../docs/adr/001-tokens-e-contratos.md).
- A fonte de tokens 1.0.0 gera 85 propriedades por tema. Foram verificados 13 pares de contraste em cada modo, as 33 exportações do pacote, a montagem e o descarte de 14 módulos e os valores CSS no Chromium. Passaram 35 testes automatizados, o teste de navegador, o painel estático e dinâmico, o build de 135 rotas e a inspeção de 660 HTMLs.
- A suíte completa `test:design:offline` passou em oito larguras com RTL, axe nos dois temas e 132 downloads sem rede. A comparação com `1f5aa18` preservou as 40 propriedades preexistentes em ambos os temas.

- O painel de andamento agora contém os dados no HTML publicado. A regressão reproduziu a tela sem indicadores ao bloquear os JSONs no build anterior. Passaram o build de 135 rotas, 25 testes e a verificação do painel a 320 px no modo dinâmico e no estático sem API, inclusive sem JavaScript. O axe passou nos dois cenários com JavaScript.
- O build de 135 rotas inclui a plataforma e o painel em `/andamento`. O pacote passou de 339 para 218 MiB com o Bootstrap compactado nos downloads. Passaram os 25 testes, a comparação dos estilos nos 660 HTMLs, o diálogo offline nas quatro combinações de tema e direção e os vínculos de 132 rotas, 937 exemplos e 3.681 variantes.
- A revisão de Confirmações, Separadores e Linha do tempo acrescentou 63 variantes em 19 grupos. As 16 auditorias axe passaram após a correção de contraste no HTML offline. [Evidência das três famílias](../docs/design/paridade-confirmacoes-separadores-e-linha-do-tempo.md)
- Na revisão `87f513e`, passaram os 25 testes automatizados, o teste de navegador, a suíte completa `test:design:offline` com 132 downloads e oito larguras, o build de 135 rotas e a inspeção de vínculos em 660 HTMLs estáticos.
- Os 14 relatórios abrangem 28 de 132 rotas (21,2%), 199 de 937 exemplos (21,2%) e 658 de 3.681 variantes (17,9%). Restam 104 rotas e 3.023 variantes para revisão detalhada.
- A revisão verificou 21 variantes de Reprodução de mídia, 9 de Rolagem personalizada e 43 de Avaliação por estrelas no catálogo e nos HTMLs sem rede. As 12 auditorias axe passaram. O encerramento do clipe mantém seu limite temporal, pausa o vídeo e devolve o foco ao disparador no próprio comando de fechar. [Evidência das três famílias](../docs/design/paridade-midia-rolagem-e-avaliacao.md)
- Passaram a suíte completa `test:design:offline` com 132 downloads sem rede e oito larguras, os 25 testes automatizados, o teste de navegador, o build de 135 rotas e a inspeção de vínculos em 660 HTMLs estáticos.
- Os 13 relatórios de paridade abrangem 25 de 132 rotas (18,9%), 180 de 937 exemplos (19,2%) e 595 de 3.681 variantes (16,2%). A contagem cruza os identificadores únicos dos relatórios com o [inventário](../docs/benchmark/example-inventory.json). Restam 107 rotas e 3.086 variantes para revisão detalhada. O vínculo estrutural está completo.
- A revisão verificou 33 variantes de Avatares, 15 de Bloqueio contextual e 9 de Arrastar e soltar no catálogo e nos HTMLs sem rede. As 12 auditorias axe passaram. Operações que terminam em segundo plano preservam o foco quando a pessoa já está usando outro controle. [Evidência das três famílias](../docs/design/paridade-avatares-bloqueio-e-movimento.md)
- Passaram a suíte completa `test:design:offline` com 132 downloads sem rede e oito larguras, os 25 testes automatizados, o teste de navegador, o build de 135 rotas e a inspeção de vínculos em 660 HTMLs estáticos.
- A revisão verificou 54 variantes de Botões, 30 de Dicas contextuais e 62 de Tipografia no catálogo e nos HTMLs sem rede. As 16 auditorias axe passaram. O balão por foco e ponteiro permanece aberto ao clique do mouse e conserva a alternância no toque. [Evidência das três famílias](../docs/design/paridade-botoes-dicas-e-tipografia.md)
- Passaram a suíte completa `test:design:offline` com 132 downloads sem rede e oito larguras, os 25 testes automatizados, o teste de navegador, o build de 135 rotas e a inspeção de vínculos em 660 HTMLs estáticos.
- A revisão verificou 16 variantes de Carrossel e 12 de Rodapé no catálogo e nos HTMLs sem rede. As oito auditorias axe passaram. O carrossel inicia pausado quando já há foco dentro dele, e a barra de ações do rodapé permanece visível durante a rolagem da área de edição. [Evidência das duas famílias](../docs/design/paridade-carrossel-e-rodape.md)
- Passaram a suíte completa `test:design:offline` com 132 downloads sem rede e oito larguras, os 25 testes automatizados, o teste de navegador, o build de 135 rotas e a inspeção de vínculos em 660 HTMLs estáticos.
- A revisão verificou 30 variantes de Indicadores de carregamento e 26 de Barras de progresso no catálogo e nos HTMLs sem rede. As 12 auditorias axe passaram. Desmontar uma operação pendente limpa o aviso de espera e restaura a barra de exportação ao valor inicial. [Evidência das duas famílias](../docs/design/paridade-carregamento-e-progresso.md)
- Passaram a suíte completa `test:design:offline` com 132 downloads sem rede e oito larguras, os 25 testes automatizados, o teste de navegador, o build de 135 rotas e a inspeção de vínculos em 660 HTMLs estáticos.
- A revisão verificou 28 variantes de Barra de navegação e 14 de Grupos de itens no catálogo e nos HTMLs sem rede. As oito auditorias axe passaram. A busca reconhece destinos sem acento. Os detalhes do protocolo começam recolhidos e recebem o foco ao abrir. [Evidência das duas famílias](../docs/design/paridade-barra-de-navegacao-e-grupos-de-itens.md)
- Passaram a suíte completa `test:design:offline` com 132 downloads sem rede e oito larguras, os 25 testes automatizados, o teste de navegador, o build de 135 rotas e a inspeção de vínculos em 660 HTMLs estáticos.
- A revisão verificou 12 variantes de Painel lateral e 23 de Paginação e caminho de navegação no catálogo e nos HTMLs sem rede. As 12 auditorias axe passaram. A apresentação responsiva do painel transfere o foco entre o cabeçalho integrado e o disparador da sobreposição. [Evidência das duas famílias](../docs/design/paridade-painel-lateral-e-paginacao.md)
- O fechamento devolve o foco ao disparador no próprio comando, preservando o foco de um segundo painel aberto imediatamente depois. O reteste dirigido passou no catálogo e nos HTMLs sem rede.
- Passaram a suíte completa `test:design:offline` com 132 downloads sem rede e oito larguras, os 25 testes automatizados, o teste de navegador, o build de 135 rotas e a inspeção de vínculos em 660 HTMLs estáticos.
- A revisão verificou 16 variantes de Avisos temporários e 20 de Menus no catálogo e nos HTMLs sem rede. As oito auditorias axe passaram. Os menus fecham ao clicar novamente e ajustam a posição vertical para manter o disparador acessível perto da borda da janela. [Evidência das duas famílias](../docs/design/paridade-avisos-e-menus.md)
- Passaram a suíte completa `test:design:offline` com 132 downloads sem rede e oito larguras, os 25 testes automatizados, o teste de navegador, o build de 135 rotas e a inspeção de vínculos em 660 HTMLs estáticos.
- A revisão verificou 38 variantes de Etiquetas e 9 de Conteúdo expansível no catálogo e nos HTMLs sem rede. As oito auditorias axe passaram. Etiquetas longas agora quebram na mensagem de status, mantendo o controle de remoção acessível em telas estreitas. [Evidência das duas famílias](../docs/design/paridade-etiquetas-e-conteudo-expansivel.md)
- Passaram a suíte completa `test:design:offline` com 132 downloads sem rede e oito larguras, os 25 testes automatizados, o teste de navegador, o build de 135 rotas e a inspeção de vínculos em 660 HTMLs estáticos.
- A revisão de Sanfona verificou 14 variantes no catálogo e nos HTMLs sem rede em desktop escuro LTR e tela estreita clara RTL. As quatro auditorias axe passaram com a lista de conferência aberta. [Evidência de Sanfona](../docs/design/paridade-sanfona.md)
- Passaram a suíte completa `test:design:offline` com 132 downloads sem rede e oito larguras, os 25 testes automatizados, o teste de navegador, o build de 135 rotas e a inspeção de vínculos em 660 HTMLs estáticos.
- A revisão de Abas verificou 30 variantes no catálogo e nos HTMLs sem rede, nos temas escuro LTR e claro RTL. A distribuição justificada mantém larguras iguais quando há quebra de linha. As seis auditorias axe passaram. [Evidência de Abas](../docs/design/paridade-abas.md)
- Passaram a suíte completa `test:design:offline` com 132 downloads sem rede e oito larguras, os 25 testes automatizados, o teste de navegador, o build de 135 rotas e a inspeção de vínculos em 660 HTMLs estáticos.
- A revisão de Alertas verificou 19 variantes no catálogo e nos HTMLs sem rede em desktop escuro LTR e tela estreita clara RTL. As oito auditorias axe passaram. A suíte cobre descarte e restauração por teclado, ações de consulta, foco no resumo de erros e correção dos campos. [Evidência de Alertas](../docs/design/paridade-alertas.md)
- Nesta rodada passaram a suíte completa `test:design:offline` com 132 downloads sem rede e oito larguras, os 25 testes automatizados, o teste de navegador, o build de 135 rotas e a inspeção de vínculos em 660 HTMLs estáticos.
- A primeira rodada de paridade verificou 12 variantes de Diálogos modais no catálogo e nos HTMLs sem rede, em desktop escuro LTR e tela estreita clara RTL. A rolagem da página agora fica bloqueada enquanto o diálogo está aberto. O corpo de conferência continua rolável por teclado. As oito auditorias axe da rodada passaram. [Evidência dos diálogos](../docs/design/paridade-dialogos-modais.md)
- A suíte de design revelou que reabrir rapidamente as confirmações de revogação em Conexões da conta e de encerramento de sessão em Segurança do usuário podia perder a ação. Os fluxos passaram a concluir cada decisão no próprio evento de confirmar ou cancelar. Cada cenário de regressão passou em cinco ciclos no catálogo e cinco no HTML sem rede.
- A suíte completa `test:design:offline` passou no Chromium, com 132 HTMLs sem rede, auditorias axe em claro e escuro, RTL e oito larguras de 320 a 1920 px. Passaram também os 25 testes automatizados, o teste de navegador, o build estático de 135 rotas e a verificação de vínculos com 660 arquivos HTML.
- O responsável [aceitou a etapa com leitor de tela](../docs/design/revisao-acessibilidade-catalogo.md#aceite-da-etapa) com base na evidência disponível. O painel marca 2 de 4 marcos concluídos em Catálogo de referência e fluxos (50%).
- A [verificação de vínculos](../docs/design/verificacao-vinculos-catalogo.md) passou nas 132 rotas, nos 937 destinos renderizados e nos 660 HTMLs estáticos. Conferiu também os vínculos das 3.681 variantes no inventário. Os 25 testes automatizados, o teste de navegador e o build estático passaram.
- A validação de estados, interações e composição por família e o aceite formal de paridade seguem em aberto.

## Primeira rodada com Orca

- A [primeira rodada com Orca](../docs/design/revisao-acessibilidade-catalogo.md#rodada-com-orca) confirmou os anúncios de busca, diálogo, três erros de autenticação, paginação e dados de gráfico no Chromium. A evidência foi coletada no registro de fala do leitor, sem reprodução de áudio.
- A busca atualiza a lista a cada tecla e anuncia a contagem após 300 ms de pausa. O ajuste foi retestado com uso do Orca. Passaram os 25 testes automatizados, a checagem das 132 rotas, a rodada dirigida de busca e teclado com axe e o build estático.
- O inventário permanece com 132 rotas, 937 exemplos e 3.681 variantes vinculados, todos a 100%. A revisão de acessibilidade além da amostra, a reprodução de áudio assistivo e o aceite formal de paridade seguem pendentes.

## Validação offline dos HTMLs

- O comando `npm run test:design:offline` verificou os 132 HTMLs baixados no Chromium gerenciado, em um contexto com rede desligada. A suíte também abriu a Lista de usuários por um link relativo da Conta do usuário e confirmou o bloqueio de uma tentativa de carregar um CSS externo ao HTML.
- A rodada completa terminou com código zero e verificou os fluxos, o axe em claro e escuro, a direção RTL e as oito larguras de 320 a 1920 px.
- A ampliação da suíte revelou uma referência ao nome anterior do validador no fluxo de link por e-mail e uma disputa de foco ao fechar um evento da agenda. Os dois fluxos foram corrigidos e retestados. A agenda passou em cinco ciclos no catálogo e cinco no HTML com rede bloqueada.
- Os 25 testes automatizados, a checagem das 132 rotas e o build estático passaram. A cobertura do inventário permanece em 132 rotas, 937 exemplos e 3.681 variantes vinculados, todos a 100%.
- O modo padrão mantém a verificação por `file:`. O Chromium gerenciado bloqueia a abertura direta desse protocolo. A revisão com leitor de tela e o aceite formal de paridade seguem pendentes. [Comandos e ambiente](ENVIRONMENT.md)

## Segunda rodada de acessibilidade

- A [segunda rodada de acessibilidade](../docs/design/revisao-acessibilidade-catalogo.md#segunda-rodada) identificou as páginas e os controles de dados dos gráficos, adicionou uma transcrição da vinheta e corrigiu o fechamento da janela flutuante. O inventário mantém 100% de vínculo nas 132 rotas, nos 937 exemplos e nas 3.681 variantes.
- Os 25 testes automatizados e a validação das 132 rotas passaram. Os testes dirigidos e o axe verificaram seis páginas em claro LTR e escuro RTL a 320 px e escuro LTR a 1440 px. Os 12 HTMLs das duas configurações móveis funcionaram com a rede bloqueada. A transcrição também foi conferida em Painéis avançados, Painéis básicos e Perguntas frequentes.
- A árvore de acessibilidade do Chromium confirmou o nome de uma página, do controle de dados de um gráfico e da vinheta. O teste de sobreposição confirmou que a janela flutuante fecha ao cruzar o controle focado e aceita Escape fora do player.
- A suíte completa de design parou na abertura do primeiro HTML com `file:`, bloqueado pelo Chromium gerenciado. A leitura com tecnologia assistiva e o aceite formal de paridade seguem pendentes.

## Primeira rodada de acessibilidade

- A [primeira rodada de acessibilidade](../docs/design/revisao-acessibilidade-catalogo.md) corrigiu a busca por teclado, o foco nos destinos do inventário e a associação de erros aos campos de autenticação. O inventário mantém os vínculos das 132 rotas, dos 937 exemplos e das 3.681 variantes.
- Os 25 testes automatizados e a checagem das 132 rotas passaram. Os percursos de teclado e o axe foram verificados no Chromium em claro LTR e escuro RTL a 320 px e escuro LTR a 1440 px. Os quatro fluxos de verificação e recuperação foram executados também nos oito HTMLs correspondentes aos dois ambientes móveis com a rede bloqueada.
- A árvore de acessibilidade do Chromium confirmou a referência às mensagens de erro na verificação de e-mail, na recuperação de senha e na verificação em duas etapas. A leitura com tecnologia assistiva segue pendente. O ambiente não disponibiliza um leitor de tela instalado.
- A suíte de design chegou ao bloqueio de `file:` pelo Chromium gerenciado no primeiro download (`nexus-alertas.html`). O aceite formal de paridade permanece pendente.

## Validação do lote de painéis finais

- O [lote de Painéis avançados, Painéis estatísticos, Painéis analíticos e Painéis com ações](../docs/design/paineis-avancados-estatisticos-analiticos-acoes.md) vinculou 64 exemplos e 141 variantes. A cobertura chega a 132 de 132 rotas, 937 de 937 exemplos e 3.681 de 3.681 variantes, todos a 100%.
- Os 25 testes automatizados e a checagem das 132 rotas passaram. O build confirmou as quatro páginas, o painel e os 16 HTMLs baixáveis.
- Os testes dirigidos cobriram períodos e filtros, notificações, vagas, respostas, alertas, restauração da projeção, aprovações, exclusão com confirmação e seleção de arquivos. As páginas foram verificadas no axe a 320 px, nos dois temas e direções, e a 1440 px em escuro LTR. Os 16 HTMLs foram exercitados com a rede bloqueada.
- A suíte completa de design parou na abertura do primeiro download por `file:` (`nexus-alertas.html`), bloqueada pelo Chromium gerenciado.
- A revisão manual de acessibilidade e o aceite de paridade seguem pendentes. Também seguem pendentes a logomarca oficial, o teste de vídeo no Firefox Cloud e os marcos de distribuição e governança.

## Validação do lote de negociação, diálogos e painéis básicos

- O [lote de Nova negociação, Diálogos em contexto e Painéis básicos](../docs/design/negociacao-dialogos-paineis.md) vinculou 43 exemplos e 106 variantes. A cobertura é de 128 de 132 rotas (97%), 873 de 937 exemplos (93,2%) e 3.540 de 3.681 variantes (96,2%).
- Os 25 testes automatizados e a checagem das 132 rotas passaram. O build confirmou as três páginas, o painel e os 12 HTMLs baixáveis.
- Os testes dirigidos cobriram o assistente de proposta, abertura e fechamento por teclado dos 17 diálogos, validação de confirmação, convites, galeria, permissões, busca, agendamento, desfazer e estados interativos dos painéis. Quatro diálogos também foram auditados abertos. As páginas foram verificadas no axe a 320 px, nos dois temas e direções, e a 1440 px em escuro LTR. Os 12 HTMLs foram exercitados com a rede bloqueada.
- A suíte completa de design parou na abertura do primeiro download por `file:` (`nexus-alertas.html`), bloqueada pelo Chromium gerenciado.
- Próximo lote. Painéis avançados, Painéis estatísticos, Painéis analíticos e Painéis com ações. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de duas etapas, pedido e imóvel

- O [lote de Verificação em duas etapas, Finalização de pedido e Anúncio de imóvel](../docs/design/duas-etapas-pedido-imovel.md) vinculou 6 exemplos e 21 variantes. A cobertura é de 125 de 132 rotas (94,7%), 830 de 937 exemplos (88,6%) e 3.434 de 3.681 variantes (93,3%).
- Os 25 testes automatizados e a checagem das 132 rotas passaram. O build confirmou as três páginas, o painel e os 12 HTMLs baixáveis.
- A verificação dirigida cobriu os três métodos de verificação, a recusa do código de outro método, a validação por etapa, o frete e o total do pedido, a prévia do imóvel, a completude e as confirmações fictícias. As páginas passaram no axe em claro e escuro, LTR e RTL a 320 px e escuro LTR a 1440 px. Os 12 HTMLs foram exercitados com a rede bloqueada.
- A suíte completa de design parou no primeiro download (`nexus-alertas.html`) porque o Chromium gerenciado bloqueia a abertura por `file:`.
- Próximo lote. Nova negociação, Diálogos em contexto e Painéis básicos. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de verificação de e-mail e recuperação de senha

- O [lote de Verificação de e-mail, Redefinição de senha e Recuperação de senha](../docs/design/verificacao-e-recuperacao-de-senha.md) vinculou 3 exemplos e 14 variantes. A cobertura é de 122 de 132 rotas (92,4%), 824 de 937 exemplos (87,9%) e 3.413 de 3.681 variantes (92,7%).
- Os 25 testes automatizados e a checagem das 132 rotas passaram. O build confirmou as três páginas, o painel e os 12 HTMLs baixáveis. O Chromium gerenciado bloqueou a suíte de design no primeiro download aberto por `file:` (`nexus-alertas.html`).
- A verificação dirigida cobriu código incorreto, espera para reenvio, senhas divergentes, alternância de visibilidade, sucesso da redefinição e as duas alternativas de recuperação. O teste com rede bloqueada percorreu Entrada, Recuperação, Verificação, Redefinição e o retorno à Entrada pelos HTMLs baixáveis.
- As três páginas passaram no axe em claro e escuro, LTR e RTL a 320 px e escuro LTR a 1440 px. A comparação em desktop confirmou a moldura, os cartões e a tipografia do catálogo. Os 12 downloads também passaram na checagem dirigida com rede bloqueada.
- Próximo lote. Verificação em duas etapas, Finalização de pedido e Anúncio de imóvel. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de nova fatura, entrada e cadastro

- O [lote de Nova fatura, Entrar e Cadastro de conta](../docs/design/nova-fatura-e-autenticacao.md) vinculou 14 exemplos e 64 variantes. A cobertura é de 119 de 132 rotas (90,2%), 821 de 937 exemplos (87,6%) e 3.399 de 3.681 variantes (92,3%).
- Passaram os 25 testes automatizados e a checagem das 132 rotas. O build confirmou as três rotas, o painel e 12 downloads. A validação dirigida cobriu origens, itens, descontos e criação de fatura, carrosséis, entrada simulada, marcador após recarregar, provedores de exemplo, aceite de termos e assistente de cadastro. Os HTMLs foram exercitados com a rede bloqueada. A rodada completa sinalizou contraste na navegação ao sair da ficha do carrossel. O achado não se repetiu nas verificações isoladas em claro e escuro nem na segunda rodada completa, que chegou ao bloqueio do Chromium ao abrir o primeiro download por `file:`.
- Próximo lote entre os destinos ainda sem vínculos. Verificação de e-mail, Redefinição de senha e Recuperação de senha. Seguem pendentes a abertura direta por `file:` no Chromium gerenciado, a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de lista, prévia e edição de faturas

- O [lote de Lista de faturas, Prévia da fatura e Editar fatura](../docs/design/lista-previa-edicao-faturas.md) vinculou 17 exemplos e 58 variantes. A cobertura é de 116 de 132 rotas (87,9%), 807 de 937 exemplos (86,1%) e 3.335 de 3.681 variantes (90,6%).
- Passaram os 25 testes automatizados e a checagem das 132 rotas. O build confirmou as três rotas, o painel e 12 downloads. A validação dirigida cobriu filtros e exportação, pagamentos, movimentação de itens, descontos e tributos em centavos, confirmação de exclusão e o caminho completo de edição e pagamento da mesma fatura, inclusive nos HTMLs com a rede bloqueada.
- Próximo lote entre os destinos ainda sem vínculos. Nova fatura, Entrar e Cadastro de conta. Seguem pendentes a abertura direta por `file:` no Chromium gerenciado, a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de acesso restrito, ajuda e planos

- O [lote de Acesso restrito, Perguntas frequentes e Planos e preços](../docs/design/acesso-faq-planos.md) vinculou 19 exemplos e 42 variantes. A cobertura é de 113 de 132 rotas (85,6%), 790 de 937 exemplos (84,3%) e 3.277 de 3.681 variantes (89,0%).
- Passaram os 25 testes automatizados e a checagem das 132 rotas no Chromium. O build estático confirmou o painel, as três rotas e 12 downloads. Os fluxos dirigidos cobriram motivo obrigatório, filtros de busca, abertura com foco, avaliação, seleção de trecho do vídeo, preço anual em USD, complementos, diferenças e limite de vagas. Os HTMLs foram exercitados com a rede bloqueada.
- Próximo lote entre os destinos ainda sem vínculos. Lista de faturas, Prévia da fatura e Editar fatura. Seguem pendentes a abertura direta por `file:` no Chromium gerenciado, a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de erro, manutenção e lançamento

- O [lote de Página de erro, Manutenção e Em breve](../docs/design/erro-manutencao-em-breve.md) vinculou 22 exemplos e 31 variantes. A cobertura é de 110 de 132 rotas (83,3%), 771 de 937 exemplos (82,3%) e 3.235 de 3.681 variantes (87,9%).
- Passaram os 25 testes automatizados e a checagem das 132 rotas no Chromium. O build estático confirmou o painel, as três rotas e os 12 downloads. Os fluxos dirigidos cobriram busca sem acentos, histórico e recuperação, avanço da manutenção e reabertura de recursos, formulários fictícios, votação, comentário e CSV. Os HTMLs foram exercitados com a rede bloqueada.
- Próximo lote entre os destinos ainda sem vínculos. Acesso restrito, Perguntas frequentes e Planos e preços. Seguem pendentes a abertura direta por `file:` no Chromium gerenciado, a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de lista, página e editor de artigos

- O [lote de Lista de artigos, Página de artigo e Editor de artigo](../docs/design/lista-pagina-editor-de-artigos.md) vinculou 25 exemplos e 52 variantes. A cobertura é de 107 de 132 rotas (81,1%), 749 de 937 exemplos (79,9%) e 3.204 de 3.681 variantes (87,0%).
- Passaram os 25 testes automatizados e a checagem das 132 rotas no Chromium. O build estático confirmou o painel, as três rotas e os 12 downloads. A validação dirigida cobriu filtros, marcadores, navegação por artigo, foco do sumário, comentário tratado como texto, checklist, imagem local, restauração de rascunho e publicação ou agendamento simulados. Os HTMLs foram exercitados com a rede bloqueada.
- Próximo lote entre os destinos ainda sem vínculos. Página de erro, Manutenção e Em breve. Seguem pendentes a abertura direta por `file:` no Chromium gerenciado, a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de conexões da conta e assistentes pessoais

- O [lote de Conexões da conta, Editar perfil e Alterar senha](../docs/design/conexoes-editar-perfil-alterar-senha.md) vinculou 13 exemplos e 38 variantes. A cobertura é de 104 de 132 rotas (78,8%), 724 de 937 exemplos (77,3%) e 3.152 de 3.681 variantes (85,6%).
- Passaram os 25 testes automatizados e a checagem das 132 rotas no Chromium. O build estático confirmou o painel, as três rotas e 12 downloads. Os fluxos dirigidos cobriram reconexão em lote, opções de sincronização, confirmação de revogação e foco, prévia de mídia, ida e volta pelas etapas, conferência de senha fictícia e limpeza dos campos. Os downloads foram exercitados com a rede bloqueada.
- Próximo lote entre os destinos ainda sem vínculos. Lista de artigos, Página de artigo e Editor de artigo. Seguem pendentes a abertura direta por `file:` no Chromium gerenciado, a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de segurança da conta, cobrança e preferências

- O [lote de Segurança da conta, Cobrança e planos e Preferências de notificação](../docs/design/seguranca-cobranca-preferencias-da-conta.md) vinculou 26 exemplos e 84 variantes. A cobertura é de 101 de 132 rotas (76,5%), 711 de 937 exemplos (75,9%) e 3.114 de 3.681 variantes (84,6%).
- Passaram os 25 testes automatizados e a checagem das 132 rotas no Chromium. O build estático confirmou o painel, as três rotas e 12 downloads. A rodada dirigida cobriu a confirmação de senha fictícia, a remoção de chave e sessão com retorno de foco, a comparação de planos, o CSV, o orçamento e o descarte de preferências. Os HTMLs foram testados com a rede bloqueada.
- Próximo lote entre os destinos ainda sem vínculos. Conexões da conta, Editar perfil e Alterar senha. Seguem pendentes a abertura direta dos downloads por `file:` no Chromium gerenciado, a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de projetos do perfil, conexões do perfil e minha conta

- O [lote de Projetos do perfil, Conexões do perfil e Minha conta](../docs/design/projetos-conexoes-minha-conta.md) vinculou 35 exemplos e 77 variantes. A cobertura chegou a 98 de 132 rotas, 685 de 937 exemplos e 3.030 de 3.681 variantes.
- Passaram os 25 testes automatizados e a checagem das 132 rotas no Chromium. O build estático confirmou o painel, as três rotas e 12 downloads. A rodada dirigida cobriu filtros combinados, ordenação, seguir contatos, prévia de mídia e visibilidade, competências principais, descartar, exportação JSON e confirmação de exclusão. Os HTMLs foram exercitados com a rede bloqueada.
- Próximo lote entre os destinos ainda sem vínculos. Segurança da conta, Cobrança e planos e Preferências de notificação. Seguem pendentes a abertura direta dos downloads por `file:` no Chromium gerenciado, a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de conexões do usuário, perfil e equipes

- O [lote de Conexões do usuário, Perfil e Equipes](../docs/design/conexoes-perfil-equipes.md) vinculou 25 exemplos e 59 variantes. A cobertura chegou a 95 de 132 rotas, 650 de 937 exemplos e 2.953 de 3.681 variantes.
- Passaram os 25 testes automatizados e a checagem das 132 rotas no Chromium. O build estático confirmou o painel, as três rotas e 12 downloads. Os fluxos dirigidos cobriram busca e categoria, confirmação e foco, criação e revogação de identificador fictício, cópia e filtro de atividade, mídia incorporada e sincronização da participação nas equipes em duas listas. Os HTMLs foram exercitados com a rede bloqueada.
- Próximo lote entre os destinos ainda sem vínculos. Projetos do perfil, Conexões do perfil e Minha conta. Seguem pendentes a abertura direta dos downloads por `file:` no Chromium gerenciado, a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de segurança, cobrança e notificações

- O [lote de Segurança do usuário, Cobrança e planos do usuário e Notificações do usuário](../docs/design/seguranca-planos-notificacoes.md) vinculou 26 exemplos e 88 variantes. A cobertura chegou a 92 de 132 rotas, 625 de 937 exemplos e 2.894 de 3.681 variantes.
- Passaram os 25 testes automatizados e a checagem dos 132 caminhos no Chromium. O build estático confirmou o painel, as três rotas e 12 combinações de downloads. A suíte de design chegou à etapa offline e o Chromium gerenciado bloqueou a primeira abertura por `file:` (alertas). A rodada dirigida exercitou os novos fluxos no portal e nos HTMLs autônomos servidos por interceptação, com a rede bloqueada para os downloads.
- Próximo lote entre os destinos ainda sem vínculos. Conexões do usuário, Perfil e Equipes. Seguem pendentes a abertura direta por `file:` neste ambiente, a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de cadastro, lista de usuários e conta

- O [lote de Formulário de cadastro, Lista de usuários e Conta do usuário](../docs/design/cadastro-lista-conta.md) vinculou 21 exemplos e 63 variantes. A cobertura chegou a 89 de 132 rotas, 599 de 937 exemplos e 2.806 de 3.681 variantes.
- Passaram os 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium com teclado, RTL, oito larguras, axe em claro e escuro e 89 exemplos offline. A validação dirigida cobriu contatos e rascunho do cadastro, filtros do diretório, confirmação de ações na conta e navegação entre os HTMLs baixados. O build verificou as três rotas e o painel.
- Próximo lote entre os destinos ainda sem vínculos. Segurança do usuário, Cobrança e planos do usuário e Notificações do usuário. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de publicações, agenda e consulta

- O [lote de Publicações, Agenda e Consulta de registros](../docs/design/publicacoes-agenda-consulta.md) vinculou 10 exemplos e 38 variantes. A cobertura chegou a 86 de 132 rotas, 578 de 937 exemplos e 2.743 de 3.681 variantes.
- Passaram os 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium com teclado, RTL, oito larguras, axe em claro e escuro e exemplos offline. As verificações dirigidas cobriram cronograma e revisão editorial, filtros da agenda, navegação por período, detalhe com retorno de foco, densidade, filtros e seleção entre páginas. O build confirmou o painel, as três rotas e os downloads a 320 px.
- Próximo lote entre os destinos ainda sem vínculos. Formulário de cadastro, Lista de usuários e Conta do usuário. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de arquivos, ponto de venda e conversas

- O [lote de Gerenciador de arquivos, Ponto de venda e Conversas](../docs/design/arquivos-ponto-de-venda-conversas.md) vinculou 7 exemplos e 62 variantes. A cobertura chegou a 83 de 132 rotas, 568 de 937 exemplos e 2.705 de 3.681 variantes.
- Passaram os 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium com teclado, RTL, oito larguras, axe em claro e escuro e exemplos offline. As verificações dirigidas cobriram arquivos locais, versões, comentários e lixeira, desconto e retomada de venda, respostas e anexos de chat. O build confirmou o painel, as três rotas e os downloads a 320 px.
- Próximo lote entre os destinos ainda sem vínculos. Publicações, Agenda e Consulta de registros. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de vendedor, avaliações e correio

- O [lote de Detalhe do vendedor, Avaliações e Correio](../docs/design/detalhe-vendedor-avaliacoes-correio.md) vinculou 28 exemplos e 82 variantes. A cobertura chegou a 80 de 132 rotas, 561 de 937 exemplos e 2.643 de 3.681 variantes.
- Passaram os 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium com teclado, RTL, oito larguras, axe em claro e escuro e exemplos offline. As verificações dirigidas cobriram estoque, notas, filtros e seleção de avaliações, moderação, favoritos, navegação, leitura, adiamento, lixeira, anexo e envio simulado. O build confirmou o painel, as três rotas e os downloads a 320 px.
- Próximo lote entre os destinos ainda sem vínculos. Gerenciador de arquivos, Ponto de venda e Conversas. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de transações e vendedores

- O [lote de Transações, Detalhe da transação e Vendedores](../docs/design/transacoes-detalhe-vendedores.md) vinculou 22 exemplos e 63 variantes. A cobertura chegou a 77 de 132 rotas, 533 de 937 exemplos e 2.561 de 3.681 variantes.
- Passaram os 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium com teclado, RTL, oito larguras, axe em claro e escuro e exemplos offline. As verificações dirigidas cobriram CSV filtrado e entre páginas, fatura HTML, cancelamento e confirmação de reembolso, cópia manual, filtros do histórico e decisões de inscrição. O build confirmou o painel, as três rotas e os downloads offline a 320 px.
- Próximo lote entre os destinos ainda sem vínculos. Detalhe do vendedor, Avaliações e Correio. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de lista e grades

- O [lote de Lista de produtos, Grade de produtos e Grade de projetos](../docs/design/listas-grades-produtos-projetos.md) vinculou 17 exemplos e 55 variantes. A cobertura chegou a 74 de 132 rotas, 511 de 937 exemplos e 2.498 de 3.681 variantes.
- Passaram os 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium com teclado, RTL, oito larguras, axe em claro e escuro e exemplos offline. As verificações dirigidas cobriram filtros, ocultação de colunas, paginação, carregamento adicional, prévia e retorno de foco, arquivamento e restauração e troca de apresentação do quadro. O build confirmou o painel, as três rotas e os downloads offline a 320 px.
- Próximo lote entre os destinos ainda sem vínculos. Transações, Detalhe da transação e Vendedores. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de indicadores, categorias e novo produto

- O [lote de Painel de indicadores, Categorias e Novo produto](../docs/design/indicadores-categorias-novo-produto.md) vinculou 30 exemplos e 87 variantes. A cobertura chegou a 71 de 132 rotas, 494 de 937 exemplos e 2.443 de 3.681 variantes.
- Passaram os 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium com teclado, RTL, oito larguras, axe em claro e escuro e exemplos offline. As verificações dirigidas cobriram cronograma e margem, criação e edição de subcategorias com retorno de foco, mídia e texto alternativo, preservação das variantes e validação de prontidão. O build confirmou o painel, as três rotas e os downloads offline a 320 px.
- Próximo lote entre os destinos ainda sem vínculos. Lista de produtos, Grade de produtos e Grade de projetos. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de Visão geral, operação e projetos

- O [lote de Visão geral, Painel operacional e Painel de projetos](../docs/design/paineis-visao-operacao-projetos.md) vinculou 37 exemplos e 109 variantes. A cobertura chegou a 68 de 132 rotas, 464 de 937 exemplos e 2.356 de 3.681 variantes.
- Passaram os 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium com teclado, RTL, oito larguras, axe em claro e escuro e exemplos offline. As verificações dirigidas cobriram o calendário, aprovação e retorno de foco, notas, filtros de pagamento, restauração de tarefas, tela cheia do mapa, seleção por lote, conversão de fuso e convite de calendário. O build estático confirmou o painel, as três rotas e os downloads offline em RTL a 320 px.
- Próximo lote entre os destinos ainda sem vínculos. Painel de indicadores, Categorias e Novo produto. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de mapas interativos

- O [lote de mapas interativos](../docs/design/mapas-interativos.md) vinculou 3 exemplos e 7 variantes. A cobertura chegou a 65 de 132 rotas, 427 de 937 exemplos e 2.247 de 3.681 variantes.
- Passaram os 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium com teclado, RTL, oito larguras, axe em claro e escuro e exemplos offline. As verificações dirigidas cobriram os filtros, a seleção entre mapa e lista, o zoom com limites e as quatro paradas. O build estático confirmou o painel, a rota e o download em RTL a 320 px.
- Próximo lote entre os destinos ainda sem vínculos. Visão geral, Painel operacional e Painel de projetos. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de radar, combinados e minigráficos

- O [lote de radar, combinados e minigráficos](../docs/design/radar-combinados-minigraficos.md) vinculou 20 exemplos e 46 variantes. A cobertura chegou a 64 de 132 rotas, 424 de 937 exemplos e 2.240 de 3.681 variantes.
- Passaram os 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium com teclado, RTL, oito larguras, axe em claro e escuro e exemplos offline. As verificações dirigidas cobriram alternância de preenchimento, diferença contra a meta, Pareto acumulado, projeção e tabelas por ano. O build estático confirmou o painel, as três rotas e os downloads offline em RTL a 320 px.
- Próximo destino na ordem do manifesto. Mapas interativos. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de linhas, barras e setores

- O [lote de gráficos de linhas, barras e setores](../docs/design/graficos-linhas-barras-setores.md) vinculou 20 exemplos e 54 variantes. A cobertura chegou a 61 de 132 rotas, 404 de 937 exemplos e 2.194 de 3.681 variantes.
- Passaram os 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium com teclado, RTL, oito larguras, axe em claro e escuro e exemplos HTML offline. As verificações dirigidas cobriram alternância de curva, modo e trimestre, valores negativos, eventos, percentuais e consulta às tabelas. O build estático confirmou os totais do painel, as rotas diretas e os downloads.
- Próximo lote na ordem do manifesto. Radar, Gráficos combinados e Minigráficos. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de agrupamento, edição e exportação

- O [lote de agrupamento, edição e exportação](../docs/design/agrupamento-edicao-exportacao.md) vinculou 3 exemplos e 27 variantes. A cobertura chegou a 58 de 132 rotas, 384 de 937 exemplos e 2.140 de 3.681 variantes.
- Passaram os 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium com teclado, RTL, oito larguras, axe em claro e escuro e exemplos HTML offline. As verificações dirigidas cobriram foco, expansão, cancelamento, desfazer, subtotal em centavos, cópia, CSV, JSON e preparação da vista de impressão. O build estático confirmou os totais do painel, as três rotas novas e os downloads.
- Próximo lote na ordem do manifesto. Linhas e áreas, Barras e colunas e Pizza e donut. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de tabelas e filtros

- O [lote de tabelas e filtros](../docs/design/tabelas-e-filtros.md) vinculou 11 exemplos e 40 variantes. A cobertura chegou a 55 de 132 rotas, 381 de 937 exemplos e 2.113 de 3.681 variantes.
- Passaram 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium com axe em claro e escuro, teclado, RTL, oito larguras e exemplos HTML offline. Os fluxos dirigidos verificaram paginação e foco, ordenação numérica, busca sem acentos, composição e limpeza de filtros, totais e detalhes de projeto. O build estático confirmou os totais do painel, as três rotas e os downloads.
- Próximo lote na ordem do manifesto. Agrupamento de linhas, Edição em tabela e Colunas e exportação. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de etapas com ícones, etapas verticais e validação

- O [lote de etapas com ícones, etapas verticais e validação](../docs/design/etapas-icones-verticais-validacao.md) vinculou 10 exemplos e 42 variantes. A cobertura é de 52 de 132 rotas, 370 de 937 exemplos e 2.073 de 3.681 variantes.
- Passaram 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium com axe em claro e escuro, teclado, RTL e oito larguras. Os fluxos dos três novos itens passaram no catálogo e nos HTMLs offline. O build estático confirmou os totais do painel e os três destinos e downloads.
- Próximo lote na ordem do manifesto. Tabelas, Tabela interativa básica e Tabela com filtros avançados. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de formulário horizontal, ações fixas e etapas numeradas

- O [lote de formulário horizontal, ações fixas e etapas numeradas](../docs/design/layout-horizontal-acoes-etapas.md) vinculou 13 exemplos e 46 variantes. A cobertura é de 49 de 132 rotas, 360 de 937 exemplos e 2.031 de 3.681 variantes.
- Validação do lote. Passaram 25 testes, os 132 caminhos e a suíte de design no Chromium 159 com axe em claro e escuro, teclado, RTL, oito larguras e 51 HTMLs offline. As verificações dirigidas cobriram validação nativa, cancelamento sem alteração, inclusão e remoção com foco, ações visíveis durante a rolagem, resumo atualizado, preservação de dados ao voltar e fechamento de diálogo com foco restaurado. O build estático confirmou os totais do painel e os três destinos e downloads.
- Próximo lote na ordem do manifesto. Etapas com ícones, Etapas verticais e Validação de formulário. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de intervalos, anexos e formulário vertical

- O [lote de controles de intervalo, upload de arquivos e formulário vertical](../docs/design/intervalos-anexos-formulario-vertical.md) vinculou 17 exemplos e 48 variantes. A cobertura é de 46 de 132 rotas, 347 de 937 exemplos e 1.985 de 3.681 variantes.
- Validação do lote. Passaram 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium 159 com axe em claro e escuro, RTL, oito larguras e 48 HTMLs offline. A verificação dirigida cobriu limites sincronizados, predefinições, arraste e seleção de arquivos, recusa de tipo, prévias locais, remoção com foco, validação nativa e diálogo vertical. O build estático confirmou o painel, as três rotas e os downloads. Um consumidor npm isolado resolveu os exports do módulo.
- Próximo lote na ordem do manifesto. Formulário horizontal, Ações fixas e Etapas numeradas. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e o vídeo no Firefox Cloud.

## Validação do lote de alternadores, recursos auxiliares e datas

- O [lote de alternadores, recursos auxiliares e seletores de data e hora](../docs/design/alternadores-auxiliares-datas.md) vinculou 19 exemplos e 53 variantes. A cobertura é de 43 de 132 rotas, 330 de 937 exemplos e 1.937 de 3.681 variantes. O painel usa os mesmos manifestos publicados no catálogo.
- Validação do lote. Passaram 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium 159 com axe em claro e escuro, RTL, oito larguras e 45 HTMLs offline. A checagem dirigida cobriu dependências, cancelar e confirmar com restauração de foco, limites numéricos, colagem com zero à esquerda, PNG, desfazer, intervalo inválido e ano bissexto. O build estático confirmou os totais do painel e os três destinos e downloads. Um consumidor npm isolado resolveu os exports do novo módulo.
- Próximo lote na ordem do manifesto. Controles de intervalo, Upload de arquivos e Formulário vertical. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e a reprodução de vídeo no Firefox Cloud.

## Validação do lote de caixas, opções personalizadas e editores

- O [lote de caixas, opções personalizadas e editores](../docs/design/opcoes-e-editores.md) vinculou 26 exemplos e 102 variantes. A cobertura é de 40 de 132 rotas, 311 de 937 exemplos e 1.884 de 3.681 variantes. O painel acompanha os novos totais e os três destinos da entrega.
- Validação do lote. Passaram 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium 159 com axe em claro e escuro, teclado, RTL, oito larguras e 42 HTMLs offline. A checagem dirigida verificou o estado misto das caixas, a seleção por linha, os cartões e a edição de texto com barra contextual, links HTTP(S), colagem em texto simples e envio simulado. O build estático conferiu o painel e as três rotas, e um consumidor npm isolado resolveu os exports de formulários e editores.
- Próximo lote na ordem do manifesto. Alternadores, Recursos auxiliares e Seletores de data e hora. Seguem pendentes a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e a reprodução de vídeo no Firefox Cloud.

## Validação do lote de Font Awesome, campos de entrada e seletores

- O [lote de Font Awesome, campos de entrada e seletores](../docs/design/font-awesome-campos-e-seletores.md) vinculou 35 exemplos e 424 variantes. A cobertura é de 37 de 132 rotas, 285 de 937 exemplos e 1.782 de 3.681 variantes. A galeria apresenta 354 símbolos em 14 categorias. O formulário de referência e seus cartões continuam disponíveis junto dos exemplos de entrada.
- Validação do lote. Passaram 25 testes, a checagem dos 132 caminhos e a suíte Chromium 159 com axe em claro e escuro, teclado, RTL, oito larguras e 39 HTMLs offline. A checagem dirigida confirmou 354 identificadores da biblioteca oficial, alternância de senha, validação nativa de código, busca de fusos por texto sem acentos, seleção múltipla, canais, etiquetas e limpeza da cidade ao trocar de país. O build estático conferiu as três rotas e os totais do painel. Um consumidor npm isolado resolveu os exports de formulários e o CSS Font Awesome.
- Próximo lote proposto na ordem do manifesto. Caixas e botões de opção, Opções personalizadas e Editores de conteúdo. Seguem em aberto a revisão manual de acessibilidade, o aceite formal de paridade, a logomarca oficial e a reprodução de vídeo no Firefox Cloud.

## Validação do lote de utilitários e ícones Phosphor

- O [lote de utilitários e ícones Phosphor](../docs/design/utilitarios-e-icones-phosphor.md) vinculou 39 exemplos e 661 variantes. A cobertura do catálogo é de 34 de 132 rotas, 250 de 937 exemplos e 1.358 de 3.681 variantes. Cada galeria apresenta 307 símbolos em 12 categorias. O painel publicado combina os totais do inventário e a lista de marcos.
- Validação do lote. Passaram 25 testes, a checagem dos 132 caminhos e a suíte de design no Chromium 159 com axe em claro e escuro, teclado, RTL, oito larguras e 37 HTMLs offline. A inspeção dirigida confirmou 614 correspondências de glifo nas duas fontes, cópia e alternativa por seleção, movimento reduzido, formatação BRL, filtros e restauração de categorias. Um consumidor npm isolado resolveu os exports e os dois pesos Phosphor. O build estático conferiu as três rotas e os totais do painel.
- Próximo lote proposto na ordem do manifesto. Ícones Font Awesome, Campos de entrada e Seletores. Permanecem em aberto o aceite formal de paridade, a revisão manual de acessibilidade, a logomarca oficial e a reprodução de vídeo no Firefox Cloud.

## Incremento anterior

- O [lote de linha do tempo em tela cheia, orientação guiada e navegação em árvore](../docs/design/linha-do-tempo-ampla-orientacao-e-arvore.md) vinculou 12 exemplos e 39 variantes. O catálogo soma 31 rotas, 211 exemplos e 697 variantes vinculados de 132 rotas, 937 exemplos e 3.681 variantes de referência. O painel calcula os indicadores e as contagens da última entrega e é publicado junto do catálogo a cada incremento.
- Validação do lote. Passaram 25 testes de unidade e integração e a verificação dos 132 caminhos no Chromium 159. A suíte de design passou com teclado, foco, axe em claro e escuro, RTL, oito larguras e 34 HTMLs offline. A checagem dirigida cobriu busca, filtros, ordenação, âncoras, passos do tour, estado parcial de permissões e restauração da expansão. A versão estática conferiu as três rotas e os totais do painel.
- Próximo lote proposto na ordem do manifesto. Utilitários de interação, Ícones de contorno e Ícones preenchidos. Seguem pendentes o aceite formal de paridade, a revisão manual de acessibilidade, a logomarca oficial e a reprodução de vídeo no Firefox Cloud.

## Validação do lote de confirmações, separadores e linha do tempo

- O [lote de confirmações, separadores e linha do tempo](../docs/design/confirmacoes-separadores-linha-do-tempo.md) vinculou 19 exemplos e 63 variantes. São 28 rotas com 199 exemplos e 658 variantes vinculados. A referência permanece em 132 rotas, 937 exemplos e 3.681 variantes.
- O painel `/andamento` acompanha cobertura a partir dos manifestos e mostra os marcos concluídos e pendentes por etapa. A publicação privada no Sites usa o portal estático gerado de fontes versionadas.
- Validação do lote: 25 testes de unidade e integração, módulos e 132 caminhos no Chromium, além de teclado, axe e reflow do painel e das novas rotas em escuro a 1440 px e em claro LTR e escuro RTL a 320 px. O build estático gerou 135 rotas e foi conferido com navegação, contagens e HTML autônomo em escuro RTL. Um projeto npm isolado instalou o tarball e resolveu os exports JavaScript e CSS de sequences. A suíte completa `npm run test:design` passou no Chromium 159, com axe em claro e escuro, RTL, oito larguras e 31 HTMLs exercitados offline. O lote também confirmou fechamento por fundo, aviso temporizado e retorno de foco.
- O próximo lote proposto na ordem do manifesto é Linha do tempo em tela cheia, Orientação guiada e Navegação em árvore. A paridade formal, a revisão manual, a logomarca e a reprodução de vídeo no Firefox Cloud seguem pendentes.

- O portal usa um único menu lateral no padrão do protótipo. As 132 páginas canônicas aparecem uma vez cada. Todos os itens pais usam ícone, contagem e expansor, inclusive nos níveis internos. A página ativa abre os grupos ancestrais. A busca continua oferecendo os atalhos do manifesto.
- Verificação específica da navegação em Chromium a 320 px confirmou abertura por teclado, caminho ativo visível e ausência de rolagem horizontal em escuro RTL e claro LTR. No Firefox a 390 px, o caminho ativo abriu e o grupo interno recolheu ao pressionar Espaço com o foco preservado. O teste de design compara todas as rotas e verifica ícones e expansão por teclado.
- Neste incremento, `npm test` passou com 25 testes e `npm run test:browser` verificou as 132 rotas. A suíte de design passou no Chromium, com axe em claro e escuro, RTL, oito larguras e exemplos offline. Na rodada opcional com Firefox, o vídeo não avançou após acionar Reproduzir. O caso isolado reproduziu o mesmo resultado na base `eb8343c` e no menu atualizado. A reprodução do vídeo no Firefox Cloud segue pendente.

- O [catálogo](../packages/catalog/README.md) já resolve as 132 páginas planejadas, os agrupadores e os atalhos. Também fornece breadcrumbs e busca local por nome, acentos, sinônimos e categoria.
- O [serviço de aparência](../packages/appearance/README.md) aplica claro, escuro e automático e controla LTR/RTL. O teste em Chromium sincronizou as escolhas em duas abas, confirmou a persistência depois de recarregar e verificou o retorno ao modo automático após restaurar os padrões.
- A [terceira passagem](../docs/benchmark/gap-review.md) verificou 176 alvos de âncoras, incluindo cinco que precisaram de um clique para expandir o painel. Revisou os 129 controles antes ignorados, com 121 transições observadas e oito já ativos. Foram registradas 325 unidades estruturais candidatas a exemplo nos 884 grupos de 132 páginas.
- A segunda passagem permanece registrada com 792 amostras de viewport. Dos 24 cenários especializados, 23 confirmaram a expectativa. A largura do botão de carregamento da referência passou de 131,1 para 155,1 CSS px.
- O protótipo anexado foi avaliado em 14 rotas e 84 varreduras axe-core. A evidência registra achados de contraste, nome acessível e foco em regiões roláveis.
- A [revisão semântica](../docs/benchmark/example-counting.md) concluiu a contagem dos 132 destinos e 884 grupos. O inventário soma 937 exemplos e 3.681 variantes. A fila de grupos está vazia. Busca e cópia foram exercitadas nas três galerias de ícones.
- O responsável autorizou o avanço com a [direção visual navegável](../docs/design/proposta-visual.md). O [contrato visual](../docs/benchmark/visual-contract.json) registra o escopo da decisão e três regras iniciais de cor, tipografia e botão principal.
- O [lote de alertas, diálogos e abas](../docs/design/componentes-feedback.md) cobre as contagens do inventário dessas três rotas, com 18 exemplos e 61 variantes vinculados ao código, a snippets, aos downloads e aos testes. O aceite de paridade visual e funcional por variante segue pendente. O total de referência cobre 937 exemplos e 3.681 variantes.
- O [lote de sanfona, conteúdo expansível, etiquetas e avisos](../docs/design/paineis-etiquetas-e-avisos.md) acrescentou 23 exemplos e 77 variantes vinculados ao inventário. As sete rotas de componentes entregues somam 41 exemplos e 138 variantes vinculados. O pacote instalado em projeto npm independente oferece os novos exports de CSS e JavaScript.
- O [lote de menus, painel lateral e paginação](../docs/design/menus-paineis-e-paginacao.md) acrescentou 21 exemplos e 55 variantes. Dez rotas somam 62 exemplos e 193 variantes vinculados, com documentação e downloads offline. A instalação do tarball em outro projeto npm confirmou os exports de CSS e JavaScript do módulo de navegação.
- O [lote de barras, listas e carregamento](../docs/design/barra-listas-e-carregamento.md) acrescentou 25 exemplos e 72 variantes. Treze rotas somam 87 exemplos e 265 variantes vinculados ao inventário. Os downloads incluem os módulos por família e a mídia de navegação sobre fotografia. A instalação do tarball em outro projeto npm confirmou os novos exports de CSS e JavaScript.
- O [lote de carrossel, rodapé e barras de progresso](../docs/design/carrossel-rodape-e-progresso.md) acrescentou 20 exemplos e 54 variantes. Dezesseis rotas somam 107 exemplos e 319 variantes vinculados ao inventário. As novas rotas oferecem trechos copiáveis e HTMLs autônomos. O tarball instalado em outro projeto npm resolveu os exports de CSS e JavaScript de apresentação.
- O [lote de botões, dicas e balões contextuais e tipografia](../docs/design/botoes-dicas-e-tipografia.md) acrescentou 35 exemplos e 146 variantes. Dezenove rotas somam 142 exemplos e 465 variantes vinculados ao inventário. Cada rota oferece trechos copiáveis e um HTML autônomo.
- O [lote de avatares, bloqueio e movimento](../docs/design/avatares-bloqueio-e-movimento.md) acrescentou 21 exemplos e 57 variantes. Vinte e duas rotas somam 163 exemplos e 522 variantes vinculados ao inventário. Cada nova página oferece trechos copiáveis e HTML autônomo.
- O [lote de mídia, rolagem e avaliações](../docs/design/midia-rolagem-e-avaliacoes.md) acrescentou 17 exemplos e 73 variantes. Vinte e cinco rotas somam 180 exemplos e 595 variantes vinculados ao inventário. As novas páginas oferecem trechos copiáveis e HTML autônomo.
- O CSS de tokens e o módulo de interação foram separados em pontos de entrada consumíveis. O pacote criado por `npm pack` foi instalado em outro projeto npm, que resolveu os três pontos de entrada.
- Passaram 25 testes de unidade e integração, a verificação dos módulos no Chromium e a suíte do portal. Ela cobre fluxos por teclado, axe em claro e escuro, RTL, oito larguras entre 320 e 1920 px, regras iniciais do contrato e interações nos três HTMLs renderizados com a rede desligada.
- No Firefox 159, o erro anterior “Could not find profile folder” foi resolvido com diretórios graváveis em `XDG_CONFIG_HOME` e `XDG_CACHE_HOME`. A abertura das abas no Cloud também exigiu desativar o sandbox de conteúdo do Firefox na execução isolada em loopback. O procedimento está no [guia de ambiente](ENVIRONMENT.md).
- A logomarca oficial, a revisão manual de acessibilidade, a implementação dos exemplos restantes e o aceite de paridade continuam pendentes. O cabeçalho mantém a marca tipográfica provisória.
- O acesso da futura sessão no workspace Business ao repositório continua a verificar no destino.

## Documentação de produto

- O [PRD](../docs/PRD.md) consolida o escopo e os 12 requisitos rastreáveis. A [especificação técnica](../docs/ESPECIFICACAO-TECNICA.md) descreve a base atual, a arquitetura de destino e os contratos de distribuição e auditoria. Ambos estão na versão 1.17, com a cobertura atual e os contratos de etapas com ícones, etapas verticais e validação.
- Conferidos os links locais, as contagens e os comandos dos documentos. Passaram `npm test` (25 testes), `npm run test:browser` e `npm run test:design` no Chromium.
- Na ampliação de alertas, diálogos e abas, passaram os 25 testes unitários e as duas suítes Chromium. Foram exercitados resumo de erros, foco, tela inteira, fundo estático, fluxos de diálogo, filtros de seleção múltipla e os downloads offline. A auditoria automatizada incluiu os estados de erro e diálogo aberto.
- Na entrega de sanfona, conteúdo expansível, etiquetas e avisos, passaram os 25 testes unitários e as duas suítes Chromium. Foram exercitados teclado, duplicidade de etiquetas, estados simultâneos, pausa e fechamento do aviso temporizado, resposta e desfazer, cinco posições, RTL, oito larguras e os sete HTMLs autônomos sem rede. A checagem a 320 px também abriu os detalhes da tabela e o aviso com campo de resposta.
- Na entrega de menus, painel lateral e paginação, passaram os 25 testes unitários e as duas suítes Chromium. Foram verificados teclado, atalhos, foco, filtros, posições do painel, mudança de largura, paginação de tabela, carregamento progressivo, navegação por fragmento, temas, RTL e dez downloads offline. A checagem a 320 px também abriu menu e painel e inspecionou a largura da tabela.
- Na entrega de barra, listas e carregamento passaram os 25 testes unitários e as duas suítes Chromium. Foram verificados busca local, navegação e edição, exportação, seleção, abas, estados com e sem movimento, largura estável dos botões, protocolo no campo, atualização, sincronização por linha e downloads offline. A checagem a 320 px incluiu menu aberto e sincronização ativa.

## Validação do lote de carrossel, rodapé e progresso

- O remoto `origin` apontava para `wterrazas/nexus-ui`, com `main` em `1a2544b`. O workspace iniciou sem checkout ativo. Um clone limpo nessa revisão serviu de base para o incremento.
- `npm run benchmark:examples` manteve 937 exemplos e 3.681 variantes de referência. `npm test` passou os 25 testes, e `npm run test:browser` verificou módulos, catálogo de 132 destinos e aparência no Chromium.
- A etapa Chromium 159 de `npm run test:design` passou com teclado, foco, axe em claro e escuro, RTL, movimento reduzido e oito larguras de 320 a 1920 px. Os dezesseis downloads foram abertos por `file:` com a rede desligada. O lote exercitou reprodução automática e manual, miniaturas, foco preservado, edição e inscrição no rodapé, paginação de 5 a 20 itens, ações fixas e atualização de valores de progresso.
- No Chromium 159, os três HTMLs novos também foram abertos localmente a 320 px, em tema escuro e RTL, sem requisições HTTP. Foram exercitados a navegação do carrossel, o seletor do rodapé e a ação de armazenamento.
- O bloco opcional do Firefox 159 passou separadamente com a configuração do guia de ambiente. Ele verificou alertas, diálogos, abas, carrossel, rodapé e progresso a 390 px em escuro, com interações por teclado ou ponteiro e auditoria axe. A varredura de oito larguras e os downloads offline foram executados no Chromium.
- O lote seguinte priorizou Botões, Dicas e balões contextuais e Tipografia. A revisão manual com leitor de tela, a logomarca oficial e o aceite formal por variante continuam abertos. [Roadmap](ROADMAP.md)

## Validação do lote de botões, dicas contextuais e tipografia

- O trabalho partiu de um checkout limpo da `main` em `4964eae`, confirmado no remoto `wterrazas/nexus-ui`.
- `npm run benchmark:examples` manteve 937 exemplos e 3.681 variantes de referência. `npm test` passou os 25 testes. `npm run test:browser` verificou o catálogo e a aparência no Chromium. O tarball instalado em um projeto npm separado resolveu os novos exports de CSS e JavaScript.
- `npm run test:design` passou no Chromium 159 com teclado, foco, axe em claro e escuro, RTL e oito larguras de 320 a 1920 px. A suíte abriu os 19 downloads por `file:` com a rede desligada.
- Os três downloads foram exercitados a 320 px, em escuro e RTL, sem requisições HTTP. A verificação incluiu formatação e menus, título e foco no código, Urbanist incorporada, abertura e fechamento de camadas, além de toque para abrir e dispensar dicas no Chromium.
- O bloco opcional do Firefox 159 passou separadamente com os ajustes de ambiente registrados. Foram exercitados os novos controles a 390 px em escuro e a auditoria axe.
- O lote seguinte priorizou Avatares, Bloqueio contextual e Arrastar e soltar. A revisão manual com leitor de tela, a logomarca oficial e o aceite formal de paridade continuam abertos. [Roadmap](ROADMAP.md)

## Validação do lote de avatares, bloqueio e movimento

- O trabalho partiu de um checkout limpo da `main` em `33bd5d5`, confirmado no remoto `wterrazas/nexus-ui`.
- `npm run benchmark:examples` manteve 937 exemplos e 3.681 variantes de referência. `npm test` passou os 25 testes. `npm run test:browser` verificou o catálogo e a aparência no Chromium. O tarball instalado em um projeto npm separado resolveu os exports de CSS e JavaScript de interações.
- `npm run test:design` passou no Chromium 159 com auditoria axe em claro e escuro, foco, RTL e oito larguras de 320 a 1920 px. A suíte abriu os 22 HTMLs por `file:` com a rede desligada. Foram exercitados o contador de avatares, bloqueio por cartão e por linha, progresso, cancelamento, falha e recuperação, somente leitura, diálogo modal, arraste nativo e alternância por teclado.
- Os três downloads novos funcionaram a 320 px em escuro e RTL sem requisições HTTP. A transferência entre listas por toque foi exercitada no Chromium. O bloco opcional do Firefox 159 passou em execução isolada, com os ajustes documentados no guia de ambiente.
- O lote seguinte priorizou Reprodução de mídia, Rolagem personalizada e Avaliação por estrelas. A revisão manual com leitor de tela, a logomarca oficial e o aceite formal de paridade continuam abertos. [Roadmap](ROADMAP.md)

## Validação do lote de mídia, rolagem e avaliações

- O trabalho partiu de um checkout limpo da `main` em `a2bfb5d`, confirmado no remoto `wterrazas/nexus-ui`.
- A interface compartilhada, o menu do protótipo e as telas Visão geral, Botões, Tabelas básicas, Campos e seleção e Linhas e áreas foram alinhados às imagens fornecidas. O [padrão obrigatório](../docs/design/padrao-visual-nexus.md) e o contrato visual passaram a orientar as próximas entregas. O aceite formal de paridade segue em aberto.
- Passaram `npm test` (25 testes), `npm run test:browser` e a regeneração do inventário, que preservou as 937 referências de exemplo e 3.681 variantes. O tarball resolveu os exports de CSS e ESM do novo módulo.
- `npm run test:design` passou no Chromium 159. A suíte cobriu navegação com o menu novo em desktop e celular, estrutura das telas de referência, auditoria axe em claro e escuro, foco, RTL, oito larguras de 320 a 1920 px e 28 downloads abertos por `file:` com a rede desligada.
- A verificação direcionada da interface e das novas páginas incluiu axe em claro e escuro, navegação por teclado e RTL a 320 px. Os seis novos HTMLs funcionaram localmente a 320 px em escuro e RTL, sem requisições HTTP. As cinco telas ajustadas responderam na prévia.
- No Firefox 159 do ambiente Cloud, passaram Tabelas básicas, Campos e seleção, Linhas e áreas, Rolagem personalizada e Avaliação por estrelas, com auditoria axe. O vídeo carregou os metadados e o tempo ficou parado. O mesmo ocorreu com amostras WebM em VP8 e MP4 em H.264. A validação de reprodução no Firefox segue pendente.
- O próximo lote proposto cobre Confirmações e avisos, Separadores com texto e Linha do tempo. Seguem abertos a revisão manual com leitor de tela e o recebimento da logomarca oficial. [Roadmap](ROADMAP.md)
