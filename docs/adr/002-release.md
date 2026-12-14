# ADR 002 — Distribuição e limites de regressão

Decisão de 14 de dezembro de 2026 para o Nexus UI 0.2.0.

## Distribuição

O consumidor legado precisa abrir a demonstração em disco, enquanto o Angular importa módulos por nome. A mesma árvore versionada produz um pacote local com CSS, módulos ES, scripts globais, estilos do Bootstrap LTR e RTL, fontes e licenças, e um tarball npm. O esbuild 0.27.3 gera o código global e os arquivos minificados. O Node.js 24.22.3, npm 11.19.1 e GNU tar em Linux produziram os arquivos de referência. A ordem dos arquivos, a data, o proprietário e as permissões do arquivo local são normalizados. Duas gerações e uma reconstrução em outro diretório produziram os mesmos [hashes](../../release/0.2.0/SHA256SUMS).

O teste confere os arquivos exportados no pacote instalado em diretório temporário. Também compara os módulos e folhas do portal com os da distribuição local. A política de atualização preserva o contrato da versão registrada. Alterações no conteúdo distribuído exigem nova versão, changelog e manifesto de hashes revisado.

## Medições e limites

O [registro inicial](../../release/0.2.0/measurements.json) contém navegador, CPU, plataforma, tamanhos e respostas para doze combinações. As colunas abaixo mostram o máximo observado nessa rodada e o teto definido em [budgets.json](../../release/budgets.json). Os números não representam percentis de usuários reais.

| Cenário | Bytes iniciais | Limite em bytes | Carga máxima | Limite de carga | Ação mais lenta |
| --- | ---: | ---: | ---: | ---: | ---: |
| HTML local | 589.420 | 800.000 | 225 ms | 1.800 ms | 125 ms |
| Angular | 1.191.111 | 1.500.000 | 187 ms | 2.200 ms | 60 ms |
| Portal em /fluxos | 1.739.596 | 2.200.000 | 226 ms | 2.400 ms | 77 ms |

| Artefato | Bytes observados | Limite em bytes |
| --- | ---: | ---: |
| Pacote npm | 113.525 | 140.000 |
| Pacote local | 453.221 | 518.000 |
| CSS minificado | 93.239 | 110.000 |
| JS minificado | 230.195 | 265.000 |

Os limites de tamanho incluem margem para manutenção. Os tempos têm margem adicional para variações de inicialização e concorrência no runner. O limite de cada ação é 1.200 ms. A medição começa antes do comando Playwright e termina na verificação do resultado. A carga vai da navegação ao título visível com as fontes prontas. Os bytes são somados pelos arquivos solicitados antes da primeira interação, sem compressão de transporte. A rede é interceptada localmente. A medição cobre formulários, tabela, gráfico, filtros, diálogo, tema e a paginação do portal. Os testes executam Chromium e Firefox a 360 e 1.280 px.

## Referências visuais e falhas

O Chromium produz [seis imagens próprias](../../release/baselines). Os dois consumidores usam tema escuro e o portal usa tema claro após alternar o tema. Cada tela é verificada em LTR a 1.280 px e RTL a 360 px. O teste fixa horário, fuso UTC, idioma pt-BR, dados fictícios, fontes locais e animações. O Firefox participa da verificação funcional e de acessibilidade. O pixelmatch usa sensibilidade de 0,1. A execução falha se mais de 0,2% dos pixels divergirem ou se as dimensões mudarem. A análise axe cobre as regras selecionadas WCAG A e AA nos estados inicial, diálogo e, para os consumidores, tabela.

Em cópia isolada, a troca da imagem de referência por uma de dimensões diferentes e a redução do teto npm para 1 byte reprovaram a execução pelos dois motivos. O pipeline também bloqueia hashes divergentes, exceções e testes incompletos. O teste de paginação tolera as representações CSS equivalentes de alinhamento ao fim e exige a posição física correta com tolerância de 1 px.

Para uma mudança visual intencional, execute os builds, rode `npm run release:baseline` fora da CI e revise cada PNG. Compare as medidas, documente a justificativa e obtenha o aceite do responsável por mudanças no padrão. Nunca substitua as referências automaticamente em uma execução de release. O resultado da regressão visual se limita a essas telas. O aceite de paridade das demais variantes segue em aberto.
