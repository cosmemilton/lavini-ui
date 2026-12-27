import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import 'leaflet/dist/leaflet.css';
import '../src/styles/tokens.css';
import '../src/styles/base.css';
import 'virtual:lavini.css';

async function pagina(): Promise<ReactNode> {
  const busca = new URLSearchParams(location.search);
  const foto = busca.get('foto');
  const mural = busca.get('mural');
  if (import.meta.env.DEV && (foto || mural)) {
    const { PaginaFoto, PaginaMural } = await import('./foto');
    document.documentElement.dataset.laviniTheme = busca.get('tema') === 'noite' ? 'dark' : 'light';
    document.body.style.cssText = 'margin:0;min-height:100vh;background:var(--lavini-canvas-art) var(--lavini-canvas)';
    return foto ? <PaginaFoto slug={foto} soMiniatura={busca.get('parte') === 'miniatura'} /> : <PaginaMural pedido={mural!} />;
  }
  const { App } = await import('./app');
  return <App />;
}

const raiz = createRoot(document.getElementById('raiz')!);
void pagina().then((conteudo) => raiz.render(<StrictMode>{conteudo}</StrictMode>));
