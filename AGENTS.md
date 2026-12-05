# Instruções para agentes

Este projeto usa o repositório [wterrazas/nexus-ui](https://github.com/wterrazas/nexus-ui) para que o trabalho possa continuar em outras sessões e workspaces.

## Contexto do projeto

- [CONTEXT.md](.codex-context/CONTEXT.md) — contexto geral e requisitos.
- [HISTORY.md](.codex-context/HISTORY.md) — solicitações e decisões relevantes.
- [ARCHITECTURE.md](.codex-context/ARCHITECTURE.md) — arquitetura e decisões técnicas.
- [STATUS.md](.codex-context/STATUS.md) — estado atual, validações e bloqueios.
- [ROADMAP.md](.codex-context/ROADMAP.md) — próximos passos e pendências.
- [ENVIRONMENT.md](.codex-context/ENVIRONMENT.md) — preparação do ambiente e dependências.
- [HANDOFF.md](.codex-context/HANDOFF.md) — retomada do trabalho em outra sessão.

## Padrão visual obrigatório

- Siga o [padrão visual do protótipo Nexus UI](docs/design/padrao-visual-nexus.md) ao criar ou alterar telas, componentes e navegação. Aplique o [contrato verificável](docs/benchmark/visual-contract.json) e use os tokens e padrões compartilhados.
- Compare a tela no tema escuro em desktop com as referências do protótipo e valide também tema claro, layout estreito e RTL. Registre a evidência e obtenha aceite explícito do responsável para desvios de composição, navegação ou identidade visual.

## Fluxo de trabalho

1. Antes de editar, leia `.codex-context/HANDOFF.md` e `.codex-context/STATUS.md`. Consulte os demais documentos conforme a tarefa.
2. Preserve instruções existentes ao atualizar este arquivo. Em tarefas de migração ou documentação, preserve o comportamento do produto.
3. Execute os testes disponíveis e registre os resultados e bloqueios em `.codex-context/STATUS.md`. Atualize os documentos afetados por decisões, mudanças de escopo ou pendências.
4. Revise o [PRD](docs/PRD.md) e a [especificação técnica](docs/ESPECIFICACAO-TECNICA.md) a cada incremento. Atualize o PRD quando houver mudança de escopo, requisitos, critérios de aceite, prioridades ou marcos. Atualize a especificação quando houver mudança de arquitetura, APIs, contratos, dependências, distribuição, validação ou estado técnico descrito. Versione as atualizações junto do trabalho correspondente.
5. Faça commit e push do trabalho realizado para `wterrazas/nexus-ui` antes de encerrar a sessão. Confirme que o commit está disponível no GitHub e informe a branch e o commit. Use o fluxo de branch e PR definido no repositório quando houver um.
6. Use apenas informações que possam ser publicadas no repositório. Mantenha credenciais e arquivos com segredos no ambiente autorizado.
