'use client';

import { useEffect, useRef, type ComponentProps, type ReactElement, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { LaviniButton } from '../button';
import { cx } from '../../internal/cx';
import { LayerPanel, LayerTree, LayerTrigger } from '../../internal/layer';
import { strings } from '../../internal/strings';
import { useControllable } from '../../internal/use-controllable';
import { useLayer } from '../../internal/use-layer';

export type LaviniGalleryItem = {
  id?: string | number;
  src: string;
  alt?: string;
  thumbnailSrc?: string;
  caption?: ReactNode;
};

export type LaviniLightboxProps = Omit<ComponentProps<'div'>, 'children' | 'onClose'> & {
  items: readonly LaviniGalleryItem[];
  trigger?: ReactElement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onClose?: () => void;
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  loop?: boolean;
  showCounter?: boolean;
  showThumbnails?: boolean;
  closeLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
  imageLabel?: (index: number) => string;
};

export function LaviniLightbox(props: LaviniLightboxProps) {
  return <LayerTree><Viewer {...props} /></LayerTree>;
}

function Viewer({
  open, defaultOpen, onOpenChange, onClose, trigger, className, items, index: controlledIndex,
  defaultIndex = 0, onIndexChange, loop = true, showCounter = true, showThumbnails = true,
  closeLabel = strings.close, previousLabel = 'Foto anterior', nextLabel = 'Próxima foto',
  imageLabel = i => `Foto ${i + 1}`, onKeyDown, onClick, 'aria-label': label = 'Galeria de fotos', ...props
}: LaviniLightboxProps) {
  const [position, setIndex] = useControllable(controlledIndex, defaultIndex, onIndexChange);
  const layer = useLayer({
    centered: true, role: 'dialog', mode: trigger ? 'click' : 'manual',
    open: items.length ? open : false, defaultOpen,
    onOpenChange: next => {
      onOpenChange?.(next);
      if (!next) onClose?.();
    },
  });
  const index = Math.max(0, Math.min(position, items.length - 1));
  const current = items[index];
  const activeThumb = useRef<HTMLButtonElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (layer.open && layer.isMounted) {
      activeThumb.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }, [index, layer.open, layer.isMounted, showThumbnails]);

  if (!current) return null;
  const multiple = items.length > 1;

  function move(delta: number) {
    const next = index + delta;
    if (loop || (next >= 0 && next < items.length)) {
      setIndex((next + items.length) % items.length);
    }
  }

  return (
    <>
      {trigger && <LayerTrigger layer={layer}>{trigger}</LayerTrigger>}
      <LayerPanel {...props} layer={layer} className={cx('lavini-lightbox', className)}
        overlayProps={{ className: 'lavini-lightbox-overlay' }}
        aria-modal="true" aria-label={label}
        onClick={event => {
          onClick?.(event);
          // O painel cobre toda a janela, inclusive o fundo ao redor da foto.
          if (!event.defaultPrevented && event.target instanceof Element &&
            (event.target === event.currentTarget || event.target.matches('.lavini-lightbox-stage, .lavini-lightbox-frame'))) {
            layer.setOpen(false);
          }
        }}
        onKeyDown={event => {
          onKeyDown?.(event);
          if (event.defaultPrevented || !multiple || event.altKey || event.ctrlKey || event.metaKey) return;
          switch (event.key) {
            case 'ArrowRight': move(1); break;
            case 'ArrowLeft': move(-1); break;
            case 'Home': setIndex(0); break;
            case 'End': setIndex(items.length - 1); break;
            default: return;
          }
          event.preventDefault();
          if (event.target instanceof Element && event.target.closest('.lavini-lightbox-strip')) {
            requestAnimationFrame(() => activeThumb.current?.focus());
          }
        }}>
        <div className="lavini-lightbox-header">
          {showCounter && <span className="lavini-lightbox-counter">{index + 1} / {items.length}</span>}
          <LaviniButton variant="soft" iconOnly shape="circle" icon={<X />} aria-label={closeLabel}
            onClick={() => layer.setOpen(false)} />
        </div>
        <div className="lavini-lightbox-stage">
          {multiple && (
            <LaviniButton variant="soft" iconOnly shape="circle" icon={<ChevronLeft />} aria-label={previousLabel}
              aria-disabled={!loop && index === 0 || undefined} onClick={() => move(-1)} />
          )}
          <div className="lavini-lightbox-frame" onTouchStart={event => {
            const point = event.touches[0];
            swipe.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
          }} onTouchEnd={event => {
            const from = swipe.current;
            swipe.current = null;
            if (!from) return;
            const delta = event.changedTouches[0].clientX - from.x;
            if (Math.abs(delta) > Math.max(40, Math.abs(event.changedTouches[0].clientY - from.y))) {
              move(delta < 0 ? 1 : -1);
            }
          }}>
            <img key={current.src} className="lavini-lightbox-photo" src={current.src}
              alt={current.alt ?? imageLabel(index)} onLoad={({ currentTarget: image }) => {
                image.style.setProperty('--lavini-lightbox-ratio', String(image.naturalWidth / image.naturalHeight));
              }} />
          </div>
          {multiple && (
            <LaviniButton variant="soft" iconOnly shape="circle" icon={<ChevronRight />} aria-label={nextLabel}
              aria-disabled={!loop && index === items.length - 1 || undefined} onClick={() => move(1)} />
          )}
        </div>
        <div className="lavini-lightbox-caption" aria-live="polite" aria-atomic="true">
          <span className="lavini-sr-only">{imageLabel(index)}. </span>
          {current.caption ?? current.alt}
        </div>
        {showThumbnails && multiple && (
          <div className="lavini-lightbox-strip">
            {items.map((item, i) => (
              <LaviniButton key={item.id ?? i} unstyled className="lavini-lightbox-thumb"
                ref={i === index ? activeThumb : undefined}
                aria-label={item.alt || imageLabel(i)} aria-current={index === i || undefined}
                tabIndex={index === i ? 0 : -1} onClick={() => setIndex(i)}>
                <img src={item.thumbnailSrc ?? item.src} alt="" />
              </LaviniButton>
            ))}
          </div>
        )}
      </LayerPanel>
    </>
  );
}
