'use client';

import {
  cloneElement, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type ComponentProps, type KeyboardEventHandler,
  type ReactElement, type ReactNode,
} from 'react';
import { safePolygon, useHover, useInteractions, useListNavigation, useTypeahead } from '@floating-ui/react';
import { cx } from '../../internal/cx';
import { LayerPanel, LayerTree, LayerTrigger } from '../../internal/layer';
import { useLayer, type LayerOptions } from '../../internal/use-layer';
import { MenuContents, MenuItem, matchesShortcut, type LaviniDropdownMenuItem } from './menu-item';

export type LaviniMenuTriggerControls = {
  open: boolean;
  toggle: () => void;
  ref: (element: HTMLButtonElement | null) => void;
  onKeyDown: KeyboardEventHandler<HTMLButtonElement>;
};

export type LaviniDropdownMenuProps = Omit<ComponentProps<'div'>, 'children'> &
  Pick<LayerOptions, 'open' | 'defaultOpen' | 'onOpenChange' | 'dismissOnEscape'> & {
    items: readonly LaviniDropdownMenuItem[];
    trigger: ReactElement | ((controls: LaviniMenuTriggerControls) => ReactElement);
    align?: 'start' | 'center' | 'end';
    header?: ReactNode;
    keyboardNavigation?: boolean;
  };

export function LaviniDropdownMenu(props: LaviniDropdownMenuProps) {
  return <LayerTree><MenuLayer {...props} /></LayerTree>;
}

const compact = () => window.matchMedia('(max-width: 52rem)').matches;
function subscribe(subscriber: () => void) {
  const media = window.matchMedia('(max-width: 52rem)');
  media.addEventListener('change', subscriber);
  return () => media.removeEventListener('change', subscriber);
}

type MenuLayerProps = LaviniDropdownMenuProps & {
  point?: { x: number; y: number } | null;
  closeRoot?: () => void;
  parentId?: string;
};

