'use client';

import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { Maximize2 } from 'lucide-react';
import { LaviniButton } from '../button';
import { LaviniLightbox, type LaviniGalleryItem, type LaviniLightboxProps } from '../lightbox';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';

export type { LaviniGalleryItem };
export type LaviniGalleryColumns = Partial<Record<'base' | 'sm' | 'md' | 'lg' | 'xl', number>>;
export type LaviniGalleryProps = Omit<ComponentProps<'div'>, 'children'> &
  Pick<LaviniLightboxProps, 'items' | 'loop' | 'index' | 'defaultIndex' | 'onIndexChange' |
    'open' | 'defaultOpen' | 'onOpenChange' | 'showCounter' | 'showThumbnails' |
    'previousLabel' | 'nextLabel' | 'closeLabel' | 'imageLabel'> & {
    columns?: LaviniGalleryColumns;
    ratio?: number;
    gap?: string | number;
    radius?: 'none' | 'sm' | 'md' | 'lg';
    enableLightbox?: boolean;
    emptyMessage?: ReactNode;
    thumbnailClassName?: string;
    onItemClick?: (item: LaviniGalleryItem, index: number) => void;
    thumbnailProps?: (item: LaviniGalleryItem, index: number) => ComponentProps<'button'> & {
      [name: `data-${string}`]: string | number | undefined;
    };
  };

export function LaviniGallery({
  items, columns, ratio = 1.5, gap = '.6rem', radius = 'md', emptyMessage = 'Nenhuma foto por aqui.',
  enableLightbox = true, index: controlledIndex, defaultIndex = 0, onIndexChange, open: controlledOpen,
  defaultOpen = false, onOpenChange, showCounter, showThumbnails, previousLabel, nextLabel, closeLabel,
  imageLabel = i => `Foto ${i + 1}`, loop, onItemClick, thumbnailClassName, thumbnailProps,
  className, style, ...props
}: LaviniGalleryProps) {
  const [open, setOpen] = useControllable(controlledOpen, defaultOpen, onOpenChange);
  const [index, setIndex] = useControllable(controlledIndex, defaultIndex, onIndexChange);
  const interactive = enableLightbox || !!onItemClick;
  const count = items.length;
  const cols = columns ?? { base: 2, sm: count > 2 ? 3 : 2, md: count > 4 ? 4 : 3 };
  const clamp = (n: number) => Number.isFinite(n) ? Math.max(1, Math.min(count, Math.trunc(n))) : 1;
  const vars = {
    '--lavini-gallery-gap': typeof gap === 'number' ? gap + 'px' : gap,
    '--lavini-gallery-ratio': ratio > 0 ? ratio : 1.5,
    '--lavini-gallery-feature': count > 2 ? 2 : 1,
    '--lavini-gallery-base': clamp(cols.base ?? 2),
    ...Object.fromEntries(Object.entries(cols).map(([size, num]) => [`--lavini-gallery-${size}`, clamp(num)])),
  } as CSSProperties;

  return (
    <div className={cx('lavini-gallery', className)} style={{ ...vars, ...style }} data-radius={radius} {...props}>
      {count === 0 ? emptyMessage : (
        <div className="lavini-gallery-grid">
          {items.map((item, i) => {
            const name = item.alt || (typeof item.caption === 'string' && item.caption) || imageLabel(i);
            const content = (
              <>
                <img className="lavini-gallery-photo" src={item.thumbnailSrc ?? item.src}
                  alt={item.alt ?? (item.caption == null ? name : '')} />
                {item.caption != null && <span className="lavini-gallery-caption">{item.caption}</span>}
                {enableLightbox && <span className="lavini-gallery-expand" aria-hidden="true"><Maximize2 /></span>}
              </>
            );
            const key = item.id ?? i;
            const button = thumbnailProps?.(item, i);
            const classes = cx('lavini-gallery-tile', thumbnailClassName, button?.className);
            return interactive ? (
              <LaviniButton key={key} unstyled aria-label={item.caption == null ? name : undefined} aria-haspopup={enableLightbox ? 'dialog' : undefined}
                {...button} className={classes} onClick={event => {
                  button?.onClick?.(event);
                  if (event.defaultPrevented) return;
                  onItemClick?.(item, i);
                  if (enableLightbox) {
                    setIndex(i);
                    setOpen(true);
                  }
                }}>
                {content}
              </LaviniButton>
            ) : <div key={key} className={classes}>{content}</div>;
          })}
        </div>
      )}
      {enableLightbox && count > 0 && (
        <LaviniLightbox items={items} open={open} onOpenChange={setOpen} index={index} onIndexChange={setIndex}
          showCounter={showCounter} showThumbnails={showThumbnails} loop={loop} imageLabel={imageLabel}
          previousLabel={previousLabel} nextLabel={nextLabel} closeLabel={closeLabel} />
      )}
    </div>
  );
}
