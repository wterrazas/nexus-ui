# Serviço de aparência

Módulo ES para configurar o mecanismo de temas do Bootstrap no elemento raiz e notificar a aplicação. Ele controla as preferências e a direção do documento. Cores e estilos são fornecidos pelos tokens e folhas de estilo do consumidor.

```js
import { createAppearance } from 'nexus-ui/appearance';

const appearance = createAppearance();
const unsubscribe = appearance.subscribe(({ mode, theme, direction }) => {
  // Atualize os controles da interface com o estado recebido.
});
appearance.setMode('system');
appearance.setDirection('rtl');

// Ao desmontar a integração:
unsubscribe();
appearance.dispose();
```

Por padrão, a configuração usada é `system` e `ltr`. Uma escolha explícita persistida tem precedência sobre os padrões do consumidor. Com `system`, `prefers-color-scheme` escolhe o tema ativo e o fallback é claro quando a preferência do dispositivo está indisponível. `reset()` limpa a escolha explícita. `getState()` retorna modo, tema efetivo e direção.

No navegador, o serviço usa a raiz do documento, `localStorage`, eventos de armazenamento e a preferência de cor do dispositivo. A chave versionada padrão é `nexus-ui:appearance:v1`. Use `storageKey` para separar aplicações na mesma origem. O serviço mantém a preferência em memória quando não consegue ler ou gravar o armazenamento. `root`, `storage`, `media` e `events` podem ser fornecidos para integrar outros ambientes.

Aplique o serviço na inicialização do aplicativo para que os atributos estejam disponíveis no primeiro render possível. O consumidor fornece a integração responsável por primeira pintura, CSP, CSS RTL, estado acessível dos controles, gráficos e demais componentes. Valide em Chromium com `npm run test:browser`.
