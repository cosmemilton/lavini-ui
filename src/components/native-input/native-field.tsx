import { cloneElement, type AriaAttributes, type ReactElement, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniField, laviniFieldMessageId, type LaviniFieldProps } from '../field';
import { LaviniLabel } from '../label';

export type NativeFieldProps = Pick<LaviniFieldProps,
  'density' | 'optional' | 'optionalLabel' | 'requiredLabel' | 'reserveMessage'> & {
  label: string;
  error?: string;
  helperText?: string;
  validationMessage?: string;
};

type NativeFieldLayout = NativeFieldProps & {
  className: string;
  children: ReactElement<AriaAttributes & { id?: string; required?: boolean }>;
  adornment?: ReactNode;
};

/** O rótulo envolve o controle para manter o vínculo mesmo sem id, inclusive em listas. */
export function NativeField({
  children, label, error, helperText, validationMessage, density, reserveMessage = false,
  optional, optionalLabel, requiredLabel, className, adornment,
}: NativeFieldLayout) {
  const { id, required } = children.props;
  const message = error || helperText;
  const describedBy = cx(children.props['aria-describedby'],
    id && (message || reserveMessage || validationMessage) && laviniFieldMessageId(id));
  const description = cx(children.props['aria-description'], !id && message);
  return (
    <LaviniField htmlFor={id} className={cx('lavini-native-input-field', className)}
      density={density} error={error} reserveMessage={reserveMessage}
      description={validationMessage ? <>
        {helperText && <span className="lavini-native-input-help">{helperText}</span>}
        <span className="lavini-native-input-validation" title={validationMessage}>{validationMessage}</span>
      </> : helperText}>
      <LaviniLabel className="lavini-native-input-label" htmlFor={id} required={required}
        optional={optional} optionalLabel={optionalLabel} requiredLabel={requiredLabel}>
        <span className="lavini-native-input-heading">{label}</span>
        <span className="lavini-native-input-box">
          {cloneElement(children, {
            'aria-invalid': error ? true : children.props['aria-invalid'],
            'aria-describedby': describedBy || undefined,
            'aria-description': description || undefined,
          })}
          {adornment}
        </span>
      </LaviniLabel>
    </LaviniField>
  );
}
