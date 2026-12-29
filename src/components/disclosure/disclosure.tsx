import type { LaviniDensity } from '../theme-provider/config';
import type { ComponentProps, ReactNode } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { cx } from '../../internal/cx';

export type LaviniDisclosureProps = Omit<ComponentProps<'details'>, 'title'> & {
  title: ReactNode;
  meta?: ReactNode;
  appearance?: 'default' | 'bar';
  expandedTitle?: ReactNode;
  icon?: ReactNode;
  defaultOpen?: boolean;
  density?: LaviniDensity;
  summaryProps?: ComponentProps<'summary'>;
};

/** A expansão é nativa. O conteúdo permanece na árvore mesmo quando fechado. */
export function LaviniDisclosure({
  title, meta, appearance = 'default', expandedTitle, icon, open, defaultOpen, density, summaryProps, children, className, ...rest
}: LaviniDisclosureProps) {
  return (
    <details className={cx('lavini-disclosure', className)} data-appearance={appearance} data-lavini-density={density}
      open={open ?? defaultOpen} {...rest}>
      <summary {...summaryProps} className={cx('lavini-disclosure-summary', 'lavini-focusable', summaryProps?.className)}>
        {appearance === 'default' && <span className="lavini-disclosure-toggle"><ChevronRight aria-hidden="true" size={18} /></span>}{icon}
        <span className="lavini-disclosure-title">{title}</span>
        {expandedTitle != null && <span className="lavini-disclosure-expanded">{expandedTitle}</span>}
        {appearance === 'bar' && <ChevronDown className="lavini-disclosure-chevron" size={16} aria-hidden />}
        {meta != null && <span className="lavini-disclosure-meta">{meta}</span>}
      </summary>
      <div className="lavini-disclosure-content">{children}</div>
    </details>
  );
}
