import type { LaviniDensity } from '../theme-provider/config';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniText } from '../text';

export type LaviniFormColumns = Partial<Record<'base' | 'sm' | 'md' | 'lg' | 'xl', number>>;

export type LaviniFormProps = Omit<ComponentProps<'form'>, 'title'> & {
  kicker?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  art?: ReactNode;
  layout?: 'grid' | 'stack';
  columns?: LaviniFormColumns;
  gap?: number | string;
  density?: LaviniDensity;
  surface?: 'card' | 'plain';
  actions?: ReactNode;
  actionsAlign?: 'start' | 'end' | 'stretch' | 'between';
};

function gridStyle(columns: LaviniFormColumns, gap: LaviniFormProps['gap']) {
  const style: Record<string, number | string> = {};
  for (const [key, count] of Object.entries(columns)) {
    if (Number.isFinite(count) && count > 0) style[`--lavini-form-${key}`] = Math.max(1, Math.floor(count));
  }
  if (gap != null) style.gap = typeof gap === 'number' ? `${gap}px` : gap;
  return style as CSSProperties;
}

/** As colunas respondem ao espaço útil dos campos, inclusive ao lado de uma foto. */
export function LaviniForm({
  kicker, title, description, art, layout = 'grid', columns = { sm: 2 },
  gap, density, surface = 'card', actions, actionsAlign = 'end',
  className, children, ...props
}: LaviniFormProps) {
  return (
    <form className={cx('lavini-form', className)} data-surface={surface} data-lavini-density={density} {...props}>
      <div className="lavini-form-layout">
        {art && <div className="lavini-form-art">{art}</div>}
        <div className="lavini-form-content">
          {(kicker || title || description) && (
            <header className="lavini-form-header">
              {kicker && <LaviniText variant="kicker">{kicker}</LaviniText>}
              {title && <LaviniText variant="title" size="lg">{title}</LaviniText>}
              {description && <LaviniText as="div" tone="soft" wrap="pretty">{description}</LaviniText>}
            </header>
          )}
          <div className="lavini-form-fields" data-layout={layout} style={gridStyle(columns, gap)}>
            {children}
          </div>
          {actions && <div className="lavini-form-buttons" data-align={actionsAlign}>{actions}</div>}
        </div>
      </div>
    </form>
  );
}
