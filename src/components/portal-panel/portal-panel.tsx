'use client';

import { BookOpen, ChevronUp, Minus } from 'lucide-react';
import { useId, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';
import { LaviniButton } from '../button';
import { LaviniPortal, type LaviniPortalProps, type LaviniPortalPosition } from '../portal';

export type LaviniPortalPanelPlacement = LaviniPortalPosition;
export type LaviniPortalPanelProps = Omit<LaviniPortalProps, 'position' | 'title'> & {
  placement?: LaviniPortalPanelPlacement;
  width?: number | string;
  maxWidth?: number | string;
  zIndex?: number;
  title?: ReactNode;
  icon?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  collapseLabel?: string;
  expandLabel?: string;
};

const length = (value: number | string) => typeof value === 'number' ? value + 'px' : value;

export function LaviniPortalPanel({
  placement = 'bottom-right', width = '23rem', maxWidth = '100vw', zIndex,
  title = 'Ajuda', icon = <BookOpen />, open, defaultOpen = true, onOpenChange,
  collapseLabel = 'Recolher painel', expandLabel = 'Expandir painel', className,
  children, style, onKeyDown, ...props
}: LaviniPortalPanelProps) {
  const [visible, setExpanded] = useControllable(open, defaultOpen, onOpenChange);
  const expanded = visible;
  const id = useId();
  if (!title && !expanded) return null;
  const panelStyle = {
    '--lavini-panel-width': length(width),
    '--lavini-panel-max': length(maxWidth),
    zIndex, ...style,
  } as CSSProperties;
  return (
    <LaviniPortal position={placement} className={cx('lavini-portal-panel', className)} style={panelStyle}
      role="region" aria-labelledby={title ? id + '-title' : undefined} data-expanded={expanded}
      onKeyDown={event => {
        onKeyDown?.(event);
        if (!event.defaultPrevented && expanded && title && event.key === 'Escape') {
          event.stopPropagation();
          event.currentTarget.querySelector<HTMLButtonElement>('.lavini-portal-panel-toggle')?.focus();
          setExpanded(false);
        }
      }} {...props}>
      {title && (
        <div className={cx('lavini-portal-panel-heading', expanded && 'lavini-ribbon')}>
          <span className="lavini-portal-panel-icon" aria-hidden="true">{icon}</span>
          <div id={id + '-title'} className="lavini-portal-panel-title">{title}</div>
          <LaviniButton className="lavini-portal-panel-toggle" size="sm" iconOnly shape="circle" variant="ghost"
            aria-label={expanded ? collapseLabel : expandLabel} aria-describedby={id + '-title'} aria-expanded={expanded} aria-controls={id}
            icon={expanded ? <Minus /> : <ChevronUp />} onClick={() => setExpanded(!expanded)} />
        </div>
      )}
      <div className="lavini-portal-panel-body" id={id} hidden={!expanded}>{children}</div>
    </LaviniPortal>
  );
}
