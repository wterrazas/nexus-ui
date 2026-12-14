# Histórico

## 3 de dezembro de 2026

- O usuário pediu a confirmação de acesso ao repositório `nexus-ui`. A integração do GitHub retornou `wterrazas/nexus-ui` como repositório público com branch padrão `main`.
- O usuário definiu que o trabalho desenvolvido deve ser publicado no GitHub para poder continuar de outro lugar.
- O usuário pediu a preparação do projeto para continuar no workspace Business **Time de Desenvolvimento**. Os entregáveis incluem sete documentos em `.codex-context/`, referências no `AGENTS.md`, preservação da funcionalidade existente e execução dos testes disponíveis.
- A consulta de conteúdo e commits confirmou que o repositório ainda estava vazio. A busca no workspace atual também não encontrou código-fonte nem um `AGENTS.md` do projeto. Foi criado um `AGENTS.md` inicial e a entrega se limitou à documentação de continuidade.

### Início do Design System

- O usuário confirmou que enviaria o briefing em outro turno e reiterou o commit/push e a atualização de `.codex-context/` em cada entrega.
- O usuário anexou o briefing do Design System e o protótipo Nexus UI e autorizou iniciar o trabalho.
- A primeira fase foi dedicada a ferramentas reproduzíveis e à pesquisa por Playwright. Foram registrados critérios do briefing, inventário de menu e rotas, fichas baseadas no DOM, amostras de estilos, interações e observações do protótipo.
- A sequência de produto vem do briefing. A conclusão do levantamento habilita a proposta visual original. A expansão do catálogo exige aprovação da direção visual pelo responsável.

### Continuação do benchmark

- O usuário pediu para prosseguir. A segunda passagem acrescentou inspeção de grupos, variantes visíveis, controles e layouts em tablet, além de cenários com critério de resultado para widgets e fluxos.
- A proposta de navegação em português associou cada entrada de origem a um nó do catálogo e distinguiu destinos canônicos dos atalhos. O documento mantém os IDs e caminhos como proposta, pendentes de aprovação e implementação.

### Módulos iniciais e terceira passagem

- O usuário autorizou continuar. Foram implementados e testados no navegador os módulos ES de catálogo e aparência. A navegação prevista passou a ter resolução, busca e breadcrumbs reutilizáveis. O serviço de aparência fornece claro, escuro, automático e LTR/RTL com persistência.
- A terceira passagem retomou os controles que a segunda deixou sem interação, inclusive menus de linhas paginadas e itens do grid com carregamento progressivo. Também verificou links internos e registrou limites estruturais de exemplos para a revisão semântica.

### Inventário por variante

- O usuário pediu para prosseguir. A revisão passou a registrar exemplos funcionais individualizados em 34 destinos e variantes com IDs próprios. Os demais destinos mantêm suas contagens em aberto na matriz.
- Foi criado o manifesto de exemplos consumível pelo catálogo. O teste em Chromium verificou a resolução de um exemplo pela rota planejada e pela referência.

### Revisão de formulários, fluxos e componentes avançados

- O usuário pediu para seguir. A contagem semântica foi registrada para mais 44 destinos, abrangendo formulários, autenticação simulada, fluxos em etapas, edição de faturas, componentes avançados e cartões.
- Cinco cenários Playwright validaram interações dessa rodada. A fila gerada agrupa as pendências de revisão por destino e preserva o vínculo com as evidências do benchmark.

- O usuário pediu para avançar. A revisão chegou aos 132 destinos e 884 grupos, com validação de totais, busca e cópia nas três galerias de ícones.
- A proposta visual em Bootstrap 5.3.9 conectou as APIs de navegação e aparência a amostras funcionais. O nome em texto substitui provisoriamente a logomarca oficial. O aceite visual segue em aberto.

- Após a apresentação e o pedido de aprovação da proposta visual, o usuário respondeu “Pode seguir”. A resposta foi registrada como autorização para iniciar a implementação por lotes.
- O primeiro lote implementou alertas, diálogos e abas, extraiu os estilos compartilhados do portal e adicionou um HTML autônomo por família. A cobertura validada de cada variante é rastreada no inventário.

