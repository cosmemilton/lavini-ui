'use client';

import { X } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { cx } from '../../internal/cx';
import { strings } from '../../internal/strings';
import { useControllable } from '../../internal/use-controllable';
import { LaviniButton } from '../button';
import { useToastQueue, type LaviniToastOptions } from '../toast-provider/context';
import { FeedbackIcon } from './feedback';

export type LaviniToastNoticeProps = LaviniToastOptions & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** Registra na fila enquanto montado, sem criar uma caixa no fluxo da página. */
export function LaviniToastNotice({ open, defaultOpen = true, onOpenChange, onDismiss, ...props }: LaviniToastNoticeProps) {
  const queue = useToastQueue();
  const [visible, setVisible] = useControllable(open, defaultOpen, onOpenChange);
  const id = useRef<number | undefined>(undefined);
  const options: LaviniToastOptions = { ...props, onDismiss: () => { setVisible(false); onDismiss?.(); } };
  const latest = useRef(options);
  useLayoutEffect(() => {
    latest.current = options;
    if (id.current) queue.update(id.current, options);
  });
  useEffect(() => {
    if (!visible) return;
    const key = queue.toast(latest.current);
    id.current = key;
    return () => {
      queue.withdraw(key);
      id.current = undefined;
    };
  }, [queue, visible]);
  return null;
}

type NoticeViewProps = {
  options: LaviniToastOptions;
  paused: boolean;
  onClose: () => void;
};

export function NoticeView({ options, paused, onClose }: NoticeViewProps) {
  const { title, description, tone = 'info', duration = 6000, action, onDismiss: _onDismiss,
    closeLabel = strings.close, className, ...props } = options;
  const remaining = useRef(duration);
  const close = useRef(onClose);
  useLayoutEffect(() => { close.current = onClose; });
  useEffect(() => { remaining.current = duration; }, [duration]);
  const timed = Number.isFinite(duration) && duration > 0;
  useEffect(() => {
    if (!timed || paused) return;
    const start = performance.now();
    const timer = window.setTimeout(() => close.current(), remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current -= performance.now() - start;
    };
  }, [duration, timed, paused]);
  return (
    <div {...props} className={cx('lavini-toast-notice', className)} data-tone={tone}>
      <FeedbackIcon tone={tone} />
      <div className="lavini-toast-notice-copy" role={tone === 'danger' ? 'alert' : 'status'} aria-atomic="true">
        <strong>{title}</strong>
        {description && <span>{description}</span>}
      </div>
      {action && <div className="lavini-toast-notice-action">{action}</div>}
      <LaviniButton iconOnly size="sm" shape="circle" variant="ghost" icon={<X />} className="lavini-toast-notice-close"
        aria-label={closeLabel} onClick={onClose} />
      {timed && <span key={duration} className="lavini-toast-notice-timer" aria-hidden="true"
        style={{ animationDuration: duration + 'ms', animationPlayState: paused ? 'paused' : 'running' }} />}
    </div>
  );
}
