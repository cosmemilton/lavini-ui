'use client';

import { useId, type ComponentProps, type ReactNode } from 'react';
import { Blossom } from '../../internal/blossom';
import { cx } from '../../internal/cx';
import { LaviniField, laviniFieldMessageId } from '../field';

type NativeSwitch = Omit<ComponentProps<'input'>, 'type' | 'size' | 'role' | 'children'>;

export type LaviniSwitchProps = NativeSwitch & {
  label?: ReactNode;
  error?: string;
  size?: 'sm' | 'md';
  inputProps?: Omit<NativeSwitch, 'checked' | 'defaultChecked' | 'onChange'>;
  onCheckedChange?: (checked: boolean) => void;
};

/** A própria caixa de seleção participa do formulário, inclusive ao redefinir os valores. */
export function LaviniSwitch({
  label, error, size = 'md', inputProps, onChange, onCheckedChange, className, style, ...props
}: LaviniSwitchProps) {
  const generatedId = useId();
  const native = { ...inputProps, ...props };
  const id = native.id ?? generatedId;
  const description = cx(native['aria-describedby'], error && laviniFieldMessageId(id));
  return (
    <LaviniField className={cx('lavini-switch', className)} style={style} htmlFor={id}
      data-size={size} error={error} reserveMessage={false}>
      <label className="lavini-switch-target">
        <input {...native} id={id} type="checkbox" role="switch"
          className={cx('lavini-switch-native', inputProps?.className)}
          aria-invalid={error ? true : native['aria-invalid']}
          aria-describedby={description || undefined}
          onChange={event => {
            onChange?.(event);
            onCheckedChange?.(event.currentTarget.checked);
          }} />
        <span className="lavini-switch-track" aria-hidden="true">
          <span className="lavini-switch-pearl">
            <Blossom size={20} />
          </span>
        </span>
        {label && <span>{label}</span>}
      </label>
    </LaviniField>
  );
}
