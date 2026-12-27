import type { ComponentProps, ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { cx } from '../../internal/cx';

export type LaviniDisclosureProps = Omit<ComponentProps<'details'>, 'title'> & {
  title: ReactNode;
  meta?: ReactNode;
  defaultOpen?: boolean;
  density?: 'comfortable' | 'compact';
  summaryProps?: ComponentProps<'summary'>;
};

/** A expansão é nativa. O conteúdo permanece na árvore mesmo quando fechado. */
export function LaviniDisclosure({
  title, meta, open, defaultOpen, density, summaryProps, children, className, ...rest
}: LaviniDisclosureProps) {
  return (
    <details className={cx('lavini-disclosure', className)} data-lavini-density={density}
      open={open ?? defaultOpen} {...rest}>
      <summary {...summaryProps} className={cx('lavini-disclosure-summary', 'lavini-focusable', summaryProps?.className)}>
        <span className="lavini-disclosure-toggle"><ChevronRight aria-hidden="true" size={18} /></span>
        <span className="lavini-disclosure-title">{title}</span>
        {meta != null && <span className="lavini-disclosure-meta">{meta}</span>}
      </summary>
      <div className="lavini-disclosure-content">{children}</div>
    </details>
  );
}
