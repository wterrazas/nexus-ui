# Auditoria de consumidores · CLI 1.0.0

O perfil `feedback-cobrancas-v1` compara a Central de cobranças em HTML ou Angular com a distribuição Nexus UI 0.2.0. Ele exercita o contrato de feedback, as abas, o filtro, o formulário e o diálogo nos dois temas. Outros produtos precisam de um perfil aprovado com seus próprios seletores, interações e referências. Não use esta nota para certificar páginas fora desse escopo.

## Preparação e diagnóstico

No checkout do Nexus UI, use Node 24, o lockfile do projeto e o Chromium do Playwright. A CLI funciona diretamente neste checkout. O diretório de entrada deve conter o build estático, com dados fictícios. Para reproduzir com a referência em uma cópia temporária, execute em Linux ou ambiente equivalente.

```sh
npm ci
node node_modules/@playwright/test/cli.js install chromium --only-shell
npm run release:build
export PATH="$PWD/governance/cli:$PATH"
area=$(mktemp -d)
cp -R artifacts/0.2.0/html "$area/app"
nexus-ui init --root "$area/app" --dry-run
nexus-ui init --root "$area/app"
nexus-ui audit --root "$area/app" --source --out "$area/fonte"
nexus-ui audit --root "$area/app" --out "$area/renderizado"
```

O diagnóstico de fonte retorna 2. A segunda auditoria também retorna 2 enquanto a revisão manual estiver pendente. Sem `--out`, a CLI escreve JSON na saída padrão. Com a opção, ela cria `audit.json`, `audit.md` e `audit.html` com gravação exclusiva. Use uma pasta nova por rodada. A auditoria não corrige o consumidor. Apenas `init` cria `nexus-ui.json`, sem substituir um arquivo existente.

## Planejamento e evidências

O plano detecta a stack, a versão quando reconhecida e os diretórios imediatos com index.html. Revise `routes` e inclua explicitamente caminhos aninhados terminados em barra. Uma rota detectada e omitida impede aprovação. A matriz obrigatória inclui claro e escuro, 360 px RTL e 1280 px LTR. Larguras sem referência ficam inconclusivas. O perfil usa Chromium com movimento reduzido, relógio fixo e dados de demonstração. As capturas são comparadas em memória. Os relatórios preservam apenas métricas, IDs técnicos e seletores fixos.

- Em modo fonte, a CLI verifica a versão e os hashes dos artefatos do núcleo. Os indicadores de imports, marcação, estilos e tokens são heurísticas textuais para diagnóstico. Bundles minificados podem não expor o import original.
- Por padrão, o navegador usa arquivos locais interceptados. Para conferir um servidor local, use `--url http://127.0.0.1:4200`. Cada recurso precisa coincidir com os bytes do build. As requisições aceitas são GET na mesma origem. Redirecionamentos e recursos externos bloqueiam a aprovação. Use apenas projetos confiáveis em ambiente isolado.
- Defina respostas de teste em `fixtures`, por exemplo `{"/api/faturas":[]}`. Se um servidor de teste exigir autenticação, forneça um token descartável via `NEXUS_AUDIT_TEST_TOKEN`. Evite dados reais em rotas, IDs, fixtures e arquivos. A CLI não grava o token nos relatórios.
- A revisão humana deve verificar a navegação por teclado, o uso de tecnologia assistiva e os estados que a automação não cobre. O responsável registra um identificador técnico, resultado, validade e o campo `fingerprint` do relatório da mesma versão e escopo. Alterações nas entradas verificadas invalidam o vínculo.

Exemplo de estrutura de revisão, deliberadamente inválido até a revisão efetiva, com uma data vencida.

```json
{"id":"EXEMPLO","passed":false,"expires":"2000-01-01T00:00:00Z","fingerprint":"substituir-pelo-identificador-da-execucao"}
```

Use `--review-file caminho.json` para ler o registro externo. Em diagnóstico local, o campo `review` da configuração também é aceito. O controle de CI exige arquivo independente. O identificador vincula o conteúdo revisado ao escopo. A autenticidade do registro depende da custódia do arquivo pelo responsável.

## Decisão e relatórios

Cada regra tem peso igual dentro da categoria. Uma instância por rota, largura e tema conta na média da regra. Núcleo e revisão manual valem uma vez por execução. As nove categorias, na ordem componentes, cores, layout, tipografia, espaço, interações, responsividade, acessibilidade e temas, pesam 20, 15, 15, 10, 10, 10, 8, 7 e 5%. A nota parcial conserva o denominador e atribui zero a evidências pendentes. A comparação final usa uma fração de inteiros, sem arredondamento. A CLI não exclui regras nem aceita dispensas neste perfil.

| Saída | Condição |
| --- | --- |
| 0 | Nota de pelo menos 95%, todas as evidências obrigatórias e nenhuma falha crítica. |
| 1 | Execução completa com nota insuficiente ou falha crítica. |
| 2 | Fonte isolada, evidência ausente, falha de execução, configuração incompatível ou destino em conflito. |

`--min-score` aceita percentuais inteiros de 0 a 100. O limite efetivo nunca cai abaixo de 95. Núcleo, tema, tokens, teclado, formulário, diálogo, revisão humana negativa e violações graves ou críticas do axe são bloqueantes. As referências visuais escuras vêm da [release](release.md). As claras foram capturadas do mesmo consumidor HTML e verificadas também no Angular. O pixelmatch usa limiar 0,1 e tolerância global de 0,2%. Os tokens de cor, raio de 22 px e espaçamento de 20 px são conferidos sem tolerância.

Consulte [regras e cálculo](../governance/cli/rules.mjs) e o [ensaio reproduzível](../scripts/check-audit-cli.mjs). Após gerar a release, execute `node scripts/check-audit-cli.mjs`. As revisões simuladas existem apenas nos diretórios temporários do teste.
