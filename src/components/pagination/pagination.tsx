'use client';

import { useEffect, type ComponentProps, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';
import { LaviniButton } from '../button';

export type LaviniPaginationMode = 'default' | 'compact';

export type LaviniPaginationProps = Omit<ComponentProps<'nav'>, 'onChange'> & {
  page?: number;
  defaultPage?: number;
  totalPages: number;
  onChange?: (page: number) => void;
  mode?: LaviniPaginationMode;
  siblingCount?: number;
  summary?: ReactNode;
  previousLabel?: ReactNode;
  nextLabel?: ReactNode;
  pageLabel?: (page: number) => string;
  separator?: ReactNode;
};

function positive(value: number) {
  return Number.isFinite(value) ? Math.max(1, Math.floor(value)) : 1;
}

/** Mantém as extremidades e completa uma lacuna de uma página sem reticências. */
function range(current: number, total: number, siblings: number) {
  const visible: (number | 'before' | 'after')[] = [];
  const start = Math.max(2, current - siblings);
  const end = Math.min(total - 1, current + siblings);
  visible.push(1);
  if (start > 2) visible.push(start === 3 ? 2 : 'before');
  for (let p = start; p <= end; p++) visible.push(p);
  if (end < total - 1) visible.push(end === total - 2 ? total - 1 : 'after');
  if (total > 1) visible.push(total);
  return visible;
}

export function LaviniPagination({
  page, defaultPage = 1, totalPages, onChange, mode = 'default', siblingCount = 1, summary,
  previousLabel = 'Página anterior', nextLabel = 'Próxima página', pageLabel = p => 'Página ' + p,
  separator = 'de', className, ...props
}: LaviniPaginationProps) {
  const total = positive(totalPages);
  const [value, change] = useControllable(page, defaultPage, onChange);
  const current = Math.min(total, positive(value));

  useEffect(() => {
    if (page === undefined && current !== value) change(current);
  }, [change, current, page, value]);

  const siblings = positive(siblingCount + 1) - 1;
  const numbers = range(current, total, siblings);

  return (
    <nav aria-label="Paginação" {...props} className={cx('lavini-pagination', className)}
      data-mode={mode} data-long={total > 5 || undefined}>
      {summary != null && <div className="lavini-pagination-summary">{summary}</div>}
      <div className="lavini-pagination-controls">
        <LaviniButton variant="soft" shape="circle" iconOnly icon={<ChevronLeft />} disabled={current <= 1}
          onClick={() => change(current - 1)}>{previousLabel}</LaviniButton>
        {mode !== 'compact' && (
          <div className="lavini-pagination-pages">
            {numbers.map(p => typeof p === 'number' ? (
              <LaviniButton key={p} variant={p === current ? 'primary' : 'ghost'} shape="circle"
                className="lavini-pagination-number" aria-label={pageLabel(p)}
                aria-current={p === current ? 'page' : undefined}
                onClick={() => change(p)}>{p}</LaviniButton>
            ) : <span className="lavini-pagination-ellipsis" key={p} aria-hidden="true">…</span>)}
          </div>
        )}
        <span className="lavini-pagination-counter" aria-live="polite" aria-atomic="true">
          <span aria-current="page">{current}</span> <span>{separator}</span> {total}
        </span>
        <LaviniButton variant="soft" shape="circle" iconOnly icon={<ChevronRight />} disabled={current >= total}
          onClick={() => change(current + 1)}>{nextLabel}</LaviniButton>
      </div>
    </nav>
  );
}
