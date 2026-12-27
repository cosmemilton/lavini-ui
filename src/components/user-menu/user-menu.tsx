'use client';

import type { ComponentProps } from 'react';
import { ChevronDown } from 'lucide-react';
import { cx } from '../../internal/cx';
import { LaviniButton } from '../button';
import { LaviniDropdownMenu, type LaviniDropdownMenuItem, type LaviniDropdownMenuProps } from '../dropdown-menu';

type Size = 'sm' | 'md' | 'lg';
export type LaviniUserMenuProfile = {
  title: string;
  subtitle?: string;
  email?: string;
  imageUrl?: string;
  initials?: string;
};
export type LaviniUserMenuProps = Omit<ComponentProps<'button'>, 'children'> &
  Pick<LaviniDropdownMenuProps, 'align' | 'open' | 'defaultOpen' | 'onOpenChange'> & {
    items: readonly LaviniDropdownMenuItem[];
    user: LaviniUserMenuProfile;
    presentation?: 'normal' | 'slim';
    variant?: 'surface' | 'plain' | 'ghost';
    avatarSize?: Size;
    size?: Size;
    showTitle?: boolean;
    showSubtitle?: boolean;
    showChevron?: boolean;
    triggerClassName?: string;
    menuClassName?: string;
    menuHeader?: 'profile' | 'compact' | 'none';
    menuLabel?: string;
  };

function Portrait({ user, size }: { user: LaviniUserMenuProfile; size: Size }) {
  const words = user.title.trim().split(/\s+/);
  const initials = user.initials ?? (words[0]?.charAt(0) ?? '') + (words.length > 1 ? words.at(-1)?.charAt(0) ?? '' : '');
  return <span aria-hidden="true" className="lavini-user-menu-portrait" data-size={size}>
    {initials.toLocaleUpperCase('pt-BR')}
    {user.imageUrl && <img src={user.imageUrl} alt="" onError={event => { event.currentTarget.hidden = true; }}
      onLoad={event => { event.currentTarget.hidden = false; }} />}
  </span>;
}

/** Compartilhado com a miniatura estática do catálogo. */
export function LaviniProfileHeader({ user, compact }: { user: LaviniUserMenuProfile; compact?: boolean }) {
  return <div className="lavini-user-menu-profile" data-compact={compact || undefined}>
    {!compact && <div className="lavini-user-menu-cover lavini-ribbon" />}
    <Portrait user={user} size="lg" />
    <div className="lavini-user-menu-details">
      <div className="lavini-user-menu-name">{user.title}</div>
      {user.subtitle && <div>{user.subtitle}</div>}
      {user.email && <div>{user.email}</div>}
    </div>
  </div>;
}

export function LaviniUserMenu({
  user, items, align = 'end', open, defaultOpen, onOpenChange, menuLabel = 'Menu da conta',
  presentation = 'normal', variant = 'surface', size = 'md', avatarSize = size,
  showTitle = presentation !== 'slim', showChevron = presentation !== 'slim', showSubtitle = false,
  menuClassName, triggerClassName, className, menuHeader = 'profile', ...props
}: LaviniUserMenuProps) {
  const header = menuHeader !== 'none' && <LaviniProfileHeader user={user} compact={menuHeader === 'compact'} />;
  return <LaviniDropdownMenu items={items} header={header} align={align} aria-label={menuLabel}
    open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}
    className={cx('lavini-user-menu-panel', menuClassName)}
    trigger={<LaviniButton unstyled aria-label={user.title + ', ' + menuLabel} size={size} {...props}
      data-presentation={presentation} data-appearance={variant}
      className={cx('lavini-user-menu', triggerClassName, className)}>
      <Portrait user={user} size={avatarSize} />
      {(showTitle || (showSubtitle && user.subtitle)) && <span className="lavini-user-menu-label">
        {showTitle && <span>{user.title}</span>}
        {showSubtitle && user.subtitle && <span className="lavini-user-menu-subtitle">{user.subtitle}</span>}
      </span>}
      {showChevron && <ChevronDown size={17} aria-hidden="true" />}
    </LaviniButton>} />;
}
