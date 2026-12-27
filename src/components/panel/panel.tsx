import type { CSSProperties } from 'react';
import { cx } from '../../internal/cx';
import { length, space, type LaviniSpace } from '../box/layout';
import { LaviniCard, type LaviniCardProps } from '../card';
import { LaviniSectionHeader, type LaviniSectionHeaderProps } from '../section-header';

export type LaviniPanelProps = Omit<LaviniCardProps,
  'title' | 'header' | 'layout' | 'arrow' | 'badges' | 'bodyPadding' | 'image' | 'imageAlt'
> & Pick<LaviniSectionHeaderProps, 'headingLevel' | 'icon' | 'actions' | 'density'> & {
  title: string;
  accent?: 'none' | 'top' | 'left';
  padding?: LaviniSpace;
  bodyPadding?: LaviniSpace;
  coverHeight?: string | number;
  elevated?: boolean;
};

export function LaviniPanel({
  title, description, icon, actions, density, headingLevel, children, aside, footer,
  variant, coverHeight, padding = 'lg', bodyPadding, elevated = true, accent = 'none',
  className, style, 'aria-label': label, 'aria-labelledby': labelledBy, ...props
}: LaviniPanelProps) {
  return (
    <LaviniCard {...props} className={cx('lavini-panel', className)} role={props.role ?? 'region'}
      aria-label={label ?? (labelledBy ? undefined : title)} aria-labelledby={labelledBy}
      data-lavini-density={density} variant={variant} data-elevated={elevated}
      style={{
        '--lavini-panel-pad': space(padding),
        '--lavini-panel-height': coverHeight != null ? length(coverHeight) : 'auto',
        ...style,
      } as CSSProperties}
      bodyPadding={0}>
      <LaviniSectionHeader className="lavini-panel-header" title={title} variant="title" icon={icon}
        density={density} description={description} actions={actions} headingLevel={headingLevel}
        data-accent={accent} data-inverse={variant === 'gradient' || variant === 'solid' || undefined} />
      <div className="lavini-panel-body" style={{ padding: bodyPadding != null ? space(bodyPadding) : undefined }}>
        <div className="lavini-panel-content">{children}</div>
        {aside != null && <div className="lavini-panel-aside">{aside}</div>}
      </div>
      {footer != null && <footer className="lavini-panel-footer">{footer}</footer>}
    </LaviniCard>
  );
}
