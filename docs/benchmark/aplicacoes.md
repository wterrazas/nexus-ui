# Comparação das aplicações com o Avava

Referências públicas AV-M020 a AV-M025 do [inventário](menu-inventory.csv). A comparação usou Chromium em tema escuro com as páginas do Avava a 1440 × 960 e o Nexus a 1440 × 960. A verificação de tela estreita do Nexus usa 360 × 780, tema claro e direção RTL.

| Tela | Observação no Avava | Verificação no Nexus |
| --- | --- | --- |
| E-mail | Três colunas, nove conversas, filtro de duas não lidas, nova mensagem | Pastas, filtro de não lidas e envio simulado |
| Arquivos | Navegação por projeto, 15 arquivos, lista, grade e painel de versões | Grade, restauração de versão, criação de pasta e upload local |
| Ponto de venda | 16 produtos, turno com €952,75 e camiseta a €35 | Registro, SKU, suspensão, retomada e recibo |
| Chat | Conversas agrupadas, 10 não lidas, aprovação de artes e respostas rápidas | Aprovação de arte e envio por Enter |
| Publicações | Quatro publicadas, cinco agendadas e dois rascunhos | Filtro de publicadas e inclusão de rascunho |
| Calendário | Mês, semana com horários, dia, lista e formulário de evento | Semana, criação, validação de horário, dia e download .ics |

A revisão visual identificou sobreposição de estilos das linhas de arquivo e do calendário com os painéis anteriores. Ambas foram corrigidas. As capturas são uma conferência visual, sem medição de identidade pixel a pixel. Permanecem diferenças de imagens, ícones, textos, espaçamentos, dados e ações secundárias. A aprovação de paridade segue aberta.

Os testes de `scripts/check-apps.mjs` executam os 25 exemplos em outra página, sem controles do portal. Nenhuma demonstração envia mensagens, agenda compromissos externos ou processa pagamentos reais.
