import type { ComponentProps } from 'react';
import { ChevronDown } from 'lucide-react';
import { cx } from '../../internal/cx';
import { NativeField, type NativeFieldProps } from '../native-input/native-field';

export type LaviniNativeSelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type LaviniNativeSelectProps = Omit<ComponentProps<'select'>, 'children'> & NativeFieldProps & {
  options: readonly LaviniNativeSelectOption[];
};

/** O menu, as setas de navegação e a validação ficam a cargo do navegador. */
export function LaviniNativeSelect({
  label, options, helperText, error, validationMessage = 'Escolha uma opção.', density,
  optional, optionalLabel, requiredLabel, reserveMessage, className, ...props
}: LaviniNativeSelectProps) {
  const list = props.multiple || (props.size ?? 1) > 1;
  return (
    <NativeField className="lavini-native-select" label={label} helperText={helperText} error={error}
      density={density} optional={optional} optionalLabel={optionalLabel} requiredLabel={requiredLabel}
      validationMessage={validationMessage} reserveMessage={reserveMessage}
      adornment={!list && <span className="lavini-native-select-arrow" aria-hidden="true">
        <ChevronDown size={18} strokeWidth={1.75} />
      </span>}>
      <select className={cx('lavini-native-select-control', className)} data-list={list || undefined} {...props}>
        {options.map(option => (
          <option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>
        ))}
      </select>
    </NativeField>
  );
}
