'use client';

import type { ComponentProps, ReactNode } from 'react';
import { ChevronRight, LockKeyhole } from 'lucide-react';
import { Blossom, Bud } from '../../internal/blossom';
import { cx } from '../../internal/cx';
import { LaviniButton } from '../button';

export type LaviniDropdownMenuItem = {
  id: string;
  label: string;
  group?: string;
  icon?: ReactNode;
  shortcut?: string;
  tone?: 'default' | 'danger';
  disabled?: boolean;
  checked?: boolean;
  selection?: 'radio' | 'checkbox';
  onCheckedChange?: (checked: boolean) => void;
  onSelect?: () => void;
  keepOpen?: boolean;
  children?: readonly LaviniDropdownMenuItem[];
};

export function matchesShortcut(event: globalThis.KeyboardEvent, shortcut: string) {
  const parts = shortcut.toLowerCase().split('+').map(part => part.trim().replace(/^(cmd|⌘)$/, 'meta'));
  const key = parts.pop();
  const mod = parts.includes('mod');
  return event.key.toLowerCase() === key && event.shiftKey === parts.includes('shift') &&
    event.altKey === parts.includes('alt') && (mod ? event.ctrlKey || event.metaKey :
      event.ctrlKey === parts.includes('ctrl') && event.metaKey === parts.includes('meta'));
}

export function Shortcut({ children }: { children: string }) {
  return <kbd className="lavini-dropdown-menu-key">{children}</kbd>;
}

/** O controle de seleção fica na mesma coluna do atalho ou da divisa. */
export function MenuItem({ item, className, ...props }: ComponentProps<'button'> & { item: LaviniDropdownMenuItem }) {
  const checkable = item.checked !== undefined;
  const role = item.selection === 'radio' ? 'menuitemradio' : 'menuitemcheckbox';
  return (
    <LaviniButton unstyled role={checkable ? role : 'menuitem'} aria-checked={item.checked}
      disabled={item.disabled} tone={item.tone} className={cx('lavini-dropdown-menu-item', className)}
      {...props}>
      {item.icon && <span className="lavini-dropdown-menu-icon" aria-hidden="true">{item.icon}</span>}
      <span className="lavini-dropdown-menu-label">{item.label}</span>
      {item.disabled && <LockKeyhole size={14} aria-hidden="true" />}
      {item.shortcut && <Shortcut>{item.shortcut}</Shortcut>}
      {item.children?.length ? <ChevronRight className="lavini-dropdown-menu-next" aria-hidden="true" /> :
        checkable && (item.checked ? <Blossom size="1.26rem" /> : <Bud size="1.12rem" />)}
    </LaviniButton>
  );
}

export function MenuContents({ items, renderItem, header }: {
  items: readonly LaviniDropdownMenuItem[];
  header?: ReactNode;
  renderItem?: (item: LaviniDropdownMenuItem, index: number) => ReactNode;
}) {
  return <div className="lavini-dropdown-menu-list">
    {header && <div className="lavini-dropdown-menu-header">{header}</div>}
    {items.map((item, index) => (
      <div key={item.id} role="none">
        {item.group && items[index - 1]?.group !== item.group &&
          <div role="presentation" className="lavini-kicker lavini-dropdown-menu-group">{item.group}</div>}
        {renderItem ? renderItem(item, index) : <MenuItem item={item} tabIndex={-1} />}
      </div>
    ))}
  </div>;
}
