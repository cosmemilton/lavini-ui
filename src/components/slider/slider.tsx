'use client';

import { useFormReset } from '../../internal/use-form-reset';
import {
  useRef, useState, type ChangeEvent, type ComponentProps,
  type CSSProperties, type ReactNode,
} from 'react';
import { Blossom, Bud } from '../../internal/blossom';
import { cx } from '../../internal/cx';
import type { LaviniBadgeTone } from '../badge';

export type LaviniSliderMark = { value: number; label?: ReactNode };
export type LaviniSliderProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue' | 'onChange'> & {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number, event: ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  srOnlyLabel?: boolean;
  showValue?: boolean;
  valueFormat?: (value: number) => ReactNode;
  marks?: readonly (LaviniSliderMark | number)[];
  size?: 'sm' | 'md' | 'lg';
  tone?: LaviniBadgeTone;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  disabled?: boolean;
  name?: string;
  form?: string;
  inputProps?: Omit<ComponentProps<'input'>, 'type' | 'size' | 'value' | 'defaultValue' | 'onChange' | 'ref'>;
};

function snap(value: number, min: number, max: number, step: number) {
  if (max <= min) return min;
  const count = Math.floor((max - min) / step + 1e-10);
  const index = Math.min(count, Math.max(0, Math.round((value - min) / step)));
  return Number((min + index * step).toPrecision(14));
}

export function LaviniSlider({
  value, defaultValue, min = 0, max = 100, step = 1, onChange, label, srOnlyLabel,
  showValue = true, valueFormat, marks = [], size = 'md', tone = 'default',
  startAdornment, endAdornment, disabled, name, form, inputProps,
  'aria-label': ariaLabel, 'aria-labelledby': labelledBy, 'aria-describedby': describedBy,
  className, tabIndex, ...props
}: LaviniSliderProps) {
  const initial = useRef(defaultValue ?? (min + max) / 2);
  const [internal, setInternal] = useState(initial.current);
  const input = useRef<HTMLInputElement>(null);
  const interval = step > 0 ? step : 1;
  const current = snap(value ?? internal, min, max, interval);
  const format = valueFormat?.(current);
  const percent = (v: number) => max <= min ? 0 : 100 * (v - min) / (max - min);
  const position = (v: number) => percent(v) + '%';
  const tickMarks = marks.map(mark => typeof mark === 'number' ? { value: mark } : mark)
    .filter(mark => mark.value >= min && mark.value <= max);

  useFormReset(input, form, () => {
    if (value === undefined) setInternal(initial.current);
  });

  function change(event: ChangeEvent<HTMLInputElement>) {
    const next = event.currentTarget.valueAsNumber;
    if (value === undefined) setInternal(next);
    onChange?.(next, event);
  }

  return (
    <div {...props} className={cx('lavini-slider', className)} data-size={size} data-tone={tone}>
      {((label && !srOnlyLabel) || showValue) && (
        <div className="lavini-slider-header" aria-hidden="true">
          {!srOnlyLabel && label && <span>{label}</span>}
          {showValue && <span className="lavini-slider-value">{format ?? current}</span>}
        </div>
      )}
      <div className="lavini-slider-row">
        {startAdornment && <span className="lavini-slider-icon" aria-hidden="true">{startAdornment}</span>}
        <div className="lavini-slider-control" style={{ '--lavini-slider-position': position(current) } as CSSProperties}>
          <input
            ref={input} aria-label={label || ariaLabel} aria-labelledby={labelledBy} aria-describedby={describedBy}
            aria-valuetext={typeof format === 'string' ? format : undefined}
            name={name} form={form} disabled={disabled} tabIndex={tabIndex} {...inputProps}
            type="range" min={min} max={max} step={interval} value={current} onChange={change}
          />
          <div className="lavini-slider-rail" aria-hidden="true">
            <span className="lavini-slider-fill" />
            {tickMarks.map(mark => (
              <span key={mark.value} className="lavini-slider-mark" data-passed={mark.value <= current || undefined}
                style={{
                  insetInlineStart: position(mark.value),
                  '--lavini-slider-distance': Math.abs(percent(mark.value) - percent(current)) + 'cqi',
                } as CSSProperties}>
                <Bud size="1em" />
              </span>
            ))}
            <span className="lavini-slider-handle"><Blossom size="74%" /></span>
          </div>
          {tickMarks.some(mark => mark.label != null) && (
            <div className="lavini-slider-labels" aria-hidden="true">
              {tickMarks.map(mark => mark.label != null && (
                <span key={mark.value} style={{ insetInlineStart: position(mark.value) }}
                  data-edge={mark.value === min ? 'start' : mark.value === max ? 'end' : undefined}>
                  {mark.label}
                </span>
              ))}
            </div>
          )}
        </div>
        {endAdornment && <span className="lavini-slider-icon" aria-hidden="true">{endAdornment}</span>}
      </div>
    </div>
  );
}
