import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniIconBadge } from '../icon-badge';
import { LaviniText } from '../text';

export type LaviniPageHeaderProps = Omit<ComponentProps<'header'>, 'title' | 'children'> & {
  title: ReactNode;
  eyebrow?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  align?: 'start' | 'center';
  layout?: 'default' | 'wrap';
  density?: 'comfortable' | 'compact';
};

export function LaviniPageHeader({
  title, eyebrow, description, icon, meta, actions,
  align = 'start', layout = 'default', density, className, ...props
}: LaviniPageHeaderProps) {
  return (
    <header {...props} className={cx('lavini-page-header', className)}
      data-align={align} data-layout={layout} data-lavini-density={density}>
      {eyebrow && <LaviniText variant="kicker" as="div" className="lavini-page-header-eyebrow">{eyebrow}</LaviniText>}
      <div className="lavini-page-header-line">
        <div className="lavini-page-header-heading">
          {icon && <LaviniIconBadge aria-hidden="true" icon={icon} size={density === 'compact' ? 'sm' : 'md'} />}
          <LaviniText as="h1" variant="title" size={density === 'compact' ? 'lg' : 'xl'}
            className="lavini-page-header-title">{title}</LaviniText>
        </div>
        {description != null && (
          <LaviniText as="div" tone="soft" className="lavini-page-header-description">{description}</LaviniText>
        )}
        {(meta != null || actions) && (
          <div className="lavini-page-header-tools">
            {meta != null && <div className="lavini-page-header-meta">{meta}</div>}
            {actions && <div className="lavini-page-header-actions">{actions}</div>}
          </div>
        )}
      </div>
    </header>
  );
}
