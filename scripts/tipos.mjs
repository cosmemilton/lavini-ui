// Checa os tipos do projeto e mostra só os erros das pastas pedidas. Uso: node scripts/tipos.mjs <slug...>
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { RAIZ } from './comum.mjs';

const slugs = process.argv.slice(2);
const r = spawnSync(process.execPath, [path.join(RAIZ, 'node_modules/typescript/bin/tsc'), '--noEmit', '--pretty', 'false', '-p', 'tsconfig.json'], { cwd: RAIZ, encoding: 'utf8' });
const linhas = `${r.stdout}${r.stderr}`.split(/\r?\n/).filter(Boolean);
const minhas = slugs.length ? linhas.filter((l) => slugs.some((s) => l.replaceAll('\\', '/').includes(`src/components/${s}/`)) || /^(src\/internal|catalogo)\//.test(l.replaceAll('\\', '/'))) : linhas;
console.log(minhas.length ? minhas.slice(0, 60).join('\n') : 'Tipos corretos.'); process.exit(minhas.length ? 1 : 0);
