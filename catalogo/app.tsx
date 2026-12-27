import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { preload } from 'react-dom';
import { LaviniButton } from '../src/components/button';
import { LaviniThemeProvider, useLaviniTheme } from '../src/components/theme-provider';
import { LaviniThemeToggle } from '../src/components/theme-toggle';
import { Blossom } from '../src/internal/blossom';
import { fichas } from './registro';
import { Inicio } from './inicio';
import { Detalhe } from './detalhe';
import { Guia } from './guia';
import './catalogo.css';
import './inicio.css';
import './leitura.css';

function Marca() {
  return (
    <a href="#/" className="cat-brand lavini-focusable">
      <span className="cat-tile"><Blossom size="1.9rem" /></span>
      <span>Lavini UI<small>Componentes React</small></span>
    </a>
  );
}

/** A mesma casa em duas fotos: sol da manhã no claro, lâmpadas acesas no escuro. As duas ficam prontas para a troca não piscar. */
function Casa() {
  const atual = useLaviniTheme().resolvedTheme === 'dark' ? 'noite' : 'dia';
  return ['dia', 'noite'].map(hora => (
    <img key={hora} alt="" className="cat-casa" data-hora={hora} data-atual={hora === atual} decoding="sync"
      fetchPriority={hora === atual ? 'high' : 'low'} src={`${import.meta.env.BASE_URL}fotos/casa-${hora}.webp`} />
  ));
}

function Cabecalho({ guia }: { guia: boolean }) {
  const [aberto, abrir] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const topo = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!aberto) return;
    function fora(evento: PointerEvent) {
      if (!topo.current?.contains(evento.target as Node)) abrir(false);
    }
    document.addEventListener('pointerdown', fora);
    return () => document.removeEventListener('pointerdown', fora);
  }, [aberto]);

  return (
    <header className="cat-top" ref={topo}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) abrir(false); }}
      onClick={e => { if ((e.target as Element).closest('a')) abrir(false); }}
      onKeyDown={e => {
        if (aberto && e.key === 'Escape') {
          abrir(false);
          menu.current?.focus();
        }
      }}>
      <Marca />
      <div className="cat-actions">
        <LaviniThemeToggle presentation="compact" themes={['light', 'dark']} />
        <LaviniButton className="cat-menu" ref={menu} variant="ghost" iconOnly icon={aberto ? <X /> : <Menu />}
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} aria-controls="navegacao" aria-expanded={aberto}
          onClick={() => abrir(!aberto)} />
      </div>
      <nav className="cat-nav" id="navegacao" data-open={aberto} aria-label="Principal">
        <a href="#/" aria-current={!guia ? 'page' : undefined}>Componentes</a>
        <a href="#/como-usar" aria-current={guia ? 'page' : undefined}>Como usar</a>
      </nav>
    </header>
  );
}

function Rodape() {
  return (
    <footer className="cat-footer lavini-ribbon">
      <div className="cat-footer-row">
        <Marca />
        <nav aria-label="Rodapé">
          <a href="#/">Componentes</a>
          <a href="#/como-usar">Como usar</a>
        </nav>
        <a className="cat-find" href="#/?buscar">
          <Search size={17} aria-hidden /> Buscar<span> componentes</span>
        </a>
      </div>
    </footer>
  );
}

function focar(id: string) {
  const alvo = document.getElementById(id);
  alvo?.focus({ preventScroll: true });
  alvo?.scrollIntoView({ block: id === 'busca' ? 'center' : 'start' });
}

export function App() {
  const [hash, navegar] = useState(location.hash);
  const [rota, consulta] = hash.slice(1).split('?');
  const caminho = rota || '/';
  const parametros = new URLSearchParams(consulta);
  const inicio = caminho === '/';
  const guia = caminho === '/como-usar';
  const ficha = fichas.find(item => caminho === '/c/' + item.slug);
  const titulo = inicio ? 'Componentes React' : guia ? 'Como usar' : ficha?.nome ?? 'Página não encontrada';
  const principal = useRef<HTMLElement>(null);
  const ultima = useRef(caminho);
  const buscar = parametros.has('buscar');
  if (inicio) preload(import.meta.env.BASE_URL + 'fotos/home-city.webp', { as: 'image', fetchPriority: 'high' });

  useEffect(() => {
    const ler = () => navegar(location.hash);
    window.addEventListener('hashchange', ler);
    return () => window.removeEventListener('hashchange', ler);
  }, []);

  useLayoutEffect(() => {
    document.title = titulo + ' · Lavini UI';
    if (buscar && inicio) focar('busca');
    else if (ultima.current !== caminho) {
      const volta = inicio && history.state?.catalogo;
      const origem = volta && document.getElementById(volta.id);
      (origem || principal.current)?.focus({ preventScroll: true });
      window.scrollTo(0, origem ? volta.y : 0);
    }
    ultima.current = caminho;
  }, [titulo, caminho, buscar, inicio]);

  function seguir(evento: MouseEvent) {
    if (evento.ctrlKey || evento.metaKey || evento.altKey || evento.shiftKey || evento.button !== 0) return;
    const link = (evento.target as Element).closest('a');
    if (!link) return;
    const destino = link.getAttribute('href');
    if (inicio && link.closest('.cat-grid, .cat-feature')) {
      // O histórico do navegador guarda o cartão, mesmo após várias páginas de detalhe.
      history.replaceState({ ...history.state, catalogo: { id: link.id, y: window.scrollY } }, '');
    } else if (destino === '#' + caminho) {
      principal.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    } else if (destino === '#/?buscar' && buscar) {
      focar('busca');
    }
  }

  function filtrar(texto: string, categoria: string) {
    const params = new URLSearchParams();
    if (texto) params.set('q', texto);
    if (categoria) params.set('categoria', categoria);
    const proximo = '#/' + (params.size ? '?' + params : '');
    history.replaceState(null, '', proximo);
    navegar(proximo);
  }

  return (
    <LaviniThemeProvider storageKey="lavini-catalogo">
      <div className="cat-shell lavini-root" data-home={inicio} onClickCapture={seguir}>
        <div aria-hidden className="cat-art">
          <Casa />
          <svg viewBox="0 0 1440 900" preserveAspectRatio="none">
            <path opacity=".65" d="M1440 55 1190 300Q1370 230 1440 170Z" />
            <path d="M1440 297Q1330 416 1150 512C1270 465 1345 403 1440 405Z" />
            <path opacity=".67" d="M0 496Q98 445 159 477C107 528 64 613 0 630Z" />
            <path d="M1440 710C1390 725 1360 774 1310 814Q1180 825 1068 900H1440Z" />
          </svg>
        </div>
        <a href="#conteudo" className="cat-skip lavini-focusable" onClick={e => {
          e.preventDefault();
          focar('conteudo');
        }}>Pular para o conteúdo</a>
        <Cabecalho guia={guia} />
        <main ref={principal} tabIndex={-1} className="cat-main" id="conteudo">
          {inicio ? <Inicio parametros={parametros} filtrar={filtrar} />
            : guia ? <Guia />
            : ficha ? <Detalhe key={ficha.slug} ficha={ficha} />
            : <div className="cat-empty"><h1>Página não encontrada</h1><a href="#/">Ver todos os componentes</a></div>}
        </main>
        <Rodape />
      </div>
    </LaviniThemeProvider>
  );
}
