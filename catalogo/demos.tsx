import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import { Box } from 'lucide-react';
import { LaviniBox, LaviniText, LaviniBlossom } from 'lavini-ui/server';
import { carregarDemonstracao, pronto } from './registro';
import type { Demonstracao } from './tipos';

export function EmPreparo() {
  return <LaviniText as="span" className="cat-pending" tone="soft"><Box size={25} strokeWidth={1.4} aria-hidden />Em preparo</LaviniText>;
}

export class Barreira extends Component<{ children: ReactNode }, { falhou: boolean }> {
  override state = { falhou: false };
  static getDerivedStateFromError() { return { falhou: true }; }
  override render() { return this.state.falhou ? <EmPreparo /> : this.props.children; }
}

export function useDemo(slug: string, visivel = true) {
  const [demo, definir] = useState<Demonstracao | null>();
  useEffect(() => {
    if (!visivel || !pronto(slug)) return;
    let ativo = true;
    void carregarDemonstracao(slug).then(modulo => {
      if (ativo) definir(modulo);
    }, () => { if (ativo) definir(null); });
    return () => { ativo = false; };
  }, [slug, visivel]);
  return pronto(slug) ? demo : null;
}

// Um par de observadores para a grade inteira. Só monta ao entrar na tela e
// libera as prévias distantes sem remontar as vizinhas a cada rolagem curta.
const quadros = new WeakMap<Element, (visivel: boolean) => void>();
const entrada = new IntersectionObserver(itens => {
  for (const { target, isIntersecting } of itens) {
    if (!isIntersecting) continue;
    quadros.get(target)?.(true);
    entrada.unobserve(target);
    vizinhanca.observe(target);
  }
});
const vizinhanca = new IntersectionObserver(itens => {
  for (const item of itens) quadros.get(item.target)?.(item.isIntersecting);
}, { rootMargin: '3600px 0px' });

export function Palco({ slug }: { slug: string }) {
  const quadro = useRef<HTMLDivElement>(null);
  const [visivel, mostrar] = useState(false);
  const demo = useDemo(slug, visivel);
  useEffect(() => {
    const alvo = quadro.current;
    if (!alvo || !pronto(slug)) return;
    quadros.set(alvo, mostrar);
    entrada.observe(alvo);
    return () => {
      entrada.unobserve(alvo);
      vizinhanca.unobserve(alvo);
      quadros.delete(alvo);
    };
  }, [slug]);

  return (
    <LaviniBox className="cat-stage" ref={quadro}>
      {demo === null || (demo && !demo.Miniatura) ? <EmPreparo /> :
        <LaviniBox className="cat-mini" inert>
          {visivel && (demo ? <Barreira><demo.Miniatura /></Barreira> : <LaviniBlossom spinning size={24} />)}
        </LaviniBox>}
    </LaviniBox>
  );
}
