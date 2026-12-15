// Rebuilds components/<name>/component.js (a classic script, so index.html works from file://)
// from components/<name>/src/index.js. Usage: npm install && npm run build [-- <name> ...]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pascal = (s) => s.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('');
const wanted = process.argv.slice(2);
const names = wanted.length ? wanted : fs.readdirSync(path.join(root, 'components')).filter((n) => fs.existsSync(path.join(root, 'components', n, 'src', 'index.js')));
for (const name of names) {
  const dir = path.join(root, 'components', name);
  const result = await esbuild.build({
    entryPoints: [`components/${name}/src/index.js`],
    absWorkingDir: root,
    bundle: true,
    format: 'iife',
    globalName: pascal(name),
    write: false,
    legalComments: 'none',
    charset: 'utf8',
    target: 'es2022',
    // import.meta.url is not available in classic scripts: use the script's own address instead.
    banner: { js: 'var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;' },
    define: { 'import.meta.url': '__vtScriptUrl' }
  });
  const header = `/*! ${name} · MIT License · part of Vitrine open components · https://buildvitrine.com */\n`;
  fs.writeFileSync(path.join(dir, 'component.js'), header + result.outputFiles[0].text);
  console.log('built', name);
}
