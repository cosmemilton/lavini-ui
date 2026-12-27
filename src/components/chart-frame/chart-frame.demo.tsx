import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniChartFrame } from './chart-frame';

export const props: Prop[] = [
  { nome: 'title / description', tipo: 'ReactNode', descricao: 'Assunto, período e unidade da leitura.' },
  { nome: 'actions', tipo: 'ReactNode', descricao: 'Controles junto ao título.' },
  { nome: 'children', tipo: 'ReactNode', descricao: 'Desenho de sua visualização.' },
  { nome: 'height', tipo: 'number | string', descricao: 'Altura da área de desenho.' },
  { nome: 'hint', tipo: 'ReactNode', descricao: 'Conclusão breve sob o gráfico e a tabela.' },
  { nome: 'legend', tipo: 'LaviniChartLegendItem[]', descricao: 'Etiquetas com label, value e marker (dot, line ou dashed).' },
  { nome: 'legendPosition', tipo: "'header' | 'footer' | 'none'", padrao: "'footer'", descricao: 'Posição das etiquetas.' },
  { nome: 'legendLayout', tipo: "'inline' | 'list'", padrao: "'inline'", descricao: 'Etiquetas ou lista alinhada.' },
  { nome: 'readings', tipo: '{ label: string, value: ReactNode, text?: string, x?: number, y?: number }[]', descricao: 'Pontos de leitura por cursor e teclado. x é uma fração da largura.' },
  { nome: 'table', tipo: 'LaviniChartTable', descricao: 'Legenda, colunas com key e label e linhas indexadas pela chave.' },
  { nome: 'showAccessibleTable', tipo: 'boolean', padrao: 'true', descricao: 'Disponibiliza a tabela e a troca de visualização.' },
  { nome: 'defaultView', tipo: "'chart' | 'table'", padrao: "'chart'", descricao: 'Leitura inicial quando há tabela.' },
  { nome: 'tableLabel / chartLabel', tipo: 'string', padrao: 'Tabela / Gráfico', descricao: 'Rótulos para alternar entre as duas leituras.' },
  { nome: 'loading / empty / error', tipo: 'boolean', descricao: 'Substitui desenho e dados. Personalize a mensagem com o sufixo Message ou todo o conteúdo com State.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Duas medições por canteiro', largura: 'media', render: Canteiros,
    nota: 'Passe o cursor, use as setas ou abra a tabela para comparar as duas alturas.' },
  { titulo: 'Antes da primeira coleta', largura: 'curta', render: SemColeta },
  { titulo: 'Carregamento', largura: 'curta', render: Carregando },
  { titulo: 'Falha na consulta', largura: 'curta', render: Falha },
];

const mudas = [
  { nome: 'Ipê', abril: 16, maio: 36 },
  { nome: 'Ingá', abril: 28, maio: 52 },
  { nome: 'Oiti', abril: 24, maio: 40 },
  { nome: 'Jatobá', abril: 20, maio: 32 },
];

export function Canteiros() {
  return (
    <LaviniChartFrame title={<>Crescimento das <em>mudas</em></>} data-abrir="hover"
      description="Altura por espécie em cm"
      legend={[{ label: 'Abril' }, { label: 'Maio' }]}
      hint="O ingá cresceu 24 cm em um mês."
      readings={mudas.map(m => ({ label: m.nome, value: m.abril + ' → ' + m.maio + ' cm' }))}
      table={{ rows: mudas, caption: 'Altura em centímetros', columns: [
        { key: 'nome', label: 'Espécie' }, { key: 'abril', label: 'Abril' }, { key: 'maio', label: 'Maio' },
      ] }}>
      <svg width="100%" height="220" aria-hidden="true">
        {[0, 20, 40, 60].map(n => <g key={n}>
          <line x1="24" x2="100%" y1={193 - n * 3} y2={193 - n * 3} stroke="var(--lavini-chart-grid)" />
          <text y={197 - n * 3} fill="var(--lavini-ink-soft)" fontSize="12">{n}</text>
        </g>)}
        {mudas.map((m, i) => {
          const x = (i + .5) * 25 + '%';
          return <g key={m.nome}>
            <line x1={x} x2={x} y1={193 - m.abril * 3} y2={193 - m.maio * 3}
              stroke="var(--lavini-chart-axis)" strokeWidth="2" />
            <circle cx={x} cy={193 - m.abril * 3} r="5" fill="var(--lavini-chart-1)" />
            <circle cx={x} cy={193 - m.maio * 3} r="5" fill="var(--lavini-chart-2)" />
            <text x={x} y="215" textAnchor="middle" fill="var(--lavini-ink-soft)">{m.nome}</text>
          </g>;
        })}
      </svg>
    </LaviniChartFrame>
  );
}

export function SemColeta() {
  return <LaviniChartFrame title="Viveiro da escola" empty emptyMessage="Nenhuma muda medida neste mês." />;
}

export function Carregando() {
  return <LaviniChartFrame title="Altura por espécie" loading loadingMessage="Buscando as medições…" />;
}

export function Falha() {
  return <LaviniChartFrame title="Caderno de campo" error errorMessage="Não foi possível ler as medições." />;
}

export function Miniatura() {
  return (
    <LaviniChartFrame title="Viveiro" legend={[{ label: 'Abril' }, { label: 'Maio' }]}
      table={{ rows: mudas, columns: [{ key: 'nome', label: 'Espécie' }, { key: 'abril', label: 'Abril' },
        { key: 'maio', label: 'Maio' }] }}>
      <svg width="100%" height="55" aria-hidden="true">
        {mudas.map((m, i) => {
          const x = (i + .5) * 25 + '%';
          return <g key={m.nome}>
            <line x1={x} x2={x} y1={65 - m.abril} y2={65 - m.maio} stroke="var(--lavini-chart-axis)" strokeWidth="2" />
            <circle cx={x} cy={65 - m.abril} r="5" fill="var(--lavini-chart-1)" />
            <circle cx={x} cy={65 - m.maio} r="5" fill="var(--lavini-chart-2)" />
          </g>;
        })}
      </svg>
    </LaviniChartFrame>
  );
}