- O usuário solicitou o PRD e a especificação técnica. Os documentos consolidaram os critérios do briefing, a situação verificada em `1483550` e os contratos de implementação e certificação que ainda precisam ser entregues.

- O usuário determinou a revisão contínua do PRD e da especificação técnica sempre que a mudança afetar o conteúdo desses documentos. A instrução foi registrada no AGENTS.md e no guia de retomada.
- O catálogo passou a vincular 18 exemplos e 61 variantes nas três rotas de alertas, diálogos modais e abas. Os vínculos cobrem as contagens de referência dessas páginas. A revisão formal de paridade permanece pendente.

- O usuário pediu continuidade. Foram acrescentados 23 exemplos e 77 variantes de sanfona, conteúdo expansível, etiquetas e avisos temporários. O PRD e a especificação técnica incorporaram o marco de catálogo e o novo módulo de padrões.

- A continuidade acrescentou o lote de menus, painel lateral e paginação com caminhos de navegação. O PRD e a especificação técnica foram atualizados com o marco de 62 exemplos e 193 variantes em dez rotas.

- A continuidade acrescentou o lote de barra de navegação, grupos de itens e indicadores de carregamento. O PRD e a especificação técnica foram atualizados com o marco de 87 exemplos e 265 variantes em treze rotas.

- A continuidade acrescentou carrossel, rodapé e barras de progresso. O PRD e a especificação técnica chegaram à versão 1.5 com 107 exemplos e 319 variantes vinculados em 16 rotas.

- A continuidade integrou a amostra existente de Botões ao catálogo e acrescentou Dicas e balões contextuais e Tipografia. O PRD e a especificação técnica chegaram à versão 1.6 com 142 exemplos e 465 variantes vinculados em 19 rotas.

- A continuidade acrescentou Avatares, Bloqueio contextual e Arrastar e soltar. O PRD e a especificação técnica avançaram à versão 1.7 com 163 exemplos e 522 variantes vinculados em 22 rotas.

- A continuidade acrescentou Reprodução de mídia, Rolagem personalizada e Avaliação por estrelas. Os documentos de produto avançaram à versão 1.8 com 180 exemplos e 595 variantes vinculados em 25 rotas.
- Em 4 de dezembro, o responsável apontou diferenças entre a prévia e as telas de Botões e Visão geral do protótipo HTML do Nexus. A direção registrada em `449d54a` adotou uma composição própria. Na sequência, o responsável tornou o padrão do protótipo obrigatório, pediu o alinhamento de Tabelas básicas, Campos e seleção e Linhas e áreas e indicou o menu a aplicar.
- O responsável solicitou remover o agrupador “Catálogo completo” e incorporar seus destinos ao menu lateral do protótipo, com ícones em todos os itens pais. O PRD, a especificação técnica e o contrato visual registram essa decisão.

- Em 10 de dezembro, o responsável solicitou a publicação de cada incremento no Sites e no GitHub e um painel detalhado de andamento. O lote de confirmações, separadores e linha do tempo foi vinculado ao inventário. O painel usa os totais versionados de cobertura e registra a conclusão de marcos por etapa.

- Em 10 de dezembro, a continuidade acrescentou Linha do tempo em tela cheia, Orientação guiada e Navegação em árvore. O responsável reiterou que cada incremento deve publicar a versão atualizada do painel junto do catálogo no Sites.

- Em 10 de dezembro, o lote de utilitários e galerias Phosphor acrescentou 39 exemplos e 661 variantes vinculados. A publicação do painel e do catálogo seguiu o mesmo fluxo no Sites.

- Em 10 de dezembro, a continuidade entregou Ícones Font Awesome, Campos de entrada e Seletores, com 35 exemplos e 424 variantes vinculadas. O formulário de referência foi preservado na rota Campos de entrada.

- Em 10 de dezembro, a continuidade entregou caixas e botões de opção, opções personalizadas e editores de conteúdo. Foram vinculados 26 exemplos e 102 variantes.

