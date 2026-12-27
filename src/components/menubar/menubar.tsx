'use client';

import { useRef, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';
import { LaviniButton } from '../button';
import { LaviniDropdownMenu, type LaviniDropdownMenuItem } from '../dropdown-menu';

export type LaviniMenubarItem = {
  id: string;
  label: string;
  items?: readonly LaviniDropdownMenuItem[];
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean;
  triggerProps?: ComponentProps<'button'> & { [key: `data-${string}`]: string };
};

export type LaviniMenubarProps = ComponentProps<'div'> & {
  items: readonly LaviniMenubarItem[];
  trailing?: ReactNode;
  openItem?: string | null;
  defaultOpenItem?: string | null;
  onOpenChange?: (id: string | null) => void;
  menuLabel?: string;
};

/** Tab deixa a barra. As setas horizontais trocam de seção mesmo dentro do painel. */
export function LaviniMenubar({
  items, trailing, className, menuLabel = 'Menu de ações', openItem, defaultOpenItem = null,
  onOpenChange, ...props
}: LaviniMenubarProps) {
  const [open, setOpen] = useControllable(openItem, defaultOpenItem, onOpenChange);
  const [focus, setFocus] = useState<string>();
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const enabled = items.filter(item => !item.disabled);
  const tabStop = enabled.find(item => item.id === focus) ?? enabled.find(item => item.active) ?? enabled[0];

  function move(event: KeyboardEvent, item: LaviniMenubarItem, panel = false) {
    if (event.defaultPrevented || event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key;
    const target = event.target as HTMLElement;
    if (panel && (target.closest('[role="menu"]') !== event.currentTarget ||
      key === 'ArrowRight' && target.closest('[aria-haspopup="menu"]'))) return;
    const index = enabled.indexOf(item);
    const step = getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1;
    let next: LaviniMenubarItem | undefined;
    if (key === 'ArrowRight' || key === 'ArrowLeft') {
      next = enabled[(index + (key === 'ArrowRight' ? step : -step) + enabled.length) % enabled.length];
    } else if (!panel && key === 'Home') next = enabled[0];
    else if (!panel && key === 'End') next = enabled[enabled.length - 1];
    else if (!panel && key.length === 1 && key !== ' ') {
      next = [...enabled.slice(index + 1), ...enabled.slice(0, index + 1)]
        .find(entry => entry.label.toLocaleLowerCase().startsWith(key.toLocaleLowerCase()));
    }
    if (!next) return;
    event.preventDefault();
    event.stopPropagation();
    buttons.current.get(next.id)?.focus({ preventScroll: true });
    if (panel || open != null) setOpen(next.items?.length ? next.id : null);
  }

  return <div className={cx('lavini-menubar', className)} {...props}>
    <div className="lavini-menubar-list" role="menubar" aria-label={menuLabel}>
      {items.map(item => {
        const menu = item.items?.length ? item.items : null;
        const button = <LaviniButton key={item.id} unstyled role="menuitem" {...item.triggerProps}
          ref={node => {
            if (node) buttons.current.set(item.id, node);
            else buttons.current.delete(item.id);
          }}
          className={cx('lavini-menubar-button', item.triggerProps?.className)}
          aria-current={item.active || undefined}
          tabIndex={tabStop === item ? 0 : -1} disabled={item.disabled}
          onKeyDown={event => { item.triggerProps?.onKeyDown?.(event); move(event, item); }}
          onFocus={event => { setFocus(item.id); item.triggerProps?.onFocus?.(event); }}
          onClick={event => {
            item.triggerProps?.onClick?.(event);
            if (!menu) setOpen(null);
            item.onClick?.();
          }}>
          {item.label}{menu && <ChevronDown size={15} aria-hidden="true" />}
        </LaviniButton>;
        return menu ? <LaviniDropdownMenu key={item.id} trigger={button} items={menu} aria-label={item.label}
          open={open === item.id && !item.disabled}
          onOpenChange={next => {
            if (next) setOpen(item.id);
            else if (open === item.id) setOpen(null);
          }}
          onKeyDownCapture={event => move(event, item, true)} /> : button;
      })}
    </div>
    {trailing != null && <div className="lavini-menubar-trailing">{trailing}</div>}
  </div>;
}
