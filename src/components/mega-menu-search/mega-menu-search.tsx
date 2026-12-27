'use client';

import { useEffect, useId, useRef, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react';
import { useMergeRefs } from '@floating-ui/react';
import { Search } from 'lucide-react';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';
import { useLayer } from '../../internal/use-layer';
import { LayerPanel, LayerTree, LayerTrigger } from '../../internal/layer';
import { LaviniButton } from '../button';
import { LaviniInput } from '../input';
import { Collection, type LaviniMegaMenuGroup, type LaviniMegaMenuLink, type LaviniMegaMenuPanelProps } from '../mega-menu/collection';

export type LaviniMegaMenuSearchProps = Omit<ComponentProps<'div'>, 'children' | 'onSelect'> & LaviniMegaMenuPanelProps & {
  groups: readonly LaviniMegaMenuGroup[];
  query?: string;
  defaultQuery?: string;
  onQueryChange?: (value: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (value: boolean) => void;
  onSelect?: (item: LaviniMegaMenuLink) => void;
  type?: 'search' | 'text';
  keyboardShortcut?: string;
  maxResults?: number;
  emptyMessage?: ReactNode;
  footer?: ReactNode;
  placeholder?: string;
  buttonLabel?: ReactNode;
  inputClassName?: string;
  panelClassName?: string;
  disabled?: boolean;
  'data-abrir'?: 'focus';
};

const normalize = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR');

function filterGroups(groups: readonly LaviniMegaMenuGroup[], term: string, limit: number) {
  let remaining = Math.max(0, limit);
  return groups.flatMap(group => {
    if (!remaining) return [];
    const items = group.items.filter(item =>
      !term || [item.label, item.description, ...[item.keywords ?? []].flat()].some(text =>
        text && normalize(text).includes(term))).slice(0, remaining);
    remaining -= items.length;
    return items.length ? [{ ...group, items }] : [];
  });
}

function highlight(text: string, term: string) {
  if (!term) return text;
  const normalized = normalize(text);
  const parts: ReactNode[] = [];
  let from = 0;
  for (let i = normalized.indexOf(term); i >= 0; i = normalized.indexOf(term, from)) {
    parts.push(text.slice(from, i), <em key={i}>{text.slice(i, i + term.length)}</em>);
    from = i + term.length;
  }
  return [...parts, text.slice(from)];
}

export function LaviniMegaMenuSearch(props: LaviniMegaMenuSearchProps) {
  return <LayerTree><SearchField {...props} /></LayerTree>;
}

function SearchField({ ref, groups, query, defaultQuery = '', onQueryChange,
  open, defaultOpen, onOpenChange, onSelect, type = 'search', disabled,
  columns = 1, panelWidth = 'var(--lavini-anchor-width)', size = 'lg', align = 'start',
  keyboardShortcut, maxResults = Infinity, footer, linkComponent,
  className, inputClassName, panelClassName, title = 'Sugestões de busca',
  'aria-label': label = title, 'data-abrir': capture, placeholder = 'Buscar', buttonLabel = 'Buscar',
  emptyMessage = 'Nenhum resultado. Tente outra palavra.', ...props }: LaviniMegaMenuSearchProps) {
  const [value, setValue] = useControllable(query, defaultQuery, onQueryChange);
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const prefix = useId() + '-';
  const layer = useLayer({
    open: disabled ? false : open, defaultOpen, mode: 'manual', role: 'combobox',
    placement: align === 'center' ? 'bottom' : `bottom-${align}`,
    onOpenChange(next) {
      if (!next) setActive(-1);
      onOpenChange?.(next);
    },
    dismissOnOutsidePress: event => !root.current?.contains(event.target as Node),
  });
  const rootRef = useMergeRefs([ref, root, layer.refs.setPositionReference]);
  const term = normalize(value.trim());
  const matches = filterGroups(groups, term, maxResults);
  const items = matches.flatMap(group => group.items);
  const options = items.flatMap((item, index) => item.disabled ? [] : [index]);
  const selected = layer.open && options.includes(active) ? active : -1;
  const node = (index: number) => document.getElementById(prefix + index);

  useEffect(() => {
    if (!keyboardShortcut || disabled) return;
    function shortcut(event: globalThis.KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.altKey || !(event.ctrlKey || event.metaKey)
        || event.key.toLowerCase() !== keyboardShortcut?.toLowerCase()) return;
      event.preventDefault();
      input.current?.focus();
      input.current?.select();
      layer.setOpen(true);
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, [disabled, keyboardShortcut, layer.setOpen]);

  useEffect(() => { setActive(-1); }, [value]);

  function choose(item: LaviniMegaMenuLink) {
    layer.setOpen(false);
    onSelect?.(item);
  }

  function submit() {
    input.current?.focus({ preventScroll: true });
    const option = options.length ? node(selected < 0 ? options[0] : selected) : null;
    if (layer.open && option && (term || selected >= 0)) option.click();
    else layer.setOpen(true);
  }

  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'Escape' && layer.open) {
      event.preventDefault();
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      submit();
      return;
    }
    const n = options.length;
    const index = options.indexOf(selected);
    const last = n - 1;
    let next: number;
    switch (event.key) {
      case 'ArrowDown': next = (index + 1) % n; break;
      case 'ArrowUp': next = index <= 0 ? last : index - 1; break;
      case 'Home': if (!layer.open) return; next = 0; break;
      case 'End': if (!layer.open) return; next = last; break;
      default: return;
    }
    event.preventDefault();
    layer.setOpen(true);
    if (n) {
      setActive(options[next]);
      requestAnimationFrame(() => node(options[next])?.scrollIntoView({ block: 'nearest' }));
    }
  }

  return (
    <div {...props} ref={rootRef} className={cx('lavini-mega-menu-search', className)}
      onBlur={event => {
        props.onBlur?.(event);
        if (!event.currentTarget.contains(event.relatedTarget)
          && !layer.elements.floating?.contains(event.relatedTarget)) layer.setOpen(false);
      }}>
      <LayerTrigger layer={layer}>
        <LaviniInput type={type} size={size} disabled={disabled} placeholder={placeholder} clearable
          className={inputClassName} data-abrir={capture} reserveMessage={false}
          ref={input} value={value} role="combobox" autoComplete="off" aria-label={label}
          aria-autocomplete="list" aria-activedescendant={selected >= 0 ? prefix + selected : undefined}
          aria-keyshortcuts={keyboardShortcut && `Control+${keyboardShortcut} Meta+${keyboardShortcut}`}
          onFocus={() => layer.setOpen(true)} onClick={() => layer.setOpen(true)}
          onChange={event => { setValue(event.currentTarget.value); layer.setOpen(true); }}
          onKeyDown={handleKey} startIcon={<Search />}
          endButton={<LaviniButton size={size} shape="pill" disabled={disabled} onMouseDown={e => e.preventDefault()}
            onClick={submit}>{buttonLabel}</LaviniButton>} />
      </LayerTrigger>
      <LayerPanel layer={layer} initialFocus={-1} manageFocus={false} aria-label={title}
        className={cx('lavini-popover lavini-mega-menu-search-panel', panelClassName)}
        data-size={size} style={{ width: panelWidth }}>
        <div className="lavini-popover-body lavini-mega-menu-scroll" onMouseDown={event => {
          if ((event.target as HTMLElement).closest('[role="option"]')) event.preventDefault();
        }}>
          {items.length ? <Collection groups={matches} columns={columns} linkComponent={linkComponent}
            onChoose={choose} results={{ prefix, active: selected, onPoint: setActive,
              highlight: text => highlight(text, term) }} />
            : <div className="lavini-mega-menu-search-empty" role="status">{emptyMessage}</div>}
          {footer && <div className="lavini-mega-menu-search-footer">{footer}</div>}
        </div>
      </LayerPanel>
    </div>
  );
}
