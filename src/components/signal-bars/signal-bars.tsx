import type { ComponentProps, CSSProperties } from 'react';
import { Bud } from '../../internal/blossom';
import { cx } from '../../internal/cx';

export type LaviniSignalBarsProps = Omit<ComponentProps<'span'>, 'children'> & {
  value?: number;
  level?: number;
  bars?: number;
  size?: number | string;
  label?: string;
};

function count(bars: number) {
  return Number.isFinite(bars) ? Math.max(1, Math.floor(bars)) : 5;
}

/** Até um sinal fraco acende uma haste. Somente a ausência de sinal fica no zero. */
export function laviniSignalLevel(value: number, bars = 5) {
  if (!Number.isFinite(value) || value <= 0) return 0;
  return Math.max(1, Math.round(Math.min(value, 100) * count(bars) / 100));
}

export function LaviniSignalBars({
  value = 0, level, bars = 5, size = '1.75rem', label, className, style, ...props
}: LaviniSignalBarsProps) {
  const total = count(bars);
  const lit = level === undefined ? laviniSignalLevel(value, total)
    : Number.isFinite(level) ? Math.max(0, Math.min(total, Math.round(level))) : 0;

  return (
    <span {...props} className={cx('lavini-signal-bars', className)}
      role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}
      style={{
        '--lavini-signal-bars-size': typeof size === 'number' ? `${size}px` : size,
        '--lavini-signal-bars-intensity': `${100 * lit / total}%`,
        ...style,
      } as CSSProperties}>
      {Array.from({ length: total }, (_, index) => (
        <span key={index} className="lavini-signal-bars-stem" data-lit={index < lit || undefined}
          style={{ height: `${total === 1 ? 100 : 39 + 61 * index / (total - 1)}%` }}>
          <Bud size="100%" />
        </span>
      ))}
    </span>
  );
}
