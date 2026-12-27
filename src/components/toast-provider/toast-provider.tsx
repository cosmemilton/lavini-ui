'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { useMergeRefs } from '@floating-ui/react';
import { cx } from '../../internal/cx';
import { LaviniPortal, type LaviniPortalProps, type LaviniPortalPosition } from '../portal';
import { NoticeView } from '../toast-notice/toast-notice';
import { ToastContext, type LaviniToastOptions } from './context';

export type LaviniToastPosition = LaviniPortalPosition;
export type LaviniToastProviderProps = LaviniPortalProps & {
  limit?: number;
  label?: string;
};

type Entry = {
  id: number;
  created: number;
  closing?: boolean;
  options: LaviniToastOptions;
};

function same(a: LaviniToastOptions, b: LaviniToastOptions) {
  return a.title === b.title && (a.tone ?? 'info') === (b.tone ?? 'info')
    && (a.description ?? '') === (b.description ?? '');
}

function useQueue() {
  const [items, setItems] = useState<Entry[]>([]);
  const focus = useRef<{ id: number; origin: HTMLElement | null } | null>(null);
  const records = useRef<Entry[]>([]);
  const seq = useRef(0);
  const timers = useRef(new Set<number>());
  useEffect(() => {
    const active = timers.current;
    return () => { active.forEach(timer => window.clearTimeout(timer)); active.clear(); };
  }, []);
  const queue = useMemo(() => {
    // Atualização síncrona para capturar disparos na mesma tarefa, antes do render.
    function commit(next: Entry[]) {
      records.current = next;
      setItems(next);
    }
    function remove(id: number) {
      if (focus.current?.id === id) {
        const { origin } = focus.current;
        focus.current = null;
        origin?.focus({ preventScroll: true });
      }
      commit(records.current.filter(item => item.id !== id));
    }
    function toast(options: LaviniToastOptions) {
      const created = performance.now();
      if (records.current.some(item => !item.closing && created - item.created < 1000 && same(item.options, options))) {
        return 0;
      }
      const id = ++seq.current;
      commit([...records.current, { id, created, options }]);
      return id;
    }
    function dismiss(id: number) {
      const item = records.current.find(entry => entry.id === id);
      if (!item || item.closing) return;
      commit(records.current.map(entry => entry.id === id ? { ...entry, closing: true } : entry));
      const timer = window.setTimeout(() => { timers.current.delete(timer); remove(id); }, 180);
      timers.current.add(timer);
      item.options.onDismiss?.();
    }
    function update(id: number, options: LaviniToastOptions) {
      if (records.current.some(entry => entry.id === id && !entry.closing)) {
        commit(records.current.map(entry => entry.id === id ? { ...entry, options } : entry));
      }
    }
    function withdraw(id: number) {
      if (records.current.some(entry => entry.id === id && !entry.closing)) remove(id);
    }
    function clear() { records.current.forEach(item => dismiss(item.id)); }
    return { toast, dismiss, clear, update, withdraw };
  }, []);
  return { items, queue, focus };
}

export function stackStyle(index: number, count: number) {
  return { '--lavini-stack-index': index, zIndex: count - index } as CSSProperties;
}

export function LaviniToastProvider({
  limit = 3, position = 'bottom-right', label = 'Avisos', className, children, ref, ...props
}: LaviniToastProviderProps) {
  const { items, queue, focus } = useQueue();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const stack = useRef<HTMLDivElement>(null);
  const mergedRef = useMergeRefs([stack, ref]);
  const count = Number.isFinite(limit) ? Math.max(1, Math.floor(limit)) : 3;
  const visible = items.slice(0, count);
  const expanded = (hovered || focused) && visible.length > 1;
  const reset = useCallback(() => { setHovered(false); setFocused(false); }, []);
  useEffect(() => {
    if (!items.length) reset();
    else if (!stack.current?.contains(document.activeElement)) setFocused(false);
  }, [items.length, reset]);
  useEffect(() => {
    function sync() { setHidden(document.hidden); }
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !stack.current?.contains(event.target)) setHovered(false);
    }
    sync();
    document.addEventListener('visibilitychange', sync);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('visibilitychange', sync);
      document.removeEventListener('pointerdown', outside);
    };
  }, []);
  return (
    <ToastContext.Provider value={queue}>
      {children}
      {visible.length > 0 && (
        <LaviniPortal role="region" aria-label={label} position={position} ref={mergedRef}
          className={cx('lavini-toast-provider', className)} data-expanded={expanded}
          {...props}
          onPointerEnter={event => { props.onPointerEnter?.(event); setHovered(true); }}
          onPointerLeave={event => { props.onPointerLeave?.(event); if (event.pointerType !== 'touch') setHovered(false); }}
          onFocus={event => { props.onFocus?.(event); setFocused(true); }}
          onBlur={event => {
            props.onBlur?.(event);
            if (!event.currentTarget.contains(event.relatedTarget)) {
              focus.current = null;
              setFocused(false);
            }
          }}>
          {visible.map(({ id, options, closing }, index) => (
            <div key={id} className="lavini-toast-provider-entry" data-closing={closing}
              onFocus={event => {
                const previous = event.relatedTarget;
                const origin = focus.current ? focus.current.origin : previous instanceof HTMLElement ? previous : null;
                focus.current = { id, origin };
              }}
              style={stackStyle(index, visible.length)} onKeyDown={event => {
                if (event.key === 'Escape' && !event.defaultPrevented) {
                  event.stopPropagation();
                  queue.dismiss(id);
                }
              }}>
              <NoticeView options={options} paused={hidden || hovered || focused || index > 0 || Boolean(closing)}
                onClose={() => queue.dismiss(id)} />
            </div>
          ))}
        </LaviniPortal>
      )}
    </ToastContext.Provider>
  );
}
