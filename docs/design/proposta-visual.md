# Proposta visual do Nexus UI

A proposta inicial recebeu autorização para avançar. Em dezembro de 2026, o responsável tornou obrigatório o [padrão visual do protótipo Nexus UI](padrao-visual-nexus.md). O [contrato visual](../benchmark/visual-contract.json) registra as regras atuais e o escopo do aceite. A paridade será avaliada por família.

## Experimente a prévia

Com Node.js 24 e as dependências instaladas por `npm ci`, execute `npm run design:preview` e abra `http://localhost:3000/` na máquina em que o servidor está rodando. Uma sessão Cloud pode usar seu portal HTTP configurado. Em **Aparência**, escolha **Claro**, **Escuro** ou **Seguir o sistema**. O portal abre em escuro na primeira visita. A direção é independente e a preferência é guardada no navegador.

| Rota | O que experimentar |
| --- | --- |
| `/` | Seções do catálogo, atalhos para amostras e busca em 132 destinos. A busca abre com Ctrl+K ou ⌘+K. |
| `/catalogo/componentes/interface/botoes` | Hierarquia, estados desabilitados, feedback das ações e cópia do trecho HTML. O trecho requer os estilos Nexus e Bootstrap da prévia. |
| `/catalogo/formularios-e-tabelas/validacao` | Envio com campos ausentes, validação nativa do e-mail, correção, confirmação local e limpeza. |
| `/catalogo/formularios-e-tabelas/tabelas-interativas/filtros` | Busca por assunto, equipe ou ID, filtro de status, ordenação, páginas, estado vazio e exportação do resultado filtrado. |
| `/catalogo/relatorios/paineis/visao-geral` | Indicadores com dados fictícios e alteração do período no gráfico de barras. Cada ponto também tem texto acessível. |
| `/aparencia` | Tema, LTR/RTL e restauração das preferências. |

Cada destino do catálogo oferece acesso ao inventário revisado. As amostras têm um link para suas fichas de referência. As amostras usam dados fictícios e estado local.

O [primeiro lote de componentes](componentes-feedback.md) acrescenta alertas, diálogos modais e abas.

## Decisões da proposta

- A navegação segue os agrupamentos do protótipo em uma barra lateral persistente no desktop. Todas as páginas ficam na mesma árvore, com ícones nos grupos expansíveis. A busca oferece acesso direto às páginas. O cabeçalho contém breadcrumb e ações de aparência.
- Canvas, superfícies e controles seguem os tokens do padrão visual atual. A ação principal usa ciano e os botões têm formato de cápsula. Visão geral, Botões, Tabelas básicas, Campos e seleção e Linhas e áreas reproduzem as composições aprovadas como referência.
- Urbanist mantém corpo de 15 px e entrelinha de 22,5 px. A fonte vem do pacote público [Fontsource Urbanist](https://fontsource.org/fonts/urbanist), sob [SIL OFL 1.1](https://github.com/google/fonts/blob/main/ofl/urbanist/OFL.txt). Bootstrap 5.3.9 fornece formulários, botões, tabela e CSS LTR/RTL, sob [licença MIT](https://github.com/twbs/bootstrap/blob/v5.3.9/LICENSE).
- O cabeçalho usa provisoriamente o nome Nexus UI em texto até a entrega da logomarca oficial.

## Verificação e aceite

`npm run test:design` exercita os fluxos no Chromium e executa regras automatizadas axe para WCAG 2.2 AA. Para abrir um Chromium existente, defina `BENCHMARK_CHROMIUM`. As amostras orientam a revisão de hierarquia, densidade, aparência, navegação e funções a cada lote. Continue pelo [checklist DG-01 a DG-12](visual-quality-checklist.md) e registre o que foi aprovado com as evidências correspondentes.
