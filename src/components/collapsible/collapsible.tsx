'use client';

import { cloneElement, isValidElement, useId, type ComponentProps, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';
import { LaviniButton } from '../button';

export type LaviniCollapsibleProps = ComponentProps<'div'> & {
  trigger: ReactNode;
  asChild?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
};

export function LaviniCollapsible({
  trigger, asChild, open, defaultOpen = false, onOpenChange, disabled, children, className, ...props
}: LaviniCollapsibleProps) {
  const [expanded, setExpanded] = useControllable(open, defaultOpen, onOpenChange);
  const id = useId();
  const contentId = 'details-' + id;
  const custom = isValidElement<ComponentProps<'button'>>(trigger)
    && (asChild || trigger.type === 'button' || trigger.type === LaviniButton) ? trigger : null;
  const triggerProps: ComponentProps<'button'> = {
    id: custom?.props.id ?? 'toggle-' + id,
    type: custom?.props.type ?? 'button',
    disabled: disabled || custom?.props.disabled,
    'aria-expanded': expanded,
    'aria-controls': contentId,
    onClick(event) {
      custom?.props.onClick?.(event);
      if (!event.defaultPrevented) setExpanded(!expanded);
    },
  };

  return (
    <div {...props} className={cx('lavini-collapsible', className)} data-open={expanded}>
      {custom ? cloneElement(custom, triggerProps) : (
        <LaviniButton {...triggerProps} unstyled className="lavini-collapsible-trigger">
          <span>{trigger}</span>
          <span className="lavini-collapsible-arrow" aria-hidden="true"><ChevronDown size={18} /></span>
        </LaviniButton>
      )}
      <div className="lavini-collapsible-panel" role="region" aria-labelledby={triggerProps.id}
        id={contentId} inert={!expanded} aria-hidden={!expanded}>
        <div className="lavini-collapsible-clip">
          <div className="lavini-collapsible-content">{children}</div>
        </div>
      </div>
    </div>
  );
}
