import type { LaviniDensity } from '../theme-provider/config';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { cx } from '../../internal/cx';

export type LaviniTableProps = ComponentProps<'table'> & {
  caption?: ReactNode;
  density?: LaviniDensity;
  label?: string;
  scrollable?: boolean;
  appearance?: 'default' | 'reference';
  tableMinWidth?: CSSProperties['minWidth'];
};

/** Os atributos nativos e a ref acompanham a tabela, inclusive dentro da região rolável. */
export function LaviniTable({
  children, caption, density, label, scrollable, appearance = 'default', tableMinWidth, className, style, ...props
}: LaviniTableProps) {
  const table = (
    <table data-appearance={appearance} data-lavini-density={density} aria-label={label} {...props}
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


export type LaviniReferenceColumn = { key: string; label: string; width?: CSSProperties['width']; rowHeader?: boolean; };
export type LaviniReferenceRow = { id: string; cells: Record<string, ReactNode>; };
export function LaviniReferenceTable({ columns, rows, ...props }: Omit<LaviniTableProps, 'children' | 'appearance'> & {
  columns: readonly LaviniReferenceColumn[]; rows: readonly LaviniReferenceRow[];
}) {
  return <LaviniTable {...props} appearance="reference" role="table">
    <thead role="rowgroup"><tr role="row">{columns.map(column => <th key={column.key} scope="col" role="columnheader" style={{ width: column.width }}>{column.label}</th>)}</tr></thead>
    <tbody role="rowgroup">{rows.map(row => <tr key={row.id} role="row">{columns.map(column => column.rowHeader ?
      <th key={column.key} scope="row" role="rowheader">{row.cells[column.key]}</th> :
      <td key={column.key} data-label={column.label} role="cell">{row.cells[column.key]}</td>)}</tr>)}</tbody>
  </LaviniTable>;
}
