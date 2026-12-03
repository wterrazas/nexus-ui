# Catálogo

Módulo ES independente de framework para consultar o manifesto de navegação do Nexus UI. A aplicação fornece o JSON da versão que usa. O módulo funciona em navegador e Node.js, sem build, dependências, DOM ou solicitações de rede internas.

```js
import { createCatalog } from 'nexus-ui/catalog';

const catalog = createCatalog(manifest);
const page = catalog.resolve('/catalogo/componentes/interface/botoes');
const breadcrumbs = catalog.breadcrumbs(page.id);
const matches = catalog.search('botões', { limit: 8 });
```

No navegador, o aplicativo pode importar o arquivo `index.js` diretamente e carregar o JSON pelo seu próprio servidor. O [manifesto atual](../../docs/design/catalog-navigation.json) está em proposta. Consulte `catalog.status` para exibir essa informação quando pertinente.

| Operação | Retorno |
| --- | --- |
| `get(id)` | Entrada pelo identificador ou `null`. Inclui páginas, agrupadores e atalhos. |
| `resolve(path)` | Página canônica ou `null`. Aceita a barra final, query e fragmento em caminhos locais. |
| `children(parentId)` | Filhos na ordem do manifesto. Omita o parâmetro para obter as entradas de topo. |
| `breadcrumbs(id)` | Caminho desde a raiz até a entrada, inclusive. Ao receber uma URL de atalho, resolva a página primeiro para exibir o caminho canônico. |
| `search(text, { limit })` | Páginas canônicas por rótulo, sinônimo, categoria, atalho e referência de origem. Acentos e capitalização são ignorados. O limite padrão é 12. |

O índice valida unicidade de IDs e de URLs canônicas, vínculos com agrupadores, ciclos e destino dos atalhos. O manifesto pode acrescentar `keywords` a uma entrada. As entradas e listas retornadas são imutáveis.

Execute `npm test` para validar o contrato e `npm run test:browser` para verificar a importação direta em Chromium. Os caminhos resolvidos pelo módulo identificam páginas no manifesto para consumo futuro pelo roteador do portal.

## Exemplos com IDs de referência

Use `createExampleIndex(catalog, exampleManifest)` com o [manifesto de exemplos](../../docs/benchmark/example-inventory.json). `get(reference)` consulta o ID estável. `forRoute(path)` obtém os exemplos revisados para a página canônica. A API valida a correspondência da rota e do ID de origem e conserva os identificadores das variantes. A [contagem por rota](../../docs/benchmark/example-route-counts.csv) indica a cobertura disponível. O manifesto atual descreve a referência funcional e os exemplos planejados para o portal.
