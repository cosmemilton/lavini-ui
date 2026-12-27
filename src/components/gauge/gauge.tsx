import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { Blossom } from '../../internal/blossom';
import { cx } from '../../internal/cx';

export type LaviniGaugeTone = 'plum' | 'primary' | 'info' | 'success' | 'warning' | 'danger' | 'neutral';
export type LaviniGaugeValueContext = { value: number; min: number; max: number; percent: number };
export type LaviniGaugeProps = ComponentProps<'div'> & {
  value: number;
  min?: number;
  max?: number;
  tone?: LaviniGaugeTone;
  trackColor?: string;
  size?: number;
  thickness?: number;
  arc?: number;
  startAngle?: number;
  rounded?: boolean;
  label?: ReactNode;
  showValue?: boolean;
  valueFormat?: (context: LaviniGaugeValueContext) => ReactNode;
  valueFontSize?: number;
  minValueFontSize?: number;
  autoFitValue?: boolean;
};

function finite(n: number, fallback: number) {
  return Number.isFinite(n) ? n : fallback;
}

export function LaviniGauge({
  min = 0, max = 100, value, tone = 'plum', color, trackColor,
  size = 224, thickness, arc = 270, startAngle, rounded = true,
  label, showValue = true, valueFormat, valueFontSize, minValueFontSize, autoFitValue = true,
  children, className, style, ...rest
}: LaviniGaugeProps) {
  const low = finite(min, 0);
  const high = Math.max(low, finite(max, 100));
  const current = Math.min(high, Math.max(low, finite(value, low)));
  const ratio = high > low ? (current - low) / (high - low) : 0;
  const percent = ratio * 100;
  const formatted = valueFormat?.({ value: current, min: low, max: high, percent }) ?? Math.round(percent) + '%';
  const plainText = typeof formatted === 'string' || typeof formatted === 'number' ? String(formatted) : null;
  const diameter = Math.max(1, finite(size, 224));
  const stroke = Math.min(diameter * .14, Math.max(1, finite(thickness ?? diameter * .0625, diameter * .0625)));
  const center = diameter / 2;
  const radius = diameter * .45 - stroke / 2;
  const sweep = Math.max(0, Math.min(360, finite(arc, 270)));
  const origin = startAngle == null ? 90 + (360 - sweep) / 2 : finite(startAngle, -90);
  const end = (origin + sweep * ratio) * Math.PI / 180;
  const length = Math.PI * radius * sweep / 180;
  const gap = Math.PI * radius * 2;
  const steps = Math.max(1, Math.round(sweep / 7.5));
  const pointer = diameter * .068;
  const inner = 2 * (radius - stroke / 2) * .86;
  const preferred = valueFontSize ?? diameter * .25;
  const minimum = Math.min(preferred, minValueFontSize ?? preferred * .55);
  const fit = plainText ? inner / (plainText.length * .55) : preferred;
  const fontSize = autoFitValue ? Math.min(preferred, Math.max(minimum, fit)) : preferred;
  const ink = color ?? (tone === 'plum' || tone === 'primary' ? 'var(--lavini-plum)' : 'var(--lavini-' + tone + '-ink)');
  const ring = { cx: center, cy: center, r: radius, transform: 'rotate(' + origin + ' ' + center + ' ' + center + ')' };
  const accessibleLabel = typeof label === 'string' ? label : 'Progresso';

  return (
    <div role="progressbar" aria-label={rest['aria-labelledby'] ? undefined : accessibleLabel}
      aria-valuemin={low} aria-valuemax={high} aria-valuenow={current}
      aria-valuetext={plainText ?? Math.round(percent) + '%'} {...rest}
      className={cx('lavini-gauge', className)}
      style={{ width: diameter, '--lavini-gauge-ink': ink, ...style } as CSSProperties}>
      <svg aria-hidden="true" viewBox={`0 0 ${diameter} ${diameter}`} className="lavini-gauge-face">
        <g fill="none" strokeWidth={stroke} strokeLinecap={rounded ? 'round' : 'butt'}>
          {length > 0 && <circle {...ring} stroke={trackColor ?? 'var(--lavini-lilac)'} strokeDasharray={length + ' ' + gap} />}
          {ratio > 0 && length > 0 && (
            <circle {...ring} stroke="currentColor" strokeDasharray={length * ratio + ' ' + gap} />
          )}
        </g>
        <g strokeLinecap="round" strokeWidth={diameter * .0055}>
          {Array.from({ length: steps + (sweep === 360 ? 0 : 1) }, (_, i) => (
            <line key={i} x1={diameter * .964} x2={diameter * (i % 4 ? .98 : .993)} y1={center} y2={center}
              stroke={i / steps <= ratio ? 'currentColor' : 'var(--lavini-line-control)'}
              transform={`rotate(${origin + i * sweep / steps} ${center} ${center})`} />
          ))}
        </g>
        <g transform={`translate(${center + radius * Math.cos(end)} ${center + radius * Math.sin(end)})`}>
          <circle r={pointer} fill="var(--lavini-surface-solid)" stroke="currentColor" strokeWidth={diameter * .006} />
          <Blossom size={1.8 * pointer} x={-.9 * pointer} y={-.9 * pointer} />
        </g>
      </svg>
      <div className="lavini-gauge-center" style={{ width: inner / diameter * 100 + '%' }}>
        {children ?? <>
          {showValue && <span className="lavini-gauge-value" title={plainText ?? undefined}
            style={{ fontSize: 'max(1.25rem, ' + fontSize / diameter * 100 + 'cqi)' }}>{formatted}</span>}
          {label != null && <span className="lavini-gauge-label">{label}</span>}
        </>}
      </div>
    </div>
  );
}
