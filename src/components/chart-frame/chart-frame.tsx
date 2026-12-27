import type { ComponentProps, ReactNode } from 'react';
import { ChartNoAxesColumn, Leaf, Table2, Unplug } from 'lucide-react';
import { cx } from '../../internal/cx';
import { Blossom } from '../../internal/blossom';
import { LaviniIcon } from '../icon';
import { ChartReader, type ChartReading } from './reader';

export type LaviniChartLegendItem = {
  id?: string | number;
  label: ReactNode;
  value?: ReactNode;
  marker?: 'dot' | 'line' | 'dashed';
  tone?: string;
  color?: string;
};

export type LaviniChartTable = {
  caption?: ReactNode;
  columns: readonly { key: string; label: ReactNode }[];
  rows: readonly Record<string, ReactNode>[];
};

export type LaviniChartFrameProps = Omit<ComponentProps<'div'>, 'title'> & {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  hint?: ReactNode;
  height?: number | string;
  legend?: readonly LaviniChartLegendItem[];
  legendLayout?: 'inline' | 'list';
  legendPosition?: 'header' | 'footer' | 'none';
  table?: LaviniChartTable;
  defaultView?: 'chart' | 'table';
  showAccessibleTable?: boolean;
  tableLabel?: string;
  chartLabel?: string;
  readings?: readonly ChartReading[];
  loading?: boolean;
  loadingMessage?: ReactNode;
  loadingState?: ReactNode;
  empty?: boolean;
  emptyMessage?: ReactNode;
  emptyState?: ReactNode;
  error?: boolean;
  errorMessage?: ReactNode;
  errorState?: ReactNode;
};

function Legend({ legend, legendLayout = 'inline' }: LaviniChartFrameProps) {
  if (!legend?.length) return null;
  return (
    <ul className="lavini-chart-frame-legend" data-layout={legendLayout}>
      {legend.map(({ id, label, value, marker = 'dot', color, tone }, i) => (
        <li key={id ?? i}>
          <span aria-hidden="true" data-marker={marker}
            style={{ color: seriesColor(i, color ?? tone) }} />
          <span>{label}</span>
          {value != null && <strong>{value}</strong>}
        </li>
      ))}
    </ul>
  );
}

// Só as cinco tintas calibradas são aceitas como substituição na legenda.
export function seriesColor(index: number, input?: string) {
  const token = input?.match(/^(?:var\()?--lavini-chart-([1-5])\)?$/);
  return 'var(--lavini-chart-' + (token?.[1] ?? index % 5 + 1) + ')';
}

function Values({ table, fallback }: { table: LaviniChartTable; fallback: ReactNode }) {
  return (
    <div className="lavini-chart-frame-values">
      <table>
        <caption className="lavini-sr-only">{table.caption ?? fallback}</caption>
        <thead><tr>
          {table.columns.map(col => <th scope="col" key={col.key}>{col.label}</th>)}
        </tr></thead>
        <tbody>
          {table.rows.map((row, i) => <tr key={i}>
            {table.columns.map(({ key }, j) => j
              ? <td key={key}>{row[key]}</td>
              : <th scope="row" key={key}>{row[key]}</th>)}
          </tr>)}
        </tbody>
      </table>
    </div>
  );
}

/** O controle nativo alterna as duas leituras mesmo antes da hidratação. */
export function LaviniChartFrame({
  title, description, actions, hint, height, legend, legendLayout, legendPosition = 'footer',
  table, defaultView = 'chart', showAccessibleTable = true, tableLabel = 'Tabela', chartLabel = 'Gráfico', readings,
  loading, empty, error, loadingMessage = 'Reunindo os dados…', emptyMessage = 'Ainda não há dados',
  errorMessage = 'Não foi possível consultar os dados', loadingState, errorState, emptyState,
  className, children, ...props
}: LaviniChartFrameProps) {
  const state = loading ? 'loading' : error ? 'error' : empty ? 'empty' : undefined;
  const hasTable = !state && showAccessibleTable && table;
  const key = <Legend legend={legend} legendLayout={legendLayout} />;
  return (
    <div {...props} className={cx('lavini-chart-frame', className)} aria-busy={loading || undefined}>
      {(title != null || description != null || actions || hasTable) &&
        <div className="lavini-chart-frame-head">
          {(title != null || description != null) && <div className="lavini-chart-frame-heading">
            {title != null && <h3>{title}</h3>}
            {description != null && <div className="lavini-chart-frame-description">{description}</div>}
          </div>}
          {actions}
          {hasTable && <details className="lavini-chart-frame-toggle" open={defaultView === 'table'}>
            <summary className="lavini-focusable">
              <span><Table2 aria-hidden="true" />{tableLabel}</span>
              <span><ChartNoAxesColumn aria-hidden="true" />{chartLabel}</span>
            </summary>
          </details>}
        </div>}
      {state ? (
        <div className="lavini-chart-frame-state" data-state={state} role="status" style={{ minHeight: height }}>
          {(loading ? loadingState : error ? errorState : emptyState) ?? <>
            {loading ? <Blossom spinning size={38} /> :
              <LaviniIcon size={30}>{error ? <Unplug /> : <Leaf />}</LaviniIcon>}
            <span>{loading ? loadingMessage : error ? errorMessage : emptyMessage}</span>
          </>}
        </div>
      ) : <>
        <div className="lavini-chart-frame-visual">
          {legendPosition === 'header' && key}
          <div className="lavini-chart-frame-plot" style={{ height }}>
            {readings?.length
              ? <ChartReader items={readings} label={typeof title === 'string' ? title : chartLabel} sideTip>
                  {children}
                </ChartReader>
              : children}
          </div>
          {legendPosition === 'footer' && key}
        </div>
        {hasTable && <Values table={hasTable} fallback={title ?? tableLabel} />}
        {hint != null && <div className="lavini-chart-frame-hint">{hint}</div>}
      </>}
    </div>
  );
}
