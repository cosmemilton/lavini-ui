'use client';

import { useId, useRef, useState, type ComponentProps, type CSSProperties, type KeyboardEvent } from 'react';
import { useFormReset } from '../../internal/use-form-reset';
import { cx } from '../../internal/cx';
import { LaviniChoiceCard, type LaviniChoiceCardProps } from '../choice-card';
import { LaviniField, laviniFieldMessageId } from '../field';

export type LaviniChoiceCardOption = Pick<LaviniChoiceCardProps, 'title' | 'description' | 'icon' | 'meta' | 'disabled'> & {
  value: string;
};

export type LaviniChoiceCardGroupProps = Omit<ComponentProps<'div'>, 'children' | 'onChange' | 'defaultValue'> & {
  options: readonly LaviniChoiceCardOption[];
  name?: string;
  label?: string;
  columns?: number;
  form?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
} & (
  | { multiple?: false; value?: string | null; defaultValue?: string | null; onChange?: (value: string) => void }
  | { multiple: true; value?: string[]; defaultValue?: string[]; onChange?: (values: string[]) => void }
);

/** A seleção múltipla segue a ordem dos controles na grade, mesmo quando os cliques são invertidos. */
export function LaviniChoiceCardGroup(props: LaviniChoiceCardGroupProps) {
  const {
    options, name, label, columns = 2, form, disabled, required, error, className,
    multiple, value, defaultValue, onChange, ...rest
  } = props;
  const id = useId();
  const grid = useRef<HTMLDivElement>(null);
  const [local, setLocal] = useState(defaultValue ?? null);
  const current = value === undefined ? local : value;
  const selected = (key: string) => Array.isArray(current) ? current.includes(key) : key === current;
  const needsChoice = required && (!multiple || !options.some(item => !item.disabled && selected(item.value)));

  useFormReset(grid, form, () => {
    if (value === undefined) setLocal(defaultValue ?? null);
  });

  function change(key: string, checked: boolean) {
    if (multiple) {
      const next = options.filter(option => option.value === key ? checked : selected(option.value))
        .map(option => option.value);
      if (value === undefined) setLocal(next);
      onChange?.(next);
    } else {
      if (value === undefined) setLocal(key);
      onChange?.(key);
    }
  }

  // Os rádios já tratam as setas. Nas caixas elas movem só o foco e Espaço alterna a marcação.
  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
    const previous = event.key === 'ArrowLeft' || event.key === 'ArrowUp';
    if (!previous && event.key !== 'ArrowRight' && event.key !== 'ArrowDown') return;
    const fields = Array.from(event.currentTarget.querySelectorAll<HTMLInputElement>('input[type="checkbox"]:enabled'));
    const index = fields.findIndex(input => input === event.target);
    if (index < 0) return;
    event.preventDefault();
    fields[(index + (previous ? -1 : 1) + fields.length) % fields.length].focus();
  }

  const describedBy = cx(rest['aria-describedby'], error && laviniFieldMessageId(id)) || undefined;
  return (
    <div {...rest} className={cx('lavini-choice-card-group', className)}
      role={multiple ? 'group' : 'radiogroup'}
      aria-labelledby={label ? `${id}-label` : rest['aria-labelledby']}
      aria-describedby={describedBy} aria-disabled={disabled}
      aria-required={multiple ? undefined : required} aria-invalid={error ? true : rest['aria-invalid']}>
      {label && <span className="lavini-kicker lavini-choice-card-group-label" id={`${id}-label`}>{label}</span>}
      <LaviniField htmlFor={id} error={error} reserveMessage={false}>
        <div className="lavini-choice-card-group-grid" ref={grid} onKeyDown={multiple ? navigate : undefined}
          style={{ '--lavini-choice-columns': Number.isFinite(columns) ? Math.max(1, Math.floor(columns)) : 2 } as CSSProperties}>
          {options.map(option => (
            <LaviniChoiceCard key={option.value} {...option} multiple={multiple} name={name ?? id}
              required={needsChoice} disabled={disabled || option.disabled}
              inputProps={{ form, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy }}
              checked={selected(option.value)} onCheckedChange={checked => change(option.value, checked)} />
          ))}
        </div>
      </LaviniField>
    </div>
  );
}
