import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
/** Pasta de trabalho (fotos e pedidos). Fica fora do código-fonte e pode ser apagada a qualquer momento. */
export const TRABALHO = process.env.LAVINI_TRABALHO ?? path.join(RAIZ, '.trabalho');
export const ENDERECO = process.env.LAVINI_ENDERECO ?? 'http://127.0.0.1:5199';

export function lerArgumentos(argv) {
  const slugs = []; const opcoes = {};
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) { slugs.push(argv[i]); continue; }
    const nome = argv[i].slice(2); const proximo = argv[i + 1];
    opcoes[nome] = proximo && !proximo.startsWith('--') && ['tema', 'largura', 'mural', 'saida', 'rota'].includes(nome) ? argv[++i] : true;
  }
  return { slugs, opcoes };
}
