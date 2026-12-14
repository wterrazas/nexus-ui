import contracts from '../../packages/contracts.json' with { type: 'json' };

// Each rule has equal weight within its category. Every planned instance counts.
export const version = contracts.libraryVersion;
export const categories = {
  componentes: [20, 'core', 'markup'],
  cores: [15, 'tokens', 'surface'],
  layout: [15, 'visual', 'radius'],
  tipografia: [10, 'font'],
  espaco: [10, 'padding'],
  interacoes: [10, 'keyboard', 'filter', 'form', 'dialog'],
  responsividade: [8, 'overflow'],
  acessibilidade: [7, 'axe', 'manual'],
  temas: [5, 'theme', 'direction'],
};
export const checks = {
  core: ['Pacote oficial e versão compatível', 'Reinstale a distribuição oficial ou refaça o build com as dependências fixadas.'],
  markup: ['Componente montado e visível', 'Verifique o seletor e a montagem do componente.'],
  tokens: ['Tokens oficiais de texto e superfície', 'Carregue tokens.css após Bootstrap e remova sobrescritas.'],
  surface: ['Cores do cartão iguais aos tokens', 'Aplique var(--surface) e var(--text) ao cartão.'],
  visual: ['Diferença visual dentro do orçamento', 'Compare a região com a referência aprovada da versão.'],
  radius: ['Raio do cartão de 22 px', 'Use var(--nexus-card-radius).'],
  font: ['Urbanist Variable carregada no corpo', 'Carregue a fonte oficial e aplique a família no body.'],
  padding: ['Espaçamento interno de 20 px', 'Aplique 1.25rem nos quatro lados do cartão.'],
  keyboard: ['Troca de aba com teclado e foco na tabela', 'Confira setas, direção, aria-selected e controle do foco.'],
  filter: ['Atualização do total do filtro', 'Conecte a seleção ao estado anunciado.'],
  form: ['Erro com foco e recuperação do formulário', 'Foque o resumo e limpe o erro após uma entrada válida.'],
  dialog: ['Abertura, Escape e restauração do foco', 'Confira o diálogo modal e seu disparador.'],
  overflow: ['Documento sem rolagem horizontal', 'Ajuste larguras e quebra de conteúdo.'],
  axe: ['Nenhuma violação WCAG A ou AA', 'Corrija os critérios axe indicados e repita a auditoria.'],
  manual: ['Revisão manual registrada para o escopo', 'Registre uma revisão humana válida para a versão e os cenários.'],
  theme: ['Tema solicitado aplicado', 'Sincronize data-bs-theme com a preferência.'],
  direction: ['Direção solicitada aplicada', 'Sincronize dir e a folha LTR ou RTL.'],
};
export const critical = new Set(['core', 'theme', 'tokens', 'keyboard', 'form', 'dialog', 'manual']);


function classify(n) {
  return n >= 98 ? 'excelente' : n >= 95 ? 'alta aderência' : n >= 90 ? 'necessita ajustes'
    : n >= 80 ? 'aderência parcial' : n >= 60 ? 'baixa aderência' : 'não conforme';
}

export function summarize(rows, minimum = 95) {
  const scores = {};
  const missing = [];
  let numerator = 0n;
  let denominator = 1n;
  for (const [name, [weight, ...ids]] of Object.entries(categories)) {
    const rules = {};
    let score = 0;
    for (const id of ids) {
      const instances = rows.filter(row => row.id === id);
      const passed = instances.filter(r => r.status === 'ok').length;
      const total = instances.length;
      if (!total || instances.some(r => r.status === 'pendente')) missing.push(id);
      rules[id] = { passed, total, weight: 1 / ids.length };
      score += passed / (total || 1) / ids.length;
      // Compare the exact rational value before formatting percentages.
      const factor = BigInt((total || 1) * ids.length);
      numerator = numerator * factor + BigInt(weight * passed) * denominator;
      denominator *= factor;
    }
    scores[name] = { weight, percent: score * 100, rules };
  }
  const percent = Number(numerator) / Number(denominator);
  const threshold = Math.max(95, minimum);
  const complete = rows.filter(row => row.status !== 'pendente').length;
  const criticalFailures = rows.filter(row => row.status === 'falha' && row.critical).length;
  const approved = !criticalFailures && numerator >= BigInt(threshold) * denominator;
  const code = missing.length ? 2 : approved ? 0 : 1;
  return {
    code, status: ['aprovado', 'reprovado', 'inconclusivo'][code],
    percent, classification: classify(percent), threshold, requestedMinimum: minimum, criticalFailures,
    numerator: String(numerator), denominator: String(denominator), scores,
    coverage: { complete, planned: rows.length, missing },
  };
}
