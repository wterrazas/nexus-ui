# Proposta visual do Nexus UI

A direção visual inicial recebeu autorização para avançar. O [contrato visual](../benchmark/visual-contract.json) registra o aceite e as primeiras regras verificáveis. A paridade será avaliada por família.

## Experimente a prévia

Com Node.js 24 e as dependências instaladas por `npm ci`, execute `npm run design:preview` e abra `http://localhost:3000/` na máquina em que o servidor está rodando. Uma sessão Cloud pode usar seu portal HTTP configurado. Em **Aparência**, escolha **Claro**, **Escuro** ou **Seguir o sistema**. A direção é independente e a preferência é guardada no navegador.

| Rota | O que experimentar |
| --- | --- |
| `/` | Seções do catálogo, atalhos para amostras e busca em 132 destinos. O atalho de teclado é `/`. |
| `/catalogo/componentes/interface/botoes` | Hierarquia, estados desabilitados, feedback das ações e cópia do trecho HTML. O trecho requer os estilos Nexus e Bootstrap da prévia. |
| `/catalogo/formularios-e-tabelas/validacao` | Envio com campos ausentes, validação nativa do e-mail, correção, confirmação local e limpeza. |
| `/catalogo/formularios-e-tabelas/tabelas-interativas/filtros` | Busca por assunto, equipe ou ID, filtro de status, ordenação, páginas, estado vazio e exportação do resultado filtrado. |
| `/catalogo/relatorios/paineis/visao-geral` | Indicadores com dados fictícios e alteração do período no gráfico de barras. Cada ponto também tem texto acessível. |
| `/aparencia` | Tema, LTR/RTL e restauração das preferências. |

Cada destino do catálogo oferece acesso ao inventário revisado. As amostras têm um link para suas fichas de referência. As amostras usam dados fictícios e estado local.

O [primeiro lote de componentes](componentes-feedback.md) acrescenta alertas, diálogos modais e abas.

## Decisões da proposta

- A navegação por áreas fica à esquerda no desktop e abre sob demanda no celular. Na página inicial, uma fila de solicitações liga a apresentação à tabela funcional. Em páginas internas, título e trilha precedem a tarefa.
- Canvas e texto retomam valores medidos nas duas aparências AVAVA. O ciano da ação principal usa `#9adbe6`, com hover `#a9e0ea`, e o acento escuro retoma o `#a0e0e7` do protótipo. Superfícies, bordas, layout, gráfico e estados foram definidos para esta composição. A altura mínima dos botões é 40,8 CSS px.
- Urbanist mantém corpo de 15 px e entrelinha de 22,5 px. A fonte vem do pacote público [Fontsource Urbanist](https://fontsource.org/fonts/urbanist), sob [SIL OFL 1.1](https://github.com/google/fonts/blob/main/ofl/urbanist/OFL.txt). Bootstrap 5.3.9 fornece formulários, botões, tabela e CSS LTR/RTL, sob [licença MIT](https://github.com/twbs/bootstrap/blob/v5.3.9/LICENSE).
- O cabeçalho usa provisoriamente o nome Nexus UI em texto até a entrega da logomarca oficial.

## Verificação e aceite

`npm run test:design` exercita os fluxos no Chromium e executa regras automatizadas axe para WCAG 2.2 AA. Para abrir um Chromium existente, defina `BENCHMARK_CHROMIUM`. As amostras orientam a revisão de hierarquia, densidade, aparência, navegação e funções a cada lote. Continue pelo [checklist DG-01 a DG-12](visual-quality-checklist.md) e registre o que foi aprovado com as evidências correspondentes.
