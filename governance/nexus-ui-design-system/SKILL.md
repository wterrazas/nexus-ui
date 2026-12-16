---
name: nexus-ui-design-system
description: Use ao criar ou adaptar telas de um projeto consumidor com componentes e tokens Nexus UI.
---

1. Leia o guia local e confira a versão de nexus-ui no pacote instalado ou na distribuição local contra `references/manifest.json`. Se divergir, obtenha o contrato correspondente antes de editar.
   Para conferir o pacote npm, execute nesta pasta `node lookup.mjs --verify /caminho/do/projeto/node_modules/nexus-ui/package.json`.
2. Consulte `references/catalog.json` pelo título ou rota. Execute `node lookup.mjs ID` a partir desta pasta e selecione o exemplo e a variante pelo ID. Abra a demonstração no portal Nexus UI usando o caminho demo. Se faltar uma variante, registre a lacuna e peça uma decisão antes de improvisar.
3. Use apenas exports, funções e tokens declarados. Reaproveite o HTML do exemplo com dados fictícios, preserve regras de negócio, permissões e validações. Monte uma vez por raiz e descarte antes de remontar.
4. Teste teclado, foco, tema claro e escuro, RTL, tela estreita e testes do consumidor. Informe arquivos, IDs, resultado e limitações.

### Painéis do catálogo

Nos quatro painéis, nas dez páginas de comércio eletrônico e nas seis aplicações, use o trecho independente do cartão ou da visão. Exclua a camada de documentação de qualquer aplicação consumidora. Nunca importe studio-docs.js nem reproduza elementos [data-portal-only], o diálogo de código ou seus controles de cópia e download. Preserve as exportações de dados do próprio painel. Substitua os dados fictícios e as ações simuladas pela integração do produto.
