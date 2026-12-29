import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { Search, Rows3 } from 'lucide-react';
import { preload } from 'react-dom';
import { LaviniSiteShell, LaviniSiteHeader, LaviniSiteBrand, LaviniSiteFooter, LaviniEmpty, LaviniButton, LaviniPopover, LaviniRadioGroup } from 'lavini-ui/client';
import { LaviniLink, LaviniBox, LaviniBlossom, LaviniRow } from 'lavini-ui/server';
import { LaviniThemeProvider, useLaviniTheme, LaviniThemeToggle } from 'lavini-ui/theme';
import { fichas } from './registro';
import { Inicio } from './inicio';
import { Detalhe } from './detalhe';
import { Guia } from './guia';
import './catalogo.css';
import './inicio.css';
import './leitura.css';

const links = [{ href: '#/', label: 'Componentes' }, { href: '#/como-usar', label: 'Como usar' }];
function Marca() {
  return <LaviniSiteBrand href="#/" name="Lavini UI" subtitle="Componentes React" icon={<LaviniBlossom size="1.9rem" />} />;
}

/** A mesma casa em duas fotos: sol da manhã no claro, lâmpadas acesas no escuro. As duas ficam prontas para a troca não piscar. */
function Casa() {
  const atual = useLaviniTheme().resolvedTheme === 'dark' ? 'noite' : 'dia';
  return ['dia', 'noite'].map(hora => (
    <LaviniBox as="img" key={hora} alt="" className="cat-casa" data-hora={hora} data-atual={hora === atual} decoding="sync"
      fetchPriority={hora === atual ? 'high' : 'low'} src={`${import.meta.env.BASE_URL}fotos/casa-${hora}.webp`} />
  ));
}

const densidades = [
  { value: 'comfortable', label: 'Confortável', description: 'Aplicações e uso geral' },
  { value: 'compact', label: 'Compacto', description: 'Interfaces administrativas' },
  { value: 'dense', label: 'Denso', description: 'ERP e alta densidade de dados' },
] as const;

function MenuDensidade() {
  const { density, setDensity } = useLaviniTheme();
  const atual = densidades.find(item => item.value === density) ?? densidades[0];
  return (
    <LaviniPopover aria-label="Densidade do catálogo" align="end" width="17rem"
      trigger={<LaviniButton variant="soft" shape="square" iconOnly icon={<Rows3 />}
        density="comfortable" aria-label={'Densidade: ' + atual.label} title={'Densidade: ' + atual.label} />}>
      <LaviniRadioGroup label="Densidade" value={density} options={densidades}
        onChange={value => {
          const escolhida = densidades.find(item => item.value === value);
          if (escolhida) setDensity(escolhida.value);
        }} />
    </LaviniPopover>
  );
}

function Cabecalho({ guia }: { guia: boolean }) {
  return <LaviniSiteHeader brand={<Marca />} links={links} activeHref={guia ? '#/como-usar' : '#/'}
    actions={<LaviniRow gap="sm" align="center" wrap={false}><MenuDensidade /><LaviniThemeToggle presentation="compact" themes={['light', 'dark']} /></LaviniRow>} />;
}

function Rodape() {
  return <LaviniSiteFooter brand={<Marca />} links={links}
    action={<LaviniLink variant="plain" tone="inherit" external={false} href="#/?buscar"><Search size={17} aria-hidden />Buscar componentes</LaviniLink>} />;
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
    if (destino?.startsWith('#') && !destino.startsWith('#/') && destino.length > 1) {
      const target = document.getElementById(destino.slice(1));
      if (target) {
        evento.preventDefault();
        target.scrollIntoView({ block: 'start' });
        if (target.tabIndex >= 0 || target.hasAttribute('tabindex')) target.focus({ preventScroll: true });
        return;
      }
    }
    if (inicio && link.closest('.lavini-grid-container[data-catalog-results], .lavini-feature-card')) {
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
      <LaviniSiteShell data-home={inicio} onClickCapture={seguir} contentId="conteudo" mainRef={principal}
        decoration={<Casa />} header={<Cabecalho guia={guia} />} footer={<Rodape />}>
          {inicio ? <Inicio parametros={parametros} filtrar={filtrar} />
            : guia ? <Guia />
            : ficha ? <Detalhe key={ficha.slug} ficha={ficha} />
            : <LaviniEmpty headingLevel={1} title="Página não encontrada" icon={null}><LaviniLink href="#/">Ver todos os componentes</LaviniLink></LaviniEmpty>}
      </LaviniSiteShell>
    </LaviniThemeProvider>
  );
}
