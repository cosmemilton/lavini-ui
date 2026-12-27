'use client';

import { useEffect, useId, useRef, useState, type ComponentProps, type KeyboardEvent, type PointerEvent } from 'react';
import { Bud } from '../../internal/blossom';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';

export type LaviniResizableProps = ComponentProps<'div'> & {
  width?: number;
  initialWidth?: number;
  minWidth?: number;
  maxWidth?: number;
  onWidthChange?: (width: number) => void;
  handleLabel?: string;
  disabled?: boolean;
};

type Drag = { pointerId: number; anchor: number; start: number; direction: number };

export function LaviniResizable({
  width, initialWidth = 420, minWidth = 180, maxWidth = 800, onWidthChange,
  handleLabel = 'Largura do painel', disabled = false, children, className, ...rest
}: LaviniResizableProps) {
  const id = useId();
  const track = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const restore = useRef<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const [available, setAvailable] = useState(Infinity);
  const [requested, setRequested] = useControllable(width, initialWidth, onWidthChange);

  useEffect(() => {
    const row = track.current;
    const grip = handle.current;
    if (!row || !grip) return;
    const measure = () => setAvailable(Math.max(0, row.clientWidth - grip.offsetWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    observer.observe(grip);
    return () => observer.disconnect();
  }, []);

  const maximum = Math.min(available, Math.max(minWidth, maxWidth, 0));
  const minimum = Math.min(maximum, Math.max(minWidth, 0));
  const clamp = (n: number) => Math.max(minimum, Math.min(maximum, Math.round(n)));
  const current = clamp(requested);
  const fixed = disabled || maximum === minimum;
  const measureLabel = current + ' px';

  function begin(event: PointerEvent<HTMLDivElement>) {
    if (fixed || event.button !== 0 || !event.isPrimary || drag.current) return;
    event.currentTarget.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      pointerId: event.pointerId, anchor: event.clientX, start: current,
      direction: getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1,
    };
    setDragging(true);
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const origin = drag.current;
    if (!origin || origin.pointerId !== event.pointerId || fixed) return;
    setRequested(clamp(origin.start + origin.direction * (event.clientX - origin.anchor)));
  }

  function finish(cancel: boolean) {
    const origin = drag.current;
    if (!origin) return;
    drag.current = null;
    if (cancel) setRequested(origin.start);
    if (handle.current?.hasPointerCapture(origin.pointerId)) handle.current.releasePointerCapture(origin.pointerId);
    setDragging(false);
  }

  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape' && drag.current) {
      event.preventDefault();
      finish(true);
      return;
    }
    if (fixed || drag.current || event.metaKey || event.ctrlKey || event.altKey) return;
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    const step = (event.shiftKey ? 1 : 10) * (rtl ? -1 : 1);
    let next: number;
    switch (event.key) {
      case 'ArrowLeft': next = current - step; break;
      case 'ArrowRight': next = current + step; break;
      case 'Home': next = minimum; break;
      case 'End': next = maximum; break;
      case 'Enter':
        if (current === minimum) next = restore.current ?? maximum;
        else { restore.current = current; next = minimum; }
        break;
      default: return;
    }
    event.preventDefault();
    setRequested(clamp(next));
  }

  return (
    <div {...rest} className={cx('lavini-resizable', className)} data-dragging={dragging || undefined}>
      <div ref={track} className="lavini-resizable-track">
        <div id={id} className="lavini-resizable-pane" style={{ width: current }}>{children}</div>
        <div ref={handle} role="separator" aria-orientation="vertical" aria-label={handleLabel}
          aria-controls={id} aria-valuemin={minimum} aria-valuemax={maximum}
          aria-valuenow={current} aria-valuetext={measureLabel} aria-disabled={fixed || undefined}
          tabIndex={fixed ? -1 : 0} className="lavini-resizable-handle"
          onKeyDown={keyDown} onPointerDown={begin} onPointerMove={move}
          onPointerUp={event => { if (drag.current?.pointerId === event.pointerId) finish(false); }}
          onPointerCancel={event => { if (drag.current?.pointerId === event.pointerId) finish(true); }}
          onLostPointerCapture={event => { if (drag.current?.pointerId === event.pointerId) finish(false); }}>
          <span className="lavini-resizable-grip" aria-hidden="true">
            <Bud /><Bud /><Bud />
          </span>
          <span className="lavini-resizable-measure" aria-hidden="true">{measureLabel}</span>
        </div>
      </div>
    </div>
  );
}
