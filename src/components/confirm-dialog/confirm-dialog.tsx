'use client';

import { useRef, type ReactNode } from 'react';
import { CircleAlert, Info, TriangleAlert } from 'lucide-react';
import { cx } from '../../internal/cx';
import { LaviniButton } from '../button';
import { LaviniDialog, type LaviniDialogProps } from '../dialog';
import { LaviniIconBadge } from '../icon-badge';

export type LaviniConfirmDialogProps = Omit<LaviniDialogProps,
  'tone' | 'kicker' | 'art' | 'footer' | 'showClose' | 'children'> & {
  tone?: 'danger' | 'warning' | 'info';
  icon?: ReactNode;
  summary?: ReactNode;
  children?: ReactNode;
  onConfirm: () => void;
  submitting?: boolean;
  submittingLabel?: string;
  cancelLabel?: string;
  confirmLabel?: string;
};

/** A página controla a conclusão quando informa open. */
export function LaviniConfirmDialog({
  title, tone = 'info', icon, summary, children, className, onConfirm, submitting = false,
  cancelLabel = 'Cancelar', confirmLabel = 'Confirmar', submittingLabel = 'Enviando',
  dismissible = true, open, initialFocusRef, ...props
}: LaviniConfirmDialogProps) {
  const cancel = useRef<HTMLButtonElement>(null);
  const Symbol = { danger: CircleAlert, info: Info, warning: TriangleAlert }[tone];

  return (
    <LaviniDialog {...props} tone={tone} open={open} className={cx('lavini-confirm-dialog', className)}
      aria-busy={submitting} initialFocusRef={initialFocusRef ?? cancel}
      dismissible={!submitting && dismissible} showClose={false}
      title={<><LaviniIconBadge aria-hidden="true" icon={icon ?? <Symbol />} tone={tone} />{title}</>}
      footer={({ close }) => (
        <>
          <LaviniButton ref={cancel} disabled={submitting} variant="ghost" onClick={close}>{cancelLabel}</LaviniButton>
          <LaviniButton loading={submitting} loadingLabel={submittingLabel}
            tone={tone === 'danger' ? 'danger' : 'primary'}
            onClick={() => {
              onConfirm();
              if (open === undefined) close();
            }}>{confirmLabel}</LaviniButton>
        </>
      )}>
      {summary && <div className="lavini-confirm-dialog-summary">{summary}</div>}
      {children && <fieldset className="lavini-confirm-dialog-fields" disabled={submitting} inert={submitting}>{children}</fieldset>}
    </LaviniDialog>
  );
}
