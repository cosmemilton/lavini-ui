import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniLineChart } from './line-chart';

export const props: Prop[] = [
  { nome: 'data', tipo: 'LaviniLineChartDataPoint[]', obrigatoria: true, descricao: 'Pontos com label e value na ordem de leitura.' },
  { nome: 'title / description', tipo: 'ReactNode', descricao: 'Assunto e unidade das medições.' },
  { nome: 'curve', tipo: "'smooth' | 'linear'", padrao: "'smooth'", descricao: 'Curva suave ou segmentos retos entre observações.' },
  { nome: 'height', tipo: 'number', padrao: '250', descricao: 'Altura do desenho em pixels.' },
  { nome: 'showGrid / showLabels', tipo: 'boolean', padrao: 'true', descricao: 'Grade horizontal e textos dos eixos.' },
  { nome: 'valueFormat', tipo: '(value, point) => ReactNode', descricao: 'Formata o último ponto e os dados da tabela.' },
  { nome: 'tooltipFormat', tipo: '(point) => string', descricao: 'Texto da leitura por cursor ou teclado.' },
  { nome: 'legend', tipo: 'boolean | LaviniChartLegendItem[]', descricao: 'Identifica a série em etiquetas ou lista.' },
  { nome: 'accessibleTableLabel', tipo: 'ReactNode', descricao: 'Nome acessível da tabela.' },
  { nome: 'categoryLabel / valueLabel', tipo: 'string', descricao: 'Títulos das colunas.' },
  { nome: 'loading / empty / error', tipo: 'boolean', descricao: 'Estados e mensagens do LaviniChartFrame.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Leitura mês a mês', largura: 'media', render: Emprestimos,
    nota: 'Foque a curva com Tab. As setas percorrem os meses, Home e End vão aos extremos e Escape fecha o balão.' },
  { titulo: 'Segmentos retos e unidade própria', largura: 'media', render: Chuva },
  { titulo: 'Resumo sem eixos', largura: 'curta', render: Resumo },
];

const livros = [
  { label: 'Fev', value: 28 }, { label: 'Mar', value: 46 }, { label: 'Abr', value: 39 },
  { label: 'Mai', value: 58 }, { label: 'Jun', value: 64 }, { label: 'Jul', value: 35 },
  { label: 'Ago', value: 52 }, { label: 'Set', value: 76 },
];

export function Emprestimos() {
  return (
    <LaviniLineChart title={<>Livros <em>emprestados</em></>} description="Biblioteca · fevereiro a setembro"
      data={livros} data-abrir="hover" valueLabel="Livros" categoryLabel="Mês"
      tooltipFormat={p => p.value + ' empréstimos'} />
  );
}

export function Chuva() {
  return (
    <LaviniLineChart title="Chuva no jardim" description="Acumulado por dia" curve="linear"
      legend={[{ label: 'Pluviômetro da horta', marker: 'line' }]}
      data={[{ label: 'Seg', value: 8 }, { label: 'Ter', value: 22 }, { label: 'Qua', value: 4 },
        { label: 'Qui', value: 0 }, { label: 'Sex', value: 14 }]}
      valueFormat={n => n + ' mm'} valueLabel="Precipitação" categoryLabel="Dia" />
  );
}

export function Resumo() {
  return <LaviniLineChart title="Clube de leitura" data={livros} showGrid={false} showLabels={false}
    height={142} valueFormat={n => n + ' livros'} />;
}

export function Miniatura() {
  return <LaviniLineChart data={livros} height={144} showAccessibleTable={false} />;
}
