import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { montarEstilos } from './scripts/estilos.mjs';
import { defineConfig, normalizePath, type Plugin } from 'vite';

const em = (caminho: string) => normalizePath(fileURLToPath(new URL(caminho, import.meta.url)));
const COMPONENTES = em('./src/components');
const REGISTRO = em('./catalogo/registro.ts');
const FOLHAS = em('./src/styles/__lavini.css');

/**
 * Junta o CSS dos componentes em ordem alfabética, a mesma da biblioteca em dist.
 * Folha com erro de sintaxe fica de fora e é anunciada em `--lavini-folhas-com-erro`, sem derrubar as outras.
 *
 * Com o HMR desligado, o Vite não percebe componente novo: ao entrar ou sair arquivo, o registro é relido.
 */
function componentesSempreAtuais(): Plugin {
  const juntar = () => {
    const { css, erros } = montarEstilos();
    return css + '\n:root { --lavini-folhas-com-erro: ' + JSON.stringify(erros.join(' | ')) + '; }\n';
  };
  return {
    name: 'lavini-componentes',
    enforce: 'pre',
    resolveId: (alvo) => (alvo === 'lavini-ui/styles.css' ? FOLHAS : undefined),
    load: (alvo) => (alvo === FOLHAS ? juntar() : undefined),
    configureServer({ watcher, environments }) {
      const reler = (arquivo: string, evento: 'add' | 'change' | 'unlink') => {
        const caminho = normalizePath(arquivo);
        if (!caminho.startsWith(COMPONENTES) && !caminho.startsWith(em('./src/styles'))) return;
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
  resolve: { alias: { '@catalogo': em('./catalogo'), 'lavini-ui/client': em('./src/client.ts'), 'lavini-ui/server': em('./src/server.ts'), 'lavini-ui/theme': em('./src/theme.ts'), 'lavini-ui/map': em('./src/map.ts') } },
  server: { host: '127.0.0.1', port: 5199, strictPort: true, hmr: false },
  build: { outDir: 'dist-catalogo', chunkSizeWarningLimit: 900 },
});
