// Gera a biblioteca em dist: entradas por ambiente, JavaScript e tipos por arquivo, um CSS único e as fontes.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { RAIZ } from './comum.mjs';

const em = (...p) => path.join(RAIZ, ...p); const ler = (p) => fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
const fichas = JSON.parse(ler(em('catalogo/fichas.json'))); const existe = (s) => fs.existsSync(em('src/components', s, 'index.ts'));
const faltam = fichas.filter((f) => !existe(f.slug)).map((f) => f.slug); if (faltam.length) console.warn(`Ainda sem componente (${faltam.length}): ${faltam.join(', ')}`);
for (const entrada of ['client', 'server', 'theme', 'map']) {
  const linhas = fichas.filter((f) => f.entrada === entrada && existe(f.slug)).map((f) => `export * from './components/${f.slug}';`);
  fs.writeFileSync(em('src', `${entrada}.ts`), `// Gerado por scripts/biblioteca.mjs.\n${linhas.join('\n')}\n`);
}
fs.rmSync(em('dist'), { recursive: true, force: true });
const r = spawnSync(process.execPath, [em('node_modules/typescript/bin/tsc'), '-p', 'tsconfig.lib.json', '--pretty', 'false'], { cwd: RAIZ, encoding: 'utf8' });
if (r.status !== 0) { console.error(`${r.stdout}${r.stderr}`.trim()); process.exit(1); }

// O Node exige a extensão nos imports relativos de ESM.
const arquivos = fs.readdirSync(em('dist'), { recursive: true }).map((f) => em('dist', String(f))).filter((f) => /\.(js|d\.ts)$/.test(f));
for (const arquivo of arquivos) {
  const texto = ler(arquivo).replace(/(from\s+|import\()(['"])(\.{1,2}\/[^'"]+|\.{1,2})\2/g, (tudo, antes, aspas, alvo) => {
    if (/\.(js|css|json)$/.test(alvo)) return tudo; const base = path.resolve(path.dirname(arquivo), alvo);
    return `${antes}${aspas}${fs.existsSync(`${base}.js`) || fs.existsSync(`${base}.d.ts`) ? `${alvo}.js` : `${alvo.replace(/\/$/, '')}/index.js`}${aspas}`;
  });
  fs.writeFileSync(arquivo, texto);
}
const css = [em('src/styles/tokens.css'), em('src/styles/base.css'), ...fs.readdirSync(em('src/components'), { recursive: true }).map(String).filter((f) => f.endsWith('.css')).sort().map((f) => em('src/components', f))];
fs.writeFileSync(em('dist/styles.css'), css.map(ler).join('\n').replaceAll("url('../fonts/", "url('./fonts/")); fs.cpSync(em('src/fonts'), em('dist/fonts'), { recursive: true });
console.log(`Biblioteca pronta: ${fichas.length - faltam.length} componentes, ${arquivos.length} arquivos, CSS com ${Math.round(fs.statSync(em('dist/styles.css')).size / 1024)} KB.`);
