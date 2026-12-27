'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';
import { cx } from '../../internal/cx';

export type LaviniScrollAreaProps = ComponentProps<'div'> & {
  height?: string | number;
};

export function LaviniScrollArea({
  height = '18rem', children, className, style, role = 'region',
  'aria-label': label = 'Área de rolagem', tabIndex, ...rest
}: LaviniScrollAreaProps) {
  const content = useRef<HTMLDivElement>(null);
  const indicator = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: false, end: false });

  useEffect(() => {
    const sheet = content.current;
    const viewport = sheet?.parentElement;
    const rail = indicator.current;
    if (!viewport || !sheet || !rail) return;

    const measure = () => {
      const { scrollTop, clientHeight, scrollHeight } = viewport;
      const start = scrollTop > 0.5;
      const end = scrollHeight - clientHeight - scrollTop > 0.5;
      setEdges(old => old.start === start && old.end === end ? old : { start, end });

      // Sistemas com barra sobreposta não reservam espaço e a escondem em repouso.
      const css = getComputedStyle(viewport);
      const border = parseFloat(css.borderLeftWidth) + parseFloat(css.borderRightWidth);
      rail.hidden = !start && !end || viewport.offsetWidth - viewport.clientWidth > border + 1;
      if (rail.hidden) return;
      const range = scrollHeight - clientHeight;
      const thumb = Math.min(clientHeight, Math.max(24, clientHeight ** 2 / scrollHeight));
      const ratio = Math.max(0, Math.min(scrollTop / range, 1));
      rail.style.setProperty('--lavini-scroll-area-track', clientHeight + 'px');
      rail.style.setProperty('--lavini-scroll-area-thumb', thumb + 'px');
      rail.style.setProperty('--lavini-scroll-area-offset', (clientHeight - thumb) * ratio + 'px');
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(sheet);
    observer.observe(viewport);
    viewport.addEventListener('scroll', measure, { passive: true });
    return () => {
      observer.disconnect();
      viewport.removeEventListener('scroll', measure);
    };
  }, []);

  return (
    <div role={role} aria-label={label} {...rest} className={cx('lavini-scroll-area', 'lavini-focusable', className)}
      tabIndex={tabIndex ?? (edges.start || edges.end ? 0 : undefined)}
      data-fade-start={edges.start || undefined} data-fade-end={edges.end || undefined}
      style={{ height, ...style }}>
      <div ref={indicator} className="lavini-scroll-area-indicator" aria-hidden="true" />
      <div ref={content} className="lavini-scroll-area-content">{children}</div>
    </div>
  );
}
