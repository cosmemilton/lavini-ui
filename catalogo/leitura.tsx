import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, ChevronRight, Copy, List } from 'lucide-react';
import { LaviniButton } from '../src/components/button';

export type Secao = { id: string; titulo: string };

function Indice({ secoes }: { secoes: Secao[] }) {
  const [atual, definir] = useState('');
  useEffect(() => {
    const alvos = secoes.map(s => document.getElementById(s.id));
    function atualizar() {
      const fim = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const ativo = fim ? alvos.at(-1) : alvos.findLast(el => el && el.getBoundingClientRect().top <= 120);
      definir((ativo ?? alvos[0])?.id ?? '');
    }
    atualizar();
    window.addEventListener('scroll', atualizar, { passive: true });
    return () => window.removeEventListener('scroll', atualizar);
  }, [secoes]);

  return (
    <nav className="cat-index" aria-label="Nesta página">
      <strong><List size={18} aria-hidden /> Nesta página</strong>
      {secoes.map(({ titulo, id }) =>
        <LaviniButton key={id} unstyled className="cat-jump" aria-current={id === atual ? 'location' : undefined}
          onClick={() => {
            const secao = document.getElementById(id);
            secao?.focus({ preventScroll: true });
            secao?.scrollIntoView();
            definir(id);
          }}>{titulo}</LaviniButton>)}
    </nav>
  );
}

export function Leitura({ nome, secoes, children }: { nome: string; secoes: Secao[]; children: ReactNode }) {
  return (
    <div className="cat-reader">
      <nav aria-label="Caminho" className="cat-crumb">
        <a href="#/">Componentes</a><ChevronRight size={14} aria-hidden /><span aria-current="page">{nome}</span>
      </nav>
      <div className="cat-columns">
        <Indice secoes={secoes} />
        <article className="cat-paper">{children}</article>
      </div>
    </div>
  );
}

// O recorte continua sendo texto, inclusive quando o exemplo contém HTML.
const trechos = /((?:'[^'\n]*'|"[^"\n]*");?|<\/?[A-Za-z][\w.]*|\b(?:import|export|from|function|return|const|let|default|as|true|false|undefined|null)\b|\b\d+(?:\.\d+)?\b)/g;

function realcar(texto: string) {
  return texto.split(trechos).map((parte, i) => {
    if (i % 2 === 0) return parte;
    const tipo = /^['"]/.test(parte) ? 'string' : parte.startsWith('<') ? 'tag'
      : /^\d/.test(parte) ? 'number' : 'keyword';
    return <span key={i} data-token={tipo}>{parte}</span>;
  });
}

export function Codigo({ texto, linha }: { texto: string; linha?: boolean }) {
  const [aviso, avisar] = useState('');
  const tempo = useRef<number>(undefined);
  const codigo = useRef<HTMLElement>(null);
  useEffect(() => () => window.clearTimeout(tempo.current), []);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      avisar('Copiado');
    } catch {
      if (codigo.current) document.getSelection()?.selectAllChildren(codigo.current);
      avisar('Use a opção Copiar do dispositivo.');
    }
    window.clearTimeout(tempo.current);
    tempo.current = window.setTimeout(() => avisar(''), 2500);
  }

  return (
    <div className="cat-code" data-line={linha}>
      <pre><code ref={codigo}>{realcar(texto)}</code></pre>
      <LaviniButton unstyled className="cat-copy" icon={aviso === 'Copiado' ? <Check /> : <Copy />} onClick={copiar}
        aria-label={linha ? 'Copiar importação' : 'Copiar código'}><span>Copiar</span></LaviniButton>
      <span role="status" className="cat-notice">{aviso}</span>
    </div>
  );
}
