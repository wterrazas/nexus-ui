const modes = new Set(['light', 'dark', 'system']);
const directions = new Set(['ltr', 'rtl']);
const systemQuery = '(prefers-color-scheme: dark)';

function browserStorage() {
  try {
    return globalThis.window?.localStorage ?? null;
  } catch {
    return null;
  }
}

function parsePreferences(raw) {
  try {
    const value = JSON.parse(raw);
    return {
      mode: modes.has(value?.mode) ? value.mode : undefined,
      direction: directions.has(value?.direction) ? value.direction : undefined,
    };
  } catch {
    return {};
  }
}

/** Resolve appearance preferences and apply the Bootstrap attributes to a target element. */
export function createAppearance({
  root = globalThis.document?.documentElement,
  storage = browserStorage(),
  media = globalThis.window?.matchMedia?.(systemQuery),
  events = globalThis.window,
  storageKey = 'nexus-ui:appearance:v1',
  defaultMode = 'system',
  defaultDirection = 'ltr',
} = {}) {
  if (!modes.has(defaultMode) || !directions.has(defaultDirection)) {
    throw new TypeError('Preferências padrão de aparência inválidas.');
  }
  const subscribers = new Set();
  let preferences = read() ?? {};
  let canPersist = Boolean(storage);
  let current;

  function read() {
    try {
      return storage ? parsePreferences(storage.getItem(storageKey)) : null;
    } catch {
      return null;
    }
  }

  function update() {
    const mode = preferences.mode ?? defaultMode;
    const direction = preferences.direction ?? defaultDirection;
    const theme = mode === 'system' ? (media?.matches ? 'dark' : 'light') : mode;
    if (current?.mode === mode && current?.theme === theme && current?.direction === direction) return current;
    current = Object.freeze({ mode, theme, direction });
    root?.setAttribute('data-bs-theme', theme);
    root?.setAttribute('dir', direction);
    for (const subscriber of subscribers) subscriber(current);
    return current;
  }

  function setPreference(key, value) {
    const mostRecent = canPersist ? read() : null;
    preferences = { ...(mostRecent ?? preferences), [key]: value };
    try {
      storage?.setItem(storageKey, JSON.stringify(preferences));
      canPersist = Boolean(storage);
    } catch {
      canPersist = false;
    }
    return update();
  }

  function synchronize(event) {
    if (event.key !== storageKey && event.key !== null) return;
    if (event.storageArea && event.storageArea !== storage) return;
    const synchronized = read();
    if (synchronized) {
      preferences = synchronized;
      update();
    }
  }

  update();
  media?.addEventListener?.('change', update);
  events?.addEventListener?.('storage', synchronize);

  return Object.freeze({
    getState() {
      return current;
    },
    setMode(mode) {
      if (!modes.has(mode)) throw new TypeError('Modo de cor inválido.');
      return setPreference('mode', mode);
    },
    setDirection(direction) {
      if (!directions.has(direction)) throw new TypeError('Direção inválida.');
      return setPreference('direction', direction);
    },
    reset() {
      preferences = {};
      try {
        storage?.removeItem(storageKey);
        canPersist = Boolean(storage);
      } catch {
        canPersist = false;
      }
      return update();
    },
    subscribe(subscriber) {
      if (typeof subscriber !== 'function') throw new TypeError('Inscrição de aparência inválida.');
      subscribers.add(subscriber);
      return () => subscribers.delete(subscriber);
    },
    dispose() {
      media?.removeEventListener?.('change', update);
      events?.removeEventListener?.('storage', synchronize);
      subscribers.clear();
    },
  });
}
