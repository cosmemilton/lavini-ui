import type { ComponentProps, ComponentType } from 'react';
import { ChevronRight } from 'lucide-react';
import { cx } from '../../internal/cx';
import { Fold } from './fold';

export type LaviniBreadcrumbItem = { href?: string; label: string };
export type LaviniBreadcrumbLinkProps = ComponentProps<'a'> & { href: string };
export type LaviniBreadcrumbProps = ComponentProps<'nav'> & {
  items: readonly LaviniBreadcrumbItem[];
  linkComponent?: ComponentType<LaviniBreadcrumbLinkProps>;
  maxItems?: number;
  moreLabel?: string;
  moreProps?: ComponentProps<'button'> & { [key: `data-${string}`]: string };
};

/** A trilha é HTML de servidor. Só a dobra precisa da camada interativa. */
export function LaviniBreadcrumb({
  items, linkComponent, maxItems = 3, moreLabel = 'Níveis intermediários', moreProps, className, ...props
}: LaviniBreadcrumbProps) {
  const Link = linkComponent ?? 'a';
  const max = Math.max(3, Math.trunc(maxItems));
  const tail = items.length > max ? items.length - max + 2 : 1;
  const middle = items.slice(1, tail);
  return <nav aria-label="Caminho da página" className={cx('lavini-breadcrumb', className)} {...props}>
    <ol className="lavini-breadcrumb-list">
      {items.map(({ href, label }, index) => {
        if (index > 1 && index < tail) return null;
        const current = index === items.length - 1;
        return <li key={index} className="lavini-breadcrumb-step">
          {index > 0 && <ChevronRight aria-hidden="true" size={14} strokeWidth={1.6} />}
          {middle.length > 0 && index === 1 ?
            <Fold items={middle} label={moreLabel} buttonProps={moreProps} linkComponent={linkComponent} />
            : current ? <span className="lavini-breadcrumb-current" aria-current="page">{label}</span>
            : href ? <Link href={href} className="lavini-breadcrumb-link lavini-focusable">{label}</Link>
            : <span>{label}</span>}
        </li>;
      })}
    </ol>
  </nav>;
}
