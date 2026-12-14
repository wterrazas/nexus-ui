# Confirmações, Separadores e Linha do tempo

Revisão de 14 de dezembro de 2026 sobre a revisão `daec0dd`. O [inventário](../benchmark/example-inventory.json) registra 63 variantes em 19 grupos. O [levantamento da referência](../benchmark/route-detail.json) descreve os grupos e layouts, sem registrar ações nessas três rotas. Os resultados de interação são do Nexus UI.

## Método

O Chromium abriu cada rota em `/catalogo/componentes/interacoes/` e o HTML correspondente de `dist/exemplos/{tema}/{direção}/` com rede desativada e documento interceptado. As combinações foram tema escuro LTR a 1440 × 900 e tema claro RTL a 320 × 500. As verificações incluíram tema, direção, largura do documento e axe. O ensaio não incluiu comparação visual pixel a pixel nem teste em Firefox.

## Separadores com texto

Em `separadores` (`AV-M110`, 28 variantes), os oito grupos cobrem alinhamento, traços, metadados, entrada, conversa, listas, ações e divisores verticais. A contagem no DOM foi de 25 separadores horizontais e dois verticais. As duas alternativas de entrada compartilham a linha “Ou”. Enter abriu as sete seções expansíveis. Os controles de filtros e colunas aceitaram alterações.

## Linha do tempo

Em `linha-do-tempo` (`AV-M111`, 14 variantes), a verificação comparou as datas dos 19 eventos nas seis listas e encontrou três etapas atuais marcadas com `aria-current="step"`. A grade usa o espaço do contêiner e admite quebra de linha quando as três colunas de 12 rem não cabem juntas.

A 1440 px, a sequência horizontal ocupou duas linhas no cartão do catálogo e uma no HTML autônomo. A 320 px, os três eventos ficaram em coluna nos dois formatos. Não houve rolagem horizontal do documento.

## Confirmações e avisos

Em `confirmacoes` (`AV-M109`, 21 variantes), foram acionados os cinco ícones, cinco mensagens, três confirmações, quatro entradas e quatro fluxos. O ensaio verificou os títulos dos diálogos, o foco inicial no cancelamento da exclusão, o retorno do foco ao disparador, Escape, clique no fundo, imagem, envio dos campos, bloqueio de nome vazio, fechamento automático, aviso sem diálogo e conclusão das três etapas.

### Regressão no HTML autônomo

O axe detectou contraste de 3,66:1 em “Fechar aviso” no diálogo de exclusão escuro. O HTML avulso usava a cor padrão do Bootstrap (#6c757d) sobre #181b24. A correção em `packages/sequences/index.css` aplica os tokens de botões secundários do catálogo ao grupo de avisos. A cor calculada passou a #f0f1f5, com contraste de 15,24:1. O teste de download em `scripts/check-design-proposal.mjs` agora chama o axe com o diálogo aberto na página consumidora.

Após a correção, as 12 auditorias das páginas e as quatro do diálogo aberto passaram. O resultado cobre os estados exercitados e não constitui aceite formal de paridade.
