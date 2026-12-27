'use client';

import { useId, type ComponentProps, type ReactNode } from 'react';
import { Blossom } from '../../internal/blossom';
import { cx } from '../../internal/cx';
import { LaviniBadge } from '../badge';
import { LaviniIconBadge } from '../icon-badge';

type InputProps = ComponentProps<'input'>;
type ChoiceProps = Pick<InputProps, 'checked' | 'defaultChecked' | 'disabled' | 'name' | 'onChange' | 'required'>;

export type LaviniChoiceCardProps = Omit<ComponentProps<'label'>, 'children' | 'htmlFor' | 'title' | 'onChange'> &
  ChoiceProps & {
    title: ReactNode;
    description?: ReactNode;
    icon?: ReactNode;
    meta?: ReactNode;
    multiple?: boolean;
    value?: string;
    error?: string;
    onCheckedChange?: (checked: boolean) => void;
    inputProps?: Omit<InputProps, keyof ChoiceProps | 'type' | 'value' | 'defaultValue' | 'children'>;
  };

/** O navegador coordena os rádios irmãos. A aparência acompanha :checked, inclusive no reset. */
export function LaviniChoiceCard({
  title, description, icon, meta, multiple, value, name, checked, defaultChecked, disabled, required,
  onChange, onCheckedChange, inputProps, error, className, ...props
}: LaviniChoiceCardProps) {
  const id = useId();
  const describedBy = cx(
    inputProps?.['aria-describedby'],
    description != null && `${id}-description`,
    meta != null && `${id}-meta`,
    error && `${id}-error`,
  );

  return (
    <label {...props} className={cx('lavini-choice-card', className)}>
      <input {...inputProps} className={cx('lavini-choice-card-input', inputProps?.className)}
        type={multiple ? 'checkbox' : 'radio'} value={value} name={name}
        checked={checked} defaultChecked={defaultChecked} required={required} disabled={disabled}
        aria-labelledby={inputProps?.['aria-labelledby'] ?? (inputProps?.['aria-label'] ? undefined : `${id}-title`)}
        aria-invalid={error ? true : inputProps?.['aria-invalid']}
        aria-describedby={describedBy || undefined}
        onChange={event => {
          onChange?.(event);
          onCheckedChange?.(event.currentTarget.checked);
        }} />
      {meta != null && (
        <span className="lavini-choice-card-meta" id={`${id}-meta`}>
          {typeof meta === 'string' ? <LaviniBadge>{meta}</LaviniBadge> : meta}
        </span>
      )}
      <span className="lavini-choice-card-content">
        {icon != null && <LaviniIconBadge className="lavini-choice-card-tile" icon={icon} aria-hidden="true" />}
        <span className="lavini-choice-card-mark"><Blossom size={20} /></span>
        <span className="lavini-choice-card-copy">
          <span className="lavini-choice-card-title" id={`${id}-title`}>{title}</span>
          {description != null && (
            <span className="lavini-choice-card-description" id={`${id}-description`}>{description}</span>
          )}
          {error && <span className="lavini-choice-card-error" id={`${id}-error`} aria-live="polite">{error}</span>}
        </span>
      </span>
    </label>
  );
}
