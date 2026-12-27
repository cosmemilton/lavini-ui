import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, CodeXml } from 'lucide-react';
import { LaviniBadge } from '../src/components/badge';
import { carregarFonte, entradaDe, fichas } from './registro';
import { codigoDoExemplo } from './exemplos/codigo';
import { Barreira, EmPreparo, useDemo } from './demos';
import { Codigo, Leitura } from './leitura';
import { Nome } from './nome';
import type { Exemplo, Ficha, Prop } from './tipos';

function ExemploVivo({ exemplo, codigo, id }: { exemplo: Exemplo; codigo: string; id: string }) {
  const { titulo, nota, largura = 'media', render: Render } = exemplo;
  return (
    <section id={id} tabIndex={-1} className="cat-section">
      <h2>{titulo}</h2>
      {nota && <p>{nota}</p>}
      <div className="cat-sample">
        <div className="cat-live" data-width={largura}><Barreira><Render /></Barreira></div>
        {codigo && <details className="cat-source">
          <summary className="lavini-focusable"><CodeXml size={19} aria-hidden />
            <span>Ver código</span><span>Ocultar código</span>
            <ChevronDown size={16} aria-hidden />
          </summary>
          <Codigo texto={codigo} />
        </details>}
      </div>
    </section>
  );
}

function Propriedades({ lista }: { lista: Prop[] }) {
  return (
    <section id="props" tabIndex={-1} className="cat-section">
      <h2>Props</h2>
      <table className="cat-props" aria-label="Propriedades do componente">
        <thead><tr><th scope="col">Prop</th><th scope="col">Tipo</th><th scope="col">Padrão</th><th scope="col">Descrição</th></tr></thead>
        <tbody>
          {lista.map(({ nome, tipo, padrao, descricao, obrigatoria }) =>
            <tr key={nome}>
              <th scope="row"><code>{nome}</code>{obrigatoria && <LaviniBadge>Obrigatória</LaviniBadge>}</th>
              <td data-label="Tipo"><code>{tipo}</code></td>
              <td data-label="Padrão"><code>{padrao ?? '—'}</code></td>
              <td>{descricao}</td>
            </tr>)}
        </tbody>
      </table>
    </section>
  );
}

function Vizinhos({ ficha }: { ficha: Ficha }) {
  const posicao = fichas.indexOf(ficha);
  const anterior = fichas[posicao - 1];
  const proximo = fichas[posicao + 1];
  return (
    <nav className="cat-pages" aria-label="Outros componentes">
      {anterior && <a rel="prev" href={'#/c/' + anterior.slug}>
        <ArrowLeft size={18} aria-hidden /><span>Anterior<strong><Nome nome={anterior.nome} /></strong></span>
      </a>}
      {proximo && <a rel="next" href={'#/c/' + proximo.slug}>
        <span>Próximo<strong><Nome nome={proximo.nome} /></strong></span><ArrowRight size={18} aria-hidden />
      </a>}
    </nav>
  );
}

export function Detalhe({ ficha }: { ficha: Ficha }) {
  const { slug, nome, entrada } = ficha;
  const demo = useDemo(slug);
  const [fonte, definir] = useState('');
  useEffect(() => {
    void carregarFonte(slug).then(definir, () => definir(''));
  }, [slug]);

  const exemplos = demo?.exemplos ?? [];
  const secoes = exemplos.map(({ titulo }, i) => ({ id: 'exemplo-' + (i + 1), titulo }));
  secoes.push({ id: 'desenho', titulo: 'Como foi redesenhado' });
  if (demo?.props?.length) secoes.push({ id: 'props', titulo: 'Props' });
  return (
    <Leitura nome={nome} secoes={secoes}>
      <div className="cat-badges"><LaviniBadge>{ficha.categoria}</LaviniBadge><LaviniBadge variant="outline">/{entrada}</LaviniBadge></div>
      <h1 data-long={nome.length >= 15}><Nome nome={nome} /></h1>
      <p className="cat-lead">{ficha.proposito}</p>
      <Codigo linha texto={`import { ${nome} } from 'lavini-ui/${entrada}';`} />
      {demo === null && <EmPreparo />}
      {exemplos.map((exemplo, i) =>
        <ExemploVivo key={secoes[i].id} id={secoes[i].id} exemplo={exemplo} codigo={codigoDoExemplo(fonte, i, slug, entradaDe)} />
      )}
      <section className="cat-section" tabIndex={-1} id="desenho">
        <h2>Como foi redesenhado</h2>
        <p>{ficha.ideia}</p>
      </section>
      {demo?.props?.length ? <Propriedades lista={demo.props} /> : null}
      <Vizinhos ficha={ficha} />
    </Leitura>
  );
}
