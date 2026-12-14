# Próximos passos

1. **Revisão de acessibilidade.** Com as 132 rotas, 937 exemplos e 3.681 variantes vinculados, valide manualmente a navegação por teclado e leitor de tela. Registre problemas e fixe baselines nos fluxos revisados.
2. **Evidência de paridade.** Partir das contagens fechadas para 132 destinos. Confirmar, por família, os estados, interações e configurações que ainda requerem equivalência. Comparar a implementação com o padrão obrigatório do protótipo Nexus UI. Registrar aceites específicos de adaptação, critérios DG e tolerâncias.
3. **Núcleo universal.** Fixar Bootstrap estável, escolher ferramentas de build com ADR, criar a fonte de tokens, os estilos e as APIs públicas. Integrar o serviço de aparência existente a Bootstrap, folhas RTL e componentes. Definir contratos de distribuição local e npm.
4. **Portal e catálogo.** Conectar o módulo de catálogo ao roteador, menu, busca e breadcrumbs do portal. Implementar páginas por recurso, exemplos e snippets em pt-BR. Expandir famílias e templates em lotes, pela matriz de paridade e critérios DG-01 a DG-12.
5. **Testes e adoção.** Validar acessibilidade, responsividade, regressão visual própria, comportamento, scripts e consumidores independentes HTML/CSS/JS e Angular. Entregar pacote testado, documentação e pipeline de referência.
6. **Governança de consumidores.** Entregar contratos versionados, `llms.txt`, skills de adoção e auditoria, CLI, relatórios e template GitLab com gate de 95% e requisitos de cobertura. Testar os cenários conformes, não conformes e inconclusivos.
