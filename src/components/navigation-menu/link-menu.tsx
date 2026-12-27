'use client';

import { useLayoutEffect, useRef, useState, type ComponentProps, type ComponentType, type ReactElement } from 'react';
import { useInteractions, useListNavigation, useTypeahead } from '@floating-ui/react';
import { LayerPanel, LayerTree, LayerTrigger } from '../../internal/layer';
import { useLayer } from '../../internal/use-layer';
import { MenuContents, MenuItem } from '../dropdown-menu/menu-item';

export type LaviniNavigationLinkProps = ComponentProps<'a'> & { href: string };

type LinkMenuProps = {
  trigger: ReactElement;
  label: string;
  items: readonly { label: string; href?: string; count?: number | string }[];
  linkComponent?: ComponentType<LaviniNavigationLinkProps> | 'a';
  current?: string;
  onNavigate?: (href: string) => void;
};

/** Mantém os destinos como links reais no menu de transbordo e na trilha. */
export function LinkMenu(props: LinkMenuProps) {
  return <LayerTree><Links {...props} /></LayerTree>;
}

function Links({ trigger, items, label, linkComponent: Link = 'a', current, onNavigate }: LinkMenuProps) {
  const base = useLayer({ role: 'menu', placement: 'bottom-start' });
  const listRef = useRef<(HTMLElement | null)[]>([]);
  const names = useRef<(string | null)[]>([]);
  const [activeIndex, onNavigateIndex] = useState<number | null>(null);
  const nav = useListNavigation(base.context, {
    listRef, activeIndex, onNavigate: onNavigateIndex, loop: true, focusItemOnOpen: true,
    disabledIndices: items.flatMap((item, i) => item.href ? [] : [i]),
  });
  const type = useTypeahead(base.context, {
    listRef: names, activeIndex, onMatch: onNavigateIndex, enabled: base.open,
  });
  const layer = { ...base, ...useInteractions([...base.interactions, nav, type]) };
  const { domReference, floating } = base.elements;
  // A lista já controla o foco. Tab retoma a sequência do documento a partir do gatilho.
  useLayoutEffect(() => {
    if (!floating) return;
    if (!base.open && floating.contains(document.activeElement) && domReference instanceof HTMLElement) {
      domReference.focus({ preventScroll: true });
    } else if (base.open && !items.some(item => item.href)) {
      floating.focus({ preventScroll: true });
    }
  }, [base.open, floating, domReference, items]);
  const entries = items.map((item, i) => ({ id: String(i), label: item.label, disabled: !item.href }));
  return <>
    <LayerTrigger layer={layer}>{trigger}</LayerTrigger>
    <LayerPanel layer={layer} manageFocus={false} tabIndex={-1} className="lavini-dropdown-menu" aria-label={label}
      onBlur={event => {
        const next = event.relatedTarget;
        if (next instanceof HTMLElement && next !== domReference && !event.currentTarget.contains(next)) {
          layer.setOpen(false);
        }
      }}
      onKeyDownCapture={event => {
        if (event.key === 'Tab') {
          if (domReference instanceof HTMLElement) domReference.focus({ preventScroll: true });
          layer.setOpen(false);
        }
      }}>
      <MenuContents items={entries} renderItem={(entry, i) => {
        const { href, count } = items[i]!;
        if (!href) return <MenuItem item={entry} tabIndex={-1} />;
        return <Link href={href} role="menuitem" tabIndex={activeIndex === i ? 0 : -1}
          ref={node => { listRef.current[i] = node; names.current[i] = node ? entry.label : null; }}
          className="lavini-dropdown-menu-item lavini-navigation-menu-option lavini-focusable"
          aria-current={href === current ? 'page' : undefined}
          {...layer.getItemProps({
            onClick: () => { onNavigate?.(href); layer.setOpen(false); },
            onKeyDown: event => {
              if (event.key === ' ') {
                event.preventDefault();
                (event.currentTarget as HTMLElement).click();
              }
            },
          })}>
          <span className="lavini-dropdown-menu-label">{entry.label}</span>
          {count != null && <span className="lavini-navigation-menu-count">{count}</span>}
        </Link>;
      }} />
    </LayerPanel>
  </>;
}
