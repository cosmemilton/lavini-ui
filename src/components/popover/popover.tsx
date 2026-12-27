'use client';

import { type ComponentProps, type ReactElement, type ReactNode, type RefObject } from 'react';
import { cx } from '../../internal/cx';
import { LayerPanel, LayerTree, LayerTrigger } from '../../internal/layer';
import { useLayer } from '../../internal/use-layer';
import { strings } from '../../internal/strings';

export type LaviniPopoverTriggerControls = {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
  close: () => void;
};

export type LaviniPopoverProps = Omit<ComponentProps<'div'>, 'children'> & {
  trigger: ReactElement | ((controls: LaviniPopoverTriggerControls) => ReactElement);
  children: ReactNode | ((controls: LaviniPopoverTriggerControls) => ReactNode);
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
  width?: number | string;
  maxWidth?: number | string;
  dismissOnEscape?: boolean;
  dismissOnOutsidePress?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
  portal?: boolean;
};

/** Painel contextual não modal. O gatilho deve repassar ref e atributos nativos. */
export function LaviniPopover(props: LaviniPopoverProps) {
  return <LayerTree><PopoverContent {...props} /></LayerTree>;
}

function PopoverContent({
  trigger, children, open, defaultOpen, onOpenChange, side = 'bottom', align = 'center',
  width = '20rem', maxWidth, dismissOnEscape = true, dismissOnOutsidePress,
  initialFocusRef, portal, className, style, 'aria-label': label, ...props
}: LaviniPopoverProps) {
  const layer = useLayer({
    open, defaultOpen, onOpenChange, dismissOnEscape, dismissOnOutsidePress,
    placement: align === 'center' ? side : `${side}-${align}`,
  });
  const controls = {
    open: layer.open, setOpen: layer.setOpen,
    close: () => layer.setOpen(false), toggle: () => layer.setOpen(!layer.open),
  };
  const limit = typeof maxWidth === 'number' ? maxWidth + 'px' : maxWidth;
  return (
    <>
      <LayerTrigger layer={layer}>
        {typeof trigger === 'function' ? trigger(controls) : trigger}
      </LayerTrigger>
      <LayerPanel layer={layer} portal={portal} initialFocus={initialFocusRef}
        aria-label={label ?? (props['aria-labelledby'] ? undefined : strings.popover)}
        className={cx('lavini-popover', className)}
        style={{ width, ...(limit && { '--lavini-popover-limit': limit }), ...style }}
        {...props}>
        <div className="lavini-popover-body">
          {typeof children === 'function' ? children(controls) : children}
        </div>
      </LayerPanel>
    </>
  );
}
