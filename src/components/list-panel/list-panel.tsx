import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniFilterBar } from '../filter-bar';

export type LaviniListPanelProps = Omit<ComponentProps<'section'>, 'title'> & {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  filters?: ReactNode;
  filterLabel?: string;
};

/** Uma única superfície para os filtros e o conteúdo escolhido pela aplicação. */
export function LaviniListPanel({
  title, description, actions, filters, filterLabel = title, children, className, ...props
}: LaviniListPanelProps) {
  return (
    <section aria-label={title} {...props} className={cx('lavini-list-panel', className)}>
      <header className="lavini-list-panel-header">
        <h2 className="lavini-list-panel-title">
          {title}
          {description != null && <em aria-live="polite">{description}</em>}
        </h2>
        {actions != null && <div className="lavini-list-panel-actions">{actions}</div>}
      </header>
      {filters != null && (
        <LaviniFilterBar className="lavini-list-panel-filters" withinCard role="group" aria-label={filterLabel}>
          {filters}
        </LaviniFilterBar>
      )}
      <div className="lavini-list-panel-body">{children}</div>
    </section>
  );
}
