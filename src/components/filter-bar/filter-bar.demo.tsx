import { useState } from 'react';
import { Search, X } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniInput } from '../input';
import { LaviniFilterBar, LaviniFilterOption } from '.';

export const props: Prop[] = [
  { nome: 'summaryRule', tipo: 'boolean', descricao: 'Traço ao lado do resumo quando não há ação de limpar.' },
  { nome: 'LaviniFilterOption.appearance', tipo: 'default | pill', padrao: 'default', descricao: 'Pílula com contador e estado selecionado.' },

  { nome: 'as', tipo: "'div' | 'form' | 'header' | 'footer' | 'section'", padrao: "'div'", descricao: 'Elemento que recebe os atributos nativos.' },
  { nome: 'search', tipo: 'ReactNode', descricao: 'Campo de busca à direita, abaixo dos filtros em espaços estreitos.' },
  { nome: 'summary', tipo: 'ReactNode', descricao: 'Resumo dos filtros ativos, anunciado ao mudar.' },
  { nome: 'clear', tipo: 'ReactNode', descricao: 'Ação ao lado do resumo.' },
  { nome: 'align', tipo: "'center' | 'start' | 'end' | 'stretch'", padrao: "'center'", descricao: 'Alinhamento no eixo transversal.' },
  { nome: 'justify', tipo: "'start' | 'end' | 'between'", padrao: "'start'", descricao: 'Distribuição no eixo principal.' },
  { nome: 'density', tipo: "'comfortable' | 'compact' | 'dense'", descricao: 'Densidade dos filtros e campos.' },
  { nome: 'compact', tipo: 'boolean', descricao: 'Atalho para a densidade compacta.' },
  { nome: 'gap', tipo: 'string | number', descricao: 'Distância entre controles.' },
  { nome: 'inset', tipo: 'boolean', descricao: 'Aplica recuo interno.' },
  { nome: 'withinCard', tipo: 'boolean', descricao: 'Usa o recuo lateral do cartão.' },
  { nome: 'wrap', tipo: 'boolean', padrao: 'true', descricao: 'Permite distribuir os controles em várias linhas.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Busca por publicação', largura: 'media', render: Publicacoes },
  { titulo: 'Filtro compacto', largura: 'curta', render: Periodo },
  { titulo: 'Categorias com contadores', largura: 'media', render: Categorias },
];

export function Miniatura() {
  return (
    <LaviniFilterBar compact search={
      <LaviniInput reserveMessage={false} startIcon={<Search />} aria-label="Buscar" placeholder="Buscar no jornal"
        endButton={<LaviniButton size="sm">Buscar</LaviniButton>} />
    }>
      <LaviniFilterOption>Todos</LaviniFilterOption>
      <LaviniFilterOption active count={8}>Artigos</LaviniFilterOption>
    </LaviniFilterBar>
  );
}

const textos = [
  { tipo: 'Artigos', titulo: 'Jardim de abelhas' },
  { tipo: 'Artigos', titulo: 'Horta da escola' },
  { tipo: 'Artigos', titulo: 'A vida no pátio' },
  { tipo: 'Poemas', titulo: 'Jardim de palavras' },
  { tipo: 'Poemas', titulo: 'Os livros da sala' },
];

export function Publicacoes() {
  const [tipo, escolher] = useState('Artigos');
  const [termo, buscar] = useState('');
  const total = textos.filter(t => (tipo === 'Todos' || t.tipo === tipo) &&
    t.titulo.toLowerCase().includes(termo.toLowerCase())).length;

  return (
    <LaviniFilterBar as="form" role="search" aria-label="Publicações"
      onSubmit={e => {
        e.preventDefault();
        buscar(String(new FormData(e.currentTarget).get('termo')).trim());
      }}
      onReset={() => { escolher('Todos'); buscar(''); }}
      search={<LaviniInput reserveMessage={false} name="termo" type="search" aria-label="Buscar no jornal" placeholder="Buscar no jornal"
        startIcon={<Search />} endButton={<LaviniButton type="submit" size="sm">Buscar</LaviniButton>} />}
      summary={<>{tipo} · {total} {total === 1 ? 'resultado' : 'resultados'}{termo && ' para “' + termo + '”'}</>}
      clear={<LaviniButton type="reset" size="sm" variant="ghost" icon={<X />}>Limpar</LaviniButton>}>
      {['Todos', 'Artigos', 'Poemas'].map(opcao => (
        <LaviniFilterOption key={opcao} active={tipo === opcao} count={tipo === opcao ? total : undefined}
          onClick={() => escolher(opcao)}>{opcao}</LaviniFilterOption>
      ))}
    </LaviniFilterBar>
  );
}

export function Periodo() {
  const [periodo, escolher] = useState('Maio');
  return (
    <LaviniFilterBar compact role="group" aria-label="Mês de coleta">
      {['Abril', 'Maio', 'Junho'].map(mes => (
        <LaviniFilterOption key={mes} active={periodo === mes} disabled={mes === 'Junho'}
          onClick={() => escolher(mes)}>{mes}</LaviniFilterOption>
      ))}
    </LaviniFilterBar>
  );
}


export function Categorias() {
  const [ativo, setAtivo] = useState('Todos');
  return <LaviniFilterBar summaryRule summary={ativo === 'Todos' ? '7 publicações' : '3 publicações'}>
    {['Todos','Artigos','Poemas'].map((nome,i) => <LaviniFilterOption key={nome} appearance="pill" count={[7,4,3][i]}
      active={nome === ativo} onClick={() => setAtivo(nome)}>{nome}</LaviniFilterOption>)}
  </LaviniFilterBar>;
}
