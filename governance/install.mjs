import { lstatSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const files = /* BUNDLE */ null;
if (!files) throw new Error('Execute o instalador gerado pelo build do portal.');
const [, , mode, root, ...extra] = process.argv;
if (!['--check', '--install'].includes(mode) || !root || extra.length || !lstatSync(root).isDirectory()) {
  throw new Error('Uso: node install.mjs --check|--install DIRETORIO_DO_PROJETO');
}
const stat = path => lstatSync(path, { throwIfNoEntry: false });
const pending = [];
for (const [relative, data] of Object.entries(files)) {
  const parts = ['.agents', 'skills', ...relative.split('/')];
  const name = parts.pop();
  let dir = root;
  for (const part of parts) {
    dir = join(dir, part);
    const info = stat(dir);
    if (info && !info.isDirectory()) throw new Error('Diretório inválido: ' + dir);
  }
  const path = join(dir, name);
  const info = stat(path);
  if (!info) pending.push({ dir, path, data });
  else if (!info.isFile() || readFileSync(path, 'utf8') !== data) throw new Error('Conflito: ' + path);
}
for (const { dir, path, data } of pending) {
  console.log(path);
  if (mode === '--install') {
    mkdirSync(dir, { recursive: true });
    writeFileSync(path, data, { flag: 'wx' });
  }
}
console.log(mode === '--check' ? 'Arquivos a instalar:' : 'Arquivos instalados:', pending.length);
