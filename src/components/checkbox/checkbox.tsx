'use client';

import { useId, useLayoutEffect, useRef, type ComponentProps, type ReactNode } from 'react';
import { useMergeRefs } from '@floating-ui/react';
import { Check, Minus } from 'lucide-react';
import { cx } from '../../internal/cx';
import { LaviniField, laviniFieldMessageId } from '../field';

export type LaviniCheckboxProps = Omit<ComponentProps<'input'>, 'type' | 'children'> & {
  label?: ReactNode;
  description?: ReactNode;
  error?: string;
  indeterminate?: boolean;
  presentation?: 'default' | 'compact' | 'inputSuffix';
  onCheckedChange?: (checked: boolean) => void;
};

/** O estado parcial é uma propriedade do controle, independente do valor enviado pelo formulário. */
export function LaviniCheckbox({
  label, description, error, presentation = 'default', indeterminate = false,
  id, ref, onChange, onCheckedChange, className, style,
  'aria-describedby': describedBy, ...props
}: LaviniCheckboxProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const descriptionId = description ? `${controlId}-description` : undefined;
  const input = useRef<HTMLInputElement>(null);
  const mergedRef = useMergeRefs([input, ref]);

  useLayoutEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <LaviniField className={cx('lavini-checkbox', className)} style={style} htmlFor={controlId}
      data-presentation={presentation} error={error} reserveMessage={false}>
      <label className="lavini-checkbox-target">
        <input {...props} type="checkbox" id={controlId} ref={mergedRef} className="lavini-checkbox-native"
          aria-labelledby={props['aria-labelledby'] ?? (label && !props['aria-label'] ? `${controlId}-label` : undefined)}
          aria-invalid={error ? true : props['aria-invalid']}
          aria-describedby={cx(describedBy, descriptionId, error && laviniFieldMessageId(controlId)) || undefined}
          onChange={event => {
            event.currentTarget.indeterminate = indeterminate;
            onChange?.(event);
            onCheckedChange?.(event.currentTarget.checked);
          }} />
        <span className="lavini-checkbox-box" aria-hidden="true">
          {indeterminate ? <Minus strokeWidth={3} /> : <Check strokeWidth={3} />}
        </span>
        {(label || description) && (
          <span className="lavini-checkbox-copy">
            {label && <span id={`${controlId}-label`}>{label}</span>}
            {description && <span id={descriptionId} className="lavini-checkbox-description">{description}</span>}
          </span>
        )}
      </label>
    </LaviniField>
  );
}