- Em 11 de dezembro, a continuidade entregou Alternadores, Recursos auxiliares e Seletores de data e hora. Foram vinculados 19 exemplos e 53 variantes.

- Em 11 de dezembro, a continuidade entregou Controles de intervalo, Upload de arquivos e Formulário vertical. Foram vinculados 17 exemplos e 48 variantes.

- Em 11 de dezembro, a continuidade entregou Formulário horizontal, Ações fixas e Etapas numeradas. Foram vinculados 13 exemplos e 46 variantes.

- Em 11 de dezembro, a continuidade entregou Etapas com ícones, Etapas verticais e Validação de formulário. Foram vinculados 10 exemplos e 42 variantes.

- O lote de tabelas, tabela interativa básica e tabela com filtros avançados vinculou 11 exemplos e 40 variantes. A demonstração de solicitações e seu CSV continuam disponíveis na rota de filtros. [Contratos e evidências](../docs/design/tabelas-e-filtros.md)

- O lote de agrupamento, edição e exportação vinculou 3 exemplos e 27 variantes. O painel passou a indicar 58 rotas com exemplos vinculados. [Contratos e evidências](../docs/design/agrupamento-edicao-exportacao.md)

- O lote de linhas e áreas, barras e colunas, pizza e donut vinculou 20 exemplos e 54 variantes. O painel passou a indicar 61 rotas com exemplos vinculados. [Contratos e evidências](../docs/design/graficos-linhas-barras-setores.md)

- O lote de radar, gráficos combinados e minigráficos vinculou 20 exemplos e 46 variantes. O painel passou a indicar 64 rotas com exemplos vinculados. [Contratos e evidências](../docs/design/radar-combinados-minigraficos.md)

- O lote de mapas interativos vinculou 3 exemplos e 7 variantes. A seleção e os filtros usam botões nativos e mapas esquemáticos locais. A próxima rodada retoma os primeiros destinos com exemplos ainda sem vínculo. [Contratos e evidências](../docs/design/mapas-interativos.md)

- O lote de Visão geral, Painel operacional e Painel de projetos vinculou 37 exemplos e 109 variantes. A demonstração original da Visão geral permanece na rota. [Contratos e evidências](../docs/design/paineis-visao-operacao-projetos.md)

## 13 de dezembro de 2026

- O lote de Painel de indicadores, Categorias e Novo produto vinculou 30 exemplos e 87 variantes. [Contratos e evidências](../docs/design/indicadores-categorias-novo-produto.md)

- O lote de Lista de produtos, Grade de produtos e Grade de projetos vinculou 17 exemplos e 55 variantes. [Contratos e evidências](../docs/design/listas-grades-produtos-projetos.md)

- O lote de Transações, Detalhe da transação e Vendedores vinculou 22 exemplos e 63 variantes. [Contratos e evidências](../docs/design/transacoes-detalhe-vendedores.md)

- O lote de Detalhe do vendedor, Avaliações e Correio vinculou 28 exemplos e 82 variantes. [Contratos e evidências](../docs/design/detalhe-vendedor-avaliacoes-correio.md)

- O lote de Gerenciador de arquivos, Ponto de venda e Conversas vinculou 7 exemplos e 62 variantes. [Contratos e evidências](../docs/design/arquivos-ponto-de-venda-conversas.md)

- O lote de Publicações, Agenda e Consulta de registros vinculou 10 exemplos e 38 variantes. [Contratos e evidências](../docs/design/publicacoes-agenda-consulta.md)

- O lote de Formulário de cadastro, Lista de usuários e Conta do usuário vinculou 21 exemplos e 63 variantes. [Contratos e evidências](../docs/design/cadastro-lista-conta.md)

- O lote de Segurança do usuário, Cobrança e planos do usuário e Notificações do usuário vinculou 26 exemplos e 88 variantes. [Contratos](../docs/design/seguranca-planos-notificacoes.md)

- O lote de Conexões do usuário, Perfil e Equipes vinculou 25 exemplos e 59 variantes. [Contratos](../docs/design/conexoes-perfil-equipes.md)

