import { build, transform } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import assert from 'node:assert/strict';
import pkg from '../package.json' with { type: 'json' };

const out = resolve('artifacts', pkg.version);
const temp = await mkdtemp(join(tmpdir(), 'nexus-release-'));
const archive = pkg.name + '-' + pkg.version;
const npm = (cwd, ...args) => execFileSync('npm', [...args, '--no-audit', '--no-fund'], { cwd, stdio: 'inherit' });
const digest = data => createHash('sha256').update(data).digest('hex');
const copy = (src, dest) => cp(src, dest, { recursive: true });

async function pack(dir) {
  const web = join(dir, 'html');
  const assets = join(web, 'assets');
  await copy('consumers/html', web);
  await mkdir(assets);
  npm('.', 'pack', '--silent', '--pack-destination', dir);
  const styles = [];
  const scripts = [];
  for (const [name, path] of Object.entries(pkg.exports)) {
    const target = join(web, 'modules', name.slice(2));
    if (path.endsWith('.js')) {
      await copy(path, target + '.js');
      scripts.push('export * from "' + path + '";');
    } else {
      await copy(path, target);
      if (path.endsWith('.css')) styles.push(await readFile(path, 'utf8'));
    }
  }
  const css = styles.join('\n');
  await writeFile(join(assets, 'nexus.css'), css);
  await writeFile(join(assets, 'nexus.min.css'), (await transform(css, { loader: 'css', minify: true })).code);
  for (const minify of [false, true]) {
    await build({ stdin: { contents: scripts.join('\n'), resolveDir: process.cwd() },
      bundle: true, format: 'iife', globalName: 'NexusUI', minify, target: 'es2022',
      outfile: join(assets, minify ? 'nexus.min.js' : 'nexus.js') });
  }
  for (const suffix of ['', '.rtl']) {
    const name = 'bootstrap' + suffix + '.min.css';
    const style = await readFile('node_modules/bootstrap/dist/css/' + name, 'utf8');
    await writeFile(join(assets, name), style.replace(/\/\*# sourceMappingURL=.*?\*\//g, ''));
  }
  const font = 'node_modules/@fontsource-variable/urbanist/';
  await copy(font + 'files', join(assets, 'files'));
  await copy(font + 'index.css', join(assets, 'urbanist.css'));
  await copy(font + 'LICENSE', join(web, 'LICENSE-Urbanist'));
  await copy('node_modules/bootstrap/LICENSE', join(web, 'LICENSE-Bootstrap'));
  await copy('CHANGELOG.md', join(web, 'CHANGELOG.md'));
  await copy('release/README.md', join(web, 'README.md'));
  await writeFile(join(web, 'version.json'), JSON.stringify({ name: pkg.name, version: pkg.version, dependencies: pkg.dependencies }, null, 2));
  const tar = execFileSync('tar', ['--sort=name', '--mtime=@0', '--owner=0', '--group=0', '--numeric-owner',
    '--mode=u=rwX,go=rX', '--format=gnu', '-cf', '-', 'html'], { cwd: dir, maxBuffer: 32 * 1024 * 1024 });
  await writeFile(join(dir, archive + '-local.tgz'), gzipSync(tar, { level: 9 }));
}

async function angular() {
  const project = join(temp, 'project');
  await copy('consumers/angular', project);
  npm(project, 'ci', '--ignore-scripts');
  npm(project, 'install', '--ignore-scripts', '--no-save', '--prefer-offline', join(out, archive + '.tgz'));
  const modules = join(project, 'node_modules');
  const installed = join(modules, pkg.name);
  const manifest = JSON.parse(await readFile(join(installed, 'package.json'), 'utf8'));
  assert.equal(manifest.version, pkg.version);
  for (const path of Object.values(pkg.exports)) {
    assert.deepEqual(await readFile(join(installed, path)), await readFile(path));
  }
  const app = join(out, 'angular');
  await mkdir(join(app, 'assets'), { recursive: true });
  const html = await readFile('consumers/html/index.html', 'utf8');
  const template = html.match(/<main[\s\S]*?<\/main>/)[0]
    .replace('id="theme"', '(click)="theme()"').replace('id="direction"', '(click)="direction()"');
  await writeFile(join(project, 'template.html'), template);
  await writeFile(join(app, 'index.html'), html.replace(/<main[\s\S]*?<\/main>/, '<nexus-billing></nexus-billing>')
    .replace('<script defer src="assets/nexus.min.js"></script>', ''));
  await copy('consumers/html/consumer.css', join(app, 'consumer.css'));
  await copy(join(modules, '@fontsource-variable/urbanist/files'), join(app, 'assets/files'));
  await copy(join(modules, '@fontsource-variable/urbanist/index.css'), join(app, 'assets/urbanist.css'));
  for (const name of ['bootstrap.min.css', 'bootstrap.rtl.min.css']) {
    await copy(join(modules, 'bootstrap/dist/css', name), join(app, 'assets', name));
  }
  await build({ absWorkingDir: project, entryPoints: ['main.js'], bundle: true, minify: true, target: 'es2022',
    loader: { '.html': 'text' }, define: { ngDevMode: 'false' }, outfile: join(app, 'main.js') });
  await build({ absWorkingDir: project, stdin: { contents: '@import "nexus-ui/tokens.css"; @import "nexus-ui/feedback.css";',
    loader: 'css', resolveDir: project }, bundle: true, minify: true, outfile: join(app, 'assets/nexus.min.css') });
}

try {
  const first = join(temp, 'first');
  const second = join(temp, 'second');
  await pack(first);
  await pack(second);
  const sums = [];
  for (const filename of [archive + '.tgz', archive + '-local.tgz']) {
    const hash = digest(await readFile(join(first, filename)));
    assert.equal(hash, digest(await readFile(join(second, filename))), 'Build não reproduzível: ' + filename);
    sums.push(hash + '  ' + filename);
  }
  await mkdir(out, { recursive: true });
  await copy(first, out);
  await writeFile(join(out, 'SHA256SUMS'), sums.join('\n') + '\n');
  await angular();
  console.log(sums.join('\n'));
} finally {
  await rm(temp, { recursive: true, force: true });
}
