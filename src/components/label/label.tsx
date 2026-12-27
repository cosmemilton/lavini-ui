import type { ComponentProps } from 'react';
import { Blossom } from '../../internal/blossom';
import { cx } from '../../internal/cx';
import { strings } from '../../internal/strings';

export type LaviniLabelProps = ComponentProps<'label'> & {
  required?: boolean;
  optional?: boolean;
  requiredLabel?: string;
  optionalLabel?: string;
};

/** Rótulo visual. Informe required também no controle associado. */
export function LaviniLabel({
  children, required, optional, className,
  requiredLabel = strings.required, optionalLabel = strings.optional, ...props
}: LaviniLabelProps) {
  return (
    <label className={cx('lavini-label', className)} {...props}>
      <span>{children}</span>
      {required ? (
        <span className="lavini-label-required" title={requiredLabel}>
          <Blossom size="1.1em" />
          <span className="lavini-sr-only">{requiredLabel}</span>
        </span>
      ) : optional && <em className="lavini-label-optional">{optionalLabel}</em>}
    </label>
  );
}
