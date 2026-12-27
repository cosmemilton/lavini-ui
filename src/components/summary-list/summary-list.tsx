import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../internal/cx';

export type LaviniSummaryTone = 'default' | 'plum' | 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export type LaviniSummaryListItem = {
  id?: string | number;
  label: ReactNode;
  value: ReactNode;
  tone?: LaviniSummaryTone;
  emphasis?: boolean;
};

export type LaviniSummaryListProps = Omit<ComponentProps<'dl'>, 'children'> & {
  items: readonly LaviniSummaryListItem[];
  layout?: 'rows' | 'stacked' | 'definitions';
  columns?: number;
  divided?: boolean;
};

export function LaviniSummaryList({
  items, layout = 'rows', columns = 1, divided = true, className, style, ...props
}: LaviniSummaryListProps) {
  const count = Math.min(Math.max(1, Math.floor(columns) || 1), items.length || 1);
  return (
    <dl
      className={cx('lavini-summary-list', className)}
      data-layout={layout}
      data-divided={divided || undefined}
      style={{ ...{ '--lavini-summary-cols': count }, ...style }}
      {...props}
    >
      {items.map(({ id, label, value, tone = 'default', emphasis }, index) => (
        <div className="lavini-summary-list-pair" data-first-row={index < count || undefined} key={id ?? index}>
          <dt className="lavini-summary-list-label">{label}</dt>
          <dd className="lavini-summary-list-value" data-tone={tone} data-emphasis={emphasis || undefined}>
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
