# Contratos públicos do núcleo Nexus UI

O [manifesto v1](contracts.json) lista as 33 exportações de `nexus-ui` 0.1.0. Cada chave começa com um ponto que representa o nome do pacote. Por exemplo, `./catalog` corresponde a `nexus-ui/catalog`. Use as chaves exportadas para imports npm. Para HTML sem empacotador, copie as folhas e módulos indicados nos valores do manifesto e use URLs relativas em um servidor HTTP local.

## Tokens e estilos

Carregue o Bootstrap 5.3.9 da direção escolhida, depois `nexus-ui/tokens.css` e a folha do componente, por exemplo `nexus-ui/forms.css`. Defina `dir` e `data-bs-theme` no elemento raiz. A folha Bootstrap deve acompanhar mudanças de direção. A aplicação escolhe a folha LTR ou RTL. O serviço de aparência controla os atributos.

`nexus-ui/tokens.json` fornece `schemaVersion`, `version` e `themes.light` e `themes.dark`. Os valores dos temas estão resolvidos, com chaves sem o prefixo CSS `--`. Os inteiros são números e as demais unidades são strings. O modo automático seleciona um desses dois temas. O portal fornece os mesmos arquivos em `/assets/tokens.json`, `/assets/tokens.css` e `/assets/contracts.json`.

Para personalizar um trecho da aplicação, limite a mudança à classe do consumidor. Atribua os aliases locais onde o Bootstrap declara suas variáveis. Confira o contraste nos dois temas após cada ajuste.

```css
.minha-area .btn-primary { --bs-btn-bg: var(--nexus-button-bg); }
.minha-area .form-control { --bs-border-color: var(--nexus-field-border); }
.minha-area .table { --bs-table-color: var(--nexus-table-color); }
.minha-area .badge { background-color: var(--nexus-badge-bg); color: var(--text); }
.minha-area .dropdown-menu { --bs-dropdown-bg: var(--nexus-menu-bg); }
.minha-area .pagination { --bs-pagination-color: var(--nexus-pagination-color); }
```

## Serviços e componentes

- [Catálogo](catalog/README.md) — `createCatalog(manifest)` e `createExampleIndex(catalog, manifest)` devolvem índices imutáveis. Use `get` para procurar uma referência e `forRoute` para os exemplos de uma rota. Manifestos inválidos geram exceções antes da consulta.
- [Aparência](appearance/README.md) — `createAppearance(options)` aceita modos `light`, `dark` e `system`, com direções `ltr` e `rtl`. `getState()` retorna modo, tema resolvido e direção. `subscribe(fn)` devolve uma função para cancelar a inscrição. Chame `dispose()` ao desmontar o consumidor.
- Os 14 módulos de componentes usam funções nomeadas `mount…(root)`, listadas em `functions` no manifesto. Carregue o CSS de mesmo nome, coloque a marcação do exemplo dentro de um elemento e monte cada módulo uma vez por raiz. A função de descarte remove os listeners. Execute-a antes de substituir a marcação ou remontar. As receitas de cada família definem seus atributos de dados, estados e interações.

```js
import { mountSequences } from 'nexus-ui/sequences';

const root = document.querySelector('#exemplos');
const dispose = mountSequences(root);
// Ao remover a página
dispose();
```

## Compatibilidade

O contrato cobre os caminhos de importação, nomes públicos, funções dos serviços, ciclo de vida e propriedades CSS enumeradas. Mudanças incompatíveis exigem nova versão de contrato e instruções de migração. Para a biblioteca em 0.x, incremente a versão menor nessas mudanças. A versão dos tokens evolui separadamente. Registre novos nomes no manifesto e mantenha os anteriores em mudanças compatíveis. Arquivos internos, seletores da interface do catálogo e a estrutura do diretório de build podem mudar.

Execute `npm run tokens:build`, `npm run tokens:check`, `npm test` e `npm run test:contracts` na raiz do repositório. A última verificação usa Chromium e o pacote criado pelo npm em diretório temporário.
