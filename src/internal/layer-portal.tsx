'use client';

import { FloatingPortal } from '@floating-ui/react';
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

type HostProps = { source?: Element | null; children: ReactNode };
const attributes = ['data-lavini-theme', 'data-lavini-theme-name', 'data-lavini-density', 'data-lavini-skin', 'data-lavini-chrome', 'dir'];

// O portal monta depois do pai. Sincronize o próprio nó antes da primeira pintura.
function Host({ source, children }: HostProps) {
  const host = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const target = host.current;
    if (!target || !source) return;
    const ancestors: Element[] = [];
    for (let el: Element | null = source; el; el = el.parentElement) ancestors.unshift(el);
    const sync = () => {
      for (const attr of attributes) {
        const value = source.closest(`[${attr}]`)?.getAttribute(attr);
        if (value != null) target.setAttribute(attr, value);
        else target.removeAttribute(attr);
      }
      const computed = getComputedStyle(source);
      target.style.cssText = '';
      for (const el of ancestors) {
        if (!(el instanceof HTMLElement)) continue;
        for (const key of el.style) {
          if (key.startsWith('--lavini-')) target.style.setProperty(key, computed.getPropertyValue(key));
        }
      }
    };
    sync();
    const observer = new MutationObserver(sync);
    ancestors.forEach(el => observer.observe(el, { attributes: true, attributeFilter: [...attributes, 'style'] }));
    return () => observer.disconnect();
  }, [source]);
  return <div ref={host} className="lavini-root lavini-layer-host">{children}</div>;
}

/** Transporta o tema do gatilho e mantém a ordem de tabulação do portal. */
export function LayerPortal({ source, root, children }: HostProps & { root?: HTMLElement | ShadowRoot }) {
  const [marker, setMarker] = useState<HTMLSpanElement | null>(null);
  return (
    <>
      {!source && <span ref={setMarker} hidden />}
      <FloatingPortal root={root}><Host source={source ?? marker}>{children}</Host></FloatingPortal>
    </>
  );
}
