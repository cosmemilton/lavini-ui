import type { LaviniDensity } from '../theme-provider/config';
import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniIconBadge } from '../icon-badge';

export type LaviniTopbarSectionAlign = 'start' | 'center' | 'end' | 'stretch';
export type LaviniTopbarLayout = 'balanced' | 'search' | 'start';
export type LaviniTopbarMobileLayout = 'stack' | 'inline' | 'column';
export type LaviniTopbarTone = 'glass' | 'surface' | 'plain';

export type LaviniTopbarProps = Omit<ComponentProps<'header'>, 'title'> & {
  title?: ReactNode;
  start?: ReactNode;
  center?: ReactNode;
  end?: ReactNode;
  startAlign?: LaviniTopbarSectionAlign;
  centerAlign?: LaviniTopbarSectionAlign;
  endAlign?: LaviniTopbarSectionAlign;
  density?: LaviniDensity;
  height?: string | number;
  layout?: LaviniTopbarLayout;
  mobileLayout?: LaviniTopbarMobileLayout;
  tone?: LaviniTopbarTone;
  bordered?: boolean;
  sticky?: boolean;
};

export type LaviniTopbarBrandProps = ComponentProps<'span'> & {
  icon?: ReactNode;
  subtitle?: ReactNode;
};

/** A marca também cabe dentro de um link ou na faixa do rodapé. */
export function LaviniTopbarBrand({ icon, children, subtitle, className, ...props }: LaviniTopbarBrandProps) {
  return (
    <span {...props} className={cx('lavini-topbar-brand', className)}>
      {icon != null && <LaviniIconBadge tone="plum" aria-hidden="true">{icon}</LaviniIconBadge>}
      <span className="lavini-topbar-signature">
        {children}
        {subtitle != null && <span className="lavini-topbar-caption">{subtitle}</span>}
      </span>
    </span>
  );
}

/** As regiões se reorganizam pela largura disponível na própria barra. */
export function LaviniTopbar({
  start, center, end, children, title, density, layout = 'balanced', mobileLayout = 'stack',
  height, startAlign = 'start', centerAlign = layout === 'balanced' ? 'center' : 'stretch',
  endAlign = 'end', tone = 'glass', sticky, bordered = tone !== 'plain', className, ...props
}: LaviniTopbarProps) {
  const middle = center ?? children;
  return (
    <header {...props} className={cx('lavini-topbar', className)} data-layout={layout}
      data-mobile={mobileLayout} data-tone={tone} data-lavini-density={density}
      data-bordered={bordered || undefined} data-sticky={sticky || undefined}>
      <div className="lavini-topbar-row" style={{ minHeight: height }}>
        {(start != null || title != null) && (
          <div className="lavini-topbar-start" data-align={startAlign}>
            {start}
            {title != null && <span className="lavini-topbar-title">{title}</span>}
          </div>
        )}
        {middle != null && <div className="lavini-topbar-center" data-align={centerAlign}>{middle}</div>}
        {end != null && <div className="lavini-topbar-end" data-align={endAlign}>{end}</div>}
      </div>
    </header>
  );
}
