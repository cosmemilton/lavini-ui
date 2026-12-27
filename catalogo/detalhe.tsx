import { useEffect, useState } from 'react';
import { CodeXml } from 'lucide-react';
import { LaviniBadge, LaviniBox, LaviniDisclosure, LaviniReferenceTable, LaviniText } from 'lavini-ui/server';
import { LaviniArticleSection, LaviniArticlePagination } from 'lavini-ui/client';
import { carregarFonte, entradaDe, fichas } from './registro';
import { codigoDoExemplo } from './exemplos/codigo';
import { Barreira, EmPreparo, useDemo } from './demos';
import { Codigo, Leitura } from './leitura';
import { Nome } from './nome';
import type { Exemplo, Ficha, Prop } from './tipos';

function ExemploVivo({ exemplo, codigo, id }: { exemplo: Exemplo; codigo: string; id: string }) {
  const { titulo, nota, largura = 'media', render: Render } = exemplo;
  return <LaviniArticleSection id={id} title={titulo} description={nota}>
    <LaviniBox surface="tint" radius="card" marginBlock="1.2rem 0" className="cat-demo-surface">
      <LaviniBox className="cat-demo-content" maxWidth={largura === 'curta' ? '420px' : largura === 'media' ? '720px' : '100%'}>
        <Barreira><Render /></Barreira>
      </LaviniBox>
      {codigo && <LaviniDisclosure appearance="bar" title="Ver código" expandedTitle="Ocultar código" icon={<CodeXml size={19} aria-hidden />}>
        <Codigo texto={codigo} embedded />
      </LaviniDisclosure>}
    </LaviniBox>
  </LaviniArticleSection>;
}

function Propriedades({ lista }: { lista: Prop[] }) {
  return <LaviniArticleSection id="props" title="Props">
    <LaviniReferenceTable label="Propriedades do componente" columns={[
      { key: 'name', label: 'Prop', width: '19%', rowHeader: true }, { key: 'type', label: 'Tipo', width: '28%' },
      { key: 'default', label: 'Padrão', width: '14%' }, { key: 'description', label: 'Descrição' },
    ]} rows={lista.map(({ nome, tipo, padrao, descricao, obrigatoria }) => ({
      id: nome, cells: { name: <><LaviniText as="code" family="mono" inline>{nome}</LaviniText>{obrigatoria && <LaviniBadge>Obrigatória</LaviniBadge>}</>,
        type: <LaviniText as="code" family="mono" inline>{tipo}</LaviniText>,
        default: <LaviniText as="code" family="mono" inline>{padrao ?? '-'}</LaviniText>, description: descricao },
    }))} />
  </LaviniArticleSection>;
}

function Vizinhos({ ficha }: { ficha: Ficha }) {
  const posicao = fichas.indexOf(ficha);
  const anterior = fichas[posicao - 1];
  const proximo = fichas[posicao + 1];
  return <LaviniArticlePagination aria-label="Outros componentes"
    previous={anterior && { href: '#/c/' + anterior.slug, title: <Nome nome={anterior.nome} /> }}
    next={proximo && { href: '#/c/' + proximo.slug, title: <Nome nome={proximo.nome} /> }} />;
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
    <Leitura nome={nome} title={<Nome nome={nome} />} lead={ficha.proposito} secoes={secoes}
      badges={<><LaviniBadge>{ficha.categoria}</LaviniBadge><LaviniBadge variant="outline">/{entrada}</LaviniBadge></>}
      beforeContent={<Codigo linha texto={`import { ${nome} } from 'lavini-ui/${entrada}';`} />}>
      {demo === null && <EmPreparo />}
      {exemplos.map((exemplo, i) =>
        <ExemploVivo key={secoes[i].id} id={secoes[i].id} exemplo={exemplo} codigo={codigoDoExemplo(fonte, i, slug, entradaDe)} />
      )}
      <LaviniArticleSection id="desenho" title="Como foi redesenhado" description={ficha.ideia} />
      {demo?.props?.length ? <Propriedades lista={demo.props} /> : null}
      <Vizinhos ficha={ficha} />
    </Leitura>
  );
}
