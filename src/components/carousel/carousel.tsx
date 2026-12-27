'use client';

import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { LaviniButton } from '../button';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';

export type LaviniCarouselItem = {
  id: string | number;
  content?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  media?: ReactNode;
  action?: ReactNode;
};

export type LaviniCarouselProps = Omit<ComponentProps<'div'>, 'children'> & {
  items: readonly LaviniCarouselItem[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  variant?: 'card' | 'bleed';
  height?: string | number;
  mediaPadding?: string | number;
  autoPlay?: boolean;
  interval?: number;
  showControls?: boolean;
  showDots?: boolean;
  previousLabel?: string;
  nextLabel?: string;
  playLabel?: string;
  pauseLabel?: string;
  slideLabel?: (index: number, total: number) => string;
  emptyMessage?: ReactNode;
};

export function LaviniCarousel({
  items, index: value, defaultIndex = 0, onIndexChange, variant = 'card', height, mediaPadding,
  autoPlay = false, interval = 6000, showControls = true, showDots = true,
  previousLabel = 'Destaque anterior', nextLabel = 'Próximo destaque', playLabel = 'Iniciar rotação',
  pauseLabel = 'Pausar rotação', slideLabel = (i, n) => `${i + 1} de ${n}`,
  emptyMessage = 'Nenhum destaque por aqui.', className, onFocus, onMouseEnter, onMouseLeave,
  onKeyDown, 'aria-label': label = 'Destaques', ...props
}: LaviniCarouselProps) {
  const [position, setIndex] = useControllable(value, defaultIndex, onIndexChange);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const dots = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const count = items.length;
  const index = Math.max(0, Math.min(position, count - 1));
  const multiple = count > 1;
  const playing = multiple && autoPlay && !paused;
  const next = multiple ? (index + 1) % count : 0;
  const previous = multiple ? (index - 1 + count) % count : 0;

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => { if (motion.matches) setPaused(true); };
    sync();
    motion.addEventListener('change', sync);
    return () => motion.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!playing || hover) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex(next);
    }, Math.max(1000, interval));
    return () => window.clearInterval(timer);
  }, [playing, hover, interval, next, setIndex]);

  function choose(i: number) {
    setPaused(true);
    setIndex(i);
  }

  function slide(i: number, side: 'previous' | 'current' | 'next') {
    const item = items[i];
    const active = side === 'current';
    const hasText = item.title != null || item.eyebrow != null || item.description != null ||
      item.content != null || item.action != null;
    return (
      <div key={multiple && count === 2 && side === 'previous' ? 'peek-' + item.id : item.id}
        className="lavini-carousel-slide" data-side={side} style={{ minHeight: height }}
        inert={!active} role="group" aria-roledescription="destaque" aria-label={slideLabel(i, count)}>
        {item.media && (
          <div className="lavini-carousel-media" style={{ padding: mediaPadding }}>{item.media}</div>
        )}
        {hasText && (
          <div className="lavini-carousel-copy">
            {item.eyebrow && <span className="lavini-kicker">{item.eyebrow}</span>}
            {item.title && <div className="lavini-carousel-title">{item.title}</div>}
            {item.description && <div className="lavini-carousel-description">{item.description}</div>}
            {item.content}
            {item.action && <div className="lavini-carousel-action">{item.action}</div>}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={cx('lavini-carousel', 'lavini-focusable', className)} role="region"
      aria-roledescription="carrossel" aria-label={label} data-variant={variant}
      tabIndex={multiple && !showControls && !showDots ? 0 : undefined}
      onFocus={event => {
        onFocus?.(event);
        if (!(event.target instanceof Element && event.target.closest('.lavini-carousel-play'))) setPaused(true);
      }}
      onMouseEnter={event => { onMouseEnter?.(event); setHover(true); }}
      onMouseLeave={event => { onMouseLeave?.(event); setHover(false); }}
      onKeyDown={event => {
        onKeyDown?.(event);
        if (event.defaultPrevented || !multiple || event.altKey || event.metaKey || event.ctrlKey ||
          (event.target instanceof Element && event.target.closest('.lavini-carousel-copy, .lavini-carousel-media'))) return;
        if (event.key === 'ArrowRight') choose(next);
        else if (event.key === 'ArrowLeft') choose(previous);
        else if (event.key === 'Home') choose(0);
        else if (event.key === 'End') choose(count - 1);
        else return;
        event.preventDefault();
        if (dots.current?.contains(event.target as Node)) {
          requestAnimationFrame(() => dots.current?.querySelector<HTMLButtonElement>('[aria-current]')?.focus());
        }
      }} {...props}>
      {!count ? emptyMessage : (
        <div className="lavini-carousel-track" aria-live={playing ? 'off' : 'polite'}
          onTouchStart={event => {
            const point = event.touches[0];
            touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
          }}
          onTouchEnd={event => {
            const from = touch.current;
            touch.current = null;
            if (!from || !multiple) return;
            const dx = event.changedTouches[0].clientX - from.x;
            if (Math.abs(dx) > Math.max(36, Math.abs(event.changedTouches[0].clientY - from.y))) {
              choose(dx < 0 ? next : previous);
            }
          }}>
          {multiple && slide(previous, 'previous')}
          {slide(index, 'current')}
          {multiple && slide(next, 'next')}
        </div>
      )}
      {multiple && (showControls || showDots || autoPlay) && (
        <div className="lavini-carousel-controls">
          {autoPlay && (
            <LaviniButton variant="ghost" shape="circle" iconOnly className="lavini-carousel-play"
              aria-label={playing ? pauseLabel : playLabel} icon={playing ? <Pause /> : <Play />}
              onClick={() => setPaused(!paused)} />
          )}
          {showControls && (
            <LaviniButton variant="soft" shape="circle" iconOnly aria-label={previousLabel}
              icon={<ChevronLeft />} onClick={() => choose(previous)} />
          )}
          {showDots && (
            <div ref={dots} className="lavini-carousel-dots">
              {items.map((item, i) => (
                <LaviniButton unstyled key={item.id} className="lavini-carousel-dot" aria-label={slideLabel(i, count)}
                  aria-current={i === index || undefined} tabIndex={i === index ? 0 : -1} onClick={() => choose(i)} />
              ))}
            </div>
          )}
          {showControls && (
            <LaviniButton variant="soft" shape="circle" iconOnly aria-label={nextLabel}
              icon={<ChevronRight />} onClick={() => choose(next)} />
          )}
        </div>
      )}
    </div>
  );
}
