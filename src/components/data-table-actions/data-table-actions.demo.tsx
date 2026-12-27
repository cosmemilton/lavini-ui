import { useState } from 'react';
import { CheckCheck, Library, RotateCcw } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniCheckbox } from '../checkbox';
import { LaviniDataTable } from '../data-table';
import { LaviniDataTableActions } from '../data-table-actions';

export const props: Prop[] = [
  { nome: 'children', tipo: 'ReactNode', descricao: 'Ações da tabela em repouso.' },
  { nome: 'selectedCount', tipo: 'number', padrao: '0', descricao: 'Acima de zero mostra a barra de seleção na base da LaviniDataTable.' },
  { nome: 'selection', tipo: 'ReactNode', descricao: 'Ações para os registros marcados. Usa children se omitido.' },
  { nome: 'countLabel', tipo: '(count: number) => ReactNode', descricao: 'Texto após o número de registros marcados.' },
  { nome: 'onClearSelection', tipo: '() => void', descricao: 'Mostra o botão de cancelar a seleção e recebe o clique.' },
  { nome: 'clearLabel', tipo: 'string', padrao: 'Limpar seleção', descricao: 'Nome acessível do botão de cancelar.' },
];

const livros = [
  { id: 'a', titulo: 'O pomar de vidro' },
  { id: 'b', titulo: 'A menina e a maré' },
  { id: 'c', titulo: 'Histórias do quintal' },
];

export function Miniatura() {
  return (
    <LaviniDataTableActions selectedCount={2} selection={
      <LaviniButton size="sm" shape="pill" icon={<Library />}>Devolver</LaviniButton>
    } />
  );
}

export function EmLote() {
  const [pendentes, atualizar] = useState(livros);
  const [marcados, selecionar] = useState(['a', 'c']);

  function devolver() {
    atualizar(pendentes.filter(row => !marcados.includes(row.id)));
    selecionar([]);
  }

  return (
    <LaviniDataTable title={<>Livros <em>emprestados</em></>} data={pendentes}
      rowKey={row => row.id} pagination={false}
      emptyTitle="Todos os livros foram devolvidos" emptyActionLabel="Reiniciar empréstimos"
      onEmptyAction={() => atualizar(livros)}
      columns={[
        { key: 'titulo', header: 'Livro', render: row => (
          <LaviniCheckbox label={row.titulo} checked={marcados.includes(row.id)}
            onCheckedChange={ativo => selecionar(ativo
              ? [...marcados, row.id] : marcados.filter(id => id !== row.id))} />
        ) },
        { key: 'id', header: 'Exemplar', align: 'right', render: row => 'CL · ' + row.id.toUpperCase() },
      ]}
      actions={pendentes.length > 0 && (
        <LaviniDataTableActions selectedCount={marcados.length} onClearSelection={() => selecionar([])}
          selection={<LaviniButton size="sm" icon={<Library />} onClick={devolver}>Devolver</LaviniButton>}>
          <LaviniButton size="sm" variant="secondary" icon={<CheckCheck />}
            onClick={() => selecionar(pendentes.map(row => row.id))}>Marcar todos</LaviniButton>
        </LaviniDataTableActions>
      )} />
  );
}

export function AcoesDaLista() {
  const [lista, definirLista] = useState(livros);
  return (
    <LaviniDataTable title="Ordem de leitura" data={lista} rowKey={row => row.id} pagination={false}
      columns={[
        { key: 'posicao', header: 'Vez', render: (_, i) => i + 1 },
        { key: 'titulo', header: 'Livro' },
      ]}
      actions={
        <LaviniDataTableActions>
          <LaviniButton size="sm" variant="secondary" icon={<RotateCcw />}
            disabled={lista === livros} onClick={() => definirLista(livros)}>Restaurar</LaviniButton>
          <LaviniButton size="sm" variant="soft" onClick={() => definirLista([...lista.slice(1), lista[0]])}>
            Próximo livro
          </LaviniButton>
        </LaviniDataTableActions>
      } />
  );
}

export const exemplos: Exemplo[] = [
  { titulo: 'Devolução em lote com seleção', largura: 'media', render: EmLote },
  { titulo: 'Ações da lista em repouso', largura: 'media', render: AcoesDaLista },
];
