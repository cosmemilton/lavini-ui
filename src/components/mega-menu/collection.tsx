'use client';

import type { AnchorHTMLAttributes, ComponentType, ReactNode } from 'react';
import { LaviniBadge } from '../badge';
import { LaviniButton } from '../button';
import { LaviniIconBadge } from '../icon-badge';

export type LaviniMegaMenuAnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
export type LaviniMegaMenuLink = {
  id?: string;
  label: string;
  description?: string;
  icon?: ReactNode;
  badge?: ReactNode;
  href?: string;
  keywords?: string | readonly string[];
  disabled?: boolean;
  onSelect?: (item: LaviniMegaMenuLink) => void;
};
export type LaviniMegaMenuGroup = {
  id: string;
  label: string;
  icon?: ReactNode;
  items: readonly LaviniMegaMenuLink[];
};

export type LaviniMegaMenuPanelProps = {
  columns?: 1 | 2 | 3 | 4;
  align?: 'start' | 'center' | 'end';
  panelWidth?: number | string;
  size?: 'sm' | 'md' | 'lg';
  linkComponent?: ComponentType<LaviniMegaMenuAnchorProps>;
};

type CollectionProps = Pick<LaviniMegaMenuPanelProps, 'columns' | 'linkComponent'> & {
  groups: readonly LaviniMegaMenuGroup[];
  activeHref?: string;
  onChoose?: (link: LaviniMegaMenuLink) => void;
  results?: {
    prefix: string;
    active: number;
    highlight: (text: string) => ReactNode;
    onPoint: (index: number) => void;
  };
};

/** Os mesmos azulejos servem de destinos da navegação e de sugestões da busca. */
export function Collection({ groups, columns = 2, activeHref, linkComponent,
  onChoose, results }: CollectionProps) {
  const Link = linkComponent ?? 'a';
  const count = Math.min(groups.length, columns);
  let offset = 0;
  return (
    <div className="lavini-mega-menu-groups" data-columns={count}>
      {groups.map(group => (
        <div key={group.id} className="lavini-mega-menu-group" role="group" aria-label={group.label}>
          <div className="lavini-kicker lavini-mega-menu-heading">
            {group.icon && <span aria-hidden="true">{group.icon}</span>}{group.label}
          </div>
          {group.items.map(item => {
            const index = offset++;
            const current = Boolean(item.href && item.href === activeHref);
            const props = {
              className: 'lavini-mega-menu-option lavini-focusable',
              'aria-current': current ? 'page' as const : undefined,
              'aria-disabled': item.disabled || undefined,
              onClick() {
                if (item.disabled) return;
                item.onSelect?.(item);
                onChoose?.(item);
              },
              ...(results && {
                id: results.prefix + index, role: 'option', tabIndex: -1,
                'aria-selected': results.active === index,
                onMouseEnter: () => !item.disabled && results.onPoint(index),
              }),
            };
            const content = (
              <>
                {item.icon && <LaviniIconBadge aria-hidden="true" icon={item.icon} />}
                <span className="lavini-mega-menu-copy">
                  <span className="lavini-mega-menu-label">{results?.highlight(item.label) ?? item.label}
                    {item.badge != null && (typeof item.badge === 'object'
                      ? item.badge : <LaviniBadge>{item.badge}</LaviniBadge>)}
                  </span>
                  {item.description && <span className="lavini-mega-menu-description">
                    {results?.highlight(item.description) ?? item.description}
                  </span>}
                </span>
              </>
            );
            const key = item.id ?? item.href ?? item.label;
            return item.href && !item.disabled
              ? <Link key={key} href={item.href} {...props}>{content}</Link>
              : <LaviniButton key={key} unstyled disabled={item.disabled} {...props}>{content}</LaviniButton>;
          })}
        </div>
      ))}
    </div>
  );
}
