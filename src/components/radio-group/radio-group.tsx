'use client';

import { useId, type ComponentProps, type ReactNode } from 'react';
import { Blossom } from '../../internal/blossom';
import { cx } from '../../internal/cx';
import { LaviniField, laviniFieldMessageId } from '../field';

export type LaviniRadioOption = {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
};

export type LaviniRadioGroupProps = Omit<ComponentProps<'div'>, 'defaultValue' | 'onChange' | 'children'> & {
  name?: string;
  form?: string;
  label?: ReactNode;
  options: readonly LaviniRadioOption[];
  value?: string | null;
  defaultValue?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  presentation?: 'list' | 'card' | 'inline';
};

/** O teclado e o envio são nativos. O estilo acompanha o rádio marcado, inclusive após um reset. */
export function LaviniRadioGroup({
  name, form, label, options, value, defaultValue, onChange, required, disabled, error,
  presentation = 'list', className, 'aria-labelledby': labelledBy, 'aria-describedby': describedBy, ...props
}: LaviniRadioGroupProps) {
  const id = useId();
  const labelId = label ? `${id}-label` : undefined;
  const errorId = error ? laviniFieldMessageId(id) : undefined;
  return (
    <LaviniField {...props} className={cx('lavini-radio-group', className)} data-presentation={presentation}
      htmlFor={id} error={error} reserveMessage={false} role="radiogroup"
      aria-labelledby={labelledBy ?? labelId} aria-describedby={cx(describedBy, errorId) || undefined}
      aria-invalid={error ? true : props['aria-invalid']} aria-required={required} aria-disabled={disabled}>
      {label && <div className="lavini-kicker lavini-radio-group-label" id={labelId}>{label}</div>}
      <div className="lavini-radio-group-options">
        {options.map((option, index) => {
          const titleId = `${id}-option-${index}`;
          const descriptionId = option.description ? `${titleId}-description` : undefined;
          return (
            <label key={option.value} className="lavini-radio-group-option">
              <input className="lavini-radio-group-native" type="radio" name={name ?? id} form={form}
                value={option.value} required={required} disabled={disabled || option.disabled}
                checked={value === undefined ? undefined : value === option.value}
                defaultChecked={value === undefined ? defaultValue === option.value : undefined}
                aria-labelledby={titleId} aria-describedby={cx(descriptionId, errorId) || undefined}
                aria-invalid={error ? true : undefined}
                onChange={event => onChange?.(event.currentTarget.value)} />
              <span className="lavini-radio-group-ring" aria-hidden="true">
                <Blossom size={20} />
              </span>
              <span className="lavini-radio-group-copy">
                <span id={titleId}>{option.label}</span>
                {option.description && <span className="lavini-radio-group-description"
                  id={descriptionId}>{option.description}</span>}
              </span>
            </label>
          );
        })}
      </div>
    </LaviniField>
  );
}
