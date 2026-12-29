import type { LaviniDensity } from '../theme-provider/config';
import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../internal/cx';

export type LaviniInspectorProps = Omit<ComponentProps<'aside'>, 'title'> & {
  title?: ReactNode;
  description?: ReactNode;
  density?: LaviniDensity;
  footer?: ReactNode;
  height?: number | string;
};

export function LaviniInspector({
  title, description, children, footer, density, height, className, style, ...props
}: LaviniInspectorProps) {
  return (
    <aside className={cx('lavini-inspector', className)} aria-label={typeof title === 'string' ? title : undefined}
      data-lavini-density={density} style={{ height, ...style }} {...props}>
      {(title != null || description != null) && <header className="lavini-inspector-header">
        {title != null && <h2 className="lavini-inspector-title">{title}</h2>}
        {description != null && <div className="lavini-inspector-description">{description}</div>}
      </header>}
      <div className="lavini-inspector-body">{children}</div>
      {footer != null && <footer className="lavini-inspector-footer">{footer}</footer>}
    </aside>
  );
}

export type LaviniInspectorSectionProps = Omit<ComponentProps<'section'>, 'title'> & { title: ReactNode };

export function LaviniInspectorSection({ title, className, children, ...props }: LaviniInspectorSectionProps) {
  return <section className={cx('lavini-inspector-section', className)} {...props}>
    <h3 className="lavini-kicker">{title}</h3>
    {children}
  </section>;
}
