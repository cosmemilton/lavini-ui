import { useLayoutEffect, useRef, type ReactNode } from 'react';

/** Mantém o rótulo acessível integral e a dica nativa somente quando truncado. */
export function HeaderLabel({ children }: { children: ReactNode }) {
  const label = useRef<HTMLSpanElement>(null);

  function updateTitle() {
    const node = label.current;
    if (!node) return;
    const text = node.textContent?.replace(/\s+/g, ' ').trim();
    if (text && node.scrollWidth > node.clientWidth + 1) node.title = text;
    else node.removeAttribute('title');
  }

  useLayoutEffect(() => {
    const node = label.current;
    if (!node) return;
    updateTitle();
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(updateTitle);
    observer?.observe(node);
    let active = true;
    void node.ownerDocument.fonts?.ready.then(() => { if (active) updateTitle(); });
    return () => {
      active = false;
      observer?.disconnect();
    };
  }, [children]);

  return <span ref={label} className="lavini-data-table-header-label" onPointerEnter={updateTitle}>{children}</span>;
}
