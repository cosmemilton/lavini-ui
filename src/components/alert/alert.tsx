'use client';

import { X } from 'lucide-react';
import { useId, type ComponentProps, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { strings } from '../../internal/strings';
import { useControllable } from '../../internal/use-controllable';
import { LaviniButton } from '../button';
import { FeedbackIcon, type LaviniFeedbackTone } from '../toast-notice/feedback';

export type LaviniAlertTone = LaviniFeedbackTone;
export type LaviniAlertProps = Omit<ComponentProps<'div'>, 'title'> & {
  title: ReactNode;
  description?: ReactNode;
  tone?: LaviniAlertTone;
  action?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  dismissible?: boolean;
  onDismiss?: () => void;
  closeLabel?: string;
};

/** Informação contextual persistente. Para retornos de operações, use ToastNotice. */
export function LaviniAlert({
  title, description, tone = 'info', action, open, defaultOpen = true, onOpenChange,
  dismissible = false, onDismiss, closeLabel = strings.close, className, children, ...props
}: LaviniAlertProps) {
  const [visible, setVisible] = useControllable(open, defaultOpen, onOpenChange);
  const id = useId();
  if (!visible) return null;
  return (
    <div role="note" aria-labelledby={id} {...props} className={cx('lavini-alert', 'lavini-ribbon', className)} data-tone={tone}>
      <FeedbackIcon tone={tone} large />
      <div className="lavini-alert-copy">
        <div className="lavini-alert-title" id={id}>{title}</div>
        {(description || children) && <div>{description ?? children}</div>}
      </div>
      {action && <div className="lavini-alert-action">{action}</div>}
      {dismissible && (
        <LaviniButton className="lavini-alert-close" iconOnly icon={<X />} variant="ghost" size="sm" tone={tone}
          aria-label={closeLabel} onClick={() => { setVisible(false); onDismiss?.(); }} />
      )}
    </div>
  );
}
