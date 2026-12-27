'use client';

import { useLayoutEffect, useRef, useState, type ComponentProps, type ComponentType, type KeyboardEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import { cx } from '../../internal/cx';
import { focusByLetter } from '../../internal/menu-focus';
import { useControllable } from '../../internal/use-controllable';
import { LaviniButton } from '../button';
import { LinkMenu, type LaviniNavigationLinkProps } from './link-menu';

export type { LaviniNavigationLinkProps } from './link-menu';
export type LaviniNavigationItem = { href: string; label: string; count?: number | string };
export type LaviniNavigationMenuProps = ComponentProps<'nav'> & {
  items: readonly LaviniNavigationItem[];
  activeHref?: string;
  defaultActiveHref?: string;
  onActiveHrefChange?: (href: string) => void;
  linkComponent?: ComponentType<LaviniNavigationLinkProps>;
  size?: 'md' | 'lg';
  maxVisible?: number;
  moreLabel?: string;
  moreProps?: ComponentProps<'button'> & { [key: `data-${string}`]: string };
};

function Label({ item }: { item: LaviniNavigationItem }) {
  return <>{item.label}{item.count != null && <span className="lavini-navigation-menu-count">{item.count}</span>}</>;
}

export function LaviniNavigationMenu({
  items, activeHref, defaultActiveHref = '', onActiveHrefChange, linkComponent,
  size = 'md', className, moreLabel = 'Mais', moreProps, maxVisible = items.length, ...props
}: LaviniNavigationMenuProps) {
  const Link = linkComponent ?? 'a';
  const [current, select] = useControllable(activeHref, defaultActiveHref, onActiveHrefChange);
  const track = useRef<HTMLDivElement>(null);
  const measure = useRef<HTMLDivElement>(null);
  const [limit, setLimit] = useState(maxVisible);
  const visible = items.slice(0, Math.max(0, Math.min(maxVisible, limit)));
  const rest = items.slice(visible.length);
  const selected = rest.some(item => item.href === current);

  // Medir os rótulos com a fonte real evita cortar títulos longos e contadores.
  useLayoutEffect(() => {
    const ruler = measure.current!;
    const list = track.current!;
    function resize() {
      const gap = parseFloat(getComputedStyle(ruler).columnGap);
      const available = ruler.getBoundingClientRect().width + .5;
      const widths = Array.from(ruler.children, child => child.getBoundingClientRect().width);
      const more = widths.pop() ?? 0;
      let total = 0;
      let n = 0;
      for (const width of widths) {
        total += (n ? gap : 0) + width;
        if (n >= maxVisible || total + (n < widths.length - 1 ? gap + more : 0) > available) break;
        n++;
      }
      setLimit(n);
      const active = list.querySelector<HTMLElement>('[data-current]');
      list.style.setProperty('--lavini-navigation-x', (active?.offsetLeft ?? 0) + 'px');
      list.style.setProperty('--lavini-navigation-width', (active?.offsetWidth ?? 0) + 'px');
    }
    const observer = new ResizeObserver(resize);
    observer.observe(ruler);
    for (const el of ruler.children) observer.observe(el);
    resize();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, [items, maxVisible, limit, current, size, moreLabel]);

  function move(event: KeyboardEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.target as Node)) return;
    const targets = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('.lavini-navigation-menu-link'));
    const index = targets.indexOf(document.activeElement as HTMLElement);
    const direction = getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1;
    const next = event.key === 'ArrowRight' ? index + direction : event.key === 'ArrowLeft' ? index - direction :
      event.key === 'Home' ? 0 : event.key === 'End' ? targets.length - 1 : null;
    if (next == null) return focusByLetter(event, targets);
    if (index < 0) return;
    event.preventDefault();
    targets[(next + targets.length) % targets.length]?.focus();
  }
  return (
    <nav aria-label="Navegação local" className={cx('lavini-navigation-menu', className)} data-size={size} {...props}>
      <div ref={measure} aria-hidden="true" className="lavini-navigation-menu-ruler">
        {items.map(item => <span key={item.href} className="lavini-navigation-menu-link"><Label item={item} /></span>)}
        <span className="lavini-navigation-menu-link">{moreLabel}<ChevronDown size={16} /></span>
      </div>
      <div ref={track} className="lavini-navigation-menu-track" onKeyDown={move}>
        {visible.map(item => <Link key={item.href} href={item.href}
          aria-current={item.href === current ? 'page' : undefined} data-current={item.href === current || undefined}
          onClick={e => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey) select(item.href); }}
          className="lavini-navigation-menu-link lavini-focusable"><Label item={item} /></Link>)}
        {rest.length > 0 && <LinkMenu items={rest} label={moreLabel} linkComponent={Link} current={current}
          onNavigate={select} trigger={<LaviniButton unstyled {...moreProps} data-current={selected || undefined}
            className={cx('lavini-navigation-menu-link', moreProps?.className)}>
            {moreLabel}<ChevronDown size={16} aria-hidden="true" />
          </LaviniButton>} />}
      </div>
    </nav>
  );
}
