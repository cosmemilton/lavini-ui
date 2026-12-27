import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { transform } from 'lightningcss';
import { defineConfig, normalizePath, type Plugin } from 'vite';

const em = (caminho: string) => normalizePath(fileURLToPath(new URL(caminho, import.meta.url)));
const COMPONENTES = em('./src/components');
const REGISTRO = em('./catalogo/registro.ts');
const FOLHAS = '/__lavini.css';

/**
 * Junta o CSS dos componentes em ordem alfabética, a mesma da biblioteca em dist.
 * Folha com erro de sintaxe fica de fora e é anunciada em `--lavini-folhas-com-erro`, sem derrubar as outras.
 *
 * Com o HMR desligado, o Vite não percebe componente novo: ao entrar ou sair arquivo, o registro é relido.
 */
function componentesSempreAtuais(): Plugin {
  const juntar = () => {
    const erros: string[] = [];
    const partes = fs.globSync('*/*.css', { cwd: COMPONENTES }).sort().map((nome) => {
      const css = fs.readFileSync(`${COMPONENTES}/${nome}`, 'utf8');
      try {
        transform({ filename: nome, code: Buffer.from(css) });
        return css;
      } catch (erro) {
        erros.push(`${normalizePath(nome)}: ${(erro as Error).message}`);
        return '';
      }
    });
    return `${partes.join('\n')}\n:root { --lavini-folhas-com-erro: ${JSON.stringify(erros.join(' | '))}; }\n`;
  };
  return {
    name: 'lavini-componentes',
    resolveId: (alvo) => (alvo === 'virtual:lavini.css' ? FOLHAS : undefined),
    load: (alvo) => (alvo === FOLHAS ? juntar() : undefined),
    configureServer({ watcher, environments }) {
      const reler = (arquivo: string, evento: 'add' | 'change' | 'unlink') => {
        const caminho = normalizePath(arquivo);
        if (!caminho.startsWith(COMPONENTES)) return;
        const grafo = environments.client.moduleGraph;
        const alvos = caminho.endsWith('.css') ? [grafo.getModuleById(FOLHAS)] : caminho.endsWith('.demo.tsx') && evento !== 'change' ? [...(grafo.getModulesByFile(REGISTRO) ?? [])] : [];
        alvos.forEach((modulo) => modulo && grafo.invalidateModule(modulo));
      };
      for (const evento of ['add', 'change', 'unlink'] as const) watcher.on(evento, (arquivo) => reler(arquivo, evento));
    },
  };
}

// Catálogo local. O HMR fica desligado porque vários componentes são editados em paralelo;
// recarregar a página sempre traz a versão atual.
export default defineConfig({
  base: './',
  plugins: [react(), componentesSempreAtuais()],
  resolve: { alias: { '@catalogo': em('./catalogo') } },
  server: { host: '127.0.0.1', port: 5199, strictPort: true, hmr: false },
  build: { outDir: 'dist-catalogo', chunkSizeWarningLimit: 900 },
});
