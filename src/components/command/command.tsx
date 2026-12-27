'use client';

import {
  useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode,
} from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';
import { LaviniButton } from '../button';
import { LaviniDialog, type LaviniDialogProps } from '../dialog';
import { LaviniInput } from '../input';
import { Shortcut, matchesShortcut } from '../dropdown-menu/menu-item';

export type LaviniCommandItem = {
  id: string;
  label: string;
  keywords?: readonly string[] | string;
  shortcut?: string;
  icon?: ReactNode;
  group?: string;
  onSelect?: () => void;
  disabled?: boolean;
};

export type LaviniCommandProps = Omit<LaviniDialogProps, 'size' | 'title' | 'trigger' | 'children' | 'footer' |
  'showClose' | 'initialFocusRef' | 'kicker' | 'art'> & {
  items: readonly LaviniCommandItem[];
  title?: string;
  placeholder?: string;
  triggerPlaceholder?: string;
  emptyMessage?: string;
  keyboardShortcut?: string;
  size?: LaviniDialogProps['size'];
  dialogSize?: LaviniDialogProps['size'];
  trigger?: (open: () => void) => ReactNode;
  triggerAppearance?: 'input' | 'button';
  navigateLabel?: string;
  selectLabel?: string;
  'data-abrir'?: 'click';
};

function normalize(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function CommandRow({ item, active }: { item: LaviniCommandItem; active?: boolean }) {
  return <>
    {item.icon && <span className="lavini-command-icon" aria-hidden="true">{item.icon}</span>}
    <span className="lavini-command-label">{item.label}</span>
    {item.shortcut && <Shortcut>{item.shortcut}</Shortcut>}
    {active && <span className="lavini-command-arrow" aria-hidden="true"><ArrowRight /></span>}
  </>;
}

export function LaviniCommand({
  items, trigger, title = 'Comandos', placeholder = 'O que você procura?', emptyMessage = 'Nenhum resultado.',
  triggerPlaceholder = 'Buscar comandos', triggerAppearance = 'input', keyboardShortcut,
  size = 'md', dialogSize = 'md', open, defaultOpen = false, onOpenChange, className,
  closeLabel = 'Fechar', navigateLabel = 'Navegar', selectLabel = 'Escolher',
  'data-abrir': openAction, presentation = 'center', ...props
}: LaviniCommandProps) {
  const id = useId();
  const [visible, setVisible] = useControllable(open, defaultOpen, onOpenChange);
  const [query, setQuery] = useState('');
  const [current, setCurrent] = useState<string>();
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!keyboardShortcut) return;
    const shortcut = keyboardShortcut;
    function handleShortcut(event: globalThis.KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.repeat || !matchesShortcut(event, shortcut)) return;
      event.preventDefault();
      setVisible(true);
    }
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [keyboardShortcut, setVisible]);

  useEffect(() => {
    if (visible) {
      setQuery('');
      setCurrent(undefined);
    }
  }, [visible]);

  const words = normalize(query.trim()).split(/\s+/);
  const filtered = items.filter(({ label, group, keywords }) => {
    const text = normalize([label, group, keywords].join(' '));
    return words.every(word => text.includes(word));
  });
  const enabled = filtered.filter(item => !item.disabled);
  const selected = enabled.find(item => item.id === current) ?? enabled[0];
  const activeId = selected && `${id}-${filtered.indexOf(selected)}`;
  useEffect(() => {
    if (activeId && visible) document.getElementById(activeId)?.scrollIntoView({ block: 'nearest' });
  }, [activeId, visible]);

  function select(item: LaviniCommandItem) {
    if (item.disabled) return;
    setVisible(false);
    item.onSelect?.();
  }

  function navigate(event: KeyboardEvent<HTMLInputElement>) {
    if (!selected || event.nativeEvent.isComposing) return;
    if (event.ctrlKey || event.altKey || event.metaKey) {
      const match = enabled.find(item => item.shortcut && matchesShortcut(event.nativeEvent, item.shortcut));
      if (match) {
        event.preventDefault();
        select(match);
      }
      return;
    }
    const index = enabled.indexOf(selected);
    const count = enabled.length;
    switch (event.key) {
      case 'ArrowDown': setCurrent(enabled[(index + 1) % count].id); break;
      case 'ArrowUp': setCurrent(enabled[(index + count - 1) % count].id); break;
      case 'Home': setCurrent(enabled[0].id); break;
      case 'End': setCurrent(enabled[count - 1].id); break;
      case 'Enter': select(selected); break;
      default: return;
    }
    event.preventDefault();
  }

  return <>
    {trigger?.(() => setVisible(true))}
    <LaviniDialog title={title} open={visible} onOpenChange={setVisible} showClose={false}
      trigger={trigger ? undefined : <LaviniButton data-abrir={openAction} size={size} icon={<Search />}
        variant={triggerAppearance === 'button' ? 'primary' : 'secondary'}
        className={triggerAppearance === 'input' ? 'lavini-command-trigger' : undefined}
        trailingIcon={keyboardShortcut && <Shortcut>{keyboardShortcut.replace(/mod/i, 'Ctrl')}</Shortcut>}>
        {triggerPlaceholder}
      </LaviniButton>}
      className={cx('lavini-command', className)} size={dialogSize} presentation={presentation}
      initialFocusRef={field} {...props}
      footer={({ close }) => <>
        <span><Shortcut>↑ ↓</Shortcut>{navigateLabel}</span>
        <span><Shortcut>Enter</Shortcut>{selectLabel}</span>
        <LaviniButton unstyled className="lavini-command-close" onClick={close} aria-label={closeLabel}>
          <Shortcut>Esc</Shortcut><span>{closeLabel}</span>
        </LaviniButton>
      </>}>
      <LaviniInput reserveMessage={false} ref={field} size="lg" startIcon={<Search />} autoComplete="off" role="combobox"
        placeholder={placeholder} aria-label={placeholder} aria-controls={id} aria-expanded
        aria-autocomplete="list" aria-activedescendant={activeId} value={query}
        onChange={event => { setQuery(event.target.value); setCurrent(undefined); }} onKeyDown={navigate} />
      <div className="lavini-command-results" id={id} role="listbox" aria-label={title}>
        {filtered.map((item, index) => <div key={item.id} role="none">
          {item.group && filtered[index - 1]?.group !== item.group &&
            <div className="lavini-kicker lavini-command-group" role="presentation">{item.group}</div>}
          <div className="lavini-command-row" role="option" id={`${id}-${index}`}
            aria-selected={selected === item} aria-disabled={item.disabled}
            onMouseDown={event => event.preventDefault()}
            onPointerMove={() => { if (!item.disabled) setCurrent(item.id); }}
            onClick={() => select(item)}>
            <CommandRow item={item} active={selected === item} />
          </div>
        </div>)}
      </div>
      {!filtered.length && <div className="lavini-command-empty" role="status">{emptyMessage}</div>}
    </LaviniDialog>
  </>;
}
