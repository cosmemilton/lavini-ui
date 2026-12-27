'use client';

import type { ComponentProps } from 'react';
import { cx } from '../../internal/cx';
import { LaviniButton } from '../button';

export type LaviniFormActionsProps = Omit<ComponentProps<'div'>, 'children' | 'onCancel'> & {
  formId: string;
  onCancel?: () => void;
  submitLabel?: string;
  cancelLabel?: string;
  submitAriaLabel?: string;
  submitDisabled?: boolean;
  loading?: boolean;
  sticky?: boolean;
};

/** Rodapé de ações associado pelo id, inclusive fora do formulário. */
export function LaviniFormActions({
  formId, onCancel, submitLabel = 'Salvar', cancelLabel = 'Cancelar', submitAriaLabel,
  submitDisabled, loading, sticky, className, ...props
}: LaviniFormActionsProps) {
  return (
    <div className={cx('lavini-form-actions', className)} data-sticky={sticky || undefined} {...props}>
      <div className="lavini-form-actions-bar">
        <LaviniButton type={onCancel ? 'button' : 'reset'} form={formId} variant="ghost"
          onClick={onCancel} disabled={loading}>{cancelLabel}</LaviniButton>
        <LaviniButton type="submit" form={formId} aria-label={submitAriaLabel}
          disabled={submitDisabled} loading={loading}>{submitLabel}</LaviniButton>
      </div>
    </div>
  );
}
