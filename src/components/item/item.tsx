import type { ComponentProps, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { cx } from '../../internal/cx';
import { LaviniIconBadge } from '../icon-badge';

export type LaviniItemProps = Omit<ComponentProps<'div'>, 'title'> & {
  title: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  icon?: ReactNode;
  photo?: string;
  photoAlt?: string;
  href?: string;
};

export function LaviniItem({
  title, description, meta, icon, photo, photoAlt = '', href, children, className, ...props
}: LaviniItemProps) {
  return (
    <div className={cx('lavini-item', className)} data-link={href !== undefined || undefined} {...props}>
      {photo ? <img className="lavini-item-photo" src={photo} alt={photoAlt} />
        : icon && <LaviniIconBadge className="lavini-item-icon" icon={icon} />}
      <div className="lavini-item-copy">
        {href !== undefined
          ? <a className="lavini-item-title" href={href}>{title}</a>
          : <span className="lavini-item-title">{title}</span>}
        {description != null && <div className="lavini-item-description">{description}</div>}
        {children}
      </div>
      {meta != null && <div className="lavini-item-meta">{meta}</div>}
      {href !== undefined && <span className="lavini-item-arrow" aria-hidden="true"><ArrowRight /></span>}
    </div>
  );
}

export type LaviniItemGroupProps = ComponentProps<'div'>;

export function LaviniItemGroup({ className, ...props }: LaviniItemGroupProps) {
  return <div className={cx('lavini-item-group', className)} {...props} />;
}
