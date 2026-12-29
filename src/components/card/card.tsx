import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { cx } from '../../internal/cx';
import type { LaviniDensity } from '../theme-provider/config';
import { LaviniText } from '../text';

export type LaviniCardTone = 'default' | 'primary' | 'plum' | 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export type LaviniCardProps = Omit<ComponentProps<'article'>, 'title'> & {
  layout?: 'vertical' | 'horizontal' | 'cover' | 'deep';
  image?: string;
  imageAlt?: string;
  badges?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  arrow?: boolean;
  interactive?: boolean;
  variant?: 'surface' | 'soft' | 'outline' | 'ghost' | 'solid' | 'gradient';
  tone?: LaviniCardTone;
  pattern?: 'none' | 'orbits' | 'connections' | 'bricks' | 'puzzle';
  header?: ReactNode;
  footer?: ReactNode;
  cover?: ReactNode;
  aside?: ReactNode;
  density?: LaviniDensity;
  bodyPadding?: CSSProperties['padding'];
  appearance?: 'default' | 'gallery';
  mediaHeight?: CSSProperties['height'];
  descriptionLines?: number;
};

/** O link ou botão da aplicação continua sendo o responsável pela interação. */
export function LaviniCard({
  layout = 'vertical', image, imageAlt = '', badges, title, description, arrow, interactive,
  variant = 'surface', tone = 'default', pattern = 'none', header, footer, cover, aside,
  density, bodyPadding, appearance = 'default', mediaHeight, descriptionLines, children, className, style, ...props
}: LaviniCardProps) {
  const hero = layout === 'cover';
  const deep = layout === 'deep';
  const saturated = hero || deep || variant === 'solid' || variant === 'gradient';
  const semantic = tone !== 'default' && tone !== 'primary' && tone !== 'plum';
  const media = cover ?? (image && <img src={image} alt={imageAlt} />);
  return (
    <article className={cx('lavini-card', className)} data-layout={layout} data-variant={variant}
      data-appearance={appearance} data-lavini-density={density} data-tone={tone} data-pattern={pattern} data-interactive={interactive || undefined}
      data-saturated={saturated || undefined} style={style} {...props}>
      <div className={cx('lavini-card-inner', deep && 'lavini-ribbon')}
        style={semantic ? {
          '--lavini-card-solid': `var(--lavini-${tone}-ink)`,
          '--lavini-card-fill': `var(--lavini-${tone}-fill)`,
        } as CSSProperties : undefined}>
        {media && <div className="lavini-card-photo" style={mediaHeight != null ? { height: mediaHeight, aspectRatio: 'auto' } : undefined}>{media}</div>}
        <div className="lavini-card-main">
          <div className="lavini-card-body" style={{ padding: bodyPadding }}>
            <div className="lavini-card-copy">
              {header && <header className="lavini-card-header">{header}</header>}
              {badges && <div className="lavini-card-badges">{badges}</div>}
              {title && <LaviniText variant="title" as="h3" tone="inherit" className="lavini-card-title"
                size={layout === 'horizontal' ? 'md' : 'lg'}>{title}</LaviniText>}
              {description && (
                <LaviniText variant="note" as="div" truncate={descriptionLines} className="lavini-card-description">{description}</LaviniText>
              )}
              {children != null && <div className="lavini-card-content">{children}</div>}
              {footer && <footer className="lavini-card-footer">{footer}</footer>}
            </div>
            {arrow && (
              <span className="lavini-card-arrow" aria-hidden="true"><ArrowRight size={20} strokeWidth={1.75} /></span>
            )}
          </div>
          {aside && <div className="lavini-card-aside">{aside}</div>}
        </div>
      </div>
    </article>
  );
}
