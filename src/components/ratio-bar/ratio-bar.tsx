'use client';

import { useRef, useState, useEffect, type CSSProperties, type ComponentProps, type KeyboardEvent } from 'react';
import { GripVertical, LockKeyhole } from 'lucide-react';
import { cx } from '../../internal/cx';
import { LaviniIcon } from '../icon';
import { ChartReader } from '../chart-frame/reader';

export type LaviniRatioBarSegment = {
  id?: string | number;
  label?: string;
  value: number;
  valueLabel?: string;
  min?: number;
  max?: number;
  tone?: 'plum' | 'warning' | 'success' | 'info' | 'danger';
};

export type LaviniRatioBarProps = Omit<ComponentProps<'div'>, 'onChange'> & {
  segments: readonly LaviniRatioBarSegment[];
  handleIndex?: number;
  handleLabel?: string;
  disabled?: boolean;
  step?: number;
  height?: number | string;
  valueText?: (values: number[]) => string;
  onChange?: (values: number[]) => void;
  tableLabel?: string;
  nameLabel?: string;
  amountLabel?: string;
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function finite(n: number | undefined, fallback: number) {
  return n != null && Number.isFinite(n) ? n : fallback;
}

export function LaviniRatioBar({
  segments, handleIndex = -1, disabled, step, handleLabel = 'Divisão', height = 64,
  valueText, onChange, className, style, tableLabel = 'Distribuição', nameLabel = 'Categoria',
  amountLabel = 'Valor', ...rest
}: LaviniRatioBarProps) {
  const track = useRef<HTMLDivElement>(null);
  const origin = useRef<{ x: number; value: number; pointerId: number } | null>(null);
  const [below, setBelow] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [open, setOpen] = useState(false);
  const values = segments.map(s => Math.max(0, finite(s.value, 0)));
  const total = values.reduce((a, b) => a + b, 0);
  const first = segments[handleIndex];
  const second = segments[handleIndex + 1];
  const editable = Boolean(onChange && first && second);
  const left = values[handleIndex] ?? 0;
  const sum = left + (values[handleIndex + 1] ?? 0);
  const lo = Math.max(0, finite(first?.min, 0), sum - finite(second?.max, sum));
  const hi = Math.min(sum, finite(first?.max, sum), sum - finite(second?.min, 0));
  const locked = lo >= hi || total === 0 || !!disabled;
  const unit = finite(step, 0) > 0 ? Number(step) : sum / 100;
  const position = total ? values.slice(0, handleIndex + 1).reduce((a, b) => a + b, 0) / total * 100 : 0;
  const items = segments.map((s, i) => ({
    label: s.label ?? nameLabel + ' ' + (i + 1),
    value: s.valueLabel ?? values[i].toLocaleString('pt-BR'),
  }));

  // As medidas das etiquetas não mudam quando elas passam para a legenda.
  useEffect(() => {
    const bar = track.current;
    if (!bar) return;
    const pieces = Array.from(bar.querySelectorAll<HTMLElement>('.lavini-ratio-bar-piece'));
    const measure = () => setBelow(pieces.some(el => {
      const text = el.firstElementChild;
      return text && (el.clientWidth < text.clientWidth + (editable ? 54 : 28)
        || el.clientHeight < text.clientHeight + 10);
    }));
    const observer = new ResizeObserver(measure);
    measure();
    pieces.forEach(el => {
      observer.observe(el);
      if (el.firstElementChild) observer.observe(el.firstElementChild);
    });
    return () => observer.disconnect();
  }, [editable, disabled, segments.length]);

  function update(n: number) {
    if (!editable || locked) return;
    const next = clamp(Number(n.toPrecision(13)), lo, hi);
    if (left === next) return;
    const result = values.slice();
    result[handleIndex] = next;
    result[handleIndex + 1] = Number((sum - next).toPrecision(13));
    onChange?.(result);
  }

  function keyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      setOpen(false);
      if (origin.current) {
        update(origin.current.value);
        origin.current = null;
        setDragging(false);
      }
      return;
    }
    const steps: Record<string, number> = {
      ArrowLeft: -1, ArrowDown: -1, ArrowUp: 1, ArrowRight: 1, PageUp: 10, PageDown: -10,
    };
    const delta = steps[event.key];
    if (!delta && event.key !== 'Home' && event.key !== 'End') return;
    event.preventDefault();
    if (locked) return;
    setOpen(true);
    update(event.key === 'Home' ? lo : event.key === 'End' ? hi : left + unit * delta);
  }

  const pair = editable ? items.slice(handleIndex, handleIndex + 2) : [];
  const reading = editable && valueText ? valueText(values) : pair.map(s => s.label + ' ' + s.value).join(' · ');
  const fill = (i: number) => {
    const tone = segments[i].tone;
    const index = tone ? ['plum', 'warning', 'success', 'info', 'danger'].indexOf(tone) : i;
    return 'var(--lavini-chart-' + (1 + index % 5) + ')';
  };
  const bar = (
    <div ref={track} className="lavini-ratio-bar-track" style={{ height }} data-below={below || undefined}>
      {items.map((s, i) => (
        <div key={segments[i].id ?? i} className="lavini-ratio-bar-piece" data-lavini-point={i}
          aria-hidden="true" style={{ width: total ? values[i] / total * 100 + '%' : 0,
            '--lavini-ratio-color': fill(i) } as CSSProperties}>
          <span className="lavini-ratio-bar-text">{s.label}<strong className="lavini-ratio-bar-value">{s.value}</strong></span>
        </div>
      ))}
      {editable && (
        <div className="lavini-ratio-bar-handle" style={{ left: 'clamp(1rem, ' + position + '%, 100% - 1rem)' }}
          role="slider" tabIndex={disabled ? -1 : 0} aria-label={handleLabel} aria-disabled={locked}
          aria-valuemin={locked ? left : lo} aria-valuemax={locked ? left : hi}
          aria-valuenow={left} aria-valuetext={reading}
          onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}
          onPointerEnter={() => setOpen(true)} onPointerLeave={() => setOpen(false)}
          onKeyDown={keyDown}
          onPointerDown={event => {
            if (locked || event.button !== 0 || !event.isPrimary) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            origin.current = { x: event.clientX, value: left, pointerId: event.pointerId };
            setDragging(true);
          }}
          onPointerMove={event => {
            const drag = origin.current;
            const width = track.current?.getBoundingClientRect().width;
            if (drag?.pointerId !== event.pointerId || !width || locked) return;
            const delta = (event.clientX - drag.x) * total / width;
            const raw = drag.value + delta;
            update(raw <= lo ? lo : raw >= hi ? hi : drag.value + Math.round(delta / unit) * unit);
          }}
          onLostPointerCapture={() => { origin.current = null; setDragging(false); }}>
          <span className="lavini-ratio-bar-pearl">
            <LaviniIcon size={locked ? 16 : 20}>{locked ? <LockKeyhole /> : <GripVertical />}</LaviniIcon>
          </span>
        </div>
      )}
      {editable && (open || dragging) && !disabled && (
        <span className="lavini-ratio-bar-reading" aria-hidden="true"
          style={{ left: 'clamp(min(50%, 8rem), ' + position + '%, max(50%, 100% - 8rem))' }}>{reading}</span>
      )}
    </div>
  );

  return (
    <div className={cx('lavini-ratio-bar', className)} style={style} data-dragging={dragging || undefined} {...rest}>
      {editable || disabled || !segments.length ? bar : (
        <ChartReader label={tableLabel} items={items} mode="target">{bar}</ChartReader>
      )}
      {below && <div className="lavini-ratio-bar-key" aria-hidden="true">
        {items.map((s, i) => (
          <span className="lavini-ratio-bar-entry" key={segments[i].id ?? i}>
            <span className="lavini-ratio-bar-dot" style={{ background: fill(i) }} />
            {s.label} <strong>{s.value}</strong>
          </span>
        ))}
      </div>}
      <table className="lavini-sr-only">
        <caption>{tableLabel}</caption>
        <thead><tr><th scope="col">{nameLabel}</th><th scope="col">{amountLabel}</th></tr></thead>
        <tbody>{items.map((s, i) => <tr key={segments[i].id ?? i}>
          <th scope="row">{s.label}</th><td>{s.value}</td>
        </tr>)}</tbody>
      </table>
    </div>
  );
}
