// Mostra as fichas de um lote. Uso: node scripts/lote.mjs <lote|slug...>
import fs from 'node:fs';
const pedido = process.argv.slice(2);
for (const f of JSON.parse(fs.readFileSync('docs/fichas.json', 'utf8')).filter((x) => pedido.includes(x.lote) || pedido.includes(x.slug))) {
  console.log(`\n## ${f.nome} (${f.slug}) · /${f.entrada} · ${f.categoria}\nServe para: ${f.detalhe ?? f.proposito}\nDESENHO: ${f.ideia}`);
  if (f.regras) console.log(`Regras:\n${f.regras.map((r) => `- ${r}`).join('\n')}`);
  if (f.capacidades) console.log(`Capacidades (referência de escopo, não de nome): ${f.capacidades.map((c) => `${c.nome}${c.campos ? `{${c.campos.join(',')}}` : `: ${c.tipo.slice(0, 70)}`}`).join('; ')}`);
}
