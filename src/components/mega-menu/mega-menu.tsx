'use client';

import { useEffect, useRef, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cx } from '../../internal/cx';
import { focusByLetter } from '../../internal/menu-focus';
import { useLayer } from '../../internal/use-layer';
import { useControllable } from '../../internal/use-controllable';
import { LayerPanel, LayerTree, LayerTrigger } from '../../internal/layer';
import { LaviniButton } from '../button';
import { Collection, type LaviniMegaMenuGroup, type LaviniMegaMenuLink, type LaviniMegaMenuPanelProps } from './collection';

export type LaviniMegaMenuItem = LaviniMegaMenuLink & {
  id: string;
  groups?: readonly LaviniMegaMenuGroup[];
  feature?: ReactNode;
  triggerProps?: ComponentProps<'button'> & { 'data-abrir'?: 'click' };
};

export type LaviniMegaMenuProps = Omit<ComponentProps<'nav'>, 'children' | 'onSelect'> & LaviniMegaMenuPanelProps & {
  items: readonly LaviniMegaMenuItem[];
  activeHref?: string;
  orientation?: 'horizontal' | 'vertical';
  variant?: 'surface' | 'glass' | 'ghost';
  openItem?: string | null;
  defaultOpenItem?: string | null;
  onOpenChange?: (itemId: string | null) => void;
  onSelect?: (item: LaviniMegaMenuLink) => void;
  start?: ReactNode;
  end?: ReactNode;
  panelHeader?: ReactNode;
  panelFooter?: ReactNode;
};

function focusAt(event: KeyboardEvent, links: HTMLElement[], key: string) {
  if (!links.length) return;
  const here = links.indexOf(event.target as HTMLElement);
  const next = key === 'Home' ? 0 : key === 'End' ? links.length - 1
    : here + (key === 'ArrowDown' || key === 'ArrowRight' ? 1 : -1);
  event.preventDefault();
  links[(next + links.length) % links.length].focus();
}

function panelKeys(event: KeyboardEvent<HTMLDivElement>) {
  if (event.defaultPrevented || !(event.target instanceof HTMLElement)) return;
  const group = event.target.closest('.lavini-mega-menu-group');
  if (!group || event.altKey || event.metaKey || event.ctrlKey) return;
  const selector = '.lavini-mega-menu-option:not([aria-disabled])';
  const links = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(selector));
  if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
    focusAt(event, links, event.key);
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    const groups = Array.from(event.currentTarget.querySelectorAll('.lavini-mega-menu-group'))
      .filter(node => node.querySelector(selector));
    if (!groups.length) return;
    const next = groups.indexOf(group) + (event.key === 'ArrowRight' ? 1 : -1);
    const row = Array.from(group.querySelectorAll(selector)).indexOf(event.target);
    const options = groups[(next + groups.length) % groups.length].querySelectorAll<HTMLElement>(selector);
    event.preventDefault();
    options[Math.min(row, options.length - 1)]?.focus();
  } else focusByLetter(event, links);
}

type EntryProps = LaviniMegaMenuPanelProps & Pick<LaviniMegaMenuProps,
  'activeHref' | 'orientation' | 'panelHeader' | 'panelFooter'> & {
  item: LaviniMegaMenuItem;
  open: boolean;
  changeOpen: (open: boolean) => void;
  choose: (link: LaviniMegaMenuLink) => void;
};

