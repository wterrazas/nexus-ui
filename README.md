# Nexus UI

Design System corporativo para sistemas internos em português do Brasil. O núcleo será consumível em HTML, CSS e JavaScript com Bootstrap, também em aplicações que adotem um framework. O portal usará os mesmos artefatos distribuídos aos sistemas consumidores.

A contagem do benchmark está concluída. A direção visual foi aprovada para avançar e o catálogo vincula 937 exemplos e 3.681 variantes às 132 rotas do inventário. O lote mais recente cobre [Painéis avançados, Painéis estatísticos, Painéis analíticos e Painéis com ações](docs/design/paineis-avancados-estatisticos-analiticos-acoes.md). O [estado da entrega](.codex-context/STATUS.md), o [briefing de trabalho](docs/project-brief.md) e o [relatório de benchmark](docs/benchmark/report.md) registram o que foi observado, os critérios de aceite e as pendências.

## Requisitos e especificação

- [PRD](docs/PRD.md) reúne público, escopo, requisitos, critérios de aceite e fases de entrega.
- [Especificação técnica](docs/ESPECIFICACAO-TECNICA.md) documenta a arquitetura atual, as APIs e os contratos de distribuição, testes, auditoria e CI.

## Distribuição 0.2.0

Use Node 24 e npm 11 no ambiente de empacotamento. Execute `npm ci`, `node node_modules/@playwright/test/cli.js install chromium firefox --only-shell` e `npm run release:verify`. O [guia de release](docs/release.md) registra os critérios de validação e o uso dos consumidores.

Para usar a distribuição local, extraia `nexus-ui-0.2.0-local.tgz` e abra `html/index.html`. Para instalar via npm, execute `npm install --save-exact ./nexus-ui-0.2.0.tgz` no consumidor. Valide os arquivos com `sha256sum -c SHA256SUMS` antes da instalação.

## Núcleo e contratos públicos

Consulte o [guia de integração](packages/README.md), o [manifesto](packages/contracts.json) e a [decisão de geração](docs/adr/001-tokens-e-contratos.md). Após editar `packages/tokens/source.json`, execute `npm run tokens:build` e versione as saídas CSS e JSON. Use `npm run tokens:check` para verificar a sincronização e `npm run test:contracts` para validar o pacote em um consumidor isolado.

## Proposta visual

Com Node.js 24, execute `npm ci` e `npm run design:preview`. Abra `http://localhost:3000/` na mesma máquina. Use `npm run test:design` com Chromium instalado para testar a prévia e abrir os downloads por `file:`. Quando o navegador gerenciado bloquear esse protocolo, use `npm run test:design:offline` para exercitar os mesmos HTMLs em um contexto sem rede. A [proposta visual](docs/design/proposta-visual.md) relaciona as telas, as decisões e os fluxos para revisão.

## Modelos e fluxos

Abra [Modelos e fluxos](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site/fluxos) para simular uma solicitação ou navegar pelos 62 modelos. O [roteiro de validação](docs/design/modelos-e-fluxos.md) descreve a demonstração. Após o build do Sites, execute `npm run test:workflows`.

## Andamento e publicação

Abra o [Nexus UI no Sites](https://nexus-ui-wterrazas.time-de-dese-5242.chatgpt.site) e acesse **Andamento do projeto** para acompanhar os marcos e a cobertura do catálogo. No ambiente local, abra `/andamento` na prévia. Execute `npm run sites:build` para gerar a versão estática em `dist/`.

## Pesquisa e testes

Use Node.js 24 LTS e npm. Após clonar o repositório:

```bash
npm ci
npx playwright install chromium
npm test
npm run benchmark:avava
npm run benchmark:export
npm run benchmark:prototype -- /caminho/nexus-ui-avava.html
```

O benchmark público visita os destinos descobertos dentro da edição Bootstrap do AVAVA e salva o progresso em `.benchmark/avava/checkpoint.json`. Execute novamente para retomar a fila local. Para um lote menor, use `BENCHMARK_LIMIT=10 npm run benchmark:avava`. Para repetir destinos bloqueados, use `BENCHMARK_RETRY_FAILED=1`. Use `BENCHMARK_SCREENSHOTS=1` para guardar capturas localmente. O protótipo é lido de um arquivo fornecido pelo responsável e servido somente em loopback durante a automação.

O [guia de retomada](.codex-context/HANDOFF.md) documenta a transição entre sessões e o [ambiente](.codex-context/ENVIRONMENT.md) descreve as ferramentas e os ajustes locais.

### Segunda passagem do benchmark

```bash
npm run benchmark:detail
npm run benchmark:scenarios
npm run benchmark:detail:export
```

A [metodologia da segunda passagem](docs/benchmark/detail-method.md) descreve viewports, interação, retomada e critérios de interpretação. O [mapa de navegação proposto](docs/design/navigation.md) registra os destinos previstos em português.

## Módulos JavaScript

O [catálogo](packages/catalog/README.md) resolve caminhos e atalhos e oferece busca e breadcrumbs a partir do manifesto. O [serviço de aparência](packages/appearance/README.md) resolve tema e direção, persiste preferências e sincroniza abas. Ambos funcionam sem framework e sem build. Execute `npm test` e `npm run test:browser` após preparar o Chromium.

A [revisão de âncoras, estados e exemplos](docs/benchmark/gap-review.md) aprofunda as observações da segunda passagem.

### Inventário por exemplo

`npm run benchmark:examples` compila a revisão semântica em um inventário por variante e atualiza as contagens por destino. A [metodologia de contagem](docs/benchmark/example-counting.md) descreve os critérios e o vínculo entre referência, rota planejada e futura implementação.
