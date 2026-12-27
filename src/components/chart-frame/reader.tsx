'use client';

import { isValidElement, useRef, useState, type CSSProperties, type KeyboardEvent,
  type PointerEvent, type ReactNode } from 'react';
import { cx } from '../../internal/cx';

export type ChartReading = {
  label: string;
  value: ReactNode;
  text?: string;
  /** Frações do espaço de desenho, a partir do canto superior esquerdo. */
  x?: number;
  y?: number;
};

type Props = {
  label: string;
  items: readonly ChartReading[];
  children: ReactNode | ((active: number | null) => ReactNode);
  className?: string;
  style?: CSSProperties;
  mode?: 'horizontal' | 'vertical' | 'radial' | 'target';
  sideTip?: boolean;
};

function plain(node: ReactNode): string {
  if (Array.isArray(node)) return node.map(plain).join(' ');
  if (isValidElement<{ children?: ReactNode }>(node)) return plain(node.props.children);
  return typeof node === 'string' || typeof node === 'number' ? String(node) : '';
}

export function ChartReader({ label, items, children, style, className, mode = 'horizontal', sideTip }: Props) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const keyboard = useRef(false);
  const current = Math.min(items.length - 1, index);
  const point = items[current];
  const vertical = mode === 'vertical';

  function read(i: number) {
    setIndex(Math.max(0, Math.min(items.length - 1, i)));
    setOpen(true);
  }

  function onKeyDown(event: KeyboardEvent) {
    let next: number;
    switch (event.key) {
      case 'Escape':
        if (!open) return;
        event.stopPropagation();
        setOpen(false);
        return;
      case 'Home': next = 0; break;
      case 'End': next = items.length - 1; break;
      case 'ArrowLeft': next = current - 1; break;
      case 'ArrowRight': next = current + 1; break;
      case 'ArrowDown': next = current + (vertical ? 1 : -1); break;
      case 'ArrowUp': next = current + (vertical ? -1 : 1); break;
      default: return;
    }
    event.preventDefault();
    keyboard.current = true;
    read(next);
  }

  function onPoint(event: PointerEvent<HTMLDivElement>) {
    keyboard.current = false;
    if (mode === 'target' || mode === 'radial') {
      const hit = (event.target as Element).closest('[data-lavini-point]');
      if (hit) read(Number(hit.getAttribute('data-lavini-point')));
      else setOpen(false);
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    const pos = vertical ? (event.clientY - box.top) / box.height : (event.clientX - box.left) / box.width;
    let best = Infinity, nearest = 0;
    items.forEach((item, i) => {
      const distance = Math.abs(pos - ((vertical ? item.y : item.x) ?? (i + .5) / items.length));
      if (distance < best) {
        best = distance;
        nearest = i;
      }
    });
    read(nearest);
  }

  if (!point) return null;
  const x = point.x ?? (vertical || mode === 'radial' ? .5 : (current + .5) / items.length);
  const y = point.y ?? (vertical ? (current + .5) / items.length : 1);
  const tip: CSSProperties = sideTip ? {
    top: '50%', translate: '0 -50%', maxWidth: 'min(12rem, 50% - .8rem)',
    ...(x > .5 ? { right: 'calc(' + (1 - x) * 100 + '% + .8rem)' } : { left: 'calc(' + x * 100 + '% + .8rem)' }),
  } : {
    left: 'clamp(min(50%, 5.75rem), ' + x * 100 + '%, max(50%, 100% - 5.75rem))',
    ...(y < .34 ? { top: y * 100 + '%', translate: '-50% .85rem' }
      : { bottom: (1 - y) * 100 + '%', translate: '-50% -.85rem' }),
  };
  return (
    <div role="slider" aria-label={label} tabIndex={0}
      className={cx('lavini-chart-frame-reader lavini-focusable', className)} style={style}
      aria-orientation={vertical ? 'vertical' : 'horizontal'}
      aria-valuemin={1} aria-valuemax={items.length} aria-valuenow={current + 1}
      aria-valuetext={[point.label, point.text ?? plain(point.value)].filter(Boolean).join(', ')}
      onPointerMove={onPoint} onPointerDown={onPoint}
      onPointerLeave={e => { if (!keyboard.current && e.pointerType === 'mouse') setOpen(false); }}
      onKeyDown={onKeyDown}
      onFocus={e => {
        if (e.currentTarget.matches(':focus-visible')) {
          keyboard.current = true;
          setOpen(true);
        }
      }}
      onBlur={() => setOpen(false)}>
      {typeof children === 'function' ? children(open ? current : null) : children}
      {open && <div role="tooltip" className="lavini-chart-frame-tip" aria-hidden="true" style={tip}>
        <span>{point.label}</span>
        <strong>{point.value}</strong>
      </div>}
    </div>
  );
}
