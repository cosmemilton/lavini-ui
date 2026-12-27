// Confere o exemplo de uso de todos os componentes: existe, tem código para copiar e compila contra a biblioteca em dist.
// Uso: node scripts/exemplos.mjs [lote|slug...]            (rode `npm run build` antes)
//      node scripts/exemplos.mjs [lote|slug...] --fonte    (confere contra src, sem build)
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { codigoDoExemplo, funcoesDosExemplos } from '../catalogo/exemplos/codigo.ts';
import { RAIZ } from './comum.mjs';

const daFonte = process.argv.includes('--fonte'); const pedido = process.argv.slice(2).filter((item) => item !== '--fonte');
const fichas = JSON.parse(fs.readFileSync(path.join(RAIZ, 'catalogo/fichas.json'), 'utf8'));
const entradaDe = (slug) => fichas.find((ficha) => ficha.slug === slug)?.entrada;
const alvo = fichas.filter((ficha) => !pedido.length || pedido.includes(ficha.lote) || pedido.includes(ficha.slug));
// Fica dentro do projeto para o import de `lavini-ui/...` passar pelo `exports` do package.json, como em quem instala.
const pasta = path.join(RAIZ, `.exemplos-${process.pid}`);
fs.rmSync(pasta, { recursive: true, force: true }); fs.mkdirSync(pasta);

const problemas = []; let total = 0;
for (const { slug, nome } of alvo) {
  const arquivo = path.join(RAIZ, 'src/components', slug, `${slug}.demo.tsx`);
  if (!fs.existsSync(arquivo)) { problemas.push(`${nome}: sem demonstração`); continue; }
  const fonte = fs.readFileSync(arquivo, 'utf8'); const funcoes = funcoesDosExemplos(fonte);
  if (!funcoes.length) problemas.push(`${nome}: nenhum exemplo`);
  const codigos = funcoes.map((_, i) => codigoDoExemplo(fonte, i, slug, entradaDe));
  if (codigos.length && !codigos.some((codigo) => new RegExp(`\\b${nome}\\b`).test(codigo))) problemas.push(`${nome}: nenhum exemplo usa o próprio componente`);
  codigos.forEach((codigo, i) => {
    total++;
    if (!codigo) return problemas.push(`${nome}: exemplo ${i + 1} (${funcoes[i]}) sem código`);
    const interno = /from '(\.[^']*)'/.exec(codigo)?.[1]; if (interno) problemas.push(`${nome}: exemplo ${i + 1} (${funcoes[i]}) importa ${interno}, que não é público`);
    if (/data-abrir|globalThis|@catalogo/.test(codigo)) problemas.push(`${nome}: exemplo ${i + 1} (${funcoes[i]}) leva uma marca interna do catálogo`);
    fs.writeFileSync(path.join(pasta, `${slug}.${i + 1}.tsx`), `${codigo}\n`);
  });
}
const opcoes = { target: 'ES2023', module: 'ESNext', moduleResolution: 'bundler', jsx: 'react-jsx', lib: ['ES2023', 'DOM', 'DOM.Iterable'], strict: true, noEmit: true, noUnusedLocals: true, skipLibCheck: true, types: [] };
if (daFonte) {
  const existe = (slug) => fs.existsSync(path.join(RAIZ, 'src/components', slug, 'index.ts'));
  for (const entrada of ['client', 'server', 'theme', 'map']) fs.writeFileSync(path.join(pasta, `entrada-${entrada}.ts`), `${fichas.filter((f) => f.entrada === entrada && existe(f.slug)).map((f) => `export * from '../src/components/${f.slug}';`).join('\n')}\nexport {};\n`);
  opcoes.paths = { 'lavini-ui/*': ['./entrada-*.ts'] };
}
fs.writeFileSync(path.join(pasta, 'tsconfig.json'), JSON.stringify({ compilerOptions: opcoes, include: ['*.tsx'] }));
const r = spawnSync(process.execPath, [path.join(RAIZ, 'node_modules/typescript/bin/tsc'), '-p', pasta, '--pretty', 'false'], { cwd: RAIZ, encoding: 'utf8' });
const erros = `${r.stdout}${r.stderr}`.split('\n').filter((linha) => /error TS/.test(linha) && !/^(\.\.\/)?src[\\/]/.test(linha));
erros.forEach((linha) => problemas.push(linha.replace(/^.*\.exemplos-\d+[\\/]/, '').trim()));
if (!process.env.LAVINI_MANTER) fs.rmSync(pasta, { recursive: true, force: true });
problemas.forEach((problema) => console.log(`- ${problema}`));
console.log(`${alvo.length} componentes, ${total} exemplos, ${problemas.length} problema(s).`);
process.exit(problemas.length ? 1 : 0);
