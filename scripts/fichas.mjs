// Junta a proposta funcional do catálogo de referência com a ideia de desenho e gera docs/fichas.json e docs/LISTA.md.
import fs from 'node:fs';
const proposta = JSON.parse(fs.readFileSync(process.argv[2] ?? 'docs/proposta.json', 'utf8'));
const ideias = Object.fromEntries(fs.readFileSync('docs/ideias.txt', 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#')).map((l) => { const [slug, lote, ...i] = l.split('|').map((s) => s.trim()); return [slug, { lote, ideia: i.join('|') }]; }));
const nomes = { 'LAYOUT & CHROME': 'Layout & chrome', 'AÇÕES & NAVEGAÇÃO': 'Ações & navegação', 'FORMULÁRIOS': 'Formulários', 'FEEDBACK & OVERLAYS': 'Feedback & overlays', 'DADOS & VISUALIZAÇÃO': 'Dados & visualização', TEMA: 'Tema' };
const falta = proposta.filter((p) => !ideias[p.slug]).map((p) => p.slug); const sobra = Object.keys(ideias).filter((s) => !proposta.some((p) => p.slug === s));
if (falta.length || sobra.length) { console.error('Sem ideia:', falta, '| Ideia sem componente:', sobra); process.exit(1); }
const fichas = proposta.map((p, i) => ({ n: i + 1, slug: p.slug, nome: p.nome, categoria: nomes[p.categoria], entrada: p.entrada.slice(1), lote: ideias[p.slug].lote, proposito: p.proposito, detalhe: p.detalhe, regras: p.regras, ideia: ideias[p.slug].ideia, capacidades: p.capacidades }));
fs.writeFileSync('docs/fichas.json', JSON.stringify(fichas, null, 1) + '\n');
fs.writeFileSync('catalogo/fichas.json', JSON.stringify(fichas.map(({ n, slug, nome, categoria, entrada, lote, proposito, ideia }) => ({ n, slug, nome, categoria, entrada, lote, proposito, ideia })), null, 1) + '\n');
const cats = [...new Set(Object.values(nomes))];
fs.writeFileSync('docs/LISTA.md', `# Os ${fichas.length} componentes\n\nA proposta vem do catálogo de referência. O desenho é novo, a partir do visual do blog.\n${cats.map((c) => { const l = fichas.filter((f) => f.categoria === c); return `\n## ${c} (${l.length})\n\n| Nº | Componente | Entrada | Para que serve | Como foi redesenhado |\n|---:|---|---|---|---|\n${l.map((f) => `| ${f.n} | **${f.nome}** | \`/${f.entrada}\` | ${f.proposito} | ${f.ideia} |`).join('\n')}\n`; }).join('')}`);
const lotes = {}; fichas.forEach((f) => (lotes[f.lote] = (lotes[f.lote] ?? 0) + 1)); console.log(fichas.length, 'fichas', lotes);
