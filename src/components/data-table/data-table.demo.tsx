import { useState } from 'react';
import { Search } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniBadge } from '../badge';
import { LaviniInput } from '../input';
import { LaviniDataTable, type LaviniDataTableColumn, type LaviniDataTableSort } from '../data-table';

export const props: Prop[] = [
  { nome: 'data / columns', tipo: 'LaviniRow[] / LaviniDataTableColumn<LaviniRow>[]', descricao: 'Registros e definição das colunas. Cabeçalhos longos terminam em reticências e mostram o texto completo ao passar o mouse; células e ordenação permanecem independentes.' },
  { nome: 'rowKey', tipo: '(row, index) => string', descricao: 'Identificador estável de cada registro.' },
  { nome: 'title / description / header', tipo: 'ReactNode', descricao: 'Título, descrição e conteúdo acima do título.' },
  { nome: 'actions / toolbar', tipo: 'ReactNode', descricao: 'Ações ao lado do título e barra de busca ou filtros.' },
  { nome: 'tableKey', tipo: 'string', descricao: 'Habilita a escolha de colunas e grava a preferência neste navegador.' },
  { nome: 'columnsLabel / rowsPerPageLabel', tipo: 'string', padrao: 'Colunas / Por página', descricao: 'Rótulos da escolha de colunas e do tamanho de página.' },
  { nome: 'rangeLabel', tipo: '(from, to, total) => ReactNode', descricao: 'Formata o intervalo de linhas exibido na página.' },
  { nome: 'sortKey / sortDirection', tipo: "string / 'asc' | 'desc'", descricao: 'Ordem controlada. Para iniciar a ordem local use defaultSortKey e defaultSortDirection.' },
  { nome: 'page / rowsPerPage', tipo: 'number', descricao: 'Página a partir de 1 e tamanho controlados. Os padrões locais são defaultPage e defaultRowsPerPage.' },
  { nome: 'rowsPerPageOptions', tipo: 'number[]', descricao: 'Tamanhos disponíveis. Uma lista vazia mantém o tamanho fixo.' },
  { nome: 'pagination', tipo: 'boolean', padrao: 'true', descricao: 'Mostra o paginador e recorta as linhas no modo local.' },
  { nome: 'manualSorting / manualPagination', tipo: 'boolean', descricao: 'Usa a ordem ou a página recebida do servidor. Informe totalRows para calcular o número de páginas.' },
  { nome: 'onPageChange / onRowsPerPageChange', tipo: '(value: number) => void', descricao: 'Recebem a nova página e o novo tamanho.' },
  { nome: 'onSortChange', tipo: '(sort: LaviniDataTableSort) => void', descricao: 'Entrega chave e direção da próxima ordenação.' },
  { nome: 'selectedRowKey / defaultSelectedRowKey', tipo: 'string | null', descricao: 'Chave selecionada de forma controlada ou inicial.' },
  { nome: 'onRowClick / onSelectedRowKeyChange', tipo: '(row) => void / (key) => void', descricao: 'Recebem o registro acionado e a chave selecionada. A chave nula fecha o detalhe.' },
  { nome: 'renderSelectedRowDetail', tipo: '(row: LaviniRow) => ReactNode', descricao: 'Abre o detalhe na linha selecionada. detailPanelEnabled permite desativá-lo.' },
  { nome: 'detailBridge / detailPanelWidth', tipo: 'boolean / string | number', descricao: 'Conector e largura máxima do painel de detalhe.' },
  { nome: 'rowActionLabel', tipo: '(row: LaviniRow, index: number) => string', descricao: 'Nome acessível do botão de seleção da linha.' },
  { nome: 'detailEmptyMessage', tipo: 'ReactNode', descricao: 'Conteúdo do painel quando a linha não tem detalhe.' },
  { nome: 'tableClassName / detailPanelClassName', tipo: 'string', descricao: 'Classes adicionais da tabela e do painel de detalhe.' },
  { nome: 'fullWidth', tipo: 'boolean', padrao: 'true', descricao: 'Ocupa a largura disponível para a tabela.' },
  { nome: 'emptyMessage / emptyActionLabel', tipo: 'string', descricao: 'Mensagem que substitui emptyTitle e rótulo do botão de recuperação.' },
  { nome: 'loading / loadingMessage', tipo: 'boolean / string', descricao: 'Exibe o estado de carregamento.' },
  { nome: 'emptyTitle / emptyDescription / emptyIcon', tipo: 'string / string / ReactNode', descricao: 'Personaliza a ausência de dados. onEmptyAction e emptyActionLabel definem uma ação.' },
  { nome: 'density / zebra', tipo: "'comfortable' | 'compact' | 'dense' / boolean", descricao: 'Espaçamento e alternância de linhas.' },
  { nome: 'tableMinWidth / scrollAreaLabel', tipo: 'string | number / string', descricao: 'Ativa a rolagem interna com largura mínima e nome acessível. Sem largura mínima as linhas se adaptam ao espaço.' },
];

