'use client';

import { useId, type ComponentProps, type ReactElement, type ReactNode, type RefObject } from 'react';
import { X } from 'lucide-react';
import { LaviniButton } from '../button';
import { cx } from '../../internal/cx';
import { LayerPanel, LayerTree, LayerTrigger } from '../../internal/layer';
import { strings } from '../../internal/strings';
import { useLayer } from '../../internal/use-layer';

type Slot = ReactNode | ((controls: { close: () => void }) => ReactNode);
export type LaviniDialogProps = Omit<ComponentProps<'div'>, 'title' | 'children' | 'onClose'> & {
  title: ReactNode;
  kicker?: ReactNode;
  description?: ReactNode;
  art?: ReactNode;
  children?: Slot;
  footer?: Slot;
  trigger?: ReactElement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onClose?: () => void;
  dismissible?: boolean;
  showClose?: boolean;
  closeLabel?: string;
  initialFocusRef?: RefObject<HTMLElement | null>;
  portal?: boolean;
  presentation?: 'auto' | 'center' | 'sheet';
  size?: 'sm' | 'md' | 'lg';
  tone?: 'default' | 'info' | 'success' | 'warning' | 'danger';
};

/** Diálogo modal com título acessível, foco contido e restauração ao fechar. */
export function LaviniDialog(props: LaviniDialogProps) {
  return <LayerTree><Modal {...props} /></LayerTree>;
}

function Modal({
  title, kicker, description, art, children, footer, trigger, open, defaultOpen,
  onOpenChange, onClose, dismissible = true, showClose = dismissible, closeLabel = strings.close,
  initialFocusRef, portal, presentation = 'auto', size = 'md', tone = 'default',
  className, ...props
}: LaviniDialogProps) {
  const id = useId();
  const layer = useLayer({
    centered: true, open, defaultOpen, dismissOnEscape: dismissible,
    dismissOnOutsidePress: dismissible && props.role !== 'alertdialog',
    onOpenChange(next) {
      onOpenChange?.(next);
      if (!next) onClose?.();
    },
  });
  const controls = { close: () => layer.setOpen(false) };
  return (
    <>
      {trigger && <LayerTrigger layer={layer}>{trigger}</LayerTrigger>}
      <LayerPanel layer={layer} portal={portal} initialFocus={initialFocusRef}
        className={cx('lavini-dialog', className)} overlayProps={{ className: 'lavini-dialog-overlay' }}
        aria-modal="true" aria-labelledby={id} aria-describedby={description ? id + '-description' : undefined}
        data-art={Boolean(art)} data-presentation={presentation} data-size={size} data-tone={tone} {...props}>
        {art && <div className="lavini-dialog-art">{art}</div>}
        <div className="lavini-dialog-content">
          {showClose && (
            <LaviniButton size="sm" variant="soft" shape="circle" iconOnly aria-label={closeLabel}
              className="lavini-dialog-close" icon={<X />} onClick={controls.close} />
          )}
          <header className="lavini-dialog-heading">
            {kicker && <div className="lavini-kicker">{kicker}</div>}
            <h2 id={id}>{title}</h2>
          </header>
          {description && <div id={id + '-description'} className="lavini-dialog-description">{description}</div>}
          {typeof children === 'function' ? children(controls) : children}
          {footer && <footer className="lavini-dialog-footer">{typeof footer === 'function' ? footer(controls) : footer}</footer>}
        </div>
      </LayerPanel>
    </>
  );
}
