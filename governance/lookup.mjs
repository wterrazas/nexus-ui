import { readFileSync } from 'node:fs';

const read = name => JSON.parse(readFileSync(new URL('./references/' + name + '.json', import.meta.url)));
const manifest = read('manifest');
const catalog = read('catalog');
if (manifest.schemaVersion !== 1 || catalog.schemaVersion !== 1 || catalog.libraryVersion !== manifest.libraryVersion) {
  throw new Error('Contratos incompatíveis.');
}
const [, , id, reference, variant] = process.argv;
if (id === '--verify') {
  if (!reference) throw new Error('Indique o package.json do pacote Nexus UI instalado.');
  const pkg = JSON.parse(readFileSync(reference, 'utf8'));
  if (pkg.name !== 'nexus-ui' || pkg.version !== manifest.libraryVersion) {
    throw new Error('Biblioteca incompatível com o manifesto.');
  }
  console.log(pkg.name, pkg.version);
  process.exit(0);
}
const family = catalog.components.find(item => item.id === id);
const example = family?.examples.find(item => item.id === reference);
if (!family || (reference && !example) || (variant && !example?.variants.some(item => item.id === variant))) {
  console.error('Família, exemplo ou variante ausente do contrato.');
  process.exitCode = 1;
} else {
  console.log(JSON.stringify(example ?? family, null, 2));
}
