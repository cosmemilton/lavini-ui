'use client';

import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { Blossom } from '../../internal/blossom';
import { cx } from '../../internal/cx';

const sizes = { xs: 4, sm: 8, md: 12, lg: 16 };
export type LaviniBarThickness = keyof typeof sizes | number;

export type LaviniProgressValueContext = {
  value: number;
  min: number;
  max: number;
  fraction: number;
  percent: number;
};

export type LaviniProgressProps = ComponentProps<'div'> & {
  value?: number | null;
  min?: number;
  max?: number;
  label?: string;
  srOnlyLabel?: boolean;
  showValue?: boolean;
  valueFormat?: (context: LaviniProgressValueContext) => ReactNode;
  barThickness?: LaviniBarThickness;
  tone?: 'primary' | 'inherit';
};

/** A falta de valor indica trabalho de duração desconhecida. */
export function LaviniProgress({
  value, min = 0, max = 100, label = 'Progresso', showValue = false, srOnlyLabel,
  valueFormat, barThickness, tone = 'primary', className, style, ...props
}: LaviniProgressProps) {
  if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) {
    min = 0;
    max = 100;
  }
  const current = value != null && Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : undefined;
  const fraction = current === undefined ? 0 : (current - min) / (max - min);
  const percent = Math.round(fraction * 100);
  const height = typeof barThickness === 'string' ? sizes[barThickness] : barThickness;
  const formatted = current !== undefined && valueFormat
    ? valueFormat({ value: current, min, max, fraction, percent })
    : percent + '%';
  const withValue = showValue && current !== undefined;

  return (
    <div role="progressbar" aria-label={label} aria-valuemin={min} aria-valuemax={max}
      aria-valuenow={current}
      aria-valuetext={current !== undefined && valueFormat &&
        (typeof formatted === 'string' || typeof formatted === 'number') ? String(formatted) : undefined}
      {...props} className={cx('lavini-progress', className)} data-tone={tone}
      data-indeterminate={current === undefined || undefined}
      style={{
        '--lavini-progress-height': height && Number.isFinite(height) && height > 0 ? height + 'px' : undefined,
        '--lavini-progress-amount': fraction * 100 + '%',
        ...style,
      } as CSSProperties}>
      {!srOnlyLabel && <span className="lavini-progress-label">{label}</span>}
      {withValue && <span className="lavini-progress-value">{formatted}</span>}
      <div className="lavini-progress-track" aria-hidden="true">
        <div className="lavini-progress-fill" />
        {current !== undefined && <Blossom className="lavini-progress-tip" size="1.4rem" />}
      </div>
    </div>
  );
}
