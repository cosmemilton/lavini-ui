import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniBarChart } from './bar-chart';

export const props: Prop[] = [
  { nome: 'data', tipo: 'LaviniBarChartDataPoint[]', obrigatoria: true, descricao: 'Cada categoria tem label e value não negativo. color ou tone aceita um token de --lavini-chart-1 a --lavini-chart-5.' },
  { nome: 'title / description', tipo: 'ReactNode', descricao: 'Título e contexto da comparação.' },
  { nome: 'orientation', tipo: "'vertical' | 'horizontal'", padrao: "'vertical'", descricao: 'Prefira horizontal para nomes longos.' },
  { nome: 'height', tipo: 'number', padrao: '240', descricao: 'Altura do desenho vertical, em pixels.' },
  { nome: 'barThickness', tipo: 'LaviniBarChartThickness', padrao: "'md'", descricao: 'Na horizontal, xs, sm, md e lg medem 4, 8, 12 e 16 px. Aceita uma medida positiva em pixels.' },
  { nome: 'palette', tipo: "'single' | 'categorical'", padrao: "'single'", descricao: 'Usa a primeira tinta ou distribui as cinco tintas em ordem.' },
  { nome: 'showGrid', tipo: 'boolean', padrao: 'true', descricao: 'Exibe as linhas de referência.' },
  { nome: 'showValues', tipo: 'boolean', descricao: 'Acrescenta as outras quantidades ao destaque da maior barra.' },
  { nome: 'valueFormat', tipo: '(value, point) => ReactNode', descricao: 'Valor na barra, na legenda e na tabela.' },
  { nome: 'tooltipFormat', tipo: '(point) => string', descricao: 'Texto ao apontar ou focar.' },
  { nome: 'legend', tipo: 'boolean | LaviniChartLegendItem[]', descricao: 'Cria a legenda a partir dos dados ou recebe itens personalizados.' },
  { nome: 'legendLayout / legendPosition', tipo: "'inline' | 'list' / 'header' | 'footer' | 'none'", descricao: 'Organização e posição da legenda.' },
  { nome: 'accessibleTableLabel', tipo: 'ReactNode', descricao: 'Nome acessível da tabela.' },
  { nome: 'defaultView', tipo: "'chart' | 'table'", padrao: "'chart'", descricao: 'Escolhe a leitura exibida ao iniciar.' },
  { nome: 'loading / empty / error', tipo: 'boolean', descricao: 'Estados e mensagens do LaviniChartFrame.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'O maior valor em destaque', largura: 'media', render: Visitas },
  { titulo: 'Nomes longos na horizontal', largura: 'media', render: Oficinas },
  { titulo: 'Legenda por categoria', largura: 'media', render: Colheita },
  { titulo: 'Tabela como leitura inicial', largura: 'curta', render: Canteiros },
];

const visitas = [
  { label: 'Seg', value: 24 }, { label: 'Ter', value: 42 }, { label: 'Qua', value: 35 },
  { label: 'Qui', value: 58 }, { label: 'Sex', value: 46 }, { label: 'Sáb', value: 20 },
];

export function Visitas() {
  return (
    <LaviniBarChart title={<>Visitas ao <em>herbário</em></>} description="Público da semana de ciências"
      data={visitas} categoryLabel="Dia" valueLabel="Visitantes" data-abrir="hover"
      tooltipFormat={p => p.value + ' visitantes'} />
  );
}

export function Oficinas() {
  return (
    <LaviniBarChart title="Inscrições nas oficinas" orientation="horizontal" barThickness="sm"
      showValues valueLabel="Inscrições" categoryLabel="Oficina"
      data={[
        { label: 'Encadernação de cadernos de campo', value: 34 },
        { label: 'Fotografia de flores e sementes', value: 27 },
        { label: 'Cultivo de plantas medicinais', value: 18 },
        { label: 'Impressão botânica em tecido', value: 12 },
      ]} />
  );
}

export function Colheita() {
  return <LaviniBarChart title="Colheita da horta" palette="categorical" legend legendPosition="header"
    valueFormat={n => n + ' kg'} valueLabel="Peso" height={190}
    data={[{ label: 'Tomate', value: 18 }, { label: 'Cenoura', value: 14 }, { label: 'Pepino', value: 9 }]} />;
}

export function Canteiros() {
  return <LaviniBarChart title="Mudas por canteiro" defaultView="table"
    categoryLabel="Canteiro" valueLabel="Mudas" orientation="horizontal"
    data={[{ label: 'Hortelã', value: 18 }, { label: 'Manjericão', value: 24 }, { label: 'Alecrim', value: 16 }]} />;
}

export function Miniatura() {
  return <LaviniBarChart data={visitas} height={142} showAccessibleTable={false} />;
}
