# Próximos passos

1. **Evidência de paridade.** Use a [verificação de vínculos](../docs/design/verificacao-vinculos-catalogo.md) como ponto de partida. Valide os estados, as interações e a composição por família segundo os critérios DG e registre as adaptações e tolerâncias antes do aceite formal.
2. **Acessibilidade.** O responsável aceitou a [amostra com Orca](../docs/design/revisao-acessibilidade-catalogo.md#aceite-da-etapa). Preserve essa evidência e os testes nas próximas entregas.
3. **Núcleo universal.** Cinco marcos concluídos. O [contrato v1](../packages/README.md) e a [ADR 001](../docs/adr/001-tokens-e-contratos.md) registram a geração e o consumo. A versão 0.2.0 inclui a distribuição local e npm verificada nos consumidores HTML e Angular.
4. **Portal e catálogo.** Conectar o módulo de catálogo ao roteador, menu, busca e breadcrumbs do portal. Implementar páginas por recurso, exemplos e snippets em pt-BR. Expandir famílias e templates em lotes, pela matriz de paridade e critérios DG-01 a DG-12.
5. **Testes e adoção.** Manter as seis referências próprias, as medições dos consumidores e a reprodução da [release](../docs/release.md). Consolidar cobertura de código no navegador e no Node e verificar a execução em runner GitLab quando disponível.
6. **Governança de consumidores.** Três marcos concluídos. Preserve os testes da [CLI](../docs/auditoria.md) e do [template GitLab](../docs/gitlab-consumidores.md). A adoção em um projeto externo exige proteger a revisão e configurar o bloqueio de merge no GitLab.
