'use client';

import { useState, type ComponentProps, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { LayerTree } from '../../internal/layer';
import { useControllable } from '../../internal/use-controllable';
import { MenuLayer, type LaviniDropdownMenuProps } from '../dropdown-menu/dropdown-menu';

export type LaviniContextMenuProps = ComponentProps<'div'> &
  Pick<LaviniDropdownMenuProps, 'items' | 'header' | 'open' | 'defaultOpen' | 'onOpenChange' | 'dismissOnEscape'> & {
    target?: ReactNode;
    menuLabel?: string;
  };

/** Shift + F10 abre o menu no centro do alvo. */
export function LaviniContextMenu({
  items, header, open, defaultOpen = false, onOpenChange, dismissOnEscape, menuLabel = 'Ações do item',
  target, children, className, onContextMenu, onKeyDown, ...props
}: LaviniContextMenuProps) {
  const [visible, setVisible] = useControllable(open, defaultOpen, onOpenChange);
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null);
  function show(element: HTMLElement, x?: number, y?: number) {
    const rect = element.getBoundingClientRect();
    setPoint({ x: x ?? rect.x + rect.width / 2, y: y ?? rect.y + rect.height / 2 });
    setVisible(true);
  }
  const trigger = <div tabIndex={0} role="group" aria-label={menuLabel}
    className={cx('lavini-context-menu', 'lavini-focusable', className)} {...props}
    onContextMenu={event => {
      onContextMenu?.(event);
      if (event.defaultPrevented) return;
      event.preventDefault();
      event.currentTarget.focus({ preventScroll: true });
      if (event.clientX || event.clientY) show(event.currentTarget, event.clientX, event.clientY);
      else show(event.currentTarget);
    }}
    onKeyDown={event => {
      onKeyDown?.(event);
      if (event.defaultPrevented) return;
      if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
        event.preventDefault();
        show(event.currentTarget);
      }
    }}>{target ?? children}</div>;

  return <LayerTree>
    <MenuLayer point={point} trigger={trigger} open={visible} onOpenChange={setVisible}
      dismissOnEscape={dismissOnEscape} items={items} header={header}
      aria-label={menuLabel} className="lavini-context-menu-panel" />
  </LayerTree>;
}
