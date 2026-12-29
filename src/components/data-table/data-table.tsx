'use client';

import { Fragment, isValidElement, useEffect, useId, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronDown, ChevronRight, FolderOpen } from 'lucide-react';
import { Blossom } from '../../internal/blossom';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';
import { LaviniButton } from '../button';
import { LaviniIcon } from '../icon';
import { LaviniPagination } from '../pagination';
import { LaviniSelect } from '../select';
import { LaviniTable } from '../table';
import { ColumnPicker, useColumns } from './columns';
import { HeaderLabel } from './header-label';
import type { LaviniDataTableColumn, LaviniDataTableProps } from './model';

const collator = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' });

function field<Row>(row: Row, key: string): unknown {
  return row?.[key as keyof Row];
}

function cell(value: unknown): ReactNode {
  if (value == null || isValidElement(value)) return value;
  return String(value);
}

function compare(a: unknown, b: unknown) {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  return collator.compare(String(a ?? ''), String(b ?? ''));
}

function positive(value: number) {
  return Number.isFinite(value) ? Math.max(1, Math.floor(value)) : 1;
}

export function LaviniDataTable<Row>({
  data, columns, rowKey, title, description, header, actions, toolbar,
  className, tableClassName, density, tableMinWidth, scrollAreaLabel, zebra, fullWidth = true,
  tableKey, columnsLabel = 'Colunas', 'data-abrir': opener,
  sortKey, sortDirection, defaultSortKey, defaultSortDirection = 'asc',
  onSortChange, manualSorting, pagination = true, manualPagination, totalRows, page, defaultPage = 1, onPageChange,
  rowsPerPage, defaultRowsPerPage = 10, rowsPerPageOptions = [10, 20, 50], onRowsPerPageChange,
  rowsPerPageLabel = 'Por página', rangeLabel = (a, b, total) => a + '–' + b + ' de ' + total,
  loading, loadingMessage = 'Carregando dados', emptyIcon, emptyMessage, emptyTitle = 'Nenhum registro',
  emptyDescription, emptyActionLabel = 'Limpar filtros', onEmptyAction,
  onRowClick, selectedRowKey, defaultSelectedRowKey, onSelectedRowKeyChange, rowActionLabel,
  renderSelectedRowDetail: renderDetail, detailPanelEnabled = !!renderDetail, detailPanelClassName, detailPanelWidth, detailBridge = true,
  detailEmptyMessage = 'Sem detalhes para esta linha.',
  ...props
}: LaviniDataTableProps<Row>) {
  const id = useId();
  const [selected, select] = useControllable(selectedRowKey, defaultSelectedRowKey ?? null, onSelectedRowKeyChange);
  const [sort, setSort] = useControllable(sortKey, defaultSortKey ?? null);
  const [direction, setDirection] = useControllable(sortDirection, defaultSortDirection);
  const [requested, setPage] = useControllable(page, defaultPage, onPageChange);
  const [pageSize, resize] = useControllable(rowsPerPage, defaultRowsPerPage, onRowsPerPageChange);
  const sizes = [...new Set([pageSize, ...rowsPerPageOptions].map(positive))].sort((a, b) => a - b);
  const size = positive(pageSize);
  const count = manualPagination ? totalRows ?? data.length : data.length;
  const pages = Math.max(1, Math.ceil(count / size));
  const current = Math.min(positive(requested), pages);
  const offset = pagination ? (current - 1) * size : 0;

  useEffect(() => {
    if (pagination && !loading && requested !== current) setPage(current);
  }, [current, requested, pagination, loading, setPage]);

  function order(key: string) {
    const next = sort === key && direction === 'asc' ? 'desc' : 'asc';
    setSort(key);
    setDirection(next);
    setPage(1);
    onSortChange?.({ key, direction: next });
  }

  const prefs = useColumns(columns, tableKey);
  const visible = prefs.visible;
  const rows = data.map((row, index) => ({ row, key: rowKey(row, index), index }));
  const sorted = columns.find(c => c.key === sort);
  if (sorted && !manualSorting) {
    const get = sorted.sortValue ?? ((row: Row) => field(row, sorted.key));
    rows.sort((a, b) => compare(get(a.row), get(b.row)) * (direction === 'asc' ? 1 : -1));
  }
  const slice = pagination && !manualPagination ? rows.slice(offset, offset + size) : rows;
  const interactive = !!(detailPanelEnabled || onRowClick || onSelectedRowKeyChange);
  const name = scrollAreaLabel ?? (typeof title === 'string' ? title : 'Dados');
  const empty = !slice.length || !visible.length;

  function sortHeader(column: LaviniDataTableColumn<Row>) {
    const active = sort === column.key;
    const Mark = active ? direction === 'asc' ? ArrowUp : ArrowDown : ArrowUpDown;
    return (
      <th key={column.key} scope="col" className={column.headerClassName} style={{ textAlign: column.align }}
        data-sortable={column.sortable || undefined}
        aria-sort={active ? direction === 'asc' ? 'ascending' : 'descending' : undefined}>
        {column.sortable
          ? <LaviniButton unstyled className="lavini-data-table-sort" onClick={() => order(column.key)}>
              <HeaderLabel>{column.header}</HeaderLabel><Mark size={14} aria-hidden />
            </LaviniButton>
          : <HeaderLabel>{column.header}</HeaderLabel>}
      </th>
    );
  }

  return (
    <div {...props} className={cx('lavini-data-table', className)} data-lavini-density={density}
      data-zebra={zebra || undefined} data-fit={!fullWidth || undefined} aria-busy={loading || undefined}>
      {(header != null || title != null || description != null) && (
        <div className="lavini-data-table-heading">
          {header}
          {title != null && <h3 className="lavini-data-table-title">{title}</h3>}
          {description != null && <div className="lavini-data-table-description">{description}</div>}
        </div>
      )}
      {actions}
      {tableKey && columns.length > 0 && <ColumnPicker {...prefs} label={columnsLabel} opener={opener} />}
      {toolbar != null && <div className="lavini-data-table-toolbar">{toolbar}</div>}
      {loading || empty ? (
        <div role="status" className="lavini-data-table-state">
          {loading ? <><Blossom spinning size={36} />{loadingMessage}</> : <>
            {emptyIcon ?? <LaviniIcon size={27}><FolderOpen /></LaviniIcon>}
            <span className="lavini-data-table-title">{emptyMessage ?? emptyTitle}</span>
            {emptyDescription && <span>{emptyDescription}</span>}
            {onEmptyAction && <LaviniButton size="sm" variant="secondary" shape="pill"
              onClick={onEmptyAction}>{emptyActionLabel}</LaviniButton>}
          </>}
        </div>
      ) : (
        <div className="lavini-data-table-body" data-stack={visible.length > 3 && !tableMinWidth || undefined}>
          <LaviniTable className={cx('lavini-data-table-grid', tableClassName)} scrollable={!!tableMinWidth}
            tableMinWidth={tableMinWidth} label={name}>
            <thead><tr>{visible.map(sortHeader)}</tr></thead>
            <tbody>
              {slice.map(({ row, index, key }, i) => {
                const active = selected === key;
                const expanded = active && detailPanelEnabled;
                const detailId = id + '-' + index;
                function activate() {
                  select(active ? null : key);
                  onRowClick?.(row);
                }
                return (
                  <Fragment key={key}>
                    <tr data-current={active || undefined} data-stripe={i % 2 === 1 || undefined}
                      data-clickable={interactive || undefined}
                      onClick={!interactive ? undefined : event => {
                        if (!(event.target as Element).closest('button,a,input,select,textarea,label,[role="button"],[contenteditable]')) activate();
                      }}>
                      {visible.map((column, j) => {
                        const value = column.render ? column.render(row, index) : cell(field(row, column.key));
                        return (
                          <td key={column.key} style={{ textAlign: column.align }} className={column.cellClassName}>
                            {j === 0 && interactive ? (
                              <div className="lavini-data-table-row">
                                <LaviniButton size="sm" variant={expanded ? 'primary' : 'soft'} iconOnly shape="circle"
                                  aria-expanded={detailPanelEnabled ? expanded : undefined}
                                  aria-pressed={detailPanelEnabled ? undefined : active}
                                  aria-controls={expanded ? detailId : undefined}
                                  onClick={activate} icon={expanded ? <ChevronDown /> : <ChevronRight />}>
                                  {rowActionLabel?.(row, index) ?? 'Selecionar linha ' + (offset + i + 1)}
                                </LaviniButton>
                                {value}
                              </div>
                            ) : <>
                              {j > 0 && <span className="lavini-data-table-key" aria-hidden>{column.header}</span>}
                              {value}
                            </>}
                          </td>
                        );
                      })}
                    </tr>
                    {expanded && (
                      <tr className="lavini-data-table-detail">
                        <td colSpan={visible.length}>
                          <div id={detailId} className={cx('lavini-data-table-panel', detailPanelClassName)}
                            style={{ maxWidth: detailPanelWidth }} data-bridge={detailBridge || undefined}>
                            {renderDetail?.(row) ?? detailEmptyMessage}
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
            {visible.some(c => c.footer != null) && <tfoot><tr>
              {visible.map(c => (
                <td key={c.key} style={{ textAlign: c.align }}>
                  {c.footer != null && <span className="lavini-data-table-key" aria-hidden>{c.header}</span>}
                  {c.footer}
                </td>
              ))}
            </tr></tfoot>}
          </LaviniTable>
        </div>
      )}
      {pagination && !loading && !empty && (
        <div className="lavini-data-table-pager">
          <span aria-live="polite">{rangeLabel(offset + 1, offset + slice.length, count)}</span>
          {rowsPerPageOptions.length > 0 && sizes.length > 1 &&
            <div className="lavini-data-table-size">
              <span>{rowsPerPageLabel}</span>
              <LaviniSelect width="6rem" aria-label={rowsPerPageLabel} value={String(size)} clearable={false}
                options={sizes.map(n => ({ value: String(n), label: String(n) }))}
                onChange={value => { resize(Number(value)); setPage(1); }} />
            </div>}
          {pages > 1 && <LaviniPagination mode="compact" page={current} totalPages={pages} onChange={setPage} />}
        </div>
      )}
    </div>
  );
}