/** Cada ramo usa a mesma navegação e participa da árvore de foco do menu principal. */
export function MenuLayer({
  trigger, items, header, align = 'start', className, open, defaultOpen, onOpenChange, point,
  keyboardNavigation = true, dismissOnEscape = true, closeRoot, parentId, onBlur, 'aria-label': label = 'Ações', onKeyDownCapture, ...props
}: MenuLayerProps) {
  const id = useId();
  const rootId = parentId ?? id;
  const nested = !!closeRoot;
  const stack = useSyncExternalStore(subscribe, compact, () => false);
  const context = point !== undefined;
  const base = useLayer({
    role: 'menu', mode: context ? 'manual' : 'click', open, defaultOpen, onOpenChange, dismissOnEscape,
    placement: nested ? (stack ? 'bottom-start' : 'right-start') : context || align === 'center' ? 'bottom' : `bottom-${align}`,
    gap: nested ? 9 : 20,
  });
  const { setPositionReference } = base.refs;
  useLayoutEffect(() => {
    if (point) setPositionReference({ getBoundingClientRect: () => new DOMRect(point.x, point.y) });
  }, [setPositionReference, point]);

  const [activeIndex, setActive] = useState<number | null>(null);
  const [branch, setBranch] = useState<string | null>(null);
  useLayoutEffect(() => {
    if (!base.open) setBranch(null);
  }, [base.open]);
  const listRef = useRef<(HTMLButtonElement | null)[]>([]);
  const labels = useRef<(string | null)[]>([]);
  const navigate = (index: number | null) => {
    setActive(index);
    if (index !== null && items[index]?.id !== branch) setBranch(null);
  };
  const navigation = useListNavigation(base.context, {
    listRef, activeIndex, onNavigate: navigate, loop: true, nested, enabled: keyboardNavigation,
    focusItemOnOpen: true, disabledIndices: items.flatMap((item, i) => item.disabled ? [i] : []),
  });
  const typeahead = useTypeahead(base.context, {
    listRef: labels, activeIndex, onMatch: navigate, enabled: keyboardNavigation && base.open,
  });
  const hover = useHover(base.context, { enabled: nested, delay: { open: 160 }, handleClose: safePolygon() });
  const layer = { ...base, ...useInteractions([...base.interactions, navigation, typeahead, hover]) };
  const close = closeRoot ?? (() => base.setOpen(false));

  // O foco itinerante da lista dispensa as sentinelas de tabulação do portal.
  const { floating, domReference } = base.elements;
  useLayoutEffect(() => {
    if (!floating) return;
    if (!base.open && floating.contains(document.activeElement) && domReference instanceof HTMLElement) {
      domReference.focus({ preventScroll: true });
    } else if (base.open && (!keyboardNavigation || !items.some(item => !item.disabled))) {
      (floating.querySelector<HTMLElement>('button:enabled') ?? floating).focus({ preventScroll: true });
    }
  }, [base.open, floating, domReference, keyboardNavigation, items]);

  function renderItem(item: LaviniDropdownMenuItem, i: number) {
    const submenu = item.children?.length ? item.children : undefined;
    const button = <MenuItem item={item} tabIndex={!keyboardNavigation || activeIndex === i ? 0 : -1}
      ref={node => {
        listRef.current[i] = node;
        labels.current[i] = node && !item.disabled ? item.label : null;
      }}
      {...layer.getItemProps({
        onFocus: () => navigate(i),
        onClick: () => {
          if (submenu || item.disabled) return;
          if (item.checked !== undefined) item.onCheckedChange?.(!item.checked);
          item.onSelect?.();
          if (!item.keepOpen) close();
        },
      })} />;
    return submenu ? (
      <MenuLayer trigger={button} items={submenu} parentId={rootId} closeRoot={close} aria-label={item.label}
        open={base.open && branch === item.id} keyboardNavigation={keyboardNavigation}
        dismissOnEscape={dismissOnEscape} onOpenChange={next => {
          setBranch(previous => next ? item.id : previous === item.id ? null : previous);
        }} />
    ) : button;
  }

  let anchor: ReactElement;
  if (typeof trigger === 'function') {
    const toggle = () => base.setOpen(!base.open);
    const onKeyDown = layer.getReferenceProps().onKeyDown as LaviniMenuTriggerControls['onKeyDown'];
    const child = trigger({ open: base.open, ref: base.refs.setReference, onKeyDown, toggle }) as ReactElement<ComponentProps<'button'>>;
    // LayerTrigger já compõe os eventos nativos, inclusive nos gatilhos personalizados.
    anchor = cloneElement(child, {
      ref: child.props.ref === base.refs.setReference ? undefined : child.props.ref,
      onClick: child.props.onClick === toggle ? undefined : child.props.onClick,
      onKeyDown: child.props.onKeyDown === onKeyDown ? undefined : child.props.onKeyDown,
    });
  } else anchor = trigger;
  return <>
    <LayerTrigger layer={layer}>{anchor}</LayerTrigger>
    <LayerPanel layer={layer} className={cx('lavini-dropdown-menu', className)}
      manageFocus={false} tabIndex={-1} data-lavini-menu-root={rootId} stem={!nested} aria-label={label}
      data-submenu={nested || undefined} {...props}
      onBlur={event => {
        onBlur?.(event);
        const next = event.relatedTarget;
        if (event.defaultPrevented || !(next instanceof HTMLElement) || next === domReference) return;
        if (next.closest('[data-lavini-menu-root]')?.getAttribute('data-lavini-menu-root') !== rootId) close();
      }}
      onKeyDownCapture={event => {
        onKeyDownCapture?.(event);
        if (event.defaultPrevented || event.nativeEvent.isComposing) return;
        if (event.key === 'Tab' && !nested && keyboardNavigation) {
          if (domReference instanceof HTMLElement) domReference.focus({ preventScroll: true });
          close();
          return;
        }
        if (!keyboardNavigation || !event.currentTarget.contains(event.target as Node)) return;
        const index = items.findIndex(item => !item.disabled && item.shortcut &&
          matchesShortcut(event.nativeEvent, item.shortcut));
        if (index === -1) return;
        event.preventDefault();
        event.stopPropagation();
        listRef.current[index]?.click();
      }}>
      <MenuContents header={header} items={items} renderItem={renderItem} />
    </LayerPanel>
  </>;
}
