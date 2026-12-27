import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniSummaryList } from './summary-list';

export const props: Prop[] = [
  { nome: 'layout="definitions"', tipo: 'definitions', descricao: 'Lista de definições em duas colunas, sem a moldura do resumo.' },

  { nome: 'items', tipo: 'LaviniSummaryListItem[]', obrigatoria: true, descricao: 'Pares de label e value, com id, tone e emphasis opcionais.' },
  { nome: 'layout', tipo: "'rows' | 'stacked'", padrao: "'rows'", descricao: 'Alinha os valores à direita ou sob os rótulos.' },
  { nome: 'columns', tipo: 'number', padrao: '1', descricao: 'Pares por linha. Em telas de até 40rem, usa uma coluna.' },
  { nome: 'divided', tipo: 'boolean', padrao: 'true', descricao: 'Separa fileiras com um fio fino.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Revisão do empréstimo', largura: 'curta', render: Emprestimo },
  { titulo: 'Ficha da exposição', largura: 'media', render: Exposicao },
  { titulo: 'Custos do jornal', largura: 'curta', render: Orcamento },
  { titulo: 'Lista de definições', largura: 'media', render: Definicoes },
];

export function Miniatura() {
  return (
    <LaviniSummaryList style={{ width: '18rem' }} items={[
      { label: 'Acervo', value: 'Herbário' },
      { label: 'Amostras', value: '128' },
      { label: 'Revisão', value: 'Concluída', tone: 'success' },
    ]} />
  );
}

export function Emprestimo() {
  return (
    <LaviniSummaryList aria-label="Dados do empréstimo" items={[
      { label: 'Título', value: 'O jardim secreto' },
      { label: 'Acervo', value: 'Literatura' },
      { label: 'Retirada', value: '4 de abril' },
      { label: 'Devolução', value: '18 de abril', tone: 'plum', emphasis: true },
    ]} />
  );
}

export function Exposicao() {
  return (
    <LaviniSummaryList columns={2} layout="stacked" items={[
      { label: 'Exposição', value: 'Flores do pátio' },
      { label: 'Local', value: 'Jardim da escola' },
      { label: 'Abertura', value: 'Sexta, às 15h' },
      { label: 'Entrada', value: 'Gratuita', tone: 'plum', emphasis: true },
    ]} />
  );
}

export function Orcamento() {
  return (
    <LaviniSummaryList divided={false} items={[
      { label: 'Papel reciclado', value: 'R$ 84,00' },
      { label: 'Impressão', value: 'R$ 96,00' },
      { label: 'Verba disponível', value: 'R$ 160,00' },
      { label: 'Valor em falta', value: 'R$ 20,00', tone: 'danger', emphasis: true },
    ]} />
  );
}


export function Definicoes() {
  return <LaviniSummaryList layout="definitions" divided={false} items={[{label:'React',value:'Biblioteca de interface'},{label:'CSS',value:'Estilos da aplicação'}]} />;
}
