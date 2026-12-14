# Próximos passos

1. **Evidência de paridade.** Use a [verificação de vínculos](../docs/design/verificacao-vinculos-catalogo.md) como ponto de partida. Valide os estados, as interações e a composição por família segundo os critérios DG e registre as adaptações e tolerâncias antes do aceite formal.
2. **Acessibilidade.** O responsável aceitou a [amostra com Orca](../docs/design/revisao-acessibilidade-catalogo.md#aceite-da-etapa). Preserve essa evidência e os testes nas próximas entregas.
3. **Núcleo universal.** Fixar Bootstrap estável, escolher ferramentas de build com ADR, criar a fonte de tokens, os estilos e as APIs públicas. Integrar o serviço de aparência existente a Bootstrap, folhas RTL e componentes. Definir contratos de distribuição local e npm.
4. **Portal e catálogo.** Conectar o módulo de catálogo ao roteador, menu, busca e breadcrumbs do portal. Implementar páginas por recurso, exemplos e snippets em pt-BR. Expandir famílias e templates em lotes, pela matriz de paridade e critérios DG-01 a DG-12.
5. **Testes e adoção.** Validar acessibilidade, responsividade, regressão visual própria, comportamento, scripts e consumidores independentes HTML/CSS/JS e Angular. Entregar pacote testado, documentação e pipeline de referência.
6. **Governança de consumidores.** Entregar contratos versionados, `llms.txt`, skills de adoção e auditoria, CLI, relatórios e template GitLab com gate de 95% e requisitos de cobertura. Testar os cenários conformes, não conformes e inconclusivos.
