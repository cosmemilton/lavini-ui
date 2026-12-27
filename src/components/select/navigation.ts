'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { normalize, type Choice } from './model';

type Navigation = {
  options: readonly Choice[];
  selected: readonly string[];
  open: boolean;
  editable: boolean;
  multiple: boolean;
  prefix: string;
  setOpen: (next: boolean) => void;
  choose: (item: Choice) => void;
  selectAll: () => void;
  clear: () => void;
  create?: () => void;
  removable?: Choice;
};

export function useNavigation({
  options, selected, open, editable, multiple, prefix, setOpen, choose, selectAll, clear, create, removable,
}: Navigation) {
  const [highlight, setHighlight] = useState<string>();
  const buffer = useRef({ text: '', time: 0 });
  const enabled = options.filter(item => !item.disabled);
  const current = enabled.find(item => selected.includes(item.value));
  const active = open ? enabled.find(item => item.value === highlight) ?? current ?? enabled[0] : undefined;
  const activeId = active ? prefix + options.indexOf(active) : undefined;
  const keyboard = useRef(true);

  useEffect(() => {
    if (!activeId || !keyboard.current) return;
    const frame = requestAnimationFrame(() => {
      const node = document.getElementById(activeId);
      const list = node?.parentElement;
      if (node && list) {
        const top = node.getBoundingClientRect().top - list.getBoundingClientRect().top;
        if (top < 0) list.scrollTop += top;
        else if (top + node.offsetHeight > list.clientHeight) list.scrollTop += top + node.offsetHeight - list.clientHeight;
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [activeId, active?.value]);

  function focusItem(value?: string, fromKeyboard = true) {
    keyboard.current = fromKeyboard;
    setHighlight(value);
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    const { key, ctrlKey, metaKey, altKey } = event;
    if (event.defaultPrevented || event.nativeEvent.isComposing) return;
    if (key === 'Escape' && open) {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      return;
    }
    if (!editable && multiple && (ctrlKey || metaKey) && key.toLowerCase() === 'a') {
      event.preventDefault();
      if (event.shiftKey) clear();
      else selectAll();
      return;
    }
    if (ctrlKey || metaKey) return;
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault();
      if (altKey && key === 'ArrowUp') return setOpen(false);
      const down = key === 'ArrowDown';
      const index = active ? enabled.indexOf(active) : -1;
      const next = index < 0 ? current ?? (down ? enabled[0] : enabled.at(-1))
        : enabled[Math.max(0, Math.min(enabled.length - 1, index + (down ? 1 : -1)))];
      focusItem(next?.value);
      setOpen(true);
    } else if (altKey) return;
    else if (!editable && ['Home', 'End', 'PageDown', 'PageUp'].includes(key)) {
      event.preventDefault();
      const index = active ? enabled.indexOf(active) : 0;
      const to = key === 'Home' ? 0 : key === 'End' ? enabled.length - 1 : index + (key === 'PageUp' ? -8 : 8);
      focusItem(enabled[Math.max(0, Math.min(to, enabled.length - 1))]?.value);
      setOpen(true);
    } else if (key === 'Enter' || (!editable && key === ' ')) {
      event.preventDefault();
      if (!open) {
        focusItem();
        setOpen(true);
      } else if (active) choose(active);
      else create?.();
    } else if (key === 'Backspace' && removable && !removable.disabled) {
      event.preventDefault();
      choose(removable);
    } else if (!editable && key.length === 1) {
      event.preventDefault();
      const now = Date.now();
      const prev = buffer.current;
      const text = (now - prev.time < 500 ? prev.text : '') + normalize(key);
      buffer.current = { text, time: now };
      const match = enabled.find(item => normalize(item.label).startsWith(text));
      if (!match) return;
      focusItem(match.value);
      if (!open && !multiple) choose(match);
      else setOpen(true);
    }
  }
  return { active, activeId, focusItem, onKeyDown };
}
