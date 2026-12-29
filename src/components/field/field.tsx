import type { LaviniDensity } from '../theme-provider/config';
import { cloneElement, isValidElement, type ComponentProps, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniLabel, type LaviniLabelProps } from '../label';

export type LaviniFieldProps = Omit<ComponentProps<'div'>, 'children'> &
  Pick<LaviniLabelProps, 'htmlFor' | 'required' | 'optional' | 'requiredLabel' | 'optionalLabel'> & {
    children?: ReactNode;
    label?: ReactNode;
    labelHint?: ReactNode;
    description?: ReactNode;
    error?: ReactNode;
    success?: boolean;
    /** true/1 reserva uma linha, 2 reserva duas, false não reserva. */
    reserveMessage?: boolean | 1 | 2;
    layout?: 'vertical' | 'inline';
    control?: 'custom' | 'native';
    density?: LaviniDensity;
  };

/** O atributo title mantém o texto original nos erros simples e formatados. */
function messageText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number' || typeof node === 'bigint') return String(node);
  if (Array.isArray(node)) return node.map(messageText).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) return messageText(node.props.children);
  return '';
}

/** Identificador do texto de apoio para controles compostos que usam Field. */
export function laviniFieldMessageId(id: string) {
  return `${id}-message`;
}

/** Associa rótulo e retorno a um controle nativo ou a uma composição identificada por htmlFor. */
export function LaviniField({
  htmlFor, label, labelHint, description, error, success, reserveMessage = true,
  layout = 'vertical', control = 'custom', density,
  required, optional, requiredLabel, optionalLabel, children, className, ...props
}: LaviniFieldProps) {
  const native = control === 'native' && isValidElement<ComponentProps<'input'>>(children)
    && typeof children.type === 'string' && ['input', 'select', 'textarea'].includes(children.type)
    ? children : null;
  const id = htmlFor ?? native?.props.id;
  const messageId = id && laviniFieldMessageId(id);
  const hasMessage = Boolean(error || description || reserveMessage);

  return (
    <div className={cx('lavini-field', className)} data-lavini-density={density}
      data-layout={layout} data-control={control}
      data-status={error ? 'error' : success ? 'success' : undefined} {...props}>
      {(label || labelHint) && (
        <div className="lavini-field-heading">
          {label && (
            <LaviniLabel htmlFor={id} required={required ?? native?.props.required}
              optional={optional} requiredLabel={requiredLabel} optionalLabel={optionalLabel}>
              {label}
            </LaviniLabel>
          )}
          {labelHint && <span className="lavini-field-hint">{labelHint}</span>}
        </div>
      )}
      <div className="lavini-field-body">
        {native ? cloneElement(native, {
          id,
          required: required ?? native.props.required,
          'aria-invalid': error ? true : native.props['aria-invalid'],
          'aria-describedby': cx(native.props['aria-describedby'], hasMessage && messageId) || undefined,
        }) : children}
        {native?.type === 'select' && !native.props.multiple && (native.props.size ?? 1) <= 1 && (
          <svg className="lavini-field-chevron" width="1.2em" height="1.2em" viewBox="0 0 24 24"
            aria-hidden="true" stroke="currentColor" fill="none" strokeWidth="1.75"
            strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        )}
        {hasMessage && (
          <div className="lavini-field-message" data-reserve={reserveMessage === 2 ? 2 : reserveMessage || undefined}
            id={messageId} aria-live="polite" aria-atomic="true">
            {error && (
              <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 21C1 14 3 6 10 3c5-2 10 0 11 5 1 6-7 12-17 13Z" />
              </svg>
            )}
            {(error || description) && (
              <span className="lavini-field-message-text"
                title={error ? messageText(error).trim() || undefined : undefined}>{error || description}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