const canteiros = [
  { id: 'A', planta: 'Manjericão', turma: '6º A', mudas: 24, local: 'Sol da manhã, perto da biblioteca.' },
  { id: 'B', planta: 'Hortelã', turma: '7º A', mudas: 18, local: 'Meia-sombra, junto ao bebedouro do pátio.' },
  { id: 'C', planta: 'Alecrim', turma: '6º B', mudas: 16, local: 'Sol pleno, ao lado da quadra.' },
  { id: 'D', planta: 'Capim-santo', turma: '7º B', mudas: 12, local: 'Sol pleno, junto ao portão.' },
  { id: 'E', planta: 'Coentro', turma: '8º A', mudas: 20, local: 'Sol da manhã, na varanda.' },
];

const colunas: LaviniDataTableColumn<typeof canteiros[number]>[] = [
  { key: 'planta', header: 'Espécie', sortable: true, hideable: false, footer: 'Toda a horta' },
  { key: 'turma', header: 'Turma', render: row => <LaviniBadge variant="outline">{row.turma}</LaviniBadge> },
  { key: 'mudas', header: 'Mudas', sortable: true, align: 'right',
    footer: canteiros.reduce((soma, row) => soma + row.mudas, 0) },
  { key: 'id', header: 'Canteiro', defaultHidden: true },
];

export function Miniatura() {
  return <LaviniDataTable density="compact" pagination={false} data={canteiros.slice(0, 2)} rowKey={row => row.id}
    columns={[{ key: 'planta', header: 'Espécie', sortable: true },
      { key: 'mudas', header: 'Mudas', align: 'right' }]} defaultSortKey="planta" />;
}

export function ComDetalhe() {
  return (
    <LaviniDataTable title={<>Horta da <em>escola</em></>} description="Mudas por canteiro e turma responsável."
      tableKey="horta" data-abrir="click" data={canteiros} columns={colunas} rowKey={row => row.id}
      defaultSelectedRowKey="B" defaultRowsPerPage={3} rowsPerPageOptions={[3, 5]}
      rowActionLabel={row => 'Detalhes de ' + row.planta}
      renderSelectedRowDetail={row => <><strong>Canteiro {row.id}</strong> · {row.local}</>} />
  );
}

export function ComBusca() {
  const [busca, definirBusca] = useState('salsa');
  const resultado = canteiros.filter(row => row.planta.toLowerCase().includes(busca.trim().toLowerCase()));
  return (
    <LaviniDataTable title="Localizar espécie" data={resultado} rowKey={row => row.id} pagination={false}
      columns={[{ key: 'planta', header: 'Espécie' }, { key: 'local', header: 'Localização' }]}
      toolbar={<LaviniInput aria-label="Espécie" value={busca} startIcon={<Search />}
        onChange={event => definirBusca(event.target.value)} />}
      emptyTitle="Espécie não encontrada" emptyDescription="Busque pelo nome popular da planta."
      emptyActionLabel="Mostrar todas" onEmptyAction={() => definirBusca('')} />
  );
}

const compras = [
  { produto: 'Terra vegetal', centavos: 2400 },
  { produto: 'Pá de jardim', centavos: 1250 },
  { produto: 'Sementes', centavos: 800 },
];

export function ComMoeda() {
  const [ordem, ordenar] = useState<LaviniDataTableSort>({ key: 'custo', direction: 'asc' });
  const reais = (n: number) => (n / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  return (
    <LaviniDataTable title="Compras do mês" data={compras} rowKey={row => row.produto}
      pagination={false} sortKey={ordem.key} sortDirection={ordem.direction} onSortChange={ordenar}
      columns={[
        { key: 'produto', header: 'Material', sortable: true, footer: 'Total' },
        { key: 'custo', header: 'Custo', align: 'right', sortable: true,
          sortValue: row => row.centavos, render: row => reais(row.centavos),
          footer: reais(compras.reduce((total, row) => total + row.centavos, 0)) },
      ]} />
  );
}

export function CabecalhosLongos() {
  const registros = [
    { id: '103', cliente: 'Maria Silva', vencimento: '28/12/2026', total: 152.5 },
    { id: '101', cliente: 'João Santos', vencimento: '05/01/2027', total: 42 },
    { id: '102', cliente: 'Ana Costa', vencimento: '09/01/2027', total: 98.7 },
  ];
  return <LaviniDataTable title="Contas a receber" density="dense" pagination={false}
    data={registros} rowKey={row => row.id} tableMinWidth="25rem" columns={[
      { key: 'id', header: 'Documento fiscal número', sortable: true },
      { key: 'cliente', header: 'Nome completo do cliente' },
      { key: 'vencimento', header: <>Data de <strong>vencimento</strong> do título</>, sortable: true },
      { key: 'total', header: 'Total', align: 'right', sortable: true,
        render: row => row.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) },
    ]} />;
}

export const exemplos: Exemplo[] = [
  { titulo: 'Canteiros com detalhe e escolha de colunas', largura: 'cheia', render: ComDetalhe },
  { titulo: 'Busca com recuperação do estado vazio', largura: 'media', render: ComBusca },
  { titulo: 'Ordenação controlada por valor em centavos', largura: 'media', render: ComMoeda },
  { titulo: 'Cabeçalhos longos em uma linha', largura: 'media', render: CabecalhosLongos,
    nota: 'O texto que não cabe termina em reticências. Passe o mouse sobre o rótulo truncado para ler o texto completo; os controles de ordenação continuam acessíveis.' },
];
