const entryTypes = new Set(['group', 'page', 'shortcut']);
const routePattern = /^\/catalogo\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/;
const empty = Object.freeze([]);

function searchable(text) {
  return text.normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLocaleLowerCase('pt-BR')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function normalizeRoute(path) {
  if (typeof path !== 'string' || !path.startsWith('/catalogo/')) return null;
  const clean = path.split(/[?#]/, 1)[0].replace(/\/$/, '');
  return routePattern.test(clean) ? clean : null;
}

/**
 * Index a version 1 navigation manifest. The index has no DOM or network dependency.
 * IDs are stable within the supplied manifest and URLs resolve to canonical pages.
 */
export function createCatalog(manifest) {
  if (manifest?.version !== 1 || !Array.isArray(manifest.entries)) {
    throw new TypeError('Manifesto de navegação incompatível.');
  }

  const byId = new Map();
  const byRoute = new Map();
  const byParent = new Map();
  const shortcutsByRoute = new Map();
  for (const raw of manifest.entries) {
    if (!raw || typeof raw.id !== 'string' || !raw.id.trim() ||
        typeof raw.label !== 'string' || !raw.label.trim() ||
        !entryTypes.has(raw.type) || byId.has(raw.id)) {
      throw new TypeError('Entrada de navegação inválida ou duplicada: ' + raw?.id);
    }
    if ((raw.type === 'group' && raw.route !== undefined) ||
        (raw.type !== 'group' && (typeof raw.route !== 'string' || !routePattern.test(raw.route)))) {
      throw new TypeError('Caminho de catálogo inválido: ' + raw.id);
    }
    if (raw.source !== undefined && typeof raw.source !== 'string') {
      throw new TypeError('Referência de origem inválida: ' + raw.id);
    }
    if (raw.keywords !== undefined && (!Array.isArray(raw.keywords) ||
        raw.keywords.some(keyword => typeof keyword !== 'string' || !keyword.trim()))) {
      throw new TypeError('Palavras-chave inválidas: ' + raw.id);
    }
    const entry = Object.freeze({
      id: raw.id, label: raw.label, type: raw.type,
      parent: raw.parent ?? null, route: raw.route ?? null,
      source: raw.source ?? null, keywords: Object.freeze([...(raw.keywords ?? [])]),
    });
    byId.set(entry.id, entry);
    if (!byParent.has(entry.parent)) byParent.set(entry.parent, []);
    byParent.get(entry.parent).push(entry);
    if (entry.type === 'page') {
      if (byRoute.has(entry.route)) throw new TypeError('Página canônica duplicada: ' + entry.route);
      byRoute.set(entry.route, entry);
    }
    if (entry.type === 'shortcut') {
      if (!shortcutsByRoute.has(entry.route)) shortcutsByRoute.set(entry.route, []);
      shortcutsByRoute.get(entry.route).push(entry);
    }
  }

  const trails = new Map();
  for (const entry of byId.values()) {
    if (entry.type === 'shortcut' && !byRoute.has(entry.route)) {
      throw new TypeError('Atalho sem página canônica: ' + entry.id);
    }
    const trail = [entry];
    const visited = new Set([entry.id]);
    let parentId = entry.parent;
    while (parentId !== null) {
      const parent = byId.get(parentId);
      if (parent?.type !== 'group' || visited.has(parentId)) {
        throw new TypeError('Hierarquia inválida: ' + entry.id);
      }
      trail.unshift(parent);
      visited.add(parentId);
      parentId = parent.parent;
    }
    trails.set(entry.id, Object.freeze(trail));
  }

  for (const entries of byParent.values()) Object.freeze(entries);
  const index = [...byRoute.values()].map(entry => {
    const label = searchable(entry.label);
    const shortcuts = shortcutsByRoute.get(entry.route) ?? [];
    const keywords = [...entry.keywords, ...shortcuts.flatMap(node => [node.label, ...node.keywords])]
      .map(searchable);
    const path = trails.get(entry.id).map(node => node.label).join(' ');
    const text = searchable([entry.id, entry.source, path, ...keywords].filter(Boolean).join(' '));
    return { entry, label, keywords, text };
  });

  return Object.freeze({
    version: manifest.version,
    status: manifest.status ?? null,
    get(id) {
      return byId.get(id) ?? null;
    },
    resolve(path) {
      return byRoute.get(normalizeRoute(path)) ?? null;
    },
    children(parentId = null) {
      return byParent.get(parentId) ?? empty;
    },
    breadcrumbs(id) {
      return trails.get(id) ?? empty;
    },
    search(query, { limit = 12 } = {}) {
      if (typeof query !== 'string') throw new TypeError('A busca espera um texto.');
      if (!Number.isInteger(limit) || limit < 0) throw new RangeError('Limite de resultados inválido.');
      const normalized = searchable(query);
      if (!normalized || !limit) return empty;
      const terms = normalized.split(' ');
      return Object.freeze(index
        .filter(({ text }) => terms.every(term => text.includes(term)))
        .map(({ entry, label, keywords }, position) => {
          let score = 1;
          if (label === normalized) score = 5;
          else if (keywords.includes(normalized)) score = 4;
          else if (label.startsWith(normalized)) score = 3;
          else if (terms.every(term => label.includes(term))) score = 2;
          return { entry, position, score };
        })
        .sort((left, right) => right.score - left.score || left.position - right.position)
        .slice(0, limit)
        .map(({ entry }) => entry));
    },
  });
}

/** Build the reference example index used by catalogue pages. */
export function createExampleIndex(catalog, manifest) {
  if (manifest?.version !== 1 || !Array.isArray(manifest.examples)) {
    throw new TypeError('Manifesto de exemplos incompatível.');
  }

  const byReference = new Map();
  const byRoute = new Map();
  for (const example of manifest.examples) {
    const source = catalog.resolve(example?.plannedRoute);
    if (!source || source.route !== example.plannedRoute || source.source !== example.source ||
        typeof example.reference !== 'string' || !example.reference.startsWith(source.source + '/') ||
        typeof example.label !== 'string' || !example.label.trim() ||
        !Array.isArray(example.variants) || !example.variants.length ||
        (example.observedStates !== undefined && (!Array.isArray(example.observedStates) ||
          example.observedStates.some(state => typeof state !== 'string'))) ||
        byReference.has(example.reference)) {
      throw new TypeError('Exemplo incompatível com a página do catálogo: ' + example?.reference);
    }

    const variantIds = new Set();
    const variants = example.variants.map(variant => {
      if (!/^[a-z0-9-]+$/.test(variant?.id ?? '') || typeof variant?.label !== 'string' || !variant.label.trim() || variantIds.has(variant.id)) {
        throw new TypeError('Variante inválida ou duplicada: ' + example.reference);
      }
      variantIds.add(variant.id);
      return Object.freeze({ id: variant.id, label: variant.label });
    });
    const implementation = typeof example.implementation === 'string' &&
      example.implementation.startsWith(source.route + '#exemplo-') &&
      /^[a-z0-9-]+$/.test(example.implementation.split('#')[1]) ? example.implementation : null;
    const item = Object.freeze({
      reference: example.reference, label: example.label, route: source.route,
      ...(implementation ? { implementation } : {}),
      variants: Object.freeze(variants),
      observedStates: Object.freeze([...(example.observedStates ?? [])]),
    });

    byReference.set(item.reference, item);
    if (!byRoute.has(item.route)) byRoute.set(item.route, []);
    byRoute.get(item.route).push(item);
  }

  for (const entries of byRoute.values()) Object.freeze(entries);
  return Object.freeze({
    get(reference) {
      return byReference.get(reference) ?? null;
    },
    forRoute(path) {
      return byRoute.get(normalizeRoute(path)) ?? empty;
    },
  });
}
