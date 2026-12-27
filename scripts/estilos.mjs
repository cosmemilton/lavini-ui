import fs from 'node:fs';
import path from 'node:path';
import { transform } from 'lightningcss';
import { RAIZ } from './comum.mjs';

export function montarEstilos() {
  const raiz = path.join(RAIZ, 'src');
  const componentes = path.join(raiz, 'components');
  const arquivos = [path.join(raiz, 'styles', 'tokens.css'), path.join(raiz, 'styles', 'base.css'),
    ...fs.readdirSync(componentes, { recursive: true }).map(String).filter(nome => nome.endsWith('.css')).sort().map(nome => path.join(componentes, nome))];
  const erros = [];
  const folhas = arquivos.map(arquivo => {
    const css = fs.readFileSync(arquivo, 'utf8').replace(/\r\n/g, '\n');
    try { transform({ filename: arquivo, code: Buffer.from(css) }); return css; }
    catch (error) { erros.push(path.relative(RAIZ, arquivo) + ': ' + error.message); return ''; }
  });
  return { css: folhas.join('\n'), erros };
}
