'use client';

import { Fragment, useId, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { useFormReset } from '../../internal/use-form-reset';
import { useMergeRefs } from '@floating-ui/react';
import { cx } from '../../internal/cx';
import { LaviniField, laviniFieldMessageId, type LaviniFieldProps } from '../field';

export type LaviniInputOTPProps = Omit<ComponentProps<'input'>,
  'type' | 'size' | 'minLength' | 'maxLength' | 'value' | 'defaultValue' | 'onChange' | 'pattern'> &
  Pick<LaviniFieldProps, 'label' | 'labelHint' | 'density' | 'error' | 'success' | 'reserveMessage' |
    'optional' | 'requiredLabel' | 'optionalLabel'> & {
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    helperText?: ReactNode;
    length?: number;
    groupSize?: number;
  };

const digits = (text: string) => text.replace(/\D/g, '');

/** Um único campo recebe foco, preenchimento automático e validação. As casas espelham a seleção. */
export function LaviniInputOTP({
  id, ref, label, labelHint, helperText, length = 6, groupSize, density, success,
  required, optional, requiredLabel, optionalLabel, disabled, readOnly, error, reserveMessage = true,
  value, defaultValue = '', onChange, className, autoComplete = 'one-time-code', inputMode = 'numeric',
  'aria-describedby': describedBy, 'aria-label': ariaLabel, onSelect, onClick, onPaste, onFocus, onBlur,
  ...props
}: LaviniInputOTPProps) {
  const uid = useId();
  const inputId = id ?? uid;
  const input = useRef<HTMLInputElement>(null);
  const mergedRef = useMergeRefs([input, ref]);
  const count = Number.isSafeInteger(length) && length > 0 ? length : 6;
  const split = groupSize ?? (count >= 6 && count % 2 === 0 ? count / 2 : 0);
  const [local, setLocal] = useState(defaultValue);
  const code = digits(value ?? local).slice(0, count);
  const [selection, setSelection] = useState<[number, number] | null>(null);
  const [start, end] = selection ?? [code.length, code.length];
  const current = Math.min(start, count - 1);
  const hasMessage = Boolean(helperText || error || reserveMessage);

  useFormReset(input, props.form, () => {
    if (value !== undefined) return;
    setLocal(defaultValue);
    setSelection(null);
  });

  function readSelection(node: HTMLInputElement) {
    setSelection([node.selectionStart ?? 0, node.selectionEnd ?? 0]);
  }

  function commit(text: string, caret: number) {
    const next = digits(text).slice(0, count);
    const position = Math.min(caret, next.length);
    if (value === undefined) setLocal(next);
    if (code !== next) onChange?.(next);
    setSelection([position, position]);
    const node = input.current;
    queueMicrotask(() => {
      if (node && node.ownerDocument.activeElement === node) node.setSelectionRange(position, position);
    });
  }

  return (
    <LaviniField htmlFor={inputId} label={label} labelHint={labelHint} required={required} optional={optional}
      requiredLabel={requiredLabel} optionalLabel={optionalLabel} density={density} description={helperText}
      error={error} success={success} reserveMessage={reserveMessage}>
      <div className="lavini-input-otp" data-disabled={disabled || undefined}
        style={{ maxInlineSize: `${count * 4.7}rem` }}
        data-status={error ? 'error' : success ? 'success' : undefined}>
        <input {...props} id={inputId} ref={mergedRef} className={cx('lavini-input-otp-control', className)}
          type="text" value={code} maxLength={count} pattern={`[0-9]{${count}}`} required={required}
          inputMode={inputMode} autoComplete={autoComplete} disabled={disabled} readOnly={readOnly}
          aria-label={ariaLabel ?? (label || props['aria-labelledby'] ? undefined : 'Código de verificação')}
          aria-invalid={error ? true : props['aria-invalid']}
          aria-describedby={cx(describedBy, hasMessage && laviniFieldMessageId(inputId)) || undefined}
          onChange={event => {
            const node = event.currentTarget;
            commit(node.value, digits(node.value.slice(0, node.selectionStart ?? node.value.length)).length);
          }}
          onSelect={event => { readSelection(event.currentTarget); onSelect?.(event); }}
          onFocus={event => { readSelection(event.currentTarget); onFocus?.(event); }}
          onBlur={event => { setSelection(null); onBlur?.(event); }}
          onClick={event => {
            onClick?.(event);
            if (event.defaultPrevented || !event.detail) return;
            const node = event.currentTarget;
            const cells = node.parentElement?.querySelectorAll('[data-cell]');
            if (!cells) return;
            const index = Array.from(cells).findIndex(cell => event.clientX < cell.getBoundingClientRect().right);
            const pos = index < 0 ? code.length : Math.min(index, code.length);
            if (event.detail > 1) node.select();
            else node.setSelectionRange(pos, pos + 1);
            readSelection(node);
          }}
          onPaste={event => {
            onPaste?.(event);
            if (event.defaultPrevented || readOnly) return;
            event.preventDefault();
            const inserted = digits(event.clipboardData.getData('text'));
            if (!inserted) return;
            const from = event.currentTarget.selectionStart ?? 0;
            const to = event.currentTarget.selectionEnd ?? from;
            if (inserted.length >= count) commit(inserted, count);
            else commit(code.slice(0, from) + inserted + code.slice(to), from + inserted.length);
          }}
        />
        {Array.from({ length: count }, (_, i) => (
          <Fragment key={i}>
            {split > 0 && i > 0 && i % split === 0 && <span className="lavini-input-otp-dash" aria-hidden="true" />}
            <span className="lavini-input-otp-cell" data-cell="" aria-hidden="true"
              data-current={i === current && start === end || undefined}
              data-selected={i >= start && i < end || undefined}
              data-filled={!!code[i] || undefined}>{code[i]}</span>
          </Fragment>
        ))}
      </div>
    </LaviniField>
  );
}
