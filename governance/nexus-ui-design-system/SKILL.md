---
name: nexus-ui-design-system
description: Use ao criar ou adaptar telas de um projeto consumidor com componentes e tokens Nexus UI.
---

1. Leia o guia local e confira a versão de nexus-ui no pacote instalado ou na distribuição local contra `references/manifest.json`. Se divergir, obtenha o contrato correspondente antes de editar.
   Para conferir o pacote npm, execute nesta pasta `node lookup.mjs --verify /caminho/do/projeto/node_modules/nexus-ui/package.json`.
2. Consulte `references/catalog.json` pelo título ou rota. Execute `node lookup.mjs ID` a partir desta pasta e selecione o exemplo e a variante pelo ID. Abra a demonstração no portal Nexus UI usando o caminho demo. Se faltar uma variante, registre a lacuna e peça uma decisão antes de improvisar.
3. Use apenas exports, funções e tokens declarados. Reaproveite o HTML do exemplo com dados fictícios, preserve regras de negócio, permissões e validações. Monte uma vez por raiz e descarte antes de remontar.
4. Teste teclado, foco, tema claro e escuro, RTL, tela estreita e testes do consumidor. Informe arquivos, IDs, resultado e limitações.

### Reutilização fiel em qualquer rota

Quando o solicitante citar uma tela ou componente do Nexus UI, procure a rota, o título e a chave em `/governance/v1/reuse.json` na versão publicada ou em `dist/governance/v1/reuse.json` após o build. Confira o atributo `data-nexus-component` na demonstração. Para a barra superior, consulte o elemento `.topbar` de `apps/design-proposal/index.html`, os estilos de `proposal.css` e os eventos de `proposal.js`.

Se tiver acesso ao repositório com as dependências instaladas, execute `node scripts/export-component.mjs AV-M004/receita receita.html light ltr`, substituindo o ID pelo valor encontrado. O arquivo de saída deve ser novo.

Nas rotas com `module`, abra a rota no navegador, aguarde a seção e execute no contexto dessa página, por exemplo para `AV-M004/receita` na Visão geral 1.

```js
const { exportComponent } = await import('/studio-docs.js');
const fragment = await exportComponent('receita');
```

Use a chave vazia para exportar a página inteira. Salve o fragmento como HTML executável, preservando estilos, fontes, recursos, scripts e licenças. Não use innerHTML para executar scripts. A função é uma ferramenta de extração do portal. Não importe o módulo de documentação no produto de destino. As ações que navegam pelo catálogo precisam das rotas equivalentes do consumidor.

Para as demais famílias use o arquivo `html` do índice e a seção `#exemplo-<key>` com seus módulos, tokens e dependências. Preserve as exportações de dados da aplicação. Substitua dados fictícios e ações simuladas pela integração do produto. Compare o resultado com a demonstração na mesma largura e teste os estados interativos antes de declarar equivalência.
