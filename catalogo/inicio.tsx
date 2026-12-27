import { memo, useRef } from 'react';
import { Search, SearchX, Star, X } from 'lucide-react';
import { LaviniButton, LaviniInput, LaviniSiteRegion, LaviniEmpty } from 'lavini-ui/client';
import { LaviniCard, LaviniHero, LaviniFeatureCard, LaviniGridContainer, LaviniText, LaviniLink, LaviniFilterBar, LaviniFilterOption, LaviniBox } from 'lavini-ui/server';
import { Palco } from './demos';
import { Nome } from './nome';
import { fichas, pronto } from './registro';
import type { Ficha } from './tipos';

function normalizar(valor: string) {
  return valor.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

const categorias = [...new Set(fichas.map(f => f.categoria))].map(nome => ({
  nome, chave: normalizar(nome).replace('&', 'e').replace(/[^a-z]+/g, '-'),
  total: fichas.filter(f => f.categoria === nome).length,
}));
// As categorias mais curtas dividem a primeira linha com “Todos” no celular.
categorias.sort((a, b) => a.nome.length - b.nome.length);

const indice = fichas.map(ficha => ({
  ficha,
  texto: normalizar([ficha.nome, ficha.slug, ficha.proposito, ficha.ideia].join(' ')),
})).sort((a, b) => Number(pronto(b.ficha.slug)) - Number(pronto(a.ficha.slug)));

const destaque = fichas.find(f => f.slug === 'button' && pronto(f.slug)) ?? indice[0].ficha;

const Destaque = memo(function Destaque() {
  return <LaviniFeatureCard aria-label="Em destaque" label="Em destaque" icon={<Star size={17} aria-hidden />}
    title={destaque.nome} href={'#/c/' + destaque.slug} linkId="destaque"
    description={destaque.categoria} image={import.meta.env.BASE_URL + 'fotos/home-city.webp'}
    preview={<Palco slug={destaque.slug} />} />;
});

const Cartao = memo(function Cartao({ ficha }: { ficha: Ficha }) {
  return (
    <LaviniCard interactive arrow appearance="gallery" mediaHeight={200} descriptionLines={3}
      cover={<Palco slug={ficha.slug} />}
      title={<LaviniLink variant="plain" tone="inherit" external={false} id={'cartao-' + ficha.slug} href={'#/c/' + ficha.slug}><Nome nome={ficha.nome} /></LaviniLink>}
      description={ficha.proposito}
      footer={<LaviniText as="span" family="mono" tone="plum" size="xs">/{ficha.entrada}</LaviniText>} />
  );
});

type Props = {
  parametros: URLSearchParams;
  filtrar: (termo: string, categoria: string) => void;
};

export function Inicio({ parametros, filtrar }: Props) {
  const busca = useRef<HTMLInputElement>(null);
  const resultados = useRef<HTMLHeadingElement>(null);
  const termo = parametros.get('q') ?? '';
  const filtro = parametros.get('categoria');
  const categoria = categorias.find(item => item.chave === filtro || item.nome === filtro);
  const chave = categoria?.chave ?? '';
  const palavras = normalizar(termo).trim().split(/\s+/);
  const lista = indice.filter(({ ficha, texto }) =>
    (!categoria || ficha.categoria === categoria.nome) && palavras.every(p => texto.includes(p)));
  const total = lista.length;
  function limpar() {
    filtrar('', '');
    busca.current?.focus();
  }

  return (
    <>
      <LaviniHero title={<>Peças para montar <em>telas</em>.</>}
        description={fichas.length + ' componentes React em ameixa e lilás. Procure pelo nome ou pelo que você precisa fazer.'}
        aside={<Destaque />} actions={<LaviniBox as="form" role="search" onSubmit={evento => {
            evento.preventDefault();
            resultados.current?.focus({ preventScroll: true });
            resultados.current?.scrollIntoView({ block: 'start' });
          }}>
            <LaviniInput ref={busca} id="busca" type="search" placeholder="Buscar componentes" aria-label="Buscar componentes"
              startIcon={<Search />} appearance="floating" size="lg" clearable={Boolean(termo)} reserveMessage={false}
              value={termo} onChange={e => filtrar(e.target.value, chave)}
              endButton={<LaviniButton size="lg" type="submit">Buscar</LaviniButton>} />
          </LaviniBox>} />
      <LaviniSiteRegion aria-labelledby="todos" marginBlock="0 4rem">
        <LaviniText as="h2" variant="kicker" emphasis="editorial" id="todos" ref={resultados} tabIndex={-1}>Todos os componentes</LaviniText>
        <LaviniFilterBar role="group" aria-label="Categoria" gap=".55rem" summaryRule summaryGap=".75rem"
          marginBlock="1.4rem .75rem"
          summary={<>{total === 1 ? '1 componente' : total + ' componentes'}{termo.trim() && <> para <strong>"{termo.trim()}"</strong></>}</>}
          clear={(termo || categoria) && total > 0 ? <LaviniButton size="sm" variant="ghost" icon={<X />} onClick={limpar}>Limpar filtros</LaviniButton> : undefined}>
          {[{ nome: 'Todos', chave: '', total: fichas.length }, ...categorias].map(item =>
            <LaviniFilterOption key={item.chave} appearance="pill" active={item.chave === chave}
              count={item.total} onClick={() => filtrar(termo, item.chave)}>{item.nome}</LaviniFilterOption>
          )}
        </LaviniFilterBar>
        {total ? <LaviniGridContainer data-catalog-results columns={{ base: 1, md: 2, lg: 3 }} gap={{ base: '1rem', xl: '1.5rem' }}>
          {lista.map(({ ficha }) => <Cartao key={ficha.slug} ficha={ficha} />)}
        </LaviniGridContainer> :
          <LaviniEmpty icon={<SearchX size={36} />} title="Nenhum componente encontrado"
            description="Tente outro nome ou escolha outra categoria." actionLabel="Limpar filtros" onAction={limpar} />}
      </LaviniSiteRegion>
    </>
  );
}
