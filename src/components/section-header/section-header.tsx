import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniIconBadge } from '../icon-badge';
import { LaviniText } from '../text';

export type LaviniSectionHeaderProps = Omit<ComponentProps<'header'>, 'title' | 'children'> & {
  title: ReactNode;
  variant?: 'kicker' | 'title';
  description?: ReactNode;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  icon?: ReactNode;
  actions?: ReactNode;
  density?: 'compact' | 'comfortable';
  padded?: boolean;
  bordered?: boolean;
};

export function LaviniSectionHeader({
  title, description, icon, actions, headingLevel = 2,
  variant = icon || description ? 'title' : 'kicker',
  density, padded, bordered, className, ...props
}: LaviniSectionHeaderProps) {
  return (
    <header {...props} className={cx('lavini-section-header', className)} data-lavini-density={density}
      data-variant={variant} data-padded={padded || undefined} data-bordered={bordered || undefined}>
      <div className="lavini-section-header-main">
        {icon && <LaviniIconBadge icon={icon} aria-hidden="true" size={density === 'compact' ? 'sm' : 'md'} />}
        <div className="lavini-section-header-copy">
          <LaviniText as={`h${headingLevel}` as const} variant={variant} className="lavini-section-header-title"
            size={variant === 'title' ? (density === 'compact' ? 'sm' : 'md') : undefined}>
            {title}
          </LaviniText>
          {description != null && (
            <LaviniText as="div" variant="note" className="lavini-section-header-description">{description}</LaviniText>
          )}
        </div>
      </div>
      {actions && <div className="lavini-section-header-actions">{actions}</div>}
    </header>
  );
}