function Entry({ item, open, changeOpen, choose, activeHref, orientation, linkComponent,
  size, columns, panelHeader, panelFooter, align = 'center', panelWidth = '55rem' }: EntryProps) {
  const [wide, setWide] = useState(false);
  const focusLast = useRef(false);
  const vertical = orientation === 'vertical';
  useEffect(() => {
    if (!vertical) return;
    const media = window.matchMedia('(min-width: 50rem)');
    const update = () => setWide(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [vertical]);

  const side = vertical && wide ? 'right' : 'bottom';
  const layer = useLayer({
    open: open && !item.disabled, onOpenChange: changeOpen,
    placement: align === 'center' ? side : `${side}-${align}`,
  });
  const { floating } = layer.elements;
  useEffect(() => {
    if (open && floating && focusLast.current) {
      const links = floating.querySelectorAll<HTMLElement>('.lavini-mega-menu-option:not([aria-disabled])');
      links[links.length - 1]?.focus();
      focusLast.current = false;
    }
  }, [open, floating]);

  const groups = item.groups ?? [];
  const current = !!activeHref && groups.some(g => g.items.some(link => link.href === activeHref));
  return (
    <>
      <LayerTrigger layer={layer}>
        <LaviniButton {...item.triggerProps} unstyled className={cx('lavini-mega-menu-tab', item.triggerProps?.className)}
          disabled={item.disabled} data-current={current || undefined} onKeyDown={event => {
            item.triggerProps?.onKeyDown?.(event);
            if (event.defaultPrevented || (vertical ? event.key !== 'ArrowRight'
              : event.key !== 'ArrowDown' && event.key !== 'ArrowUp')) return;
            event.preventDefault();
            focusLast.current = event.key === 'ArrowUp';
            layer.setOpen(true);
          }}>
          {item.icon}{item.label}<ChevronDown aria-hidden="true" size={16} strokeWidth={1.8} />
        </LaviniButton>
      </LayerTrigger>
      <LayerPanel layer={layer} className="lavini-popover lavini-mega-menu-panel"
        data-size={size} aria-label={item.label} style={{ width: panelWidth }} onKeyDown={panelKeys}>
        <div className="lavini-popover-body lavini-mega-menu-scroll">
          {panelHeader}
          <div className="lavini-mega-menu-layout">
            <Collection groups={groups} activeHref={activeHref} linkComponent={linkComponent}
              columns={columns} onChoose={choose} />
            {item.feature && <div className="lavini-mega-menu-feature">{item.feature}</div>}
          </div>
          {panelFooter}
        </div>
      </LayerPanel>
    </>
  );
}

export function LaviniMegaMenu({ items, start, end, panelHeader, panelFooter, activeHref,
  openItem, defaultOpenItem = null, onOpenChange, onSelect, linkComponent,
  orientation = 'horizontal', variant = 'glass', align, panelWidth, columns, size = 'md',
  className, 'aria-label': label = 'Navegação principal', ...props }: LaviniMegaMenuProps) {
  const [active, setActive] = useControllable(openItem, defaultOpenItem, onOpenChange);
  const Link = linkComponent ?? 'a';
  const choose = (item: LaviniMegaMenuLink) => {
    setActive(null);
    onSelect?.(item);
  };
  const keys = orientation === 'horizontal' ? ['ArrowLeft', 'ArrowRight'] : ['ArrowUp', 'ArrowDown'];
  return (
    <LayerTree>
      <nav {...props} className={cx('lavini-mega-menu', className)} aria-label={label}
        data-orientation={orientation} data-variant={variant} data-size={size}>
        {start}
        <div className="lavini-mega-menu-tabs" onKeyDown={event => {
          if (!event.currentTarget.contains(event.target as Node) || event.defaultPrevented
            || event.metaKey || event.ctrlKey || event.altKey) return;
          const links = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('.lavini-mega-menu-tab:not(:disabled)'));
          if ([...keys, 'Home', 'End'].includes(event.key)) focusAt(event, links, event.key);
          else focusByLetter(event, links);
        }}>
          {items.map(item => {
            if (item.groups?.length) {
              return <Entry key={item.id} item={item} open={active === item.id}
                changeOpen={open => setActive(open ? item.id : null)}
                {...{ choose, activeHref, orientation, linkComponent, panelHeader, panelFooter,
                  panelWidth, align, size, columns }} />;
            }
            const direct = {
              className: 'lavini-mega-menu-tab lavini-focusable',
              'aria-current': item.href && item.href === activeHref ? 'page' as const : undefined,
              onClick() { item.onSelect?.(item); choose(item); },
              children: <>{item.icon}{item.label}</>,
            };
            return item.href && !item.disabled
              ? <Link {...direct} key={item.id} href={item.href} />
              : <LaviniButton {...direct} key={item.id} unstyled disabled={item.disabled} />;
          })}
        </div>
        {end}
      </nav>
    </LayerTree>
  );
}
