'use client';

import { useRef, type ReactElement, type ReactNode } from 'react';
import { CircleAlert, Info, TriangleAlert } from 'lucide-react';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';
import { LaviniButton } from '../button';
import { LaviniDialog, type LaviniDialogProps } from '../dialog';
import { LaviniIconBadge } from '../icon-badge';

type Tone = 'danger' | 'warning' | 'info';

export type LaviniAlertDialogProps = Omit<LaviniDialogProps,
  'trigger' | 'footer' | 'initialFocusRef' | 'art' | 'kicker' | 'tone' | 'presentation' | 'showClose'> & {
  trigger?: ReactElement | ((open: () => void) => ReactNode);
  tone?: Tone;
  cancelLabel?: string;
  confirmLabel?: string;
  onConfirm?: () => void;
};

export function AlertTile({ tone }: { tone: Tone }) {
  const Symbol = { danger: CircleAlert, warning: TriangleAlert, info: Info }[tone];
  return <LaviniIconBadge aria-hidden="true" className="lavini-alert-dialog-tile" size="lg" tone={tone} icon={<Symbol />} />;
}

/** Decisão breve com foco inicial na saída segura. */
export function LaviniAlertDialog({
  trigger, title, tone = 'danger', cancelLabel = 'Cancelar', confirmLabel = 'Confirmar',
  onConfirm, open, defaultOpen = false, onOpenChange, className, ...props
}: LaviniAlertDialogProps) {
  const [visible, setVisible] = useControllable(open, defaultOpen, onOpenChange);
  const cancel = useRef<HTMLButtonElement>(null);
  return (
    <>
      {typeof trigger === 'function' && trigger(() => setVisible(true))}
      <LaviniDialog size="sm" {...props} role="alertdialog" presentation="center" tone={tone}
        className={cx('lavini-alert-dialog', className)} open={visible} onOpenChange={setVisible}
        trigger={typeof trigger === 'function' ? undefined : trigger}
        title={<><AlertTile tone={tone} />{title}</>}
        showClose={false} initialFocusRef={cancel}
        footer={({ close }) => (
          <>
            <LaviniButton variant="ghost" tone={tone} onClick={() => { onConfirm?.(); close(); }}>{confirmLabel}</LaviniButton>
            <LaviniButton ref={cancel} onClick={close}>{cancelLabel}</LaviniButton>
          </>
        )} />
    </>
  );
}
