import { memo, useRef } from 'react';
import { Search, SearchX, Star, X } from 'lucide-react';
import { LaviniButton } from '../src/components/button';
import { LaviniCard } from '../src/components/card';
import { LaviniInput } from '../src/components/input';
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
  return (
    <aside className="cat-feature" aria-label="Em destaque">
      <span className="cat-feature-label"><Star size={17} aria-hidden /> Em destaque</span>
      <h2><a className="cat-cover" id="destaque" href={'#/c/' + destaque.slug}>{destaque.nome}</a></h2>
      <p>{destaque.categoria}</p>
      <Palco slug={destaque.slug} />
    </aside>
  );
});

const Cartao = memo(function Cartao({ ficha }: { ficha: Ficha }) {
  return (
    <LaviniCard interactive arrow className="cat-card"
      cover={<Palco slug={ficha.slug} />}
      title={<a id={'cartao-' + ficha.slug} href={'#/c/' + ficha.slug}><Nome nome={ficha.nome} /></a>}
      description={<span className="cat-purpose">{ficha.proposito}</span>}
      footer={<span className="cat-entry">/{ficha.entrada}</span>} />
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
      <section className="cat-hero">
        <div className="cat-intro">
          <h1>Peças para montar <em>telas</em>.</h1>
          <p>{fichas.length} componentes React em ameixa e lilás. Procure pelo nome ou pelo que você precisa fazer.</p>
          <form role="search" className="cat-search" onSubmit={evento => {
            evento.preventDefault();
            resultados.current?.focus({ preventScroll: true });
            resultados.current?.scrollIntoView({ block: 'start' });
          }}>
            <LaviniInput ref={busca} id="busca" type="search" placeholder="Buscar componentes" aria-label="Buscar componentes"
              startIcon={<Search />} size="lg" clearable={Boolean(termo)} reserveMessage={false}
              value={termo} onChange={e => filtrar(e.target.value, chave)}
              endButton={<LaviniButton size="lg" type="submit">Buscar</LaviniButton>} />
          </form>
        </div>
        <Destaque />
      </section>
      <section className="cat-list" aria-labelledby="todos">
        <h2 className="lavini-kicker" id="todos" ref={resultados} tabIndex={-1}>Todos os componentes</h2>
        <div className="cat-filters" role="group" aria-label="Categoria">
          {[{ nome: 'Todos', chave: '', total: fichas.length }, ...categorias].map(item =>
            <LaviniButton key={item.chave} unstyled active={item.chave === chave}
              className="cat-filter" onClick={() => filtrar(termo, item.chave)}>
              {item.nome} <span>{item.total}</span>
            </LaviniButton>
          )}
        </div>
        <div className="cat-count">
          <span role="status">{total === 1 ? '1 componente' : total + ' componentes'}
            {termo.trim() && <> para <strong>“{termo.trim()}”</strong></>}</span>
          {(termo || categoria) && total > 0 &&
            <LaviniButton size="sm" variant="ghost" icon={<X />} onClick={limpar}>Limpar filtros</LaviniButton>}
        </div>
        {total ? <div className="cat-grid">{lista.map(({ ficha }) => <Cartao key={ficha.slug} ficha={ficha} />)}</div>
          : <div className="cat-empty">
            <SearchX size={36} aria-hidden />
            <h3>Nenhum componente encontrado</h3>
            <p>Tente outro nome ou escolha outra categoria.</p>
            <LaviniButton onClick={limpar}>Limpar filtros</LaviniButton>
          </div>}
      </section>
    </>
  );
}
