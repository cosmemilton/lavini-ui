import { useState } from 'react';
import { ArrowDownAZ, ArrowUpZA, Search } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniFilterBar, LaviniFilterOption } from '../filter-bar';
import { LaviniInput } from '../input';
import { LaviniTable } from '../table';
import { LaviniListPanel } from '.';

export const props: Prop[] = [
  { nome: 'title', tipo: 'string', obrigatoria: true, descricao: 'Título da folha e nome da região.' },
  { nome: 'description', tipo: 'ReactNode', descricao: 'Total de resultados ao lado do título.' },
  { nome: 'actions', tipo: 'ReactNode', descricao: 'Ações da lista.' },
  { nome: 'filters', tipo: 'ReactNode', descricao: 'Campos distribuídos em uma grade responsiva.' },
  { nome: 'filterLabel', tipo: 'string', padrao: 'title', descricao: 'Nome acessível do grupo de filtros.' },
  { nome: 'children', tipo: 'ReactNode', descricao: 'Lista ou tabela sem moldura adicional.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Acervo com filtros', largura: 'media', render: Acervo },
  { titulo: 'Sem filtros', largura: 'curta', render: Oficinas },
];

export function Miniatura() {
  return (
    <LaviniListPanel title="Acervo" description="2 livros" data-lavini-density="compact">
      <LaviniTable label="Acervo">
        <thead><tr><th scope="col">Título</th><th scope="col">Gênero</th></tr></thead>
        <tbody>
          <tr><th scope="row">A semente</th><td>Conto</td></tr>
          <tr><th scope="row">Marés</th><td>Poesia</td></tr>
        </tbody>
      </LaviniTable>
    </LaviniListPanel>
  );
}

const livros = [
  { titulo: 'A semente', genero: 'Conto', ano: 2024 },
  { titulo: 'Alvorada', genero: 'Poesia', ano: 2023 },
  { titulo: 'Marés', genero: 'Poesia', ano: 2026 },
  { titulo: 'O pardal', genero: 'Conto', ano: 2025 },
];

export function Acervo() {
  const [termo, buscar] = useState('');
  const [genero, escolher] = useState('Todos');
  const [inverter, ordenar] = useState(false);
  const itens = livros.filter(l => (genero === 'Todos' || genero === l.genero)
    && l.titulo.toLowerCase().includes(termo.toLowerCase()));
  if (inverter) itens.reverse();

  return (
    <LaviniListPanel title="Acervo" description={itens.length + (itens.length === 1 ? ' livro' : ' livros')}
      actions={<LaviniButton variant="ghost" size="sm" onClick={() => ordenar(!inverter)}
        icon={inverter ? <ArrowDownAZ /> : <ArrowUpZA />}>{inverter ? 'A a Z' : 'Z a A'}</LaviniButton>}
      filters={<>
        <LaviniFilterBar compact role="group" aria-label="Gênero">
          {['Todos', 'Conto', 'Poesia'].map(tipo => (
            <LaviniFilterOption key={tipo} active={genero === tipo} onClick={() => escolher(tipo)}>{tipo}</LaviniFilterOption>
          ))}
        </LaviniFilterBar>
        <LaviniInput aria-label="Título" startIcon={<Search />} placeholder="Buscar por título" clearable
          reserveMessage={false} value={termo} onChange={e => buscar(e.target.value)} />
      </>}>
      <LaviniTable label="Livros do acervo">
        <thead><tr><th scope="col">Título</th><th scope="col">Gênero</th><th scope="col">Ano</th></tr></thead>
        <tbody>
          {itens.map(l => <tr key={l.titulo}><th scope="row">{l.titulo}</th><td>{l.genero}</td><td>{l.ano}</td></tr>)}
          {!itens.length && <tr><td colSpan={3}>Nenhum livro encontrado.</td></tr>}
        </tbody>
      </LaviniTable>
    </LaviniListPanel>
  );
}

export function Oficinas() {
  return (
    <LaviniListPanel title="Feira de ciências" description="2 oficinas">
      <LaviniTable label="Oficinas de sábado" density="compact">
        <thead><tr><th scope="col">Oficina</th><th scope="col">Horário</th></tr></thead>
        <tbody>
          <tr><th scope="row">Terrário aberto</th><td>9h30</td></tr>
          <tr><th scope="row">Tinta de flores</th><td>14h</td></tr>
        </tbody>
      </LaviniTable>
    </LaviniListPanel>
  );
}
