# Ambiente

- Repositório [wterrazas/nexus-ui](https://github.com/wterrazas/nexus-ui), branch padrão `main`.
- Workspace de destino no Codex Cloud Business **Time de Desenvolvimento**. Valide o acesso da sessão de destino ao GitHub.
- Levantamento executado em Linux com Node.js 24.22.3, npm 11.19.1, Chromium 156.0.8078.79, Playwright Test 1.65.2 e Playwright CLI 0.1.25 e axe-core 4.14.1. O `package-lock.json` fixa as dependências do repositório.

```bash
git clone https://github.com/wterrazas/nexus-ui.git
cd nexus-ui
npm ci
npx playwright install chromium
npx playwright-cli install --skills=agents
npm test
```

A skill [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) foi instalada no escopo do projeto. `skills-lock.json` registra origem e revisão. Consulte esse lock ao reinstalar com `npx skills add https://github.com/anthropics/skills --skill frontend-design --agent codex --copy`. A skill Playwright CLI foi instalada e usada para abrir ambas as referências e exercitar controles do AVAVA. A skill complementar [Web Design Guidelines](https://github.com/vercel-labs/agent-skills) 1.1.0 foi instalada para revisão visual nesta sessão. A revisão da interface própria acontecerá na fase de proposta e implementação.

Execute as duas passagens do benchmark com os comandos do [README](../README.md). A [metodologia da segunda passagem](../docs/benchmark/detail-method.md) documenta os checkpoints e como restaurá-los de um clone novo. `BENCHMARK_CHROMIUM` pode apontar para um executável local compatível. Se o ambiente redirecionar os caches para um local indisponível, aponte `npm_config_cache` e `PLAYWRIGHT_BROWSERS_PATH` para pastas graváveis do workspace. Neste ambiente o Chromium apresentou erro de autoridade do certificado na demonstração pública apesar de o curl conseguir acessá-la. A execução usou a exceção `BENCHMARK_IGNORE_HTTPS=1` apenas no contexto isolado do benchmark público. O padrão do script preserva a validação HTTPS.

Os logs de sessão, screenshots e checkpoints brutos ficam em `.benchmark/` ou `.playwright-cli/` e são ignorados pelo Git. A evidência derivada está versionada em `docs/benchmark/`. Guarde os anexos autorizados do briefing e do protótipo para a próxima sessão. Use autenticação estabelecida pelo ambiente para publicar o Git e mantenha segredos fora dos arquivos do projeto.

Execute `npm run design:preview` para iniciar a prévia na porta 3000. Defina `PORT` para usar outra porta livre. Em ambiente Cloud, utilize um preview HTTP aprovado para a porta selecionada. `npm run test:design` inicia seu próprio servidor efêmero e requer Chromium. A prévia carrega Bootstrap e Urbanist do lockfile, sem depender de CDN.

Para incluir Firefox na verificação, rode `npx playwright install firefox` e depois `NEXUS_TEST_FIREFOX=1 npm run test:design`. Se o navegador informar “Could not find profile folder” no Cloud, crie pastas graváveis para a configuração e o cache e passe seus caminhos em `XDG_CONFIG_HOME` e `XDG_CACHE_HOME`. Se o processo de conteúdo falhar ao escrever em `/proc/self/uid_map`, a execução isolada com o servidor em loopback pode usar `MOZ_DISABLE_CONTENT_SANDBOX=1` somente nesse comando de teste. O script abre os downloads por URL `file:` em um contexto isolado do Chromium com a rede desligada. Em Chromium gerenciado com bloqueio de `file:`, execute `BENCHMARK_CHROMIUM=/usr/bin/chromium npm run test:design:offline`. Nesse modo o Playwright responde localmente às navegações no domínio reservado `nexus-exemplos.invalid` com os bytes de cada download salvo. O contexto segue com a rede desligada e rejeita outras solicitações.

Para gerar a versão estática que o Sites publica com a identidade de `.openai/hosting.json`, execute `npm run sites:build` depois de `npm ci`. A saída `dist/` é gerada localmente e fica fora do GitHub. O estado de desenvolvimento, os scripts e os manifestos versionados permitem reconstruir a mesma entrega em outra sessão.
