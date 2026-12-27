// Serviço de fotos: observa TRABALHO/pedidos e responde em TRABALHO/respostas. Mantém um só Chrome aberto.
import fs from 'node:fs';
import path from 'node:path';
import { abrirNavegador, fotografar, fotografarMural, fotografarRota, resumir } from './camera.mjs';
import { TRABALHO } from './comum.mjs';

const pedidos = path.join(TRABALHO, 'pedidos'); const respostas = path.join(TRABALHO, 'respostas');
for (const p of [pedidos, respostas]) fs.mkdirSync(p, { recursive: true });
let navegador = await abrirNavegador(); let ativos = 0; const fila = []; const LIMITE = 3;

async function atender(nome) {
  const arquivo = path.join(pedidos, nome); let pedido;
  try { pedido = JSON.parse(fs.readFileSync(arquivo, 'utf8')); } catch { return; }
  fs.rmSync(arquivo, { force: true });
  const itens = pedido.mural ? [pedido] : pedido.rota ? pedido.temas.flatMap((tema) => pedido.larguras.map((largura) => ({ rota: pedido.rota, tema, largura }))) : pedido.slugs.flatMap((slug) => pedido.temas.flatMap((tema) => pedido.larguras.map((largura) => ({ ...pedido, slug, tema, largura }))));
  const saida = new Array(itens.length); let falta = itens.length;
  itens.forEach((item, i) => fila.push(async () => {
    try { if (!navegador.isConnected()) navegador = await abrirNavegador(); const r = item.mural ? await fotografarMural(navegador, item) : item.rota ? await fotografarRota(navegador, item) : await fotografar(navegador, item); saida[i] = item.mural ? r : { ...r, problemas: resumir(r) }; }
    catch (e) { saida[i] = { slug: item.slug, problemas: [`FALHA ${e.message.split('\n')[0]}`] }; }
    if (--falta === 0) { const destino = path.join(respostas, nome); fs.writeFileSync(`${destino}.parcial`, JSON.stringify(saida)); fs.renameSync(`${destino}.parcial`, destino); }
  }));
}
function girar() { while (ativos < LIMITE && fila.length) { ativos++; fila.shift()().finally(() => { ativos--; girar(); }); } }
const recusar = (nome, e) => fs.writeFileSync(path.join(respostas, nome), JSON.stringify([{ slug: 'pedido', problemas: [`FALHA pedido inválido: ${e.message.split('\n')[0]}`] }]));
setInterval(() => { for (const n of fs.readdirSync(pedidos).filter((f) => f.endsWith('.json'))) atender(n).catch((e) => recusar(n, e)); girar(); }, 250);
console.log(`Estúdio no ar. Trabalho em ${TRABALHO}`);
