'use client';

import {
  useCallback, useEffect, useId, useRef, useState, type ComponentProps, type ReactNode,
} from 'react';
import { ArrowDown } from 'lucide-react';
import { cx } from '../../internal/cx';
import { LaviniButton } from '../button';

export type LaviniLogEntryStatus = 'pending' | 'running' | 'done' | 'failed' | 'skipped';
export type LaviniLogEntry = {
  id?: string | number;
  text: string;
  status?: LaviniLogEntryStatus;
  meta?: ReactNode;
};

const markers = { pending: '·', running: '▸', done: '✓', failed: '✗', skipped: '–' };
const labels = {
  pending: 'Pendente', running: 'Em andamento', done: 'Concluída', failed: 'Falhou', skipped: 'Ignorada',
};

export type LaviniLogViewProps = ComponentProps<'div'> & {
  entries: readonly LaviniLogEntry[];
  autoScroll?: boolean;
  label?: ReactNode;
  live?: boolean;
  maxHeight?: string | number;
  statusLabels?: Partial<Record<LaviniLogEntryStatus, string>>;
  statusMarkers?: Partial<Record<LaviniLogEntryStatus, ReactNode>>;
  endLabel?: string;
  emptyLabel?: string;
};

/** O histórico usa lista ordenada. Só a linha em execução recebe destaque. */
export function LaviniLogView({
  entries, autoScroll = false, label, live = false, maxHeight, statusLabels, statusMarkers,
  endLabel = 'Ir para o fim', emptyLabel = 'Aguardando a primeira etapa…',
  className, 'aria-label': name = 'Registro de execução', ...props
}: LaviniLogViewProps) {
  const titleId = useId();
  const list = useRef<HTMLOListElement>(null);
  const [below, setBelow] = useState(false);
  const [scrollable, setScrollable] = useState(false);
  const measure = useCallback(() => {
    const node = list.current;
    if (!node) return;
    const excess = node.scrollHeight - node.clientHeight;
    setScrollable(excess > 2);
    setBelow(excess - node.scrollTop > 2);
  }, []);
  const toEnd = useCallback(() => {
    const node = list.current;
    if (node) node.scrollTop = node.scrollHeight;
    measure();
  }, [measure]);

  useEffect(() => {
    if (autoScroll) toEnd();
    else measure();
  }, [entries, autoScroll, maxHeight, toEnd, measure]);

  useEffect(() => {
    const observer = new ResizeObserver(measure);
    if (list.current) observer.observe(list.current);
    return () => observer.disconnect();
  }, [measure]);

  return (
    <div role="region" aria-label={label ? undefined : name} aria-labelledby={label ? titleId : undefined}
      {...props} className={cx('lavini-log-view', className)}>
      {(label || scrollable) && (
        <div className="lavini-log-view-header">
          <div id={titleId} className="lavini-log-view-heading lavini-kicker">{label ?? name}</div>
          {scrollable && (
            <LaviniButton size="sm" variant="soft" className="lavini-log-view-end" icon={<ArrowDown />}
              data-visible={below} onClick={() => {
                list.current?.focus({ preventScroll: true });
                toEnd();
              }}>{endLabel}</LaviniButton>
          )}
        </div>
      )}
      <ol ref={list} className="lavini-log-view-list lavini-focusable" onScroll={measure} style={{ maxHeight }}
        aria-live={live ? 'polite' : 'off'} aria-relevant="additions text"
        aria-label={name} tabIndex={scrollable ? 0 : undefined}>
        {!entries.length && <li className="lavini-log-view-empty">{emptyLabel}</li>}
        {entries.map(({ id, text, status = 'pending', meta }, index) => (
          <li key={id ?? index} className="lavini-log-view-row" data-status={status}
            aria-current={status === 'running' ? 'step' : undefined}>
            {meta != null && <span className="lavini-log-view-meta">{meta}</span>}
            <span className="lavini-log-view-mark" aria-hidden="true">{statusMarkers?.[status] ?? markers[status]}</span>
            <span className="lavini-sr-only">{statusLabels?.[status] ?? labels[status]}. </span>
            <code className="lavini-log-view-code">{text}</code>
          </li>
        ))}
      </ol>
    </div>
  );
}
