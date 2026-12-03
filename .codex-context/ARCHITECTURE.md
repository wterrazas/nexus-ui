# Arquitetura

## Implementação atual

- `scripts/benchmark-avava.mjs` usa Playwright para descobrir e visitar documentos públicos da edição Bootstrap por links observados. Usa contextos independentes, limita a taxa, registra medições em claro e escuro quando o controle existe e mantém checkpoint local.
- `scripts/benchmark-prototype.mjs` serve o HTML anexado em loopback, com CSP específica da inspeção. Descobre as opções pelo menu e mede as rotas em 1440×960 e 390×844, em claro e escuro. Também inspeciona interações representativas.
- `scripts/export-benchmark.mjs` transforma o checkpoint AVAVA em CSV e JSON para revisão. Grava observações com estado explícito e sinaliza o aceite de paridade como pendente.
- `scripts/inspect-avava-controls.js` é um envio para `playwright-cli run-code` que observa controles do shell, botões e campos após as transições.

## Limites e requisitos de arquitetura do produto

Bootstrap estável, HTML semântico, CSS/tokens e módulos JS formam o núcleo requerido. Separe tokens, Bootstrap customizado, componentes e distribuições do portal e dos consumidores. O portal importa a distribuição pública. A geração de contratos e documentação deve partir de fontes compartilhadas. O pacote, os exemplos, os adaptadores, as skills corporativas e a CLI de auditoria seguem pendentes.

O [registro oficial npm](https://registry.npmjs.org/bootstrap/latest) retornou Bootstrap 5.3.9 sob licença MIT durante o levantamento. Confirme novamente no início da implementação do núcleo, fixe a versão instalada e registre a referência oficial em ADR. Limites de bundle, tecnologia de geração de tokens, motor do portal e dependências de componentes especializados dependem do diagnóstico e dos aceites registrados no [briefing de trabalho](../docs/project-brief.md).
