import type { ComponentProps } from 'react';
import { CalendarDays, Clock3 } from 'lucide-react';
import { cx } from '../../internal/cx';
import { NativeField, type NativeFieldProps } from './native-field';

export type LaviniNativeInputProps = Omit<ComponentProps<'input'>, 'children'> & NativeFieldProps;

/** A ref, as restrições de validação e os atributos HTML pertencem ao input. */
export function LaviniNativeInput({
  label, error, helperText, validationMessage = 'Confira o valor informado.', density,
  optional, optionalLabel, requiredLabel, reserveMessage, className, ...props
}: LaviniNativeInputProps) {
  const PickerIcon = props.type === 'time' ? Clock3
    : ['date', 'datetime-local', 'month', 'week'].includes(props.type ?? '') ? CalendarDays : null;
  return (
    <NativeField className="lavini-native-input" label={label} error={error} helperText={helperText}
      density={density} optional={optional} optionalLabel={optionalLabel} requiredLabel={requiredLabel}
      validationMessage={validationMessage} reserveMessage={reserveMessage}
      adornment={PickerIcon && !props.readOnly && (
        <span className="lavini-native-input-picker" aria-hidden="true"><PickerIcon size={20} strokeWidth={1.75} /></span>
      )}>
      <input className={cx('lavini-native-input-control', className)} {...props} />
    </NativeField>
  );
}
