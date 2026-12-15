# Navegação do Nexus UI

A lateral de 15 de dezembro de 2026 usa a sequência do inventário AVAVA e os rótulos em português de [menu.js](../../apps/design-proposal/menu.js). O painel permanece em /andamento. A busca local usa Ctrl+K, setas, Enter e Escape. A marca e as fotos são do Nexus. Ações de agenda e saída levam às respectivas demonstrações. O menu não inicia reuniões nem encerra sessões reais.

O [manifesto de navegação](catalog-navigation.json) associa as 158 entradas do benchmark a identificadores semânticos e rótulos em português. São 23 agrupadores, 132 páginas planejadas e três atalhos que apontam para páginas canônicas. Cada nó contém o identificador de origem `AV-M…` para permitir a revisão pelo [inventário AVAVA](../benchmark/menu-inventory.csv). Os IDs e as URLs foram preservados.

Os seis grupos cobrem relatórios, aplicações, modelos de página, componentes, formulários e tabelas e visualização de dados. A distinção entre formulários em etapas e modelos de fluxos completos aparece nos caminhos. Entradas como conta de um usuário e conta pessoal permanecem independentes. O portal deve expor cada grupo e seus filhos pelo menu, pela busca e pelo caminho de navegação.

## Complementos corporativos

O catálogo de referência sustenta as páginas sob `/catalogo/`. A documentação corporativa deve ter rotas próprias para instalação, fundamentos, temas, acessibilidade, contratos, adoção por agentes e governança. A página inicial deve encaminhar para essas áreas e para as famílias do catálogo. Os quatro painéis continuam sendo demonstrações independentes.

## Regras para a implementação futura

- Use o mesmo catálogo de metadados para rotas, busca, breadcrumbs e documentação. O portal deve abrir diretamente uma URL de página.
- Trate atalhos como links para seus destinos, assim o título e o estado de navegação correspondem à página aberta.
- Retenha a divisão por subgrupo em viewports menores, com acesso por teclado e retorno do foco quando o menu fechar.
- Revise terminologia e IDs antes de definir a política de estabilidade pública. Mantenha correspondência com a matriz ao acrescentar destinos.

## Consumo do manifesto

O [módulo de catálogo](../../packages/catalog/README.md) já resolve as URLs previstas e disponibiliza filhos de cada agrupador, breadcrumbs e uma busca local por rótulos, palavras-chave, categoria e atalhos. O teste em Chromium carrega o módulo ES e o manifesto diretamente, sem build. A integração ao roteador e ao menu visual acontecerá com o portal.
