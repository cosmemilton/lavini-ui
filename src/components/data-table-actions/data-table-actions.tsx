'use client';

import type { ComponentProps, ReactNode } from 'react';
import { X } from 'lucide-react';
import { cx } from '../../internal/cx';
import { LaviniButton } from '../button';

export type LaviniDataTableActionsProps = ComponentProps<'div'> & {
  selectedCount?: number;
  selection?: ReactNode;
  onClearSelection?: () => void;
  clearLabel?: string;
  countLabel?: (count: number) => ReactNode;
};

export function LaviniDataTableActions({
  children, selectedCount = 0, selection, onClearSelection,
  clearLabel = 'Limpar seleção', countLabel = count => count === 1 ? 'selecionado' : 'selecionados',
  className, ...props
}: LaviniDataTableActionsProps) {
  const active = selectedCount > 0;
  return (
    <div role="group" {...props} className={cx('lavini-data-table-actions', active && 'lavini-ribbon', className)}
      data-selection={active || undefined}>
      <span className={active ? 'lavini-data-table-actions-count' : 'lavini-sr-only'} role="status" aria-atomic="true">
        {active && <><strong>{selectedCount}</strong> {countLabel(selectedCount)}</>}
      </span>
      {active ? selection ?? children : children}
      {active && onClearSelection && (
        <LaviniButton size="sm" variant="ghost" shape="circle" iconOnly icon={<X />} onClick={onClearSelection}>
          {clearLabel}
        </LaviniButton>
      )}
    </div>
  );
}
