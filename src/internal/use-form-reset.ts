'use client';

import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';

/** Sincroniza o estado composto após o reset nativo, inclusive com formulário externo. */
export function useFormReset(ref: RefObject<HTMLElement | null>, form: string | undefined, reset: () => void) {
  const latest = useRef(reset);
  useLayoutEffect(() => { latest.current = reset; });
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const owner = form == null ? node.closest('form') : node.ownerDocument.getElementById(form);
    if (!owner || owner.tagName !== 'FORM') return;
    const pending = new Set<number>();
    function restore(event: Event) {
      // Ao ativar o botão pelo teclado, uma microtarefa pode anteceder outros
      // ouvintes e a limpeza nativa do FileList. Aguarde o fim da tarefa.
      const timer = window.setTimeout(() => {
        pending.delete(timer);
        if (!event.defaultPrevented && ref.current === node) latest.current();
      }, 0);
      pending.add(timer);
    }
    owner.addEventListener('reset', restore);
    return () => {
      owner.removeEventListener('reset', restore);
      pending.forEach(timer => window.clearTimeout(timer));
    };
  }, [ref, form]);
}
