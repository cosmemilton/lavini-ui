import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { cx } from '../../internal/cx';

const points = ['base', 'sm', 'md', 'lg', 'xl'] as const;
export type LaviniMetricGridColumns = Partial<Record<typeof points[number], number>>;

export type LaviniMetricGridProps = ComponentProps<'section'> & {
  label: string;
  columns?: LaviniMetricGridColumns;
};

export type LaviniMetricProps = ComponentProps<'div'> & {
  label: ReactNode;
  value: ReactNode;
  detail?: ReactNode;
};

/** Os pontos de quebra usam a largura disponível na folha. */
export function LaviniMetricGrid({
  label, columns = { base: 1, sm: 2, xl: 4 }, className, style, children, ...props
}: LaviniMetricGridProps) {
  const sizes: Record<string, number> = {};
  let last = 1;
  for (const point of points) {
    const n = columns[point];
    if (n && Number.isFinite(n)) last = Math.max(1, Math.floor(n));
    sizes['--lavini-metric-grid-' + point] = last;
  }
  return (
    <section aria-label={label} {...props} className={cx('lavini-metric-grid', className)}
      style={{ ...sizes, ...style } as CSSProperties}>
      <h2 className="lavini-kicker">{label}</h2>
      <div className="lavini-metric-grid-cells" data-base={sizes['--lavini-metric-grid-base']}>{children}</div>
    </section>
  );
}

/** Indicador simples para a folha, sem moldura própria. */
export function LaviniMetric({ label, value, detail, className, ...props }: LaviniMetricProps) {
  return (
    <div {...props} className={cx('lavini-metric-grid-item', className)}>
      <span className="lavini-metric-grid-label">{label}</span>
      <strong className="lavini-metric-grid-value">{value}</strong>
      {detail != null && <span className="lavini-metric-grid-detail">{detail}</span>}
    </div>
  );
}
