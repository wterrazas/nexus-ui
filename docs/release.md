# Guia de integração e release 0.2.0

## Usar a distribuição

Obtenha os dois arquivos e o `SHA256SUMS` do mesmo build. Compare o manifesto com o [registro da versão](../release/0.2.0/SHA256SUMS) antes de instalar. Para conferir a integridade no Linux, execute `sha256sum -c SHA256SUMS` na pasta dos três arquivos.

| Destino | Artefato | Procedimento |
| --- | --- | --- |
| HTML sem build | `nexus-ui-0.2.0-local.tgz` | Extraia com `tar -xzf nexus-ui-0.2.0-local.tgz`. Abra `html/index.html` mesmo sem rede. Preserve as pastas `assets` e `modules`. |
| npm | `nexus-ui-0.2.0.tgz` | Execute `npm install --save-exact ./nexus-ui-0.2.0.tgz` e versione a referência e o lockfile do consumidor. O npm precisa de acesso às dependências ou de um cache preparado. |
| Angular 21 | Mesmo pacote npm | Consulte o [componente standalone](../consumers/angular/main.js) e o [lockfile](../consumers/angular/package-lock.json). A demonstração usa JavaScript, compilação JIT e esbuild. O Angular monta o componente e descarta os listeners no ciclo de vida. |

Carregue a folha Bootstrap correspondente à direção, depois a fonte local e os estilos do Nexus. O pacote global disponibiliza `NexusUI`. Os arquivos CSS e JS legíveis e minificados ficam em `assets/`. A alternativa ES usa módulos individuais sobre HTTP. As chaves JSON de tokens e contratos ficam em `modules/`. Os avisos de licença acompanham Bootstrap e Urbanist. O pacote npm mantém os [contratos públicos](../packages/README.md) e as dependências de distribuição declaradas. O [histórico](../CHANGELOG.md) registra as mudanças.

## Reproduzir a validação

Em Linux com Node 24, npm 11, Python 3 com jsonschema e PyYAML, GNU tar, coreutils e as dependências de sistema do Playwright, execute na raiz do projeto em checkout limpo:

```sh
npm ci
node node_modules/@playwright/test/cli.js install chromium firefox --only-shell
npm run release:verify
```

A instalação usa a CLI de `@playwright/test` fixada no lockfile. O runner Linux da [CI](../.gitlab-ci.yml) instala também as bibliotecas de sistema. O cache npm usa os dois lockfiles. A execução não exige credenciais de publicação. O projeto de referência usa dados fictícios. Permita acesso ao registry npm para as auditorias e instalações e à distribuição Playwright para os navegadores.

O [pipeline](../scripts/verify-release.mjs) verifica o SemVer, changelog, dependências e tokens, executa testes, constrói o portal e gera a distribuição. Para executar somente parte da validação, use `npm run sites:build`, `npm run release:build` e `npm run release:test` nessa ordem. A geração local testa duas construções independentes em diretórios temporários. O pacote Angular é instalado em diretório fora da árvore de dependências do repositório. O template de cobrança vem do [consumidor HTML](../consumers/html/index.html). O script substitui os dois controles de aparência por bindings do Angular e compila o aplicativo com os imports públicos do pacote instalado.

Os dois consumidores demonstram validação de formulário, mensagem de erro, seleção, contagem, navegação por teclado, gráfico com alternativa tabular, diálogo, troca de tema e direção. O portal exercita atendimento, filtros, paginação e radar. A validação compara os módulos e estilos do portal com os arquivos distribuídos. A demonstração local também abre por `file:` sem rede nos dois navegadores.

## Critérios para entregar

- Uma tag de CI, quando usada, precisa ser `v` seguida da versão do pacote. O pipeline interrompe a entrega diante de falha de comando, divergência de hash, alertas de segurança altos ou críticos, erro de execução, violação axe nas regras selecionadas, regressão visual ou orçamento excedido.
- Os [limites e o procedimento para atualizar as referências](adr/002-release.md) são versionados. Revise o diff das imagens com o mesmo cuidado do código. A CI nunca as regenera.
- Em `artifacts/0.2.0/`, confira `pipeline.json`, `report.json`, os arquivos TGZ e seus hashes. O GitLab retém relatórios por 14 dias. Somente o resultado aprovado desta execução em checkout limpo deve ser promovido. O pipeline copia os pacotes aprovados para `dist/releases/0.2.0/`.
- A publicação no Sites depende da autorização do responsável. O projeto permanece privado no npm. A distribuição npm usa o tarball. Não há envio automático a um registro, criação de tag ou alteração de permissões de merge. Um registro interno exige destino autorizado e credenciais restritas ao job de publicação.
- A configuração GitLab desta biblioteca executa a verificação do produto. A certificação de consumidores com nota de 95% pertence à fase de governança.

## Preparar uma nova versão

1. Atualize a versão SemVer do pacote, lockfile, manifesto de contratos, documentação e changelog. Preserve a integridade das versões já registradas.
2. Execute `npm run sites:build` e `npm run release:build`. Confira os arquivos gerados, repita a geração em outro checkout e compare os hashes.
3. Registre o manifesto verificado em `release/<versão>/SHA256SUMS`. Compare as medições com a [ADR 002](adr/002-release.md). Revise qualquer mudança de referência antes de incorporá-la.
4. Execute `npm run release:verify` a partir de instalação limpa. Confira os relatórios da execução atual e só então promova o conjunto aprovado para o destino autorizado. Para voltar à versão anterior, restaure os dois pacotes da mesma versão com o respectivo manifesto e reexecute a validação.

## Limites de cobertura

A contagem de cenários de navegador não equivale à cobertura de linhas. A medição isolada `node --test --test-isolation=none --experimental-test-coverage --test-coverage-include='packages/**/*.js'` registrou 5,54% das linhas e 87,05% dos ramos no Node. Essa coleta deixa de fora o JavaScript executado pelos navegadores, onde a maior parte dos componentes é exercitada. A meta global de 85% de linhas e 80% de ramos ainda exige coleta consolidada. A verificação local também não atesta a infraestrutura de um runner GitLab remoto.
