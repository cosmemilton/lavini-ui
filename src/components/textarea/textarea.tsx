'use client';

import { useId, useLayoutEffect, useRef, useState,
  type ComponentProps, type CSSProperties, type ReactNode } from 'react';
import { useMergeRefs } from '@floating-ui/react';
import { Check } from 'lucide-react';
import { cx } from '../../internal/cx';
import { useFormReset } from '../../internal/use-form-reset';
import { LaviniField, laviniFieldMessageId, type LaviniFieldProps } from '../field';

export type LaviniTextareaProps = Omit<ComponentProps<'textarea'>, 'children' | 'value' | 'defaultValue'> &
  Pick<LaviniFieldProps, 'label' | 'labelHint' | 'success' | 'error' | 'optional' | 'optionalLabel' |
    'requiredLabel' | 'reserveMessage' | 'density' | 'layout'> & {
    value?: string;
    defaultValue?: string;
    helperText?: ReactNode;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    startButton?: ReactNode;
    endButton?: ReactNode;
    autoGrow?: boolean;
    counter?: boolean;
    counterLabel?: (count: number, maxLength?: number) => string;
  };

function describeCount(count: number, max?: number) {
  return max == null ? `${count} ${count === 1 ? 'caractere' : 'caracteres'}`
    : `${count} de ${max} caracteres`;
}

export function LaviniTextarea({
  id, ref, label, labelHint, success, error, helperText, required, optional, requiredLabel, optionalLabel,
  reserveMessage = true, density, layout, startIcon, endIcon, startButton, endButton,
  autoGrow = true, counter = true, counterLabel = describeCount, rows = 3, maxLength,
  disabled, readOnly, value, defaultValue, onChange, className, style, 'aria-describedby': describedBy,
  ...props
}: LaviniTextareaProps) {
  const uid = useId();
  const inputId = id ?? uid;
  const input = useRef<HTMLTextAreaElement>(null);
  const mergedRef = useMergeRefs([input, ref]);
  const [localCount, setLocalCount] = useState(defaultValue?.length ?? 0);
  const count = value?.length ?? localCount;
  const hasMessage = Boolean(error || helperText || reserveMessage);
  const footer = Boolean(counter || startButton || endButton || endIcon || (success && !error));

  // Mantém o contador sincronizado depois de um reset nativo, inclusive com form externo.
  useFormReset(input, props.form, () => {
    const node = input.current;
    if (!node || value !== undefined) return;
    setLocalCount(node.value.length);
    fit(node);
  });

  useLayoutEffect(() => {
    const node = input.current;
    if (!node || !autoGrow || CSS.supports('field-sizing', 'content')) return;
    fit(node);
    let width = node.clientWidth;
    const observer = new ResizeObserver(() => {
      if (width !== node.clientWidth) {
        width = node.clientWidth;
        fit(node);
      }
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      node.style.height = '';
    };
  }, [autoGrow, rows, value]);

  return (
    <LaviniField htmlFor={inputId} label={label} labelHint={labelHint} density={density} layout={layout}
      required={required} optional={optional} requiredLabel={requiredLabel} optionalLabel={optionalLabel}
      description={helperText} error={error} success={success} reserveMessage={reserveMessage}>
      <fieldset className="lavini-textarea" disabled={disabled} data-readonly={readOnly || undefined}
        data-status={error ? 'error' : success ? 'success' : undefined}>
        <div className="lavini-textarea-body">
          {startIcon && <span className="lavini-textarea-icon" aria-hidden="true">{startIcon}</span>}
          <textarea {...props} id={inputId} ref={mergedRef} className={cx('lavini-textarea-control', className)}
            style={{ '--lavini-textarea-rows': rows, ...style } as CSSProperties}
            data-grow={autoGrow || undefined} rows={rows} maxLength={maxLength}
            required={required} disabled={disabled} readOnly={readOnly}
            aria-invalid={error ? true : props['aria-invalid']}
            aria-describedby={cx(describedBy, hasMessage && laviniFieldMessageId(inputId),
              counter && `${inputId}-count`) || undefined}
            value={value} defaultValue={defaultValue}
            onChange={event => {
              if (value === undefined) {
                setLocalCount(event.currentTarget.value.length);
                fit(event.currentTarget);
              }
              onChange?.(event);
            }}
          />
        </div>
        {footer && (
          <div className="lavini-textarea-footer">
            {startButton}
            <span className="lavini-textarea-spacer" />
            {success && !error && <span className="lavini-textarea-icon" aria-hidden="true"><Check /></span>}
            {counter && (
              <span className="lavini-textarea-count" id={`${inputId}-count`}>
                <span className="lavini-sr-only">{counterLabel(count, maxLength)}</span>
                <span aria-hidden="true">{count}{maxLength != null && <em> / {maxLength}</em>}</span>
              </span>
            )}
            {endIcon && <span className="lavini-textarea-icon" aria-hidden="true">{endIcon}</span>}
            {endButton}
          </div>
        )}
      </fieldset>
    </LaviniField>
  );
}

/** Em navegadores sem field-sizing, rows fornece a altura mínima. */
function fit(node: HTMLTextAreaElement) {
  if (!node.dataset.grow || CSS.supports('field-sizing', 'content')) return;
  node.style.height = 'auto';
  node.style.height = `${node.scrollHeight}px`;
}
