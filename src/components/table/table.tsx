import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { cx } from '../../internal/cx';

export type LaviniTableProps = ComponentProps<'table'> & {
  caption?: ReactNode;
  density?: 'compact' | 'comfortable';
  label?: string;
  scrollable?: boolean;
  tableMinWidth?: CSSProperties['minWidth'];
};

/** Os atributos nativos e a ref acompanham a tabela, inclusive dentro da região rolável. */
export function LaviniTable({
  children, caption, density, label, scrollable, tableMinWidth, className, style, ...props
}: LaviniTableProps) {
  const table = (
    <table data-lavini-density={density} aria-label={label} {...props}
      className={cx('lavini-table', className)} style={{ minWidth: tableMinWidth, ...style }}>
      {caption != null && <caption>{caption}</caption>}
      {children}
    </table>
  );

  if (!scrollable) return table;
  const region = label ?? props['aria-label'] ?? (typeof caption === 'string' ? caption : 'Tabela');
  return (
    <div className="lavini-table-scroll lavini-focusable" role="region" aria-label={region} tabIndex={0}>
      {table}
    </div>
  );
}
