import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniDonutChart } from './donut-chart';

export const props: Prop[] = [
  { nome: 'data', tipo: 'LaviniDonutChartDataPoint[]', obrigatoria: true, descricao: 'Categorias com id, label e value absoluto. Valores negativos ou não finitos são descartados.' },
  { nome: 'variant', tipo: 'continuous | segmented', padrao: 'continuous', descricao: 'O modo segmentado arredonda as pontas e aumenta o intervalo entre as fatias.' },
  { nome: 'title, description, actions', tipo: 'ReactNode', descricao: 'Título, descrição e ações no cabeçalho.' },
  { nome: 'height', tipo: 'number | string', padrao: '246', descricao: 'Diâmetro máximo em pixels ou unidades CSS.' },
  { nome: 'totalLabel', tipo: 'string', padrao: 'Total', descricao: 'Unidade no centro do anel.' },
  { nome: 'valueFormat', tipo: '(value: number) => string', descricao: 'Formata o total e cada valor absoluto na legenda, balão e tabela.' },
  { nome: 'legendLayout', tipo: 'inline | list', padrao: 'inline', descricao: 'Etiquetas ou linhas com valor e percentual.' },
  { nome: 'legendPosition', tipo: 'header | footer | none', padrao: 'footer', descricao: 'Posição da legenda.' },
  { nome: 'accessibleTableLabel', tipo: 'ReactNode', descricao: 'Nome da tabela acessível.' },
  { nome: 'showAccessibleTable', tipo: 'boolean', padrao: 'true', descricao: 'Inclui a tabela e o botão para alternar a leitura.' },
  { nome: 'categoryLabel, valueLabel, percentLabel', tipo: 'string', descricao: 'Cabeçalhos da tabela.' },
  { nome: 'loading, loadingMessage, loadingState', tipo: 'boolean, ReactNode, ReactNode', descricao: 'Carregamento e conteúdo alternativo.' },
  { nome: 'emptyMessage, emptyState', tipo: 'ReactNode', descricao: 'Mensagem ou conteúdo para um total igual a zero.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Estante da turma', nota: 'Passe o cursor pelo anel ou use as setas para consultar cada gênero.', largura: 'media', render: Estante },
  { titulo: 'Canteiros em uso', largura: 'curta', render: Horta },
  { titulo: 'Uma categoria com registros', largura: 'curta', render: Plantio },
  { titulo: 'À espera de votos', largura: 'curta', render: Votacao },
];

const acervo = [
  { id: 'contos', label: 'Contos', value: 48 },
  { id: 'poesia', label: 'Poesia', value: 36 },
  { id: 'cronicas', label: 'Crônicas', value: 21 },
  { id: 'romances', label: 'Romances', value: 15 },
];

export function Miniatura() {
  return <LaviniDonutChart data={acervo} variant="segmented" totalLabel="livros" height={148}
    style={{ width: 256 }} legendPosition="none" showAccessibleTable={false} />;
}

export function Estante() {
  return <LaviniDonutChart title="Estante do clube" description="Livros por gênero no primeiro semestre."
    variant="segmented" totalLabel="livros" data={acervo} legendLayout="list"
    accessibleTableLabel="Gêneros do acervo" />;
}

export function Horta() {
  return <LaviniDonutChart title="Área cultivada" totalLabel="de horta" legendPosition="header"
    valueFormat={value => value.toLocaleString('pt-BR') + ' m²'}
    data={[
      { id: 'ervas', label: 'Ervas', value: 8 },
      { id: 'verduras', label: 'Verduras', value: 12 },
    ]} />;
}

export function Plantio() {
  return <LaviniDonutChart title="Sementes do mês" totalLabel="sementes" variant="segmented"
    legendLayout="list" data={[
      { id: 'girassol', label: 'Girassol', value: 36 },
      { id: 'cravo', label: 'Cravo', value: 0 },
    ]} />;
}

export function Votacao() {
  return <LaviniDonutChart title="Próxima leitura" data={[]} emptyMessage="A votação abre na sexta-feira." />;
}
