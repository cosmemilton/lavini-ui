import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LaviniSiteRegion } from '../site-shell/region';
import { LaviniText } from '../text';
import { LaviniLink } from '../link';
import { LaviniBox } from '../box';

export type LaviniHeroProps = Omit<ComponentProps<'section'>, 'title'> & {
  title: ReactNode; description?: ReactNode; actions?: ReactNode; aside?: ReactNode;
};
export function LaviniHero({ title, description, actions, aside, children, className, ...props }: LaviniHeroProps) {
  return <LaviniSiteRegion {...props} className={cx('lavini-hero', className)} data-aside={aside != null || undefined}>
    <LaviniBox className="lavini-hero-intro">
      <LaviniText as="h1" variant="title" size="xl" wrap="balance">{title}</LaviniText>
      {description != null && <LaviniText tone="soft" wrap="pretty">{description}</LaviniText>}
      {actions}{children}
    </LaviniBox>
    {aside}
  </LaviniSiteRegion>;
}

export type LaviniFeatureCardProps = Omit<ComponentProps<'aside'>, 'title'> & {
  title: ReactNode; description?: ReactNode; label?: ReactNode; icon?: ReactNode; image?: string;
  href?: string; linkId?: string; preview?: ReactNode;
};
/** Use preview apenas para conteúdo decorativo; o único destino navegável é href. */
export function LaviniFeatureCard({ title, description, label, icon, image, href, linkId, preview,
  children, className, style, ...props }: LaviniFeatureCardProps) {
  return <aside {...props} className={cx('lavini-feature-card', className)}
    style={style} data-image={image != null || undefined}>
    {image && <img className="lavini-feature-card-image" alt="" src={image} aria-hidden="true" />}
    {label != null && <LaviniText as="span" tone="inherit" className="lavini-feature-card-label">{icon}{label}</LaviniText>}
    <LaviniText as="h2" variant="title" tone="inherit" size="xl" wrap="anywhere">
      {href ? <LaviniLink variant="plain" tone="inherit" external={false} className="lavini-feature-card-link" id={linkId} href={href}>{title}</LaviniLink> : title}
    </LaviniText>
    {description != null && <LaviniText tone="inherit" className="lavini-feature-card-description">{description}</LaviniText>}
    {preview != null && <LaviniBox className="lavini-feature-card-preview" inert aria-hidden="true">{preview}</LaviniBox>}
    {children}
  </aside>;
}
