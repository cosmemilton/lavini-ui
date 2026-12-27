'use client';

import { useState, type KeyboardEvent, type ReactNode, type Ref } from 'react';
import {
  Bold, Heading2, Italic, Link2, List, ListOrdered, Quote, Redo2, Underline, Undo2,
} from 'lucide-react';
import { LaviniButton } from '../button';
import { linkAt } from './html';

export const commands = {
  bold: { label: 'Negrito', icon: Bold, shortcut: 'Control+B' },
  italic: { label: 'Itálico', icon: Italic, shortcut: 'Control+I' },
  underline: { label: 'Sublinhado', icon: Underline, shortcut: 'Control+U' },
  heading: { label: 'Título', icon: Heading2, shortcut: 'Control+Alt+2' },
  quote: { label: 'Citação', icon: Quote, shortcut: 'Control+Shift+E' },
  unorderedList: { label: 'Lista com marcadores', icon: List, shortcut: 'Control+Shift+8' },
  orderedList: { label: 'Lista numerada', icon: ListOrdered, shortcut: 'Control+Shift+7' },
  link: { label: 'Editar link', icon: Link2, shortcut: 'Control+K' },
  undo: { label: 'Desfazer', icon: Undo2, shortcut: 'Control+Z' },
  redo: { label: 'Refazer', icon: Redo2, shortcut: 'Control+Shift+Z' },
};

export type LaviniRichTextCommand = keyof typeof commands;
export type LaviniRichTextToolbarItem = LaviniRichTextCommand | 'separator';
export const defaults: LaviniRichTextToolbarItem[] = [
  'bold', 'italic', 'underline', 'separator', 'heading', 'quote',
  'separator', 'unorderedList', 'orderedList', 'link', 'separator', 'undo', 'redo',
];

export type LaviniRichTextLabels = Partial<Record<LaviniRichTextCommand | 'toolbar' | 'linkTitle'
  | 'address' | 'apply' | 'remove' | 'cancel' | 'close', string>>;

export function shortcut(event: KeyboardEvent) {
  if (!event.ctrlKey && !event.metaKey) return;
  const key = event.key.toUpperCase();
  if (!event.shiftKey && !event.altKey && key === 'Y') return 'redo';
  const code = event.code.startsWith('Digit') ? event.code.slice(5) : key;
  const combo = 'Control+' + (event.shiftKey ? 'Shift+' : '') + (event.altKey ? 'Alt+' : '') + code;
  return (Object.keys(commands) as LaviniRichTextCommand[]).find(name => commands[name].shortcut === combo);
}

export function activeCommands(doc: Document, range: Range) {
  const block = doc.queryCommandValue('formatBlock').toLowerCase();
  return {
    bold: doc.queryCommandState('bold'),
    italic: doc.queryCommandState('italic'),
    underline: doc.queryCommandState('underline'),
    heading: block === 'h2',
    quote: block === 'blockquote',
    orderedList: doc.queryCommandState('insertOrderedList'),
    unorderedList: doc.queryCommandState('insertUnorderedList'),
    link: Boolean(linkAt(range)),
  };
}

type ToolbarProps = {
  ref: Ref<HTMLDivElement>;
  items: readonly LaviniRichTextToolbarItem[];
  start?: ReactNode;
  end?: ReactNode;
  labels: LaviniRichTextLabels;
  disabled: boolean;
  active: Partial<Record<LaviniRichTextCommand, boolean>>;
  run: (command: LaviniRichTextCommand) => void;
  leave: () => void;
};

export function Toolbar({ ref, items, start, end, labels, disabled, active, run, leave }: ToolbarProps) {
  const [current, setCurrent] = useState<number>();
  const groups: { name: LaviniRichTextCommand; index: number }[][] = [[]];
  items.forEach((name, index) => {
    if (name === 'separator') groups.push([]);
    else groups[groups.length - 1].push({ name, index });
  });
  const tab = current != null && items[current] && items[current] !== 'separator'
    ? current : items.findIndex(item => item !== 'separator');

  function move(event: KeyboardEvent<HTMLDivElement>) {
    const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[data-command]'));
    const index = buttons.findIndex(button => button === event.target);
    if (index < 0) return;
    let next = index;
    switch (event.key) {
      case 'ArrowRight': next++; break;
      case 'ArrowLeft': next--; break;
      case 'Home': next = 0; break;
      case 'End': next = buttons.length - 1; break;
      case 'Escape': event.preventDefault(); leave(); return;
      default: return;
    }
    event.preventDefault();
    buttons[(next + buttons.length) % buttons.length].focus();
  }

  return (
    <div className="lavini-rich-text-editor-toolbar" ref={ref} role="toolbar"
      data-standard={items === defaults && !start && !end || undefined}
      aria-label={labels.toolbar ?? 'Formatação'} onKeyDown={move}>
      {start}
      {groups.filter(group => group.length).map(group => (
        <div key={group[0].index} className="lavini-rich-text-editor-group">
          {group.map(({ name, index }) => {
            const { icon: Icon, label, shortcut } = commands[name];
            const text = labels[name] ?? label;
            return (
              <LaviniButton key={index} variant="ghost" size="sm" shape="circle" iconOnly icon={<Icon />}
                data-command={name} aria-label={text} title={text + ' (' + shortcut.replace('Control', 'Ctrl') + ')'}
                aria-keyshortcuts={shortcut + ' ' + shortcut.replace('Control', 'Meta')}
                active={name === 'undo' || name === 'redo' ? undefined : Boolean(active[name])}
                disabled={disabled} tabIndex={tab === index ? 0 : -1}
                onFocus={() => setCurrent(index)} onMouseDown={event => event.preventDefault()}
                onClick={() => run(name)} />
            );
          })}
        </div>
      ))}
      {end}
    </div>
  );
}
