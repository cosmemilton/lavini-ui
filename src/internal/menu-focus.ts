import type { KeyboardEvent } from 'react';

const initial = new Intl.Collator('pt-BR', { usage: 'search', sensitivity: 'base' });

/** Percorre os destinos habilitados a partir do próximo, voltando ao início. */
export function focusByLetter(event: KeyboardEvent, links: HTMLElement[]) {
  const { key, target } = event;
  if (event.defaultPrevented || event.nativeEvent.isComposing || event.altKey || event.ctrlKey
    || event.metaKey || key.length !== 1 || !key.trim()) return;
  const index = links.indexOf(target as HTMLElement);
  if (index < 0) return;
  for (let step = 1; step <= links.length; step++) {
    const link = links[(index + step) % links.length];
    const label = link.getAttribute('aria-label') ?? link.textContent;
    if (initial.compare(label.trim().charAt(0), key) === 0) {
      event.preventDefault();
      link.focus();
      break;
    }
  }
}
