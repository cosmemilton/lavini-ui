'use client';

import { useId, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { useMergeRefs } from '@floating-ui/react';
import { Check, Eye, EyeOff, Minus, Plus, X } from 'lucide-react';
import { cx } from '../../internal/cx';
import { strings } from '../../internal/strings';
import { LaviniButton } from '../button';
import { LaviniField, laviniFieldMessageId, type LaviniFieldProps } from '../field';

export type LaviniInputProps = Omit<ComponentProps<'input'>, 'size'> &
  Pick<LaviniFieldProps, 'label' | 'labelHint' | 'optional' | 'optionalLabel' | 'requiredLabel' |
    'density' | 'error' | 'success' | 'layout' | 'reserveMessage'> & {
    size?: 'sm' | 'md' | 'lg';
    appearance?: 'default' | 'floating';
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    startButton?: ReactNode;
    endButton?: ReactNode;
    helperText?: ReactNode;
    numeric?: boolean | 'integer' | 'decimal';
    clearable?: boolean;
    clearLabel?: string;
    onClear?: () => void;
    incrementLabel?: string;
    decrementLabel?: string;
    showPasswordLabel?: string;
    hidePasswordLabel?: string;
  };

/** Input nativo. A ref e os eventos se referem ao campo, inclusive nas ações auxiliares. */
export function LaviniInput({
  id, ref, label, labelHint, required, optional, requiredLabel, optionalLabel, layout,
  type = 'text', numeric, size = 'md', appearance = 'default', density, helperText, error, success, reserveMessage = true,
  startIcon, endIcon, startButton, endButton, clearable, clearLabel = strings.clear, onClear,
  incrementLabel = strings.increment, decrementLabel = strings.decrement,
  showPasswordLabel = strings.showPassword, hidePasswordLabel = strings.hidePassword,
  step, inputMode, disabled, readOnly, width, className, 'aria-describedby': describedBy,
  ...props
}: LaviniInputProps) {
  const uid = useId();
  const inputId = id ?? uid;
  const input = useRef<HTMLInputElement>(null);
  const mergedRef = useMergeRefs([input, ref]);
  const [revealed, setRevealed] = useState(false);
  const number = Boolean(numeric || type === 'number');
  const password = !number && type === 'password';
  const actualType = number ? 'number' : password && revealed ? 'text' : type;
  const hasMessage = Boolean(helperText || error || reserveMessage);

  function edit(action: 'clear' | 'increment' | 'decrement') {
    const node = input.current;
    if (!node || node.disabled || node.readOnly) return;
    const before = node.value;
    if (action === 'clear') {
      // O setter nativo preserva a notificação de onChange em campos controlados.
      const proto = node.ownerDocument.defaultView?.HTMLInputElement.prototype;
      if (proto) Object.getOwnPropertyDescriptor(proto, 'value')?.set?.call(node, '');
    } else {
      const free = node.step === 'any';
      if (free) node.step = '1';
      if (action === 'increment') node.stepUp();
      else node.stepDown();
      if (free) node.step = 'any';
    }
    node.focus({ preventScroll: true });
    if (before !== node.value) node.dispatchEvent(new Event('input', { bubbles: true }));
    if (action === 'clear') onClear?.();
  }

  return (
    <LaviniField htmlFor={inputId} label={label} labelHint={labelHint} layout={layout}
      required={required} optional={optional} requiredLabel={requiredLabel} optionalLabel={optionalLabel}
      density={density} error={error} description={helperText} success={success}
      reserveMessage={reserveMessage} style={{ width }}>
      <div className="lavini-input" data-size={size} data-appearance={appearance} data-numeric={number || undefined}
        data-status={error ? 'error' : success ? 'success' : undefined}
        data-disabled={disabled || undefined} data-readonly={readOnly || undefined}>
        {number && (
          <LaviniButton type="button" iconOnly icon={<Minus />} variant="soft" size="sm"
            aria-label={decrementLabel} aria-controls={inputId} disabled={disabled || readOnly}
            onClick={() => edit('decrement')} />
        )}
        {startButton}
        {startIcon && <span className="lavini-input-icon" aria-hidden="true">{startIcon}</span>}
        <input
          placeholder={clearable ? ' ' : undefined}
          {...props}
          ref={mergedRef} className={cx('lavini-input-control', className)} id={inputId}
          type={actualType} disabled={disabled} readOnly={readOnly} required={required}
          inputMode={inputMode ?? (numeric === 'decimal' ? 'decimal' : number ? 'numeric' : undefined)}
          step={step ?? (numeric === 'decimal' ? .01 : undefined)}
          aria-invalid={error ? true : props['aria-invalid']}
          aria-describedby={cx(describedBy, hasMessage && laviniFieldMessageId(inputId)) || undefined}
        />
        {success && !error && <span className="lavini-input-icon" aria-hidden="true"><Check /></span>}
        {clearable && !readOnly && !disabled && (
          <LaviniButton type="button" className="lavini-input-clear" iconOnly icon={<X />} size="sm"
            variant="ghost" aria-label={clearLabel} aria-controls={inputId} onClick={() => edit('clear')} />
        )}
        {endIcon && <span className="lavini-input-icon" aria-hidden="true">{endIcon}</span>}
        {password && (
          <LaviniButton type="button" iconOnly icon={revealed ? <EyeOff /> : <Eye />} size="sm"
            variant="ghost" disabled={disabled} aria-label={revealed ? hidePasswordLabel : showPasswordLabel}
            aria-controls={inputId} onClick={() => setRevealed(value => !value)} />
        )}
        {endButton}
        {number && (
          <LaviniButton type="button" iconOnly icon={<Plus />} variant="soft" size="sm"
            aria-label={incrementLabel} aria-controls={inputId} disabled={disabled || readOnly}
            onClick={() => edit('increment')} />
        )}
      </div>
    </LaviniField>
  );
}
