# Certificação de consumidores no GitLab

O [template](../governance/gitlab/consumer.yml) executa dois jobs obrigatórios em merge requests e na branch padrão. O [pipeline da própria biblioteca](../.gitlab-ci.yml) permanece separado. A certificação cobre o perfil `feedback-cobrancas-v1` dos consumidores HTML e Angular de referência. Confira as [regras, limites e requisitos da CLI](auditoria.md).

## Instalar

1. Coloque o template em uma configuração de CI controlada pela equipe responsável. Para testar uma cópia local no consumidor, salve o arquivo como `.gitlab/nexus-consumer.yml` e use o trecho abaixo. Proteja as alterações nessa configuração com aprovação de responsáveis. Para impedir a remoção do job pela própria proposta, use uma política de execução de pipelines em projeto de governança quando disponível.
2. Garanta que as regras de workflow criem pipelines para merge requests. Em **Settings → Merge requests → Merge checks**, exija o sucesso do pipeline e impeça que uma execução ignorada autorize o merge. Proteja a branch padrão contra envio direto. O arquivo YAML define jobs obrigatórios. As configurações de proteção pertencem ao projeto GitLab.
3. Use um runner Linux efêmero com imagem Node 24.22.3, Git e permissão para instalar as dependências de sistema do Chromium. São necessários acesso de leitura ao repositório Nexus UI, registry npm, fontes do sistema e downloads do Playwright. O cache contém pacotes npm, com integridade conferida pelo lockfile. Separe caches de branches protegidas e não protegidas.
4. O projeto consumidor fornece `package-lock.json` e `npm run build`. O build deve colocar a aplicação e a configuração `nexus-ui.json` em `dist/`. Use exclusivamente dados fictícios. O segundo job recebe só os artefatos do build e baixa a ferramenta pelo commit fixado, em diretório temporário. O navegador recebe recursos locais interceptados, sem servidor externo.
5. Configure `NEXUS_REVIEW_FILE` como variável GitLab do tipo **File** com escopo de ambiente `nexus-review`, mantida por um responsável independente. O JSON segue o guia da CLI. Disponibilize o registro somente a jobs confiáveis e isolados. Sem registro válido o resultado fica inconclusivo. A execução estática dispensa credenciais da aplicação. Para testes locais com URL use tokens descartáveis e nunca os inclua nos arquivos do projeto ou nos artifacts.

```yaml
stages: [build, test]
include:
  - local: /.gitlab/nexus-consumer.yml
```

Os jobs falham em caso de erro de preparação. A CLI retorna 1 para reprovação e 2 para evidência insuficiente. Ambos bloqueiam o job. A saída de build expira em um dia. Os relatórios HTML, Markdown e JSON disponíveis são coletados inclusive em falha e expiram em 14 dias. Uma falha anterior à execução da CLI pode deixar apenas o log do job.

## Reproduzir localmente

Faça o build do consumidor com `npm ci` e `npm run build`. Prepare o checkout oficial da CLI com o SHA fixado no template e as dependências da [auditoria](auditoria.md). Na raiz do consumidor execute com uma pasta nova de saída.

```sh
export NEXUS_REVIEW_FILE=/caminho/externo/revisao.json
/caminho/nexus-ui/governance/cli/gate.sh "$PWD/dist" "$PWD/nexus-report"
```

O comando ignora a aprovação incluída pelo consumidor. Para obter o identificador do escopo, rode primeiro sem a variável e examine o JSON inconclusivo. Registre a revisão somente depois do exame humano. O controle usa o conteúdo revisado e a data de expiração. A validação da autoria depende da proteção da configuração e da variável.

Para conferir a estrutura dos jobs, instale PyYAML e execute `python3 governance/gitlab/check.py`. Para ensaiar os casos de regressão sem um registro humano real, execute `npm run release:build` e `node scripts/check-audit-cli.mjs` no checkout oficial. O teste usa revisões sintéticas isoladas e descarta o projeto temporário ao concluir.

| Cenário de teste | Nota | Cobertura | Código |
| --- | ---: | ---: | ---: |
| HTML e Angular de referência | 100% | 62/62 | 0 |
| Revisão vencida | 96,5% | 61/62 | 2 |
| Revisão negativa válida | 96,5% | 62/62 | 1 |
| Espaçamento de 2 px | 82,5% | 62/62 | 1 |
| Pacote alterado | 90% | 62/62 | 1 |
| Restauração dos arquivos originais | 100% | 62/62 | 0 |

A fronteira numérica também é testada com uma fração menor que 95% exibida como 95,00% após arredondamento. O cálculo exato reprova esse caso.

## Histórico e migração

A versão 1.0.0 do template e da CLI usa o contrato 1 do Nexus UI 0.2.0. Esta é a primeira versão do perfil e não há interfaces depreciadas. Em uma atualização, compare os contratos e o [histórico da biblioteca](../CHANGELOG.md), preserve os IDs públicos e valide os hashes em um build limpo. Registre alterações de pesos, tolerâncias, cobertura ou referências com a respectiva versão. Mudanças incompatíveis exigem novo perfil ou nova versão principal, instruções de migração e data de retirada da versão anterior. Reexecute os cenários negativos antes de mudar o SHA e a chave de cache. Renove a revisão do novo escopo. Para reversão use o conjunto anterior de template, contrato, CLI e referências.
