// Audita componentes nos dois temas e no celular. Uso: node scripts/verificar.mjs [lote|slug...]  (sem nada, todos)
import fs from 'node:fs';
import { abrirNavegador, fotografar, resumir } from './camera.mjs';
import { RAIZ } from './comum.mjs';

const pedido = process.argv.slice(2); const fichas = JSON.parse(fs.readFileSync(`${RAIZ}/catalogo/fichas.json`, 'utf8')).filter((f) => !pedido.length || pedido.includes(f.lote) || pedido.includes(f.slug));
const falta = fichas.filter((f) => !fs.existsSync(`${RAIZ}/src/components/${f.slug}/${f.slug}.demo.tsx`)); const fila = fichas.filter((f) => !falta.includes(f)).flatMap((f) => [['dia', 1200], ['noite', 1200], ['dia', 390]].map(([tema, largura]) => ({ slug: f.slug, tema, largura })));
const total = fila.length; const navegador = await abrirNavegador(); let ruins = 0;
await Promise.all(Array.from({ length: 3 }, async () => { while (fila.length) { const r = await fotografar(navegador, fila.shift()); const p = resumir(r); if (p.length) { ruins++; console.log(`${r.slug} · ${r.tema} · ${r.largura}px\n${p.map((x) => `  - ${x}`).join('\n')}`); } } }));
await navegador.close(); if (falta.length) console.log(`Sem componente: ${falta.map((f) => f.slug).join(', ')}`);
console.log(`${total - ruins} de ${total} páginas limpas, ${fichas.length - falta.length} componentes.`); process.exit(ruins || falta.length ? 1 : 0);
