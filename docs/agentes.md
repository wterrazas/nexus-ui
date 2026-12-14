# IA e agentes no Nexus UI

O portal oferece [IA e agentes](/ia) na página inicial e no painel de andamento. No servidor do portal, consulte `/llms.txt` para localizar uma família. Todos os caminhos abaixo são relativos à origem do portal. A instalação e a consulta local funcionam sem acesso à rede após baixar o arquivo.

## Instalação em um consumidor

Com Node.js 24, baixe `/governance/v1/install.mjs` e revise o instalador. Quem mantém o Nexus pode gerar o mesmo arquivo com `npm run sites:build` em `dist/governance/v1/`. Na pasta do arquivo, informe o diretório existente do consumidor.

```sh
node install.mjs --check /caminho/do/consumidor
node install.mjs --install /caminho/do/consumidor
node install.mjs --check /caminho/do/consumidor
```

A última consulta deve listar zero arquivos a instalar. O instalador adiciona as duas skills e suas referências em `.agents/skills`. Ele verifica os destinos antes de gravar, rejeita links simbólicos nos diretórios de instalação e preserva arquivos divergentes. Para atualizar, compare o conteúdo de uma instalação temporária com a cópia existente e revise o que conservar antes de substituir arquivos.

Abra uma nova sessão em um agente compatível com skills locais. Experimente os dois pedidos a seguir.

- **nexus-ui-design-system** — Crie um alerta de sucesso usando o exemplo de cores da família alertas. Preserve as permissões e o comportamento da tela. Informe os IDs usados e os testes executados.
- **nexus-ui-audit** — Inspecione o mesmo alerta sem editar o projeto. Informe a versão, o seletor, o comportamento esperado e o observado. Liste as verificações inconclusivas separadamente.

O segundo fluxo orienta uma revisão assistida em leitura. A [CLI de auditoria](auditoria.md) verifica os consumidores de referência e registra a cobertura de cada execução.

## Consultar sem agente

Na raiz de um consumidor npm, confira a versão e consulte um exemplo. A opção de versão recebe o arquivo da biblioteca instalada.

```sh
consulta=.agents/skills/nexus-ui-design-system/lookup.mjs
node "$consulta" --verify node_modules/nexus-ui/package.json
node "$consulta" alertas AV-M084/G1/cores
node "$consulta" alertas AV-M084/G1/cores inexistente
```

A última chamada deve retornar código 1. Omitir a referência lista a família completa. Para HTML sem build, compare a versão do contrato em `modules/contracts.json` da distribuição local com a do manifesto instalado em `references/`.

## Contratos e compatibilidade

O [gerador](../governance/assets.mjs) usa os contratos públicos, o inventário, os módulos de exemplos e as dependências da biblioteca. O servidor local e o gerador estático usam o mesmo conteúdo. Em `/governance/v1/` cada JSON tem um schema Draft 7 com sufixo `.schema.json`.

| Recurso | Uso |
| --- | --- |
| `manifest.json` | Versão, dependências, exports, funções, montagem, serviços, temas, propriedades CSS e caminhos de recursos. A propriedade de montagem é a raiz DOM. A biblioteca não declara eventos personalizados públicos. |
| `catalog.json` | Famílias identificadas por ID, seletor do contêiner do exemplo, módulos e páginas. Cada exemplo indica estados observados, demonstração, HTML, teste e variantes. O ID da variante tem escopo local ao exemplo. |

Preserve IDs mesmo se mudar o rótulo. Mudanças incompatíveis exigem nova versão do schema e novo diretório. Antes de usar os arquivos em conjunto, confira a versão da biblioteca e do schema. As referências indicam disponibilidade de exemplos. A revisão detalhada de paridade tem [evidência própria](design/verificacao-vinculos-catalogo.md).

## Reproduzir os testes

Prepare o [ambiente de release](release.md) com Python 3 e o pacote `jsonschema` (em Debian, `python3-jsonschema`). Execute na raiz do Nexus UI.

```sh
npm run sites:build
npm run release:build
python3 governance/check.py
node scripts/check-governance.mjs
NEXUS_TEST_FIREFOX=1 node scripts/check-governance.mjs
```

O teste usa um diretório temporário, extrai o pacote da release e executa processos Node separados para as duas skills. Confere versões, IDs, conflitos, links simbólicos, simulação, reinstalação, download e igualdade entre servidor e build. Os casos negativos dos schemas removem um campo obrigatório e trocam a versão. O Chromium valida o servidor local em desktop escuro e o estático em 320 px, tema claro e RTL, com axe. A sessão interativa de um modelo externo ficou fora do teste.
