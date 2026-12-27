import { Component, useEffect, useState, type ReactNode } from 'react';
import { LaviniThemeProvider } from '../src/components/theme-provider';
import { carregarDemonstracao, fichas, folhasComErro, pronto } from './registro';
import type { Demonstracao } from './tipos';

/** Páginas usadas pelo estúdio: ?foto=<slug> mostra a demonstração e ?mural=<slugs ou lote> reúne miniaturas. */

class Barreira extends Component<{ nome: string; children: ReactNode }, { erro?: string }> {
  override state: { erro?: string } = {};
  static getDerivedStateFromError(erro: Error) {
    return { erro: erro.message };
  }
  override render() {
    return this.state.erro ? <pre data-quebrou={this.props.nome} style={{ color: '#a12450', whiteSpace: 'pre-wrap' }}>{this.props.nome}: {this.state.erro}</pre> : this.props.children;
  }
}

/** O tema pedido pelo estúdio, para as demonstrações com escopo partirem dele. */
function Tema({ children }: { children: ReactNode }) {
  return <LaviniThemeProvider storageKey={false} defaultThemeName={document.documentElement.dataset.laviniTheme}>{children}</LaviniThemeProvider>;
}

const larguras = { curta: 420, media: 720, cheia: undefined };
const etiqueta = { margin: '0 0 .6rem', font: '600 .74rem/1.3 var(--lavini-font-sans)', color: 'var(--lavini-ink-soft)' } as const;

function usarDemos(slugs: string[]) {
  const [demos, setDemos] = useState<Record<string, Demonstracao>>();
  useEffect(() => {
    void Promise.allSettled(slugs.map(carregarDemonstracao)).then(async (lista) => {
      folhasComErro().forEach((css) => console.error(`CSS não carregou: ${css}`));
      const mapa: Record<string, Demonstracao> = {};
      lista.forEach((r, i) => (r.status === 'fulfilled' ? (mapa[slugs[i]!] = r.value) : console.error(`${slugs[i]}: ${String(r.reason)}`)));
      setDemos(mapa);
      await document.fonts.ready;
      setTimeout(() => (document.documentElement.dataset.fotoPronta = 'sim'), 350);
    });
  }, []);
  return demos;
}

function Quadro({ slug, demo }: { slug: string; demo?: Demonstracao }) {
  return (
    <div inert style={{ width: 320, height: 200, display: 'grid', placeItems: 'center', overflow: 'hidden', position: 'relative', contain: 'paint' }}>
      {demo ? <Barreira nome={slug}><demo.Miniatura /></Barreira> : <span style={etiqueta}>ainda não existe</span>}
    </div>
  );
}

export function PaginaFoto({ slug, soMiniatura }: { slug: string; soMiniatura: boolean }) {
  const demo = usarDemos([slug])?.[slug];
  return (
    <Tema><main data-palco className="lavini-root" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '2.2rem', padding: 'clamp(1rem, 3vw, 2rem)' }}>
      <section data-exemplo="Miniatura"><p style={etiqueta}>{slug} · Miniatura</p><Quadro slug={slug} demo={demo} /></section>
      {!soMiniatura && demo?.exemplos.map(({ titulo, nota, largura = 'media', render: Render }) => (
        <section key={titulo} data-exemplo={titulo}>
          <p style={etiqueta}>{titulo}{nota ? ` · ${nota}` : ''}</p>
          <div style={{ maxWidth: larguras[largura] }}><Barreira nome={titulo}><Render /></Barreira></div>
        </section>
      ))}
    </main></Tema>
  );
}

export function PaginaMural({ pedido }: { pedido: string }) {
  const lista = pedido.split(',');
  const slugs = fichas.filter((f) => lista.includes(f.slug) || lista.includes(f.lote) || pedido === 'todos').map((f) => f.slug);
  const demos = usarDemos(slugs.filter(pronto));
  return (
    <Tema><main data-palco className="lavini-root" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 320px)', gap: '1.4rem', padding: '1rem' }}>
      {slugs.map((slug) => <section key={slug} data-exemplo={slug}><p style={etiqueta}>{slug}</p><Quadro slug={slug} demo={demos?.[slug]} /></section>)}
    </main></Tema>
  );
}
