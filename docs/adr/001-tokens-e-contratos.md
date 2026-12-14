# ADR 001 — Geração dos tokens e contrato do núcleo

Decisão adotada em 14 de dezembro de 2026.

O CSS compartilhado acumulava valores e aliases escritos à mão. A necessidade de distribuir JSON, preservar os nomes CSS e verificar os temas levou à escolha de um gerador em Node.js 24, já utilizado pelo projeto. O processo independe de plugins do portal e de ferramentas instaladas no consumidor.

Edite [source.json](../../packages/tokens/source.json). Cada chave identifica um token primitivo, semântico ou de componente. O formato interno usa a convenção de campos `$type` e `$value` inspirada no DTCG, com um mapa próprio de modos e tipos CSS. Fonte e justificativa valem para o conjunto. As referências usam chaves entre chaves, como `{canvas}`. Os pares de contraste indicam o mínimo WCAG para cada combinação.

O gerador cria [CSS](../../packages/tokens/index.css) com aliases e [JSON](../../packages/tokens/index.json) resolvido. Os canais RGB dos links são derivados das cores. Os dois arquivos entram no Git para consumo direto. O empacotamento npm e o build do Sites verificam a sincronização e interrompem a entrega em caso de divergência. O Bootstrap local permanece intacto.

A lista de exportações e os nomes CSS ficam em um [manifesto independente](../../packages/contracts.json), revisado junto da [API pública](../../packages/README.md). Gerar esse manifesto automaticamente a cada edição ocultaria remoções acidentais. O teste de contrato usa o tarball em um consumidor isolado. As verificações de contraste cobrem os pares declarados e são complementadas pelas auditorias axe dos exemplos.
