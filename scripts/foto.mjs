// Pede fotos ao estúdio e espera. Uso: node scripts/foto.mjs <slug...> [--tema dia|noite|ambos] [--largura 1200|390|ambas] [--so-miniatura] [--mural lote] [--rota "#/c/button"]
import fs from 'node:fs';
import path from 'node:path';
import { lerArgumentos, TRABALHO } from './comum.mjs';

const { slugs, opcoes } = lerArgumentos(process.argv.slice(2));
if (!slugs.length && !opcoes.mural && !opcoes.rota) { console.error('Informe ao menos um componente.'); process.exit(1); }
const nome = `${Date.now()}-${process.pid}.json`; const pasta = path.join(TRABALHO, 'pedidos'); fs.mkdirSync(pasta, { recursive: true });
const temas = opcoes.tema === 'ambos' ? ['dia', 'noite'] : [opcoes.tema ?? 'dia']; const padrao = opcoes.rota ? 1440 : 1200; const larguras = opcoes.largura === 'ambas' ? [padrao, 390] : [Number(opcoes.largura ?? padrao)];
const pedido = opcoes.mural ? { mural: opcoes.mural, tema: temas[0] } : opcoes.rota ? { rota: opcoes.rota, temas, larguras } : { slugs, temas, larguras, soMiniatura: Boolean(opcoes['so-miniatura']) };
fs.writeFileSync(path.join(pasta, `${nome}.tmp`), JSON.stringify(pedido)); fs.renameSync(path.join(pasta, `${nome}.tmp`), path.join(pasta, nome));
const resposta = path.join(TRABALHO, 'respostas', nome); const limite = Date.now() + 240000;
while (!fs.existsSync(resposta)) { if (Date.now() > limite) { console.error('O estúdio não respondeu em 4 minutos.'); process.exit(2); } await new Promise((r) => setTimeout(r, 200)); }
const lista = JSON.parse(fs.readFileSync(resposta, 'utf8')); fs.rmSync(resposta, { force: true }); let ruins = 0;
for (const r of lista) {
  if (!r.problemas) { console.log(r.foto); continue; }
  ruins += r.problemas.length; console.log(`\n${r.slug} · ${r.tema} · ${r.largura}px ${r.problemas.length ? `(${r.problemas.length} para corrigir)` : '(limpo)'}\n  ${r.foto}`);
  r.abertos?.forEach((a) => a.foto && console.log(`  ${a.foto}`)); r.problemas.forEach((p) => console.log(`  - ${p}`));
}
console.log(ruins ? `\n${ruins} ponto(s) para corrigir.` : '\nAuditoria limpa.');
