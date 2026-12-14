# Verificação de vínculos do catálogo

Use o build local para preparar os artefatos e rode a verificação no Chromium.

```bash
npm run sites:build
npm run test:catalog-links
```

O comando aceita o diretório de saída como argumento depois de `--`. O padrão é `dist`. Se o Chromium instalado já estiver disponível no ambiente, a variável `BENCHMARK_CHROMIUM` pode apontar para ele.

| Verificação | Resultado em 14 de dezembro de 2026 |
| --- | --- |
| Rotas | As 132 rotas do manifesto têm família, página estática e demonstração renderizada. |
| Exemplos | Os 937 links da vista de referência correspondem às âncoras que o Chromium encontra no catálogo. |
| Variantes | As 3.681 variantes constam nos vínculos com os exemplos esperados no inventário. |
| HTMLs | Os 660 arquivos inspecionados contêm as âncoras esperadas. São 528 arquivos nos quatro pares de tema e direção e 132 arquivos nos caminhos padrão. |

A verificação compara o conjunto de links e âncoras e acusa destinos ausentes ou repetidos. O fechamento da paridade exige também evidências dos estados, das interações e da composição por família. [Roadmap](../../.codex-context/ROADMAP.md)
