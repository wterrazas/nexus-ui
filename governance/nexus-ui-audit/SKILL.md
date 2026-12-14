---
name: nexus-ui-audit
description: Use para revisar a adoção do Nexus UI em consumidores e documentar divergências com evidência em modo somente leitura.
---

1. Trabalhe em modo somente leitura. Identifique a versão instalada, compare com `references/manifest.json` e delimite as telas e estados observáveis. Sem versão compatível, indique resultado inconclusivo.
   Para conferir o pacote npm, execute nesta pasta `node lookup.mjs --verify /caminho/do/projeto/node_modules/nexus-ui/package.json`.
   No perfil de cobranças HTML ou Angular 0.2.0, se a CLI oficial estiver instalada e configurada, execute `nexus-ui audit --root DIRETORIO_DO_BUILD --source` para diagnóstico. Para a verificação renderizada use apenas o build de teste autorizado com dados fictícios e retire `--source`. Leia o JSON em stdout. Código 2 significa erro ou evidência incompleta. Não crie autorizações de revisão nem use dados reais.
2. Localize em `references/catalog.json` a família e execute `node lookup.mjs ID` nesta pasta. Compare imports, tokens, marcação, estados, teclado, foco, contraste, temas e RTL com o exemplo e seu HTML. Um ID ausente requer investigação e não prova falha visual.
3. Responda com escopo, versão, rota, seletor ou arquivo e linha, ID do exemplo e variante, esperado, observado, gravidade e recomendação. Separe conformidade, divergências reproduzíveis e casos inconclusivos. Não certifique por amostragem.
4. Correções exigem autorização explícita. Após autorização, preserve regras de negócio e compare as mesmas evidências antes e depois. Sem autorização não altere arquivos nem execute comandos que escrevam no projeto.