- O lote de Projetos do perfil, Conexões do perfil e Minha conta vinculou 35 exemplos e 77 variantes. [Contratos](../docs/design/projetos-conexoes-minha-conta.md)

- O lote de Segurança da conta, Cobrança e planos e Preferências de notificação vinculou 26 exemplos e 84 variantes. [Contratos](../docs/design/seguranca-cobranca-preferencias-da-conta.md)

- O lote de Conexões da conta, Editar perfil e Alterar senha vinculou 13 exemplos e 38 variantes. [Contratos](../docs/design/conexoes-editar-perfil-alterar-senha.md)

- O lote de Lista de artigos, Página de artigo e Editor de artigo vinculou 25 exemplos e 52 variantes. [Contratos](../docs/design/lista-pagina-editor-de-artigos.md)

- O lote de Página de erro, Manutenção e Em breve vinculou 22 exemplos e 31 variantes. [Contratos](../docs/design/erro-manutencao-em-breve.md)

- O lote de Acesso restrito, Perguntas frequentes e Planos e preços vinculou 19 exemplos e 42 variantes. [Contratos](../docs/design/acesso-faq-planos.md)

- O lote de Lista de faturas, Prévia da fatura e Editar fatura vinculou 17 exemplos e 58 variantes. [Contratos](../docs/design/lista-previa-edicao-faturas.md)

- O lote de Nova fatura, Entrar e Cadastro de conta vinculou 14 exemplos e 64 variantes. [Contratos](../docs/design/nova-fatura-e-autenticacao.md)

- O lote de Verificação de e-mail, Redefinição de senha e Recuperação de senha vinculou 3 exemplos e 14 variantes. [Contratos](../docs/design/verificacao-e-recuperacao-de-senha.md)

- O lote de Verificação em duas etapas, Finalização de pedido e Anúncio de imóvel vinculou 6 exemplos e 21 variantes. O responsável solicitou o envio dos commits de cada entrega ao GitHub. [Contratos](../docs/design/duas-etapas-pedido-imovel.md)

- O lote de Nova negociação, Diálogos em contexto e Painéis básicos vinculou 43 exemplos e 106 variantes. [Contratos](../docs/design/negociacao-dialogos-paineis.md)

- O lote de Painéis avançados, Painéis estatísticos, Painéis analíticos e Painéis com ações vinculou 64 exemplos e 141 variantes e completou os vínculos do inventário. [Contratos](../docs/design/paineis-avancados-estatisticos-analiticos-acoes.md)

- A primeira rodada de acessibilidade corrigiu o atalho de busca, o foco nos destinos do inventário e o vínculo dos erros de autenticação com seus campos. [Evidências](../docs/design/revisao-acessibilidade-catalogo.md)

- A segunda rodada de acessibilidade identificou os controles de paginação e de dados dos gráficos, adicionou a transcrição da vinheta e corrigiu a janela flutuante de mídia. [Evidências](../docs/design/revisao-acessibilidade-catalogo.md)

- A suíte passou a carregar os downloads em contexto sem rede por respostas locais do Playwright. A verificação encontrou e corrigiu o fluxo de link por e-mail e a disputa de foco da agenda. [Ambiente e comandos](ENVIRONMENT.md)

- A primeira rodada com Orca confirmou a navegação e os anúncios de uma amostra do catálogo. A busca passou a aguardar uma pausa na digitação para anunciar a contagem. [Evidências](../docs/design/revisao-acessibilidade-catalogo.md#rodada-com-orca)

- O responsável aceitou a etapa com leitor de tela com base na evidência disponível. A verificação de vínculos confirmou 132 rotas, 937 destinos renderizados, 3.681 variantes no inventário e 660 HTMLs estáticos. [Evidências](../docs/design/verificacao-vinculos-catalogo.md)

### Identidade e paridade em 14 de dezembro de 2026

- O responsável autorizou o uso do nome em texto atual e escolheu aguardar a revisão restante antes de conceder aceite formal de paridade.
