'use client';

import { useId, type ComponentProps, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniField } from '../field';
import { LaviniIconBadge } from '../icon-badge';
import { LaviniSwitch, type LaviniSwitchProps } from '../switch';

type ControlIds = { titleId: string; descriptionId?: string };

export type LaviniOptionRowProps = Omit<ComponentProps<'div'>, 'title' | 'children'> &
  Pick<LaviniSwitchProps, 'checked' | 'defaultChecked' | 'onCheckedChange' | 'disabled' |
    'name' | 'value' | 'required' | 'error' | 'form'> & {
    title: ReactNode;
    description?: ReactNode;
    icon?: ReactNode;
    control?: (ids: ControlIds) => ReactNode;
  };

/** A área de leitura permanece independente do controle, inclusive quando a chave está desabilitada. */
export function LaviniOptionRow({
  title, description, icon, control, disabled, checked, defaultChecked,
  name, value, required, error, form, onCheckedChange, className, ...props
}: LaviniOptionRowProps) {
  const id = useId();
  const titleId = `${id}-title`;
  const descriptionId = description || error ? `${id}-description` : undefined;
  return (
    <div {...props} className={cx('lavini-option-row', className)}>
      <div className="lavini-option-row-line" data-custom={control ? true : undefined}>
        {icon && <LaviniIconBadge size="sm" className="lavini-option-row-icon" aria-hidden="true" icon={icon} />}
        <div className="lavini-option-row-copy">
          <div className="lavini-option-row-title" id={titleId}>{title}</div>
          {descriptionId && (
            <div className="lavini-option-row-description" id={descriptionId}>
              {description}
              {error && <LaviniField error={error} reserveMessage={false} />}
            </div>
          )}
        </div>
        <div className="lavini-option-row-control">
          {control ? control({ titleId, descriptionId }) : (
            <LaviniSwitch name={name} value={value} form={form} disabled={disabled} required={required}
              checked={checked} defaultChecked={defaultChecked} onCheckedChange={onCheckedChange}
              aria-labelledby={titleId} aria-describedby={descriptionId} aria-invalid={error ? true : undefined} />
          )}
        </div>
      </div>
    </div>
  );
}
