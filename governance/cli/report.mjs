import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
export async function publish(report, out) {
  const json = JSON.stringify(report, null, 2) + '\n';
  if (!out) return process.stdout.write(json);
  const { coverage, scores, percent, status, criticalFailures, threshold } = report;
  const lines = [
    '# Nexus UI ' + report.version + ' · ' + status,
    '', 'Nota ' + percent + '% · ' + report.classification + ' · mínimo ' + threshold + '%',
    'Cobertura ' + coverage.complete + '/' + coverage.planned + ' · falhas críticas ' + criticalFailures,
    'Perfil ' + report.profile + ' · ' + report.stack + ' · ' + report.mode,
    'Identificador da revisão ' + report.fingerprint,
    'Cálculo exato ' + report.numerator + ' / ' + report.denominator,
    ...Object.entries(report.source).map(([name, seen]) => '- ' + name + (seen ? ' · detectado' : ' · ausente na fonte')),
    ...report.errors.map(message => '- ' + message),
    'Pendências ' + (coverage.missing.join(', ') || 'nenhuma'), '',
    '## Categorias', '',
    ...Object.entries(scores).map(([key, value]) => '- ' + key + ' · peso ' + value.weight + '% · nota ' + value.percent + '%'),
    '', '## Evidências', '',
    ...report.rows.map(row => '- ' + [row.context, row.id, row.status, row.critical ? 'crítica' : 'regular',
      row.selector, row.expected, row.observed, row.status === 'ok' ? '' : row.fix].filter(Boolean).join(' · ')),
  ];
  const html = '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Auditoria Nexus UI</title><style>body{font:1rem/1.6 system-ui;max-width:70rem;margin:auto;padding:1rem;overflow-wrap:anywhere}p{padding:.7rem;border-inline-start:4px solid #537686;background:#eef1f5;color:#11131a}.issue{border-color:#a32a21}</style><main>' +
    lines.filter(Boolean).map(line => line.startsWith('# ') ? '<h1>' + escape(line.slice(2)) + '</h1>'
      : line.startsWith('## ') ? '<h2>' + escape(line.slice(3)) + '</h2>'
      : '<p class="' + (/· (falha|pendente) ·/.test(line) ? 'issue' : '') + '">' + escape(line.replace(/^- /, '')) + '</p>').join('') +
    '</main></html>\n';
  await mkdir(out, { recursive: true });
  for (const [ext, content] of [['json', json], ['md', lines.join('\n') + '\n'], ['html', html]]) {
    await writeFile(join(out, 'audit.' + ext), content, { flag: 'wx', mode: 0o600 });
  }
  console.log(status, percent + '%', coverage.complete + '/' + coverage.planned);
}
