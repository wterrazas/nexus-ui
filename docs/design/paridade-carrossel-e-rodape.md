# Paridade de Carrossel e Rodapé

Revisão de 14 de dezembro de 2026. As rotas `/catalogo/componentes/interface/carrossel` e `/catalogo/componentes/interface/rodape` somam 28 variantes vinculadas. [Inventário](../benchmark/example-inventory.json)

## Carrossel

A referência `AV-M087` registra a composição de cinco grupos. O inventário também registra setas e indicadores, um controle de reprodução e ações contextuais. Os resultados abaixo foram verificados no Nexus. [Detalhes da referência](../benchmark/route-detail.json)

| Grupo | Verificação no Nexus |
| --- | --- |
| G1 — Legendas | Os quatro indicadores selecionam o slide correspondente. As setas horizontais respondem à direção de leitura e conservam o foco no controle usado. A imagem é carregada também no HTML sem rede. |
| G2 — Transição e reprodução | A seleção manual pode usar transição em fusão. A preferência por movimento reduzido desativa a fusão. A reprodução começa pelo comando explícito após pausa de foco, aguarda a saída do ponteiro e retoma com a mensagem de status ajustada. |
| G3 — Miniaturas | Cada uma das quatro miniaturas seleciona o slide correspondente. |
| G4 — Campanha | Cada um dos três quadros revela sua própria atividade. |
| G5 — Legenda externa | Anterior e Próximo alternam entre a primeira e a última etapa na legenda abaixo da mídia. |

Antes do ajuste, montar o carrossel com o foco já em um controle interno permitia o avanço automático. O carrossel agora inicia pausado nesse caso e reconhece o ponteiro já sobre a região ao montar. O cenário de regressão confirma que o slide e o foco permanecem no lugar além de um intervalo completo de reprodução.

## Rodapé

A referência `AV-M090` registra seis grupos. O inventário indica ações mantidas durante a rolagem no exemplo de barra fixa. Os fluxos e medidas abaixo foram verificados no Nexus. [Detalhes da referência](../benchmark/route-detail.json)

| Grupo | Verificação no Nexus |
| --- | --- |
| G1 — Aplicação | A marca textual e a versão aparecem no rodapé. |
| G2 — Sincronização | Tentar novamente apresenta espera e conclusão, mantendo o foco no botão. |
| G3 — Tabela | Os três tamanhos de página funcionam. O seletor conserva a página que contém o primeiro registro exibido e a paginação chega ao último protocolo. |
| G4 — Cartão | Salvar atualiza a preferência. Cancelar restaura o último valor salvo. |
| G5 — Ações fixas | Salvar e descartar funcionam também com campos de várias linhas. A barra de ações permanece no limite inferior da área de edição durante a rolagem. |
| G6 — Divulgação | Os dois links institucionais focam seus destinos. A inscrição rejeita um e-mail inválido e limpa o campo após sucesso. |

## Execução

As 16 variantes de Carrossel e as 12 de Rodapé passaram no Chromium, no catálogo e nos HTMLs sem rede, em escuro LTR a 1440 × 900 px e claro RTL a 320 × 500 px. As oito auditorias axe passaram. O aceite formal de paridade segue em aberto. [Suíte de design](../../scripts/check-design-proposal.mjs)
