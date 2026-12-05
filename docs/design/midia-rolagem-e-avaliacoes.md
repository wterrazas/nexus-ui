# Reprodução de mídia, rolagem personalizada e avaliação por estrelas

O catálogo acrescenta 17 exemplos e 73 variantes vinculados ao inventário. Cada rota oferece HTML copiável e um download autônomo com o tema e a direção ativos.

| Página | Exemplos / variantes | Demonstrações |
| --- | ---: | --- |
| Reprodução de mídia | 4 / 21 | Reprodução, posição, volume, velocidade, janela flutuante na página, tela inteira, comentários com tempo, capítulos e clipes em diálogo. |
| Rolagem personalizada | 5 / 9 | Lista vertical com atalhos, tabela em dois eixos, faixa horizontal, conversa com envio local e opções de trilho. |
| Avaliação por estrelas | 8 / 43 | Notas editáveis ou bloqueadas, frações em leitura, distribuição, comentários recentes, critérios e recomendação de zero a dez. |

## Consumo

Carregue a folha Bootstrap da direção escolhida, `nexus-ui/tokens.css` e `nexus-ui/widgets.css`. Use `mountWidgets(root)` de `nexus-ui/widgets` para conectar os exemplos. O retorno descarta os listeners, pausa os vídeos e encerra o diálogo ou a exibição flutuante ativos.

- **Mídia.** Os exemplos usam `HTMLVideoElement` e um WebM local de 16 segundos. A vinheta reaproveita a imagem original da central de atendimento, acrescenta títulos e usa áudio instrumental sintetizado, sem falas. A descrição e os capítulos fornecem uma alternativa textual ao conteúdo demonstrativo. Em `data-nexus-video`, a marcação pode oferecer controles personalizados ou usar os do navegador. A janela flutuante permanece na página. A tela inteira usa a API do navegador quando disponível. Comentários e capítulos atualizam `currentTime`; decisões de revisão são locais. Em `data-nexus-clips`, o diálogo usa trechos da mesma mídia e devolve o foco ao disparador ao fechar. O servidor aceita intervalos de bytes no WebM. O HTML incorpora o vídeo.
- **Rolagem.** Use uma região nomeada e focalizável. O navegador controla deslocamento por teclado, roda e toque. O CSS configura os trilhos e reserva espaço quando aplicável. A seção de trilho persistente inclui um indicador visual de posição. O compositor adiciona texto ao histórico local e leva a região ao fim após o envio.
- **Avaliações.** Use grupos nativos de rádios para seleção, inclusive nas escalas de recomendação e critérios. O formulário mostra a média ao registrar os quatro critérios. As notas em leitura têm um nome acessível e a distribuição apresenta valores textuais junto à representação visual. O download de avaliações incorpora a imagem da demonstração.

As entradas AV-M106, AV-M107 e AV-M108 conectam exemplos e variantes a demonstrações, downloads e testes. O aceite formal de paridade permanece pendente. [Inventário](../benchmark/example-inventory.csv) · [Testes](../../scripts/check-design-proposal.mjs) · [Critérios DG-01 a DG-12](visual-quality-checklist.md)
